import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";

function LoadingSpinner() {
  return (
    <span
      className="spinner-border spinner-border-sm me-2"
      role="status"
      aria-hidden="true"
    />
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [loading, setLoading] = useState(false);
  const [loadingLabel, setLoadingLabel] = useState("Login");

  const completeLogin = () => {
    login("Navneet Kumar");
    navigate("/");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setLoadingLabel("Logging in...");

    setTimeout(() => {
      completeLogin();
    }, 1200);
  };

  const handleSocialLogin = () => {
    setLoading(true);
    setLoadingLabel("Connecting...");

    setTimeout(() => {
      completeLogin();
    }, 1500);
  };

  return (
    <div className="login-page-bg">
      <div className="container d-flex justify-content-center">
        <div className="login-wrapper-card">
          <div className="login-title-bar">Customer Login</div>
          <div className="login-split-container">
            <div className="login-image-panel" aria-hidden="true" />
            <div className="login-form-panel">
              <div className="login-form-inner">
                <h2 className="login-title">Login to continue</h2>
                <p className="login-subtitle">
                  Welcome back! Please login to your account.
                </p>

                <form id="loginForm" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="loginEmail">
                      Email / Mobile Number
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      id="loginEmail"
                      placeholder="name@domain.com"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="loginPassword">
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-input"
                      id="loginPassword"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                  <div className="login-options">
                    <label className="checkbox-label">
                      <input type="checkbox" className="checkbox-input" />
                      Remember me
                    </label>
                    <Link to="/auth?action=forgot" className="forgot-link">
                      Forgot Password?
                    </Link>
                  </div>
                  <button type="submit" className="btn-login" id="loginBtn" disabled={loading}>
                    {loading && <LoadingSpinner />}
                    {loading ? loadingLabel : "Login"}
                  </button>
                </form>

                <div className="social-divider">Or Continue with</div>

                <div className="social-buttons">
                  <button
                    type="button"
                    className="btn-social social-google"
                    disabled={loading}
                    onClick={handleSocialLogin}
                  >
                    <i className="bi bi-google" /> Google
                  </button>
                  <button
                    type="button"
                    className="btn-social social-facebook"
                    disabled={loading}
                    onClick={handleSocialLogin}
                  >
                    <i className="bi bi-facebook" /> Facebook
                  </button>
                </div>

                <p className="login-footer">
                  Don&apos;t have an account? <Link to="/register">Sign Up</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
