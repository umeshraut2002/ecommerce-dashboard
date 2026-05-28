import { useState } from "react"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { customers } from "../data/mockData"
import { Card } from "../components/ui/Card"
import { DataTable } from "../components/tables/DataTable"
import { Input } from "../components/ui/Input"
import { PageTransition } from "../components/layout/PageTransition"

export const CustomersPage = () => {
  useDocumentTitle("Customers")
  const [search, setSearch] = useState("")
  const rows = customers.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <PageTransition>
      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <div className="mb-3">
            <Input placeholder="Search customer..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <DataTable
            rows={rows}
            columns={[
              { key: "name", label: "Name" },
              { key: "email", label: "Email" },
              { key: "orders", label: "Orders" },
              { key: "totalSpent", label: "Total Spent", render: (r) => `$${r.totalSpent}` },
            ]}
          />
        </Card>
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Customer profile</h2>
          <div className="space-y-2 text-sm">
            <p className="text-slate-300">Select a customer from the table to inspect detailed profile and purchase history.</p>
            <div className="rounded-xl bg-white/5 p-3">Lifetime value and churn signals will appear here.</div>
          </div>
        </Card>
      </div>
    </PageTransition>
  )
}
