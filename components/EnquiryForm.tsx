'use client'

import { useActionState, useEffect, useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react'
import { useFormStatus } from 'react-dom'
import { submitEnquiry } from '@/lib/actions'
import {
  ENQUIRY_START_TIMING_OPTIONS,
  initialEnquiryState,
  type EnquiryState,
} from '@/lib/enquiry'
import { businessInfo, services } from '@/lib/businessInfo'
import { trackEvent } from '@/lib/analytics'
import { listenForEnquiryStart } from '@/lib/enquiryStarter'
import styles from './EnquiryForm.module.css'

// Both homepage entry and form use this existing client boundary. A separate
// entry makes Turbopack duplicate the shared form chunk on the homepage.
export { HomeEnquiryStarter } from './HomeEnquiryStarter'

/**
 * Photo attachments (D-150). MUST stay in sync with the server-side caps in
 * `lib/actions.ts` (`MAX_PHOTOS`, `MAX_PHOTO_BYTES`) — this is the client-side
 * half, not the authority. See that file's header for why the numbers are
 * this small: Vercel hard-caps a Function's request body at 4.5MB.
 *
 * Compression uses only the native Canvas/`createImageBitmap` API — no new
 * dependency, no added client JS weight beyond this function itself.
 */
const MAX_PHOTOS = 2
const TARGET_MAX_PHOTO_BYTES = 1.5 * 1024 * 1024
const MAX_PHOTO_DIMENSION = 1920

function canvasToBlob(
  canvas: HTMLCanvasElement,
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
}

/**
 * Resizes + re-encodes a photo as JPEG until it fits `TARGET_MAX_PHOTO_BYTES`.
 * Falls back to the original file (if it's already small enough) when the
 * browser can't decode it via canvas — e.g. some HEIC edge cases outside
 * Safari. Returns `null` when neither the compressed nor the original file
 * fits, so the caller can drop it and tell the customer why.
 */
async function compressPhoto(file: File): Promise<File | null> {
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(
      1,
      MAX_PHOTO_DIMENSION / Math.max(bitmap.width, bitmap.height)
    )
    const width = Math.round(bitmap.width * scale)
    const height = Math.round(bitmap.height * scale)

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return file.size <= TARGET_MAX_PHOTO_BYTES ? file : null

    ctx.drawImage(bitmap, 0, 0, width, height)
    bitmap.close()

    let quality = 0.82
    let blob = await canvasToBlob(canvas, quality)
    while (blob && blob.size > TARGET_MAX_PHOTO_BYTES && quality > 0.4) {
      quality -= 0.12
      blob = await canvasToBlob(canvas, quality)
    }

    if (!blob || blob.size > TARGET_MAX_PHOTO_BYTES) {
      return file.size <= TARGET_MAX_PHOTO_BYTES ? file : null
    }

    const baseName = file.name.replace(/\.[^./]+$/, '') || 'photo'
    return new File([blob], `${baseName}.jpg`, { type: 'image/jpeg' })
  } catch {
    return file.size <= TARGET_MAX_PHOTO_BYTES ? file : null
  }
}

/**
 * WHY THIS FILE IS A CLIENT COMPONENT
 * -----------------------------------------------------------------------
 * `'use client'` is contagious — one shared component with a hook drags every
 * consumer client-side (PROJECT_CONTEXT.md §4.6). It is used here, and only
 * here, because the form needs `useActionState`/`useFormStatus` to show
 * validation and pending state without a full page reload.
 *
 * It is deliberately a LEAF. The contact page itself stays a server component
 * and imports this one node. Do not lift the directive up into the page, and
 * do not import this file into a shared layout component.
 *
 * The SEO-relevant copy on the contact page lives in the server component, not
 * in here, so none of it depends on client hydration to reach a crawler.
 */

/**
 * TWO-STEP FLOW (D-172). The owner asked for 4 Elements Painting's shorter,
 * step-based form: there, step 1 is a one-click service picker and step 2 is
 * contact details, with a "Step 1 of 2" progress bar. This form had the same
 * eight fields in one column, with the room choice buried mid-form as a
 * `<select>` below three required text inputs.
 *
 * WHY BOTH STEPS ARE ALWAYS IN THE DOM. Step 1 only *hides* step 2 with CSS,
 * driven by `data-enhanced`/`data-current-step` on the form — the same idiom as
 * `HoverNavMenu`. The server action is reached by a real form submission and
 * `useActionState` progressively enhances it, so with JavaScript off or before
 * hydration the visitor sees one ordinary long form that still submits and
 * still validates server-side. Nothing is conditionally mounted; a step behind
 * client state would drop fields out of the submitted FormData.
 */
const TOTAL_STEPS = 2

const STEP_TITLES = [
  'What are you renovating?',
  'How should we reach you about your free measure?',
] as const

/**
 * Step 1's choices. The four services come from `businessInfo` — never a hand
 * written list, or the form drifts from the four services the business
 * actually offers (CLAUDE.md Business Rules). "Not sure yet" is kept because
 * the field is optional and was the old `<select>`'s default: a visitor who
 * does not know which room category they need must still be able to continue.
 */
const ROOM_CHOICES = [
  ...services.map((service) => ({
    value: service.title,
    label: service.title.replace(/ Renovations$/, ''),
  })),
  { value: '', label: 'Not sure yet' },
]

const REQUIRED_FIELDS = ['name', 'phone', 'email'] as const
type RequiredField = (typeof REQUIRED_FIELDS)[number]
type RequiredFieldErrors = Partial<Record<RequiredField, string>>

const REQUIRED_FIELD_LABELS: Record<RequiredField, string> = {
  name: 'Your name',
  phone: 'Phone',
  email: 'Email',
}

function isRequiredField(value: string): value is RequiredField {
  return (REQUIRED_FIELDS as readonly string[]).includes(value)
}

/**
 * Keep these rules identical to the validation in lib/actions.ts. The server
 * remains the authority; this copy only lets a visitor see a correction
 * without waiting for another rate-limited round trip.
 */
function requiredFieldError(field: RequiredField, rawValue: string): string | undefined {
  const value = rawValue.trim()
  if (field === 'name' && value.length < 2) return 'Please tell us your name.'
  if (field === 'phone' && value.replace(/\D/g, '').length < 8) {
    return 'Please give us a phone number we can reach you on.'
  }
  if (field === 'email') {
    if (value === '') return 'Please give us your email address.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'That email address does not look right.'
    }
  }
  return undefined
}

function readRequiredFieldValues(form: HTMLFormElement): Record<RequiredField, string> {
  const data = new FormData(form)
  return {
    name: String(data.get('name') ?? ''),
    phone: String(data.get('phone') ?? ''),
    email: String(data.get('email') ?? ''),
  }
}

function SubmitButton({ waitingOnPhotos, sent }: { waitingOnPhotos: boolean; sent: boolean }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      className="et-btn et-btn-lg et-btn-primary et-btn-block-mobile"
      disabled={pending || waitingOnPhotos || sent}
      data-heatmap-label="Form - request my free measure"
    >
      {pending
        ? 'Sending…'
        : sent
          ? 'Request sent'
        : waitingOnPhotos
          ? 'Preparing photos…'
          : 'Request my free measure'}
    </button>
  )
}

export function EnquiryForm() {
  const [state, formAction, isPending] = useActionState<EnquiryState, FormData>(
    submitEnquiry,
    initialEnquiryState
  )
  const [preparingPhotos, setPreparingPhotos] = useState(false)
  const [photoNotice, setPhotoNotice] = useState<string | null>(null)
  const [enhanced, setEnhanced] = useState(false)
  const [step, setStep] = useState(1)
  const [roomChoice, setRoomChoice] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<RequiredFieldErrors>({})
  const [showErrorSummary, setShowErrorSummary] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const errorSummaryRef = useRef<HTMLDivElement>(null)
  const focusErrorSummaryRef = useRef(false)
  const photoRequestRef = useRef(0)
  const photoBusyRef = useRef(false)
  const photoRecoveryRef = useRef(false)
  const submittedFieldValuesRef = useRef<Record<RequiredField, string> | null>(null)

  // Hydration flag. Until this runs, the form renders as one plain column and
  // the step CSS does nothing — see the TWO-STEP FLOW note above.
  useEffect(() => {
    setEnhanced(true)
  }, [])

  /** Step 1: one activation records the room and moves on once. */
  function advanceFromRoom(service: string) {
    if (isPending || photoBusyRef.current || state.status === 'success') return
    setRoomChoice(service)
    trackEvent('form_step_complete', { step: 1, step_name: 'room' })
    setStep(2)
  }

  /** Skipping records the existing "Not sure yet" value, not the old room. */
  function skipRoom() {
    if (isPending || photoBusyRef.current || state.status === 'success') return
    setRoomChoice('')
    setStep(2)
  }

  function goBack() {
    trackEvent('form_step_back', { step })
    setStep(1)
  }

  /**
   * Pre-selects the matching radio. The room choice is React state so Back,
   * Skip and the hero/planner hand-off all describe the same last choice.
   */
  function selectRoom(service: string) {
    setRoomChoice(service)
  }

  /**
   * #160: the homepage planner also hands over a start timing and a one-line note. Both are set on
   * the existing uncontrolled fields (the timing radio and the optional message), so the visitor
   * sees them, can change them, and nothing new is posted.
   */
  function applyPlannerAnswers(startTiming?: string, note?: string) {
    const form = formRef.current
    if (!form) return
    if (startTiming && ENQUIRY_START_TIMING_OPTIONS.some((option) => option.value === startTiming)) {
      const radio = form.querySelector<HTMLInputElement>(
        `input[name="startTiming"][value="${CSS.escape(startTiming)}"]`
      )
      if (radio) radio.checked = true
    }
    if (note) {
      const message = form.querySelector<HTMLTextAreaElement>('textarea[name="message"]')
      if (message && !message.value.includes(note)) {
        message.value = message.value ? `${note}
${message.value}` : note
        const details = message.closest('details')
        if (details) details.open = true
      }
    }
  }

  useEffect(() => listenForEnquiryStart(({ service, startTiming, note }) => {
    if (service !== '' && !services.some((item) => item.title === service)) return
    if (!isPending && state.status !== 'success') {
      // The visitor already answered step 1 in the hero, so land them on the
      // contact step instead of asking the same question twice.
      selectRoom(service)
      applyPlannerAnswers(startTiming, note)
      setStep(2)
    }
    const target = state.status === 'success'
      ? statusRef.current
      : document.getElementById('enquiry-form')
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({
      block: 'start',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }), [isPending, state.status])

  // Tracks whether the user has focused any field (fires form_start once).
  const startedRef = useRef(false)
  // Tracks whether a submit is in flight, so the state-change effect below
  // only fires after an actual submission, not on initial render.
  const submittedRef = useRef(false)

  function handleFormFocus(event: FocusEvent<HTMLFormElement>) {
    if (!(event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement || event.target instanceof HTMLTextAreaElement)) return
    if (!startedRef.current) {
      startedRef.current = true
      trackEvent('form_start')
    }
  }

  /**
   * First pass: validate only on blur. Once a field has a message, recheck it
   * on each edit so a valid correction clears just that field (and its summary
   * link) without making a request.
   */
  function updateFieldError(field: RequiredField, value: string, onlyWhenPresent: boolean) {
    setFieldErrors((previous) => {
      if (onlyWhenPresent && !previous[field]) return previous
      const message = requiredFieldError(field, value)
      if (!message) {
        if (!previous[field]) return previous
        const next = { ...previous }
        delete next[field]
        return next
      }
      if (previous[field] === message) return previous
      return { ...previous, [field]: message }
    })
  }

  function handleRequiredFieldBlur(event: FocusEvent<HTMLInputElement>) {
    if (!isRequiredField(event.currentTarget.name)) return
    updateFieldError(event.currentTarget.name, event.currentTarget.value, false)
  }

  function handleRequiredFieldChange(event: ChangeEvent<HTMLInputElement>) {
    if (!isRequiredField(event.currentTarget.name)) return
    updateFieldError(event.currentTarget.name, event.currentTarget.value, true)
  }

  function focusRequiredField(field: RequiredField) {
    const target = formRef.current?.elements.namedItem(field)
    if (!(target instanceof HTMLElement)) return
    target.focus()
    target.scrollIntoView({ block: 'center' })
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    if (isPending || preparingPhotos || photoBusyRef.current || state.status === 'success') {
      event.preventDefault()
      return
    }
    // Only the last step submits. Without this an implicit submission (Enter in
    // a field, or a stray submit button) could post an empty contact step.
    if (enhanced && step < TOTAL_STEPS) {
      event.preventDefault()
      if (step === 1 && roomChoice === null) setRoomChoice('')
      setStep(step + 1)
      return
    }

    // A failed preparation may leave the browser's original FileList in place
    // if both the assignment and the clear threw. Try once more before sending;
    // never let those rejected originals ride along silently.
    if (photoRecoveryRef.current) {
      const photoInput = formRef.current?.elements.namedItem('photos')
      if (photoInput instanceof HTMLInputElement && (photoInput.files?.length ?? 0) > 0) {
        try {
          photoInput.value = ''
        } catch {
          event.preventDefault()
          setPhotoNotice(
            'We could not clear those photos. Please choose them again, or remove them before sending.'
          )
          return
        }
      }
      photoRecoveryRef.current = false
    }

    const values = readRequiredFieldValues(event.currentTarget)
    const nextErrors: RequiredFieldErrors = {}
    for (const field of REQUIRED_FIELDS) {
      const message = requiredFieldError(field, values[field])
      if (message) nextErrors[field] = message
    }

    trackEvent('form_submit_attempt')

    if (REQUIRED_FIELDS.some((field) => nextErrors[field])) {
      event.preventDefault()
      setFieldErrors(nextErrors)
      setShowErrorSummary(true)
      focusErrorSummaryRef.current = true
      trackEvent('form_submit_error', {
        error_code: `validation_${Object.keys(nextErrors).sort().join('_')}`,
      })
      return
    }

    setFieldErrors({})
    submittedFieldValuesRef.current = values
    submittedRef.current = true
  }

  // Fire generate_lead (success) or form_submit_error after the server action
  // returns. This is more reliable than GTM's Form Submit trigger, which fires
  // at submit-time — before the server action result is known — and may not
  // fire at all on React-intercepted form submissions.
  useEffect(() => {
    if (!submittedRef.current) return
    if (state.status === 'success') {
      trackEvent('generate_lead')
      submittedRef.current = false
    } else if (state.status === 'error') {
      trackEvent('form_submit_error', {
        error_code: state.errors
          ? `validation_${Object.keys(state.errors).sort().join('_')}`
          : 'server_error',
      })
      submittedRef.current = false
    }
  }, [state])

  // Server field errors are merged into the local correction state only for
  // fields whose current value is still the value that was posted. Anything
  // the visitor fixed while the request was in flight stays fixed.
  useEffect(() => {
    if (state.status !== 'error' || !state.errors) return
    const form = formRef.current
    const submitted = submittedFieldValuesRef.current
    if (!form || !submitted) return
    const current = readRequiredFieldValues(form)
    const fieldsToApply = REQUIRED_FIELDS.filter((field) => {
      return Boolean(state.errors?.[field]) && current[field].trim() === submitted[field].trim()
    })
    if (fieldsToApply.length === 0) return
    setFieldErrors((previous) => {
      const next = { ...previous }
      for (const field of fieldsToApply) {
        const serverMessage = state.errors?.[field]
        if (serverMessage) next[field] = serverMessage
      }
      return next
    })
    setShowErrorSummary(true)
    focusErrorSummaryRef.current = true
  }, [state])

  useEffect(() => {
    if (!focusErrorSummaryRef.current) return
    if (!showErrorSummary || !errorSummaryRef.current) return
    if (!REQUIRED_FIELDS.some((field) => fieldErrors[field])) return
    errorSummaryRef.current.focus()
    focusErrorSummaryRef.current = false
  }, [showErrorSummary, fieldErrors])

  // Rate-limit and configuration failures have no field to link to. Their
  // server message is still the concise result of the blocked attempt.
  useEffect(() => {
    if (state.status === 'error' && state.message && !state.errors) {
      statusRef.current?.focus()
    }
  }, [state])

  // Replaces the file input's own FileList with compressed versions before
  // the form ever submits, via the DataTransfer API — so the native form
  // action (and useActionState's progressive enhancement) needs no changes
  // to pick them up. See the file-header comment for why compression happens
  // here rather than on the server.
  async function handlePhotosChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const selected = Array.from(input.files ?? [])
    const request = ++photoRequestRef.current
    if (selected.length === 0) {
      photoBusyRef.current = false
      photoRecoveryRef.current = false
      setPreparingPhotos(false)
      setPhotoNotice(null)
      return
    }

    photoBusyRef.current = true
    photoRecoveryRef.current = false
    setPreparingPhotos(true)
    setPhotoNotice(null)
    const capped = selected.slice(0, MAX_PHOTOS)
    try {
      const compressed = await Promise.all(capped.map(compressPhoto))
      // A newer selection or clear owns the input now. Do not let this
      // completion attach files, change the notice or release Send.
      if (request !== photoRequestRef.current) return

      const kept = compressed.filter((file): file is File => file !== null)

      const transfer = new DataTransfer()
      kept.forEach((file) => transfer.items.add(file))
      input.files = transfer.files

      const notices: string[] = []
      if (selected.length > MAX_PHOTOS) {
        notices.push(`Only the first ${MAX_PHOTOS} photos were kept.`)
      }
      if (kept.length < capped.length) {
        notices.push(
          'One or more photos were too large to attach and were left out.'
        )
      }
      if (notices.length === 0 && kept.length > 0) {
        notices.push(
          `${kept.length} photo${kept.length > 1 ? 's' : ''} ready to send.`
        )
      }
      setPhotoNotice(notices.length > 0 ? notices.join(' ') : null)
      photoBusyRef.current = false
      setPreparingPhotos(false)
    } catch {
      if (request !== photoRequestRef.current) return

      // The original selection may still be in the input after a failed
      // compression or FileList replacement. Clear it so it cannot hitch a
      // ride on the enquiry; the visitor can retry or send without photos.
      photoRecoveryRef.current = true
      try {
        input.value = ''
      } catch {
        // handleFormSubmit retries the clear and blocks if the browser still
        // refuses, so a rejected original is never sent silently.
      }
      photoBusyRef.current = false
      setPreparingPhotos(false)
      setPhotoNotice(
        'We could not prepare those photos. Please choose them again, or send the form without photos.'
      )
    }
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      className="et-stack"
      data-enhanced={enhanced}
      data-current-step={step}
      noValidate
      onFocus={handleFormFocus}
      onSubmit={handleFormSubmit}
      // React resets uncontrolled inputs even when an action returns validation
      // errors. Keep the answers and FileList so the customer can correct/retry.
      onReset={(event) => event.preventDefault()}
    >
      {/* Spam trap (D-206). Hidden from people, and named and labelled so no
          autofill tool classifies it as a contact field. It used to be called
          "company", which browser autofill happily filled for a real customer —
          and a filled trap used to destroy the enquiry silently (#155). */}
      <div className="et-visually-hidden" aria-hidden="true">
        <label htmlFor="et_hp_ref">Leave this empty</label>
        <input
          id="et_hp_ref"
          name="et_hp_ref"
          type="text"
          tabIndex={-1}
          autoComplete="nope"
        />
      </div>

      {/* Progress. Only truthful once the step flow is actually running, so it
          is hidden (and removed from the a11y tree) until `enhanced`. */}
      <div className={styles.progress} hidden={!enhanced}>
        <div className={styles.progressHead}>
          <p className="et-label">Step {step} of {TOTAL_STEPS}</p>
          <p className="et-body" style={{ color: 'var(--et-text-secondary)' }}>
            Name, phone and email only
          </p>
        </div>
        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-valuenow={step}
          aria-valuemin={1}
          aria-valuemax={TOTAL_STEPS}
          aria-label={`Step ${step} of ${TOTAL_STEPS}`}
        >
          <div
            className={styles.progressFill}
            style={{ inlineSize: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>
      </div>
      <p aria-live="polite" className="et-visually-hidden">
        {enhanced ? `Step ${step} of ${TOTAL_STEPS}: ${STEP_TITLES[step - 1]}` : ''}
      </p>

      <div className={styles.step} data-step="1">
        <fieldset className={styles.timingFieldset}>
          <legend className={`et-label ${styles.timingLegend}`}>
            {STEP_TITLES[0]}
          </legend>
          <p className="et-field-help" style={{ marginTop: 'var(--et-space-1)' }}>
            One tap. You can change it later, and you can skip it.
          </p>
          <div className={styles.roomOptions}>
            {ROOM_CHOICES.map((choice) => {
              const id = `service-${choice.value === '' ? 'unsure' : choice.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

              return (
                <div className={styles.timingChoice} key={id}>
                  <input
                    className={styles.timingInput}
                    id={id}
                    name="service"
                    type="radio"
                    value={choice.value}
                    checked={roomChoice === choice.value}
                    onClick={(event) => advanceFromRoom(event.currentTarget.value)}
                    onKeyDown={(event) => {
                      if (event.repeat || (event.key !== ' ' && event.key !== 'Enter')) return
                      event.preventDefault()
                      advanceFromRoom(event.currentTarget.value)
                    }}
                    onChange={(event) => setRoomChoice(event.currentTarget.value)}
                  />
                  <label className={styles.timingChoiceLabel} htmlFor={id}>
                    {choice.label}
                  </label>
                </div>
              )
            })}
          </div>
        </fieldset>
      </div>

      <div className={styles.step} data-step="2">
        {showErrorSummary && REQUIRED_FIELDS.some((field) => fieldErrors[field]) && (
          <div
            ref={errorSummaryRef}
            tabIndex={-1}
            role="alert"
            aria-labelledby="enquiry-error-summary-title"
            className={`et-body-sm ${styles.errorSummary}`}
          >
            <p id="enquiry-error-summary-title" className={styles.errorSummaryTitle}>
              Please check the highlighted fields.
            </p>
            <ul className={styles.errorSummaryList}>
              {REQUIRED_FIELDS.filter((field) => fieldErrors[field]).map((field) => (
                <li key={field}>
                  <a
                    href={`#${field}`}
                    className={styles.errorSummaryLink}
                    onClick={(event) => {
                      event.preventDefault()
                      focusRequiredField(field)
                    }}
                  >
                    <span className={styles.errorSummaryLabel}>
                      {REQUIRED_FIELD_LABELS[field]}:
                    </span>{' '}
                    {fieldErrors[field]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

      <div className="et-field">
        <label className="et-label" htmlFor="name">
          Your name
        </label>
        <input
          className="et-input"
          id="name"
          name="name"
          autoComplete="name"
          required
          aria-describedby={fieldErrors.name ? 'name-error' : undefined}
          aria-invalid={fieldErrors.name ? true : undefined}
          onBlur={handleRequiredFieldBlur}
          onChange={handleRequiredFieldChange}
        />
        {fieldErrors.name && (
          <p
            id="name-error"
            className="et-body"
            style={{
              color: 'var(--et-danger)',
              marginTop: 'var(--et-space-2)',
            }}
          >
            {fieldErrors.name}
          </p>
        )}
      </div>

      <div className="et-field">
        <label className="et-label" htmlFor="phone">
          Phone
        </label>
        <input
          className="et-input"
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          aria-describedby={fieldErrors.phone ? 'phone-error' : undefined}
          aria-invalid={fieldErrors.phone ? true : undefined}
          onBlur={handleRequiredFieldBlur}
          onChange={handleRequiredFieldChange}
        />
        {fieldErrors.phone && (
          <p
            id="phone-error"
            className="et-body"
            style={{
              color: 'var(--et-danger)',
              marginTop: 'var(--et-space-2)',
            }}
          >
            {fieldErrors.phone}
          </p>
        )}
      </div>

      <div className="et-field">
        <label className="et-label" htmlFor="email">
          Email
        </label>
        <input
          className="et-input"
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-describedby={
            fieldErrors.email ? 'email-help email-error' : 'email-help'
          }
          aria-invalid={fieldErrors.email ? true : undefined}
          onBlur={handleRequiredFieldBlur}
          onChange={handleRequiredFieldChange}
        />
        <p
          id="email-help"
          className="et-field-help"
        >
          We use this to reply and send your enquiry confirmation.
        </p>
        {fieldErrors.email && (
          <p
            id="email-error"
            className="et-body"
            style={{
              color: 'var(--et-danger)',
              marginTop: 'var(--et-space-2)',
            }}
          >
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div className="et-field">
        <label className="et-label" htmlFor="suburb">
          Suburb <span>(optional)</span>
        </label>
        <input
          className="et-input"
          id="suburb"
          name="suburb"
          autoComplete="address-level2"
        />
      </div>

      <fieldset className={styles.timingFieldset}>
        <legend className={`et-label ${styles.timingLegend}`}>
          When would you like to start? <span>(optional)</span>
        </legend>
        <div className={styles.timingOptions}>
          {ENQUIRY_START_TIMING_OPTIONS.map((option) => {
            const id = `start-timing-${option.value}`

            return (
              <div className={styles.timingChoice} key={option.value}>
                <input
                  className={styles.timingInput}
                  id={id}
                  name="startTiming"
                  type="radio"
                  value={option.value}
                />
                <label className={styles.timingChoiceLabel} htmlFor={id}>
                  {option.label}
                </label>
              </div>
            )
          })}
        </div>
      </fieldset>

      <details className="et-form-details">
        <summary data-heatmap-label="Form - add notes or photos">
          <span>Add notes or photos</span>
          <span className="et-form-details-note">Optional</span>
        </summary>
        <div className="et-stack">
          <p className="et-field-help">
            Extra detail can help us understand the room before we call.
          </p>

          <div className="et-field">
            <label className="et-label" htmlFor="message">
              Anything you want us to know <span>(optional)</span>
            </label>
            <textarea
              className="et-textarea"
              id="message"
              name="message"
              rows={5}
            />
          </div>

          <div className="et-field">
            <label className="et-label" htmlFor="photos">
              Photos of the room (optional, up to {MAX_PHOTOS})
            </label>
            <input
              className="et-input"
              id="photos"
              name="photos"
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotosChange}
            />
            {photoNotice && (
              <p
                role="status"
                aria-live="polite"
                className="et-body"
                style={{
                  marginTop: 'var(--et-space-2)',
                  color: 'var(--et-text-secondary)',
                }}
              >
                {photoNotice}
              </p>
            )}
          </div>
        </div>
      </details>
      </div>

      {state.status !== 'idle' &&
        state.message &&
        (state.status === 'success' || !state.errors) && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
          className="et-body-sm"
          style={{
            padding: 'var(--et-space-4) var(--et-space-5)',
            borderRadius: 'var(--et-radius-md)',
            background:
              state.status === 'success'
                ? 'var(--et-success-surface)'
                : 'var(--et-danger-surface)',
            color:
              state.status === 'success' ? 'var(--et-success)' : 'var(--et-danger)',
          }}
        >
          <p>{state.message}</p>
          {state.status === 'success' && (
            <>
              <p
                id="enquiry-next-steps"
                style={{
                  marginTop: 'var(--et-space-4)',
                  fontWeight: 600,
                }}
              >
                What happens next
              </p>
              <ol
                aria-labelledby="enquiry-next-steps"
                style={{
                  display: 'grid',
                  gap: 'var(--et-space-2)',
                  marginTop: 'var(--et-space-2)',
                  paddingLeft: 'var(--et-space-5)',
                }}
              >
                <li>We review your enquiry.</li>
                <li>We call you to book your free on-site measure.</li>
                <li>
                  After the measure, we send you a fixed-scope written quote.
                </li>
              </ol>
              <a
                className="et-btn et-btn-md et-btn-secondary et-btn-block-mobile"
                href={businessInfo.phone.href}
                style={{ marginTop: 'var(--et-space-4)' }}
                data-heatmap-label="Call - form"
              >
                Call {businessInfo.phone.display}
              </a>
            </>
          )}
        </div>
      )}

      <div className={styles.stepNav}>
        {/* Back/Next exist only for the enhanced flow. With no JavaScript the
            whole form is one column and these would navigate nothing. */}
        {enhanced && step > 1 && (
          <button
            type="button"
            className="et-btn et-btn-lg et-btn-secondary"
            onClick={goBack}
            data-heatmap-label="Form - back"
          >
            Back
          </button>
        )}
        {enhanced && step < TOTAL_STEPS && (
          <button
            type="button"
            className="et-btn et-btn-lg et-btn-primary et-btn-block-mobile"
            onClick={skipRoom}
            data-heatmap-label="Form - skip"
          >
            Skip - I am not sure yet
          </button>
        )}
        {(!enhanced || step === TOTAL_STEPS) && (
          <SubmitButton waitingOnPhotos={preparingPhotos} sent={state.status === 'success'} />
        )}
      </div>
    </form>
  )
}
