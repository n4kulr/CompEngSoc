import { notFound } from "next/navigation";
import { Link } from "next-view-transitions";
import type { Metadata } from "next";
import { getEventBySlug, getEventStaticParams } from "@/lib/content";
import { formatDateLong, formatDay, formatMonth, formatTime } from "@/lib/dates";
import PostBody from "@/components/modules/PostBody";
import { DuotoneImage } from "@/components/ui/DuotoneImage";

export function generateStaticParams() {
  return getEventStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return {};
  return { title: `${event.title} — CompEngSoc` };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const { startDateTime: start } = event;

  return (
    <main>
      <header className={`poster t-${event.eventType}`}>
        <div className="wrap">
          <Link href="/events" className="back">← Events</Link>
          <div>
            <h1>{event.title}</h1>
            <div className="when" aria-hidden="true">
              <p className="month">{formatMonth(start)}</p>
              <p className="numeral">{formatDay(start)}</p>
            </div>
          </div>
        </div>
      </header>
      <section className="band">
        <div className="wrap detail">
          <div>
            {event.image?.asset?._ref && (
              <DuotoneImage image={event.image} alt={event.title} duotone="none" aspectClass="aspect-[3/2]" width={1024} className="mb-8" />
            )}
            <p className="lede">{event.shortDescription ?? "More details soon."}</p>
            {event.body && <div className="mt-8"><PostBody body={event.body} /></div>}
          </div>
          <div>
            <dl className="facts">
              <div><dt>Date</dt><dd>{formatDateLong(start)}</dd></div>
              <div><dt>Time</dt><dd>{formatTime(start)}</dd></div>
              {event.location && <div><dt>Location</dt><dd>{event.location}</dd></div>}
              {event.capacity && <div><dt>Capacity</dt><dd>{event.capacity}</dd></div>}
            </dl>
            {event.ticketUrl && (
              <a className="btn" href={event.ticketUrl} target="_blank" rel="noopener noreferrer">Get tickets</a>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
