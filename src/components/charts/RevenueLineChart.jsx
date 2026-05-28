import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export const RevenueLineChart = ({ data }) => (
  <div className="h-72 w-full">
    <ResponsiveContainer>
      <LineChart data={data}>
        <XAxis dataKey="month" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip />
        <Line type="monotone" dataKey="revenue" stroke="#818cf8" strokeWidth={3} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </div>
)
