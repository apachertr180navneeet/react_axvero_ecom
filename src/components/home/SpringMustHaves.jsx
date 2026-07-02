import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

const PRODUCT_IMG =
  "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?w=500&h=660&fit=crop&q=80";

const slides = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
];

function MustHaveCard({ id, onWishlist }) {
  return (
    <div className="must-have-card">
      <div className="must-have-img-wrapper">
        <button
          type="button"
          className="must-have-wishlist wishlist-btn"
          aria-label="Wishlist"
          onClick={() => onWishlist(id)}
        >
          <i className="bi bi-heart" />
        </button>
        <img src={PRODUCT_IMG} alt="Cotton cable Shirt" loading="lazy" />
      </div>
      <div className="must-have-info">
        <span className="must-have-tag">Just In</span>
        <h3 className="must-have-title">
          <a href="#">Cotton cable Shirt</a>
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

export default function SpringMustHaves() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const [_wishlist, setWishlist] = useState(new Set());

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();
  }, [emblaApi]);

  return (
    <section className="products-section must-haves-section reveal">
      <div className="container-fluid px-3 px-lg-5">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div className="d-flex align-items-center gap-3">
            <h2 className="must-have-section-title">THE SPRING MUST-HAVES</h2>
            <a href="#" className="must-have-view-all">
              View All
            </a>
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

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="d-flex">
            {slides.map((group, slideIdx) => (
              <div key={slideIdx} className="shrink-0 w-100 min-w-0">
                <div className="row g-4">
                  {group.map((id) => (
                    <div key={id} className="col-6 col-lg-3">
                      <MustHaveCard id={id} onWishlist={toggleWishlist} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
