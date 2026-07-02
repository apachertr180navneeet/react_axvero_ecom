import SubcategoryCard from "@/components/categories/SubcategoryCard";
import { subcategoryMatchInfo } from "@/data/categories";

export default function DepartmentAccordion({
  dept,
  isOpen,
  searchQuery,
  expandedSubs,
  onToggleDept,
  onToggleSub,
}) {
  const collapseId = `collapse-${dept.id}`;
  const headingId = `heading-${dept.id}`;

  return (
    <div className="accordion-item dept-accordion-item" data-name={dept.name}>
      <h2 className="accordion-header" id={headingId}>
        <button
          className={`accordion-button dept-accordion-button${isOpen ? "" : " collapsed"}`}
          type="button"
          aria-expanded={isOpen}
          aria-controls={collapseId}
          onClick={() => onToggleDept(dept.name)}
        >
          <div className="dept-header-left">
            <div className="dept-icon-box">
              <i className={`bi ${dept.icon}`} />
            </div>
            <div className="dept-title-meta">
              <span className="dept-name">{dept.name}</span>
              <span className="dept-meta-info">{dept.meta}</span>
            </div>
          </div>
          <div className="dept-action-trigger">
            <i className="bi bi-chevron-down dept-chevron text-purple" />
          </div>
        </button>
      </h2>
      <div
        id={collapseId}
        className={`accordion-collapse collapse${isOpen ? " show" : ""}`}
        aria-labelledby={headingId}
      >
        <div className="accordion-body subcategory-grid-container">
          <div className="subcategory-grid">
            {dept.subcategories.map((sub) => {
              const subKey = `${dept.id}-${sub.id}`;
              const { match, nestedMatch } = subcategoryMatchInfo(sub, searchQuery);
              const forceExpand = searchQuery && nestedMatch;

              return (
                <SubcategoryCard
                  key={sub.id}
                  sub={sub}
                  deptId={dept.id}
                  expanded={forceExpand || !!expandedSubs[subKey]}
                  highlighted={searchQuery ? match : false}
                  onToggle={onToggleSub}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
