import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', price: '', is_active: true, description: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch(`http://localhost:8000/api/admin/products/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Failed to load');
        const data = await res.json();
        const p = data.data || data;
        setForm({ name: p.name || '', price: p.price || '', is_active: !!p.is_active, description: p.description || '' });
      } catch (err) {
        console.error(err);
        toast.error('Failed to load product', { icon: '✕' });
        navigate('/admin/products');
      } finally {
        setLoading(false);
      }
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
      const payload = { ...form, price: Number(form.price || 0) };
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`http://localhost:8000/api/admin/products/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('Failed to update');
      toast.success('Product updated', { icon: '✓' });
      navigate('/admin/products');
    } catch (err) {
      console.error(err);
      toast.error('Failed to update product', { icon: '✕' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <AdminLayout>
      <div className="flex items-center justify-center h-64 text-orange-600">Loading...</div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-orange-600 mb-4">Edit Product</h1>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 border-2 border-orange-100 space-y-4">
          <div>
            <label className="block text-sm font-medium text-orange-700 mb-1">Name *</label>
            <input name="name" value={form.name} onChange={handleChange} required className="w-full px-4 py-2 border border-orange-200 rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium text-orange-700 mb-1">Price *</label>
            <input type="number" name="price" value={form.price} onChange={handleChange} required className="w-full px-4 py-2 border border-orange-200 rounded" />
          </div>
          <div>
            <label className="inline-flex items-center gap-2"><input type="checkbox" name="is_active" checked={form.is_active} onChange={handleChange} className="h-4 w-4"/> Active</label>
          </div>
          <div>
            <label className="block text-sm font-medium text-orange-700 mb-1">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={4} className="w-full px-4 py-2 border border-orange-200 rounded" />
          </div>

          <div className="flex gap-3">
            <button type="submit" disabled={submitting} className="px-6 py-2 bg-orange-500 text-white rounded">{submitting ? 'Updating...' : 'Update'}</button>
            <button type="button" onClick={() => navigate('/admin/products')} className="px-6 py-2 bg-gray-200 rounded">Cancel</button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default ProductEdit;
