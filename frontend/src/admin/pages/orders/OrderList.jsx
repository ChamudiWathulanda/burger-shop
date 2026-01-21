import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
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
    if (!window.confirm('Are you sure you want to delete this order?')) return;
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`http://localhost:8000/api/admin/orders/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to delete');
      setOrders((prev) => prev.filter(o => o.id !== id));
      toast.success('Order deleted', { icon: '✓' });
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete order', { icon: '✕' });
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
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-orange-600">Orders</h1>
            <p className="text-sm text-orange-500 mt-2">Manage customer orders</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={loadOrders} className="px-4 py-2 bg-gray-100 rounded-md text-gray-700 hover:bg-gray-200">🔄 Refresh</button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border-2 border-orange-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-orange-500 border-b-2 border-orange-600">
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
                    <td className="px-6 py-4 text-sm"><span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">{statusLabel(order.status)}</span></td>
                    <td className="px-6 py-4 text-sm text-orange-700">{order.pickup_time ? new Date(order.pickup_time).toLocaleString() : '-'}</td>
                    <td className="px-6 py-4 text-sm flex items-center justify-center gap-2">
                      <button onClick={() => navigate(`/admin/orders/${order.id}`)} className="p-2 bg-blue-100 rounded-lg text-blue-600">👁️</button>
                      <button onClick={() => navigate(`/admin/orders/${order.id}/edit`)} className="p-2 bg-yellow-100 rounded-lg text-yellow-600">✎</button>
                      <button onClick={() => handleDelete(order.id)} className="p-2 bg-red-100 rounded-lg text-red-600">🗑️</button>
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
}
