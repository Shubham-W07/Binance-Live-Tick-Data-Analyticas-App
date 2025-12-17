import React from 'react';
import { Shield, Activity } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg text-white font-bold">
          <Shield size={20} />
        </div>
        <div>
          <h1 className="text-sm font-black uppercase tracking-tighter text-slate-900">Trading View</h1>
        </div>
      </div>
      <div className="flex gap-4 items-center text-xs font-bold text-slate-400 uppercase">
        <span>Dashboard</span>
      </div>
    </nav>
  );
}