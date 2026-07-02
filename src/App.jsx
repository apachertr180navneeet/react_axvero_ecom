import { BrowserRouter, Route, Routes } from "react-router-dom";
import ScrollToTop from "@/components/layout/ScrollToTop";
import MainLayout from "@/layouts/MainLayout";
import Brands from "@/pages/Brands";
import FlashSale from "@/pages/FlashSale";
import Home from "@/pages/Home";
import LoginPage from "@/pages/LoginPage";
import Categories from "@/pages/Categories";
import Cart from "@/pages/Cart";
import Checkout from "@/pages/Checkout";
import Account from "@/pages/Account";
import Category from "@/pages/Category";
import Register from "@/pages/Register";
import AboutUs from "@/pages/AboutUs";
import Careers from "@/pages/Careers";
import StoreLocator from "@/pages/StoreLocator";
import Sustainability from "@/pages/Sustainability";

function Placeholder({ title }) {
  return (
    <div className="container py-5 text-center">
      <h1>{title}</h1>
      <p className="text-muted">Coming soon</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<Register />} />
          <Route path="auth" element={<Placeholder title="Auth (multi-step)" />} />
          <Route path="account" element={<Account />} />
          <Route path="flash-sale" element={<FlashSale />} />
          <Route path="brands" element={<Brands />} />
          <Route path="categories" element={<Categories />} />
          <Route path="category/:slug" element={<Category />} />
          <Route path="about-us" element={<AboutUs />} />
          <Route path="careers" element={<Careers />} />
          <Route path="store-locator" element={<StoreLocator />} />
          <Route path="sustainability" element={<Sustainability />} />
          <Route path="seller/login" element={<Placeholder title="Seller Login" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
