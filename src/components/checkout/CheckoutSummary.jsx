import { formatCurrency } from "@/data/cartDefaults";

export default function CheckoutSummary({ items, summary }) {
  return (
    <div id="checkoutSummarySidebar">
      <div className="checkout-summary-card">
        <h2 className="checkout-summary-title">
          <i className="bi bi-receipt" /> Order Summary
        </h2>

        <div className="checkout-items-list" id="checkoutItemsList">
          {items.map((item) => {
            const meta = item.size
              ? `Qty: ${item.qty} · Size: ${item.size}`
              : item.style
                ? `Qty: ${item.qty} · Style: ${item.style}`
                : `Qty: ${item.qty}`;

            return (
              <div key={item.id} className="checkout-item-small">
                <div className="checkout-item-small-img">
                  <img src={item.img} alt={item.name} />
                </div>
                <div className="checkout-item-small-info">
                  <div className="checkout-item-small-name">{item.name}</div>
                  <div className="checkout-item-small-meta">{meta}</div>
                </div>
                <div className="checkout-item-small-price">
                  {formatCurrency(item.price * (item.qty || 1))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="summary-row">
          <span className="label">Subtotal</span>
          <span className="value" id="sideSubtotal">
            {formatCurrency(summary.subtotal)}
          </span>
        </div>
        <div className="summary-row">
          <span className="label">Shipping</span>
          <span
            className={`value${summary.shipping === 0 ? " text-green" : ""}`}
            id="sideShipping"
          >
            {summary.shipping === 0 ? "FREE" : formatCurrency(summary.shipping)}
          </span>
        </div>
        <div className="summary-row">
          <span className="label">Tax (GST 18%)</span>
          <span className="value" id="sideTax">
            {formatCurrency(summary.tax)}
          </span>
        </div>
        {summary.discount > 0 && (
          <div className="summary-row" id="sideDiscountRow">
            <span className="label">Promo Code Discount</span>
            <span className="value text-green" id="sideDiscount">
              -{formatCurrency(summary.discount)}
            </span>
          </div>
        )}
        <div className="summary-divider" />
        <div className="summary-total-row">
          <span className="label">Total to Pay</span>
          <span className="value" id="sideTotal">
            {formatCurrency(summary.total)}
          </span>
        </div>

        <div
          className="alert alert-success border-0 rounded-3 mt-3 py-2 text-center"
          style={{ background: "#ecfdf5", color: "#065f46", fontSize: "0.78rem", fontWeight: 700 }}
        >
          <i className="bi bi-shield-check" /> SSL Secure Server checkout
        </div>
      </div>
    </div>
  );
}
