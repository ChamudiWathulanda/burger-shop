import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

export default function OrderEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ status: 'pending', notes: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch(`http://localhost:8000/api/admin/orders/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Failed to load order');
        const data = await res.json();
        const order = data.data || data;
        setFormData({ status: order.status, notes: order.notes || '' });
      } catch (err) {
        console.error(err);
        toast.error('Failed to load order', { icon: '✕' });
        navigate('/admin/orders');
      } finally {
        setLoading(false);
      }
    };
    loadOrder();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`http://localhost:8000/api/admin/orders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Failed to update order');
      toast.success('Order updated', { icon: '✓' });
      navigate(`/admin/orders/${id}`);
    } catch (err) {
      console.error(err);
      toast.error(err.message || 'Failed to update order', { icon: '✕' });
    } finally {
      setLoading(false);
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
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-orange-600">Edit Order</h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-4 border-2 border-orange-100">
          <div>
            <label className="block text-sm font-medium text-orange-700 mb-2">Status *</label>
            <select name="status" value={formData.status} onChange={handleChange} required className="w-full px-4 py-2 border border-orange-200 rounded-lg">
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-orange-700 mb-2">Notes</label>
            <textarea name="notes" value={formData.notes} onChange={handleChange} rows="4" className="w-full px-4 py-2 border border-orange-200 rounded-lg" />
          </div>

          <div className="flex gap-3">
            <button type="submit" className="px-6 py-2 bg-orange-500 text-white rounded-lg" disabled={loading}>{loading ? 'Updating...' : 'Update Order'}</button>
            <button type="button" onClick={() => navigate(`/admin/orders/${id}`)} className="px-6 py-2 bg-gray-200 rounded-lg">Cancel</button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
