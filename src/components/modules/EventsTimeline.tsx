import { Link } from "next-view-transitions";
import EventTiles from "@/components/modules/EventTiles";
import { formatDate } from "@/lib/dates";
import type { PastEvent, UpcomingEvent } from "@/lib/types";

type Props = { upcoming: UpcomingEvent[]; past: PastEvent[] };

export default function EventsTimeline({ upcoming, past }: Props) {
  return (
    <>
      <section className="band paper" aria-label="Upcoming events">
        <div className="wrap">
          {upcoming.length > 0 ? <EventTiles events={upcoming} /> : <h2>Nothing booked yet</h2>}
        </div>
      </section>
      {past.length > 0 && (
        <section className="band">
          <div className="wrap">
            <div className="headRow">
              <h2>Past events</h2>
            </div>
            <div className="rows">
              {past.map((e) => (
                <Link key={e._id} href={`/events/${e.slug}`} className="row">
                  <time className="soft" dateTime={e.startDateTime}>{formatDate(e.startDateTime)}</time>
                  <h3>{e.title}</h3>
                  <span className="end">{e.eventType}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
