import { Link } from "react-router-dom";

const categories = [
  { slug: "Westernwear", title: "Westernwear", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop&q=80" },
  { slug: "Indianwear", title: "Indianwear", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=800&fit=crop&q=80" },
  { slug: "Mens", title: "Mens", image: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=600&h=800&fit=crop&q=80" },
  { slug: "Kids", title: "Kids", image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&h=800&fit=crop&q=80" },
  { slug: "Women", title: "Women", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop&q=80" },
  { slug: "Footwear", title: "Footwear", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=800&fit=crop&q=80" },
  { slug: "Bags", title: "Bags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=800&fit=crop&q=80" },
];

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center hero-content">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="hero-badge">
              <i className="bi bi-stars" /> New Season 2026
            </div>
            <h1 className="hero-title">
              New <span>Fashion</span>
            </h1>
            <p className="hero-desc">
              Discover the latest trends and elevate your wardrobe with our curated collection of
              premium fashion essentials.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <a href="#" className="btn btn-axvero btn-axvero-primary btn-lg px-5">
                <i className="bi bi-bag-check me-2" />
                Shop Now
              </a>
              <a href="#" className="btn btn-axvero btn-axvero-outline btn-lg px-4">
                Explore <i className="bi bi-arrow-right ms-2" />
              </a>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <h3>12K+</h3>
                <p>Products</p>
              </div>
              <div className="hero-stat">
                <h3>50K+</h3>
                <p>Happy Customers</p>
              </div>
              <div className="hero-stat">
                <h3>200+</h3>
                <p>Brands</p>
              </div>
            </div>
          </div>
          <div className="col-lg-6 hero-image-col">
            <div className="floating-card floating-card-1">
              <img
                src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=100&h=100&fit=crop&q=80"
                alt="Product"
                className="floating-card-img"
                loading="lazy"
              />
              <div className="floating-card-info">
                <h6>Bomber Jacket</h6>
                <p className="price-tag">$89.00</p>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&h=1000&fit=crop&q=80"
              alt="Fashion Model in Blue Dress"
              className="hero-model-img"
              loading="eager"
            />
            <div className="floating-card floating-card-2">
              <img
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=100&h=100&fit=crop&q=80"
                alt="Product"
                className="floating-card-img"
                loading="lazy"
              />
              <div className="floating-card-info">
                <h6>Running Shoes</h6>
                <p className="price-tag">$129.00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PremiumCategories() {
  return (
    <section className="home-premium-categories reveal">
      <div className="container-fluid px-3 px-lg-5">
        <div className="categories-flex-row">
          {categories.map((cat) => (
            <div key={cat.slug} className="category-flex-item">
              <Link to={`/category/${cat.slug}`} className="d-block text-decoration-none">
                <div className="premium-cat-card">
                  <img src={cat.image} alt={cat.title} loading="lazy" />
                  <div className="premium-cat-overlay">
                    <h3 className="premium-cat-title">{cat.title}</h3>
                    <span className="premium-cat-btn d-inline-block">Shop Now</span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
