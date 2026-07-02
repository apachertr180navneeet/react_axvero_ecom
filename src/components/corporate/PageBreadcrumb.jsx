import { Link } from "react-router-dom";

export default function PageBreadcrumb({ label }) {
  return (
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
              {label}
            </li>
          </ol>
        </nav>
      </div>
    </div>
  );
}
