# Seven landing-page hacks (HeyTony video) — Elite Touch verdicts (2026-12-02)

The owner supplied the transcript and 51 key frames of a 508-second HeyTony video, "7 landing page hacks to increase conversion". The full summary, the frame descriptions and the verdicts for all three sites are in the 4 Elements Painting record (`docs/reel-library/HeyTony-3134314096728136.md`, private repo). This file keeps the Elite Touch verdicts where the intake check will find them.

**The lesson in one paragraph.** Put the form where people land, say exactly what they get, make it easy on a phone, ask only for what you need and let the browser fill it, show proof right where people decide, and use the thank-you screen for the next step. Change one thing at a time and measure before and after. The video is written for email sign-ups selling a PDF or a course, and it shows no real site or result.

Measured live on 2026-12-02 with Playwright at 390×844 and 1440×900. The form was opened to step 2 but never submitted.

| Hack | Verdict for Elite Touch |
|---|---|
| 1. Form above the fold | Already met: the room choice and the Google rating are in the hero (#138). `/contact-us/` puts Call first with an "Or send us your details" link, which is call-first on purpose and is kept |
| 2. Say exactly what they get | Already met: "Book a free on-site measure", "Request my free measure" |
| 3. Mobile-friendly form | Already met: fields 58px high. Touch polish done in #146 |
| 4. Embedded form, no popups | Already met: no popup or banner covers the page |
| 5. Ask for less, enable autofill | Partly met: autofill tokens are on name, phone, email and suburb, and notes and photos are folded. **New: #155.** The hidden spam trap is a field named `company`, which autofill can fill, and the server then shows "Thanks" and silently discards the enquiry. Rename it, and flag instead of drop |
| 6. Social proof right below the form | Not met at the decision point. With Send on screen, the rating is ~1,020px above on `/` and only in the hero on service pages and `/contact-us/`. **New: #156**, not before 2026-12-24 (after the #111 baseline), after #155 |
| 7. Upsell on the thank-you page | Paid upsell and countdown rejected (no low-ticket product, fake urgency). The useful part is already met: "What happens next" plus a Call button after sending |
| Change one thing, measure before and after | Already met: the #111 baseline uses clean data from 2026-11-26, and #156 is measured against it |

Rejected outright: an email-only form, a paid upsell, countdown timers, the 50% conversion target.
