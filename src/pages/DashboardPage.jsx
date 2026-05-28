import { Card } from "../components/ui/Card"
import { Badge } from "../components/ui/Badge"
import { DataTable } from "../components/tables/DataTable"
import { OrdersAreaChart } from "../components/charts/OrdersAreaChart"
import { RevenueLineChart } from "../components/charts/RevenueLineChart"
import { PageTransition } from "../components/layout/PageTransition"
import { activities, customers, kpis, notifications, orders, products, salesSeries } from "../data/mockData"
import { useDocumentTitle } from "../hooks/useDocumentTitle"

export const DashboardPage = () => {
  useDocumentTitle("Dashboard")
  return (
    <PageTransition>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.key}>
            <p className="text-sm text-slate-400">{kpi.label}</p>
            <p className="mt-2 text-2xl font-semibold text-slate-100">
              {kpi.suffix === "$" ? `$${kpi.value.toLocaleString()}` : kpi.value.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-emerald-300">+{kpi.growth}% vs last month</p>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <h2 className="mb-3 text-lg font-semibold">Revenue overview</h2>
          <RevenueLineChart data={salesSeries} />
        </Card>
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Orders trend</h2>
          <OrdersAreaChart data={salesSeries} />
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <h2 className="mb-3 text-lg font-semibold">Recent orders</h2>
          <DataTable
            rows={orders}
            columns={[
              { key: "id", label: "Order ID" },
              { key: "customer", label: "Customer" },
              { key: "amount", label: "Amount", render: (r) => `$${r.amount}` },
              { key: "status", label: "Status", render: (r) => <Badge value={r.status} /> },
            ]}
          />
        </Card>
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Top products</h2>
          <div className="space-y-3">
            {products.slice(0, 3).map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-xl bg-white/5 p-3">
                <p>{p.name}</p>
                <Badge value={p.status} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Latest customers</h2>
          <div className="space-y-2">
            {customers.slice(0, 4).map((c) => (
              <div key={c.id} className="rounded-lg bg-white/5 p-2 text-sm">{c.name} - {c.tier}</div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Activity timeline</h2>
          <div className="space-y-2">
            {activities.map((a) => (
              <div key={a.id} className="rounded-lg bg-white/5 p-2 text-sm">{a.text} <span className="text-slate-400">({a.time})</span></div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Notifications & AI forecast</h2>
          <div className="space-y-2">
            {notifications.map((n) => <div key={n.id} className="rounded-lg bg-white/5 p-2 text-sm">{n.title}</div>)}
            <div className="rounded-lg border border-indigo-400/40 bg-indigo-500/10 p-3 text-sm text-indigo-200">
              AI predicts +14.8% sales growth in next 30 days.
            </div>
          </div>
        </Card>
      </div>
    </PageTransition>
  )
}
