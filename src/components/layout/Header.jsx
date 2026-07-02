import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { XLg } from "react-bootstrap-icons";
import { useAuthStore } from "@/stores/authStore";
import { selectCartCount, useCartStore } from "@/stores/cartStore";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const location = useLocation();
  const cartCount = useCartStore(selectCartCount);
  const { isLoggedIn, userName, logout } = useAuthStore();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false); // eslint-disable-line react-hooks/set-state-in-effect -- closing overlay on route change
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  return (
    <>
      <header className="main-header py-2 py-lg-3 border-bottom">
        <div className="container d-flex align-items-center justify-content-between gap-3">
          <Link
            to="/"
            className="brand-logo-custom d-flex flex-column align-items-center shrink-0"
          >
            <div className="logo-ax">AX</div>
            <div className="logo-text">AXVERO</div>
          </Link>

          <div className="search-bar-custom grow mx-lg-5 d-none d-lg-block">
            <input type="text" placeholder="I am shopping for..." />
            <i className="bi bi-search search-icon-custom" />
          </div>

          <div className="profile-actions-custom d-none d-lg-flex align-items-center gap-2">
            <div className="profile-icon-wrapper">
              <i className="bi bi-person" />
            </div>
            <div className="profile-text">
              {isLoggedIn ? (
                <>
                  <Link to="/account" className="fw-bold text-purple">
                    {userName}
                  </Link>{" "}
                  |{" "}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn btn-link p-0 border-0 align-baseline"
                    style={{ fontSize: "inherit" }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login">Login</Link> | <Link to="/register">Registration</Link>
                </>
              )}
            </div>
          </div>

          <div className="mobile-header-controls d-flex d-lg-none align-items-center gap-1">
            <button
              className="mobile-icon-btn"
              type="button"
              aria-label="Search"
              onClick={() => setMobileSearchOpen((v) => !v)}
            >
              <i className="bi bi-search" />
            </button>
            <a href="#" className="mobile-icon-btn" aria-label="Wishlist">
              <i className="bi bi-heart" />
            </a>
            <Link to="/cart" className="mobile-icon-btn position-relative" aria-label="Cart">
              <i className="bi bi-bag" />
              <span className="mobile-cart-badge">{cartCount}</span>
            </Link>
            <Link
              to={isLoggedIn ? "/account" : "/login"}
              className="mobile-icon-btn d-none d-sm-flex"
              aria-label="Account"
            >
              <i className="bi bi-person" />
            </Link>
            <button
              className="mobile-hamburger-btn"
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </div>

        {mobileSearchOpen && (
          <div className="mobile-search-bar d-lg-none">
            <div className="container py-2">
              <div className="position-relative">
                <input
                  type="text"
                  className="form-control mobile-search-input"
                  placeholder="Search for products, brands..."
                />
                <i className="bi bi-search mobile-search-icon" />
                <button
                  className="mobile-search-close"
                  aria-label="Close search"
                  type="button"
                  onClick={() => setMobileSearchOpen(false)}
                >
                  <XLg />
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
