"use client";

import React from 'react';
import { Bar, CartesianGrid, Line, ComposedChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

// Mock data that resembles the structure in the image
const chartData = [
  { month: 'Jan', desktop: 620, mobile: 650, subscription: 950, total: 2220 },
  { month: 'Feb', desktop: 620, mobile: 650, subscription: 580, total: 1850 },
  { month: 'Mar', desktop: 620, mobile: 650, subscription: 1680, total: 2950 },
  { month: 'Apr', desktop: 620, mobile: 650, subscription: 500, total: 1770 },
  { month: 'May', desktop: 620, mobile: 650, subscription: 680, total: 1950 },
  { month: 'Jun', desktop: 620, mobile: 650, subscription: 550, total: 1820 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    console.log("Tooltip active!", { payload, label });
    const totalValue = payload.find(p => p.dataKey === 'total')?.value;

    const style = {
      zIndex: 1000,
      backgroundColor: 'white',
      color: '#333'
    };

    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm" style={style}>
        <div className="flex flex-col">
          <span className="text-[0.70rem] uppercase text-muted-foreground">
            {label}
          </span>
          <span className="font-bold text-foreground">
            {typeof totalValue === 'number' ? `$${totalValue.toLocaleString()}` : ''}
          </span>
        </div>
      </div>
    );
  }
  return null;
};

export default function UserGrowthChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart
        data={chartData}
        margin={{
          top: 5,
          right: 10,
          left: 10,
          bottom: 0,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(240 3.7% 15.9% / 0.1)" />
        <XAxis
          dataKey="month"
          stroke="hsl(240 3.7% 15.9% / 0.4)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="hsl(240 3.7% 15.9% / 0.4)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value / 1000}k`}
          domain={[0, 'dataMax + 500']}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(240 3.7% 15.9% / 0.1)' }} />

        {/* Stacked Bars */}
        <Bar dataKey="desktop" stackId="a" fill="hsl(221, 83%, 90%)" radius={[4, 4, 0, 0]} barSize={30} />
        <Bar dataKey="mobile" stackId="a" fill="hsl(221, 83%, 75%)" barSize={30} />
        <Bar dataKey="subscription" stackId="a" fill="hsl(221, 83%, 60%)" radius={[4, 4, 0, 0]} barSize={30} />

        {/* Line Chart on top */}
        <Line
          type="monotone"
          dataKey="total"
          stroke="hsl(221, 83%, 45%)"
          strokeWidth={2}
          dot={{
            r: 5,
            fill: 'white',
            stroke: 'hsl(221, 83%, 45%)',
            strokeWidth: 2,
          }}
          activeDot={{
            r: 7,
            fill: 'white',
            stroke: 'hsl(221, 83%, 45%)',
            strokeWidth: 2,
          }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

