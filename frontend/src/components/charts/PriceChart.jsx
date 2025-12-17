import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export default function PriceChart({ data, symbols, isNormalized }) {
  return (
    <ResponsiveContainer width="100%" height="90%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis dataKey="ts" hide />
        <YAxis 
          domain={['auto', 'auto']} 
          tickFormatter={(val) => isNormalized ? `${val.toFixed(2)}%` : `$${val.toLocaleString()}`}
          orientation="right" 
          tick={{ fontSize: 10, fill: '#64748b' }} 
          axisLine={false} 
          tickLine={false} 
        />
        <Tooltip 
          formatter={(value) => isNormalized ? `${value.toFixed(4)}%` : `$${value.toFixed(2)}`}
          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
        />
        <Legend verticalAlign="top" align="right" iconType="circle" />
        <Line dataKey="price_1" name={symbols.s1.toUpperCase()} stroke="#2563eb" strokeWidth={2} dot={false} isAnimationActive={false} />
        <Line dataKey="price_2" name={symbols.s2.toUpperCase()} stroke="#94a3b8" strokeWidth={2} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}