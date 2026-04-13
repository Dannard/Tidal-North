import Image from "next/image";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About",
  description: "Learn the story and operating values behind Tidal North.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-5 py-14 md:px-10">
      <section className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-end">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.15em] text-seafoam">About Tidal North</p>
          <h1 className="font-display text-6xl uppercase leading-[0.92] md:text-7xl">
            Built from local sessions, not showroom assumptions.
          </h1>
        </div>
        <p className="text-base text-white/80">
          We are a coastal lifestyle brand focused on practical surf gear and community programs.
          Our products are selected for real shoreline weather and repeated local use, and our events
          are designed to help riders progress with safer, stronger routines.
        </p>
      </section>

      <Image
        src="https://images.unsplash.com/photo-1475483768296-6163e08872a1?auto=format&fit=crop&w=2200&q=80"
        alt="Tidal North team meeting near the coast"
        width={2200}
        height={1200}
        sizes="100vw"
        className="h-[460px] w-full object-cover"
      />

      <section className="grid gap-6 border-t border-white/10 pt-10 md:grid-cols-3">
        <article className="space-y-3">
          <h2 className="font-display text-3xl uppercase">Mission</h2>
          <p className="text-sm text-white/75">
            Build dependable products and programs that support year-round surf culture in colder
            regional water.
          </p>
        </article>
        <article className="space-y-3">
          <h2 className="font-display text-3xl uppercase">What We Sell</h2>
          <p className="text-sm text-white/75">
            Wetsuits, boards, accessories, and apparel selected around durability, comfort, and
            practical coastal use.
          </p>
        </article>
        <article className="space-y-3">
          <h2 className="font-display text-3xl uppercase">Community</h2>
          <p className="text-sm text-white/75">
            We host clinics, demo sessions, and recap nights to connect riders, share knowledge, and
            grow local confidence.
          </p>
        </article>
      </section>
    </div>
  );
}
