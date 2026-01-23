export default function CategoryTabs({ categories, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((c) => {
        const active = value === c;
        return (
          <button
            key={c}
            onClick={() => onChange(c)}
            className={[
              "rounded-full px-4 py-2 text-sm font-semibold transition border",
              active
                ? "bg-amber-500 text-black border-amber-500"
                : "bg-white/5 text-white/80 border-white/10 hover:bg-white/10",
            ].join(" ")}
          >
            {c}
          </button>
        );
      })}
    </div>
  );
}
