import { useState } from "react";
import { ACCOUNT_PROFILE_DEFAULTS, getInitials } from "@/data/accountDefaults";
import { showToast } from "@/lib/toast";
import { useAuthStore } from "@/stores/authStore";

export default function ProfilePanel() {
  const { userName } = useAuthStore();
  const defaults = ACCOUNT_PROFILE_DEFAULTS;
  const displayName = userName || defaults.fullName;

  const [form, setForm] = useState({
    fullName: displayName,
    email: defaults.email,
    phone: defaults.phone,
    dob: defaults.dob,
    gender: defaults.gender,
    location: defaults.location,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast("Profile updated successfully!");
  };

  return (
    <div className="account-panel active" id="panel-profile">
      <div className="panel-card">
        <h1 className="panel-title">My Profile</h1>
        <p className="panel-subtitle">Manage your personal information and preferences</p>

        <div className="profile-avatar-section">
          <div className="profile-avatar-lg">{getInitials(form.fullName)}</div>
          <div className="profile-avatar-info">
            <h3>{form.fullName}</h3>
            <p>
              Member since {defaults.memberSince} ·{" "}
              <span style={{ color: "var(--clr-primary)", fontWeight: 600 }}>{defaults.tier}</span>
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="profile-grid">
            <div className="profile-field-group">
              <label className="profile-field-label" htmlFor="profileName">
                Full Name
              </label>
              <input
                type="text"
                id="profileName"
                className="profile-field-value"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
            </div>
            <div className="profile-field-group">
              <label className="profile-field-label" htmlFor="profileEmail">
                Email Address
              </label>
              <input
                type="email"
                id="profileEmail"
                className="profile-field-value"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="profile-field-group">
              <label className="profile-field-label" htmlFor="profilePhone">
                Mobile Number
              </label>
              <input
                type="tel"
                id="profilePhone"
                className="profile-field-value"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div className="profile-field-group">
              <label className="profile-field-label" htmlFor="profileDob">
                Date of Birth
              </label>
              <input
                type="date"
                id="profileDob"
                className="profile-field-value"
                value={form.dob}
                onChange={(e) => setForm({ ...form, dob: e.target.value })}
              />
            </div>
            <div className="profile-field-group">
              <label className="profile-field-label" htmlFor="profileGender">
                Gender
              </label>
              <select
                id="profileGender"
                className="profile-field-value"
                style={{ cursor: "pointer" }}
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Non-binary</option>
                <option>Prefer not to say</option>
              </select>
            </div>
            <div className="profile-field-group">
              <label className="profile-field-label" htmlFor="profileLocation">
                Location
              </label>
              <input
                type="text"
                id="profileLocation"
                className="profile-field-value"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </div>
          </div>
          <button type="submit" className="btn-save-profile">
            <i className="bi bi-check2 me-1" /> Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
