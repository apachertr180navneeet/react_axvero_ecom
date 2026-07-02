import { getCardLogo } from "@/data/checkoutDefaults";

export default function CreditCardPreview({
  flipped,
  cardDigits,
  cardNumberDisplay,
  cardName,
  cardExpiry,
  cardCvv,
}) {
  const logo = getCardLogo(cardDigits);
  const holderDisplay = cardName.trim().toUpperCase() || "YOUR NAME";
  const expiryDisplay = cardExpiry || "MM/YY";
  const cvvDisplay = cardCvv ? "•".repeat(cardCvv.length) : "•••";

  return (
    <div className="card-preview-container">
      <div className={`credit-card-mock${flipped ? " flipped" : ""}`} id="creditCardMock">
        <div className="card-front">
          <div className="d-flex justify-content-between align-items-start">
            <div className="card-chip" />
            <div className="card-logo" id="cardLogoDisplay">
              {logo}
            </div>
          </div>
          <div className="card-number-display" id="cardNumberDisplay">
            {cardNumberDisplay}
          </div>
          <div className="card-meta-row">
            <div>
              <div className="card-holder-label">Card Holder</div>
              <div className="card-holder-val" id="cardHolderDisplay">
                {holderDisplay}
              </div>
            </div>
            <div>
              <div className="card-expiry-label">Expires</div>
              <div className="card-expiry-val" id="cardExpiryDisplay">
                {expiryDisplay}
              </div>
            </div>
          </div>
        </div>
        <div className="card-back">
          <div className="card-black-strip" />
          <div className="card-signature-box">
            <span className="cvv-val-display" id="cardCvvDisplay">
              {cvvDisplay}
            </span>
          </div>
          <div className="card-back-branding">
            This card is secure. SSL Encrypted simulation for demo purpose only. Authorized
            signature required.
          </div>
        </div>
      </div>
    </div>
  );
}

