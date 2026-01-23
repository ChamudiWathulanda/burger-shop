import React, { useMemo, useState } from 'react';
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

const PromotionCreate = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ 
    title: '', 
    type: 'percentage', 
    value: '', 
    starts_at: '', 
    ends_at: '', 
    is_active: true 
  });
  
  const [touched, setTouched] = useState({
    title: false,
    type: false,
    value: false,
  });

  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Validations
  const titleValid = useMemo(() => form.title.trim().length >= 2, [form.title]);
  const typeValid = useMemo(() => form.type && form.type.length > 0, [form.type]);
  const valueValid = useMemo(() => {
    const v = Number(form.value);
    return !isNaN(v) && v > 0;
  }, [form.value]);

  const isFormValid = titleValid && typeValid && valueValid;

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
    setTouched({ title: true, type: true, value: true });

    if (!isFormValid) {
      toast.error("Please fix the form errors first.", { icon: "✕" });
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('admin_token');
      const fd = new FormData();
      fd.append('title', form.title.trim());
      fd.append('type', form.type);
      fd.append('value', String(Number(form.value || 0)));
      if (form.starts_at) fd.append('starts_at', form.starts_at);
      if (form.ends_at) fd.append('ends_at', form.ends_at);
      fd.append('is_active', form.is_active ? '1' : '0');
      if (imageFile) fd.append('image', imageFile);

      const res = await fetch('http://localhost:8000/api/admin/promotions', { 
        method: 'POST', 
        headers: { Authorization: `Bearer ${token}` }, 
        body: fd 
      });
      
      if (!res.ok) {
        const txt = await res.text();
        throw new Error('Failed to create: ' + res.status + ' ' + txt);
      }
      
      toast.success('Promotion created successfully!', { icon: '✓' });
      navigate('/admin/promotions');
    } catch (err) {
      console.error(err);
      toast.error(err.message || 'Failed to create promotion', { icon: '✕' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8 rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-50 to-orange-100 p-6 shadow-sm">
          <h1 className="text-3xl font-bold text-orange-700">Create Promotion</h1>
          <p className="text-sm text-orange-600 mt-2">
            Set up a new promotional campaign
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-orange-100 bg-orange-50">
            <p className="text-sm font-semibold text-orange-700">Promotion Details</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <Field
              label="Promotion Title"
              required
              error={touched.title && !titleValid ? "Title must be at least 2 characters" : ""}
            >
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                onBlur={() => markTouched("title")}
                required
                className={`w-full px-4 py-3 rounded-xl border bg-white text-orange-900 outline-none transition
                  ${touched.title && !titleValid ? "border-red-300 focus:ring-2 focus:ring-red-200" : "border-orange-200 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"}
                `}
                placeholder="e.g., 50% Off Burgers"
              />
            </Field>

            <div className="grid grid-cols-2 gap-6">
              <Field
                label="Discount Type"
                required
                error={touched.type && !typeValid ? "Please select a type" : ""}
              >
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  onBlur={() => markTouched("type")}
                  className={`w-full px-4 py-3 rounded-xl border bg-white text-orange-900 outline-none transition
                    ${touched.type && !typeValid ? "border-red-300 focus:ring-2 focus:ring-red-200" : "border-orange-200 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"}
                  `}
                >
                  <option value="percentage">Percentage (%)</option>
                  <option value="fixed">Fixed Amount ($)</option>
                </select>
              </Field>

              <Field
                label="Discount Value"
                required
                error={touched.value && !valueValid ? "Value must be a valid number" : ""}
              >
                <input
                  type="number"
                  name="value"
                  value={form.value}
                  onChange={handleChange}
                  onBlur={() => markTouched("value")}
                  step="0.01"
                  min="0"
                  required
                  className={`w-full px-4 py-3 rounded-xl border bg-white text-orange-900 outline-none transition
                    ${touched.value && !valueValid ? "border-red-300 focus:ring-2 focus:ring-red-200" : "border-orange-200 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"}
                  `}
                  placeholder="0.00"
                />
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Field label="Start Date & Time">
                <input
                  type="datetime-local"
                  name="starts_at"
                  value={form.starts_at}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-orange-200 bg-white text-orange-900 outline-none transition focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                />
              </Field>

              <Field label="End Date & Time">
                <input
                  type="datetime-local"
                  name="ends_at"
                  value={form.ends_at}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-orange-200 bg-white text-orange-900 outline-none transition focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                />
              </Field>
            </div>

            <Field label="Promotion Image">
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
                id="is_active"
                name="is_active"
                checked={form.is_active}
                onChange={handleChange}
                className="w-4 h-4 rounded cursor-pointer"
              />
              <label htmlFor="is_active" className="text-sm font-semibold text-orange-800 cursor-pointer">
                Promotion is Active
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
                {loading ? "Creating..." : "Create Promotion"}
              </button>

              <button
                type="button"
                onClick={() => navigate('/admin/promotions')}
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

export default PromotionCreate;