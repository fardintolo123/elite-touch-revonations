import type { Metadata } from 'next'
import { ContactSection } from '@/components/ContactSection'
import { businessInfo } from '@/lib/businessInfo'
import { buildMetadata } from '@/lib/metadata'
import { SchemaGraph } from '@/components/SchemaGraph'
import { GoogleRating } from '@/components/GoogleRating'

/**
 * Contact us.
 *
 * This is the 301 destination for the old `/calendly/` URL. That page was the
 * WordPress site's booking page, so this one has to do the same job: get a
 * measure booked.
 *
 * The page is a SERVER component. Only the form itself is a client leaf, and
 * the form section is the shared ContactSection used at the end of every page
 * (owner instruction, 2026-12-16: one form section everywhere).
 */

export const metadata: Metadata = buildMetadata({
  path: '/contact-us/',
  title: 'Book a Free On-Site Measure',
  description:
    'Book a free on-site bathroom renovation measure anywhere in Sydney. Call Elite Touch Renovations on 0411 752 334 or send us your details.',
})

export default function ContactPage() {
  return (
    <>
      <SchemaGraph
        path="/contact-us/"
        name="Book a Free On-Site Measure"
        description="Book a free on-site bathroom renovation measure anywhere in Sydney. Call Elite Touch Renovations on 0411 752 334 or send us your details."
        pageType="ContactPage"
      />
      <section className="et-hero">
        <div className="et-container et-stack">
          <h1 className="et-h1 et-measure-tight">
            Book a free bathroom renovation measure in Sydney.
          </h1>
          <p className="et-lead et-measure">
            Tell us what is not working in the room. We measure it for free,
            then send a written quote that shows what is included, what is not
            and what it costs.
          </p>
          {/* D-184 (D-174 applied): the call and the proof sit in the hero. They used to start about
              a screen down, so the contact page showed neither on first load. */}
          <div className="et-hero-cta">
            {/* Real tel: anchor, never a JS click handler (D-33). */}
            <a
              href={businessInfo.phone.href}
              className="et-btn et-btn-lg et-btn-primary et-btn-block-mobile"
              data-heatmap-label="Call - contact page"
            >
              Call {businessInfo.phone.display}
            </a>
          </div>
          <GoogleRating compact />
          <p className="et-body">
            <a href="#enquire" className="et-link" data-heatmap-label="Get a quote - contact page">
              Or send us your details
            </a>
          </p>
        </div>
      </section>

      <section className="et-section et-band-canvas">
        <div className="et-container">
          <div className="et-grid et-grid-2">
            {/* ---- Contact routes that work today ---- */}
            <div className="et-stack">
              <h2 className="et-h2 et-measure-tight">Call or text us.</h2>
              <p className="et-body et-measure">
                Our customers often mention quick replies by phone and SMS. If
                you want to explain the room or ask whether your plans fit the
                service, calling is the simplest place to start.
              </p>

              {/* Contact details supplied by the owner on issue #2.
                  The info@elitetouchrenovations.au address was withheld while
                  it was "being set up"; the owner confirmed on 2026-08-19 that
                  it is the address to use, so it is now published. */}
              <div className="et-stack">
                <h3 className="et-h4">Contact details</h3>
                <ul
                  className="et-stack-tight"
                  style={{ marginTop: 'var(--et-space-5)' }}
                >
                  <li className="et-body-sm">
                    <strong>Phone ({businessInfo.phone.contact}):</strong>{' '}
                    <a
                      href={businessInfo.phone.href}
                      className="et-link"
                      data-heatmap-label="Call - contact details"
                    >
                      {businessInfo.phone.display}
                    </a>
                  </li>
                  <li className="et-body-sm">
                    <strong>Email:</strong>{' '}
                    <a
                      href={`mailto:${businessInfo.email.primary}`}
                      className="et-link"
                      data-heatmap-label="Email - contact details"
                    >
                      {businessInfo.email.primary}
                    </a>
                  </li>
                  <li className="et-body-sm">
                    <strong>Office:</strong> {businessInfo.address.suburb},{' '}
                    {businessInfo.address.state} ({businessInfo.address.note})
                  </li>
                  {businessInfo.hours.map((slot) => (
                    <li key={slot.days} className="et-body-sm">
                      <strong>{slot.days}:</strong> {slot.open} – {slot.close}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="et-stack">
              <h2 className="et-h3">What happens after you get in touch</h2>
              <ol
                className="et-stack-tight"
                style={{
                  marginTop: 'var(--et-space-2)',
                  listStyle: 'decimal',
                  paddingInlineStart: 'var(--et-space-8)',
                }}
              >
                <li className="et-body-sm">
                  We ask what is not working, then arrange a free measure
                  anywhere in Sydney.
                </li>
                <li className="et-body-sm">
                  We talk through the scope, the fittings and the sequence on
                  site.
                </li>
                <li className="et-body-sm">
                  You get the agreed inclusions, exclusions and price in a
                  fixed-scope written quote.
                </li>
                <li className="et-body-sm">
                  If you go ahead, we book the demolition date and keep you
                  updated as the job runs.
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
