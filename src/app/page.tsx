import Image from "next/image";
import Link from "next/link";
import { getUpcomingEvents } from "@/lib/events";
import { getFeaturedProducts } from "@/lib/products";
import { getJournalPosts } from "@/lib/journal";
import { communityGallery } from "@/data/gallery";
import { formatDateRange, formatMoney } from "@/lib/format";
import { createMetadata } from "@/lib/seo";
import { Reveal } from "@/components/ui/reveal";
import { NewsletterForm } from "@/components/ui/newsletter-form";
import { ParallaxImage } from "@/components/home/parallax-image";

export const metadata = createMetadata({
  title: "Built for people who live near the water",
  description:
    "Surf gear, coastal essentials, and community events for riders across the region.",
  path: "/",
  image:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80",
});

export default async function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const upcomingEvents = getUpcomingEvents();
  const posts = (await getJournalPosts()).slice(0, 2);

  return (
    <>
      <section className="relative min-h-[calc(100svh-4rem)] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2200&q=80"
          alt="Cold-water surf lineup at dawn"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-transparent" />
        <div className="relative mx-auto flex h-[calc(100svh-4rem)] max-w-7xl items-end px-5 pb-14 md:px-10 md:pb-20">
          <Reveal>
            <div className="max-w-xl space-y-6">
              <p className="text-sm uppercase tracking-[0.18em] text-seafoam">Tidal North</p>
              <h1 className="font-display text-6xl uppercase leading-[0.9] text-white md:text-8xl">
                Built for people who live near the water.
              </h1>
              <p className="max-w-lg text-base text-ice/90 md:text-lg">
                Surf gear, coastal essentials, and community events for riders across the region.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/shop" className="bg-seafoam px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  Shop Gear
                </Link>
                <Link href="/events" className="border border-white/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                  View Events
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-20 md:grid-cols-3 md:px-10">
        {featuredProducts.map((product) => (
          <div key={product.id}>
            <article className="space-y-4">
              <Link href={`/shop/${product.slug}`} className="block overflow-hidden">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  width={1200}
                  height={1400}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="h-80 w-full object-cover"
                />
              </Link>
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.12em] text-white/60">{product.category}</p>
                <h2 className="text-xl font-semibold">
                  <Link href={`/shop/${product.slug}`}>{product.name}</Link>
                </h2>
                <p className="text-sm text-white/75">{product.shortDescription}</p>
                <p className="text-sm font-semibold text-seafoam">{formatMoney(product.price)}</p>
              </div>
            </article>
          </div>
        ))}
      </section>

      <ParallaxImage
        src="https://images.unsplash.com/photo-1468581264429-2548ef9eb732?auto=format&fit=crop&w=2200&q=80"
        alt="Surf lineup in cold conditions"
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:px-10">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.15em] text-seafoam">Brand Story</p>
          <h2 className="font-display text-5xl uppercase leading-[0.95]">A local team built around cold-water consistency.</h2>
          <p className="max-w-xl text-base text-white/75">
            Tidal North started as a small gear table outside winter meetups. We now build practical
            equipment and host events that help riders progress safely in real regional conditions.
          </p>
          <Link href="/about" className="inline-block border border-white/25 px-5 py-3 text-xs uppercase tracking-[0.12em]">
            Read Our Story
          </Link>
        </div>

        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.15em] text-seafoam">Upcoming Events</p>
          {upcomingEvents.map((event) => (
            <article key={event.id} className="border-b border-white/10 pb-5">
              <p className="text-sm uppercase tracking-[0.12em] text-white/60">{formatDateRange(event.dateStart, event.dateEnd)}</p>
              <h3 className="mt-1 text-2xl font-semibold">
                <Link href={`/events/${event.slug}`}>{event.title}</Link>
              </h3>
              <p className="mt-2 text-sm text-white/75">{event.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 md:px-10">
        <Reveal>
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="font-display text-5xl uppercase">Community Gallery</h2>
            <p className="text-sm text-white/65">Sessions, meetups, and shoreline mornings.</p>
          </div>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-4">
          {communityGallery.map((image) => (
            <div key={image.src}>
              <Image
                src={image.src}
                alt={image.alt}
                width={900}
                height={1200}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                className="h-72 w-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-20 md:grid-cols-2 md:px-10">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.15em] text-seafoam">From the Journal</p>
          <h2 className="font-display text-5xl uppercase leading-[0.95]">Local knowledge, equipment notes, and session planning.</h2>
        </div>
        <div className="space-y-6">
          {posts.map((post) => (
            <article key={post.slug} className="border-b border-white/10 pb-5">
              <p className="text-xs uppercase tracking-[0.12em] text-white/60">{post.readingTime}</p>
              <h3 className="mt-1 text-2xl font-semibold">
                <Link href={`/journal/${post.slug}`}>{post.title}</Link>
              </h3>
              <p className="mt-2 text-sm text-white/75">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl border border-white/15 px-5 py-12 md:px-10">
        <Reveal>
          <div className="grid gap-7 md:grid-cols-[1fr_auto] md:items-end">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.15em] text-seafoam">Newsletter</p>
              <h2 className="font-display text-4xl uppercase">Get event notices and coastal updates.</h2>
            </div>
            <div className="md:w-[420px]">
              <NewsletterForm />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
