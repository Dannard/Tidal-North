import { events } from "@/data/events";

export function getUpcomingEvents() {
  return events
    .filter((event) => event.status === "upcoming")
    .sort((a, b) => +new Date(a.dateStart) - +new Date(b.dateStart));
}

export function getPastEvents() {
  return events
    .filter((event) => event.status === "past")
    .sort((a, b) => +new Date(b.dateStart) - +new Date(a.dateStart));
}

export function getEventBySlug(slug: string) {
  return events.find((event) => event.slug === slug);
}
