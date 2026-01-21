import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

const MenuCategoryList = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch('http://localhost:8000/api/admin/menu-categories', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed to fetch categories');
        const data = await res.json();
        setCategories(data);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load categories', { icon: '✕' });
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`http://localhost:8000/api/admin/menu-categories/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to delete');
      toast.success('Category deleted successfully!', { icon: '✓' });
      setCategories(categories.filter(c => c.id !== id));
    } catch (err) {
      toast.error('Failed to delete category', { icon: '✕' });
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64 text-orange-600">
          Loading...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-orange-600">Menu Categories</h1>
            <p className="text-sm text-orange-500 mt-2">Manage your menu categories</p>
          </div>
          <button
            onClick={() => navigate('/admin/menu-categories/create')}
            className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-all cursor-pointer font-medium shadow-md hover:shadow-lg"
          >
            + Create Category
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg border-2 border-orange-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-orange-500 border-b-2 border-orange-600">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Image</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Sort Order</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-white uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-orange-100">
              {categories.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-orange-400 font-medium">
                    No categories found. Create one to get started!
                  </td>
                </tr>
              ) : (
                categories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-orange-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-orange-600">#{cat.id}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-orange-800">{cat.name}</td>
                    <td className="px-6 py-4 text-sm">
                      {cat.image && <img src={cat.image} alt={cat.name} className="h-10 w-10 object-cover rounded" />}
                    </td>
                    <td className="px-6 py-4 text-sm text-orange-600">{cat.sort_order || '-'}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        cat.is_active ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {cat.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm flex items-center justify-center gap-2">
                            {/* View */}
                            <button
                              onClick={() => navigate(`/admin/menu-categories/${cat.id}`)}
                              className="p-2 bg-blue-100 hover:bg-blue-200 rounded-lg text-blue-600 transition-all"
                              title="View"
                            >
                              👁️
                            </button>

                            {/* Edit */}
                            <button
                              onClick={() => navigate(`/admin/menu-categories/${cat.id}/edit`)}
                              className="p-2 bg-yellow-100 hover:bg-yellow-200 rounded-lg text-yellow-600 transition-all"
                              title="Edit"
                            >
                              ✎
                            </button>

                            {/* Delete */}
                            <button
                              onClick={() => handleDelete(cat.id)}
                              className="p-2 bg-red-100 hover:bg-red-200 rounded-lg text-red-600 transition-all"
                              title="Delete"
                            >
                              🗑️
                            </button>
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

export default MenuCategoryList;
