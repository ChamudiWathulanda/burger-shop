import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

export default function MenuCategoryView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch(`http://localhost:8000/api/admin/menu-categories/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setCategory(data.data || data);
      } catch (err) {
        toast.error('Failed to load category', { icon: '✕' });
      } finally {
        setLoading(false);
      }
    };
    fetchCategory();
  }, [id]);

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64 text-orange-600">
          Loading...
        </div>
      </AdminLayout>
    );
  }

  if (!category) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <p className="text-orange-600 font-semibold">Category not found</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-orange-600">{category.name}</h1>
            <p className="text-sm text-orange-500 mt-2">Category ID: #{category.id}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate(`/admin/menu-categories/${id}/edit`)}
              className="px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-all cursor-pointer font-medium"
            >
              ✎ Edit
            </button>
            <button
              onClick={() => navigate('/admin/menu-categories')}
              className="px-6 py-3 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-all cursor-pointer font-medium"
            >
              ← Back
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {category.image && (
            <div className="bg-white rounded-lg shadow-md border-2 border-orange-200 p-4">
              <img src={category.image} alt={category.name} className="w-full h-40 object-cover rounded-lg" />
            </div>
          )}
          
          <div className="bg-white rounded-lg shadow-md border-2 border-orange-200 p-6">
            <p className="text-xs font-semibold text-orange-700 uppercase">Status</p>
            <p className={`text-2xl font-bold mt-2 ${category.is_active ? 'text-green-600' : 'text-yellow-600'}`}>
              {category.is_active ? '✓ Active' : '⚠ Inactive'}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md border-2 border-orange-200 p-6">
            <p className="text-xs font-semibold text-orange-700 uppercase">Sort Order</p>
            <p className="text-2xl font-bold mt-2 text-orange-600">{category.sort_order || '0'}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border-2 border-orange-200 p-8">
          <h2 className="text-2xl font-bold text-orange-600 mb-6">Details</h2>
          <div className="space-y-4">
            <div className="flex justify-between py-3 border-b border-orange-100">
              <span className="font-semibold text-orange-700">Name:</span>
              <span className="text-orange-800">{category.name}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-orange-100">
              <span className="font-semibold text-orange-700">Created:</span>
              <span className="text-orange-800">{new Date(category.created_at).toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-orange-100">
              <span className="font-semibold text-orange-700">Updated:</span>
              <span className="text-orange-800">{new Date(category.updated_at).toLocaleString()}</span>
            </div>
            {category.image && (
              <div className="flex justify-between py-3 border-b border-orange-100">
                <span className="font-semibold text-orange-700">Image:</span>
                <span className="text-orange-800 truncate">{category.image}</span>
              </div>
            )}
          </div>
        </div>

        {category.items && category.items.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg border-2 border-orange-200 p-8 mt-8">
            <h2 className="text-2xl font-bold text-orange-600 mb-6">Menu Items ({category.items.length})</h2>
            <div className="space-y-3">
              {category.items.map(item => (
                <div key={item.id} className="flex justify-between items-center p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <div>
                    <p className="font-semibold text-orange-800">{item.name}</p>
                    {item.description && <p className="text-sm text-orange-600">{item.description}</p>}
                  </div>
                  <p className="text-lg font-bold text-orange-600">Rs. {parseFloat(item.price).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
