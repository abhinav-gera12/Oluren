import type { CareRole } from "../session"

export type AuthStackParamList = {
  ChooseRole: undefined
  Login: { role: CareRole }
  VerifyOtp: {
    role: CareRole
    identifier: string
    maskedDestination: string
  }
}

export type AppStackParamList = {
  Home: undefined
  Find: undefined
  Bookings: undefined
  Profile: undefined
  Book: { professionalId: string; serviceCode?: string }
}

export type RootStackParamList = AuthStackParamList & AppStackParamList
