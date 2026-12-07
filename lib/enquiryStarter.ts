const START_EVENT = 'etr:choose-room'

/**
 * What a starter hands to the enquiry form. `service` is a canonical service title. #160 adds the
 * planner's answers: `startTiming` is one of `ENQUIRY_START_TIMING_OPTIONS`' values, and `note` is a
 * plain line the form puts at the top of the optional message, where the visitor can edit or delete
 * it before sending. Neither adds a field or changes what the server action accepts.
 */
export type EnquiryStart = {
  service: string
  startTiming?: string
  note?: string
}

declare global {
  interface Window {
    __etrEnquiryStart?: EnquiryStart
  }
}

// Park one choice until the existing form hydrates; consume it once.
export function startEnquiry(service: string, extras: Omit<EnquiryStart, 'service'> = {}): void {
  window.__etrEnquiryStart = { service, ...extras }
  window.dispatchEvent(new Event(START_EVENT))
}

export function listenForEnquiryStart(apply: (choice: EnquiryStart) => void): () => void {
  const consume = () => {
    const choice = window.__etrEnquiryStart
    if (!choice) return
    delete window.__etrEnquiryStart
    apply(choice)
  }
  window.addEventListener(START_EVENT, consume)
  consume()
  return () => window.removeEventListener(START_EVENT, consume)
}
