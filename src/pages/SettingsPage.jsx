import { useState } from "react"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { Card } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { PageTransition } from "../components/layout/PageTransition"

export const SettingsPage = () => {
  useDocumentTitle("Settings")
  const [profile, setProfile] = useState({ name: "Admin User", email: "admin@novacommerce.com" })

  return (
    <PageTransition>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Profile settings</h2>
          <div className="space-y-3">
            <input className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2" value={profile.name} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} />
            <input className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2" value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} />
            <Button>Save profile</Button>
          </div>
        </Card>
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Role & notification settings</h2>
          <div className="space-y-2 text-sm text-slate-300">
            <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Email notifications</label>
            <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Push alerts</label>
            <label className="flex items-center gap-2"><input type="checkbox" /> Weekly digest</label>
            <select className="mt-3 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <option>Admin</option>
              <option>Manager</option>
              <option>Analyst</option>
            </select>
          </div>
        </Card>
      </div>
    </PageTransition>
  )
}
