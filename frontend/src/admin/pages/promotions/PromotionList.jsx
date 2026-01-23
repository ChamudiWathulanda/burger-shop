import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import toast from 'react-hot-toast';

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

const PromotionList = () => {
  const navigate = useNavigate();
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);

  // modal states
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedPromotion, setSelectedPromotion] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch('http://localhost:8000/api/admin/promotions', { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Failed to load promotions');
        const data = await res.json();
        const normalize = (d) => {
          if (!d) return [];
          if (Array.isArray(d)) return d;
          if (Array.isArray(d.data)) return d.data;
          if (Array.isArray(d.items)) return d.items;
          if (Array.isArray(d.results)) return d.results;
          return [];
        };
        setPromotions(normalize(data));
      } catch (err) {
        console.error(err);
        toast.error('Failed to load promotions', { icon: '✕' });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // open modal
  const askDelete = (promotion) => {
    setSelectedPromotion(promotion);
    setConfirmOpen(true);
  };

  // confirm delete
  const confirmDelete = async () => {
    if (!selectedPromotion) return;

    setDeleting(true);
    try {
      const token = localStorage.getItem('admin_token');

      const res = await fetch(
        `http://localhost:8000/api/admin/promotions/${selectedPromotion.id}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) throw new Error('Failed to delete promotion');

      toast.success('Promotion deleted successfully!', { icon: '✓' });
      setPromotions((prev) => prev.filter((p) => p.id !== selectedPromotion.id));
      setConfirmOpen(false);
      setSelectedPromotion(null);
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete promotion', { icon: '✕' });
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return (
    <AdminLayout>
      <div className="flex items-center justify-center h-64 text-orange-600 font-medium">Loading promotions...</div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      {/* ✅ Delete confirm modal */}
      <ConfirmModal
        open={confirmOpen}
        title="Delete Promotion?"
        message={
          selectedPromotion
            ? `Are you sure you want to delete "${selectedPromotion.title}"?`
            : "Are you sure you want to delete this promotion?"
        }
        dangerNote="This action cannot be undone."
        confirmText="Yes, Delete"
        cancelText="Cancel"
        onCancel={() => {
          if (deleting) return;
          setConfirmOpen(false);
          setSelectedPromotion(null);
        }}
        onConfirm={confirmDelete}
        loading={deleting}
      />

      <div className="max-w-7xl mx-auto p-2 sm:p-4">
        <div className="mb-6 rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-50 to-orange-100 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-orange-700">Promotions</h1>
            <p className="text-sm text-orange-600 mt-2">Manage your promotions</p>
          </div>

          <button
            onClick={() => navigate('/admin/promotions/create')}
            className="px-6 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition cursor-pointer font-semibold shadow-sm"
          >
            + Create Promotion
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-orange-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-orange-500">
                <tr>
                  {["ID", "Title", "Type", "Value", "Actions"].map((h, i) => (
                    <th
                      key={h}
                      className={`px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider
                        ${i !== 4 ? "border-r border-orange-400/60" : ""}
                        ${i === 4 ? "text-center" : ""}
                      `}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-orange-100">
                {promotions.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-14 text-center">
                      <p className="text-orange-500 font-semibold">
                        No promotions found. Create your first promotion!
                      </p>
                    </td>
                  </tr>
                ) : (
                  promotions.map((promotion, idx) => (
                    <tr
                      key={promotion.id}
                      className={`transition
                        ${idx % 2 === 0 ? "bg-white" : "bg-orange-50/40"}
                        hover:bg-orange-50
                      `}
                    >
                      <td className="px-6 py-4 text-sm font-bold text-orange-700 border-r border-orange-100">
                        #{promotion.id}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-orange-900 border-r border-orange-100">
                        {promotion.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-orange-700 border-r border-orange-100">
                        {promotion.type}
                      </td>
                      <td className="px-6 py-4 text-sm text-orange-700 border-r border-orange-100">
                        {promotion.value}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => navigate(`/admin/promotions/${promotion.id}`)}
                            className="p-2.5 rounded-xl bg-orange-100 text-orange-700 hover:bg-orange-200 transition cursor-pointer"
                            title="View"
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>

                          <button
                            onClick={() => navigate(`/admin/promotions/${promotion.id}/edit`)}
                            className="p-2.5 rounded-xl bg-yellow-100 text-yellow-700 hover:bg-yellow-200 transition cursor-pointer"
                            title="Edit"
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>

                          <button
                            onClick={() => askDelete(promotion)}
                            className="p-2.5 rounded-xl bg-red-100 text-red-600 hover:bg-red-200 hover:text-red-700 transition cursor-pointer"
                            title="Delete"
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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

          {promotions.length > 0 && (
            <div className="px-6 py-4 border-t border-orange-100 bg-orange-50 text-xs text-orange-700">
              Showing <span className="font-semibold">{promotions.length}</span> promotions
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default PromotionList;
