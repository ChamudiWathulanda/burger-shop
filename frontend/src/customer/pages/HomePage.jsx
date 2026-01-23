import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToHash } from "../utils/scrollToHash.js";

import Highlights from "../components/Highlights.jsx";
import PopularItems from "../components/PopularItems.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Gallery from "../components/Gallery.jsx";
import Footer from "../components/Footer.jsx";
import ReservationForm from "../components/ReservationForm.jsx";
import ContactSection from "../components/ContactSection.jsx";



export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    scrollToHash(location.hash);
  }, [location.hash]);

  return (
    <div>
      {/* Hero */}
      <section id="home" className="px-4">
        <div className="mx-auto max-w-6xl py-10">
          <div className="rounded-3xl border border-white/10 bg-[#231b17] p-8 md:p-12">
            <p className="text-white/70">Welcome to The Wooden Plate</p>
            <h1 className="mt-3 text-3xl font-bold md:text-5xl">
              Exquisite Taste. Warm Atmosphere.
            </h1>
            <p className="mt-4 max-w-2xl text-white/70">
              Crafted dishes, cozy vibes, and unforgettable flavors—served fresh.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/menu"
                className="rounded-xl bg-amber-500 px-5 py-3 font-semibold text-black hover:bg-amber-400"
              >
                View Menu
              </a>
              <a
                href="/#reservation"
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-semibold hover:bg-white/10"
              >
                Book a Table
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <Highlights />

      {/* Popular Items */}
      <PopularItems />

      {/* About placeholder (hash scroll target) */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-white/70">Our Story</p>
        <h2 className="mt-2 text-2xl font-bold md:text-3xl">About Us</h2>
        <p className="mt-3 text-white/70 max-w-3xl">
          We serve handcrafted food with a warm café vibe — quality ingredients,
          consistent taste, and friendly service.
        </p>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Gallery (with modal) */}
      <Gallery />

      {/* Reservation placeholder (hash scroll target) */}
      <section id="reservation" className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-white/70">Book a Table</p>
        <h2 className="mt-2 text-2xl font-bold md:text-3xl">Reservation</h2>

        <div className="mt-6 rounded-3xl border border-white/10 bg-[#231b17] p-6">
          <ReservationForm />
        </div>
      </section>


      {/* Contact placeholder (hash scroll target) */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-white/70">Get in Touch</p>
        <h2 className="mt-2 text-2xl font-bold md:text-3xl">Contact</h2>

        <div className="mt-6">
          <ContactSection />
        </div>
      </section>


      {/* Footer */}
      <Footer />
    </div>
  );
}
