import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

const PromotionEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', type: 'percentage', value: '', starts_at: '', ends_at: '', is_active: true });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch(`http://localhost:8000/api/admin/promotions/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Failed to load');
        const data = await res.json();
        const p = data.data || data;
        setForm({ title: p.title || '', type: p.type || 'percentage', value: p.value || '', starts_at: p.starts_at || '', ends_at: p.ends_at || '', is_active: !!p.is_active });
      } catch (err) {
        console.error(err);
        toast.error('Failed to load promotion', { icon: '✕' });
        navigate('/admin/promotions');
      } finally { setLoading(false); }
    };
    load();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = { ...form, value: Number(form.value || 0) };
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`http://localhost:8000/api/admin/promotions/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('Failed to update');
      toast.success('Promotion updated', { icon: '✓' });
      navigate('/admin/promotions');
    } catch (err) {
      console.error(err);
      toast.error('Failed to update promotion', { icon: '✕' });
    } finally { setSubmitting(false); }
  };

  if (loading) return (
    <AdminLayout>
      <div className="flex items-center justify-center h-64 text-orange-600">Loading...</div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-orange-600 mb-4">Edit Promotion</h1>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 border-2 border-orange-100 space-y-4">
          <div>
            <label className="block text-sm font-medium text-orange-700 mb-1">Title *</label>
            <input name="title" value={form.title} onChange={handleChange} required className="w-full px-4 py-2 border border-orange-200 rounded" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-orange-700 mb-1">Type</label>
              <select name="type" value={form.type} onChange={handleChange} className="w-full px-4 py-2 border border-orange-200 rounded">
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed amount</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-700 mb-1">Value</label>
              <input type="number" name="value" value={form.value} onChange={handleChange} className="w-full px-4 py-2 border border-orange-200 rounded" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-orange-700 mb-1">Starts At</label>
              <input type="datetime-local" name="starts_at" value={form.starts_at} onChange={handleChange} className="w-full px-4 py-2 border border-orange-200 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-700 mb-1">Ends At</label>
              <input type="datetime-local" name="ends_at" value={form.ends_at} onChange={handleChange} className="w-full px-4 py-2 border border-orange-200 rounded" />
            </div>
          </div>

          <div>
            <label className="inline-flex items-center gap-2"><input type="checkbox" name="is_active" checked={form.is_active} onChange={handleChange} className="h-4 w-4"/> Active</label>
          </div>

          <div className="flex gap-3">
            <button type="submit" disabled={submitting} className="px-6 py-2 bg-orange-500 text-white rounded">{submitting ? 'Updating...' : 'Update'}</button>
            <button type="button" onClick={() => navigate('/admin/promotions')} className="px-6 py-2 bg-gray-200 rounded">Cancel</button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default PromotionEdit;