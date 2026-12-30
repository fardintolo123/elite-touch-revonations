import Image from 'next/image'
import Link from 'next/link'
import { businessInfo, services } from '@/lib/businessInfo'
import { ConsentSettingsLink } from '@/components/analytics/ConsentSettingsLink'

/**
 * Footer.
 *
 * ABN, email, address and trading hours were supplied on GitHub issue #2 and
 * are now shown here (see docs/ISSUE_FINDINGS.md §A).
 *
 * The Google rating is deliberately handled by `components/GoogleRating.tsx`,
 * which renders only from the verified GBP fields in `businessInfo`.
 *
 * Resolved 2026-08-19 by the owner: the 10-year workmanship warranty (closes
 * D-19), the info@ address, and the Greenfleet tree planting are all confirmed
 * and now shown.
 *
 * Each of these is legally or commercially significant on a builder's site.
 * Leaving one out is correct. Approximating one is not.
 */

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="et-footer">
      <div className="et-container">
        <div className="et-grid et-grid-4">
          <div className="et-footer-brand">
            {/* White-on-transparent variant of the owner's logo (D-79). */}
            <Image
              className="et-footer-logo"
              src="/brand/etr-logo-light.webp"
              alt="Elite Touch Renovations Pty Ltd"
              width={385}
              height={320}
              loading="lazy"
            />
            <p className="et-body" style={{ color: 'var(--et-text-inverse)' }}>
              Family-run bathroom renovations across Sydney since{' '}
              {businessInfo.foundedYear}. Fixed-scope written quotes, a free
              on-site measure, and a{' '}
              {businessInfo.workmanshipWarrantyYears}-year workmanship warranty.
            </p>
            <p
              className="et-body et-footer-impact"
              style={{ color: '#e6edf7' }}
            >
              We plant one tree for every project we complete, through{' '}
              <a
                href={businessInfo.sustainability.partnerUrl}
                rel="noopener noreferrer"
                target="_blank"
                data-heatmap-label="Sustainability partner - footer"
              >
                {businessInfo.sustainability.partner}
              </a>
              .
            </p>
          </div>

          <div className="et-footer-services">
            <p className="et-footer-heading">Services</p>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}/`}
                    data-heatmap-label={`Service - ${service.title} - footer`}
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="et-footer-company">
            <p className="et-footer-heading">Company</p>
            <ul>
              <li>
                <Link href="/about-us/" data-heatmap-label="About us - footer">About us</Link>
              </li>
              <li>
                <Link href="/ai/" data-heatmap-label="Business facts - footer">Business facts</Link>
              </li>
              <li>
                <Link href="/gallery/" data-heatmap-label="Gallery - footer">Gallery</Link>
              </li>
              <li>
                <Link href="/packages/" data-heatmap-label="Packages - footer">Packages</Link>
              </li>
              <li>
                <Link href="/contact-us/" data-heatmap-label="Contact - footer">Contact us</Link>
              </li>
              <li>
                <Link href="/privacy/" data-heatmap-label="Privacy - footer">Privacy policy</Link>
              </li>
              <li>
                <Link href="/terms/" data-heatmap-label="Terms - footer">Terms of use</Link>
              </li>
              <li>
                <ConsentSettingsLink />
              </li>
            </ul>
          </div>

          <div className="et-footer-contact">
            <p className="et-footer-heading">Get in touch</p>
            <ul>
              <li>
                {/* Real tel: anchor — D-33 */}
                <a href={businessInfo.phone.href} data-heatmap-label="Call - footer">
                  {businessInfo.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${businessInfo.email.primary}`}
                  data-heatmap-label="Email - footer"
                >
                  {businessInfo.email.primary}
                </a>
              </li>
              <li>
                <Link
                  href="/contact-us/"
                  data-heatmap-label="Get a quote - footer"
                >
                  Book a free on-site measure
                </Link>
              </li>
            </ul>

            <p
              className="et-footer-heading"
              style={{ marginTop: 'var(--et-space-8)' }}
            >
              Hours
            </p>
            <ul>
              {businessInfo.hours.map((slot) => (
                <li key={slot.days} style={{ color: 'var(--et-text-inverse)' }}>
                  {slot.days}
                  <br />
                  {slot.open} – {slot.close}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="et-footer-bottom">
          <span>
            © {year} {businessInfo.legalName}
          </span>
          <span>
            NSW Builder Licence {businessInfo.builderLicence} · ABN{' '}
            {businessInfo.abn}
          </span>
          <span>
            Waterproofing to {businessInfo.standards.waterproofing} ·{' '}
            {businessInfo.workmanshipWarrantyYears}-year workmanship warranty
          </span>
          <span>
            {businessInfo.address.suburb}, {businessInfo.address.state} (
            {businessInfo.address.note.toLowerCase()})
          </span>
        </div>
      </div>
    </footer>
  )
}
