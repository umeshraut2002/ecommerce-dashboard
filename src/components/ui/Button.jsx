import { cn } from "../../utils/cn"

export const Button = ({ className, variant = "primary", ...props }) => {
  const variants = {
    primary: "bg-indigo-500 hover:bg-indigo-400 text-white",
    ghost: "bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10",
    danger: "bg-rose-500 hover:bg-rose-400 text-white",
  }
  return (
    <button
      className={cn(
        "rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 disabled:opacity-60",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
