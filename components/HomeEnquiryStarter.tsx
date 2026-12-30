import type { MouseEvent } from 'react'
import { startEnquiry } from '@/lib/enquiryStarter'

/**
 * The homepage room-choice starter (#138).
 *
 * D-155 makes choosing a room the hero's primary path: the choice carries the
 * canonical service answer straight into the enquiry form's heading and focus.
 * The live audit found it competing with five other equal outlined pills, so the
 * group is now one solid panel with a single label, and the first choice — a
 * bathroom renovation, the service this business is built on and the largest
 * search demand — is the one magenta primary control. The other three stay
 * outlined choices inside the same group. That is a recommendation, not a claim
 * about the visitor's room, and any of the four starts the enquiry.
 */
export function HomeEnquiryStarter({ services }: { services: string[] }) {
  function choose(event: MouseEvent<HTMLAnchorElement>, service: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    startEnquiry(service)
  }

  return (
    <div className="et-room-starter" role="group" aria-labelledby="room-starter-label">
      {/* Says what a tap does: the room choice is the hero's primary action (D-155, F13). */}
      <p id="room-starter-label" className="et-label">
        Choose a room to get started
      </p>
      <div className="et-room-choices">
        {services.map((service, index) => (
          <a
            key={service}
            href="#enquiry-form"
            className={`et-btn et-btn-md ${index === 0 ? 'et-btn-primary' : 'et-btn-secondary'}`}
            onClick={(event) => choose(event, service)}
            data-heatmap-label={`Room - ${service.replace(/ Renovations$/, '')} - home hero`}
          >
            {service.replace(/ Renovations$/, '')}
          </a>
        ))}
      </div>
    </div>
  )
}
