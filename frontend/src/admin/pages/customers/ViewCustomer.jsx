import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import toast from "react-hot-toast";

const ViewCustomer = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const token = localStorage.getItem("admin_token");
        const response = await fetch(`http://localhost:8000/api/admin/customers/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) throw new Error("Failed to fetch customer");

        const result = await response.json();
        setCustomer(result.data || result);
      } catch (error) {
        toast.error("Failed to load customer", { icon: "✕" });
        navigate("/admin/customers");
      } finally {
        setLoading(false);
      }
    };

    fetchCustomer();
  }, [id, navigate]);

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-orange-600 font-medium">Loading...</div>
        </div>
      </AdminLayout>
    );
  }

  if (!customer) return null;

  const initials = (customer.name || customer.email || "C")
    .split(" ")
    .map((n) => n?.[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto p-2 sm:p-4">
        {/* Header */}
        <div className="mb-6 rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-50 to-orange-100 p-6 shadow-sm flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-orange-700">Customer Details</h1>
            <p className="text-sm text-orange-600 mt-2">View customer information</p>
          </div>

          <button
            onClick={() => navigate("/admin/customers")}
            className="text-sm font-semibold text-orange-700 hover:text-orange-800 hover:underline transition cursor-pointer"
          >
            ← Back
          </button>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="flex items-center gap-4 md:gap-6 pb-6 mb-6 border-b border-orange-100">
              <div className="h-14 w-14 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-bold text-lg">
                {initials}
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-semibold text-orange-900">
                  {customer.name || "Unnamed Customer"}
                </h2>
                <p className="text-sm text-orange-700 mt-1">
                  {customer.email || "No email provided"}
                </p>

                <div className="mt-3 inline-flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-orange-50 text-[11px] font-semibold text-orange-700 uppercase tracking-wide border border-orange-100">
                    ID #{customer.id}
                  </span>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-orange-100 p-4 bg-orange-50/30">
                <p className="text-xs font-bold text-orange-600 uppercase tracking-wide mb-1">
                  Phone
                </p>
                <p className="text-sm text-orange-900">{customer.phone || "Not provided"}</p>
              </div>

              <div className="rounded-xl border border-orange-100 p-4 bg-orange-50/30">
                <p className="text-xs font-bold text-orange-600 uppercase tracking-wide mb-1">
                  Address
                </p>
                <p className="text-sm text-orange-900">{customer.address || "Not provided"}</p>
              </div>

              {customer.created_at && (
                <div className="rounded-xl border border-orange-100 p-4 bg-orange-50/30">
                  <p className="text-xs font-bold text-orange-600 uppercase tracking-wide mb-1">
                    Created At
                  </p>
                  <p className="text-sm text-orange-800">
                    {new Date(customer.created_at).toLocaleString()}
                  </p>
                </div>
              )}

              {customer.updated_at && (
                <div className="rounded-xl border border-orange-100 p-4 bg-orange-50/30">
                  <p className="text-xs font-bold text-orange-600 uppercase tracking-wide mb-1">
                    Last Updated
                  </p>
                  <p className="text-sm text-orange-800">
                    {new Date(customer.updated_at).toLocaleString()}
                  </p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col md:flex-row gap-3 pt-6 mt-6 border-t border-orange-100">
              <button
                onClick={() => navigate(`/admin/customers/${customer.id}/edit`)}
                className="flex-1 px-6 py-3 bg-yellow-500 text-white rounded-xl font-semibold hover:bg-yellow-600 transition cursor-pointer shadow-sm"
              >
                Edit Customer
              </button>

              <button
                onClick={() => navigate("/admin/customers")}
                className="flex-1 px-6 py-3 bg-orange-100 text-orange-700 rounded-xl font-semibold hover:bg-orange-200 transition cursor-pointer"
              >
                Back to List
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ViewCustomer;
