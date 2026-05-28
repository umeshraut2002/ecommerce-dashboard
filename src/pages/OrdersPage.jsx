import { useState } from "react"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { orders } from "../data/mockData"
import { Card } from "../components/ui/Card"
import { DataTable } from "../components/tables/DataTable"
import { Badge } from "../components/ui/Badge"
import { Modal } from "../components/ui/Modal"
import { Button } from "../components/ui/Button"
import { PageTransition } from "../components/layout/PageTransition"

export const OrdersPage = () => {
  useDocumentTitle("Orders")
  const [selected, setSelected] = useState(null)
  const [status, setStatus] = useState("all")
  const rows = orders.filter((o) => status === "all" || o.status === status)

  return (
    <PageTransition>
      <Card>
        <div className="mb-3 flex justify-end">
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="processing">Processing</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <DataTable
          rows={rows}
          columns={[
            { key: "id", label: "Order ID" },
            { key: "customer", label: "Customer" },
            { key: "payment", label: "Payment", render: (r) => <Badge value={r.payment} /> },
            { key: "delivery", label: "Delivery", render: (r) => <Badge value={r.delivery} /> },
            { key: "status", label: "Status", render: (r) => <Badge value={r.status} /> },
          ]}
          actions={(row) => <Button variant="ghost" onClick={() => setSelected(row)}>Details</Button>}
        />
      </Card>
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Order Details">
        {selected ? (
          <div className="space-y-2 text-sm text-slate-200">
            <p>Order: {selected.id}</p>
            <p>Customer: {selected.customer}</p>
            <p>Amount: ${selected.amount}</p>
            <p>Items: {selected.items}</p>
          </div>
        ) : null}
      </Modal>
    </PageTransition>
  )
}
