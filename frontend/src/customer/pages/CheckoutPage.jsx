import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";

export default function CheckoutPage() {
  // if not close / clear , add the CartContext  (clear required for cart empty after success)
  const { items, subtotal, clear, close } = useCart();

  const [form, setForm] = useState({
    customer_name: "",
    customer_phone: "",
    pickup_time: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const placeOrder = async () => {
    console.log("PLACE ORDER CLICKED");

  if (!items.length) return alert("Cart is empty");

  if (!form.customer_name.trim() || !form.customer_phone.trim()) {
    alert("Please enter Name and Phone");
    return;
  }

  try {
    setLoading(true);

    const payload = {
      customer_name: form.customer_name,
      customer_phone: form.customer_phone,
      pickup_time: form.pickup_time || null,
      notes: form.notes || null,
      items: items.map((i) => ({
        menu_item_id: i.id,
        qty: i.qty,
      })),
    };

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    // ✅ Read as text first (safe even if HTML)
    const text = await res.text();

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { raw: text };
    }

    if (!res.ok) {
      console.log("Order failed:", res.status, data);
      alert(`Order failed (${res.status})\n` + (data?.message || "See console for details"));
      return;
    }

    if (typeof clear === "function") clear();
    if (typeof close === "function") close();

    alert(`Order placed ✅ Order No: ${data?.data?.order_no || ""}`);
    setForm({ customer_name: "", customer_phone: "", pickup_time: "", notes: "" });

  } catch (e) {
    console.error("Network/CORS error:", e);
    alert("Network/CORS issue ❌ Check console.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">Checkout</h1>
      <p className="mt-2 text-white/70">Confirm details and place your order.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Customer Details */}
        <div className="rounded-3xl border border-white/10 bg-[#231b17] p-6">
          <h2 className="text-lg font-semibold">Customer Details</h2>

          <div className="mt-4 grid gap-3">
            <input
              name="customer_name"
              value={form.customer_name}
              onChange={onChange}
              className="w-full rounded-xl border border-white/15 bg-white/5 p-3 outline-none"
              placeholder="Name"
            />

            <input
              name="customer_phone"
              value={form.customer_phone}
              onChange={onChange}
              className="w-full rounded-xl border border-white/15 bg-white/5 p-3 outline-none"
              placeholder="Phone"
            />

            <input
              name="pickup_time"
              value={form.pickup_time}
              onChange={onChange}
              type="time"
              className="w-full rounded-xl border border-white/15 bg-white/5 p-3 outline-none"
              placeholder="Pickup time"
            />

            <textarea
              name="notes"
              value={form.notes}
              onChange={onChange}
              className="w-full min-h-[110px] rounded-xl border border-white/15 bg-white/5 p-3 outline-none"
              placeholder="Notes (optional)"
            />
          </div>
        </div>

        {/* Order Summary */}
        <div className="rounded-3xl border border-white/10 bg-[#231b17] p-6">
          <h2 className="text-lg font-semibold">Order Summary</h2>

          <div className="mt-4 space-y-2 text-white/80">
            {items.map((p) => (
              <div key={p.id} className="flex justify-between">
                <span>
                  {p.name} × {p.qty}
                </span>
                <span>Rs. {p.qty * p.price}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-between border-t border-white/10 pt-4 font-semibold">
            <span>Total</span>
            <span>Rs. {subtotal}</span>
          </div>

          <button
            disabled={loading || items.length === 0}
            onClick={placeOrder}
            className="mt-5 w-full rounded-xl bg-amber-500 py-3 font-semibold text-black hover:bg-amber-400 disabled:opacity-50"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
}
