import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import toast from "react-hot-toast";

const MenuItemList = () => {
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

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
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`http://localhost:8000/api/admin/menu-items/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to delete');
      toast.success("Item deleted successfully!", { icon: "✓" });
      setItems((prev) => prev.filter((i) => i.id !== id));
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete item", { icon: "✕" });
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
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-orange-600">Menu Items</h1>
            <p className="text-sm text-orange-500 mt-2">
              Manage your food items
            </p>
          </div>

          <div
            onClick={() => navigate("/admin/menu-items/create")}
            className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-all cursor-pointer font-medium shadow-md hover:shadow-lg"
          >
            + Add Item
          </div>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-4 mb-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-orange-700">
              Filter by category:
            </span>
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
        <div className="bg-white rounded-xl shadow-lg border-2 border-orange-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-orange-500 border-b-2 border-orange-600">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
                  Item
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
                  Image
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-center text-xs font-bold text-white uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-orange-100">
              {items.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center">
                    <p className="text-orange-400 font-medium">
                      No menu items found. Create your first item!
                    </p>
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-orange-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-bold text-orange-600">
                      #{item.id}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-orange-900">
                          {item.name}
                        </span>
                        {item.description ? (
                          <span className="text-xs text-orange-600 mt-1 line-clamp-1">
                            {item.description}
                          </span>
                        ) : (
                          <span className="text-xs text-orange-400 mt-1">
                            No description
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-orange-700">
                      {item.category?.name || "—"}
                    </td>

                    <td className="px-6 py-4 text-sm font-semibold text-orange-800">
                      Rs. {Number(item.price).toFixed(2)}
                    </td>

                    <td className="px-6 py-4">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-12 w-12 rounded-lg object-cover border border-orange-100"
                          onError={(e) =>
                            (e.currentTarget.style.display = "none")
                          }
                        />
                      ) : (
                        <span className="text-xs text-orange-400">No image</span>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                          item.is_available
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.is_available ? "Available" : "Not Available"}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center justify-center gap-2">
                        {/* View */}
                        <div
                          onClick={() =>
                            navigate(`/admin/menu-items/${item.id}`)
                          }
                          className="p-2.5 bg-orange-100 hover:bg-orange-200 rounded-lg text-orange-600 hover:text-orange-700 transition-all cursor-pointer"
                          title="View"
                        >
                          👁️
                        </div>

                        {/* Edit */}
                        <div
                          onClick={() =>
                            navigate(`/admin/menu-items/${item.id}/edit`)
                          }
                          className="p-2.5 bg-yellow-100 hover:bg-yellow-200 rounded-lg text-yellow-600 hover:text-yellow-700 transition-all cursor-pointer"
                          title="Edit"
                        >
                          ✎
                        </div>

                        {/* Delete */}
                        <div
                          onClick={() => handleDelete(item.id)}
                          className="p-2.5 bg-red-100 hover:bg-red-200 rounded-lg text-red-500 hover:text-red-700 transition-all cursor-pointer"
                          title="Delete"
                        >
                          🗑️
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default MenuItemList;
