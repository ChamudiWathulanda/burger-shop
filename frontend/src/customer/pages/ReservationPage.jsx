import { useState } from "react";

export default function ReservationPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    note: "",
  });

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();

    // ✅ DEBUG: confirm submit runs
    console.log("RESERVATION SUBMIT CLICKED");

    try {
      const res = await fetch("http://127.0.0.1:8000/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email || null,
          date: form.date,
          time: form.time,
          guests: Number(form.guests),
          note: form.note || null,
        }),
      });

      // ✅ DEBUG: backend status
      console.log("STATUS:", res.status);

      const data = await res.json().catch(() => null);
      console.log("RESPONSE:", data);

      if (!res.ok) {
        alert("Backend error ❌ Check console");
        return;
      }

      alert("Reservation request sent ✅");

      // reset form
      setForm({
        name: "",
        phone: "",
        email: "",
        date: "",
        time: "",
        guests: "2",
        note: "",
      });
    } catch (err) {
      console.error(err);
      alert("Network / CORS error ❌");
    }
  };

  return (
    <form onSubmit={onSubmit} className="max-w-xl mx-auto space-y-3">
      <input
        name="name"
        value={form.name}
        onChange={onChange}
        placeholder="Name"
      />

      <input
        name="phone"
        value={form.phone}
        onChange={onChange}
        placeholder="Phone"
      />

      <input
        name="email"
        value={form.email}
        onChange={onChange}
        placeholder="Email"
      />

      <input
        type="date"
        name="date"
        value={form.date}
        onChange={onChange}
      />

      <input
        type="time"
        name="time"
        value={form.time}
        onChange={onChange}
      />

      <input
        type="number"
        name="guests"
        value={form.guests}
        onChange={onChange}
      />

      <textarea
        name="note"
        value={form.note}
        onChange={onChange}
        placeholder="Note"
      />

      <button type="submit">Book Table</button>
    </form>
  );
}
