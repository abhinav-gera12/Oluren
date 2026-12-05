import { NativeModules, Platform } from "react-native"

export type CareQuote = {
  id: number
  professional_id: string
  service_code: string
  duration_hours: number
  service_fee_paise: number
  travel_fee_paise: number
  customer_pays_paise: number
  commission_paise: number
  caregiver_receives_paise: number
}

export type Catalogue = {
  cities: { code: string; name: string }[]
  services: { code: string; name: string }[]
}

export type Professional = {
  id: string
  name: string
  role: string
  hourly_rate_paise: number
  public_area: string
  road_distance_km: string
  years: number
  rating: string
  service_codes: string[]
}

export type CareBooking = {
  id: number
  reference: string
  state: string
  confirmed: boolean
  customer_id: string
  professional_id: string
  professional_name: string
  professional_role: string
  service_code: string
  service_name: string
  duration_hours: number
  service_fee_paise: number
  travel_fee_paise: number
  customer_pays_paise: number
  commission_paise: number
  caregiver_receives_paise: number
  public_area: string
  preferred_on: string | null
}

export type PaidBooking = {
  payment_id: number
  booking: CareBooking
}

const API = apiOrigin()

function devMachineHost() {
  if (Platform.OS === "web") return typeof location === "undefined" ? "" : location.hostname
  try {
    const source = (NativeModules as { SourceCode?: { scriptURL?: string; getConstants?: () => { scriptURL?: string } } }).SourceCode
    const scriptURL = source?.getConstants?.().scriptURL ?? source?.scriptURL
    return scriptURL ? new URL(scriptURL).hostname : ""
  } catch {
    return ""
  }
}

function apiOrigin() {
  const configured = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, "")
  const remote = configured && !/^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(configured)
  if (remote && configured) return configured
  const host = devMachineHost()
  if (host && host !== "localhost" && host !== "127.0.0.1") return `http://${host}:8000`
  return configured || "http://localhost:8000"
}

const SERVICE_TITLES: Record<string, string> = {
  home_nursing: "Home nursing",
  elderly_care: "Elderly care",
  general_caregiving: "General caregiving",
}

export function serviceTitle(code: string) {
  return SERVICE_TITLES[code] ?? code
}

export function inrFromPaise(paise: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(paise / 100)
}

async function apiError(response: Response) {
  try {
    const body = (await response.json()) as { error?: { message?: string } | string }
    if (typeof body.error === "string") return body.error
    if (body.error?.message) return body.error.message
  } catch {
    /* The body is not JSON. */
  }
  return `CareVia API ${response.status}`
}

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API}${path}`)
  if (!response.ok) throw new Error(await apiError(response))
  return response.json() as Promise<T>
}

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error(await apiError(response))
  return response.json() as Promise<T>
}

export function getCatalogue() {
  return getJson<Catalogue>("/api/catalogue")
}

export function listProfessionals(city: string, service?: string) {
  const query = new URLSearchParams({ city })
  if (service) query.set("service", service)
  return getJson<{ professionals: Professional[] }>(`/api/professionals?${query}`)
}

export function createQuote(input: { professional_id: string; service_code: string; duration_hours: number }) {
  return postJson<CareQuote>("/api/quotes", input)
}

export function createBooking(quoteId: number, preferredOn?: string, customerId = "riya") {
  return postJson<CareBooking>("/api/bookings", {
    quote_id: quoteId,
    customer_id: customerId,
    ...(preferredOn ? { preferred_on: preferredOn } : {}),
  })
}

export function confirmSandboxPayment(bookingId: number, idempotencyKey: string) {
  return postJson<PaidBooking>("/api/payments/sandbox/confirm", {
    booking_id: bookingId,
    idempotency_key: idempotencyKey,
  })
}

export function listBookings(professionalId?: string) {
  const query = professionalId ? `?${new URLSearchParams({ professional_id: professionalId })}` : ""
  return getJson<{ bookings: CareBooking[] }>(`/api/bookings${query}`)
}

export function acceptBooking(bookingId: number, professionalId: string) {
  return postJson<CareBooking>(`/api/bookings/${bookingId}/accept`, { professional_id: professionalId })
}

export function declineBooking(bookingId: number, professionalId: string) {
  return postJson<CareBooking>(`/api/bookings/${bookingId}/decline`, { professional_id: professionalId })
}
