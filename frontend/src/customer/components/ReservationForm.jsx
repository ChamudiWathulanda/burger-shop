import { useState } from "react";

export default function ReservationForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    note: "",
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    // Dummy submit (later connect Laravel)
    alert("Reservation request sent ✅");
    setForm({ name: "", phone: "", email: "", date: "", time: "", guests: "2", note: "" });
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-2">
      <input name="name" value={form.name} onChange={onChange} required
        className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 outline-none"
        placeholder="Name" />
      <input name="phone" value={form.phone} onChange={onChange} required
        className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 outline-none"
        placeholder="Phone" />

      <input name="email" value={form.email} onChange={onChange} type="email"
        className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 outline-none"
        placeholder="Email (optional)" />

      <select name="guests" value={form.guests} onChange={onChange}
        className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 outline-none">
        {Array.from({ length: 10 }).map((_, i) => (
          <option key={i + 1} value={String(i + 1)} className="text-black">
            Guests: {i + 1}
          </option>
        ))}
      </select>

      <input name="date" value={form.date} onChange={onChange} type="date" required
        className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 outline-none" />
      <input name="time" value={form.time} onChange={onChange} type="time" required
        className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 outline-none" />

      <textarea name="note" value={form.note} onChange={onChange}
        className="md:col-span-2 w-full min-h-[110px] rounded-2xl border border-white/10 bg-white/5 p-3 outline-none"
        placeholder="Special notes (optional)" />

      <button
        className="md:col-span-2 rounded-2xl bg-amber-500 py-3 font-semibold text-black hover:bg-amber-400"
        type="submit"
      >
        Book Table
      </button>
    </form>
  );
}
