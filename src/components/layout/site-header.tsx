import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { CartDrawer } from "@/components/cart/cart-drawer";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10">
        <Link href="/" className="font-display text-2xl uppercase tracking-[0.08em] text-seafoam">
          Tidal North
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.15em] text-white/80 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <CartDrawer />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

function MobileNav() {
  return (
    <details className="relative md:hidden">
      <summary className="cursor-pointer list-none text-xs uppercase tracking-[0.15em] text-white/90">
        Menu
      </summary>
      <div className="absolute right-0 mt-3 min-w-48 border border-white/10 bg-ink p-4">
        <ul className="space-y-3">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-xs uppercase tracking-[0.15em] text-white/85">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
