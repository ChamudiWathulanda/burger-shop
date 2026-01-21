import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

export default function OrderView() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch(`http://localhost:8000/api/admin/orders/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Failed to load order');
        const data = await res.json();
        setOrder(data.data || data);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load order', { icon: '✕' });
      } finally {
        setLoading(false);
      }
    };
    loadOrder();
  }, [id]);

  if (loading) return (
    <AdminLayout>
      <div className="flex items-center justify-center h-64 text-orange-600">Loading...</div>
    </AdminLayout>
  );

  if (!order) return (
    <AdminLayout>
      <div className="text-center py-12 text-orange-600">Order not found</div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-orange-600">Order #{order.order_no}</h1>
            <p className="text-sm text-orange-500 mt-1">Order details and summary</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate(`/admin/orders/${id}/edit`)} className="px-4 py-2 bg-yellow-500 text-white rounded-md">✎ Edit Status</button>
            <button onClick={() => navigate('/admin/orders')} className="px-4 py-2 bg-gray-200 rounded-md">← Back</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow p-4 border-2 border-orange-100">
            <h2 className="text-lg font-semibold text-orange-700 mb-3">Order Information</h2>
            <div className="space-y-2 text-sm text-orange-800">
              <div className="flex justify-between"><span className="font-medium">Order ID:</span><span>#{order.id}</span></div>
              <div className="flex justify-between"><span className="font-medium">Status:</span><span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700">{order.status?.toUpperCase()}</span></div>
              <div className="flex justify-between"><span className="font-medium">Channel:</span><span>{order.channel || '-'}</span></div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-4 border-2 border-orange-100">
            <h2 className="text-lg font-semibold text-orange-700 mb-3">Customer Details</h2>
            <div className="space-y-2 text-sm text-orange-800">
              <div className="flex justify-between"><span className="font-medium">Name:</span><span>{order.customer_name}</span></div>
              <div className="flex justify-between"><span className="font-medium">Phone:</span><span>{order.customer_phone}</span></div>
              <div className="flex justify-between"><span className="font-medium">Pickup Time:</span><span>{order.pickup_time ? new Date(order.pickup_time).toLocaleString() : '-'}</span></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 border-2 border-orange-100">
          <h2 className="text-lg font-semibold text-orange-700 mb-3">Order Items</h2>
          {order.items && order.items.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-xs text-orange-600">
                  <tr>
                    <th className="pb-2">Item</th>
                    <th className="pb-2">Qty</th>
                    <th className="pb-2">Price</th>
                    <th className="pb-2">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((it, idx) => (
                    <tr key={idx} className="border-t border-orange-100">
                      <td className="py-3">{it.menu_item_name || it.name || '-'}</td>
                      <td className="py-3">{it.quantity}</td>
                      <td className="py-3">Rs. {Number(it.price).toFixed(2)}</td>
                      <td className="py-3">Rs. {(it.quantity * it.price).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-orange-600">No items found</p>
          )}
        </div>

        <div className="bg-white rounded-xl shadow p-4 border-2 border-orange-100">
          <h2 className="text-lg font-semibold text-orange-700 mb-3">Order Summary</h2>
          <div className="space-y-2 text-sm text-orange-800">
            <div className="flex justify-between"><span>Subtotal:</span><span>Rs. {order.subtotal}</span></div>
            <div className="flex justify-between"><span>Discount:</span><span>Rs. {order.discount || '0'}</span></div>
            <div className="flex justify-between font-bold text-orange-900 text-lg"><span>Total:</span><span>Rs. {order.total}</span></div>
            {order.notes && <div className="mt-3 bg-orange-50 p-3 rounded">{order.notes}</div>}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
