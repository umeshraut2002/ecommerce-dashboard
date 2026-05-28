import { Bell, Menu, Moon, Sun } from "lucide-react"
import { useDispatch } from "react-redux"
import { useTheme } from "../../hooks/useTheme"
import { toggleSidebar } from "../../redux/uiSlice"

export const Topbar = () => {
  const { isDark, toggleTheme } = useTheme()
  const dispatch = useDispatch()

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-slate-950/70 px-4 py-3 backdrop-blur-lg">
      <button onClick={() => dispatch(toggleSidebar())} className="rounded-lg border border-white/10 p-2 text-slate-200">
        <Menu size={18} />
      </button>
      <div className="flex items-center gap-2">
        <button onClick={toggleTheme} className="rounded-lg border border-white/10 p-2 text-slate-200">
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="rounded-lg border border-white/10 p-2 text-slate-200">
          <Bell size={18} />
        </button>
      </div>
    </header>
  )
}
