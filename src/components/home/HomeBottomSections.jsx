const decorProducts = [
  {
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500&h=600&fit=crop&q=80",
    title: "The Dandy chair",
    price: "Rs 2250",
  },
  {
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=500&h=600&fit=crop&q=80",
    title: "Rustic Vase Set",
    price: "£155",
  },
  {
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500&h=600&fit=crop&q=80",
    title: "The Silky Vase",
    price: "£125",
  },
  {
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=600&fit=crop&q=80",
    title: "The Lucy Lamp",
    price: "£399",
  },
];

export default function HomeBottomSections() {
  return (
    <>
      <section className="plants-categories-section reveal">
        <div className="container-fluid px-0">
          <div className="plants-categories-header text-center">
            <h2 className="plants-categories-title">CATEGORIES</h2>
            <p className="plants-categories-subtitle">Find what you are looking for</p>
          </div>
          <div className="plants-categories-body">
            <div className="container">
              <div className="row align-items-end justify-content-center g-4">
                <div className="col-md-4">
                  <div className="plant-category-card side-card text-center">
                    <div className="plant-card-img-wrapper">
                      <img
                        src="https://images.unsplash.com/photo-1545241047-6083a3684587?w=500&h=750&fit=crop&q=80"
                        alt="Natural Plants"
                        loading="lazy"
                      />
                    </div>
                    <h3 className="plant-card-title">Natural Plants</h3>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="plant-category-card center-card text-center">
                    <div className="plant-card-img-wrapper">
                      <img
                        src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=500&h=650&fit=crop&q=80"
                        alt="Plant Accessories"
                        loading="lazy"
                      />
                    </div>
                    <h3 className="plant-card-title">Plant Accessories</h3>
                    <p className="plant-card-desc">
                      Horem ipsum dolor sit amet, consectetur adipiscing elit.
                    </p>
                    <a href="#" className="btn btn-plant-explore">
                      Explore <i className="bi bi-arrow-right" />
                    </a>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="plant-category-card side-card text-center">
                    <div className="plant-card-img-wrapper">
                      <img
                        src="https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=500&h=750&fit=crop&q=80"
                        alt="Artificial Plants"
                        loading="lazy"
                      />
                    </div>
                    <h3 className="plant-card-title">Artificial Plants</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="decor-custom-section reveal">
        <div className="container-fluid px-4 px-md-5">
          <div className="decor-custom-header">
            <h2 className="decor-custom-title">
              <span className="decor-sparkle">&#10059;</span> Home Decor
            </h2>
            <a href="#" className="decor-all-collections-btn">
              All Collections
            </a>
          </div>
          <div className="decor-products-bg">
            <div className="row g-4">
              {decorProducts.map((p) => (
                <div key={p.title} className="col-6 col-md-3">
                  <div className="decor-product-card-custom">
                    <div className="decor-img-container">
                      <img src={p.image} alt={p.title} loading="lazy" />
                    </div>
                    <h4 className="decor-product-title-custom">{p.title}</h4>
                    <p className="decor-product-price-custom">{p.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="decor-story-section reveal">
        <div className="container-fluid px-4 px-md-5">
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-6">
              <div className="decor-story-text-card">
                <div className="decor-story-content">
                  <h3 className="decor-story-title">It started with a small idea</h3>
                  <p className="decor-story-desc">
                    A global brand with local beginnings, our story began in a small studio in
                    South London in early 2014.
                  </p>
                </div>
                <a href="#" className="decor-story-btn">
                  View collection
                </a>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="decor-story-img-card">
                <img
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1000&h=700&fit=crop&q=80"
                  alt="Interior showroom"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
