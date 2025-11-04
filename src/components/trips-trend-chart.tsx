"use client";

import React from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

// Type definition for our chart's data points
interface TravelDataPoint {
  name: string;
  value: number;
}

// Mock data typed with our new interface
const travelData: TravelDataPoint[] = [
  { name: 'Beach', value: 50 },
  { name: 'Cultural', value: 18 },
  { name: 'City', value: 28 },
  { name: 'Nature', value: 22 },
  { name: 'Culinary', value: 42 }, // This is the highlighted category
  { name: 'Relax', value: 18 },
  { name: 'Adventure', value: 33 },
];

// Props for the CustomTooltip component
interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
}

/**
 * A custom tooltip component that matches the style in the image.
 * It's designed to show a single value in a dark, rounded box.
 */
const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="rounded-md bg-gray-900 px-3 py-1.5 text-sm text-white shadow-lg">
        <p className="font-semibold">{`${data.value}%`}</p>
      </div>
    );
  }
  return null;
};

/**
 * A custom bar component that renders each bar with a specific color.
 * The 'Culinary' bar is highlighted with a different fill color.
 */
const CustomBar: React.FC<any> = (props) => {
  const { x, y, width, height, payload } = props;
  // Use a brighter blue for the 'Culinary' bar, and a muted one for others
  const fillColor = payload.name === 'Culinary' ? 'hsl(240, 84%, 60%)' : 'hsl(240, 84%, 93%)';

  return <rect x={x} y={y} width={width} height={height} fill={fillColor} rx="4" ry="4" />;
};


export default function TripTrendCharts(): React.ReactElement {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={travelData}
        margin={{
          top: 20, // Added top margin to make space for the tooltip
          right: 10,
          left: -10,
          bottom: 0,
        }}
        barGap={10}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(240 3.7% 15.9% / 0.1)" />
        <XAxis
          dataKey="name"
          stroke="hsl(240 3.7% 15.9% / 0.5)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="hsl(240 3.7% 15.9% / 0.5)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}%`}
        />
        <Tooltip
          content={<CustomTooltip />}
          cursor={{ fill: 'transparent' }}
          position={{ y: -15 }} // Position the tooltip above the bar
        />
        <Bar
          dataKey="value"
          radius={[4, 4, 0, 0]}
          barSize={35}
          shape={<CustomBar />} // Use the custom shape to control color
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

