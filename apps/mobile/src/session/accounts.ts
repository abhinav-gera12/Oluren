import type { CareRole } from "./types"

export const ROLE_LABEL: Record<CareRole, string> = {
  Customer: "Customer",
  Provider: "Healthcare professional",
  Admin: "Platform admin",
}

export const ROLE_BLURB: Record<CareRole, string> = {
  Customer: "Find approved care in Chandigarh, Mohali, and Panchkula.",
  Provider: "Review paid visits and accept the ones you can take.",
  Admin: "See marketplace bookings and customer totals CareVia stored.",
}
