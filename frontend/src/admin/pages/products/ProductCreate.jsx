import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

const ProductCreate = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', price: '', category: '', is_available: true, description: '' });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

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
      fd.append('name', form.name);
      fd.append('price', String(Number(form.price || 0)));
      fd.append('category', form.category);
      fd.append('description', form.description || '');
      fd.append('is_available', form.is_available ? '1' : '0');
      if (imageFile) fd.append('image', imageFile);

      const res = await fetch('http://localhost:8000/api/admin/products', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: fd });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error('Failed to create: ' + res.status + ' ' + txt);
      }
      toast.success('Product created', { icon: '✓' });
      navigate('/admin/products');
    } catch (err) {
      console.error(err);
      toast.error('Failed to create product', { icon: '✕' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-orange-600 mb-4">Create Product</h1>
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
            <label className="block text-sm font-medium text-orange-700 mb-1">Category *</label>
            <input name="category" value={form.category} onChange={handleChange} required className="w-full px-4 py-2 border border-orange-200 rounded" />
          </div>
          <div>
            <label className="inline-flex items-center gap-2"><input type="checkbox" name="is_active" checked={form.is_active} onChange={handleChange} className="h-4 w-4"/> Active</label>
          </div>
          <div>
            <label className="block text-sm font-medium text-orange-700 mb-1">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={4} className="w-full px-4 py-2 border border-orange-200 rounded" />
          </div>

          <div>
            <label className="block text-sm font-medium text-orange-700 mb-1">Image *</label>
            <input type="file" accept="image/*" onChange={handleFileChange} className="w-full" />
          </div>

          <div className="flex gap-3">
            <button type="submit" disabled={loading} className="px-6 py-2 bg-orange-500 text-white rounded">{loading ? 'Creating...' : 'Create'}</button>
            <button type="button" onClick={() => navigate('/admin/products')} className="px-6 py-2 bg-gray-200 rounded">Cancel</button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default ProductCreate;
