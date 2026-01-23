import React, { useMemo, useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import toast from "react-hot-toast";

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

// move Field outside component so it keeps stable identity (prevents input remount & focus loss)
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

const EditCustomer = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    phone: false,
    address: false,
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // modal states
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const token = localStorage.getItem("admin_token");
        const response = await fetch(`http://localhost:8000/api/admin/customers/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) throw new Error("Failed to fetch customer");

        const result = await response.json();
        const data = result.data || result;

        setFormData({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          address: data.address || "",
        });
      } catch (error) {
        toast.error("Failed to load customer", { icon: "✕" });
        navigate("/admin/customers");
      } finally {
        setLoading(false);
      }
    };

    fetchCustomer();
  }, [id, navigate]);

  // ✅ Validations (same as Create)
  const emailValid = useMemo(() => {
    const v = formData.email.trim();
    if (!v) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }, [formData.email]);

  const phoneValid = useMemo(() => {
    const raw = formData.phone.trim();
    if (!raw) return false;
    const cleaned = raw.replace(/[\s-]/g, "");
    // require exactly 10 digits and leading 0
    if (!/^\d+$/.test(cleaned)) return false;
    if (cleaned.length !== 10) return false;
    if (!cleaned.startsWith("0")) return false;
    return true;
  }, [formData.phone]);

  const nameValid = useMemo(() => formData.name.trim().length >= 2, [formData.name]);
  const addressValid = useMemo(() => formData.address.trim().length >= 5, [formData.address]);

  const isFormValid = nameValid && emailValid && phoneValid && addressValid;

  const handleChange = (e) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const markTouched = (name) => setTouched((p) => ({ ...p, [name]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    setTouched({ name: true, email: true, phone: true, address: true });

    if (!isFormValid) {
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
      const token = localStorage.getItem("admin_token");
      const response = await fetch(`http://localhost:8000/api/admin/customers/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          address: formData.address.trim(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to update customer");
      }

      const result = await response.json();
      toast.success(result.message || "Customer updated successfully!", { icon: "✓" });
      setConfirmOpen(false);
      navigate("/admin/customers");
    } catch (error) {
      toast.error(error.message || "Failed to update customer", { icon: "✕" });
    } finally {
      setConfirming(false);
      setSubmitting(false);
    }
  };

  

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-orange-600 font-medium">Loading customer...</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      {/* ✅ Update confirm modal */}
      <ConfirmModal
        open={confirmOpen}
        title="Update Customer?"
        message="Are you sure you want to update this customer's information?"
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
          <h1 className="text-3xl font-bold text-orange-700">Edit Customer</h1>
          <p className="text-sm text-orange-600 mt-2">
            Update customer information
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-orange-100 bg-orange-50">
            <p className="text-sm font-semibold text-orange-700">Customer Information</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <Field
              label="Customer Name"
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
                placeholder="Enter customer name"
              />
            </Field>

            <Field
              label="Email"
              required
              error={touched.email && !emailValid ? "Enter a valid email address" : ""}
            >
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => markTouched("email")}
                required
                className={`w-full px-4 py-3 rounded-xl border bg-white text-orange-900 outline-none transition
                  ${touched.email && !emailValid ? "border-red-300 focus:ring-2 focus:ring-red-200" : "border-orange-200 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"}
                `}
                placeholder="customer@example.com"
              />
            </Field>

            <Field
              label="Phone Number"
              required
              error={touched.phone && !phoneValid ? "Phone must be 9–15 digits (can start with +)" : ""}
            >
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onBlur={() => markTouched("phone")}
                inputMode="tel"
                required
                className={`w-full px-4 py-3 rounded-xl border bg-white text-orange-900 outline-none transition
                  ${touched.phone && !phoneValid ? "border-red-300 focus:ring-2 focus:ring-red-200" : "border-orange-200 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"}
                `}
                placeholder="0771234567 or +94771234567"
              />
            </Field>

            <Field
              label="Address"
              required
              error={touched.address && !addressValid ? "Address must be at least 5 characters" : ""}
            >
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                onBlur={() => markTouched("address")}
                required
                rows="4"
                className={`w-full px-4 py-3 rounded-xl border bg-white text-orange-900 outline-none transition resize-none
                  ${touched.address && !addressValid ? "border-red-300 focus:ring-2 focus:ring-red-200" : "border-orange-200 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"}
                `}
                placeholder="Enter full address"
              />
            </Field>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className={`flex-1 px-6 py-3 rounded-xl font-semibold text-white shadow-sm transition
                  ${submitting ? "bg-orange-400 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600 cursor-pointer"}
                `}
              >
                {submitting ? "Updating..." : "Update Customer"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/admin/customers")}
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

export default EditCustomer;
