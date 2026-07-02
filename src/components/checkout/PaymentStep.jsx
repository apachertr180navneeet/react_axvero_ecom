import { BANK_OPTIONS } from "@/data/checkoutDefaults";
import CreditCardPreview from "@/components/checkout/CreditCardPreview";
import { useCardInputHandlers } from "@/hooks/useCardInputHandlers";

export default function PaymentStep({
  paymentMethod,
  onSelectPayment,
  card,
  setCard,
  cardFlipped,
  setCardFlipped,
  upiId,
  setUpiId,
  upiVerified,
  onVerifyUpi,
  bank,
  setBank,
  onBack,
  onContinue,
}) {
  const { onCardNumber, onCardName, onCardExpiry, onCardCvv } = useCardInputHandlers(setCard);

  return (
    <div className="checkout-step-panel active" id="panel-step-2">
      <h2 className="step-panel-title">
        <i className="bi bi-credit-card-2-front" /> Choose Payment Method
      </h2>

      <div className="payment-options-list">
        <div
          className={`payment-option-item${paymentMethod === "card" ? " selected" : ""}`}
          onClick={() => onSelectPayment("card")}
          onKeyDown={(e) => e.key === "Enter" && onSelectPayment("card")}
          role="button"
          tabIndex={0}
        >
          <div className="payment-option-header">
            <div className="payment-option-left">
              <div className="payment-radio" />
              <span className="payment-option-title">
                <i className="bi bi-credit-card me-2" /> Credit or Debit Card
              </span>
            </div>
            <div className="payment-option-icons">
              <i className="bi bi-credit-card-2-back" />
            </div>
          </div>
          <div className="payment-option-details" id="pay-details-card">
            <CreditCardPreview
              flipped={cardFlipped}
              cardDigits={card.digits}
              cardNumberDisplay={card.numberDisplay}
              cardName={card.name}
              cardExpiry={card.expiry}
              cardCvv={card.cvv}
            />
            <div className="form-grid">
              <div className="checkout-form-group form-full-width">
                <label className="checkout-form-label" htmlFor="cardNumInput">
                  Card Number
                </label>
                <input
                  type="text"
                  className="checkout-form-input"
                  id="cardNumInput"
                  placeholder="4000 1234 5678 9010"
                  maxLength={19}
                  value={card.number}
                  onChange={(e) => onCardNumber(e.target.value)}
                  onFocus={() => setCardFlipped(false)}
                />
              </div>
              <div className="checkout-form-group form-full-width">
                <label className="checkout-form-label" htmlFor="cardNameInput">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  className="checkout-form-input"
                  id="cardNameInput"
                  placeholder="Name on the card"
                  value={card.name}
                  onChange={(e) => onCardName(e.target.value)}
                  onFocus={() => setCardFlipped(false)}
                />
              </div>
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="cardExpiryInput">
                  Expiry Date
                </label>
                <input
                  type="text"
                  className="checkout-form-input"
                  id="cardExpiryInput"
                  placeholder="MM/YY"
                  maxLength={5}
                  value={card.expiry}
                  onChange={(e) => onCardExpiry(e.target.value)}
                  onFocus={() => setCardFlipped(false)}
                />
              </div>
              <div className="checkout-form-group">
                <label className="checkout-form-label" htmlFor="cardCvvInput">
                  CVV
                </label>
                <input
                  type="password"
                  className="checkout-form-input"
                  id="cardCvvInput"
                  placeholder="123"
                  maxLength={3}
                  value={card.cvv}
                  onChange={(e) => onCardCvv(e.target.value)}
                  onFocus={() => setCardFlipped(true)}
                  onBlur={() => setCardFlipped(false)}
                />
              </div>
            </div>
          </div>
        </div>

        <div
          className={`payment-option-item${paymentMethod === "upi" ? " selected" : ""}`}
          onClick={() => onSelectPayment("upi")}
          onKeyDown={(e) => e.key === "Enter" && onSelectPayment("upi")}
          role="button"
          tabIndex={0}
        >
          <div className="payment-option-header">
            <div className="payment-option-left">
              <div className="payment-radio" />
              <span className="payment-option-title">
                <i className="bi bi-phone me-2" /> UPI (Google Pay, PhonePe, Paytm)
              </span>
            </div>
            <div className="payment-option-icons">
              <i className="bi bi-qr-code-scan" />
            </div>
          </div>
          <div className="payment-option-details" id="pay-details-upi">
            <div className="checkout-form-group">
              <label className="checkout-form-label" htmlFor="upiIdInput">
                Enter UPI ID
              </label>
              <div className="d-flex gap-2">
                <input
                  type="text"
                  className="checkout-form-input"
                  id="upiIdInput"
                  placeholder="username@upi"
                  style={{ flex: 1 }}
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
                <button
                  type="button"
                  className="btn-checkout-next py-1 px-3"
                  onClick={onVerifyUpi}
                  style={{ fontSize: "0.8rem" }}
                >
                  Verify
                </button>
              </div>
              {upiVerified && (
                <span
                  className="text-success fw-bold mt-1 d-block"
                  id="upiVerifyMsg"
                  style={{ fontSize: "0.75rem" }}
                >
                  <i className="bi bi-check-circle-fill" /> UPI ID Verified
                </span>
              )}
            </div>
          </div>
        </div>

        <div
          className={`payment-option-item${paymentMethod === "net" ? " selected" : ""}`}
          onClick={() => onSelectPayment("net")}
          onKeyDown={(e) => e.key === "Enter" && onSelectPayment("net")}
          role="button"
          tabIndex={0}
        >
          <div className="payment-option-header">
            <div className="payment-option-left">
              <div className="payment-radio" />
              <span className="payment-option-title">
                <i className="bi bi-bank me-2" /> Net Banking
              </span>
            </div>
            <div className="payment-option-icons">
              <i className="bi bi-building" />
            </div>
          </div>
          <div className="payment-option-details" id="pay-details-net">
            <div className="checkout-form-group">
              <label className="checkout-form-label" htmlFor="bankSelect">
                Select Your Bank
              </label>
              <select
                className="checkout-form-input"
                id="bankSelect"
                style={{ cursor: "pointer" }}
                value={bank}
                onChange={(e) => setBank(e.target.value)}
              >
                {BANK_OPTIONS.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div
          className={`payment-option-item${paymentMethod === "cod" ? " selected" : ""}`}
          onClick={() => onSelectPayment("cod")}
          onKeyDown={(e) => e.key === "Enter" && onSelectPayment("cod")}
          role="button"
          tabIndex={0}
        >
          <div className="payment-option-header">
            <div className="payment-option-left">
              <div className="payment-radio" />
              <span className="payment-option-title">
                <i className="bi bi-wallet2 me-2" /> Cash on Delivery (COD)
              </span>
            </div>
            <div className="payment-option-icons">
              <i className="bi bi-cash-stack" />
            </div>
          </div>
          <div className="payment-option-details" id="pay-details-cod">
            <p className="mb-0 text-muted" style={{ fontSize: "0.84rem" }}>
              Pay in cash or digital scan upon delivery. An additional COD fee of ₹49 is waived
              for your account!
            </p>
          </div>
        </div>
      </div>

      <div className="checkout-btn-controls">
        <button type="button" className="btn-checkout-prev" onClick={onBack}>
          <i className="bi bi-arrow-left" /> Back to Shipping
        </button>
        <button type="button" className="btn-checkout-next" onClick={onContinue}>
          Review Order <i className="bi bi-arrow-right" />
        </button>
      </div>
    </div>
  );
}
