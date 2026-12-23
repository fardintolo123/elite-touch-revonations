import type { Metadata } from 'next'
import Link from 'next/link'
import { businessInfo } from '@/lib/businessInfo'
import { buildMetadata } from '@/lib/metadata'
import { SchemaGraph } from '@/components/SchemaGraph'
import { ExternalLink } from '@/components/ExternalLink'
import { PageHero } from '@/components/PageHero'
import { FlowDiagram } from '@/components/FlowDiagram'
import { formatMonthYear } from '@/lib/dateLabels'

/**
 * Privacy policy.
 *
 * Issue #37 / content audit C-1: the site runs a live enquiry form that
 * collects name, phone, email, suburb, service, preferred start timing and a
 * message, and there was no privacy page and no notice near the form. Google's
 * QRG lists a privacy policy as a trust signal for any site collecting personal
 * information.
 *
 * ⚠️ EVERY LINE HERE MUST STAY TRUE TO WHAT THE CODE ACTUALLY DOES. It is not
 * boilerplate. Sources:
 *   - `lib/actions.ts` — the enquiry action: office email + customer
 *     confirmation email via RESEND, best-effort copy to SUPABASE (`enquiries`
 *     table). Honeypot field `company` is discarded, not stored. Up to 2
 *     optional photos (D-150) are compressed in the browser, uploaded to a
 *     private SUPABASE Storage bucket and attached to the office email only —
 *     never to the customer confirmation email.
 *   - `app/layout.tsx`, `lib/consent.ts` and `components/analytics/*` — the
 *     first-party consent choice gates GTM/GA4 (D-112 / D-32) and the heatmap
 *     collector. Analytics does not load before permission.
 *   - Hosting is VERCEL (D-68), which keeps standard request logs.
 * If any of those change, change this page and bump
 * `businessInfo.privacyUpdated`.
 *
 * Plain language on purpose: this page is in `scripts/check-readability.mjs`
 * and must pass Flesch ≥ 60 like every other page (D-109). Short sentences,
 * common words — a privacy policy nobody can read is not a trust signal.
 *
 * Server component. Inherits `index, follow` from the root layout — that is
 * correct, we want this page found.
 */

export const metadata: Metadata = buildMetadata({
  path: '/privacy/',
  title: 'Privacy Policy',
  description:
    'How Elite Touch Renovations collects and uses the details you send through our enquiry form, who else handles them, and how to ask us to correct or delete them.',
})

const updated = formatMonthYear(businessInfo.privacyUpdated)

export default function PrivacyPage() {
  return (
    <>
      <SchemaGraph
        path="/privacy/"
        name="Privacy Policy"
        description="How Elite Touch Renovations collects and uses the details you send through our enquiry form, who else handles them, and how to ask us to correct or delete them."
      />
      <PageHero
        title="Our privacy policy"
        cta={false}
        leads={[
          'This page explains what personal details we collect, why we collect them, and what we do with them. It covers the enquiry form on this website and the emails you send us.',
          `Last updated ${updated}.`,
        ]}
      />

      <section className="et-section et-band-canvas">
        <div className="et-container et-container-narrow et-stack">
          <h2 className="et-h2 et-measure-tight">What we collect</h2>
          <p className="et-body et-measure">
            When you fill in the enquiry form, we ask for:
          </p>
          <ul className="et-checklist">
            <li className="et-body-sm">your name</li>
            <li className="et-body-sm">your phone number</li>
            <li className="et-body-sm">your email address</li>
            <li className="et-body-sm">your suburb, if you choose to add it</li>
            <li className="et-body-sm">
              which room you want to renovate, if you choose to pick one
            </li>
            <li className="et-body-sm">
              when you would like to start, if you choose to pick a time
            </li>
            <li className="et-body-sm">any message you choose to write</li>
            <li className="et-body-sm">
              up to 2 photos of the room, if you choose to attach them
            </li>
          </ul>
          <p className="et-body et-measure">
            We do not ask for anything else. We do not take payment details on
            this website.
          </p>
          <p className="et-body et-measure">
            If you email or call us instead, we hold whatever you send us in that
            message or tell us on that call.
          </p>
        </div>
      </section>

      <section className="et-section et-band-surface">
        <div className="et-container et-container-narrow et-stack">
          <h2 className="et-h2 et-measure-tight">Why we collect it</h2>
          <p className="et-body et-measure">
            We use your details for one thing: to reply to your enquiry and
            arrange your free on-site measure. Your phone number and email are
            how we reach you. Your suburb tells us where the job is. Your room
            choice and preferred start help us understand what you need. Your
            message and any photos help us come prepared.
          </p>
          <p className="et-body et-measure">
            We do not use your details for marketing. We do not sell them or rent
            them to anyone.
          </p>
        </div>
      </section>

      <section className="et-section et-band-canvas">
        <div className="et-container et-container-narrow et-stack">
          <h2 className="et-h2 et-measure-tight">Who else handles it</h2>
          <p className="et-body et-measure">
            To run the enquiry form we use two other companies. They only handle
            the details you put in the form, and only to do the job we ask them
            to do.
          </p>
          <ul className="et-checklist">
            <li className="et-body-sm">
              <strong>
                <ExternalLink href="https://resend.com">Resend</ExternalLink>
              </strong>{' '}
              sends your enquiry to our office inbox, and sends you a
              confirmation email.
            </li>
            <li className="et-body-sm">
              <strong>
                <ExternalLink href="https://supabase.com">Supabase</ExternalLink>
              </strong>{' '}
              keeps a copy of your enquiry, so we still have it if an email goes
              missing, and stores any photos you attach in a private area only
              our office can access.
            </li>
          </ul>
          <FlowDiagram
            id="privacy-flow"
            heading="Who handles an enquiry"
            caption="How an enquiry reaches us. Vercel also keeps standard server logs."
            steps={[
              {
                label: 'You send an enquiry',
                detail: 'Through the form on this website',
              },
              {
                label: 'Resend sends it',
                detail: 'To our office inbox and to you',
              },
              {
                label: 'Supabase keeps a copy',
                detail: 'Plus any photos, stored privately',
              },
            ]}
          />
          <p className="et-body et-measure">
            Our website is hosted by{' '}
            <strong>
              <ExternalLink href="https://vercel.com">Vercel</ExternalLink>
            </strong>
            , which keeps standard server logs, such as the pages requested and
            the browser type.
          </p>
          <p className="et-body et-measure">
            We will also share your details if the law requires it.
          </p>
        </div>
      </section>

      <section className="et-section et-band-surface">
        <div className="et-container et-container-narrow et-stack">
          <h2 className="et-h2 et-measure-tight">Analytics and cookies</h2>
          <p className="et-body et-measure">
            We use analytics only after you agree. If you allow it, we load
            Google Analytics through Google Tag Manager. It counts visits and
            records things like the pages you view, roughly where you are, your
            device type and some interactions, and Google Analytics sets cookies
            in your browser. If you do not allow it, Google Tag Manager and
            Google Analytics do not load. If you withdraw permission later, we
            stop measuring and reload the page so those tools are removed. You
            can change your choice at any time from &ldquo;Cookie settings&rdquo;
            in the footer.
          </p>
          <p className="et-body et-measure">
            We also keep a first-party heatmap. When you allow analytics, it
            records the page you visited, the type of device, where you clicked
            on the page, labels on selected controls, and how far you
            scrolled, at 25%, 50%, 75% and 100%. It does not record your name,
            email, phone number, form answers, typed text, search terms, query
            strings, mouse movements, screenshots, visitor or session IDs, or
            your IP address.
          </p>
          <p className="et-body et-measure">
            The first-party events are stored in our Supabase database and
            deleted after 90 days. To stop abuse, the server keeps a one-way
            code derived from your connection address for rate limiting for up
            to one day. It is not your address and is not linked to your heatmap
            records. Your browser&apos;s Do Not Track
            or Global Privacy Control signal, and automated browsers, stop the
            heatmap and Google Analytics.
          </p>
          <p className="et-body et-measure">
            Your choice is stored in a first-party cookie called
            &ldquo;analytics_consent&rdquo; for 180 days. It contains only your
            decision. The heatmap is first-party; we do not load a third-party
            heatmap script. Your browser settings let you block or delete
            cookies at any time.
          </p>
        </div>
      </section>

      <section className="et-section et-band-canvas">
        <div className="et-container et-container-narrow et-stack">
          <h2 className="et-h2 et-measure-tight">How long we keep it</h2>
          <p className="et-body et-measure">
            We keep enquiry records for as long as we may need them for the job
            and for our normal business records. When we no longer need them, we
            delete them.
          </p>
        </div>
      </section>

      <section className="et-section et-band-surface">
        <div className="et-container et-container-narrow et-stack">
          <h2 className="et-h2 et-measure-tight">Your choices</h2>
          <p className="et-body et-measure">
            You can ask us what details we hold about you. You can ask us to
            correct them, or to delete them. Email{' '}
            <a
              className="et-link"
              href={`mailto:${businessInfo.email.primary}`}
            >
              {businessInfo.email.primary}
            </a>{' '}
            or call{' '}
            <a className="et-link" href={businessInfo.phone.href}>
              {businessInfo.phone.display}
            </a>{' '}
            and we will sort it out.
          </p>
          <p className="et-body et-measure">
            You do not have to use the form. You can call or email us instead.
          </p>
        </div>
      </section>

      <section className="et-section et-band-canvas">
        <div className="et-container et-container-narrow et-stack">
          <h2 className="et-h2 et-measure-tight">Changes to this policy</h2>
          <p className="et-body et-measure">
            If we change how we handle your details, we will update this page and
            change the date at the top.
          </p>
        </div>
      </section>

      <section className="et-section et-band-surface">
        <div className="et-container et-container-narrow et-stack">
          <h2 className="et-h2 et-measure-tight">Contact us</h2>
          <p className="et-body et-measure">
            If you have a question about your privacy, or a complaint about how we
            have handled your details, contact us:
          </p>
          <ul className="et-stack-tight">
            <li className="et-body-sm">{businessInfo.legalName}</li>
            <li className="et-body-sm">ABN {businessInfo.abn}</li>
            <li className="et-body-sm">
              Email:{' '}
              <a
                className="et-link"
                href={`mailto:${businessInfo.email.primary}`}
              >
                {businessInfo.email.primary}
              </a>
            </li>
            <li className="et-body-sm">
              Phone:{' '}
              <a className="et-link" href={businessInfo.phone.href}>
                {businessInfo.phone.display}
              </a>
            </li>
            <li className="et-body-sm">
              Post: {businessInfo.address.suburb},{' '}
              {businessInfo.address.state} ({businessInfo.address.note})
            </li>
          </ul>
          <p className="et-body et-measure">
            See also our{' '}
            <Link className="et-link" href="/terms/">
              website terms of use
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}
