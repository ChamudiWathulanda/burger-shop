import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

const PromotionView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [promo, setPromo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch(`http://localhost:8000/api/admin/promotions/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Failed to load');
        const data = await res.json();
        setPromo(data.data || data);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load promotion', { icon: '✕' });
        navigate('/admin/promotions');
      } finally { setLoading(false); }
    };
    load();
  }, [id, navigate]);

  if (loading) return (
    <AdminLayout>
      <div className="flex items-center justify-center h-64 text-orange-600">Loading...</div>
    </AdminLayout>
  );

  if (!promo) return null;

  return (
    <AdminLayout>
      <div className="max-w-3xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-orange-600">{promo.title}</h1>
            <p className="text-sm text-orange-500">Promotion ID: #{promo.id}</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate(`/admin/promotions/${id}/edit`)} className="px-4 py-2 bg-yellow-500 text-white rounded">Edit</button>
            <button onClick={() => navigate('/admin/promotions')} className="px-4 py-2 bg-gray-200 rounded">Back</button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6 border-2 border-orange-100">
          <div className="space-y-3 text-orange-800">
            <div className="flex justify-between"><span className="font-medium">Type:</span><span>{promo.type}</span></div>
            <div className="flex justify-between"><span className="font-medium">Value:</span><span>{promo.value}</span></div>
            <div className="flex justify-between"><span className="font-medium">Active:</span><span>{promo.is_active ? 'Yes' : 'No'}</span></div>
            {promo.starts_at && <div className="flex justify-between"><span className="font-medium">Starts:</span><span>{new Date(promo.starts_at).toLocaleString()}</span></div>}
            {promo.ends_at && <div className="flex justify-between"><span className="font-medium">Ends:</span><span>{new Date(promo.ends_at).toLocaleString()}</span></div>}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default PromotionView;