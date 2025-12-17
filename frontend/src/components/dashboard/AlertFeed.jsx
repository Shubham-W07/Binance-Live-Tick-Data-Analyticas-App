import React from 'react';
import { Bell, FileDown, Terminal, AlertTriangle } from 'lucide-react';

export default function AlertFeed({ data, zThreshold, symbols }) {
  const breaches = data
    .filter(d => Math.abs(d.zscore) >= zThreshold)
    .slice(-10)
    .reverse();

  return (
    <aside className="w-80 bg-white border-l border-slate-200 p-6 flex flex-col">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2 font-black text-xs uppercase tracking-widest text-slate-800">
          <Bell size={16} className="text-blue-600" /> Signal Feed
        </div>
        <button 
          onClick={() => window.open(`http://localhost:5000/api/exp/analytics_summary?s1=${symbols.s1}&s2=${symbols.s2}`, '_blank')}
          className="p-2 bg-slate-50 text-slate-500 hover:text-blue-600 rounded-lg"
        >
          <FileDown size={16} />
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto">
        {breaches.length > 0 ? breaches.map((alert, i) => (
          <div key={i} className={`p-4 rounded-xl border-l-4 shadow-sm ${Math.abs(alert.zscore) > 3 ? 'bg-rose-50 border-rose-500' : 'bg-amber-50 border-amber-500'}`}>
            <div className="flex justify-between items-start mb-1">
              <span className="text-[10px] font-black uppercase">{alert.zscore > 0 ? 'SELL S1 / BUY S2' : 'BUY S1 / SELL S2'}</span>
              <span className="text-[9px] font-bold text-slate-400">{new Date(alert.ts).toLocaleTimeString()}</span>
            </div>
            <div className="flex justify-between items-end">
              <p className="text-[10px] text-slate-500 font-medium">Threshold Breach</p>
              <span className="text-sm font-black">{alert.zscore.toFixed(2)}σ</span>
            </div>
          </div>
        )) : (
          <div className="h-48 border-2 border-dashed border-slate-100 rounded-2xl flex flex-col items-center justify-center text-slate-300">
            <Terminal size={24} className="mb-2 opacity-50" />
            <p className="text-[10px] font-bold uppercase tracking-widest">Awaiting Alpha...</p>
          </div>
        )}
      </div>
    </aside>
  );
}