import type { Metadata } from "next";
import { getUpcomingEvents, getPastEvents } from "@/lib/content";
import EventsTimeline from "@/components/modules/EventsTimeline";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Events — CompEngSoc",
  description:
    "Upcoming and past events from the UNSW Computer Engineering Society.",
};

export default async function EventsPage() {
  const [upcoming, past] = await Promise.all([
    getUpcomingEvents(),
    getPastEvents(),
  ]);
  return (
    <main>
      <PageHeader title="Events" />
      <EventsTimeline upcoming={upcoming} past={past} />
    </main>
  );
}
