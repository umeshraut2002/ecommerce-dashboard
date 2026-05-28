import { useMemo, useState } from "react"
import { ROLES } from "../constants/roles"
import { AuthContext } from "./authContextValue"

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token")
    if (!token) return null
    return { name: "Admin User", email: "admin@novacommerce.com", role: ROLES.ADMIN }
  })

  const login = async ({ email }) => {
    localStorage.setItem("token", "demo-jwt-token")
    setUser({ name: "Admin User", email, role: ROLES.ADMIN })
  }

  const logout = () => {
    localStorage.removeItem("token")
    setUser(null)
  }

  const value = useMemo(() => ({ user, isAuthenticated: !!user, login, logout }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
