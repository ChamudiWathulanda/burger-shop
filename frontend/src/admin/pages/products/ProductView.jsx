import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

const ProductView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch(`http://localhost:8000/api/admin/products/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Failed to load');
        const data = await res.json();
        setProduct(data.data || data);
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

  if (loading) return (
    <AdminLayout>
      <div className="flex items-center justify-center h-64 text-orange-600">Loading...</div>
    </AdminLayout>
  );

  if (!product) return null;

  return (
    <AdminLayout>
      <div className="max-w-3xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-orange-600">{product.name}</h1>
            <p className="text-sm text-orange-500">Product ID: #{product.id}</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate(`/admin/products/${id}/edit`)} className="px-4 py-2 bg-yellow-500 text-white rounded">Edit</button>
            <button onClick={() => navigate('/admin/products')} className="px-4 py-2 bg-gray-200 rounded">Back</button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6 border-2 border-orange-100">
          <div className="space-y-3 text-orange-800">
            <div className="flex justify-between"><span className="font-medium">Price:</span><span>Rs. {Number(product.price).toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="font-medium">Status:</span><span>{product.is_active ? 'Active' : 'Inactive'}</span></div>
            {product.description && <div><span className="font-medium">Description:</span><p className="mt-2 text-sm text-orange-700">{product.description}</p></div>}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ProductView;
