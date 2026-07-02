import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FeaturedBrandCard, BrandCardItem } from "@/components/brands/BrandCards";
import {
  ALPHABET,
  BRAND_CATEGORIES,
  BRANDS_BY_LETTER,
  clearBrandHistory,
  FEATURED_BRANDS,
  loadBrandHistory,
  TRENDING_BRANDS,
  trackBrandView,
} from "@/data/brands";

function matchesFilter(item, category, search) {
  const matchesCat = category === "All" || item.category === category;
  const name = (item.name || item.title || "").toLowerCase();
  const matchesSearch = !search || name.includes(search);
  return matchesCat && matchesSearch;
}

export default function Brands() {
  const searchRef = useRef(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLetter, setActiveLetter] = useState("");
  const [history, setHistory] = useState(loadBrandHistory);

  const searchLower = search.toLowerCase().trim();

  const filteredFeatured = useMemo(
    () =>
      FEATURED_BRANDS.filter((b) => {
        const matchesCat = activeCategory === "All" || b.category === activeCategory;
        const matchesSearch =
          !searchLower ||
          b.title.toLowerCase().includes(searchLower) ||
          b.name.toLowerCase().includes(searchLower);
        return matchesCat && matchesSearch;
      }),
    [activeCategory, searchLower],
  );

  const filteredByLetter = useMemo(() => {
    const result = {};
    Object.entries(BRANDS_BY_LETTER).forEach(([letter, brands]) => {
      const visible = brands.filter((b) => matchesFilter(b, activeCategory, searchLower));
      if (visible.length) result[letter] = visible;
    });
    return result;
  }, [activeCategory, searchLower]);

  const enabledLetters = useMemo(() => new Set(Object.keys(filteredByLetter)), [filteredByLetter]);

  const isEmpty =
    filteredFeatured.length === 0 && Object.keys(filteredByLetter).length === 0;

  const handleTrack = useCallback((name) => {
    setHistory(trackBrandView(name));
  }, []);

  const triggerSearch = (brandName) => {
    setSearch(brandName);
  };

  const scrollToLetter = (letter, e) => {
    e.preventDefault();
    if (!enabledLetters.has(letter)) return;
    const target = document.getElementById(`letter-${letter}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveLetter(letter);
    }
  };

  const handleClearHistory = () => {
    clearBrandHistory();
    setHistory([]);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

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
                All Brands
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <section className="py-5 bg-white">
        <div className="container brands-container">
          <div className="brands-hero text-center mb-5">
            <div className="brands-hero-pattern" />
            <h1 className="brands-hero-title mb-3">Discover Top Brands</h1>
            <p className="brands-hero-desc mx-auto mb-4">
              Explore 500+ top brands in clothing, footwear, beauty, electronics &amp; home
              decor.
            </p>

            <div className="brands-search-wrapper mb-4">
              <i className="bi bi-search brands-search-icon" />
              <input
                ref={searchRef}
                type="text"
                id="brandSearch"
                className="brands-search-control"
                placeholder="Search for your favorite brand..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="brands-trending-chips-wrapper">
              <span className="brands-trending-label">Trending:</span>
              {TRENDING_BRANDS.map((brand) => (
                <a
                  key={brand}
                  href="#"
                  className="brand-chip-link"
                  onClick={(e) => {
                    e.preventDefault();
                    triggerSearch(brand);
                  }}
                >
                  {brand}
                </a>
              ))}
            </div>
          </div>

          <div className="brand-filter-nav mb-5">
            <div className="brand-cat-pills">
              {BRAND_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`brand-cat-pill ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="brand-alphabet-nav" id="alphabetNav">
              {ALPHABET.map((letter) => (
                <a
                  key={letter}
                  href={`#letter-${letter}`}
                  className={`brand-letter-link ${!enabledLetters.has(letter) ? "disabled" : ""} ${activeLetter === letter ? "active" : ""}`}
                  data-letter={letter}
                  onClick={(e) => scrollToLetter(letter, e)}
                >
                  {letter}
                </a>
              ))}
            </div>
          </div>

          {!isEmpty && filteredFeatured.length > 0 && (
            <div className="mb-5 text-start" id="featuredSection">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="h3 fw-bold mb-0" style={{ color: "#1a1a2e" }}>
                  Featured Brands
                </h2>
                <a href="#letter-A" className="text-purple fw-semibold text-decoration-none">
                  See all Featured
                </a>
              </div>
              <div className="row g-4">
                {filteredFeatured.map((brand) => (
                  <FeaturedBrandCard key={brand.name} brand={brand} onTrack={handleTrack} />
                ))}
              </div>
            </div>
          )}

          {!isEmpty && (
            <div className="all-brands-directory">
              {Object.entries(filteredByLetter).map(([letter, brands]) => (
                <div key={letter} className="brand-letter-section py-4" id={`letter-${letter}`}>
                  <h3 className="brand-section-header">{letter}</h3>
                  <div className="brand-cards-grid">
                    {brands.map((brand) => (
                      <BrandCardItem key={brand.name} brand={brand} onTrack={handleTrack} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {isEmpty && (
            <div className="brands-empty-state mt-5" id="brandsEmptyState">
              <i className="bi bi-search brands-empty-icon" />
              <h3 className="brands-empty-title">No brands found</h3>
              <p className="brands-empty-text">
                We couldn&apos;t find any brands matching your query. Please try another search
                term.
              </p>
            </div>
          )}
        </div>
      </section>

      {history.length > 0 && (
        <div id="recentlyViewedBar" className="brand-history-bar">
          <div className="brand-history-container">
            <div className="brand-history-left">
              <span className="brand-history-title">Recently Viewed:</span>
              <div className="brand-history-list" id="recentlyViewedList">
                {history.map((brand) => (
                  <div
                    key={brand}
                    className="brand-history-item"
                    onClick={() => triggerSearch(brand)}
                    onKeyDown={(e) => e.key === "Enter" && triggerSearch(brand)}
                    role="button"
                    tabIndex={0}
                  >
                    {brand}
                  </div>
                ))}
              </div>
            </div>
            <button type="button" className="brand-history-clear" onClick={handleClearHistory}>
              Clear History
            </button>
          </div>
        </div>
      )}
    </>
  );
}
