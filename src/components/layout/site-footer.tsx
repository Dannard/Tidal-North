import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink-deep">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-2 md:px-10">
        <div>
          <p className="font-display text-3xl uppercase tracking-[0.06em] text-seafoam">Tidal North</p>
          <p className="mt-3 max-w-md text-sm text-white/70">
            Local surf lifestyle brand for people who track wind maps, wake up early, and show up for
            the lineup.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6 text-sm text-white/80">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.14em] text-white/50">Explore</p>
            <ul className="space-y-2">
              <li><Link href="/shop">Shop</Link></li>
              <li><Link href="/events">Events</Link></li>
              <li><Link href="/journal">Journal</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.14em] text-white/50">Company</p>
            <ul className="space-y-2">
              <li><Link href="/about">About</Link></li>
              <li><a href="mailto:team@tidalnorth.local">team@tidalnorth.local</a></li>
              <li><span>Harbor County</span></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
