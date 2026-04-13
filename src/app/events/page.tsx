import Image from "next/image";
import Link from "next/link";
import { getPastEvents, getUpcomingEvents } from "@/lib/events";
import { formatDateRange } from "@/lib/format";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Events",
  description: "Find upcoming clinics, demo days, and community meetups from Tidal North.",
  path: "/events",
});

export default function EventsPage() {
  const upcomingEvents = getUpcomingEvents();
  const pastEvents = getPastEvents();

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-5 py-14 md:px-10">
      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.15em] text-seafoam">Events</p>
        <h1 className="font-display text-6xl uppercase leading-[0.92] md:text-7xl">
          Community sessions built around real local conditions.
        </h1>
        <p className="max-w-2xl text-sm text-white/70 md:text-base">
          We run practical clinics, board demos, and community recap nights across Harbor County.
          Each event page includes schedule details and a registration path.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="font-display text-4xl uppercase">Upcoming</h2>
        <div className="grid gap-10 md:grid-cols-2">
          {upcomingEvents.map((event) => (
            <article key={event.id} className="space-y-4">
              <Link href={`/events/${event.slug}`} className="block overflow-hidden">
                <Image
                  src={event.heroImage}
                  alt={event.title}
                  width={1800}
                  height={1200}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-72 w-full object-cover"
                />
              </Link>
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.12em] text-white/60">
                  {formatDateRange(event.dateStart, event.dateEnd)}
                </p>
                <h3 className="text-3xl font-semibold">
                  <Link href={`/events/${event.slug}`}>{event.title}</Link>
                </h3>
                <p className="text-sm text-white/75">{event.summary}</p>
                <p className="text-sm text-seafoam">{event.location}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6 border-t border-white/10 pt-10">
        <h2 className="font-display text-4xl uppercase">Past Recap</h2>
        <div className="space-y-6">
          {pastEvents.map((event) => (
            <article key={event.id} className="border-b border-white/10 pb-6">
              <p className="text-xs uppercase tracking-[0.12em] text-white/60">
                {formatDateRange(event.dateStart, event.dateEnd)}
              </p>
              <h3 className="mt-1 text-2xl font-semibold">
                <Link href={`/events/${event.slug}`}>{event.title}</Link>
              </h3>
              <p className="mt-2 max-w-3xl text-sm text-white/75">{event.recap || event.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
