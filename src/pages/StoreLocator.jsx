import { useMemo, useRef, useState } from "react";
import CorporateToastContainer from "@/components/corporate/CorporateToastContainer";
import PageBreadcrumb from "@/components/corporate/PageBreadcrumb";
import { useCorporateToast } from "@/hooks/useCorporateToast";

const CITY_FILTERS = [
  { id: "All", label: "All Stores" },
  { id: "Mumbai", label: "Mumbai" },
  { id: "Delhi", label: "Delhi NCR" },
  { id: "Bengaluru", label: "Bengaluru" },
];

const STORES = [
  {
    id: "mumbai",
    city: "Mumbai",
    cityLabel: "Mumbai FLAGSHIP",
    name: "Colaba Causeway Flagship",
    address: "Colaba Causeway, Block A, Mumbai, MH 400001",
    phone: "+91 22 4567 8901",
    hours: "10:00 AM - 09:30 PM (Mon-Sun)",
    services: ["In-Store Tailoring", "Personal Styling", "Click & Collect"],
    mapX: 200,
    mapY: 360,
    mapLabel: "Mumbai",
    tooltipAddress: "Colaba Causeway, Block A, Mumbai",
    tooltipHours: "Open until 09:30 PM",
  },
  {
    id: "delhi",
    city: "Delhi",
    cityLabel: "Delhi NCR FLAGSHIP",
    name: "Connaught Place Flagship",
    address: "Connaught Place, Inner Circle, New Delhi, DL 110001",
    phone: "+91 11 2345 6789",
    hours: "10:00 AM - 09:30 PM (Mon-Sun)",
    services: ["In-Store Tailoring", "Personal Styling", "Bridal Lounges"],
    mapX: 340,
    mapY: 140,
    mapLabel: "Delhi NCR",
    tooltipAddress: "Connaught Place, New Delhi",
    tooltipHours: "Open until 09:30 PM",
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    cityLabel: "Bengaluru BOUTIQUE",
    name: "Indiranagar Experience Store",
    address: "100 Feet Road, Indiranagar, Bengaluru, KA 560038",
    phone: "+91 80 3456 7890",
    hours: "10:30 AM - 09:00 PM (Mon-Sun)",
    services: ["Personal Styling", "Tea & Cafe Lounge", "Click & Collect"],
    mapX: 280,
    mapY: 490,
    mapLabel: "Bengaluru",
    tooltipAddress: "100 Feet Road, Indiranagar, Bengaluru",
    tooltipHours: "Open until 09:00 PM",
  },
];

function StoreMap({ activeStoreId, onSelectStore }) {
  const activeStore = STORES.find((s) => s.id === activeStoreId);

  return (
    <div className="map-frame-wrapper">
      <svg className="map-svg-canvas" viewBox="0 0 800 600">
        {[100, 200, 300, 400, 500].map((y) => (
          <line key={`h-${y}`} x1="0" y1={y} x2="800" y2={y} className="map-grid-line" />
        ))}
        {[100, 200, 300, 400, 500, 600, 700].map((x) => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="600" className="map-grid-line" />
        ))}
        <path
          d="M 150 120 L 250 80 L 380 90 L 450 140 L 520 220 L 480 340 L 410 480 L 340 540 L 320 570 L 300 540 L 220 460 L 180 320 L 120 220 Z"
          className="map-region"
        />
        {STORES.map((store) => (
          <g
            key={store.id}
            className={`map-marker${activeStoreId === store.id ? " active" : ""}`}
            transform={`translate(${store.mapX}, ${store.mapY})`}
            onClick={() => onSelectStore(store.id)}
          >
            <circle cx="0" cy="0" r="28" className="marker-pulse" />
            <circle cx="0" cy="0" r="10" className="marker-dot" />
            <text
              x="16"
              y="5"
              fontFamily="Poppins"
              fontSize="12"
              fontWeight="700"
              fill="#1a1a2e"
            >
              {store.mapLabel}
            </text>
          </g>
        ))}
      </svg>

      {activeStore && (
        <div
          className="map-tooltip visible"
          style={{
            left: `${(activeStore.mapX / 800) * 100}%`,
            top: `${(activeStore.mapY / 600) * 100}%`,
          }}
        >
          <div className="map-tooltip-title">{activeStore.name}</div>
          <div className="map-tooltip-desc">{activeStore.tooltipAddress}</div>
          <div className="map-tooltip-hours">{activeStore.tooltipHours}</div>
        </div>
      )}
    </div>
  );
}

export default function StoreLocator() {
  const [activeCity, setActiveCity] = useState("All");
  const [search, setSearch] = useState("");
  const [activeStoreId, setActiveStoreId] = useState("mumbai");
  const cardRefs = useRef({});
  const { toasts, showToast } = useCorporateToast("primary");

  const filteredStores = useMemo(() => {
    const query = search.toLowerCase().trim();
    return STORES.filter((store) => {
      const matchesCity = activeCity === "All" || store.city === activeCity;
      const matchesQuery =
        !query ||
        store.name.toLowerCase().includes(query) ||
        store.address.toLowerCase().includes(query);
      return matchesCity && matchesQuery;
    });
  }, [activeCity, search]);

  const [lastFilteredStores, setLastFilteredStores] = useState(filteredStores);

  // Reset active store when filtered results change and active store is no longer visible
  if (lastFilteredStores !== filteredStores) {
    setLastFilteredStores(filteredStores);
    if (filteredStores.length > 0) {
      const isActiveVisible = filteredStores.some((s) => s.id === activeStoreId);
      if (!isActiveVisible) {
        setActiveStoreId(filteredStores[0].id);
      }
    }
  }

  const focusStore = (storeId) => {
    setActiveStoreId(storeId);
    cardRefs.current[storeId]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const simulateDirections = (storeName, e) => {
    e.stopPropagation();
    showToast(`🗺️ Loading directions to <strong>${storeName}</strong>. Standard routes loaded!`);
  };

  return (
    <>
      <PageBreadcrumb label="Store Locator" />

      <section className="store-hero">
        <div className="store-hero-pattern" />
        <div className="container position-relative">
          <h1 className="store-hero-title">Axvero Outlets</h1>
          <p className="store-hero-desc">
            Visit our flagship digital fitting stores to experience materials, receive personal
            styling tips, and collect online orders.
          </p>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="container py-4">
          <div className="row g-4">
            <div className="col-lg-5">
              <div className="store-search-box">
                <i className="bi bi-search store-search-icon" />
                <input
                  type="text"
                  className="store-search-control"
                  placeholder="Search by city, store name, or pincode..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="store-city-filter-chips">
                {CITY_FILTERS.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    className={`store-city-pill${activeCity === filter.id ? " active" : ""}`}
                    onClick={() => setActiveCity(filter.id)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              <div className="store-list-container">
                {filteredStores.map((store) => (
                  <div
                    key={store.id}
                    ref={(el) => {
                      cardRefs.current[store.id] = el;
                    }}
                    className={`store-card${activeStoreId === store.id ? " active" : ""}`}
                    onClick={() => focusStore(store.id)}
                  >
                    <span className="store-card-city">{store.cityLabel}</span>
                    <h3 className="store-card-name">{store.name}</h3>
                    <div className="store-card-info">
                      <div>
                        <i className="bi bi-geo-alt" />
                        <span>{store.address}</span>
                      </div>
                      <div>
                        <i className="bi bi-telephone" />
                        <span>{store.phone}</span>
                      </div>
                      <div>
                        <i className="bi bi-clock" />
                        <span>{store.hours}</span>
                      </div>
                    </div>
                    <div className="store-card-services">
                      {store.services.map((service) => (
                        <span key={service} className="service-chip">
                          {service}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-purple mt-3 px-3 py-2 fw-semibold"
                      style={{
                        border: "1px solid var(--clr-primary)",
                        color: "var(--clr-primary)",
                        borderRadius: "var(--radius-pill)",
                        fontSize: "0.8rem",
                      }}
                      onClick={(e) => simulateDirections(`${store.name}, ${store.city}`, e)}
                    >
                      <i className="bi bi-compass me-1" /> Get Directions
                    </button>
                  </div>
                ))}

                {filteredStores.length === 0 && (
                  <div className="text-center py-5">
                    <i className="bi bi-geo-fill text-muted" style={{ fontSize: "3rem" }} />
                    <h4 className="mt-3 fw-bold text-dark">No outlets found</h4>
                    <p className="text-muted small">
                      Try checking another city or adjusting your search term.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="col-lg-7">
              <StoreMap
                activeStoreId={filteredStores.length ? activeStoreId : null}
                onSelectStore={focusStore}
              />
            </div>
          </div>
        </div>
      </section>

      <CorporateToastContainer toasts={toasts} />
    </>
  );
}
