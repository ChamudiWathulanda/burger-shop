import React, { useState, useEffect, useMemo } from "react";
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

const EditSetting = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [touched, setTouched] = useState({
    contact_email: false,
    contact_phone: false,
  });
  const [formData, setFormData] = useState({
    name: "",
    contact_email: "",
    contact_phone: "",
    address: "",
    opening_hours: "",
    facebook_url: "",
    instagram_url: "",
    twitter_url: "",
    tiktok_url: "",
  });

  useEffect(() => {
    const fetchSetting = async () => {
      try {
        const token = localStorage.getItem("admin_token");
        const response = await fetch(
          `http://localhost:8000/api/admin/details/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) throw new Error("Failed to fetch setting");

        const result = await response.json();
        const data = result.data || result;
        setFormData({
          name: data.name || "",
          contact_email: data.contact_email || "",
          contact_phone: data.contact_phone || "",
          address: data.address || "",
          opening_hours: data.opening_hours || "",
          facebook_url: data.facebook_url || "",
          instagram_url: data.instagram_url || "",
          twitter_url: data.twitter_url || "",
          tiktok_url: data.tiktok_url || "",
        });
      } catch (error) {
        toast.error("Failed to load setting", {
          icon: '✕',
        });
        navigate("/admin/settings");
      } finally {
        setFetching(false);
      }
    };

    fetchSetting();
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const markTouched = (name) => setTouched((p) => ({ ...p, [name]: true }));

  // ✅ Email validation: lowercase only, letters/numbers, @ required, .com/.lk/.net etc
  const emailValid = useMemo(() => {
    const v = formData.contact_email.trim();
    if (!v) return false;
    // Check: no uppercase, only letters/numbers/@/dot, has @, ends with valid TLD
    if (/[A-Z]/.test(v)) return false; // has uppercase
    if (!/^[a-z0-9@.]+$/.test(v)) return false; // invalid chars
    if (!v.includes("@")) return false; // missing @
    if (!/\.(com|lk|net|org|co|io|in|pk|bd)$/i.test(v)) return false; // invalid domain
    return true;
  }, [formData.contact_email]);

  // ✅ Phone validation: starts with 0, exactly 10 digits
  const phoneValid = useMemo(() => {
    const raw = formData.contact_phone.trim();
    if (!raw) return false;
    if (!/^\d+$/.test(raw)) return false; // only numbers
    if (raw.length !== 10) return false; // exactly 10 digits
    if (!raw.startsWith("0")) return false; // must start with 0
    return true;
  }, [formData.contact_phone]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Mark as touched and validate
    setTouched({ contact_email: true, contact_phone: true });

    if (!emailValid || !phoneValid) {
      toast.error("Please fix the validation errors first.", { icon: "✕" });
      return;
    }

    // ✅ Open confirmation modal instead of submitting directly
    setConfirmOpen(true);
  };

  // ✅ Handle confirmed update
  const confirmUpdate = async () => {
    setConfirming(true);
    setLoading(true);

    try {
      const token = localStorage.getItem("admin_token");
      const response = await fetch(
        `http://localhost:8000/api/admin/details/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update setting");
      }

      toast.success("Setting updated successfully!", {
        icon: '✓',
      });
      setConfirmOpen(false);
      navigate("/admin/settings");
    } catch (error) {
      toast.error(error.message || "Failed to update setting", {
        icon: '✕',
      });
    } finally {
      setConfirming(false);
      setLoading(false);
    }
  };

  if (fetching) {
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
      {/* ✅ Update confirm modal */}
      <ConfirmModal
        open={confirmOpen}
        title="Update Settings?"
        message="Are you sure you want to update the shop settings?"
        confirmText="Yes, Update"
        cancelText="Cancel"
        onCancel={() => {
          if (confirming) return;
          setConfirmOpen(false);
        }}
        onConfirm={confirmUpdate}
        loading={confirming}
      />

      <div className="p-6">
        {/* Header */}
        <div className="mb-10 bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-xl border-l-4 border-orange-500 shadow-sm">
          <h1 className="text-3xl font-bold text-orange-600">
            Edit Shop Settings
          </h1>
          <p className="text-sm text-orange-600 mt-2">
            Update your restaurant details and information
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-6">
          <form onSubmit={handleSubmit}>
            {/* Basic Information */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-orange-600 mb-4">
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-orange-700 mb-2">
                    Cafe Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none text-orange-900 bg-white"
                    placeholder="The Wooden Plate"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-orange-700">
                      Contact Email <span className="text-red-500">*</span>
                    </label>
                    {touched.contact_email && !emailValid && (
                      <span className="text-xs font-medium text-red-500">Invalid</span>
                    )}
                  </div>
                  <input
                    type="text"
                    name="contact_email"
                    value={formData.contact_email}
                    onChange={handleChange}
                    onBlur={() => markTouched("contact_email")}
                    required
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:border-transparent outline-none text-orange-900 bg-white transition
                      ${
                        touched.contact_email && !emailValid
                          ? "border-red-400 focus:ring-red-500"
                          : "border-orange-300 focus:ring-orange-500"
                      }
                    `}
                    placeholder="info@example.com"
                  />
                  {touched.contact_email && !emailValid && (
                    <p className="text-xs text-red-500 mt-1">
                      Lowercase letters only, must have @, and end with .com, .lk, .net, etc.
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-orange-700">
                      Contact Phone <span className="text-red-500">*</span>
                    </label>
                    {touched.contact_phone && !phoneValid && (
                      <span className="text-xs font-medium text-red-500">Invalid</span>
                    )}
                  </div>
                  <input
                    type="text"
                    name="contact_phone"
                    value={formData.contact_phone}
                    onChange={handleChange}
                    onBlur={() => markTouched("contact_phone")}
                    required
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:border-transparent outline-none text-orange-900 bg-white transition
                      ${
                        touched.contact_phone && !phoneValid
                          ? "border-red-400 focus:ring-red-500"
                          : "border-orange-300 focus:ring-orange-500"
                      }
                    `}
                    placeholder="0701234567"
                  />
                  {touched.contact_phone && !phoneValid && (
                    <p className="text-xs text-red-500 mt-1">
                      Must start with 0, exactly 10 digits, numbers only.
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-orange-700 mb-2">
                    Opening Hours
                  </label>
                  <input
                    type="text"
                    name="opening_hours"
                    value={formData.opening_hours}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none text-orange-900 bg-white"
                    placeholder="Mon-Sun: 10:00 AM - 10:00 PM"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-orange-700 mb-2">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows="2"
                    className="w-full px-4 py-2 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none text-orange-900 bg-white"
                    placeholder="123 Main Street, Colombo, Sri Lanka"
                  />
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-orange-600 mb-4">
                Social Media Links
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-orange-700 mb-2">
                    Facebook URL
                  </label>
                  <input
                    type="url"
                    name="facebook_url"
                    value={formData.facebook_url}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none text-orange-900 bg-white"
                    placeholder="https://facebook.com/yourpage"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-orange-700 mb-2">
                    Instagram URL
                  </label>
                  <input
                    type="url"
                    name="instagram_url"
                    value={formData.instagram_url}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none text-orange-900 bg-white"
                    placeholder="https://instagram.com/yourpage"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-orange-700 mb-2">
                    Twitter URL
                  </label>
                  <input
                    type="url"
                    name="twitter_url"
                    value={formData.twitter_url}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none text-orange-900 bg-white"
                    placeholder="https://twitter.com/yourpage"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-orange-700 mb-2">
                    TikTok URL
                  </label>
                  <input
                    type="url"
                    name="tiktok_url"
                    value={formData.tiktok_url}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none text-orange-900 bg-white"
                    placeholder="https://tiktok.com/@yourpage"
                  />
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3 pt-4">
              <div
                onClick={handleSubmit}
                className={`px-6 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors cursor-pointer font-medium ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loading ? "Updating..." : "Update Setting"}
              </div>
              <div
                onClick={() => navigate("/admin/settings")}
                className="px-6 py-2.5 bg-orange-100 text-orange-600 rounded-lg hover:bg-orange-200 transition-colors cursor-pointer font-medium"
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

export default EditSetting;
