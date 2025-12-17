import React, { useState, useMemo } from 'react';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import StatGrid from './components/dashboard/StatGrid';
import AnalyticsPanel from './components/dashboard/AnalyticsPanel';
import AlertFeed from './components/dashboard/AlertFeed';
import { useQuantData } from './hooks/useQuantData';

export default function App() {
  const [symbols, setSymbols] = useState({ s1: 'btcusdt', s2: 'ethusdt' });
  const [timeframe, setTimeframe] = useState('1s');
  const [zThreshold, setZThreshold] = useState(2.0);
  const [isNormalized, setIsNormalized] = useState(true); // Shared UI State

  const { data, stats } = useQuantData(symbols, timeframe);

  // Transformation Logic to fix the "Straight Lines" issue
  const processedData = useMemo(() => {
    if (!isNormalized || data.length === 0) return data;

    const firstPrice1 = data[0].price_1;
    const firstPrice2 = data[0].price_2;

    return data.map(d => ({
      ...d,
      // Calculate % change relative to the first item in the visible window
      price_1: ((d.price_1 - firstPrice1) / firstPrice1) * 100,
      price_2: ((d.price_2 - firstPrice2) / firstPrice2) * 100,
    }));
  }, [data, isNormalized]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-900">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          symbols={symbols} setSymbols={setSymbols}
          timeframe={timeframe} setTimeframe={setTimeframe}
          zThreshold={zThreshold} setZThreshold={setZThreshold}
        />

        <main className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
          <StatGrid stats={stats} latest={data[data.length - 1] || {}} />
          
          {/* Analytics Panel now receives the toggle state and processed data */}
          <AnalyticsPanel 
            data={processedData} 
            symbols={symbols} 
            zThreshold={zThreshold} 
            isNormalized={isNormalized}
            setIsNormalized={setIsNormalized}
          />
        </main>
        
        <AlertFeed data={data} zThreshold={zThreshold} symbols={symbols} />
      </div>
    </div>
  );
}