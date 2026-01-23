import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

// ✅ Reusable Confirm Modal (screen center + blur background)
const ConfirmModal = ({ open, title, message, confirmText, cancelText, onConfirm, onCancel, loading }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999]">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* modal */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-orange-100 overflow-hidden animate-[fadeIn_.15s_ease-out]">
          <div className="p-5 border-b border-orange-100 bg-orange-50">
            <h3 className="text-lg font-bold text-orange-800">{title}</h3>
            <p className="text-sm text-orange-700 mt-1">{message}</p>
          </div>

          <div className="p-5">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onCancel}
                disabled={loading}
                className={`flex-1 px-4 py-2.5 rounded-xl font-semibold bg-orange-100 text-orange-700 hover:bg-orange-200 transition
                  ${loading ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
              >
                {cancelText || "Cancel"}
              </button>

              <button
                type="button"
                onClick={onConfirm}
                disabled={loading}
                className={`flex-1 px-4 py-2.5 rounded-xl font-semibold text-white transition
                  ${loading ? "bg-orange-400 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600 cursor-pointer"}`}
              >
                {loading ? "Updating..." : (confirmText || "Confirm")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// keep `Field` stable across renders to avoid remounting inputs (prevents cursor/focus loss)
const Field = ({ label, required, error, children }) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between">
      <label className="text-sm font-semibold text-orange-800">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {error && <span className="text-xs font-medium text-red-500">{error}</span>}
    </div>
    {children}
  </div>
);

export default function MenuCategoryEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    is_active: true,
    sort_order: 0,
  });

  const [touched, setTouched] = useState({
    name: false,
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // modal states
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch(`http://localhost:8000/api/admin/menu-categories/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setFormData(data.data || data);
      } catch (err) {
        toast.error('Failed to load category', { icon: '✕' });
        navigate('/admin/menu-categories');
      } finally {
        setLoading(false);
      }
    };
    fetchCategory();
  }, [id, navigate]);

  const nameValid = formData.name.trim().length >= 2;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const markTouched = (name) => setTouched((p) => ({ ...p, [name]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true });

    if (!nameValid) {
      toast.error("Please fix the form errors first.", { icon: "✕" });
      return;
    }

    // ✅ Open confirmation modal instead of window.confirm
    setConfirmOpen(true);
  };

  // ✅ Handle confirmed update
  const confirmUpdate = async () => {
    setConfirming(true);
    setSubmitting(true);

    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`http://localhost:8000/api/admin/menu-categories/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          name: formData.name.trim(),
          image: formData.image.trim(),
        }),
      });
      if (!res.ok) throw new Error('Failed to update');
      toast.success('Category updated successfully!', { icon: '✓' });
      setConfirmOpen(false);
      navigate('/admin/menu-categories');
    } catch (err) {
      toast.error(err.message || 'Failed to update category', { icon: '✕' });
    } finally {
      setConfirming(false);
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-orange-600 font-medium">Loading category...</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      {/* ✅ Update confirm modal */}
      <ConfirmModal
        open={confirmOpen}
        title="Update Category?"
        message="Are you sure you want to update this category?"
        confirmText="Yes, Update"
        cancelText="Cancel"
        onCancel={() => {
          if (confirming) return;
          setConfirmOpen(false);
        }}
        onConfirm={confirmUpdate}
        loading={confirming}
      />

      <div className="p-6 max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8 rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-50 to-orange-100 p-6 shadow-sm">
          <h1 className="text-3xl font-bold text-orange-700">Edit Menu Category</h1>
          <p className="text-sm text-orange-600 mt-2">
            Update category details
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-orange-100 bg-orange-50">
            <p className="text-sm font-semibold text-orange-700">Category Information</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <Field
              label="Category Name"
              required
              error={touched.name && !nameValid ? "Name must be at least 2 characters" : ""}
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={() => markTouched("name")}
                required
                className={`w-full px-4 py-3 rounded-xl border bg-white text-orange-900 outline-none transition
                  ${touched.name && !nameValid ? "border-red-300 focus:ring-2 focus:ring-red-200" : "border-orange-200 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"}
                `}
                placeholder="e.g., Appetizers"
              />
            </Field>

            <Field label="Image URL">
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-orange-200 bg-white text-orange-900 outline-none transition focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                placeholder="https://example.com/image.jpg"
              />
              {formData.image && (
                <img src={formData.image} alt="Preview" className="mt-3 h-20 w-20 object-cover rounded-xl border border-orange-200" />
              )}
            </Field>

            <Field label="Sort Order">
              <input
                type="number"
                name="sort_order"
                value={formData.sort_order}
                onChange={handleChange}
                min="0"
                className="w-full px-4 py-3 rounded-xl border border-orange-200 bg-white text-orange-900 outline-none transition focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
              />
            </Field>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="is_active"
                name="is_active"
                checked={formData.is_active}
                onChange={handleChange}
                className="w-4 h-4 rounded cursor-pointer"
              />
              <label htmlFor="is_active" className="text-sm font-semibold text-orange-800 cursor-pointer">
                Active
              </label>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className={`flex-1 px-6 py-3 rounded-xl font-semibold text-white shadow-sm transition
                  ${submitting ? "bg-orange-400 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600 cursor-pointer"}
                `}
              >
                {submitting ? "Updating..." : "Update Category"}
              </button>

              <button
                type="button"
                onClick={() => navigate('/admin/menu-categories')}
                className="flex-1 px-6 py-3 rounded-xl font-semibold bg-orange-100 text-orange-700 hover:bg-orange-200 transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}
