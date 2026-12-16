/**
 * Enquiry photo validation check (issue #168).
 *
 * Exercises the server-side validation path that `submitEnquiry` uses:
 * `lib/enquiryPhoto.ts` → `extractValidEnquiryPhotos`. It proves that a
 * non-photo file with an `image/png` header is dropped, while real JPEG, PNG
 * and WebP photos pass and keep the bytes-authoritative MIME type.
 *
 * Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/check-enquiry-photos.mjs
 * (Node 24 strips the helper's TypeScript types natively; no extra package.)
 */

import assert from 'node:assert/strict'
import sharp from 'sharp'
import {
  extractValidEnquiryPhotos,
  verifyEnquiryPhoto,
} from '../lib/enquiryPhoto.ts'

// Must match MAX_PHOTOS and MAX_PHOTO_BYTES in lib/actions.ts.
const LIMITS = { maxPhotos: 2, maxBytes: 2 * 1024 * 1024 }

const results = []
let failed = 0

async function test(name, run) {
  try {
    await run()
    results.push(`PASS  ${name}`)
  } catch (error) {
    failed += 1
    results.push(`FAIL  ${name}\n      ${error instanceof Error ? error.message : String(error)}`)
  }
}

function formWith(...files) {
  const form = new FormData()
  for (const file of files) form.append('photos', file)
  return form
}

function fileFrom(bytes, name, type) {
  return new File([bytes], name, { type })
}

async function extract(...files) {
  return extractValidEnquiryPhotos(formWith(...files), LIMITS)
}

const solid = (r, g, b) =>
  sharp({
    create: { width: 64, height: 48, channels: 3, background: { r, g, b } },
  })

const jpeg = await solid(200, 60, 40).jpeg().toBuffer()
const png = await solid(40, 120, 200).png().toBuffer()
const webp = await solid(40, 180, 100).webp().toBuffer()

await test('spoofed HTML file declared as image/png is rejected', async () => {
  const spoof = Buffer.from('<!doctype html><script>alert(1)</script>')
  const photos = await extract(fileFrom(spoof, 'photo.png', 'image/png'))
  assert.equal(photos.length, 0)
})

await test('spoofed script file declared as image/jpeg is rejected', async () => {
  const spoof = Buffer.from('console.log("not a photo")')
  const photos = await extract(fileFrom(spoof, 'photo.jpg', 'image/jpeg'))
  assert.equal(photos.length, 0)
})

await test('a forged JPEG signature over script bytes is rejected by decode', async () => {
  const forged = Buffer.concat([
    Buffer.from([0xff, 0xd8, 0xff]),
    Buffer.from('<script>alert(1)</script>'),
  ])
  assert.equal(await verifyEnquiryPhoto(forged), null)
})

await test('SVG (image/svg+xml) is rejected', async () => {
  const svg = Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'
  )
  const photos = await extract(fileFrom(svg, 'photo.svg', 'image/svg+xml'))
  assert.equal(photos.length, 0)
})

await test('a truncated JPEG is rejected', async () => {
  const truncated = jpeg.subarray(0, Math.floor(jpeg.length / 2))
  assert.equal(await verifyEnquiryPhoto(truncated), null)
})

for (const [label, bytes, mime, extension] of [
  ['JPEG', jpeg, 'image/jpeg', 'jpg'],
  ['PNG', png, 'image/png', 'png'],
  ['WebP', webp, 'image/webp', 'webp'],
]) {
  await test(`real ${label} passes and keeps its exact bytes + fixed type`, async () => {
    const photos = await extract(
      fileFrom(bytes, 'upload.bin', 'application/octet-stream')
    )
    assert.equal(photos.length, 1)
    assert.equal(photos[0].mime, mime)
    assert.equal(photos[0].extension, extension)
    assert.ok(photos[0].buffer.equals(bytes))
  })
}

await test('declared type, name and extension never override detected bytes', async () => {
  const photos = await extract(fileFrom(png, 'photo.jpg', 'image/jpeg'))
  assert.equal(photos.length, 1)
  assert.equal(photos[0].mime, 'image/png')
  assert.equal(photos[0].extension, 'png')
})

await test('invalid photo does not consume a slot; two valid photos are kept', async () => {
  const spoof = Buffer.from('<html><script>alert(1)</script></html>')
  const photos = await extract(
    fileFrom(spoof, 'photo.png', 'image/png'),
    fileFrom(jpeg, 'one.jpg', 'image/jpeg'),
    fileFrom(png, 'two.png', 'image/png'),
    fileFrom(webp, 'three.webp', 'image/webp')
  )
  assert.deepEqual(
    photos.map((photo) => photo.extension),
    ['jpg', 'png']
  )
})

await test('more than two valid photos are capped at two', async () => {
  const photos = await extract(
    fileFrom(jpeg, 'one.jpg', 'image/jpeg'),
    fileFrom(png, 'two.png', 'image/png'),
    fileFrom(webp, 'three.webp', 'image/webp')
  )
  assert.equal(photos.length, 2)
})

await test('a photo over 2MB is rejected', async () => {
  const oversized = Buffer.concat([
    jpeg,
    Buffer.alloc(LIMITS.maxBytes + 1 - jpeg.byteLength),
  ])
  const photos = await extract(fileFrom(oversized, 'large.jpg', 'image/jpeg'))
  assert.equal(photos.length, 0)
})

await test('an enquiry with only an invalid photo leaves zero photos (enquiry continues)', async () => {
  const spoof = Buffer.from('<html><script>alert(1)</script></html>')
  const photos = await extractValidEnquiryPhotos(
    formWith(fileFrom(spoof, 'photo.png', 'image/png')),
    LIMITS
  )
  assert.equal(photos.length, 0)
})

console.log(results.join('\n'))
console.log(`\n${results.length - failed} passed, ${failed} failed`)

if (failed > 0) process.exitCode = 1
