import type { Event } from "@/types/domain";

export const events: Event[] = [
  {
    id: "evt_001",
    slug: "dawn-patrol-clinic-april",
    title: "Dawn Patrol Clinic",
    dateStart: "2026-04-20T06:15:00.000Z",
    dateEnd: "2026-04-20T09:30:00.000Z",
    location: "North Point Beach, Harbor County",
    summary: "Small-group skill session focused on positioning, paddling, and wave choice.",
    description:
      "A coached two-hour water session followed by beach-side video review. Built for intermediate riders looking to make better decisions in crowded peaks.",
    heroImage:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80",
    status: "upcoming",
    registrationUrl: "https://www.eventbrite.com/",
    imageMeta: { width: 1800, height: 1200, altQuality: "descriptive" },
  },
  {
    id: "evt_002",
    slug: "cold-water-board-demo",
    title: "Cold-Water Board Demo Day",
    dateStart: "2026-05-04T10:00:00.000Z",
    dateEnd: "2026-05-04T15:00:00.000Z",
    location: "Jetty Break Lot, North Harbor",
    summary: "Test shortboards and mids in active conditions with local shapers on-site.",
    description:
      "Try a curated lineup of shapes for punchy beach breaks and reform sections. Team riders and shapers will help with sizing and fin setup.",
    heroImage:
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1800&q=80",
    status: "upcoming",
    registrationUrl: "https://www.eventbrite.com/",
    imageMeta: { width: 1800, height: 1200, altQuality: "descriptive" },
  },
  {
    id: "evt_003",
    slug: "winter-swell-recap-night",
    title: "Winter Swell Recap Night",
    dateStart: "2026-02-14T19:00:00.000Z",
    location: "Tidal North Studio, Dockside District",
    summary: "Film recap and open discussion on local swell windows and safety calls.",
    description:
      "Community screening and discussion focused on forecasting, lineup etiquette, and safety routines from the winter run.",
    heroImage:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1800&q=80",
    status: "past",
    registrationUrl: "https://www.google.com/forms/about/",
    recap:
      "Over 80 local riders joined for film breakdowns, forecast debriefs, and a practical safety Q&A with coastal rescue volunteers.",
    imageMeta: { width: 1800, height: 1200, altQuality: "descriptive" },
  },
];
