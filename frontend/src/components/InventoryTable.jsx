import React from 'react';

const statusColor = (status) => {
  switch (status) {
    case 'Expired':
      return 'bg-danger/10 text-danger border border-danger/40';
    case 'Near Expiry':
      return 'bg-accent/10 text-accent border border-accent/40';
    default:
      return 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/40';
  }
};

const riskColor = (level) => {
  switch (level) {
    case 'High':
      return 'text-danger';
    case 'Medium':
      return 'text-accent';
    default:
      return 'text-emerald-300';
  }
};

const InventoryTable = ({ items, onDelete }) => {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950/60">
      <table className="min-w-full divide-y divide-slate-800 text-sm">
        <thead className="bg-slate-900/80">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Product
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
              SKU / Batch
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Qty
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Arrival
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Expiry
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Status
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Risk
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 bg-slate-950/40">
          {items.map((item) => {
            const expiry = new Date(item.expiryDate);
            const arrival = new Date(item.arrivalDate);
            const daysRemaining = Math.ceil(
              (expiry - new Date()) / (1000 * 60 * 60 * 24)
            );
            return (
              <tr key={item._id}>
                <td className="px-4 py-3 whitespace-nowrap text-slate-100">
                  <div className="font-medium">{item.productName}</div>
                  <div className="text-xs text-slate-400">{item.storeId}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-slate-300">
                  <div className="text-xs">SKU: {item.SKU}</div>
                  <div className="text-xs text-slate-400">
                    Batch: {item.batchNumber}
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-slate-100">
                  {item.quantity}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-slate-300 text-xs">
                  {arrival.toLocaleDateString()}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-slate-300 text-xs">
                  {expiry.toLocaleDateString()}
                  <div className="text-[11px] text-slate-400">
                    {daysRemaining >= 0
                      ? `${daysRemaining} day(s) left`
                      : `${Math.abs(daysRemaining)} day(s) ago`}
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusColor(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className={`text-xs font-semibold ${riskColor(item.riskScore?.level)}`}>
                    {item.riskScore?.level || 'Low'}
                  </div>
                  <div className="w-20 h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-red-500"
                      style={{ width: `${(item.riskScore?.score || 0) * 100}%` }}
                    />
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-right text-sm">
                  <button
                    onClick={() => onDelete(item._id)}
                    className="text-xs text-red-400 hover:text-red-300 underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
          {items.length === 0 && (
            <tr>
              <td
                colSpan="8"
                className="px-4 py-6 text-center text-sm text-slate-400"
              >
                No inventory items found. Use "Add Stock Entry" to create one.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryTable;

