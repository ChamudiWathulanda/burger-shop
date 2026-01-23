import { useEffect, useMemo, useState } from "react";
import CategoryTabs from "../components/CategoryTabs.jsx";
import MenuCard from "../components/MenuCard.jsx";
import { apiGet } from "../config/api.js";

export default function MenuPage() {
  const [category, setCategory] = useState("All Dishes");
  const [q, setQ] = useState("");

  const [categories, setCategories] = useState([]); // [{id,name}]
  const [items, setItems] = useState([]); // merged items
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setErr("");

        // 1) load categories
        const cats = await apiGet("/api/menu/categories"); // ✅ your route
        setCategories(cats || []);

        // 2) load items for each category
        const results = await Promise.all(
          (cats || []).map((c) => apiGet(`/api/menu/categories/${c.id}/items`))
        );

        // 3) merge + normalize
        const merged = results.flat().map((i) => ({
          id: i.id,
          name: i.name,
          description: i.description || "",
          price: Number(i.price),
          category: i.category?.name || i.category || "", // depends on your backend response
          // image: i.image || null, (later)
        }));

        setItems(merged);

      } catch (e) {
        setErr(e.message || "Failed to load menu");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const tabNames = useMemo(() => {
    return ["All Dishes", ...categories.map((c) => c.name)];
  }, [categories]);

  const filtered = useMemo(() => {
    const byCategory =
      category === "All Dishes"
        ? items
        : items.filter((i) => i.category === category);

    const query = q.trim().toLowerCase();
    if (!query) return byCategory;

    return byCategory.filter(
      (i) =>
        i.name.toLowerCase().includes(query) ||
        (i.description || "").toLowerCase().includes(query)
    );
  }, [category, q, items]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-white/70">The Wooden Plate</p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">Our Menu</h1>
          <p className="mt-2 max-w-2xl text-white/70">
            Explore our carefully crafted dishes — fresh, flavorful, and made to delight.
          </p>
        </div>

        <div className="w-full md:w-[360px]">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search items..."
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none placeholder:text-white/40 focus:border-white/20"
          />
        </div>
      </div>

      <div className="mt-6">
        <CategoryTabs categories={tabNames} value={category} onChange={setCategory} />
      </div>

      {loading && (
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white/70">
          Loading menu...
        </div>
      )}

      {err && (
        <div className="mt-8 rounded-3xl border border-red-500/30 bg-red-500/10 p-8 text-center text-white/80">
          {err}
          <div className="mt-2 text-white/60 text-sm">
            Check Laravel server + CORS + route URLs.
          </div>
        </div>
      )}

      {!loading && !err && (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white/70">
              No items found. Try another keyword or category.
            </div>
          )}
        </>
      )}
    </div>
  );
}
