import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

const ProductList = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch('http://localhost:8000/api/admin/products', { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Failed to load products');
        const data = await res.json();
        const normalize = (d) => {
          if (!d) return [];
          if (Array.isArray(d)) return d;
          if (Array.isArray(d.data)) return d.data;
          if (Array.isArray(d.items)) return d.items;
          if (Array.isArray(d.results)) return d.results;
          return [];
        };
        setProducts(normalize(data));
      } catch (err) {
        console.error(err);
        toast.error('Failed to load products', { icon: '✕' });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`http://localhost:8000/api/admin/products/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error('Failed to delete');
      setProducts(prev => prev.filter(p => p.id !== id));
      toast.success('Product deleted', { icon: '✓' });
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete product', { icon: '✕' });
    }
  };

  if (loading) return (
    <AdminLayout>
      <div className="flex items-center justify-center h-64 text-orange-600">Loading products...</div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-orange-600">Products</h1>
            <p className="text-sm text-orange-500 mt-2">Manage products</p>
          </div>
          <button onClick={() => navigate('/admin/products/create')} className="px-6 py-3 bg-orange-500 text-white rounded-lg">+ Create Product</button>
        </div>

        <div className="bg-white rounded-xl shadow-lg border-2 border-orange-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-orange-500 border-b-2 border-orange-600">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Name</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Price</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Status</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-white uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-orange-100">
              {products.length === 0 ? (
                <tr><td colSpan="5" className="px-6 py-12 text-center text-orange-400">No products found.</td></tr>
              ) : (
                products.map(p => (
                  <tr key={p.id} className="hover:bg-orange-50">
                    <td className="px-6 py-4 text-sm font-bold text-orange-600">#{p.id}</td>
                    <td className="px-6 py-4 text-sm text-orange-800">{p.name}</td>
                    <td className="px-6 py-4 text-sm text-orange-800">Rs. {Number(p.price).toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm"><span className={`px-2 py-1 rounded-full text-xs ${p.is_active ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{p.is_active ? 'Active' : 'Inactive'}</span></td>
                    <td className="px-6 py-4 text-sm flex items-center justify-center gap-2">
                      <button onClick={() => navigate(`/admin/products/${p.id}`)} className="p-2 bg-blue-100 rounded-lg text-blue-600">👁️</button>
                      <button onClick={() => navigate(`/admin/products/${p.id}/edit`)} className="p-2 bg-yellow-100 rounded-lg text-yellow-600">✎</button>
                      <button onClick={() => handleDelete(p.id)} className="p-2 bg-red-100 rounded-lg text-red-600">🗑️</button>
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
};

export default ProductList;
