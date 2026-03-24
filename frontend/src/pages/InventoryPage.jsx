import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';
import InventoryTable from '../components/InventoryTable';

const InventoryPage = () => {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const loadItems = async () => {
    setLoading(true);
    try {
      const res = await api.get('/inventory/items');
      setItems(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item from inventory?')) return;
    try {
      await api.delete(`/inventory/item/${id}`);
      setItems((prev) => prev.filter((i) => i._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete item');
    }
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      !search ||
      item.productName.toLowerCase().includes(search.toLowerCase()) ||
      item.SKU.toLowerCase().includes(search.toLowerCase()) ||
      item.batchNumber.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === 'all' ? true : item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Layout>
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex-1 flex gap-3">
            <input
              type="text"
              placeholder="Search by product, SKU, or batch..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-80 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            >
              <option value="all">All Statuses</option>
              <option value="OK">OK</option>
              <option value="Near Expiry">Near Expiry</option>
              <option value="Expired">Expired</option>
            </select>
          </div>
        </div>
        {loading ? (
          <div className="text-slate-300">Loading inventory...</div>
        ) : (
          <InventoryTable items={filteredItems} onDelete={handleDelete} />
        )}
      </div>
    </Layout>
  );
};

export default InventoryPage;

