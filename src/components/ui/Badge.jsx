import { cn } from "../../utils/cn"

const colors = {
  active: "bg-emerald-400/20 text-emerald-300",
  low: "bg-amber-400/20 text-amber-300",
  out: "bg-rose-400/20 text-rose-300",
  paid: "bg-emerald-400/20 text-emerald-300",
  pending: "bg-amber-400/20 text-amber-300",
  failed: "bg-rose-400/20 text-rose-300",
  completed: "bg-indigo-400/20 text-indigo-300",
  processing: "bg-cyan-400/20 text-cyan-300",
  cancelled: "bg-rose-400/20 text-rose-300",
  shipped: "bg-violet-400/20 text-violet-300",
  delivered: "bg-emerald-400/20 text-emerald-300",
  packing: "bg-amber-400/20 text-amber-300",
}

export const Badge = ({ value }) => (
  <span className={cn("rounded-full px-2 py-1 text-xs capitalize", colors[value] || "bg-slate-400/20 text-slate-300")}>{value}</span>
)
