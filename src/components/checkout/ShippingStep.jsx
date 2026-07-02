import { useState } from "react";
import { showToast } from "@/lib/toast";

const EMPTY_FORM = {
  name: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pin: "",
  type: "Home",
};

export default function ShippingStep({
  addresses,
  selectedAddressId,
  onSelectAddress,
  showNewForm,
  onToggleNewForm,
  onSaveAddress,
  deliveryDate,
  onContinue,
}) {
  const [form, setForm] = useState(EMPTY_FORM);

  const handleSave = () => {
    const { name, phone, line1, line2, city, state, pin, type } = form;
    if (!name || !phone || !line1 || !city || !state || !pin) {
      showToast("Please fill in all required address fields");
      return;
    }

    const text = `${line1}, ${line2 ? `${line2}, ` : ""}${city}, ${state} — ${pin}`;
    onSaveAddress({
      id: `addr-${Date.now()}`,
      badge: type,
      name,
      line1,
      line2: `${city}, ${state} — ${pin}`,
      text,
      phone,
    });
    setForm(EMPTY_FORM);
    showToast("New shipping address saved!");
  };

  return (
    <div className="checkout-step-panel active" id="panel-step-1">
      <h2 className="step-panel-title">
        <i className="bi bi-geo-alt" /> Select Delivery Address
      </h2>

      <div className="address-select-grid" id="checkoutSavedAddresses">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className={`address-select-card${selectedAddressId === addr.id ? " selected" : ""}`}
            onClick={() => onSelectAddress(addr.id)}
            onKeyDown={(e) => e.key === "Enter" && onSelectAddress(addr.id)}
            role="button"
            tabIndex={0}
          >
            <div className="select-indicator" />
            <span className="address-badge">{addr.badge}</span>
            <div className="address-name">{addr.name}</div>
            <div className="address-details">
              {addr.line1}
              <br />
              {addr.line2}
            </div>
            <div className="address-phone">{addr.phone}</div>
          </div>
        ))}
      </div>

      <button type="button" className="add-new-address-toggle" onClick={onToggleNewForm}>
        <i className="bi bi-plus-lg" /> Add A New Shipping Address
      </button>

      <div className={`address-form-box${showNewForm ? " show" : ""}`} id="newAddressFormBox">
        <h3 className="panel-title mb-3" style={{ fontSize: "1.1rem" }}>
          <i className="bi bi-house-add" /> New Shipping Address
        </h3>
        <div className="form-grid">
          <div className="checkout-form-group">
            <label className="checkout-form-label" htmlFor="newAddressName">
              Full Name
            </label>
            <input
              type="text"
              className="checkout-form-input"
              id="newAddressName"
              placeholder="Enter recipient full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="checkout-form-group">
            <label className="checkout-form-label" htmlFor="newAddressPhone">
              Phone Number
            </label>
            <input
              type="tel"
              className="checkout-form-input"
              id="newAddressPhone"
              placeholder="10-digit mobile number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div className="checkout-form-group form-full-width">
            <label className="checkout-form-label" htmlFor="newAddressLine1">
              Address Line 1 (House No, Building, Street)
            </label>
            <input
              type="text"
              className="checkout-form-input"
              id="newAddressLine1"
              placeholder="Flat, House no., Building, Company, Apartment"
              value={form.line1}
              onChange={(e) => setForm({ ...form, line1: e.target.value })}
            />
          </div>
          <div className="checkout-form-group form-full-width">
            <label className="checkout-form-label" htmlFor="newAddressLine2">
              Address Line 2 (Area, Colony, Landmark)
            </label>
            <input
              type="text"
              className="checkout-form-input"
              id="newAddressLine2"
              placeholder="Area, Street, Sector, Village, Landmark"
              value={form.line2}
              onChange={(e) => setForm({ ...form, line2: e.target.value })}
            />
          </div>
          <div className="checkout-form-group">
            <label className="checkout-form-label" htmlFor="newAddressCity">
              City
            </label>
            <input
              type="text"
              className="checkout-form-input"
              id="newAddressCity"
              placeholder="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
          </div>
          <div className="checkout-form-group">
            <label className="checkout-form-label" htmlFor="newAddressState">
              State
            </label>
            <input
              type="text"
              className="checkout-form-input"
              id="newAddressState"
              placeholder="State"
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
            />
          </div>
          <div className="checkout-form-group">
            <label className="checkout-form-label" htmlFor="newAddressPin">
              PIN Code (6 digits)
            </label>
            <input
              type="text"
              className="checkout-form-input"
              id="newAddressPin"
              placeholder="6-digit PIN code"
              value={form.pin}
              onChange={(e) => setForm({ ...form, pin: e.target.value })}
            />
          </div>
          <div className="checkout-form-group">
            <label className="checkout-form-label" htmlFor="newAddressType">
              Address Type
            </label>
            <select
              className="checkout-form-input"
              id="newAddressType"
              style={{ cursor: "pointer" }}
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option value="Home">Home (7 AM - 9 PM delivery)</option>
              <option value="Office">Office (9 AM - 6 PM delivery)</option>
            </select>
          </div>
        </div>
        <button type="button" className="btn-checkout-next py-2 px-4 mt-2" onClick={handleSave}>
          <i className="bi bi-check2 me-1" /> Save Address
        </button>
      </div>

      <div
        className="alert alert-info border-0 rounded-3 d-flex align-items-center gap-3 py-3"
        style={{ background: "#eff6ff", color: "#1e40af" }}
      >
        <i className="bi bi-truck fs-4 text-primary" />
        <div>
          <h4 className="alert-heading mb-0 fw-bold" style={{ fontSize: "0.88rem" }}>
            Free Guaranteed Express Delivery
          </h4>
          <p className="mb-0" style={{ fontSize: "0.8rem", opacity: 0.9 }}>
            Estimated delivery: <strong id="deliveryEstimateDate">{deliveryDate}</strong>
          </p>
        </div>
      </div>

      <div className="checkout-btn-controls">
        <div />
        <button type="button" className="btn-checkout-next" onClick={onContinue}>
          Continue to Payment <i className="bi bi-arrow-right" />
        </button>
      </div>
    </div>
  );
}