import logo from "../../assets/logo.png"; // adjust path

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#16110f]">
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
            <img src={logo} alt="logo" className="h-12 w-12 rounded-2xl object-contain" />
          <h3 className="mt-3 text-lg font-semibold">The Wooden Plate</h3>
          <p className="mt-3 text-white/70 max-w-md">
            Cozy café vibes, fresh ingredients, and unforgettable taste.
          </p>
        </div>

        <div>
          <h4 className="font-semibold">Contact</h4>
          <p className="mt-3 text-white/70">No. 12, Main Street</p>
          <p className="text-white/70">Colombo, Sri Lanka</p>
          <p className="mt-2 text-white/70">+94 77 123 4567</p>
          <p className="text-white/70">hello@woodenplate.lk</p>
        </div>

        <div>
          <h4 className="font-semibold">Opening Hours</h4>
          <p className="mt-3 text-white/70">Mon - Fri: 9am - 10pm</p>
          <p className="text-white/70">Sat - Sun: 10am - 11pm</p>

          <div className="mt-4 flex gap-2">
            <div className="h-10 w-10 rounded-2xl bg-white/10" />
            <div className="h-10 w-10 rounded-2xl bg-white/10" />
            <div className="h-10 w-10 rounded-2xl bg-white/10" />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-sm text-white/50">
        © {new Date().getFullYear()} The Wooden Plate. All rights reserved.
      </div>
    </footer>
  );
}
