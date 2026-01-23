import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import toast from "react-hot-toast";

/** ✅ Reusable Confirm Modal (screen center + blur background) */
const ConfirmModal = ({ open, title, message, dangerNote, confirmText, cancelText, onConfirm, onCancel, loading }) => {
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
            {dangerNote && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {dangerNote}
              </div>
            )}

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
                  ${loading ? "bg-red-400 cursor-not-allowed" : "bg-red-500 hover:bg-red-600 cursor-pointer"}`}
              >
                {loading ? "Deleting..." : (confirmText || "Delete")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MenuItemList = () => {
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // filter state (no need URL params; keeps UI clean)
  const [categoryId, setCategoryId] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("admin_token");

        const itemsRes = await fetch(
          `http://localhost:8000/api/admin/menu-items${categoryId ? `?category_id=${categoryId}` : ''}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!itemsRes.ok) throw new Error('Failed to load items');
        const itemsData = await itemsRes.json();

        const catsRes = await fetch('http://localhost:8000/api/admin/menu-categories', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!catsRes.ok) throw new Error('Failed to load categories');
        const catsData = await catsRes.json();

        setItems(itemsData?.data || itemsData || []);
        setCategories(catsData?.data || catsData || []);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load menu items", { icon: "✕" });
      } finally {
        setLoading(false);
      }
    };
    loadData();
    // eslint-disable-next-line
  }, [categoryId]);

  const categoryName = useMemo(() => {
    if (!categoryId) return "";
    const cat = categories.find((c) => String(c.id) === String(categoryId));
    return cat?.name || "";
  }, [categoryId, categories]);

  const handleDelete = async (id) => {
    setSelectedItemId(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`http://localhost:8000/api/admin/menu-items/${selectedItemId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to delete');
      toast.success("Item deleted successfully!", { icon: "✓" });
      setItems((prev) => prev.filter((i) => i.id !== selectedItemId));
      setDeleteModalOpen(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete item", { icon: "✕" });
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64 text-orange-600">
          Loading menu items...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-50 to-orange-100 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-orange-700">Menu Items</h1>
              <p className="text-sm text-orange-600 mt-2">Manage your food items</p>
            </div>
            <button
              onClick={() => navigate("/admin/menu-items/create")}
              className="px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Item
            </button>
          </div>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-4 mb-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-orange-700">Filter by category:</span>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="px-4 py-2 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-orange-900"
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {categoryId && (
            <div className="text-sm text-orange-600">
              Showing: <span className="font-semibold">{categoryName}</span>
              <span
                onClick={() => setCategoryId("")}
                className="ml-3 text-orange-600 hover:text-orange-700 hover:underline cursor-pointer"
              >
                Clear
              </span>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-orange-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-orange-500">
                <tr>
                  {["ID", "Item", "Category", "Price", "Image", "Status", "Actions"].map((h, i) => (
                    <th
                      key={h}
                      className={`px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider
                        ${i !== 6 ? "border-r border-orange-400/60" : ""}
                        ${i === 6 ? "text-center" : ""}
                      `}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-orange-100">
                {items.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-14 text-center">
                      <p className="text-orange-500 font-semibold">No menu items found. Create your first item!</p>
                    </td>
                  </tr>
                ) : (
                  items.map((item, idx) => (
                    <tr
                      key={item.id}
                      className={`transition
                        ${idx % 2 === 0 ? "bg-white" : "bg-orange-50/40"}
                        hover:bg-orange-50
                      `}
                    >
                      <td className="px-6 py-4 text-sm font-bold text-orange-700 border-r border-orange-100">#{item.id}</td>
                      <td className="px-6 py-4 border-r border-orange-100">
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold text-orange-900">{item.name}</span>
                          {item.description ? (
                            <span className="text-xs text-orange-600 mt-1 line-clamp-1">{item.description}</span>
                          ) : (
                            <span className="text-xs text-orange-400 mt-1">No description</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-orange-700 border-r border-orange-100">{item.category?.name || "—"}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-orange-800 border-r border-orange-100">Rs. {Number(item.price).toFixed(2)}</td>
                      <td className="px-6 py-4 border-r border-orange-100">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-12 w-12 rounded-lg object-cover border border-orange-100"
                            onError={(e) => (e.currentTarget.style.display = "none")}
                          />
                        ) : (
                          <span className="text-xs text-orange-400">No image</span>
                        )}
                      </td>
                      <td className="px-6 py-4 border-r border-orange-100">
                        <span
                          className={`px-3 py-1 rounded-lg text-[11px] font-semibold ${
                            item.is_available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                          }`}
                        >
                          {item.is_available ? "Available" : "Not Available"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => navigate(`/admin/menu-items/${item.id}`)}
                          className="p-2.5 bg-blue-100 hover:bg-blue-200 rounded-lg text-blue-600 transition-all cursor-pointer"
                          title="View"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => navigate(`/admin/menu-items/${item.id}/edit`)}
                          className="p-2.5 bg-orange-100 hover:bg-orange-200 rounded-lg text-orange-600 transition-all cursor-pointer"
                          title="Edit"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-2.5 bg-red-100 hover:bg-red-200 rounded-lg text-red-500 transition-all cursor-pointer"
                          title="Delete"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          open={deleteModalOpen}
          title="Delete Menu Item?"
          message="This action cannot be undone. The item will be permanently deleted."
          dangerNote="All associated data will be lost."
          confirmText="Delete"
          cancelText="Cancel"
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => {
            setDeleteModalOpen(false);
            setSelectedItemId(null);
          }}
        />
      </div>
    </AdminLayout>
  );
};

export default MenuItemList;
