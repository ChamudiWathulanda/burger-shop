import { useCart } from "../context/CartContext.jsx";

export default function MenuCard({ item }) {
  const { addItem } = useCart();

  return (
    <div className="group rounded-3xl border border-white/10 bg-[#231b17] p-5 hover:border-white/20 transition">
      {/* Image placeholder (later replace with real image) */}
      <div className="h-44 rounded-2xl bg-white/10 group-hover:bg-white/15 transition" />

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{item.name}</h3>
          <p className="mt-1 text-sm text-white/70 line-clamp-2">
            {item.description}
          </p>
        </div>

        {/* Heart placeholder */}
        <button
          className="h-10 w-10 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10"
          title="Favorite"
          type="button"
        >
          ♥
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="font-semibold text-amber-400">Rs. {item.price}</span>

        <button
          onClick={() =>
            addItem({
              id: item.id,
              name: item.name,
              price: item.price,
            })
          }
          className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-black hover:bg-amber-400"
        >
          Order Now
        </button>
      </div>
    </div>
  );
}
