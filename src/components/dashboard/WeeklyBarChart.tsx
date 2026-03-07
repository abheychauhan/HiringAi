"use client";

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, BarChart2 } from 'lucide-react'; // <-- Added BarChart2 for empty state

// 1. Define the exact shape of the data
interface WeeklyData {
  day: string;
  newApps: number;
  interviews: number;
}

interface WeeklyActivityProps {
  // Allow data to optionally be undefined or null just in case the API fails
  data?: WeeklyData[] | null; 
}

// 2. Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-2xl shadow-[0px_4px_20px_rgba(0,0,0,0.08)] border border-gray-50 min-w-[120px]">
        <p className="text-gray-900 font-medium mb-3">{label}</p>
        <p className="text-[#6366f1] text-sm font-medium mb-2 flex items-center gap-1">
          applications : {payload[0].value}
        </p>
        <p className="text-[#4cd84ccb] text-sm font-medium flex items-center gap-1">
          interviews : {payload[1].value}
        </p>
      </div>
    );
  }
  return null;
};

// 3. Main Chart Component
export default function WeeklyActivity({ data }: WeeklyActivityProps) {
  
  const hasData = data && data.length > 0;

  return (
    <div className="bg-white  p-6 rounded-2xl shadow-lg hover:scale-101 transition ease flex flex-col w-full h-[400px]">
      
      {/* Header always stays visible */}
      <div className="mb-8">
        <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900">
          <TrendingUp className="text-purple-500 h-5 w-5" /> 
          Weekly Activity
        </h3>
        <p className="text-sm text-gray-500 mt-1">Applications vs Interview Calls</p>
      </div>

      {/* Conditional Rendering: Show Chart OR Empty State */}
      <div className="flex-1 w-full">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%" className="[&_.recharts-sector:focus]:outline-none">
            <BarChart 
              data={data} 
              margin={{ top: 10, right: 10, left: -25, bottom: 0 }} 
              barGap={2}
            >
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#6b7280', fontSize: 13 }} 
                dy={10} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#6b7280', fontSize: 13 }} 
                ticks={[0, 20, 40, 60, 80]} 
              />
              
              <Tooltip 
                content={<CustomTooltip />} 
                cursor={{ fill: '#ede9fe', opacity: 0.6 }} 
              />
              
              <Bar 
                dataKey="newApps" 
                fill="#6366f1" 
                radius={[4, 4, 0, 0]} 
                barSize={24} 
              />
              <Bar 
                dataKey="interviews" 
                fill="#4cd84ccb" 
                radius={[4, 4, 0, 0]} 
                barSize={24} 
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          // EMPTY STATE UI 
          <div className="flex flex-col items-center justify-center h-full w-full bg-gray-50/50 rounded-xl border border-dashed border-gray-200">
            <div className="bg-white p-3 rounded-full shadow-sm mb-3">
              <BarChart2 className="h-8 w-8 text-gray-300" />
            </div>
            <h4 className="text-sm font-semibold text-gray-700">No activity this week</h4>
            <p className="text-xs text-gray-500 mt-1 text-center max-w-[200px]">
              When candidates apply or schedule interviews, the data will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}