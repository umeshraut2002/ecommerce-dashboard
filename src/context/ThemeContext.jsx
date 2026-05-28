import { useEffect, useMemo, useState } from "react"
import { ThemeContext } from "./themeContextValue"

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => localStorage.getItem("theme") !== "light")

  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle("dark", isDark)
    localStorage.setItem("theme", isDark ? "dark" : "light")
  }, [isDark])

  const value = useMemo(() => ({ isDark, toggleTheme: () => setIsDark((v) => !v) }), [isDark])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
