import { Link } from "react-router-dom";
import { formatCurrency } from "@/data/cartDefaults";

export default function OrderSuccess({
  orderNumber,
  deliveryDate,
  addressShort,
  totalPaid,
}) {
  return (
    <div id="orderSuccessState">
      <div className="checkout-main-content py-5">
        <div className="success-wrapper">
          <div className="success-checkmark-wrapper">
            <svg className="success-checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <circle className="success-checkmark-circle" cx="26" cy="26" r="25" fill="none" />
              <path
                className="success-checkmark-check"
                fill="none"
                d="M14.1 27.2l7.1 7.2 16.7-16.8"
              />
            </svg>
          </div>

          <h1 className="success-title">Order Placed Successfully!</h1>
          <p className="success-desc">
            Thank you for shopping with Axvero. Your payment has been processed, and your order is
            being prepared for dispatch.
          </p>

          <div className="success-details-card">
            <div className="success-detail-row">
              <span className="label">Order Number</span>
              <span className="value" id="successOrderNo">
                #{orderNumber}
              </span>
            </div>
            <div className="success-detail-row">
              <span className="label">Estimated Delivery</span>
              <span className="value" id="successEstDelivery">
                {deliveryDate}
              </span>
            </div>
            <div className="success-detail-row">
              <span className="label">Delivery Address</span>
              <span
                className="value"
                id="successAddress"
                style={{ textAlign: "right", maxWidth: 240, fontWeight: 500 }}
              >
                {addressShort}
              </span>
            </div>
            <div className="success-detail-row">
              <span className="label">Total Charged</span>
              <span className="value" id="successTotalPaid" style={{ color: "var(--clr-primary)" }}>
                {formatCurrency(totalPaid)}
              </span>
            </div>
          </div>

          <div className="success-actions">
            <Link to="/account?tab=orders" className="btn-success-action primary">
              <i className="bi bi-box-seam me-1" /> Track Order Status
            </Link>
            <Link to="/" className="btn-success-action secondary">
              <i className="bi bi-bag-check me-1" /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
