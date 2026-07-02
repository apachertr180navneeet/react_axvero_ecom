export default function HomeCampaignSections() {
  return (
    <>
      <section className="special-offers-custom-section reveal">
        <div className="container">
          <div className="special-offers-banner-wrapper">
            <div className="special-offers-bg-partition">
              <div className="bg-part-blue" />
              <div className="bg-part-cream" />
              <div className="bg-part-pink" />
            </div>
            <div className="special-offers-content-container">
              <div className="floating-item-left">
                <div className="shoe-card-white">
                  <img
                    src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&h=300&fit=crop&q=80"
                    alt="Beige Heels"
                    loading="lazy"
                  />
                </div>
                <div className="pill-badge-yellow">75% Off Soon</div>
              </div>
              <div className="center-text-group">
                <span className="coming-soon-tag">COMING SOON</span>
                <h2 className="special-offers-main-heading">Special Offers</h2>
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop&q=80"
                  alt="Red High Heel"
                  className="floating-red-heel"
                  loading="lazy"
                />
              </div>
              <div className="floating-item-right">
                <div className="pill-badge-yellow">75% Off Soon</div>
                <img
                  src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=320&h=320&fit=crop&q=80"
                  alt="Pink Handbag"
                  className="floating-pink-handbag"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="campaign-custom-section reveal">
        <div className="campaign-custom-container">
          <span className="campaign-top-label">SUMMER OUTER WEEK</span>
          <div className="campaign-line-deco">
            <span className="deco-num left-num">10.8</span>
            <div className="deco-line" />
            <span className="deco-num right-num">10.8</span>
          </div>
          <div className="campaign-backdrop-text">70%</div>
          <div className="campaign-body-wrapper">
            <div className="campaign-model-cutout">
              <img
                src="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=800&fit=crop&q=80"
                alt="Summer Outerwear Model"
                loading="lazy"
              />
            </div>
            <div className="campaign-heading-group">
              <span className="heading-sub">Summer</span>
              <h2 className="heading-main">
                OUTER
                <br />
                WEEK
              </h2>
            </div>
          </div>
          <a href="#" className="campaign-shop-btn">
            Shop online <i className="bi bi-arrow-right" />
          </a>
        </div>
      </section>
    </>
  );
}
