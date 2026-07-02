import { useTabSlider } from "@/hooks/useTabSlider";

const menFootwear = [
  "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=600&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop&q=80",
];

const womenFootwear = [
  "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1554735490-5974588cbc4f?w=600&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1554735490-5974588cbc4f?w=600&h=600&fit=crop&q=80",
];

function FootwearCard({ image, category, hidden = false }) {
  const title =
    category === "men" ? "Running shoes for men" : "Running shoes for women";
  return (
    <div
      className={`footwear-product-card footwear-${category}-item`}
      style={hidden ? { display: "none" } : undefined}
    >
      <div className="footwear-card-img-wrapper">
        <img src={image} alt={title} loading="lazy" />
      </div>
      <div className="footwear-card-details">
        <h3 className="footwear-card-title">{title}</h3>
        <span className="footwear-card-price">Rs 2299</span>
      </div>
    </div>
  );
}

export default function FootwearSection() {
  const { trackRef, category, switchCategory, prev, next, canPrev, canNext } = useTabSlider({
    cardSelector: ".footwear-product-card",
    getCategoryClass: (cat) => `footwear-${cat}-item`,
  });

  return (
    <section className="footwear-custom-section reveal">
      <div className="container-fluid px-4 px-md-5">
        <div className="footwear-custom-header">
          <div className="footwear-title-area">
            <h2 className="footwear-title-main">Featured Footwear</h2>
            <a href="#" className="footwear-view-all">
              View All
            </a>
          </div>
          <div className="footwear-nav-arrows">
            <button
              type="button"
              className="footwear-nav-arrow prev"
              aria-label="Previous"
              onClick={prev}
              style={{ opacity: canPrev ? 1 : 0.5, pointerEvents: canPrev ? "auto" : "none" }}
            >
              <i className="bi bi-chevron-left" />
            </button>
            <button
              type="button"
              className="footwear-nav-arrow next"
              aria-label="Next"
              onClick={next}
              style={{ opacity: canNext ? 1 : 0.5, pointerEvents: canNext ? "auto" : "none" }}
            >
              <i className="bi bi-chevron-right" />
            </button>
          </div>
        </div>

        <div className="footwear-layout-container">
          <div className="footwear-sidebar-tabs">
            {["men", "women"].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`footwear-tab-btn ${category === cat ? "active" : ""}`}
                onClick={() => switchCategory(cat)}
              >
                {cat === "men" ? "Men" : "Women"}
              </button>
            ))}
          </div>

          <div className="footwear-slider-wrapper">
            <div className="footwear-products-track" ref={trackRef}>
              {menFootwear.map((img, i) => (
                <FootwearCard key={`m-${i}`} image={img} category="men" />
              ))}
              {womenFootwear.map((img, i) => (
                <FootwearCard key={`w-${i}`} image={img} category="women" hidden />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
