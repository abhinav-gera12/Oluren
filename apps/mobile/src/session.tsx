import { createContext, useContext, useMemo, useState, type ReactNode } from "react"

export type CareRole = "Customer" | "Provider" | "Admin"

const SessionContext = createContext<{
  role: CareRole
  setRole: (role: CareRole) => void
} | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<CareRole>("Customer")
  const value = useMemo(() => ({ role, setRole }), [role])
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  const value = useContext(SessionContext)
  if (!value) throw new Error("CareVia session is missing")
  return value
}
