import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SaleDealCard from "@/components/flash-sale/SaleDealCard";
import SaleToastContainer from "@/components/flash-sale/SaleToastContainer";
import {
  DEALS_DATABASE,
  getCountdownParts,
  SALE_CATEGORIES,
  SALE_SLOTS,
} from "@/data/flashSaleDeals";
import { useSaleToast } from "@/hooks/useSaleToast";

function LightningGraphic() {
  return (
    <svg
      width="280"
      height="280"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: "drop-shadow(0 0 20px rgba(168, 85, 240, 0.45))" }}
      aria-hidden="true"
    >
      <circle
        cx="100"
        cy="100"
        r="80"
        stroke="#6A0DAD"
        strokeWidth="4"
        strokeDasharray="10 6"
        opacity="0.6"
      />
      <circle cx="100" cy="100" r="70" stroke="#A855F0" strokeWidth="8" />
      <path d="M115 40L75 110H105L85 165L135 95H105L115 40Z" fill="url(#boltGrad)" />
      <defs>
        <linearGradient
          id="boltGrad"
          x1="75"
          y1="40"
          x2="135"
          y2="165"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF3E6C" />
          <stop offset="100%" stopColor="#A855F0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function deepCloneDeals() {
  return JSON.parse(JSON.stringify(DEALS_DATABASE));
}

export default function FlashSale() {
  const { toasts, showToast } = useSaleToast();
  const [deals, setDeals] = useState(deepCloneDeals);
  const [activeSlot, setActiveSlot] = useState("active");
  const [activeCategory, setActiveCategory] = useState("All");
  const [shopperCount, setShopperCount] = useState(142);
  const [countdown, setCountdown] = useState(() => getCountdownParts("active"));
  const [claimedIds, setClaimedIds] = useState(() => {
    const ids = new Set();
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key?.startsWith("claimed_")) ids.add(key.replace("claimed_", ""));
    }
    return ids;
  });
  const [notifiedIds, setNotifiedIds] = useState(() => {
    const ids = new Set();
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key?.startsWith("notify_")) ids.add(key.replace("notify_", ""));
    }
    return ids;
  });

  const countdownLabel =
    activeSlot === "ended"
      ? "Deal Closed"
      : activeSlot.startsWith("upcoming")
        ? "Starts In:"
        : "Ending In:";

  const filteredProducts = useMemo(() => {
    let products = deals[activeSlot] || [];
    if (activeCategory !== "All") {
      products = products.filter((p) => p.category === activeCategory);
    }
    return products;
  }, [deals, activeSlot, activeCategory]);

  const switchSlot = (slotId) => {
    setActiveSlot(slotId);
    if (slotId === "ended") {
      setCountdown({ hours: "00", mins: "00", secs: "00" });
    } else {
      setCountdown(getCountdownParts(slotId));
    }
  };

  const claimDeal = useCallback(
    (product) => {
      if (claimedIds.has(product.id)) return;

      sessionStorage.setItem(`claimed_${product.id}`, "true");
      setClaimedIds((prev) => new Set(prev).add(product.id));

      setDeals((prev) => {
        const next = { ...prev };
        const list = [...next.active];
        const idx = list.findIndex((p) => p.id === product.id);
        if (idx === -1) return prev;

        const item = { ...list[idx] };
        if (item.stockLeft > 0) {
          item.stockLeft -= 1;
          item.claimedPercent = Math.min(
            99,
            Math.floor(item.claimedPercent + (100 - item.claimedPercent) / 2),
          );
        }
        if (item.stockLeft === 1) item.urgencyText = "ONLY 1 LEFT";
        if (item.stockLeft === 0) item.urgencyText = "";

        list[idx] = item;
        next.active = list;
        return next;
      });

      showToast(
        `🎉 Deal Claimed! <strong>${product.title}</strong> has been successfully claimed and reserved in your cart.`,
        "success",
      );
    },
    [claimedIds, showToast],
  );

  const setReminder = useCallback(
    (product) => {
      if (notifiedIds.has(product.id)) return;

      sessionStorage.setItem(`notify_${product.id}`, "true");
      setNotifiedIds((prev) => new Set(prev).add(product.id));

      showToast(
        `🔔 Reminder Set! We will send you an alert notification when <strong>${product.title}</strong> becomes active.`,
        "info",
      );
    },
    [notifiedIds, showToast],
  );

  useEffect(() => {
    const tick = () => {
      if (activeSlot !== "ended") {
        setCountdown(getCountdownParts(activeSlot));
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [activeSlot]);

  useEffect(() => {
    const id = setInterval(() => {
      setShopperCount((count) => {
        const delta = Math.floor(Math.random() * 7) - 3;
        return Math.max(120, Math.min(180, count + delta));
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        showToast(
          "💡 Pro tip: Switch tabs between Ended, Active, and Upcoming deals to shop all slots!",
          "info",
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showToast]);

  const upcomingTimer = countdown.diffStr || "Calculating...";

  return (
    <>
      <div className="category-breadcrumb py-3 bg-light border-bottom">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol
              className="breadcrumb mb-0"
              style={{ fontFamily: "var(--ff-primary)", fontSize: "0.9rem" }}
            >
              <li className="breadcrumb-item">
                <Link to="/" className="text-muted">
                  Home
                </Link>
              </li>
              <li className="breadcrumb-item active text-purple fw-semibold" aria-current="page">
                Flash Sale
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <section className="py-5 bg-white">
        <div className="container">
          <div className="sale-hero mb-5">
            <div className="sale-hero-pattern" />
            <div className="row align-items-center g-4 position-relative">
              <div className="col-lg-7 text-start">
                <span className="sale-hero-tag mb-3">
                  <i className="bi bi-lightning-fill" /> FLASH DEALS
                </span>
                <h1 className="sale-hero-title mb-3">Lightning Sale is Live!</h1>
                <p className="sale-hero-desc mb-4">
                  Snatch premium luxury &amp; streetwear brands at record-breaking discount levels.
                  Quantities are strictly limited. Deals expire when the timer hits zero!
                </p>

                <div className="d-flex flex-wrap gap-4 align-items-center">
                  <div
                    className="sale-countdown-container"
                    style={{ opacity: activeSlot === "ended" ? 0.6 : 1 }}
                  >
                    <span className="countdown-label">{countdownLabel}</span>
                    <div className="countdown-timer">
                      <div className="countdown-part">{countdown.hours}</div>
                      <div className="countdown-sep">:</div>
                      <div className="countdown-part">{countdown.mins}</div>
                      <div className="countdown-sep">:</div>
                      <div className="countdown-part">{countdown.secs}</div>
                    </div>
                  </div>

                  <div className="sale-shoppers-counter">
                    <i className="bi bi-people-fill text-success" />{" "}
                    <span className="fw-semibold">{shopperCount}</span> shoppers claiming deals
                    right now!
                  </div>
                </div>
              </div>
              <div className="col-lg-5 d-none d-lg-block text-end">
                <LightningGraphic />
              </div>
            </div>
          </div>

          <div className="sale-slots-container mb-5">
            <div className="sale-slots-row">
              {SALE_SLOTS.map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  className={`sale-slot-pill ${activeSlot === slot.id ? "active" : ""}`}
                  data-slot={slot.id}
                  onClick={() => switchSlot(slot.id)}
                >
                  <span className="sale-slot-time">{slot.time}</span>
                  <span className="sale-slot-status">
                    <span
                      className={`status-dot ${slot.id === "active" ? "active-dot" : ""}`}
                    />
                    {slot.id === "active" ? "Active Now" : slot.status}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-4 mb-4">
            <div className="sale-cat-pills">
              {SALE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`sale-cat-pill ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="text-muted fw-semibold" style={{ fontSize: "0.9rem" }}>
              Showing {filteredProducts.length} deal{filteredProducts.length !== 1 ? "s" : ""}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="sale-grid">
              {filteredProducts.map((product) => (
                <SaleDealCard
                  key={product.id}
                  product={product}
                  slot={activeSlot}
                  isClaimed={claimedIds.has(product.id)}
                  isNotified={notifiedIds.has(product.id)}
                  upcomingTimer={upcomingTimer}
                  onClaim={claimDeal}
                  onNotify={setReminder}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <i className="bi bi-lightning-slash text-muted" style={{ fontSize: "4rem" }} />
              <h3 className="mt-3 fw-bold text-dark">No deals match this category</h3>
              <p className="text-muted">
                Try selecting a different filter pill or exploring another time slot.
              </p>
            </div>
          )}
        </div>
      </section>

      <SaleToastContainer toasts={toasts} />
    </>
  );
}
