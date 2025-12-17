import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export default function CorrelationChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="85%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorCorr" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis dataKey="ts" hide />
        <YAxis 
          domain={[-1, 1]} 
          tick={{ fontSize: 10, fill: '#64748b' }} 
          axisLine={false} 
          tickLine={false} 
        />
        <Tooltip />
        <Area 
          type="monotone" 
          dataKey="corr" 
          stroke="#6366f1" 
          strokeWidth={2}
          fillOpacity={1} 
          fill="url(#colorCorr)" 
          isAnimationActive={false} 
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}