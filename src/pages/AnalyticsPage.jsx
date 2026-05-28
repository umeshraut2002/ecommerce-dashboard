import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { Card } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { heatmapData, revenueByChannel } from "../data/mockData"
import { PageTransition } from "../components/layout/PageTransition"

export const AnalyticsPage = () => {
  useDocumentTitle("Analytics")
  return (
    <PageTransition>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Revenue by channel</h2>
            <Button>Export Report</Button>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={revenueByChannel}>
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="value">
                  {revenueByChannel.map((_, idx) => <Cell key={idx} fill={["#818cf8", "#22d3ee", "#a78bfa", "#34d399"][idx % 4]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Sales heatmap</h2>
          <div className="grid grid-cols-7 gap-2">
            {heatmapData.map((item) => (
              <div key={item.day} className="rounded-lg border border-white/10 p-3 text-center">
                <p className="text-xs text-slate-400">{item.day}</p>
                <p className="font-semibold text-cyan-300">{item.value}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageTransition>
  )
}
