import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Cart3, ChevronDown } from "react-bootstrap-icons";
import { selectCartCount, useCartStore } from "@/stores/cartStore";

const categories = [
  "Westernwear",
  "Indianwear",
  "Mens",
  "Kids",
  "Women",
  "Footwear",
  "Bags",
];

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/flash-sale", label: "Flash Sale" },
  { to: "/brands", label: "All Brands" },
  { to: "/categories", label: "All categories" },
];

export default function NavBar() {
  const location = useLocation();
  const cartCount = useCartStore(selectCartCount);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="d-none d-lg-block">
      <div className="nav-bar-custom py-3 border-bottom">
        <div className="container d-flex align-items-center justify-content-between">
        <div className="dropdown" ref={dropdownRef}>
          <div
            className="nav-categories d-flex align-items-center gap-2"
            style={{ cursor: "pointer" }}
            onClick={() => setDropdownOpen((v) => !v)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setDropdownOpen((v) => !v)}
          >
            <span className="text-purple">Categories</span>
            <span className="text-muted fs-6">(See All)</span>
            <ChevronDown className="text-purple ms-1" />
          </div>
          {dropdownOpen && (
            <ul className="dropdown-menu categories-dropdown-menu shadow-sm border-0 py-2 mt-2 show">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    className="dropdown-item"
                    to={`/category/${cat}`}
                    onClick={() => setDropdownOpen(false)}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <ul className="nav-links-custom d-flex gap-4 mb-0 align-items-center d-none d-lg-flex">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className={`nav-link-item ${location.pathname === to ? "active" : ""}`}
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <a href="#" className="nav-link-item">
              Team Login/ Company Person
            </a>
          </li>
        </ul>

        <Link
          to="/cart"
          className="nav-cart-custom d-flex align-items-center gap-2 text-decoration-none"
        >
          <Cart3 className="text-purple fs-4" />
          <span className="text-purple">{cartCount}</span>
        </Link>
      </div>
    </div>
    </div>
  );
}
