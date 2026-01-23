export default function ContactSection() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left info */}
      <div className="rounded-3xl border border-white/10 bg-[#231b17] p-6">
        <h3 className="text-lg font-semibold">Contact Info</h3>
        <p className="mt-3 text-white/70">No. 12, Main Street, Colombo</p>
        <p className="text-white/70">+94 77 123 4567</p>
        <p className="text-white/70">hello@woodenplate.lk</p>

        <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-white/70">
          Opening Hours: Mon-Fri 9am–10pm, Sat-Sun 10am–11pm
        </div>
      </div>

      {/* Right form */}
      <form className="rounded-3xl border border-white/10 bg-[#231b17] p-6">
        <h3 className="text-lg font-semibold">Send a Message</h3>

        <div className="mt-4 grid gap-3">
          <input className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 outline-none" placeholder="Name" />
          <input className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 outline-none" placeholder="Email" />
          <textarea className="w-full min-h-[140px] rounded-2xl border border-white/10 bg-white/5 p-3 outline-none" placeholder="Message" />
          <button className="rounded-2xl bg-amber-500 py-3 font-semibold text-black hover:bg-amber-400" type="button">
            Send
          </button>
        </div>
      </form>
    </div>
  );
}
