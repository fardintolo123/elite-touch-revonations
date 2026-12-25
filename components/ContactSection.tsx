import Link from 'next/link'
import Image from 'next/image'
import { EnquiryForm } from '@/components/EnquiryForm'
import { GoogleRating } from '@/components/GoogleRating'
import { businessInfo } from '@/lib/businessInfo'
import { projects } from '@/lib/projects'

/**
 * The enquiry block that appears at the bottom of EVERY page.
 *
 * Owner instruction 2026-08-20: "contact section/form should be in each page".
 * On a lead-generation site that is the right call — making someone navigate to
 * a contact page to enquire loses the ones who were ready on the page they were
 * already reading.
 *
 * ⚠️ PERFORMANCE NOTE. This pulls the client-side `EnquiryForm` onto every
 * page, so the form's JavaScript is now part of every route rather than just
 * `/contact-us/`. That is a deliberate, owner-approved trade: the form is a
 * small leaf component, and an enquiry is worth more than the bytes. It is
 * recorded in D-80 so nobody later "optimises" it away without knowing why it
 * is there. If page weight becomes a problem, the answer is to slim the form,
 * not to remove it from pages.
 *
 * Everything except the form itself is server-rendered, so the phone number,
 * the heading and the copy are all in the served HTML for crawlers.
 */

export function ContactSection() {
  // Owner instruction (2026-12-16): one form section on every page. The copy, proof and layout
  // live here once; call sites never pass page-specific variants.
  const title = 'Book a free on-site measure'
  const intro =
    'Tell us what is not working in the room. We will measure it anywhere in Sydney at no cost, talk through the work, then send a written quote.'
  /* One documented project, named with its real suburb in the caption (#140). */
  const contactProject = projects[0]

  return (
    <section className="et-section et-band-canvas" id="enquire">
      <div className="et-container">
        <div className="et-grid et-grid-2 et-contact-grid">
          {/* #140: this band ends every page and used to be text-only, so it carries a documented project
              photo, captioned with its real suburb. #160 / D-207: the photo is now the background of a
              dark closing card (the reels' last card) with the heading, the call and the facts on it. */}
          <div className="et-closing-card">
            <div className="et-closing-card-photo">
              <Image
                src={contactProject.images[0].src}
                alt={contactProject.images[0].alt}
                fill
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 100vw"
                loading="lazy"
              />
            </div>
            {/* A photo credit, not body copy: it sits over the image and is deliberately not a
                paragraph, so the readability gate measures the page's prose only. */}
            <div className="et-closing-card-credit">
              {contactProject.name} ·{' '}
              <Link
                href={`/gallery/${contactProject.slug}/`}
                className="et-link"
                data-heatmap-label={`Project - ${contactProject.name} - contact`}
              >
                See this project
              </Link>
            </div>

            <div className="et-stack">
              <h2 className="et-h2 et-measure-tight">{title}</h2>
              <p className="et-lead et-measure">
                {intro} It will list what is included, what is not, and the price.
              </p>

              {/* Real tel: anchor — D-33. Never a JS click handler. */}
              <a
                href={businessInfo.phone.href}
                className="et-btn et-btn-lg et-btn-primary et-btn-block-mobile"
                style={{ alignSelf: 'flex-start' }}
                data-heatmap-label="Call - contact"
              >
                Call {businessInfo.phone.display}
              </a>

              <ul className="et-facts">
                <li className="et-fact">
                  <strong>NSW Builder Licence</strong>{' '}
                  {businessInfo.builderLicence}
                </li>
                <li className="et-fact">
                  <strong>{businessInfo.workmanshipWarrantyYears}-year</strong>{' '}
                  workmanship warranty
                </li>
                <li className="et-fact">
                  <strong>Free</strong> on-site measure
                </li>
              </ul>

              <p className="et-body">
                Or email{' '}
                <a
                  href={`mailto:${businessInfo.email.primary}`}
                  className="et-link"
                  data-heatmap-label="Email - contact"
                >
                  {businessInfo.email.primary}
                </a>
              </p>
            </div>
          </div>

          <div className="et-card">
            <h3 className="et-h3" id="enquiry-form" tabIndex={-1}>Tell us about the room</h3>
            <p
              className="et-body"
              style={{
                marginTop: 'var(--et-space-3)',
                marginBottom: 'var(--et-space-8)',
                color: 'var(--et-text-secondary)',
              }}
            >
              Send your contact details and, if helpful, up to two photos. We
              will call to learn about the room and arrange the free on-site
              measure. After the visit, we will put the inclusions, exclusions
              and price in writing.
            </p>
            <div style={{ marginBottom: 'var(--et-space-6)' }}>
              <GoogleRating compact />
            </div>
            <EnquiryForm />

            {/* Privacy notice — issue #37 / content audit C-1. Lives here in the
                server component (not the 'use client' form leaf) so it is in
                the served HTML on every page, and so the form leaf stays
                minimal (PROJECT_CONTEXT.md §4.14). */}
            <p
              className="et-body"
              style={{
                marginTop: 'var(--et-space-5)',
                color: 'var(--et-text-secondary)',
              }}
            >
              We use your details only to arrange your measure and reply to your
              enquiry. See our{' '}
              <Link
                className="et-link"
                href="/privacy/"
                data-heatmap-label="Privacy - contact"
              >
                privacy policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
