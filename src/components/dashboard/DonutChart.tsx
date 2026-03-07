"use client";

import React, { useEffect } from 'react';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { PieChart as PieChartIcon } from "lucide-react";

// 1. Types
interface PipelineData {
  shortlisted: number;
  rejected: number;
  hired: number;
}

interface DonutChartProps {
  data?: PipelineData | null;
}

const COLORS = ["#6366f1", "#ec4899", "#10b981"]; 

// 2. Custom Tooltip MUST be outside the main component
const DynamicTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;

  const { name, value, payload:dataColor } = payload[0];
  const bgColor = dataColor.fill
  return (
    <div
      className="px-4 py-2 rounded-lg shadow-md text-white"
      style={{ backgroundColor:bgColor }}
    >
      <p className="text-sm font-medium">
        {name}: {value}
      </p>
    </div>
  );
};

// 3. Main Component
export default function DonutChart({ data }: DonutChartProps) {
  const hasData = data && (data.shortlisted > 0 || data.rejected > 0 || data.hired > 0);

  const chartData = [
    { name: "Shortlisted", value: data?.shortlisted || 0 },
    { name: "Rejected", value: data?.rejected || 0 },
    { name: "Hired", value: data?.hired || 0 },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl  border border-gray-100 flex flex-col w-full h-[400px] shadow-lg hover:scale-101 transition ease">
      
      <div className="mb-2 shrink-0">
        <h3 className="text-xl font-bold text-gray-900">Application Pipeline</h3>
        <p className="text-sm text-gray-500 mt-1">Current status distribution</p>
      </div>

      <div className="flex-1 w-full h-full relative">
        {hasData ? (
          <div className='relative w-full h-full flex flex-col gap-2 '>
           <ResponsiveContainer
  width="100%"
  height="100%"
  className="[&_.recharts-sector:focus]:outline-none"
>
  <RechartsPieChart>
    <Pie
      data={chartData}
      innerRadius="55%"
      outerRadius="75%"
      paddingAngle={4}
      dataKey="value"
      stroke="none"
    >
      {chartData.map((entry, index) => (
        <Cell
          key={`cell-${index}`}
          fill={COLORS[index % COLORS.length]}
        />
      ))}
    </Pie>

    <Tooltip content={<DynamicTooltip />} />
  </RechartsPieChart>
</ResponsiveContainer>

            <div className="flex items-center justify-center flex-wrap gap-2   ">
              {chartData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: COLORS[index] }} />
                  <span className="text-sm font-medium text-gray-600">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full w-full bg-gray-50/50 rounded-xl border border-dashed border-gray-200 mt-4">
            <div className="bg-white p-3 rounded-full shadow-sm mb-3">
              <PieChartIcon className="h-8 w-8 text-gray-300" />
            </div>
            <h4 className="text-sm font-semibold text-gray-700">No applications yet</h4>
            <p className="text-xs text-gray-500 mt-1 text-center max-w-[200px]">
              Pipeline data will appear once candidates start applying.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}