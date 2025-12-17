import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = "http://localhost:5000/api";

export function useQuantData(symbols, timeframe) {
  const [data, setData] = useState([]);
  const [stats, setStats] = useState({});

  const syncDashboard = async () => {
    try {
      const res = await axios.get(`${API_BASE}/analytics_summary`, {
        params: { s1: symbols.s1, s2: symbols.s2, tf: timeframe }
      });
      // Only update if we have data to prevent flickering
      if (res.data && res.data.length > 0) setData(res.data);

      const statsRes = await axios.get(`${API_BASE}/market_stats`, {
        params: { symbol: symbols.s1 }
      });
      if (statsRes.data && !statsRes.data.error) setStats(statsRes.data);
    } catch (err) {
      console.error("Sync Error:", err);
    } 
  };

  useEffect(() => {
    syncDashboard();
    const interval = setInterval(syncDashboard, 1000);
    return () => clearInterval(interval);
  }, [symbols, timeframe]);

  return { data, stats };
}