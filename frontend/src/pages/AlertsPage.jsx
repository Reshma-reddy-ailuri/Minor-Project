import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';

const AlertsPage = () => {
  const [alerts, setAlerts] = useState([]);
  const [thresholdDays, setThresholdDays] = useState(7);
  const [loading, setLoading] = useState(true);

  const loadAlerts = async () => {
    setLoading(true);
    try {
      const res = await api.get(
        `/inventory/near-expiry?thresholdDays=${thresholdDays}`
      );
      setAlerts(res.data.alerts || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAlerts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [thresholdDays]);

  return (
    <Layout>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <label className="text-xs text-slate-300">
            Alert window (days until expiry)
          </label>
          <input
            type="number"
            min="1"
            max="30"
            value={thresholdDays}
            onChange={(e) => setThresholdDays(Number(e.target.value || 1))}
            className="w-20 px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          />
          <button
            onClick={loadAlerts}
            className="inline-flex items-center px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-100 hover:bg-slate-700"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="text-slate-300">Loading alerts...</div>
        ) : (
          <div className="space-y-3">
            {alerts.length === 0 && (
              <p className="text-xs text-slate-500">
                No items meeting the alert criteria.
              </p>
            )}
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start justify-between rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2.5"
              >
                <div>
                  <p className="text-xs font-medium text-slate-100">
                    {alert.productName}{' '}
                    <span className="text-slate-400 text-[11px]">
                      ({alert.SKU}) • Batch {alert.batchNumber}
                    </span>
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {alert.message}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Expiry:{' '}
                    {new Date(alert.expiryDate).toLocaleDateString()} •{' '}
                    {alert.daysRemaining} day(s) remaining
                  </p>
                </div>
                <span
                  className={`ml-3 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                    alert.riskLevel === 'High'
                      ? 'bg-danger/10 text-danger border border-danger/40'
                      : alert.riskLevel === 'Medium'
                      ? 'bg-accent/10 text-accent border border-accent/40'
                      : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/40'
                  }`}
                >
                  {alert.riskLevel}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AlertsPage;

