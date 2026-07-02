import { useEffect, useState } from "react";
import CorporateToastContainer from "@/components/corporate/CorporateToastContainer";
import PageBreadcrumb from "@/components/corporate/PageBreadcrumb";
import { useCorporateToast } from "@/hooks/useCorporateToast";

const PILLARS = [
  {
    icon: "bi-tree",
    title: "100% GOTS Cotton",
    text: "Organic farming excludes chemical toxins, consumes 85% less water, and safeguards soil biology. All our basics use global organic standards.",
  },
  {
    icon: "bi-people",
    title: "Fair Wage Factories",
    text: "We choose artisans who operate under strict labor guidelines, clean working environments, and fair union-approved wages.",
  },
  {
    icon: "bi-box-seam",
    title: "Zero-Waste Logistics",
    text: "All domestic orders are packed in cornstarch envelopes that dissolve safely within compost systems inside 180 days.",
  },
];

const RECYCLE_BENEFITS = [
  {
    title: "Free Doorstep Pickup",
    text: "We send a courier to collect your parcel directly from your home.",
  },
  {
    title: "15% Reward Coupon",
    text: "Redeemable on any active, non-sale item inside the catalog.",
  },
];

function formatNumber(num) {
  return new Intl.NumberFormat("en-IN").format(num);
}

export default function Sustainability() {
  const [waterSaved, setWaterSaved] = useState(1245670);
  const [bottlesRecycled, setBottlesRecycled] = useState(842120);
  const [treesPlanted, setTreesPlanted] = useState(45900);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { toasts, showToast } = useCorporateToast("green");

  useEffect(() => {
    const waterInterval = setInterval(() => {
      setWaterSaved((prev) => prev + Math.floor(Math.random() * 4) + 2);
    }, 1200);

    const bottlesInterval = setInterval(() => {
      setBottlesRecycled((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 1500);

    const treesInterval = setInterval(() => {
      setTreesPlanted((prev) => prev + 1);
    }, 6000);

    return () => {
      clearInterval(waterInterval);
      clearInterval(bottlesInterval);
      clearInterval(treesInterval);
    };
  }, []);

  const handleRecycleSubmit = (e) => {
    e.preventDefault();
    const applicantName = e.target.recycleName.value;
    setSubmitting(true);

    setTimeout(() => {
      setShowSuccess(true);
      setSubmitting(false);
      showToast(
        `🌿 Courier scheduled! Coupon code email sent successfully to ${applicantName}.`,
      );
    }, 1500);
  };

  const resetRecycleForm = () => {
    setShowSuccess(false);
  };

  return (
    <>
      <PageBreadcrumb label="Sustainability" />

      <section className="sus-hero">
        <div className="sus-hero-pattern" />
        <div className="container position-relative">
          <h1 className="sus-hero-title">Fashion with Purpose</h1>
          <p className="sus-hero-desc">
            We make clothing with an unwavering focus on carbon offsets, ethical workspace wages,
            organic inputs, and circular apparel lifespans.
          </p>
        </div>
      </section>

      <section className="py-5 counter-sec">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="counter-card">
                <div className="counter-val">{formatNumber(waterSaved)}</div>
                <div className="counter-label">Liters of Water Saved</div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="counter-card">
                <div className="counter-val">{formatNumber(bottlesRecycled)}</div>
                <div className="counter-label">Plastic Bottles Recycled</div>
              </div>
            </div>
            <div className="col-lg-4 col-md-12">
              <div className="counter-card">
                <div className="counter-val">{formatNumber(treesPlanted)}</div>
                <div className="counter-label">Trees Planted Globally</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="container py-4">
          <div className="text-center max-width-600 mx-auto mb-5">
            <span
              className="text-success fw-bold uppercase letter-spacing-1 mb-2 d-inline-block"
              style={{ color: "#2e7d32" }}
            >
              OUR PILLARS
            </span>
            <h2 className="h1 fw-bold" style={{ color: "var(--clr-dark)" }}>
              How We Achieve Green Retail
            </h2>
            <p className="text-muted">
              By auditing our supply routes, building circular collection bins, and using clean
              fibers, we&apos;re forging sustainable fashion.
            </p>
          </div>
          <div className="row g-4">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="col-lg-4">
                <div className="pillar-card">
                  <div className="pillar-icon-box">
                    <i className={`bi ${pillar.icon}`} />
                  </div>
                  <h3 className="h5 fw-bold mb-3">{pillar.title}</h3>
                  <p className="text-muted mb-0">{pillar.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-light border-top">
        <div className="container py-4">
          <div className="recycle-box p-4 p-md-5">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <span
                  className="text-success fw-bold uppercase letter-spacing-1 mb-2 d-inline-block"
                  style={{ color: "#2e7d32" }}
                >
                  CIRCULAR INITIATIVE
                </span>
                <h2 className="h2 fw-bold mb-3" style={{ color: "#112a1c" }}>
                  Axvero Recycle & Reward
                </h2>
                <p className="text-muted mb-4">
                  Send us your pre-loved, worn-out garments of any brand. We break them down to
                  reconstruct raw recycled fibers. In exchange, we&apos;ll send you an instant 15%
                  discount coupon for your next purchase and schedule a free courier pick-up!
                </p>
                <div className="d-flex flex-column gap-3">
                  {RECYCLE_BENEFITS.map((benefit) => (
                    <div key={benefit.title} className="d-flex align-items-start gap-3">
                      <i className="bi bi-check-circle-fill text-success fs-5" />
                      <div>
                        <h4 className="h6 fw-bold mb-1">{benefit.title}</h4>
                        <p className="small text-muted mb-0">{benefit.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-lg-6">
                {!showSuccess ? (
                  <div className="recycle-form-card">
                    <h3 className="h5 fw-bold mb-4" style={{ color: "var(--clr-dark)" }}>
                      Schedule a Collection
                    </h3>
                    <form onSubmit={handleRecycleSubmit}>
                      <div className="mb-3">
                        <label
                          htmlFor="recycleName"
                          className="form-label fw-semibold text-muted small"
                        >
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="recycleName"
                          name="recycleName"
                          className="form-control form-control-custom"
                          placeholder="e.g. Navneet Kumar"
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label
                          htmlFor="recycleEmail"
                          className="form-label fw-semibold text-muted small"
                        >
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="recycleEmail"
                          name="recycleEmail"
                          className="form-control form-control-custom"
                          placeholder="name@domain.com"
                          required
                        />
                      </div>
                      <div className="row g-3 mb-4">
                        <div className="col-sm-6">
                          <label
                            htmlFor="recycleCategory"
                            className="form-label fw-semibold text-muted small"
                          >
                            Primary Apparel *
                          </label>
                          <select
                            id="recycleCategory"
                            className="form-select form-select-custom w-100"
                            required
                            defaultValue="Denim / Jeans"
                          >
                            <option value="Denim / Jeans">Denim / Jeans</option>
                            <option value="T-Shirts & Tops">T-Shirts & Tops</option>
                            <option value="Jackets & Coats">Outerwear</option>
                            <option value="Shoes & Sneakers">Footwear</option>
                            <option value="Mixed Knits">Mixed Knits</option>
                          </select>
                        </div>
                        <div className="col-sm-6">
                          <label
                            htmlFor="recycleQty"
                            className="form-label fw-semibold text-muted small"
                          >
                            Approx. Quantity (pcs) *
                          </label>
                          <select
                            id="recycleQty"
                            className="form-select form-select-custom w-100"
                            required
                            defaultValue="1 - 3 pieces"
                          >
                            <option value="1 - 3 pieces">1 - 3 pieces</option>
                            <option value="4 - 7 pieces">4 - 7 pieces</option>
                            <option value="8+ pieces">8+ pieces</option>
                          </select>
                        </div>
                      </div>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn w-100 py-3 fw-bold"
                        style={{
                          background: "#112a1c",
                          color: "#fff",
                          border: "none",
                          borderRadius: "var(--radius-sm)",
                        }}
                      >
                        {submitting ? (
                          <>
                            <span
                              className="spinner-border spinner-border-sm me-2"
                              role="status"
                              aria-hidden="true"
                            />
                            Scheduling Pickup...
                          </>
                        ) : (
                          "Generate Pickup Label"
                        )}
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="recycle-success-card">
                    <i
                      className="bi bi-gift-fill text-success mb-3"
                      style={{ fontSize: "3rem", color: "#8ce09e" }}
                    />
                    <h3 className="h4 fw-bold mb-2">Label Generated!</h3>
                    <p className="small opacity-75">
                      Your scheduled collection reference label has been sent to your email. Please
                      pack your garments and await dispatch instructions.
                    </p>
                    <div className="coupon-badge">AXGREEN15</div>
                    <p className="small opacity-75 mb-4">
                      Use the code above during checkout for <strong>15% OFF</strong> on your next
                      purchase.
                    </p>
                    <button
                      type="button"
                      className="btn btn-cert-download"
                      onClick={resetRecycleForm}
                    >
                      Schedule Another Parcel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CorporateToastContainer toasts={toasts} />
    </>
  );
}
