import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import toast from "react-hot-toast";

const MenuItemCreate = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    category_id: "",
    name: "",
    price: "",
    image: "",
    description: "",
    is_available: true,
  });

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch('http://localhost:8000/api/admin/menu-categories', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed to load categories');
        const data = await res.json();
        setCategories(data?.data || data || []);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load categories", { icon: "✕" });
      }
    };
    loadCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        price: Number(formData.price || 0),
        category_id: Number(formData.category_id),
      };
      const token = localStorage.getItem('admin_token');
      const res = await fetch('http://localhost:8000/api/admin/menu-items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to create item');
      toast.success("Menu item created successfully!", { icon: "✓" });
      navigate("/admin/menu-items");
    } catch (err) {
      console.error(err);
      toast.error(err?.message || "Failed to create item", { icon: "✕" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-10 bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-xl border-l-4 border-orange-500 shadow-sm">
          <h1 className="text-3xl font-bold text-orange-600">
            Create Menu Item
          </h1>
          <p className="text-sm text-orange-600 mt-2">
            Add a new food item to your menu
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
                placeholder="e.g., Chicken Burger"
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
                placeholder="1200"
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
                placeholder="Item description..."
              />
            </div>

            {/* Image URL */}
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
                placeholder="https://example.com/image.jpg"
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
                  loading
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-orange-600"
                }`}
              >
                {loading ? "Creating..." : "Create Item"}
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
      </div>
    </AdminLayout>
  );
};

export default MenuItemCreate;
