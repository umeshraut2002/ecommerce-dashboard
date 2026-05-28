import {
  ChartNoAxesColumn,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react"

export const NAV_ITEMS = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Products", path: "/products", icon: Package },
  { label: "Orders", path: "/orders", icon: ShoppingCart },
  { label: "Customers", path: "/customers", icon: Users },
  { label: "Analytics", path: "/analytics", icon: ChartNoAxesColumn },
  { label: "Settings", path: "/settings", icon: Settings },
]
