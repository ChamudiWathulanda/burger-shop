import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function CartDrawer() {
  const { isOpen, close, items, inc, dec, remove, subtotal } = useCart();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <button
          onClick={close}
          className="fixed inset-0 z-40 bg-black/50"
          aria-label="Close cart"
        />
      )}

      {/* Drawer */}
      <aside
        className={[
          "fixed right-0 top-0 z-50 h-full w-full max-w-md transform border-l border-white/10 bg-[#201815] transition",
          isOpen ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-white/10 p-4">
            <h3 className="text-lg font-semibold">Your Cart</h3>
            <button
              onClick={close}
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-semibold hover:bg-white/10"
            >
              Close
            </button>
          </div>

          <div className="flex-1 overflow-auto p-4">
            {items.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-white/70">
                Cart is empty. Go add something tasty 😄
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((p) => (
                  <div
                    key={p.id}
                    className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
                  >
                    <div className="h-16 w-16 rounded-xl bg-white/10" />
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold">{p.name}</p>
                          <p className="text-sm text-white/70">Rs. {p.price}</p>
                        </div>
                        <button
                          onClick={() => remove(p.id)}
                          className="text-sm text-white/70 hover:text-white"
                        >
                          Remove
                        </button>
                      </div>

                      <div className="mt-2 flex items-center gap-2">
                        <button
                          onClick={() => dec(p.id)}
                          className="h-9 w-9 rounded-xl border border-white/15 bg-white/5 font-bold hover:bg-white/10"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-semibold">
                          {p.qty}
                        </span>
                        <button
                          onClick={() => inc(p.id)}
                          className="h-9 w-9 rounded-xl border border-white/15 bg-white/5 font-bold hover:bg-white/10"
                        >
                          +
                        </button>
                        <span className="ml-auto text-sm text-white/70">
                          Rs. {p.qty * p.price}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-white/10 p-4">
            <div className="flex items-center justify-between text-white/80">
              <span>Subtotal</span>
              <span className="font-semibold">Rs. {subtotal}</span>
            </div>

            <div className="mt-3 flex gap-2">
              <Link
                to="/menu"
                onClick={close}
                className="flex-1 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center font-semibold hover:bg-white/10"
              >
                Add More
              </Link>
              <Link
                to="/checkout"
                onClick={close}
                className="flex-1 rounded-xl bg-amber-500 px-4 py-3 text-center font-semibold text-black hover:bg-amber-400"
              >
                Checkout
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
