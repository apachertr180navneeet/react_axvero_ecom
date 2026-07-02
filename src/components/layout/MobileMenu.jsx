import { Link, useLocation } from "react-router-dom";
import {
  ChevronRight,
  Globe2,
  Grid,
  HouseDoor,
  Lightning,
  PersonFill,
  Shop,
  ShopWindow,
  XLg,
} from "react-bootstrap-icons";
import { useAuthStore } from "@/stores/authStore";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";

const navItems = [
  { to: "/", label: "Home", icon: HouseDoor },
  { to: "/flash-sale", label: "Flash Sale", icon: Lightning, hot: true },
  { to: "/brands", label: "All Brands", icon: Shop },
  { to: "/categories", label: "All Categories", icon: Grid },
];

const categoryChips = [
  "Women",
  "Mens",
  "Kids",
  "Footwear",
  "HomeDecor",
  "Bags",
  "Accessories",
];

export default function MobileMenu({ open, onClose }) {
  const location = useLocation();
  const { isLoggedIn, userName, logout } = useAuthStore();
  useBodyScrollLock(open);

  const handleLogout = () => {
    logout();
    onClose();
    window.location.href = "/";
  };

  if (!open) return null;

  return (
    <>
      <div
        className="offcanvas-backdrop fade show"
        onClick={onClose}
        role="presentation"
      />
      <div
        className="offcanvas offcanvas-start mobile-offcanvas show"
        tabIndex={-1}
        style={{ visibility: "visible" }}
      >
        <div className="offcanvas-header mobile-offcanvas-header">
          <Link
            to="/"
            className="brand-logo-custom d-flex flex-column align-items-center"
            onClick={onClose}
          >
            <div className="logo-ax" style={{ fontSize: "1.4rem" }}>
              AX
            </div>
            <div className="logo-text">AXVERO</div>
          </Link>
          <button
            type="button"
            className="mobile-offcanvas-close"
            aria-label="Close"
            onClick={onClose}
          >
            <XLg />
          </button>
        </div>

        <div className="offcanvas-body mobile-offcanvas-body">
          <div className="mobile-user-card">
            <div className="mobile-user-avatar">
              <PersonFill />
            </div>
            <div className="mobile-user-info">
              <p className="mobile-user-greeting">
                {isLoggedIn ? `Welcome, ${userName.split(" ")[0]}!` : "Welcome!"}
              </p>
              <div className="mobile-user-actions">
                {isLoggedIn ? (
                  <>
                    <Link to="/account" className="mobile-user-btn" onClick={onClose}>
                      My Account
                    </Link>
                    <span className="mobile-user-divider">&bull;</span>
                    <button
                      type="button"
                      className="mobile-user-btn border-0 bg-transparent p-0"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="mobile-user-btn" onClick={onClose}>
                      Login
                    </Link>
                    <span className="mobile-user-divider">&bull;</span>
                    <Link to="/register" className="mobile-user-btn" onClick={onClose}>
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>

          <nav className="mobile-nav-section">
            <ul className="mobile-nav-list">
              {navItems.map(({ to, label, icon: Icon, hot }) => (
                <li
                  key={to}
                  className={`mobile-nav-item ${location.pathname === to ? "active" : ""}`}
                >
                  <Link to={to} onClick={onClose}>
                    <Icon />
                    <span>{label}</span>
                    {hot && <span className="mobile-nav-hot-badge">HOT</span>}
                    <ChevronRight className="mobile-nav-arrow" />
                  </Link>
                </li>
              ))}
              <li className="mobile-nav-item">
                <a href="#">
                  <i className="bi bi-people" />
                  <span>Team Login</span>
                  <ChevronRight className="mobile-nav-arrow" />
                </a>
              </li>
            </ul>
          </nav>

          <div className="mobile-nav-divider" />

          <div className="mobile-nav-section">
            <h6 className="mobile-section-label">Shop by Category</h6>
            <div className="mobile-category-chips">
              {categoryChips.map((cat) => (
                <Link
                  key={cat}
                  to={`/category/${cat}`}
                  className="mobile-chip"
                  onClick={onClose}
                >
                  {cat === "HomeDecor" ? "Home Decor" : cat === "Mens" ? "Men" : cat}
                </Link>
              ))}
            </div>
          </div>

          <div className="mobile-nav-divider" />

          <nav className="mobile-nav-section">
            <h6 className="mobile-section-label">Help & Support</h6>
            <ul className="mobile-nav-list mobile-nav-list-compact">
              <li className="mobile-nav-item">
                <a href="#">
                  <i className="bi bi-headset" />
                  <span>Helpline: +911169261706</span>
                </a>
              </li>
              <li className="mobile-nav-item">
                <Link to="/seller/login" onClick={onClose}>
                  <ShopWindow />
                  <span>Become a Seller</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mobile-offcanvas-footer">
          <div className="mobile-lang-currency">
            <button type="button" className="mobile-footer-chip">
              <Globe2 /> English
            </button>
            <button type="button" className="mobile-footer-chip">
              <i className="bi bi-currency-rupee" /> INR
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
