export default function ReviewStep({
  shippingReview,
  paymentReview,
  placing,
  onEditStep,
  onPlaceOrder,
}) {
  return (
    <div className="checkout-step-panel active" id="panel-step-3">
      <h2 className="step-panel-title">
        <i className="bi bi-bag-check" /> Review & Place Order
      </h2>

      <div className="review-summary-block">
        <div className="review-block-header">
          <span className="review-block-title">
            <i className="bi bi-geo-alt" /> Shipping Address
          </span>
          <button type="button" className="review-edit-btn" onClick={() => onEditStep(1)}>
            Edit
          </button>
        </div>
        <div className="review-info-text" id="reviewShippingText">
          {shippingReview}
        </div>
      </div>

      <div className="review-summary-block">
        <div className="review-block-header">
          <span className="review-block-title">
            <i className="bi bi-credit-card" /> Payment Method
          </span>
          <button type="button" className="review-edit-btn" onClick={() => onEditStep(2)}>
            Edit
          </button>
        </div>
        <div className="review-info-text" id="reviewPaymentText">
          {paymentReview}
        </div>
      </div>

      <p className="text-muted" style={{ fontSize: "0.78rem", lineHeight: 1.5 }}>
        By clicking &quot;Place Order&quot;, you agree to Axvero&apos;s terms of service and privacy
        policy. We will send you an order receipt, tracking details, and estimated delivery dates
        to your registered email and mobile.
      </p>

      <div className="checkout-btn-controls">
        <button type="button" className="btn-checkout-prev" onClick={() => onEditStep(2)}>
          <i className="bi bi-arrow-left" /> Back to Payment
        </button>
        <button
          type="button"
          className="btn-checkout-next"
          onClick={onPlaceOrder}
          id="btnPlaceOrder"
          disabled={placing}
        >
          {placing ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              />
              Placing Order...
            </>
          ) : (
            <>
              Place Order <i className="bi bi-check2" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
