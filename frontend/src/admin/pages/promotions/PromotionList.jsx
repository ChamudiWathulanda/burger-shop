import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

const PromotionList = () => {
  const navigate = useNavigate();
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch('http://localhost:8000/api/admin/promotions', { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Failed to load promotions');
        const data = await res.json();
        const normalize = (d) => {
          if (!d) return [];
          if (Array.isArray(d)) return d;
          if (Array.isArray(d.data)) return d.data;
          if (Array.isArray(d.items)) return d.items;
          if (Array.isArray(d.results)) return d.results;
          return [];
        };
        setPromotions(normalize(data));
      } catch (err) {
        console.error(err);
        toast.error('Failed to load promotions', { icon: '✕' });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this promotion?')) return;
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`http://localhost:8000/api/admin/promotions/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error('Failed to delete');
      setPromotions(prev => prev.filter(p => p.id !== id));
      toast.success('Promotion deleted', { icon: '✓' });
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete promotion', { icon: '✕' });
    }
  };

  if (loading) return (
    <AdminLayout>
      <div className="flex items-center justify-center h-64 text-orange-600">Loading promotions...</div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-orange-600">Promotions</h1>
            <p className="text-sm text-orange-500 mt-2">Manage promotions</p>
          </div>
          <button onClick={() => navigate('/admin/promotions/create')} className="px-6 py-3 bg-orange-500 text-white rounded-lg">+ Create Promotion</button>
        </div>

        <div className="bg-white rounded-xl shadow-lg border-2 border-orange-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-orange-500 border-b-2 border-orange-600">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Title</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Type</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Value</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-white uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-orange-100">
              {promotions.length === 0 ? (
                <tr><td colSpan="5" className="px-6 py-12 text-center text-orange-400">No promotions found.</td></tr>
              ) : (
                promotions.map(p => (
                  <tr key={p.id} className="hover:bg-orange-50">
                    <td className="px-6 py-4 text-sm font-bold text-orange-600">#{p.id}</td>
                    <td className="px-6 py-4 text-sm text-orange-800">{p.title}</td>
                    <td className="px-6 py-4 text-sm text-orange-700">{p.type}</td>
                    <td className="px-6 py-4 text-sm text-orange-800">{p.value}</td>
                    <td className="px-6 py-4 text-sm flex items-center justify-center gap-2">
                      <button onClick={() => navigate(`/admin/promotions/${p.id}`)} className="p-2 bg-blue-100 rounded-lg text-blue-600">👁️</button>
                      <button onClick={() => navigate(`/admin/promotions/${p.id}/edit`)} className="p-2 bg-yellow-100 rounded-lg text-yellow-600">✎</button>
                      <button onClick={() => handleDelete(p.id)} className="p-2 bg-red-100 rounded-lg text-red-600">🗑️</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default PromotionList;
