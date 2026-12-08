// Version F only: shared locations plus the Silicon Valley details from venture-forgesv.org.
import { locations as base, type Location } from "@/lib/content";

export const locations: Location[] = base.map((l) =>
  l.slug === "silicon-valley"
    ? {
        ...l,
        event: "Venture Forge Summit",
        dates: "March 4–5, 2027",
        venue: "Stanford University",
        note: "Second annual. Two-day, invitation-only summit.",
        photo: "/photos/silicon-valley.jpg",
        lat: 37.4275,
        lng: -122.1697,
      }
    : l,
);

// Coming-soon markers shown on the map only (no location card yet).
export const mapOnly: Location[] = [
  { slug: "new-york", city: "New York", state: "New York", status: "coming-soon", lat: 40.7128, lng: -74.006 },
  { slug: "palm-beach", city: "Palm Beach", state: "Florida", status: "coming-soon", lat: 26.7056, lng: -80.0364 },
];
