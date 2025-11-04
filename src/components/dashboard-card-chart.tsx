"use client"

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts"

const chartData = [
  { name: "Jan", value: 600 },
  { name: "Feb", value: 800 },
  { name: "Mar", value: 1200 },
  { name: "Apr", value: 900 },
  { name: "May", value: 1000 },
  { name: "Jun", value: 1500 },
  { name: "Jul", value: 1900 },
]

export function DashboardCardChart() {
  return (
    <div style={{ width: "100%", height: "64px" }}>
      <ResponsiveContainer>
        <AreaChart
          data={chartData}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e2e8f0',
              borderRadius: '0.5rem'
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#22c55e"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#chartGradient)"
            width={160}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}