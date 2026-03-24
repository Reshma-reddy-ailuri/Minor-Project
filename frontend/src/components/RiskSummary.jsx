import React from 'react';

const RiskSummary = ({ items }) => {
  const total = items.length || 0;
  const high = items.filter((i) => i.riskScore?.level === 'High').length;
  const medium = items.filter((i) => i.riskScore?.level === 'Medium').length;
  const low = items.filter((i) => i.riskScore?.level === 'Low' || !i.riskScore).length;

  const pct = (value) => (total ? Math.round((value / total) * 100) : 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
        <p className="text-xs text-slate-400 mb-1">High Risk</p>
        <p className="text-3xl font-semibold text-danger">{high}</p>
        <p className="text-xs text-slate-500 mt-1">{pct(high)}% of inventory</p>
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
        <p className="text-xs text-slate-400 mb-1">Medium Risk</p>
        <p className="text-3xl font-semibold text-accent">{medium}</p>
        <p className="text-xs text-slate-500 mt-1">{pct(medium)}% of inventory</p>
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
        <p className="text-xs text-slate-400 mb-1">Low Risk</p>
        <p className="text-3xl font-semibold text-emerald-400">{low}</p>
        <p className="text-xs text-slate-500 mt-1">{pct(low)}% of inventory</p>
      </div>
    </div>
  );
};

export default RiskSummary;

