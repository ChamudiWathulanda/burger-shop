import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

/** ✅ Reusable Confirm Modal */
const ConfirmModal = ({ open, title, message, dangerNote, confirmText, cancelText, onConfirm, onCancel, loading }) => {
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
          <div className="p-5">
            {dangerNote && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{dangerNote}</div>
            )}
            <div className="flex gap-3">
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
                className={`flex-1 px-4 py-2.5 rounded-xl font-semibold text-white transition ${loading ? "bg-red-400 cursor-not-allowed" : "bg-red-500 hover:bg-red-600 cursor-pointer"}`}
              >
                {loading ? "Deleting..." : (confirmText || "Delete")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('admin_token');
      const res = await fetch('http://localhost:8000/api/admin/orders', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to load orders');
      const data = await res.json();
      setOrders(data.data || data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load orders', { icon: '✕' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setSelectedOrderId(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`http://localhost:8000/api/admin/orders/${selectedOrderId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to delete');
      setOrders((prev) => prev.filter(o => o.id !== selectedOrderId));
      toast.success('Order deleted successfully!', { icon: '✓' });
      setDeleteModalOpen(false);
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete order', { icon: '✕' });
    } finally {
      setDeleting(false);
    }
  };

  const statusLabel = (status) => {
    if (!status) return '-';
    return status.toUpperCase();
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64 text-orange-600">Loading orders...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-50 to-orange-100 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-orange-700">Orders</h1>
              <p className="text-sm text-orange-600 mt-2">Manage customer orders</p>
            </div>
            <button 
              onClick={loadOrders} 
              className="px-4 py-2.5 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-orange-500 border-b border-orange-600">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Order #</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Phone</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Total</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Pickup</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-white uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-orange-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-orange-400 font-medium">No orders found.</td>
                </tr>
              ) : (
                orders.map(order => (
                  <tr key={order.id} className="hover:bg-orange-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-orange-600">#{order.order_no}</td>
                    <td className="px-6 py-4 text-sm text-orange-800">{order.customer_name}</td>
                    <td className="px-6 py-4 text-sm text-orange-700">{order.customer_phone}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-orange-800">Rs. {Number(order.total).toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm"><span className="px-3 py-1 rounded-lg text-xs font-semibold bg-yellow-100 text-yellow-700">{statusLabel(order.status)}</span></td>
                    <td className="px-6 py-4 text-sm text-orange-700">{order.pickup_time ? new Date(order.pickup_time).toLocaleString() : '-'}</td>
                    <td className="px-6 py-4 text-sm flex items-center justify-center gap-2">
                      <button 
                        onClick={() => navigate(`/admin/orders/${order.id}`)} 
                        className="p-2.5 bg-blue-100 hover:bg-blue-200 rounded-lg text-blue-600 transition"
                        title="View"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button 
                        onClick={() => navigate(`/admin/orders/${order.id}/edit`)} 
                        className="p-2.5 bg-orange-100 hover:bg-orange-200 rounded-lg text-orange-600 transition"
                        title="Edit"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button 
                        onClick={() => handleDelete(order.id)} 
                        className="p-2.5 bg-red-100 hover:bg-red-200 rounded-lg text-red-600 transition"
                        title="Delete"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          open={deleteModalOpen}
          title="Delete Order?"
          message="This action cannot be undone. The order will be permanently deleted."
          dangerNote="All associated data will be lost."
          confirmText="Delete"
          cancelText="Cancel"
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => {
            setDeleteModalOpen(false);
            setSelectedOrderId(null);
          }}
        />
      </div>
    </AdminLayout>
  );
}
