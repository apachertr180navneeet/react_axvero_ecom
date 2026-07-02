import { Link } from "react-router-dom";

export default function SubcategoryCard({
  sub,
  deptId,
  expanded,
  highlighted,
  onToggle,
}) {
  const subKey = `${deptId}-${sub.id}`;

  return (
    <div
      className={`subcategory-card${expanded ? " collapsible-active" : ""}`}
      style={
        highlighted
          ? {
              borderColor: "var(--clr-primary)",
              backgroundColor: "rgba(106, 13, 173, 0.01)",
            }
          : undefined
      }
    >
      <div
        className="sub-card-header"
        onClick={() => onToggle(subKey)}
        onKeyDown={(e) => e.key === "Enter" && onToggle(subKey)}
        role="button"
        tabIndex={0}
        style={{ cursor: "pointer" }}
      >
        <div className="sub-card-header-left">
          <i className={`bi ${sub.icon} sub-card-icon`} />
          <span className="sub-card-title">{sub.title}</span>
        </div>
        {sub.meta ? (
          <div className="d-flex align-items-center gap-2">
            <span className="sub-card-meta">{sub.meta}</span>
            <i className="bi bi-chevron-right sub-card-chevron" />
          </div>
        ) : (
          <i className="bi bi-chevron-right sub-card-chevron" />
        )}
      </div>
      <ul className="nested-items-list" style={{ display: expanded ? "block" : "none" }}>
        {sub.items.map((item) => (
          <li key={item.label}>
            {item.href === "#" ? (
              <a href="#">
                {item.label}
                {item.arrow && <i className="bi bi-arrow-right-short text-muted" />}
              </a>
            ) : (
              <Link to={item.href}>
                {item.label}
                {item.arrow && <i className="bi bi-arrow-right-short text-muted" />}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
