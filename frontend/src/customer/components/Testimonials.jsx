const T = [
  {
    name: "Nimal",
    text: "Amazing food and the place is super cozy. Highly recommended!",
  },
  {
    name: "Senuri",
    text: "Burgers were delicious and service was really fast. Loved it!",
  },
  {
    name: "Kavindu",
    text: "Great atmosphere and tasty menu. Will come again for sure.",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-white/70">Reviews</p>
      <h2 className="mt-2 text-2xl font-bold md:text-3xl">
        What Our Guests Say
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {T.map((x) => (
          <div
            key={x.name}
            className="rounded-3xl border border-white/10 bg-[#231b17] p-6 hover:border-white/20 transition"
          >
            <p className="text-white/80">“{x.text}”</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-white/10" />
              <div>
                <p className="font-semibold">{x.name}</p>
                <p className="text-sm text-white/60">Guest</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
