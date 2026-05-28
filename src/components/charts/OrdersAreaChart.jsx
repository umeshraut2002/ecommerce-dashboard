import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export const OrdersAreaChart = ({ data }) => (
  <div className="h-72 w-full">
    <ResponsiveContainer>
      <AreaChart data={data}>
        <XAxis dataKey="month" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip />
        <Area type="monotone" dataKey="orders" stroke="#22d3ee" fill="#22d3ee33" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  </div>
)
