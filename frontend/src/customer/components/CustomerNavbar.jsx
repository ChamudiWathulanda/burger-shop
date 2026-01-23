import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import React from "react";
import logo from "../../assets/logo.png"; // ✅ adjust path if needed


function NavA({ to, children }) {
  return (
    <a
      href={to}
      className="text-sm font-medium text-white/80 hover:text-white transition"
    >
      {children}
    </a>
  );
}

export default function CustomerNavbar() {
  const { count, open } = useCart();
  const [mobile, setMobile] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const goSection = (hash) => {
    // works from any route: navigate to home + hash
    if (location.pathname !== "/") navigate("/" + hash);
    else window.location.hash = hash;
    setMobile(false);
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#1a1411]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-3">
        <img
          src={logo}
          alt="The Wooden Plate logo"
          className="h-10 w-10 rounded-xl object-contain"
        />
        <span className="font-semibold tracking-wide">The Wooden Plate</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <button onClick={() => goSection("#home")} className="text-sm font-medium text-white/80 hover:text-white">
            Home
          </button>
          <Link to="/menu" className="text-sm font-medium text-white/80 hover:text-white">
            Menu
          </Link>
          <button onClick={() => goSection("#about")} className="text-sm font-medium text-white/80 hover:text-white">
            About
          </button>
          <button onClick={() => goSection("#gallery")} className="text-sm font-medium text-white/80 hover:text-white">
            Gallery
          </button>
          <button onClick={() => goSection("#reservation")} className="text-sm font-medium text-white/80 hover:text-white">
            Reservation
          </button>
          <button onClick={() => goSection("#contact")} className="text-sm font-medium text-white/80 hover:text-white">
            Contact
          </button>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={open}
            className="relative rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10"
          >
            Cart
            {count > 0 && (
              <span className="absolute -right-2 -top-2 rounded-full bg-amber-500 px-2 py-0.5 text-xs font-bold text-black">
                {count}
              </span>
            )}
          </button>
          <button className="rounded-xl border border-white/15 bg-transparent px-4 py-2 text-sm font-semibold hover:bg-white/5">
            Login
          </button>
          <button className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-black hover:bg-amber-400">
            Register
          </button>
        </div>

        {/* Mobile button */}
        <button
          onClick={() => setMobile((s) => !s)}
          className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm font-semibold md:hidden"
        >
          Menu
        </button>
      </div>

      {/* Mobile menu */}
      {mobile && (
        <div className="border-t border-white/10 bg-[#1a1411] md:hidden">
          <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-3">
            <button onClick={() => goSection("#home")} className="text-left text-white/80 hover:text-white">Home</button>
            <Link onClick={() => setMobile(false)} to="/menu" className="text-white/80 hover:text-white">Menu</Link>
            <button onClick={() => goSection("#about")} className="text-left text-white/80 hover:text-white">About</button>
            <button onClick={() => goSection("#gallery")} className="text-left text-white/80 hover:text-white">Gallery</button>
            <button onClick={() => goSection("#reservation")} className="text-left text-white/80 hover:text-white">Reservation</button>
            <button onClick={() => goSection("#contact")} className="text-left text-white/80 hover:text-white">Contact</button>

            <div className="mt-2 flex gap-2">
              <button onClick={open} className="flex-1 rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-semibold">
                Cart {count > 0 ? `(${count})` : ""}
              </button>
              <button className="flex-1 rounded-xl border border-white/15 bg-transparent px-4 py-2 font-semibold">
                Login
              </button>
              <button className="flex-1 rounded-xl bg-amber-500 px-4 py-2 font-semibold text-black">
                Register
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
