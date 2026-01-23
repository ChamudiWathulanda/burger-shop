import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

/* ===================== ADMIN ===================== */
import AdminLogin from "./admin/pages/AdminLogin.jsx";
import AdminDashboard from "./admin/pages/AdminDashboard.jsx";

// Menu Category Pages
import MenuCategoryList from "./admin/pages/menuCategories/MenuCategoryList.jsx";
import MenuCategoryCreate from "./admin/pages/menuCategories/MenuCategoryCreate.jsx";
import MenuCategoryEdit from "./admin/pages/menuCategories/MenuCategoryEdit.jsx";
import MenuCategoryView from "./admin/pages/menuCategories/MenuCategoryView.jsx";

// Menu Item Pages
import MenuItemList from "./admin/pages/menuItems/MenuItemList.jsx";
import MenuItemCreate from "./admin/pages/menuItems/MenuItemCreate.jsx";
import MenuItemEdit from "./admin/pages/menuItems/MenuItemEdit.jsx";
import MenuItemView from "./admin/pages/menuItems/MenuItemView.jsx";

// Order Pages
import OrderList from "./admin/pages/orders/OrderList.jsx";
import OrderEdit from "./admin/pages/orders/OrderEdit.jsx";
import OrderView from "./admin/pages/orders/OrderView.jsx";

// Product Pages
import ProductList from "./admin/pages/products/ProductList.jsx";
import ProductCreate from "./admin/pages/products/ProductCreate.jsx";
import ProductEdit from "./admin/pages/products/ProductEdit.jsx";
import ProductView from "./admin/pages/products/ProductView.jsx";

// Promotion Pages
import PromotionList from "./admin/pages/promotions/PromotionList.jsx";
import PromotionCreate from "./admin/pages/promotions/PromotionCreate.jsx";
import PromotionEdit from "./admin/pages/promotions/PromotionEdit.jsx";
import PromotionView from "./admin/pages/promotions/PromotionView.jsx";

// Customer Pages (admin side)
import CustomerList from "./admin/pages/customers/CustomerList.jsx";
import CreateCustomer from "./admin/pages/customers/CreateCustomer.jsx";
import EditCustomer from "./admin/pages/customers/EditCustomer.jsx";
import ViewCustomer from "./admin/pages/customers/ViewCustomer.jsx";

// Settings Pages
import SettingsList from "./admin/pages/settings/SettingsList.jsx";
import CreateSetting from "./admin/pages/settings/CreateSetting.jsx";
import EditSetting from "./admin/pages/settings/EditSetting.jsx";
import ViewSetting from "./admin/pages/settings/ViewSetting.jsx";

/* ===================== CUSTOMER WEBSITE ===================== */
import CustomerLayout from "./customer/layout/CustomerLayout.jsx";
import HomePage from "./customer/pages/HomePage.jsx";
import MenuPage from "./customer/pages/MenuPage.jsx";
import CheckoutPage from "./customer/pages/CheckoutPage.jsx";

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 4000,
          style: { background: "#fff", color: "#222" },

          success: {
            style: {
              background: '#10b981',
              color: '#fff',
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#10b981',
            },
          },
          error: {
            style: {
              background: '#ef4444',
              color: '#fff',
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#ef4444',
            },
          },
        }}
      />

      <Routes>
        {/* ================= CUSTOMER SIDE ================= */}
        <Route element={<CustomerLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Route>

        {/* ================= ADMIN SIDE ================= */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />

        {/* Menu Categories */}
        <Route path="/admin/menu-categories" element={<MenuCategoryList />} />
        <Route path="/admin/menu-categories/create" element={<MenuCategoryCreate />} />
        <Route path="/admin/menu-categories/:id/edit" element={<MenuCategoryEdit />} />
        <Route path="/admin/menu-categories/:id" element={<MenuCategoryView />} />

        {/* Menu Items */}
        <Route path="/admin/menu-items" element={<MenuItemList />} />
        <Route path="/admin/menu-items/create" element={<MenuItemCreate />} />
        <Route path="/admin/menu-items/:id/edit" element={<MenuItemEdit />} />
        <Route path="/admin/menu-items/:id" element={<MenuItemView />} />

        {/* Orders */}
        <Route path="/admin/orders" element={<OrderList />} />
        <Route path="/admin/orders/:id/edit" element={<OrderEdit />} />
        <Route path="/admin/orders/:id" element={<OrderView />} />

        {/* Products */}
        <Route path="/admin/products" element={<ProductList />} />
        <Route path="/admin/products/create" element={<ProductCreate />} />
        <Route path="/admin/products/:id/edit" element={<ProductEdit />} />
        <Route path="/admin/products/:id" element={<ProductView />} />

        {/* Promotions */}
        <Route path="/admin/promotions" element={<PromotionList />} />
        <Route path="/admin/promotions/create" element={<PromotionCreate />} />
        <Route path="/admin/promotions/:id/edit" element={<PromotionEdit />} />
        <Route path="/admin/promotions/:id" element={<PromotionView />} />

        {/* Customers */}
        <Route path="/admin/customers" element={<CustomerList />} />
        <Route path="/admin/customers/create" element={<CreateCustomer />} />
        <Route path="/admin/customers/:id/edit" element={<EditCustomer />} />
        <Route path="/admin/customers/:id" element={<ViewCustomer />} />

        {/* Settings */}
        <Route path="/admin/settings" element={<SettingsList />} />
        <Route path="/admin/settings/create" element={<CreateSetting />} />
        <Route path="/admin/settings/edit/:id" element={<EditSetting />} />
        <Route path="/admin/settings/view/:id" element={<ViewSetting />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
