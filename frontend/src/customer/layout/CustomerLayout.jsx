import { Outlet } from "react-router-dom";
import CustomerNavbar from "../components/CustomerNavbar.jsx";
import CartDrawer from "../components/CartDrawer.jsx";

export default function CustomerLayout() {
  return (
    <div className="min-h-screen bg-[#1a1411] text-[#f5efe9]">
      <CustomerNavbar />
      <CartDrawer />
      <main className="pt-20">
        <Outlet />
      </main>
    </div>
  );
}
