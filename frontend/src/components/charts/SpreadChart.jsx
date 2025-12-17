import React from 'react';
import { ResponsiveContainer, ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from 'recharts';

export default function SpreadChart({ data, zThreshold }) {
  return (
    <ResponsiveContainer width="100%" height="85%">
      <ComposedChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis dataKey="ts" hide />
        {/* Left Axis for Raw Spread */}
        <YAxis 
          yAxisId="left" 
          orientation="left" 
          stroke="#3b82f6" 
          tick={{ fontSize: 10 }} 
          axisLine={false} 
          tickLine={false} 
        />
        {/* Right Axis for Normalized Z-Score */}
        <YAxis 
          yAxisId="right" 
          orientation="right" 
          stroke="#ef4444" 
          domain={[-5, 5]} 
          tick={{ fontSize: 10 }} 
          axisLine={false} 
          tickLine={false} 
        />
        <Tooltip />
        <ReferenceLine yAxisId="right" y={0} stroke="#cbd5e1" />
        <ReferenceLine yAxisId="right" y={zThreshold} stroke="#f59e0b" strokeDasharray="5 5" />
        <ReferenceLine yAxisId="right" y={-zThreshold} stroke="#f59e0b" strokeDasharray="5 5" />
        <Line 
          yAxisId="left" 
          type="monotone" 
          dataKey="spread" 
          stroke="#3b82f6" 
          strokeWidth={1} 
          dot={false} 
          isAnimationActive={false} 
        />
        <Line 
          yAxisId="right" 
          type="monotone" 
          dataKey="zscore" 
          stroke="#ef4444" 
          strokeWidth={2} 
          dot={false} 
          isAnimationActive={false} 
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}