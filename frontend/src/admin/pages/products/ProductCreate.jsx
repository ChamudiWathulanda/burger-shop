import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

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

const ProductCreate = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ 
    name: '', 
    price: '', 
    category_id: '', 
    is_available: true, 
    description: '' 
  });
  
  const [touched, setTouched] = useState({
    name: false,
    price: false,
    category_id: false,
  });

  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // Fetch menu categories on component mount
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoadingCategories(true);
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch('http://localhost:8000/api/admin/menu-categories', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        // API returns array directly or wrapped in data key
        setCategories(Array.isArray(data) ? data : (data.data || []));
      }
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    } finally {
      setLoadingCategories(false);
    }
  };

  // Validations
  const nameValid = useMemo(() => form.name.trim().length >= 2, [form.name]);
  const priceValid = useMemo(() => {
    const p = Number(form.price);
    return !isNaN(p) && p > 0;
  }, [form.price]);
  const categoryValid = useMemo(() => form.category_id.toString().length > 0, [form.category_id]);

  const isFormValid = nameValid && priceValid && categoryValid;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const markTouched = (name) => setTouched((p) => ({ ...p, [name]: true }));

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, price: true, category_id: true });

    if (!isFormValid) {
      toast.error("Please fix the form errors first.", { icon: "✕" });
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('admin_token');
      const fd = new FormData();
      fd.append('name', form.name.trim());
      fd.append('price', String(Number(form.price || 0)));
      fd.append('category_id', form.category_id);
      fd.append('description', form.description.trim() || '');
      fd.append('is_available', form.is_available ? '1' : '0');
      if (imageFile) fd.append('image', imageFile);

      const res = await fetch('http://localhost:8000/api/admin/products', { 
        method: 'POST', 
        headers: { Authorization: `Bearer ${token}` }, 
        body: fd 
      });
      
      if (!res.ok) {
        const txt = await res.text();
        throw new Error('Failed to create: ' + res.status + ' ' + txt);
      }
      
      toast.success('Product created successfully!', { icon: '✓' });
      navigate('/admin/products');
    } catch (err) {
      console.error(err);
      toast.error(err.message || 'Failed to create product', { icon: '✕' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8 rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-50 to-orange-100 p-6 shadow-sm">
          <h1 className="text-3xl font-bold text-orange-700">Create Product</h1>
          <p className="text-sm text-orange-600 mt-2">
            Add a new product to your menu
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-orange-100 bg-orange-50">
            <p className="text-sm font-semibold text-orange-700">Product Information</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <Field
              label="Product Name"
              required
              error={touched.name && !nameValid ? "Name must be at least 2 characters" : ""}
            >
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                onBlur={() => markTouched("name")}
                required
                className={`w-full px-4 py-3 rounded-xl border bg-white text-orange-900 outline-none transition
                  ${touched.name && !nameValid ? "border-red-300 focus:ring-2 focus:ring-red-200" : "border-orange-200 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"}
                `}
                placeholder="Enter product name"
              />
            </Field>

            <div className="grid grid-cols-2 gap-6">
              <Field
                label="Price"
                required
                error={touched.price && !priceValid ? "Price must be a valid number" : ""}
              >
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  onBlur={() => markTouched("price")}
                  step="0.01"
                  min="0"
                  required
                  className={`w-full px-4 py-3 rounded-xl border bg-white text-orange-900 outline-none transition
                    ${touched.price && !priceValid ? "border-red-300 focus:ring-2 focus:ring-red-200" : "border-orange-200 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"}
                  `}
                  placeholder="0.00"
                />
              </Field>

              <Field
                label="Category"
                required
                error={touched.category_id && !categoryValid ? "Please select a category" : ""}
              >
                <div className="flex gap-2">
                  <select
                    name="category_id"
                    value={form.category_id}
                    onChange={handleChange}
                    onBlur={() => markTouched("category_id")}
                    required
                    disabled={loadingCategories}
                    className={`flex-1 px-4 py-3 rounded-xl border bg-white text-orange-900 outline-none transition
                      ${touched.category_id && !categoryValid ? "border-red-300 focus:ring-2 focus:ring-red-200" : "border-orange-200 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"}
                    `}
                  >
                    <option value="">
                      {loadingCategories ? "Loading categories..." : "Select a category"}
                    </option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={fetchCategories}
                    disabled={loadingCategories}
                    title="Refresh categories"
                    className="px-4 py-3 rounded-xl border border-orange-200 bg-white text-orange-600 hover:bg-orange-50 transition disabled:opacity-50"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
                <div className="flex gap-2 mt-2 text-xs">
                  <a
                    href="/admin/menu-categories"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-600 hover:text-orange-700 underline font-semibold"
                  >
                    Add New Category
                  </a>
                </div>
              </Field>
            </div>

            <Field label="Description">
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 rounded-xl border border-orange-200 bg-white text-orange-900 outline-none transition resize-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                placeholder="Enter product description"
              />
            </Field>

            <Field label="Product Image">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full px-4 py-3 rounded-xl border border-orange-200 bg-white text-orange-900 outline-none"
              />
              {imageFile && (
                <p className="text-xs text-orange-600 mt-2">Selected: {imageFile.name}</p>
              )}
            </Field>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="is_available"
                name="is_available"
                checked={form.is_available}
                onChange={handleChange}
                className="w-4 h-4 rounded cursor-pointer"
              />
              <label htmlFor="is_available" className="text-sm font-semibold text-orange-800 cursor-pointer">
                Available for Sale
              </label>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={loading}
                className={`flex-1 px-6 py-3 rounded-xl font-semibold text-white shadow-sm transition
                  ${loading ? "bg-orange-400 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600 cursor-pointer"}
                `}
              >
                {loading ? "Creating..." : "Create Product"}
              </button>

              <button
                type="button"
                onClick={() => navigate('/admin/products')}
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
};

export default ProductCreate;
