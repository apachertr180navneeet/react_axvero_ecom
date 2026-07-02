const newCollectionCards = [
  {
    bg: "bg-light-grey",
    badge: "discount-blue",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&h=660&fit=crop&q=80",
    title: "Boxy Tropical Floral Shirt",
    curr: "$ 25.99",
    orig: "$ 45.99",
  },
  {
    bg: "bg-red",
    badge: "discount-white",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=660&fit=crop&q=80",
    title: "Siped Flip Top",
    curr: "$ 17.99",
    orig: "$ 45.99",
  },
  {
    bg: "bg-dark-grey",
    badge: "discount-white",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=660&fit=crop&q=80",
    title: "Loose Fit Sweatshirt",
    curr: "$ 109.99",
    orig: "$ 289.99",
  },
];

const highlights = [
  "https://images.unsplash.com/photo-1549064492-c7e3b7db0fa2?w=400&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=600&fit=crop&q=80",
];

function StarRating() {
  return (
    <div className="new-col-rating">
      {[1, 2, 3, 4].map((n) => (
        <span key={n} className="rating-dot filled">
          ★
        </span>
      ))}
      <span className="rating-dot">★</span>
    </div>
  );
}

export default function HomeMiddleSections() {
  return (
    <>
      <section className="latest-banner-deck reveal">
        <div className="container d-flex flex-column align-items-center">
          <div className="deck-container">
            <div className="deck-card card-back-1" />
            <div className="deck-card card-back-2" />
            <div className="deck-card card-front">
              <div className="deck-card-content">
                <div className="deck-product-img">
                  <img
                    src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=660&fit=crop&q=80"
                    alt="Skyline Tee"
                  />
                </div>
                <div className="deck-product-details">
                  <h3 className="deck-product-title">&ldquo;Skyline Tee</h3>
                  <p className="deck-product-desc">
                    Unwind in style with Lazy Head T-shirts – comfort meets cool.
                  </p>
                  <div className="deck-product-price">₹1999</div>
                </div>
              </div>
            </div>
          </div>
          <div className="deck-bottom-wrapper">
            <h2 className="deck-giant-text">LATEST</h2>
            <a href="#" className="deck-btn-getnow">
              Get Now
            </a>
          </div>
        </div>
      </section>

      <section className="new-collection-custom-section reveal">
        <div className="container-fluid px-3 px-lg-5">
          <div className="new-col-header">
            <div className="new-col-header-left">
              <h2 className="new-col-section-title">New Collection</h2>
            </div>
            <div className="new-col-header-right">
              <a href="#" className="new-col-all-collections-btn">
                All Collections
              </a>
            </div>
          </div>
          <div className="new-col-grid">
            {newCollectionCards.map((card) => (
              <div key={card.title} className={`new-col-card ${card.bg}`}>
                <div className="new-col-card-inner">
                  <span className={`new-col-discount-badge ${card.badge}`}>-10%</span>
                  <div className="new-col-img-box">
                    <img src={card.image} alt={card.title} />
                  </div>
                  <div className="new-col-info-box">
                    <div className="new-col-text-side">
                      <h3 className="new-col-title">{card.title}</h3>
                      <div className="new-col-price-rating">
                        <div className="new-col-price">
                          <span className="curr-price">{card.curr}</span>
                          <span className="orig-price">{card.orig}</span>
                        </div>
                        <StarRating />
                      </div>
                    </div>
                    <button type="button" className="new-col-plus-btn add-cart-btn" aria-label="Add to Cart">
                      <i className="bi bi-plus-lg" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="offer-banner-custom reveal">
        <div className="container-fluid px-3 px-lg-5">
          <div className="offer-layout-row">
            <div className="offer-images-left-side">
              <div className="offer-img-float">
                <img
                  src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=360&h=420&fit=crop&q=80"
                  alt="Purple Top"
                  loading="lazy"
                />
              </div>
              <div className="offer-img-float">
                <img
                  src="https://images.unsplash.com/photo-1501908731398-29119d8549a1?w=360&h=420&fit=crop&q=80"
                  alt="Black Strappy Top"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="offer-center-side">
              <h2 className="offer-center-title">Get 50% Off</h2>
              <p className="offer-center-subtitle">
                for all new product purchases
                <br />
                min. purchase Rp. 350.000
              </p>
              <a href="#" className="offer-center-btn">
                SHOP NOW
              </a>
            </div>
            <div className="offer-images-right-side">
              {[
                "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=360&h=420&fit=crop&q=80",
                "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=360&h=420&fit=crop&q=80",
                "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=360&h=420&fit=crop&q=80",
              ].map((src, i) => (
                <div key={i} className="offer-img-float">
                  <img src={src} alt="" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="highlights-custom-section reveal">
        <div className="container-fluid px-3 px-lg-5">
          <div className="highlights-custom-header">
            <span className="highlights-sparkle">✳</span>
            <h2 className="highlights-custom-title">Product Highlights</h2>
            <p className="highlights-custom-subtitle">
              Discover the perfect outfit that speaks to your unique style.
            </p>
          </div>
          <div className="highlights-arch-row">
            {highlights.map((src, i) => (
              <div key={i} className={`arch-card arch-card-${i + 1}`}>
                <img src={src} alt={`Style highlight ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
