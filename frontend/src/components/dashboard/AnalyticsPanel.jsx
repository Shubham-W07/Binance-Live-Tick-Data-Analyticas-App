import React from 'react';
import PriceChart from '../charts/PriceChart';
import SpreadChart from '../charts/SpreadChart';
import CorrelationChart from '../charts/CorrelationChart';

export default function AnalyticsPanel({ data, symbols, zThreshold, isNormalized, setIsNormalized }) {
    return (
        <div className="space-y-6 pb-10">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-[400px]">
                <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                        Price Action: {symbols.s1.toUpperCase()} / {symbols.s2.toUpperCase()}
                    </h4>
                    <button
                        onClick={() => setIsNormalized(!isNormalized)}
                        className={`px-3 py-1 text-[10px] font-black rounded-lg border transition-all shadow-sm ${isNormalized ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-500 border-slate-200'
                            }`}
                    >
                        {isNormalized ? 'VIEW RAW PRICES' : 'VIEW % CHANGE'}
                    </button>
                </div>
                <PriceChart data={data} symbols={symbols} isNormalized={isNormalized} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-[400px]">
                    <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest">Statistical Spread</h4>
                    <SpreadChart data={data} zThreshold={zThreshold} />
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-[400px]">
                    <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest">Rolling Correlation</h4>
                    <CorrelationChart data={data} />
                </div>
            </div>
        </div>
    );
}