import { Link } from "react-router-dom";
import { showToast } from "@/lib/toast";

export default function Footer() {
  const handleNewsletter = (e) => {
    e.preventDefault();
    const input = e.target.querySelector("input");
    if (input?.value.trim()) {
      showToast("Thank you for subscribing!");
      input.value = "";
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-3 col-md-6">
            <Link to="/" className="footer-brand">
              Axvero<span>.</span>
            </Link>
            <p className="footer-desc">
              Elevating your everyday style with premium fashion and home essentials. Discover
              the art of modern living.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">
                <i className="bi bi-facebook" />
              </a>
              <a href="#" aria-label="Instagram">
                <i className="bi bi-instagram" />
              </a>
              <a href="#" aria-label="Twitter">
                <i className="bi bi-twitter-x" />
              </a>
              <a href="#" aria-label="Pinterest">
                <i className="bi bi-pinterest" />
              </a>
              <a href="#" aria-label="YouTube">
                <i className="bi bi-youtube" />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links">
              <li>
                <Link to="/about-us">About Us</Link>
              </li>
              <li>
                <Link to="/careers">Careers</Link>
              </li>
              <li>
                <Link to="/store-locator">Store Locator</Link>
              </li>
              <li>
                <Link to="/sustainability">Sustainability</Link>
              </li>
              <li>
                <Link to="/account">My Account</Link>
              </li>
              <li>
                <Link to="/account?tab=orders">Track Order</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h5 className="footer-heading">Categories</h5>
            <ul className="footer-links">
              <li>
                <Link to="/category/Women">Women</Link>
              </li>
              <li>
                <Link to="/category/Mens">Men</Link>
              </li>
              <li>
                <Link to="/category/Kids">Kids</Link>
              </li>
              <li>
                <Link to="/category/Accessories">Accessories</Link>
              </li>
              <li>
                <Link to="/category/HomeDecor">Home & Decor</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="footer-heading">Contact</h5>
            <ul className="footer-contact">
              <li>
                <i className="bi bi-geo-alt" />
                <span>
                  123 Fashion Avenue,
                  <br />
                  New York, NY 10001
                </span>
              </li>
              <li>
                <i className="bi bi-telephone" />
                <span>+1 (800) AXV-RERO</span>
              </li>
              <li>
                <i className="bi bi-envelope" />
                <span>hello@axvero.com</span>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">Newsletter</h5>
            <p className="footer-desc" style={{ marginBottom: 16 }}>
              Subscribe to receive updates, early access, and exclusive offers.
            </p>
            <form className="footer-newsletter" onSubmit={handleNewsletter}>
              <input type="email" placeholder="Enter your email" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Axvero. All rights reserved.</p>
          <div className="footer-payments">
            <i className="bi bi-credit-card-2-front" />
            <i className="bi bi-paypal" />
            <i className="bi bi-stripe" />
            <i className="bi bi-wallet2" />
          </div>
        </div>
      </div>
    </footer>
  );
}
