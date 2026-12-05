# GA4 key events, 2026-11-28

Analytics property 453254013, Admin → Data display → Events → **Key events** tab, read on 2026-11-28
10:40 +04:30.

State after `phone_call_click` was starred on the **Recent events** tab:

- `ads_conversion_Book_appointment_1` — key event (pre-existing)
- `phone_call_click` — key event, stream `elitetouchrenovations.au` (**starred 2026-11-28**)
- `purchase` — key event, no stream data (pre-existing)

`generate_lead` is absent from both tabs: the page shows "all key events and only events from the last
28 days", and it had not fired since the CSP fix (#113). It becomes starrable with the first enquiry
after 2026-11-26. Recorded in `PROJECT_CONTEXT.md` §16 and on issue #111.

## The screenshot was removed on 2026-12-05

A PNG of the Analytics console was committed here on 2026-11-28. It contained no customer data, no
email address and no revenue figure — only event names — but it is still a screenshot of the owner's
account, and `guardrails.md` §3 and §5 say none of those belong in this public repository. The PNG was
deleted; the read-out above is the evidence that mattered. Note that it remains in git history, which
only a history rewrite could remove.
