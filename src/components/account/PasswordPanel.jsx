import { useState } from "react";
import { checkPasswordStrength } from "@/data/accountDefaults";
import { showToast } from "@/lib/toast";

function PasswordField({ id, label, value, onChange, placeholder }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="password-field-group">
      <label className="password-field-label" htmlFor={id}>
        {label}
      </label>
      <div className="password-input-wrapper">
        <input
          type={visible ? "text" : "password"}
          id={id}
          className="password-input"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required
        />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          <i className={`bi ${visible ? "bi-eye-slash" : "bi-eye"}`} />
        </button>
      </div>
    </div>
  );
}

function NewPasswordField({ value, onChange, strength }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="password-field-group">
      <label className="password-field-label" htmlFor="newPasswordInput">
        New Password
      </label>
      <div className="password-input-wrapper">
        <input
          type={visible ? "text" : "password"}
          className="password-input"
          id="newPasswordInput"
          placeholder="Create new password"
          value={value}
          onChange={onChange}
          required
        />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          <i className={`bi ${visible ? "bi-eye-slash" : "bi-eye"}`} />
        </button>
      </div>
      <div className="password-strength" id="passwordStrength">
        {[1, 2, 3, 4].map((i) => {
          let barClass = "strength-bar";
          if (i <= strength.strength) {
            barClass += " active";
            if (strength.strength <= 1) barClass += " weak";
            else if (strength.strength <= 2) barClass += " medium";
            else barClass += " strong";
          }
          return <div key={i} className={barClass} id={`str${i}`} />;
        })}
      </div>
      <div className="strength-text" id="strengthText" style={{ color: strength.color }}>
        {strength.label}
      </div>
    </div>
  );
}

export default function PasswordPanel() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const strength = checkPasswordStrength(newPassword);

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast("Password updated successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="account-panel active" id="panel-password">
      <div className="panel-card">
        <h2 className="panel-title">Change Password</h2>
        <p className="panel-subtitle">Update your password to keep your account secure</p>

        <form className="password-form" onSubmit={handleSubmit}>
          <PasswordField
            id="currentPassword"
            label="Current Password"
            placeholder="Enter current password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
          <NewPasswordField
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            strength={strength}
          />
          <PasswordField
            id="confirmPassword"
            label="Confirm New Password"
            placeholder="Re-enter new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button type="submit" className="btn-save-profile">
            <i className="bi bi-shield-check me-1" /> Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
