import { useMemo, useState } from "react"
import toast from "react-hot-toast"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { products as initialProducts } from "../data/mockData"
import { Card } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { Input } from "../components/ui/Input"
import { DataTable } from "../components/tables/DataTable"
import { Badge } from "../components/ui/Badge"
import { Modal } from "../components/ui/Modal"
import { ProductForm } from "../components/forms/ProductForm"
import { PageTransition } from "../components/layout/PageTransition"

export const ProductsPage = () => {
  useDocumentTitle("Products")
  const [products, setProducts] = useState(initialProducts)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const categories = useMemo(() => ["all", ...new Set(initialProducts.map((p) => p.category))], [])
  const filtered = products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  )

  const onSave = (values) => {
    if (editing) {
      setProducts((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...values } : p)))
      toast.success("Product updated")
    } else {
      setProducts((prev) => [...prev, { ...values, id: `P-${Date.now()}`, status: "active" }])
      toast.success("Product added")
    }
    setModalOpen(false)
    setEditing(null)
  }

  return (
    <PageTransition>
      <Card>
        <div className="mb-4 flex flex-col gap-3 md:flex-row">
          <Input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <Button onClick={() => setModalOpen(true)}>Add Product</Button>
        </div>
        <DataTable
          rows={filtered}
          columns={[
            { key: "name", label: "Product" },
            { key: "category", label: "Category" },
            { key: "price", label: "Price", render: (r) => `$${r.price}` },
            { key: "stock", label: "Stock" },
            { key: "status", label: "Status", render: (r) => <Badge value={r.status} /> },
          ]}
          actions={(row) => (
            <div className="space-x-2">
              <Button variant="ghost" onClick={() => { setEditing(row); setModalOpen(true) }}>Edit</Button>
              <Button variant="danger" onClick={() => setProducts((prev) => prev.filter((p) => p.id !== row.id))}>Delete</Button>
            </div>
          )}
        />
      </Card>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit product" : "Add product"}>
        <ProductForm initialValues={editing || {}} onSubmit={onSave} />
      </Modal>
    </PageTransition>
  )
}
