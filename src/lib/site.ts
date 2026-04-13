export const siteConfig = {
  name: "Tidal North",
  description:
    "Surf gear, coastal essentials, and community events for riders across the region.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  nav: [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/events", label: "Events" },
    { href: "/journal", label: "Journal" },
    { href: "/about", label: "About" },
  ],
};
