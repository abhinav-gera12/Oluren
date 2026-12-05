import type { CareRole, SessionUser } from "../session"
import { findMockUser, MOCK_AUTH_DELAY_MS, OTP_LENGTH, type MockAuthUser } from "./authMockData"

export type AuthResult = {
  success: boolean
  user?: SessionUser
  errorMessage?: string
}

const delay = () => new Promise<void>((resolve) => setTimeout(resolve, MOCK_AUTH_DELAY_MS))

function toSessionUser(user: MockAuthUser): SessionUser {
  return {
    id: user.id,
    displayName: user.displayName,
    role: user.role,
    professionalId: user.professionalId,
    customerId: user.customerId,
    subtitle: user.subtitle,
  }
}

function roleMismatchMessage(role: CareRole) {
  if (role === "Provider") {
    return "No provider account matches that login. Try simran@carevia.test or ananya@carevia.test."
  }
  if (role === "Admin") {
    return "No admin account matches that login. Try aditi@carevia.test."
  }
  return "No customer account matches that login. Try riya@carevia.test."
}

export const authService = {
  sendOtp: async (identifier: string, role: CareRole): Promise<AuthResult> => {
    await delay()
    const trimmed = identifier.trim()
    if (!trimmed) {
      return { success: false, errorMessage: "Enter an email or account id." }
    }
    const user = findMockUser(trimmed, role)
    if (!user) {
      const anyMatch = findMockUser(trimmed)
      if (anyMatch) {
        return { success: false, errorMessage: roleMismatchMessage(role) }
      }
      return {
        success: false,
        errorMessage: "No mock account found. Use a CareVia demo identifier for this role.",
      }
    }
    return { success: true, user: toSessionUser(user) }
  },

  verifyOtp: async (
    identifier: string,
    otp: string,
    role: CareRole,
  ): Promise<AuthResult> => {
    await delay()
    if (otp.replace(/\D/g, "").length !== OTP_LENGTH) {
      return { success: false, errorMessage: "Enter the 6-digit verification code." }
    }
    const user = findMockUser(identifier, role)
    if (!user) {
      return { success: false, errorMessage: "No mock account found for this verification." }
    }
    return { success: true, user: toSessionUser(user) }
  },
}
