import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import toast from "react-hot-toast";

const MenuItemView = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadItem = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch(`http://localhost:8000/api/admin/menu-items/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Failed to load item');
        const data = await res.json();
        setItem(data?.data || data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load item", { icon: "✕" });
        navigate("/admin/menu-items");
      } finally {
        setLoading(false);
      }
    };

    loadItem();
  }, [id, navigate]);

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-orange-600">Loading...</div>
        </div>
      </AdminLayout>
    );
  }

  if (!item) return null;

  const initials = (item.name || "M")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <AdminLayout>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-10 bg-orange-50 p-6 rounded-xl border-l-4 border-orange-500 shadow-sm flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-orange-600">
              Menu Item Details
            </h1>
            <p className="text-sm text-orange-600 mt-2">
              View item information
            </p>
          </div>

          <div
            onClick={() => navigate("/admin/menu-items")}
            className="text-sm text-orange-600 hover:text-orange-700 hover:underline cursor-pointer"
          >
            ← Back to Menu Items
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-orange-100 p-6 md:p-8">
          {/* Top row */}
          <div className="flex items-center gap-4 md:gap-6 pb-6 mb-6 border-b border-orange-100">
            <div className="h-14 w-14 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-bold text-lg">
              {initials}
            </div>

            <div className="flex-1">
              <h2 className="text-xl font-semibold text-orange-900">
                {item.name}
              </h2>

              <p className="text-sm text-orange-600 mt-1">
                {item.category?.name || "No category"}
              </p>

              <div className="mt-2 inline-flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-orange-50 text-[11px] font-semibold text-orange-600 uppercase tracking-wide">
                  ID #{item.id}
                </span>

                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                    item.is_available
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.is_available ? "Available" : "Not Available"}
                </span>
              </div>
            </div>
          </div>

          {/* Image */}
          {item.image && (
            <div className="mb-6">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-64 object-cover rounded-xl border border-orange-100"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            </div>
          )}

          {/* Details grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold text-orange-500 uppercase tracking-wide mb-1">
                Price
              </p>
              <p className="text-sm text-orange-800">
                Rs. {Number(item.price).toFixed(2)}
              </p>
            </div>

            {item.created_at && (
              <div>
                <p className="text-xs font-semibold text-orange-500 uppercase tracking-wide mb-1">
                  Created At
                </p>
                <p className="text-sm text-orange-700">
                  {new Date(item.created_at).toLocaleString()}
                </p>
              </div>
            )}

            {item.updated_at && (
              <div>
                <p className="text-xs font-semibold text-orange-500 uppercase tracking-wide mb-1">
                  Last Updated
                </p>
                <p className="text-sm text-orange-700">
                  {new Date(item.updated_at).toLocaleString()}
                </p>
              </div>
            )}

            {item.description && (
              <div className="md:col-span-2">
                <p className="text-xs font-semibold text-orange-500 uppercase tracking-wide mb-2">
                  Description
                </p>
                <p className="text-sm text-orange-800 leading-relaxed">
                  {item.description}
                </p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 pt-6 mt-6 border-t border-orange-100">
            <div
              onClick={() => navigate(`/admin/menu-items/edit/${item.id}`)}
              className="flex-1 px-6 py-2.5 bg-yellow-500 text-white rounded-lg text-center font-medium hover:bg-yellow-600 cursor-pointer transition-colors"
            >
              Edit Item
            </div>

            <div
              onClick={() => navigate("/admin/menu-items")}
              className="flex-1 px-6 py-2.5 bg-orange-100 text-orange-700 rounded-lg text-center font-medium hover:bg-orange-200 cursor-pointer transition-colors"
            >
              Back to List
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default MenuItemView;
