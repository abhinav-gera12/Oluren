export type CareRole = "Customer" | "Provider" | "Admin"

export type SessionUser = {
  id: string
  displayName: string
  role: CareRole
  /** Provider-only: marketplace professional id used for accept/decline. */
  professionalId?: string
  /** Customer-only: marketplace customer id used when opening bookings. */
  customerId?: string
  subtitle: string
}

export type AuthSession = {
  user: SessionUser
}
