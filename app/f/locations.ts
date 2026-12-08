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
