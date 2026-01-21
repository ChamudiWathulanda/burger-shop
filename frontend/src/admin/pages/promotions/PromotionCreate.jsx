import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

const PromotionCreate = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', type: 'percentage', value: '', starts_at: '', ends_at: '', is_active: true });
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('admin_token');
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('type', form.type);
      fd.append('value', String(Number(form.value || 0)));
      if (form.starts_at) fd.append('starts_at', form.starts_at);
      if (form.ends_at) fd.append('ends_at', form.ends_at);
      fd.append('is_active', form.is_active ? '1' : '0');
      if (imageFile) fd.append('image', imageFile);

      const res = await fetch('http://localhost:8000/api/admin/promotions', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: fd });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error('Failed to create: ' + res.status + ' ' + txt);
      }
      toast.success('Promotion created', { icon: '✓' });
      navigate('/admin/promotions');
    } catch (err) {
      console.error(err);
      toast.error('Failed to create promotion', { icon: '✕' });
    } finally { setLoading(false); }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-orange-600 mb-4">Create Promotion</h1>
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
            <label className="block text-sm font-medium text-orange-700 mb-1">Image</label>
            <input type="file" accept="image/*" onChange={handleFileChange} className="w-full" />
          </div>

          <div>
            <label className="inline-flex items-center gap-2"><input type="checkbox" name="is_active" checked={form.is_active} onChange={handleChange} className="h-4 w-4"/> Active</label>
          </div>

          <div className="flex gap-3">
            <button type="submit" disabled={loading} className="px-6 py-2 bg-orange-500 text-white rounded">{loading ? 'Creating...' : 'Create'}</button>
            <button type="button" onClick={() => navigate('/admin/promotions')} className="px-6 py-2 bg-gray-200 rounded">Cancel</button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default PromotionCreate;