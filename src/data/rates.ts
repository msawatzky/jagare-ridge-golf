export interface RateRow {
  tier: string;
  holes18: string;
  holes9: string;
  note?: string;
}

export const singleRoundRates: RateRow[] = [
  {
    tier: "Adult, Shared Power Cart, Range",
    holes18: "Mon–Thu $99 / Fri–Sun & Holidays $112",
    holes9: "Mon–Thu $52 / Fri–Sun & Holidays $59"
  },
  {
    tier: "Senior (60+), Mon–Thu only (excluding holidays), Shared Power Cart, Range",
    holes18: "$89",
    holes9: "$47"
  },
  {
    tier: "Junior (18 & under), Range included, power cart not included",
    holes18: "$45",
    holes9: "$25"
  },
  {
    tier: "Late Day, Shared Power Cart, Range (4:00 pm for 18 / after 6:00 pm for 9)",
    holes18: "Fri–Sun & Holidays $95",
    holes9: "Fri–Sun & Holidays $50"
  },
  {
    tier: "Early Bird (prior to 9:00 am), Mon–Thu only (excluding holidays), Shared Power Cart, Range",
    holes18: "$86",
    holes9: "$45"
  },
  {
    tier: "10 Round Package (9-hole package valid Mon–Fri, weekends after 3:00 pm only)",
    holes18: "$950",
    holes9: "$490"
  }
];

export const clubRentals = [
  { item: "Club Rental — 9 Holes", price: "$25.00" },
  { item: "Club Rental — 18 Holes", price: "$50.00" }
];

export const tournamentRates = [
  { holes: "9 Holes", weekday: "$65", weekend: "$72", note: "Booked at certain times only" },
  { holes: "18 Holes", weekday: "$119", weekend: "$129", note: "Per person, includes golf, cart, and range" }
];

export const ratesNotes = [
  "All prices plus GST unless noted otherwise.",
  "Personal Multi-Play Packages — SOLD OUT for 2026.",
  "Corporate Multi-Play Packages — SOLD OUT for 2026.",
  "Shotgun and 9-hole events are subject to availability and specific dates/times."
];
