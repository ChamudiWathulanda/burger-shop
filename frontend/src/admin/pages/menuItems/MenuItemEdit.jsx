import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import toast from "react-hot-toast";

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

const MenuItemEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    category_id: "",
    name: "",
    price: "",
    image: "",
    description: "",
    is_available: true,
  });

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const [itemRes, catRes] = await Promise.all([
          fetch(`http://localhost:8000/api/admin/menu-items/${id}`, { headers: { Authorization: `Bearer ${token}` } }),
          fetch('http://localhost:8000/api/admin/menu-categories', { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        if (!itemRes.ok) throw new Error('Failed to fetch item');
        if (!catRes.ok) throw new Error('Failed to fetch categories');

        const itemData = await itemRes.json();
        const catData = await catRes.json();

        const item = itemData?.data || itemData;
        const cats = catData?.data || catData || [];

        setCategories(cats);

        setFormData({
          category_id: item.category_id ?? "",
          name: item.name ?? "",
          price: item.price ?? "",
          image: item.image ?? "",
          description: item.description ?? "",
          is_available: !!item.is_available,
        });
      } catch (err) {
        console.error(err);
        toast.error("Failed to load item", { icon: "✕" });
        navigate("/admin/menu-items");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdateModalOpen(true);
  };

  const confirmUpdate = async () => {
    setSubmitting(true);

    try {
      const payload = {
        ...formData,
        price: Number(formData.price || 0),
        category_id: Number(formData.category_id),
      };
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`http://localhost:8000/api/admin/menu-items/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to update');

      toast.success("Menu item updated successfully!", { icon: "✓" });
      navigate("/admin/menu-items");
    } catch (err) {
      console.error(err);
      toast.error(err?.message || "Failed to update item", { icon: "✕" });
    } finally {
      setSubmitting(false);
      setUpdateModalOpen(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-orange-600">Loading...</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="p-6 max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-10 bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-xl border-l-4 border-orange-500 shadow-sm">
          <h1 className="text-3xl font-bold text-orange-600">Edit Menu Item</h1>
          <p className="text-sm text-orange-600 mt-2">
            Update food item information
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-orange-700 mb-2">
                Category *
              </label>
              <select
                name="category_id"
                value={formData.category_id}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-orange-900 bg-white"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-orange-700 mb-2">
                Item Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-orange-900 bg-white"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-medium text-orange-700 mb-2">
                Price (Rs) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="w-full px-4 py-2.5 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-orange-900 bg-white"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-orange-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-2.5 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none text-orange-900 bg-white"
              />
            </div>

            {/* Image */}
            <div>
              <label className="block text-sm font-medium text-orange-700 mb-2">
                Image URL
              </label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-orange-900 bg-white"
              />
              {formData.image && (
                <div className="mt-3">
                  <img
                    src={formData.image}
                    alt="Preview"
                    className="w-full h-48 object-cover rounded-lg border border-orange-100"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                </div>
              )}
            </div>

            {/* Availability */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                name="is_available"
                checked={formData.is_available}
                onChange={handleChange}
                className="h-4 w-4 accent-orange-500"
              />
              <span className="text-sm font-medium text-orange-700">
                Available
              </span>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3 pt-4">
              <div
                onClick={handleSubmit}
                className={`flex-1 px-6 py-2.5 bg-orange-500 text-white rounded-lg text-center font-medium transition-colors cursor-pointer ${
                  submitting
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-orange-600"
                }`}
              >
                {submitting ? "Updating..." : "Update Item"}
              </div>

              <div
                onClick={() => navigate("/admin/menu-items")}
                className="flex-1 px-6 py-2.5 bg-orange-100 text-orange-600 rounded-lg text-center font-medium hover:bg-orange-200 transition-colors cursor-pointer"
              >
                Cancel
              </div>
            </div>
          </form>
        </div>

        {/* Update Confirmation Modal */}
        <ConfirmModal
          open={updateModalOpen}
          title="Update Menu Item?"
          message="Are you sure you want to update this menu item? This action cannot be undone."
          confirmText="Update"
          cancelText="Cancel"
          loading={submitting}
          onConfirm={confirmUpdate}
          onCancel={() => setUpdateModalOpen(false)}
        />
      </div>
    </AdminLayout>
  );
};

export default MenuItemEdit;
