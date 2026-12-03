export const BRAND = {
  name: "CareVia",
  line: "Trusted care for your loved ones, right at home.",
} as const

export const PROVIDER_ID = "simran"

export const colors = {
  paper: "#f7f8f6",
  foam: "#ffffff",
  ink: "#25332f",
  inkSoft: "#74817b",
  spruce: "#167568",
  moss: "#125c53",
  clay: "#167568",
  clayDeep: "#125c53",
  sand: "#e7f4ef",
  line: "#e9eeeb",
  danger: "#8E342C",
  good: "#167568",
  onTeal: "#f7fffc",
  wordmark: "#167568",
} as const

export const darkColors = {
  paper: "#17211d",
  foam: "#24332d",
  ink: "#f4faf7",
  inkSoft: "#d5e4dc",
  spruce: "#1c8f78",
  moss: "#14695a",
  clay: "#d8f3ea",
  clayDeep: "#b7e6d8",
  sand: "#31463e",
  line: "#4a675c",
  danger: "#f0b4ae",
  good: "#9ee0c8",
  onTeal: "#f7fffc",
  wordmark: "#d8f3ea",
} as const

export type Palette = { [Key in keyof typeof colors]: string }

export const HOURS = [2, 4, 6, 8, 12] as const
