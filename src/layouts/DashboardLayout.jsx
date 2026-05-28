import { Outlet } from "react-router-dom"
import { useSelector } from "react-redux"
import { Sidebar } from "../components/layout/Sidebar"
import { Topbar } from "../components/layout/Topbar"

export const DashboardLayout = () => {
  const open = useSelector((state) => state.ui.sidebarOpen)
  return (
    <div className="relative flex min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(99,102,241,0.25),transparent_40%),radial-gradient(circle_at_bottom_left,_rgba(34,211,238,0.18),transparent_35%)]" />
      <Sidebar open={open} />
      <main className="relative z-10 flex-1">
        <Topbar />
        <div className="p-4 md:p-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
