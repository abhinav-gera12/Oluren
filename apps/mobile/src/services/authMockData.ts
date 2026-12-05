import type { CareRole, SessionUser } from "../session"

export type MockAuthUser = SessionUser & {
  identifiers: string[]
  email?: string
}

export const MOCK_AUTH_DELAY_MS = 500
export const OTP_LENGTH = 6

/** CareVia seeded demo identities — identifier + any 6-digit OTP. */
export const MOCK_AUTH_USERS: MockAuthUser[] = [
  {
    id: "riya",
    displayName: "Riya Kapoor",
    role: "Customer",
    customerId: "riya",
    subtitle: "Verified customer",
    email: "riya@carevia.test",
    identifiers: ["riya@carevia.test", "riya", "riya kapoor"],
  },
  {
    id: "simran",
    displayName: "Simran Kaur",
    role: "Provider",
    professionalId: "simran",
    subtitle: "Approved healthcare professional",
    email: "simran@carevia.test",
    identifiers: ["simran@carevia.test", "simran", "simran kaur"],
  },
  {
    id: "ananya",
    displayName: "Ananya Sharma",
    role: "Provider",
    professionalId: "ananya",
    subtitle: "Approved healthcare professional",
    email: "ananya@carevia.test",
    identifiers: ["ananya@carevia.test", "ananya", "ananya sharma"],
  },
  {
    id: "aditi",
    displayName: "Aditi",
    role: "Admin",
    subtitle: "Platform operations",
    email: "aditi@carevia.test",
    identifiers: ["aditi@carevia.test", "aditi"],
  },
]

export function normalizeAuthIdentifier(value: string) {
  return value.trim().toLowerCase()
}

export function findMockUser(identifier: string, role?: CareRole) {
  const normalized = normalizeAuthIdentifier(identifier)
  return MOCK_AUTH_USERS.find((user) => {
    const matchesId = user.identifiers.some(
      (item) => normalizeAuthIdentifier(item) === normalized,
    )
    if (!matchesId) return false
    if (role && user.role !== role) return false
    return true
  })
}

export function hintForRole(role: CareRole) {
  const sample = MOCK_AUTH_USERS.find((user) => user.role === role)
  return sample?.email ?? sample?.identifiers[0] ?? ""
}
