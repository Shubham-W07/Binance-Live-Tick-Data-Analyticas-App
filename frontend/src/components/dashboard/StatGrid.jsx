import React from 'react';
import { Activity, Target, TrendingUp, ShieldCheck } from 'lucide-react';

const StatCard = ({ label, val, icon, color, sub }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
    <div className="flex justify-between items-center mb-2">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
      <div className={`${color} opacity-70`}>{icon}</div>
    </div>
    <h3 className={`text-2xl font-bold ${color}`}>{val}</h3>
    {sub && <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase">{sub}</p>}
  </div>
);

export default function StatGrid({ stats, latest }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <StatCard label="Volatility" val={stats.volatility ? `${(stats.volatility * 100).toFixed(3)}%` : '--'} icon={<Activity size={16}/>} color="text-blue-600" />
      <StatCard label="Hedge Ratio" val={latest.hedge_ratio?.toFixed(4) || '--'} icon={<Target size={16}/>} color="text-amber-600" />
      <StatCard label="ADF Statistic" val={latest.adf_stat?.toFixed(2) || '--'} icon={<TrendingUp size={16}/>} color="text-slate-900" />
      <StatCard 
        label="Stationarity" 
        val={latest.p_value < 0.05 ? 'Stationary' : 'Non-Stat'} 
        sub={`P: ${latest.p_value?.toFixed(4) || '--'}`} 
        icon={<ShieldCheck size={16}/>} 
        color={latest.p_value < 0.05 ? 'text-emerald-600' : 'text-rose-500'} 
      />
    </div>
  );
}