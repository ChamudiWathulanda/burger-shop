import MenuCard from "./MenuCard.jsx";
import { MENU_ITEMS } from "../data/menuData.js";

export default function PopularItems() {
  const top = MENU_ITEMS.slice(0, 6);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-white/70">Top Picks</p>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Popular Items</h2>
          <p className="mt-2 text-white/70">
            Crowd favorites you’ll love — order in seconds.
          </p>
        </div>
        <a
          href="/menu"
          className="hidden rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 md:inline-flex"
        >
          View Full Menu
        </a>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {top.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
