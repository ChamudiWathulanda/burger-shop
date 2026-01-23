import { useEffect, useMemo, useState } from "react";

export default function Gallery() {
  // ✅ Automatically import all images in src/assets/gallery
  const images = useMemo(() => {
    const modules = import.meta.glob("../../assets/gallery/*.{png,jpg,jpeg,webp}", {
      eager: true,
    });

    // Convert to array of URLs
    const urls = Object.values(modules).map((m) => m.default);

    // Sort by filename (so g1, g2, g3 order)
    const entries = Object.entries(modules)
      .map(([path, mod]) => ({ path, url: mod.default }))
      .sort((a, b) => a.path.localeCompare(b.path))
      .map((x) => x.url);

    return entries.length ? entries : urls;
  }, []);

  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const onOpen = (i) => {
    setIndex(i);
    setOpen(true);
  };

  const onClose = () => setOpen(false);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  // ✅ ESC / arrow keys support
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, images.length]);

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-white/70">Moments</p>
      <h2 className="mt-2 text-2xl font-bold md:text-3xl">Gallery</h2>

      {/* If no images */}
      {images.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white/70">
          No gallery images found. Add images to <b>src/assets/gallery</b>.
        </div>
      ) : (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => onOpen(i)}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5"
              aria-label={`Open image ${i + 1}`}
              type="button"
            >
              <img
                src={src}
                alt={`Gallery ${i + 1}`}
                className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
            </button>
          ))}
        </div>
      )}

      {/* ✅ Modal */}
      {open && images.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <button
            className="absolute inset-0 bg-black/70"
            onClick={onClose}
            aria-label="Close modal"
            type="button"
          />

          <div className="relative z-10 w-full max-w-4xl rounded-3xl border border-white/10 bg-[#201815] p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-white/80">
                Preview <span className="text-white/50">({index + 1}/{images.length})</span>
              </p>

              <button
                onClick={onClose}
                className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-semibold hover:bg-white/10"
                type="button"
              >
                Close
              </button>
            </div>

            <div className="mt-4 relative">
              <img
                src={images[index]}
                alt={`Preview ${index + 1}`}
                className="h-[420px] w-full rounded-2xl object-contain bg-black/20"
              />

              {/* Prev/Next */}
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-2xl border border-white/15 bg-white/5 px-4 py-2 font-semibold hover:bg-white/10"
                type="button"
              >
                ←
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-2xl border border-white/15 bg-white/5 px-4 py-2 font-semibold hover:bg-white/10"
                type="button"
              >
                →
              </button>
            </div>

            <p className="mt-3 text-sm text-white/60">
              Tip: Use <b>←</b> <b>→</b> keys, or <b>ESC</b> to close.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
