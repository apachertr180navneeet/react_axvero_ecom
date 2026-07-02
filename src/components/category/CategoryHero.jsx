import { CATEGORY_HERO_BG, HERO_PRODUCT_CARDS } from "@/data/categoryPage";

function HeroProductCard({ card }) {
  const imageCol = (
    <div className="col-5">
      <div className="category-product-card-img-box">
        <img src={card.img} alt={card.alt} />
      </div>
    </div>
  );
  const textCol = (
    <div className="col-7">
      <div className="category-product-card-body text-start">
        <h4 className="category-product-card-title">{card.title}</h4>
        <p className="category-product-card-price">{card.price}</p>
        <a href="#latest-collection" className="category-product-card-link">
          SHOP NOW
        </a>
      </div>
    </div>
  );

  return (
    <div className="category-product-row-card">
      <div className="row g-0 align-items-stretch w-100 h-100">
        {card.imageFirst ? (
          <>
            {imageCol}
            {textCol}
          </>
        ) : (
          <>
            {textCol}
            {imageCol}
          </>
        )}
      </div>
    </div>
  );
}

export default function CategoryHero() {
  const scrollToCollection = () => {
    document.getElementById("latest-collection")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="category-hero-fullscreen">
      <div className="category-hero-bg-wrapper">
        <img src={CATEGORY_HERO_BG} alt="Fashion Model Background" className="category-hero-bg-img" />
        <div className="category-hero-bg-overlay" />
      </div>

      <div className="container position-relative z-3">
        <div className="row align-items-center min-vh-80 py-5">
          <div className="col-lg-7 text-white mb-5 mb-lg-0 text-start">
            <span className="category-hero-subtitle">MADE IN INDIA, DEDICATED TO INDIA</span>
            <h1 className="category-hero-main-title mt-2 mb-4">
              DISCOVER THE ART OF
              <br />
              DRESSING UP
            </h1>
          </div>
          <div className="col-lg-5">
            <div className="d-flex flex-column gap-4 align-items-center align-items-lg-end">
              {HERO_PRODUCT_CARDS.map((card) => (
                <HeroProductCard key={card.id} card={card} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="category-hero-scroll-down border-0 bg-transparent"
        onClick={scrollToCollection}
        aria-label="Scroll to collection"
      >
        <i className="bi bi-chevron-down text-white fs-3" />
      </button>
    </section>
  );
}
