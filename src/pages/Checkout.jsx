import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CheckoutStepper from "@/components/checkout/CheckoutStepper";
import CheckoutSummary from "@/components/checkout/CheckoutSummary";
import OrderSuccess from "@/components/checkout/OrderSuccess";
import PaymentStep from "@/components/checkout/PaymentStep";
import ReviewStep from "@/components/checkout/ReviewStep";
import ShippingStep from "@/components/checkout/ShippingStep";
import {
  calcCartSummary,
  DEFAULT_CART_ITEMS,
} from "@/data/cartDefaults";
import {
  generateOrderNumber,
  getDeliveryEstimateDate,
  SAVED_ADDRESSES,
} from "@/data/checkoutDefaults";
import { fireConfetti } from "@/lib/confetti";
import { showToast } from "@/lib/toast";
import { useCartStore } from "@/stores/cartStore";

const COUPON_STORAGE_KEY = "axv_coupon_applied";

const INITIAL_CARD = {
  digits: "",
  number: "",
  numberDisplay: "•••• •••• •••• ••••",
  name: "",
  expiry: "",
  cvv: "",
};

export default function Checkout() {
  const storeItems = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);

  const items = storeItems.length > 0 ? storeItems : DEFAULT_CART_ITEMS;
  const couponApplied = useMemo(() => {
    try {
      return localStorage.getItem(COUPON_STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  }, []);

  const summary = useMemo(
    () => calcCartSummary(items, couponApplied),
    [items, couponApplied],
  );

  const deliveryDate = useMemo(() => getDeliveryEstimateDate(), []);

  const [currentStep, setCurrentStep] = useState(1);
  const [orderComplete, setOrderComplete] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [successAddress, setSuccessAddress] = useState("");

  const [addresses, setAddresses] = useState(SAVED_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState(SAVED_ADDRESSES[0].id);
  const [showNewForm, setShowNewForm] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [card, setCard] = useState(INITIAL_CARD);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [upiId, setUpiId] = useState("");
  const [upiVerified, setUpiVerified] = useState(false);
  const [bank, setBank] = useState("State Bank of India (SBI)");

  const selectedAddress = useMemo(
    () => addresses.find((a) => a.id === selectedAddressId) || addresses[0],
    [addresses, selectedAddressId],
  );

  const goToStep = useCallback(
    (step) => {
      if (step > currentStep) {
        if (currentStep === 1 && (!selectedAddress?.name || !selectedAddress?.text)) {
          alert("Please select or add a delivery address");
          return;
        }
        if (currentStep === 2) {
          if (paymentMethod === "card") {
            if (card.digits.length < 15 || card.expiry.length < 5 || card.cvv.length < 3) {
              alert("Please fill out card payment details correctly");
              return;
            }
          } else if (paymentMethod === "upi" && !upiId.includes("@")) {
            alert("Please enter and verify a valid UPI ID");
            return;
          }
        }
      }

      setCurrentStep(step);
      window.scrollTo({ top: 120, behavior: "smooth" });
    },
    [currentStep, selectedAddress, paymentMethod, card, upiId],
  );

  const handleSelectAddress = (id) => {
    setSelectedAddressId(id);
    setShowNewForm(false);
  };

  const handleSaveAddress = (addr) => {
    setAddresses((prev) => [...prev, addr]);
    setSelectedAddressId(addr.id);
    setShowNewForm(false);
  };

  const handleVerifyUpi = () => {
    if (upiId.trim().includes("@")) {
      setUpiVerified(true);
      showToast("UPI ID verified successfully!");
    } else {
      alert("Please enter a valid UPI ID (e.g. name@bank)");
    }
  };

  const shippingReview = selectedAddress ? (
    <>
      <strong>{selectedAddress.name}</strong>
      <br />
      {selectedAddress.text}
      <br />
      Phone: {selectedAddress.phone}
    </>
  ) : null;

  const paymentReview = useMemo(() => {
    if (paymentMethod === "card") {
      const last4 = card.number.replace(/\s/g, "").slice(-4) || "4010";
      return (
        <>
          Credit Card ending in <strong>{last4}</strong>
        </>
      );
    }
    if (paymentMethod === "upi") {
      return (
        <>
          UPI ID: <strong>{upiId}</strong>
        </>
      );
    }
    if (paymentMethod === "net") {
      return (
        <>
          Net Banking: <strong>{bank}</strong>
        </>
      );
    }
    return <strong>Cash on Delivery (COD)</strong>;
  }, [paymentMethod, card.number, upiId, bank]);

  const placeOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      const orderNo = generateOrderNumber();
      const addrShort = `${selectedAddress.name}, ${selectedAddress.text.split(",")[1]?.trim() || "Gurugram"}`;

      setOrderNumber(orderNo);
      setSuccessAddress(addrShort);
      setOrderComplete(true);
      setPlacing(false);

      clearCart();
      localStorage.removeItem(COUPON_STORAGE_KEY);
      fireConfetti();
      window.scrollTo({ top: 120, behavior: "smooth" });
    }, 1800);
  };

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
            <li>
              <Link to="/cart">Shopping Cart</Link>
            </li>
            <li className="bc-sep">
              <i className="bi bi-chevron-right" />
            </li>
            <li className="active">Checkout</li>
          </ul>
        </div>
      </nav>

      <section className="checkout-page-section">
        <div className="container">
          {!orderComplete ? (
            <div className="checkout-layout" id="checkoutPageLayout">
              <div className="checkout-main-content">
                <CheckoutStepper currentStep={currentStep} />

                <form id="checkoutMultiStepForm" onSubmit={(e) => e.preventDefault()}>
                  {currentStep === 1 && (
                    <ShippingStep
                      addresses={addresses}
                      selectedAddressId={selectedAddressId}
                      onSelectAddress={handleSelectAddress}
                      showNewForm={showNewForm}
                      onToggleNewForm={() => setShowNewForm((v) => !v)}
                      onSaveAddress={handleSaveAddress}
                      deliveryDate={deliveryDate}
                      onContinue={() => goToStep(2)}
                    />
                  )}
                  {currentStep === 2 && (
                    <PaymentStep
                      paymentMethod={paymentMethod}
                      onSelectPayment={setPaymentMethod}
                      card={card}
                      setCard={setCard}
                      cardFlipped={cardFlipped}
                      setCardFlipped={setCardFlipped}
                      upiId={upiId}
                      setUpiId={setUpiId}
                      upiVerified={upiVerified}
                      onVerifyUpi={handleVerifyUpi}
                      bank={bank}
                      setBank={setBank}
                      onBack={() => goToStep(1)}
                      onContinue={() => goToStep(3)}
                    />
                  )}
                  {currentStep === 3 && (
                    <ReviewStep
                      shippingReview={shippingReview}
                      paymentReview={paymentReview}
                      placing={placing}
                      onEditStep={goToStep}
                      onPlaceOrder={placeOrder}
                    />
                  )}
                </form>
              </div>

              <CheckoutSummary items={items} summary={summary} />
            </div>
          ) : (
            <OrderSuccess
              orderNumber={orderNumber}
              deliveryDate={deliveryDate}
              addressShort={successAddress}
              totalPaid={summary.total}
            />
          )}
        </div>
      </section>
    </>
  );
}
