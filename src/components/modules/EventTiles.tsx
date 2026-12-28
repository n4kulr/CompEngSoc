import { Link } from "next-view-transitions";
import { DuotoneImage } from "@/components/ui/DuotoneImage";
import { formatClock, formatDay, formatMonth } from "@/lib/dates";
import type { PastEvent, UpcomingEvent } from "@/lib/types";

/** Event posters: the first is the lead, the rest stack beside it. The colour is
 *  the event type (.t-* in site.css); a photo joins the tile once one exists. */
export default function EventTiles({ events }: { events: (UpcomingEvent | PastEvent)[] }) {
  return (
    <div className="events">
      {events.map((e, i) => (
        <Link key={e._id} href={`/events/${e.slug}`} className={`ev t-${e.eventType}${i === 0 ? " lead" : ""}`}>
          {e.image?.asset?._ref && (
            <div className="shot">
              <DuotoneImage image={e.image} alt="" duotone="none" aspectClass="aspect-[16/9]" width={960} />
            </div>
          )}
          <div className="date">
            <span className="numeral">{formatDay(e.startDateTime)}</span>
            <span className="month">{formatMonth(e.startDateTime)}<span className="kind">{e.eventType}</span></span>
          </div>
          <div>
            <h3>{e.title}</h3>
            <p>
              {formatClock(e.startDateTime)}
              {e.location && `, ${e.location}`}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
