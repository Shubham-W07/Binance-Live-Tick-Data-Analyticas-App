import React from 'react';
import { Layers, Clock, AlertCircle, Upload, CheckCircle2 } from 'lucide-react';

export default function Sidebar({ symbols, setSymbols, timeframe, setTimeframe, zThreshold, setZThreshold, uploadStatus, handleFileUpload }) {
  return (
    <aside className="w-72 bg-white border-r border-slate-200 flex flex-col shrink-0 p-6 space-y-8">
      <div>
        <label className="flex items-center gap-2 mb-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          <Layers size={14} /> Symbol Selection
        </label>
        <div className="space-y-2">
          <select 
            value={symbols.s1} 
            onChange={(e) => setSymbols(p => ({ ...p, s1: e.target.value }))} 
            className="w-full p-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="btcusdt">BTCUSDT</option>
            <option value="ethusdt">ETHUSDT</option>
          </select>
          <select 
            value={symbols.s2} 
            onChange={(e) => setSymbols(p => ({ ...p, s2: e.target.value }))} 
            className="w-full p-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="ethusdt">ETHUSDT</option>
            <option value="btcusdt">BTCUSDT</option>
          </select>
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 mb-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          <Clock size={14} /> Sampling Rate
        </label>
        <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl text-[10px] font-bold">
          {['1s', '1m', '5m'].map(t => (
            <button 
              key={t} 
              onClick={() => setTimeframe(t)} 
              className={`py-2 rounded-lg transition-all ${timeframe === t ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 mb-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          <AlertCircle size={14} /> Risk Threshold
        </label>
        <input 
          type="range" min="1.5" max="4" step="0.1" 
          value={zThreshold} 
          onChange={(e) => setZThreshold(parseFloat(e.target.value))} 
          className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" 
        />
        <div className="mt-2 text-center py-1 bg-blue-50 text-blue-600 text-[10px] font-black rounded-lg">
          {zThreshold.toFixed(1)}σ LIMIT
        </div>
      </div>
    </aside>
  );
}