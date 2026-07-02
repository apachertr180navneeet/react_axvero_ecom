import { formatINR } from "@/data/flashSaleDeals";

export default function SaleDealCard({
  product,
  slot,
  isClaimed,
  isNotified,
  upcomingTimer,
  onClaim,
  onNotify,
}) {
  const isEnded = slot === "ended";
  const isUpcoming = slot.startsWith("upcoming");

  return (
    <div className="sale-card-item" data-id={product.id}>
      <div className="sale-card-img-wrapper">
        {isEnded && (
          <div className="sale-ended-overlay">
            <span className="sold-out-badge">SOLD OUT</span>
          </div>
        )}
        <span className="sale-card-badge badge-discount">-{product.discountPercent}% OFF</span>
        {product.urgencyText && !isEnded && (
          <span className="badge-urgency">{product.urgencyText}</span>
        )}
        <img src={product.img} alt={product.title} className="sale-card-img" loading="lazy" />
      </div>
      <div className="sale-card-body">
        <span className="sale-card-category">{product.category}</span>
        <h4 className="sale-card-title">{product.title}</h4>
        <div className="sale-card-prices">
          <span className="price-discounted">{formatINR(product.discountedPrice)}</span>
          <span className="price-original">{formatINR(product.originalPrice)}</span>
        </div>

        {!isUpcoming ? (
          <div className="sale-progress-container">
            <div className="sale-progress-text">
              <span className="text-claimed">{product.claimedPercent}% Claimed</span>
              <span className="text-remaining">
                {isEnded ? "0 left" : `${product.stockLeft} left`}
              </span>
            </div>
            <div className="sale-progress">
              <div
                className="sale-progress-bar"
                style={{ width: `${product.claimedPercent}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="sale-progress-container">
            <div className="sale-progress-text text-center w-100">
              <span className="text-muted fw-semibold">
                Starts in:{" "}
                <span className="slot-start-timer" style={{ color: "var(--clr-primary-light)" }}>
                  {upcomingTimer}
                </span>
              </span>
            </div>
          </div>
        )}

        <div className="mt-auto">
          {isEnded && (
            <button type="button" className="btn-sale-action btn-claimed" disabled>
              <i className="bi bi-slash-circle" /> Sale Ended
            </button>
          )}
          {isUpcoming &&
            (isNotified ? (
              <button type="button" className="btn-sale-action btn-reminder-set" disabled>
                <i className="bi bi-check2-circle" /> Reminder Set 🔔
              </button>
            ) : (
              <button
                type="button"
                className="btn-sale-action btn-notify-me"
                onClick={() => onNotify(product)}
              >
                <i className="bi bi-bell" /> Notify Me
              </button>
            ))}
          {!isEnded &&
            !isUpcoming &&
            (isClaimed || product.stockLeft === 0 ? (
              <button type="button" className="btn-sale-action btn-claimed" disabled>
                <i className="bi bi-check-lg" /> Claimed ✔
              </button>
            ) : (
              <button
                type="button"
                className="btn-sale-action btn-claim-deal"
                onClick={() => onClaim(product)}
              >
                <i className="bi bi-cart-plus" /> Claim Deal
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}
