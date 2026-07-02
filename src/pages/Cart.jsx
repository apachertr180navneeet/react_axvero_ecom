import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CartItemCard from "@/components/cart/CartItemCard";
import { calcCartSummary, COUPON_DISCOUNT, formatCurrency } from "@/data/cartDefaults";
import { showToast } from "@/lib/toast";
import { useCartStore } from "@/stores/cartStore";

const COUPON_STORAGE_KEY = "axv_coupon_applied";

export default function Cart() {
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const [removingIds, setRemovingIds] = useState(new Set());
  const [couponInput, setCouponInput] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponCode, setCouponCode] = useState("");

  const summary = useMemo(
    () => calcCartSummary(items, couponApplied),
    [items, couponApplied],
  );

  const handleRemove = useCallback(
    (id) => {
      setRemovingIds((prev) => new Set(prev).add(id));
      setTimeout(() => {
        removeItem(id);
        setRemovingIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
        showToast("Item removed from cart");

        // Reset coupon when cart becomes empty
        const remainingItems = useCartStore.getState().items;
        if (remainingItems.length === 0) {
          setCouponApplied(false);
          setCouponCode("");
          localStorage.removeItem(COUPON_STORAGE_KEY);
        }
      }, 400);
    },
    [removeItem],
  );

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    setCouponApplied(true);
    setCouponCode(code);
    localStorage.setItem(COUPON_STORAGE_KEY, "true");
    showToast("Coupon applied successfully!");
  };

  const lineCount = items.length;
  const isEmpty = lineCount === 0 && removingIds.size === 0;

  return (
    <>
      <nav className="axv-breadcrumb">
        <div className="container">
          <ul className="axv-breadcrumb-list">
            <li>
              <Link to="/">
                <i className="bi bi-house-door" /> Home
              </Link>
            </li>
            <li className="bc-sep">
              <i className="bi bi-chevron-right" />
            </li>
            <li className="active">Shopping Cart</li>
          </ul>
        </div>
      </nav>

      <section className="cart-page-section">
        <div className="container">
          <h1 className="cart-page-title">Shopping Cart</h1>
          {!isEmpty && (
            <p className="cart-page-subtitle">
              You have{" "}
              <strong>
                {lineCount} item{lineCount !== 1 ? "s" : ""}
              </strong>{" "}
              in your cart
            </p>
          )}

          {!isEmpty && (
            <div className="cart-layout" id="cartFilledState">
              <div>
                <div className="cart-items-container" id="cartItemsContainer">
                  {items.map((item) => (
                    <CartItemCard
                      key={item.id}
                      item={item}
                      removing={removingIds.has(item.id)}
                      onRemove={() => handleRemove(item.id)}
                      onQtyChange={(qty) => updateQty(item.id, qty)}
                    />
                  ))}
                </div>

                <div className="cart-coupon-row mt-3">
                  <i className="bi bi-ticket-perforated" />
                  <input
                    type="text"
                    id="couponInput"
                    placeholder="Enter coupon code"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    disabled={couponApplied}
                    style={couponApplied ? { opacity: 0.5 } : undefined}
                  />
                  <button
                    type="button"
                    className="btn-apply-coupon"
                    onClick={handleApplyCoupon}
                    disabled={couponApplied}
                  >
                    Apply
                  </button>
                </div>
                <div className={`coupon-success-msg${couponApplied ? " show" : ""}`} id="couponSuccess">
                  <i className="bi bi-check-circle-fill" />
                  <span>
                    Coupon <strong id="couponCodeDisplay">{couponCode}</strong> applied — ₹
                    {COUPON_DISCOUNT.toLocaleString("en-IN")} off!
                  </span>
                </div>
              </div>

              <div>
                <div className="order-summary-card">
                  <h2 className="order-summary-title">
                    <i className="bi bi-receipt" /> Order Summary
                  </h2>
                  <div className="summary-row">
                    <span className="label">
                      Subtotal (<span id="summaryItemCount">{summary.itemCount}</span> items)
                    </span>
                    <span className="value" id="summarySubtotal">
                      {formatCurrency(summary.subtotal)}
                    </span>
                  </div>
                  <div className="summary-row">
                    <span className="label">Shipping</span>
                    <span
                      className={`value${summary.shipping === 0 ? " text-green" : ""}`}
                      id="summaryShipping"
                    >
                      {summary.shipping === 0 ? "FREE" : formatCurrency(summary.shipping)}
                    </span>
                  </div>
                  <div className="summary-row">
                    <span className="label">Tax (GST 18%)</span>
                    <span className="value" id="summaryTax">
                      {formatCurrency(summary.tax)}
                    </span>
                  </div>
                  {couponApplied && (
                    <div className="summary-row" id="discountRow">
                      <span className="label">Coupon Discount</span>
                      <span className="value text-green" id="summaryDiscount">
                        -{formatCurrency(summary.discount)}
                      </span>
                    </div>
                  )}
                  <div className="summary-divider" />
                  <div className="summary-total-row">
                    <span className="label">Total</span>
                    <span className="value" id="summaryTotal">
                      {formatCurrency(summary.total)}
                    </span>
                  </div>
                  <div className="summary-savings-badge">
                    <i className="bi bi-tag-fill" />
                    <span>
                      You&apos;re saving <strong id="summarySavings">{formatCurrency(summary.savings)}</strong> on
                      this order!
                    </span>
                  </div>
                  <Link to="/checkout" className="btn-checkout" id="btnCheckout">
                    <i className="bi bi-lock-fill" /> Proceed to Checkout
                  </Link>
                  <Link to="/" className="btn-continue-shopping">
                    <i className="bi bi-arrow-left" /> Continue Shopping
                  </Link>
                  <div className="summary-secure-note">
                    <i className="bi bi-shield-check" /> 100% Secure Checkout · SSL Encrypted
                  </div>
                </div>
              </div>
            </div>
          )}

          {isEmpty && (
            <div className="empty-cart-wrapper" id="cartEmptyState">
              <div className="empty-cart-icon">
                <i className="bi bi-cart-x" />
              </div>
              <h2 className="empty-cart-title">Your Cart is Empty</h2>
              <p className="empty-cart-desc">
                Looks like you haven&apos;t added anything to your cart yet. Explore our collections
                and discover premium fashion essentials.
              </p>
              <Link to="/" className="btn-shop-now">
                <i className="bi bi-bag-check" /> Start Shopping
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
