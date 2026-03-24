import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';
import RiskSummary from '../components/RiskSummary';

const DashboardPage = () => {
  const [items, setItems] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [itemsRes, alertsRes] = await Promise.all([
        api.get('/inventory/items'),
        api.get('/inventory/near-expiry?thresholdDays=7')
      ]);
      setItems(itemsRes.data || []);
      setAlerts(alertsRes.data.alerts || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const highAlerts = alerts.filter((a) => a.riskLevel === 'High');

  return (
    <Layout>
      {loading ? (
        <div className="text-slate-300">Loading dashboard...</div>
      ) : (
        <div className="space-y-6">
          <RiskSummary items={items} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
              <h3 className="text-sm font-semibold text-slate-100 mb-3">
                Near-Expiry Alerts (Next 7 Days)
              </h3>
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {alerts.length === 0 && (
                  <p className="text-xs text-slate-500">
                    No items nearing expiry in the next 7 days.
                  </p>
                )}
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-start justify-between rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2.5"
                  >
                    <div>
                      <p className="text-xs font-medium text-slate-100">
                        {alert.productName}{' '}
                        <span className="text-slate-400 text-[11px]">
                          ({alert.SKU})
                        </span>
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {alert.message}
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
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
              <h3 className="text-sm font-semibold text-slate-100 mb-3">
                High Risk Watchlist
              </h3>
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {highAlerts.length === 0 && (
                  <p className="text-xs text-slate-500">
                    No high-risk items right now. Great job!
                  </p>
                )}
                {highAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-start justify-between rounded-lg border border-danger/40 bg-danger/5 px-3 py-2.5"
                  >
                    <div>
                      <p className="text-xs font-semibold text-danger">
                        {alert.productName}{' '}
                        <span className="text-slate-400 text-[11px]">
                          ({alert.SKU})
                        </span>
                      </p>
                      <p className="text-[11px] text-slate-300 mt-0.5">
                        {alert.message}
                      </p>
                    </div>
                    <span className="ml-3 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-danger text-white">
                      High
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default DashboardPage;

