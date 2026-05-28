import { motion } from "framer-motion"
import { NavLink } from "react-router-dom"
import { NAV_ITEMS } from "../../constants/navigation"
import { cn } from "../../utils/cn"

export const Sidebar = ({ open }) => (
  <motion.aside animate={{ width: open ? 240 : 86 }} className="hidden border-r border-white/10 bg-slate-950/70 p-3 backdrop-blur-lg lg:block">
    <div className="mb-6 px-2 py-3 text-lg font-semibold text-slate-100">
      {open ? "NovaCommerce" : "NC"}
    </div>
    <nav className="space-y-2">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            cn(
              "flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-300 transition",
              isActive ? "bg-indigo-500/25 text-indigo-200" : "hover:bg-white/10"
            )
          }
        >
          <item.icon size={18} />
          {open ? <span>{item.label}</span> : null}
        </NavLink>
      ))}
    </nav>
  </motion.aside>
)
