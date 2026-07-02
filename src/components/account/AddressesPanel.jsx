import { useState } from "react";
import { ACCOUNT_ADDRESSES } from "@/data/accountDefaults";
import { showToast } from "@/lib/toast";

export default function AddressesPanel() {
  const [addresses, setAddresses] = useState(ACCOUNT_ADDRESSES);

  const handleDelete = (id) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    showToast("Address removed");
  };

  return (
    <div className="account-panel active" id="panel-addresses">
      <div className="panel-card" style={{ paddingBottom: 12 }}>
        <h2 className="panel-title">Saved Addresses</h2>
        <p className="panel-subtitle">Manage your delivery addresses</p>
      </div>
      <div className="address-grid">
        {addresses.map((addr) => (
          <div key={addr.id} className={`address-card${addr.default ? " default" : ""}`}>
            {addr.default && (
              <span className="address-default-badge">
                <i className="bi bi-check-circle-fill" /> Default
              </span>
            )}
            <div className="address-type">
              <i className={`bi ${addr.typeIcon}`} /> {addr.type}
            </div>
            <div className="address-name">{addr.name}</div>
            <div className="address-text">
              {addr.line1}
              <br />
              {addr.line2}
            </div>
            <div className="address-phone">
              <i className="bi bi-telephone me-1" /> {addr.phone}
            </div>
            <div className="address-actions">
              <button
                type="button"
                className="btn-address-action"
                onClick={() => showToast("Edit address")}
              >
                <i className="bi bi-pencil me-1" /> Edit
              </button>
              <button
                type="button"
                className="btn-address-action delete"
                onClick={() => handleDelete(addr.id)}
              >
                <i className="bi bi-trash3 me-1" /> Delete
              </button>
            </div>
          </div>
        ))}
        <div
          className="add-address-card"
          onClick={() => showToast("Add new address form")}
          onKeyDown={(e) => e.key === "Enter" && showToast("Add new address form")}
          role="button"
          tabIndex={0}
        >
          <i className="bi bi-plus-circle" />
          <span>Add New Address</span>
        </div>
      </div>
    </div>
  );
}
