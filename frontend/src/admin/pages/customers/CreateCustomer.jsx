import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import toast from "react-hot-toast";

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

const CreateCustomer = () => {
  const navigate = useNavigate();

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

  const [loading, setLoading] = useState(false);

  // ✅ Basic validations
  const emailValid = useMemo(() => {
    const v = formData.email.trim();
    if (!v) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }, [formData.email]);

  const phoneValid = useMemo(() => {
    const raw = formData.phone.trim();
    if (!raw) return false;

    // remove spaces, hyphen
    const cleaned = raw.replace(/[\s-]/g, "");

    // must be digits only, exactly 10 chars and start with 0
    if (!/^\d+$/.test(cleaned)) return false;
    if (cleaned.length !== 10) return false;
    if (!cleaned.startsWith("0")) return false;

    return true;
  }, [formData.phone]);

  const nameValid = useMemo(() => formData.name.trim().length >= 2, [formData.name]);
  const addressValid = useMemo(() => formData.address.trim().length >= 5, [formData.address]);

  const isFormValid = nameValid && emailValid && phoneValid && addressValid;

  const handleChange = (e) => {
    setFormData((p) => ({
      ...p,
      [e.target.name]: e.target.value,
    }));
  };

  const markTouched = (name) => setTouched((p) => ({ ...p, [name]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    // mark all touched to show errors if any
    setTouched({ name: true, email: true, phone: true, address: true });

    if (!isFormValid) {
      toast.error("Please fix the form errors first.", { icon: "✕" });
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("admin_token");
      const response = await fetch("http://localhost:8000/api/admin/customers", {
        method: "POST",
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
        throw new Error(errorData.message || "Failed to create customer");
      }

      const result = await response.json();
      toast.success(result.message || "Customer created successfully!", { icon: "✓" });
      navigate("/admin/customers");
    } catch (error) {
      toast.error(error.message || "Failed to create customer", { icon: "✕" });
    } finally {
      setLoading(false);
    }
  };

  

  return (
    <AdminLayout>
      <div className="p-6 max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8 rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-50 to-orange-100 p-6 shadow-sm">
          <h1 className="text-3xl font-bold text-orange-700">Create Customer</h1>
          <p className="text-sm text-orange-600 mt-2">
            Add a new customer to the system
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-orange-100 bg-orange-50">
            <p className="text-sm font-semibold text-orange-700">Customer Information</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Name */}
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

            {/* Email */}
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

            {/* Phone */}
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

            {/* Address */}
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

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={loading}
                className={`flex-1 px-6 py-3 rounded-xl font-semibold text-white shadow-sm transition
                  ${loading ? "bg-orange-400 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600 cursor-pointer"}
                `}
              >
                {loading ? "Creating..." : "Create Customer"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/admin/customers")}
                className="flex-1 px-6 py-3 rounded-xl font-semibold bg-orange-100 text-orange-700 hover:bg-orange-200 transition cursor-pointer"
              >
                Cancel
              </button>
            </div>

            {!isFormValid && (touched.name || touched.email || touched.phone || touched.address) && (
              <div className="text-xs text-orange-600 bg-orange-50 border border-orange-100 rounded-xl p-3">
                Tip: Make sure all fields are valid before submitting.
              </div>
            )}
          </form>
        </div>
      </div>
    </AdminLayout>
  );
};

export default CreateCustomer;
