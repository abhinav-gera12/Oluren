export type CareRole = "helper" | "nurse" | "doctor";

export const BRAND = {
  name: "Oluren",
  pronunciation: "oh-loo-ren",
  line: "Home care, with the receipt in the open.",
} as const;

export const colors = {
  paper: "#F3EEE6",
  foam: "#FBF7F2",
  ink: "#172421",
  inkSoft: "#3E4A46",
  spruce: "#1E4A43",
  moss: "#2F6F62",
  clay: "#D4652F",
  clayDeep: "#A84B1E",
  sand: "#E6D3BE",
  line: "#E2D5C6",
  danger: "#8E342C",
  good: "#1F6B45",
} as const;

/** At or under 5 km, ₹0. Above 5 km, ₹20 for every kilometre of the whole one-way trip. */
export function travelFeeInr(distanceKm: number): number {
  if (!Number.isFinite(distanceKm) || distanceKm <= 5) return 0;
  return Math.round(distanceKm * 20);
}

export function commissionRate(role: CareRole): number {
  if (role === "helper") return 0.12;
  if (role === "nurse") return 0.15;
  return 0.1;
}

export type QuoteInput = {
  role: CareRole;
  hourlyRate: number;
  hours: number;
  distanceKm: number;
  platformFeeRate?: number;
};

export type Quote = {
  role: CareRole;
  careInr: number;
  travelInr: number;
  platformFeeInr: number;
  customerPaysInr: number;
  commissionInr: number;
  caregiverReceivesInr: number;
  platformKeepsInr: number;
  needsSecondConfirm: boolean;
};

export function quoteVisit(input: QuoteInput): Quote {
  const hours = input.role === "doctor" ? 1 : Math.max(1, input.hours);
  const careInr = Math.round(input.hourlyRate * hours);
  const travelInr = travelFeeInr(input.distanceKm);
  const platformFeeRate = input.platformFeeRate ?? 0.05;
  const platformFeeInr = Math.round(careInr * platformFeeRate);
  const rawCommission = Math.round(careInr * commissionRate(input.role));
  const commissionInr = input.role === "doctor" ? Math.min(rawCommission, 149) : rawCommission;
  const customerPaysInr = careInr + travelInr + platformFeeInr;
  const caregiverReceivesInr = careInr - commissionInr + travelInr;
  return {
    role: input.role,
    careInr,
    travelInr,
    platformFeeInr,
    customerPaysInr,
    commissionInr,
    caregiverReceivesInr,
    platformKeepsInr: commissionInr + platformFeeInr,
    needsSecondConfirm: travelInr > 300,
  };
}

export type Provider = {
  id: string;
  name: string;
  role: CareRole;
  city: string;
  years: number;
  rating: number;
  hourlyRate: number;
  skills: string[];
  distanceKm: number;
  gender: "woman" | "man";
};

export const cities = [
  "Delhi NCR",
  "Mumbai",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Lucknow",
] as const;

export const catalogue = [
  { id: "helper-hour", role: "helper" as const, title: "Helper by the hour", hours: 2, blurb: "Bathing, meals, mobility, company, medicine reminders." },
  { id: "helper-12", role: "helper" as const, title: "Helper, 12 hours", hours: 12, blurb: "A full day or night shift." },
  { id: "nurse-hour", role: "nurse" as const, title: "Nurse by the hour", hours: 3, blurb: "Vitals, wound care, injections. A prescription is required." },
  { id: "nurse-12", role: "nurse" as const, title: "Nurse, 12 hours", hours: 12, blurb: "Bedside clinical cover for a day or a night." },
  { id: "doctor-visit", role: "doctor" as const, title: "Doctor visit", hours: 1, blurb: "A consultation at home. Not a shift, and not an ICU." },
];

export const providers: Provider[] = [
  { id: "n-meera", name: "Meera Iyer", role: "nurse", city: "Bengaluru", years: 6, rating: 4.9, hourlyRate: 280, skills: ["Vitals", "Wound care", "Injection"], distanceKm: 3.2, gender: "woman" },
  { id: "n-farah", name: "Farah Qureshi", role: "nurse", city: "Mumbai", years: 8, rating: 4.8, hourlyRate: 320, skills: ["Post-surgery", "Catheter", "Vitals"], distanceKm: 8.4, gender: "woman" },
  { id: "n-arjun", name: "Arjun Das", role: "nurse", city: "Kolkata", years: 5, rating: 4.7, hourlyRate: 250, skills: ["Vitals", "Injection", "Elder care"], distanceKm: 12, gender: "man" },
  { id: "n-latha", name: "Latha Rao", role: "nurse", city: "Hyderabad", years: 11, rating: 4.9, hourlyRate: 300, skills: ["Wound care", "Dementia"], distanceKm: 5.1, gender: "woman" },
  { id: "h-sunita", name: "Sunita Pal", role: "helper", city: "Delhi NCR", years: 4, rating: 4.8, hourlyRate: 140, skills: ["Mobility", "Meals", "Companionship"], distanceKm: 2.4, gender: "woman" },
  { id: "h-imran", name: "Imran Sheikh", role: "helper", city: "Lucknow", years: 7, rating: 4.6, hourlyRate: 130, skills: ["Night shift", "Mobility"], distanceKm: 6.5, gender: "man" },
  { id: "h-kavya", name: "Kavya Nair", role: "helper", city: "Chennai", years: 3, rating: 4.7, hourlyRate: 150, skills: ["Meals", "Medicine reminders"], distanceKm: 4.8, gender: "woman" },
  { id: "d-sen", name: "Dr. Anil Sen", role: "doctor", city: "Kolkata", years: 14, rating: 4.9, hourlyRate: 1500, skills: ["Geriatrics", "Home visit"], distanceKm: 7.2, gender: "man" },
  { id: "d-shah", name: "Dr. Riya Shah", role: "doctor", city: "Ahmedabad", years: 9, rating: 4.8, hourlyRate: 1200, skills: ["General medicine"], distanceKm: 15, gender: "woman" },
  { id: "n-pooja", name: "Pooja Kulkarni", role: "nurse", city: "Pune", years: 4, rating: 4.6, hourlyRate: 260, skills: ["Vitals", "Elder care"], distanceKm: 20, gender: "woman" },
];

export function providersFor(role: CareRole, city?: string): Provider[] {
  return providers
    .filter((p) => p.role === role && (!city || p.city === city))
    .sort((a, b) => a.distanceKm - b.distanceKm || b.rating - a.rating);
}

export function inr(amount: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}
