export const kpis = [
  { key: "sales", label: "Total Sales", value: 128900, suffix: "$", growth: 18.4 },
  { key: "revenue", label: "Revenue", value: 84620, suffix: "$", growth: 12.2 },
  { key: "orders", label: "Orders", value: 4321, growth: 9.3 },
  { key: "customers", label: "Customers", value: 1892, growth: 6.1 },
]

export const salesSeries = [
  { month: "Jan", revenue: 12000, orders: 340 },
  { month: "Feb", revenue: 13800, orders: 390 },
  { month: "Mar", revenue: 15400, orders: 440 },
  { month: "Apr", revenue: 16500, orders: 490 },
  { month: "May", revenue: 18400, orders: 530 },
  { month: "Jun", revenue: 21200, orders: 610 },
]

export const revenueByChannel = [
  { name: "Organic", value: 35 },
  { name: "Paid", value: 27 },
  { name: "Referral", value: 18 },
  { name: "Social", value: 20 },
]

export const heatmapData = [
  { day: "Mon", value: 34 },
  { day: "Tue", value: 52 },
  { day: "Wed", value: 41 },
  { day: "Thu", value: 64 },
  { day: "Fri", value: 77 },
  { day: "Sat", value: 48 },
  { day: "Sun", value: 29 },
]

export const products = [
  { id: "P-1021", name: "Aero Sneakers", category: "Footwear", price: 149, stock: 58, status: "active", image: "https://picsum.photos/seed/aero/80" },
  { id: "P-1022", name: "Nova Headphones", category: "Electronics", price: 89, stock: 12, status: "low", image: "https://picsum.photos/seed/nova/80" },
  { id: "P-1023", name: "Zen Hoodie", category: "Apparel", price: 64, stock: 0, status: "out", image: "https://picsum.photos/seed/zen/80" },
  { id: "P-1024", name: "Pulse Smartwatch", category: "Electronics", price: 239, stock: 24, status: "active", image: "https://picsum.photos/seed/pulse/80" },
]

export const orders = [
  { id: "ORD-9811", customer: "Ava Cooper", amount: 219, payment: "paid", delivery: "shipped", status: "completed", items: 2, date: "2026-05-24" },
  { id: "ORD-9812", customer: "Liam Scott", amount: 79, payment: "pending", delivery: "packing", status: "processing", items: 1, date: "2026-05-25" },
  { id: "ORD-9813", customer: "Mia Stone", amount: 339, payment: "paid", delivery: "delivered", status: "completed", items: 4, date: "2026-05-26" },
  { id: "ORD-9814", customer: "Noah Reed", amount: 112, payment: "failed", delivery: "pending", status: "cancelled", items: 1, date: "2026-05-26" },
]

export const customers = [
  { id: "C-1001", name: "Ava Cooper", email: "ava@example.com", totalSpent: 1230, orders: 7, tier: "gold", joined: "2025-12-11" },
  { id: "C-1002", name: "Noah Reed", email: "noah@example.com", totalSpent: 760, orders: 4, tier: "silver", joined: "2026-01-09" },
  { id: "C-1003", name: "Mia Stone", email: "mia@example.com", totalSpent: 2390, orders: 11, tier: "platinum", joined: "2025-09-19" },
  { id: "C-1004", name: "Liam Scott", email: "liam@example.com", totalSpent: 320, orders: 2, tier: "bronze", joined: "2026-04-01" },
]

export const activities = [
  { id: 1, text: "New order ORD-9813 created", time: "5m ago" },
  { id: 2, text: "Inventory alert for Nova Headphones", time: "26m ago" },
  { id: 3, text: "Weekly report exported", time: "1h ago" },
]

export const notifications = [
  { id: 1, title: "Payment failure detected", type: "warning" },
  { id: 2, title: "Top product surpassed forecast", type: "success" },
  { id: 3, title: "3 tickets awaiting response", type: "info" },
]
