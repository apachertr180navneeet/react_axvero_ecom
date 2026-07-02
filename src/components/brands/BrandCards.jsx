import { Link } from "react-router-dom";

function Badge({ type }) {
  if (!type) return null;
  const classMap = {
    trending: "brand-badge-trending",
    new: "brand-badge-new",
    premium: "brand-badge-premium",
  };
  const labelMap = {
    trending: "TRENDING",
    new: "NEW",
    premium: "PREMIUM",
  };
  return (
    <span className={`brand-card-badge ${classMap[type]}`}>{labelMap[type]}</span>
  );
}

export function FeaturedBrandCard({ brand, onTrack }) {
  return (
    <div className="col-lg-3 col-md-6" data-category={brand.category}>
      <div
        className="featured-brand-card"
        onClick={() => onTrack(brand.name)}
        onKeyDown={(e) => e.key === "Enter" && onTrack(brand.name)}
        role="button"
        tabIndex={0}
      >
        <img src={brand.img} alt={brand.name} className="featured-brand-img" loading="lazy" />
        <div className="featured-brand-logo-badge">
          <i className={`bi ${brand.icon} text-purple`} />
        </div>
        <div className="featured-brand-overlay">
          <h3 className="featured-brand-title">{brand.title}</h3>
          <Link
            to={`/category/${brand.categoryLink}?brand=${brand.slug}`}
            className="btn btn-purple-custom featured-brand-btn py-2 px-3"
            onClick={(e) => e.stopPropagation()}
          >
            Explore Collection
          </Link>
        </div>
      </div>
    </div>
  );
}

export function BrandCardItem({ brand, onTrack }) {
  return (
    <Link
      to={`/category/${brand.categoryLink}?brand=${brand.slug}`}
      className="brand-card-item"
      data-category={brand.category}
      onClick={() => onTrack(brand.name)}
    >
      <Badge type={brand.badge} />
      <div className="brand-card-logo">
        <i className={`bi ${brand.icon}`} />
      </div>
      <h4 className="brand-card-name">{brand.name}</h4>
      <p className="brand-card-meta">
        {brand.category} &bull; {brand.products} products
      </p>
    </Link>
  );
}
