import { useTabSlider } from "@/hooks/useTabSlider";

const menProducts = [
  {
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&h=450&fit=crop&q=80",
    title: "Cotton cable Shirt",
    desc: "You work hard, your clothes should represent that",
  },
  {
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&h=450&fit=crop&q=80",
    title: "Cotton cable Shirt",
    desc: "You work hard, your clothes should represent that",
  },
  {
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&h=450&fit=crop&q=80",
    title: "Cotton cable Shirt",
    desc: "You work hard, your clothes should represent that",
  },
  {
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&h=450&fit=crop&q=80",
    title: "Cotton cable Shirt",
    desc: "You work hard, your clothes should represent that",
  },
];

const womenProducts = [
  {
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=450&fit=crop&q=80",
    title: "Linen Summer Dress",
    desc: "Light, breathable, and designed for effortless warm-weather style",
  },
  {
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=450&fit=crop&q=80",
    title: "Knit Crop Top",
    desc: "Comfort meets elegance with our premium textured knit essentials",
  },
  {
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=450&fit=crop&q=80",
    title: "Casual Linen Set",
    desc: "Embrace natural fabrics designed to move gracefully with you",
  },
  {
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&h=450&fit=crop&q=80",
    title: "Classic Denim Jacket",
    desc: "A timeless layering piece crafted from organic vintage cotton",
  },
];

export default function TrendingSection() {
  const { trackRef, category, switchCategory, prev, next, canPrev, canNext } = useTabSlider({
    cardSelector: ".trending-product-card",
    getCategoryClass: (cat) => `${cat}-item`,
  });

  return (
    <section className="trending-section reveal">
      <div className="container-fluid px-4 px-md-5">
        <div className="trending-custom-header">
          <div className="trending-title-area">
            <h2 className="trending-title-main">Trending Now</h2>
            <a href="#" className="trending-view-all">
              View All
            </a>
          </div>
          <div className="trending-nav-arrows">
            <button
              type="button"
              className="trending-nav-arrow prev"
              aria-label="Previous"
              onClick={prev}
              style={{ opacity: canPrev ? 1 : 0.5, pointerEvents: canPrev ? "auto" : "none" }}
            >
              <i className="bi bi-chevron-left" />
            </button>
            <button
              type="button"
              className="trending-nav-arrow next"
              aria-label="Next"
              onClick={next}
              style={{ opacity: canNext ? 1 : 0.5, pointerEvents: canNext ? "auto" : "none" }}
            >
              <i className="bi bi-chevron-right" />
            </button>
          </div>
        </div>

        <div className="trending-layout-container">
          <div className="trending-sidebar-tabs">
            {["men", "women"].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`trending-tab-btn ${category === cat ? "active" : ""}`}
                onClick={() => switchCategory(cat)}
              >
                {cat === "men" ? "Men" : "Women"}
              </button>
            ))}
          </div>

          <div className="trending-slider-wrapper">
            <div className="trending-products-track" ref={trackRef}>
              {menProducts.map((p, i) => (
                <div key={`m-${i}`} className="trending-product-card men-item">
                  <div className="trending-card-img-wrapper">
                    <img src={p.image} alt={p.title} loading="lazy" />
                  </div>
                  <h3 className="trending-card-title">{p.title}</h3>
                  <p className="trending-card-desc">{p.desc}</p>
                  <a href="#" className="trending-card-shop-now">
                    Shop Now
                  </a>
                </div>
              ))}
              {womenProducts.map((p, i) => (
                <div
                  key={`w-${i}`}
                  className="trending-product-card women-item"
                  style={{ display: "none" }}
                >
                  <div className="trending-card-img-wrapper">
                    <img src={p.image} alt={p.title} loading="lazy" />
                  </div>
                  <h3 className="trending-card-title">{p.title}</h3>
                  <p className="trending-card-desc">{p.desc}</p>
                  <a href="#" className="trending-card-shop-now">
                    Shop Now
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
