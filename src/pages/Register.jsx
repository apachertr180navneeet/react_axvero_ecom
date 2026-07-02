import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function LoadingSpinner() {
  return (
    <span
      className="spinner-border spinner-border-sm me-2"
      role="status"
      aria-hidden="true"
    />
  );
}

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="reg-page-bg">
      <div className="container d-flex justify-content-center">
        <div className="reg-wrapper-card">
          <div className="reg-title-bar">Customer Registration</div>
          <div className="reg-split-container">
            <div className="reg-image-panel">
              <div className="reg-icon">🧍</div>
              <h2>Join Axvero</h2>
              <p>
                Create your account and start exploring premium fashion collections
                curated just for you.
              </p>
            </div>
            <div className="reg-form-panel">
              <div className="reg-form-inner">
                <h2 className="reg-title">Create Account</h2>
                <p className="reg-subtitle">
                  Sign up to start shopping premium collections.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="firstName">
                        First Name
                      </label>
                      <input
                        type="text"
                        className="form-input"
                        id="firstName"
                        placeholder="First name"
                        value={form.firstName}
                        onChange={update("firstName")}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="lastName">
                        Last Name
                      </label>
                      <input
                        type="text"
                        className="form-input"
                        id="lastName"
                        placeholder="Last name"
                        value={form.lastName}
                        onChange={update("lastName")}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-input"
                      id="email"
                      placeholder="name@domain.com"
                      value={form.email}
                      onChange={update("email")}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="mobile">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      className="form-input"
                      id="mobile"
                      placeholder="+91 99999 88888"
                      value={form.mobile}
                      onChange={update("mobile")}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="password">
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-input"
                      id="password"
                      placeholder="Create secure password"
                      value={form.password}
                      onChange={update("password")}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="confirmPassword">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      className="form-input"
                      id="confirmPassword"
                      placeholder="Confirm your password"
                      value={form.confirmPassword}
                      onChange={update("confirmPassword")}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        className="checkbox-input"
                        checked={form.terms}
                        onChange={update("terms")}
                        required
                      />
                      I agree to the{" "}
                      <a href="#" className="terms-link">
                        Terms &amp; Conditions
                      </a>
                    </label>
                  </div>
                  {error && <div className="auth-error-msg">{error}</div>}
                  <button type="submit" className="btn-reg" disabled={loading}>
                    {loading && <LoadingSpinner />}
                    {loading ? "Creating account..." : "Create Account"}
                  </button>
                </form>

                <p className="reg-footer">
                  Already have an account? <Link to="/login">Login</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
