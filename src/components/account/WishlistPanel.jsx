import { useState } from "react";
import { formatCurrency } from "@/data/cartDefaults";
import { ACCOUNT_WISHLIST } from "@/data/accountDefaults";
import { showToast } from "@/lib/toast";

export default function WishlistPanel() {
  const [items, setItems] = useState(ACCOUNT_WISHLIST);

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    showToast("Removed from wishlist");
  };

  return (
    <div className="account-panel active" id="panel-wishlist">
      <div className="panel-card" style={{ paddingBottom: 12 }}>
        <h2 className="panel-title">My Wishlist</h2>
        <p className="panel-subtitle">Items you&apos;ve saved for later</p>
      </div>
      <div className="wishlist-grid">
        {items.map((item) => (
          <div key={item.id} className="wishlist-card">
            <div className="wishlist-img">
              <img src={item.img} alt={item.name} />
              <button
                type="button"
                className="wishlist-remove-btn"
                onClick={() => removeItem(item.id)}
                aria-label="Remove from wishlist"
              >
                <i className="bi bi-x-lg" />
              </button>
            </div>
            <div className="wishlist-info">
              <div className="wishlist-name">{item.name}</div>
              <div className="wishlist-price">
                {formatCurrency(item.price)}{" "}
                <span className="old-price">{formatCurrency(item.original)}</span>
              </div>
              <button
                type="button"
                className="btn-move-cart"
                onClick={() => showToast("Moved to cart!")}
              >
                <i className="bi bi-cart-plus" /> Move to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
