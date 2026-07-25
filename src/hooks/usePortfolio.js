// ─── usePortfolio.js ──────────────────────────────────────────────────────────
// Custom hook — service injection pattern

import { useState, useEffect } from 'react';
import { fetchPortfolioData } from '../services/portfolioService';

export function usePortfolio() {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    fetchPortfolioData()
      .then(json  => { setData(json[0]); setLoading(false); })
      .catch(err  => { setError(err.message); setLoading(false); });
  }, []);

  return { data, loading, error };
}
