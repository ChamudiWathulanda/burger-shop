import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

/** ✅ Reusable Confirm Modal */
const ConfirmModal = ({ open, title, message, confirmText, cancelText, onConfirm, onCancel, loading }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999]">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-orange-100 overflow-hidden animate-[fadeIn_.15s_ease-out]">
          <div className="p-5 border-b border-orange-100 bg-orange-50">
            <h3 className="text-lg font-bold text-orange-800">{title}</h3>
            <p className="text-sm text-orange-700 mt-1">{message}</p>
          </div>
          <div className="p-5 flex gap-3">
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className={`flex-1 px-4 py-2.5 rounded-xl font-semibold bg-orange-100 text-orange-700 hover:bg-orange-200 transition ${loading ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
            >
              {cancelText || "Cancel"}
            </button>
            <button
              type="button"
              onClick={onConfirm}
              disabled={loading}
              className={`flex-1 px-4 py-2.5 rounded-xl font-semibold text-white transition ${loading ? "bg-orange-400 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600 cursor-pointer"}`}
            >
              {loading ? "Updating..." : (confirmText || "Update")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function OrderEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ status: 'pending', notes: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);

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
    setUpdateModalOpen(true);
  };

  const confirmUpdate = async () => {
    setSubmitting(true);
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`http://localhost:8000/api/admin/orders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Failed to update order');
      toast.success('Order updated successfully!', { icon: '✓' });
      navigate(`/admin/orders/${id}`);
    } catch (err) {
      console.error(err);
      toast.error(err.message || 'Failed to update order', { icon: '✕' });
    } finally {
      setSubmitting(false);
      setUpdateModalOpen(false);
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
            <button type="submit" className="flex-1 px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition" disabled={loading}>{loading ? 'Updating...' : 'Update Order'}</button>
            <button type="button" onClick={() => navigate(`/admin/orders/${id}`)} className="flex-1 px-6 py-3 bg-orange-100 text-orange-700 rounded-xl font-semibold hover:bg-orange-200 transition">Cancel</button>
          </div>
        </form>

        {/* Update Confirmation Modal */}
        <ConfirmModal
          open={updateModalOpen}
          title="Update Order?"
          message="Are you sure you want to update this order? This action cannot be undone."
          confirmText="Update"
          cancelText="Cancel"
          loading={submitting}
          onConfirm={confirmUpdate}
          onCancel={() => setUpdateModalOpen(false)}
        />
      </div>
    </AdminLayout>
  );
}
