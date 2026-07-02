import { formatCurrency } from "@/data/cartDefaults";
import QtyStepper from "@/components/cart/QtyStepper";

export default function CartItemCard({ item, removing, onRemove, onQtyChange }) {
  const original = item.original || item.price * 2;
  const savings = (original - item.price) * item.qty;

  return (
    <div className={`cart-item-card${removing ? " removing" : ""}`}>
      <button
        type="button"
        className="cart-item-remove"
        onClick={onRemove}
        aria-label="Remove item"
      >
        <i className="bi bi-x-lg" />
      </button>
      <div className="cart-item-img">
        <img src={item.img} alt={item.name} loading="lazy" />
      </div>
      <div className="cart-item-details">
        <div className="cart-item-brand">{item.brand}</div>
        <h3 className="cart-item-name">{item.name}</h3>
        <div className="cart-item-meta">
          {item.size && (
            <span>
              Size: <strong>{item.size}</strong>
            </span>
          )}
          {item.style && (
            <span>
              Style: <strong>{item.style}</strong>
            </span>
          )}
          <span>
            <span
              className="meta-dot"
              style={{
                background: item.colorDot || "#3b82f6",
                borderColor: item.colorDot || "#3b82f6",
              }}
            />
            {item.color || "Default"}
          </span>
        </div>
        <div className="cart-item-bottom">
          <QtyStepper qty={item.qty} onChange={onQtyChange} />
          <div className="cart-item-price">
            <span className="price-current">{formatCurrency(item.price * item.qty)}</span>
            <span className="price-original">{formatCurrency(original * item.qty)}</span>
            <span className="price-saved">You save {formatCurrency(savings)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
