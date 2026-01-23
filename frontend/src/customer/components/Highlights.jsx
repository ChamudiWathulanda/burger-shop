const H = [
  { title: "Fresh Ingredients", desc: "Daily fresh, quality items for every dish." },
  { title: "Fast Service", desc: "Quick preparation with consistent taste." },
  { title: "Cozy Vibes", desc: "Warm atmosphere for friends & family." },
];

export default function Highlights() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-4 md:grid-cols-3">
        {H.map((x) => (
          <div
            key={x.title}
            className="rounded-3xl border border-white/10 bg-[#231b17] p-6 hover:border-white/20 transition"
          >
            <h3 className="text-lg font-semibold">{x.title}</h3>
            <p className="mt-2 text-white/70">{x.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
