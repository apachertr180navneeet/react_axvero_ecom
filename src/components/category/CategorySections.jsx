import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  BEST_OUTFITS,
  DRESS_STYLES,
  FEATURED_COLLECTIONS,
  LATEST_COLLECTION,
  NEW_WEEK_PRODUCTS,
} from "@/data/categoryPage";

const NEW_WEEK_IMG =
  "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500&h=660&fit=crop&q=80";

export function LatestCollection() {
  return (
    <section id="latest-collection" className="collection-picks py-5 reveal">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2
            className="section-title h3 mb-0"
            style={{
              textTransform: "lowercase",
              fontFamily: "var(--ff-primary)",
              fontWeight: 700,
              letterSpacing: "-0.5px",
            }}
          >
            latest collection
          </h2>
          <a href="#" className="text-purple fw-semibold">
            View All
          </a>
        </div>
        <div className="collection-grid">
          {LATEST_COLLECTION.map((item) => (
            <div
              key={item.label}
              className={`collection-item collection-item-${item.size}`}
            >
              <img src={item.img} alt={item.label} />
              <div className="collection-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DressStyleSection() {
  return (
    <section className="py-5 reveal">
      <div className="container">
        <div className="dress-style">
          <h2
            className="text-center mb-5"
            style={{ fontFamily: "var(--ff-primary)", fontWeight: 800, letterSpacing: "1px" }}
          >
            BROWSE BY DRESS STYLE
          </h2>
          <div className="style-grid">
            {DRESS_STYLES.map((style) => (
              <div
                key={style.label}
                className={`style-card${style.wide ? " style-card-wide" : ""}`}
              >
                <img src={style.img} alt={style.label} />
                <div className="style-overlay" />
                <span className="style-label">{style.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function NewWeekCard() {
  return (
    <div className="must-have-card">
      <div className="must-have-img-wrapper">
        <button type="button" className="must-have-wishlist wishlist-btn" aria-label="Wishlist">
          <i className="bi bi-heart" />
        </button>
        <img src={NEW_WEEK_IMG} alt="Cotton Flannel Shirt" loading="lazy" />
      </div>
      <div className="must-have-info">
        <span className="must-have-tag">Just In</span>
        <h3 className="must-have-title">
          <a href="#">Cotton Flannel Shirt</a>
        </h3>
        <p className="must-have-brand">Regular Woodland</p>
        <div className="must-have-price-box">
          <span className="price-current">Rs 800</span>
          <span className="price-old">Rs 1200</span>
        </div>
      </div>
    </div>
  );
}

export function NewThisWeek() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="products-section new-this-week py-5 reveal">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div className="d-flex align-items-center gap-3">
            <h2 className="must-have-section-title" style={{ textTransform: "uppercase" }}>
              New This Week
            </h2>
          </div>
          <div className="d-flex gap-2">
            <button type="button" className="must-have-nav-btn prev" onClick={scrollPrev}>
              <i className="bi bi-chevron-left" />
            </button>
            <button type="button" className="must-have-nav-btn next" onClick={scrollNext}>
              <i className="bi bi-chevron-right" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef} id="newWeekCarousel">
          <div className="d-flex">
            <div className="shrink-0 w-100 min-w-0">
              <div className="row g-4">
                {NEW_WEEK_PRODUCTS.map((id) => (
                  <div key={id} className="col-6 col-lg-3">
                    <NewWeekCard />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BestOutfitSection() {
  return (
    <section className="best-outfit py-5 reveal">
      <div className="container">
        <h2
          className="text-center mb-5"
          style={{ fontFamily: "var(--ff-primary)", fontWeight: 800, letterSpacing: "1px" }}
        >
          BEST OUTFIT FOR YOUR HAPPINESS
        </h2>
        <div className="row g-4">
          {BEST_OUTFITS.map((item) => (
            <div key={item.title} className="col-6 col-md-3">
              <div className="outfit-card flex-column">
                <div className="outfit-card-img" style={{ flex: "0 0 auto", height: 320, width: "100%" }}>
                  <img
                    src={item.img}
                    alt={item.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="outfit-card-body p-3">
                  <span
                    className="badge-tag btn btn-axvero btn-axvero-primary py-1 px-2"
                    style={{ fontSize: "0.75rem" }}
                  >
                    New
                  </span>
                  <h4 className="mb-1" style={{ fontSize: "0.95rem" }}>
                    {item.title}
                  </h4>
                  <p className="mb-2 text-muted" style={{ fontSize: "0.8rem" }}>
                    {item.subtitle}
                  </p>
                  <div
                    className="price mb-0"
                    style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--clr-primary)" }}
                  >
                    {item.price}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PaydaySaleSection() {
  return (
    <section className="py-5 reveal">
      <div className="container">
        <div
          className="row g-0 rounded-4 overflow-hidden"
          style={{ background: "#e2e2e2", minHeight: 400, boxShadow: "var(--shadow-md)" }}
        >
          <div className="col-md-6 position-relative d-none d-md-block">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=600&fit=crop&q=80"
              alt="Payday Sale Models"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div
            className="col-md-6 d-flex flex-column justify-content-center p-5 text-dark"
            style={{ background: "#f1f1f1" }}
          >
            <span
              className="text-uppercase fw-bold text-muted mb-2"
              style={{ fontSize: "0.9rem", letterSpacing: "2px" }}
            >
              Limited Offer
            </span>
            <h2
              className="display-5 fw-bold mb-3"
              style={{ lineHeight: 1.1, letterSpacing: "-1px", fontFamily: "var(--ff-primary)" }}
            >
              PAYDAY
              <br />
              SALE NOW
            </h2>
            <p className="mb-4 text-muted" style={{ fontSize: "1.05rem" }}>
              Spend minimum Rs 1500 & get 30% off on all new arrivals and selected items.
            </p>
            <div>
              <a href="#" className="btn btn-axvero btn-axvero-primary px-5 py-3 fw-semibold">
                Shop Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function VideoSection() {
  return (
    <section className="video-section my-5 reveal">
      <div className="video-bg">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&h=900&fit=crop&q=80"
          alt="Video Background"
        />
      </div>
      <div className="video-overlay" />
      <div className="video-content">
        <button type="button" className="video-play-btn" aria-label="Play video">
          <i className="bi bi-play-fill" />
        </button>
        <h3>Our Featured Collections</h3>
        <p>Watch the season campaign presentation</p>
      </div>
    </section>
  );
}

export function FeaturedCollections() {
  return (
    <section className="featured-collections py-5 reveal">
      <div className="container">
        <h2
          className="text-center mb-5"
          style={{ fontFamily: "var(--ff-primary)", fontWeight: 800, letterSpacing: "1px" }}
        >
          Our Featured Collections
        </h2>
        <div className="featured-collection-grid">
          {FEATURED_COLLECTIONS.map((item) => (
            <div
              key={item.title}
              className={`collection-card${item.tall ? " feat-col-item-tall" : " feat-col-item-sm"}`}
            >
              <img src={item.img} alt={item.title} />
              <div className="collection-card-overlay" />
              <div className="collection-card-body">
                <h5>{item.title}</h5>
                <p>{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
