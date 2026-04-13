import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEventBySlug, getUpcomingEvents } from "@/lib/events";
import { events } from "@/data/events";
import { formatDateRange } from "@/lib/format";
import { createMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    return createMetadata({
      title: "Event",
      description: "Event details",
      path: `/events/${slug}`,
    });
  }

  return createMetadata({
    title: event.title,
    description: event.summary,
    path: `/events/${event.slug}`,
    image: event.heroImage,
  });
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const nextEvents = getUpcomingEvents()
    .filter((item) => item.slug !== event.slug)
    .slice(0, 2);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-5 py-14 md:px-10">
      <section className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <div className="space-y-4">
          <Image
            src={event.heroImage}
            alt={event.title}
            width={1800}
            height={1200}
            className="h-[460px] w-full object-cover"
            priority
            sizes="(min-width: 768px) 60vw, 100vw"
          />
        </div>
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.15em] text-seafoam">{event.status}</p>
          <h1 className="font-display text-6xl uppercase leading-[0.9]">{event.title}</h1>
          <p className="text-sm uppercase tracking-[0.12em] text-white/65">
            {formatDateRange(event.dateStart, event.dateEnd)}
          </p>
          <p className="text-sm text-white/75">{event.location}</p>
          <p className="text-base text-white/80">{event.description}</p>
          <a
            href={event.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-seafoam px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink"
          >
            Register
          </a>
          <p className="text-xs text-white/60">Registration is handled on an external sign-up page.</p>
        </div>
      </section>

      {event.recap ? (
        <section className="border-t border-white/10 pt-10">
          <h2 className="font-display text-4xl uppercase">Recap</h2>
          <p className="mt-4 max-w-4xl text-sm text-white/80">{event.recap}</p>
        </section>
      ) : null}

      {nextEvents.length > 0 ? (
        <section className="border-t border-white/10 pt-10">
          <h2 className="font-display text-4xl uppercase">More Upcoming Sessions</h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {nextEvents.map((item) => (
              <article key={item.id} className="border border-white/10 p-5">
                <p className="text-xs uppercase tracking-[0.12em] text-white/60">
                  {formatDateRange(item.dateStart, item.dateEnd)}
                </p>
                <h3 className="mt-1 text-2xl font-semibold">
                  <Link href={`/events/${item.slug}`}>{item.title}</Link>
                </h3>
                <p className="mt-2 text-sm text-white/75">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
