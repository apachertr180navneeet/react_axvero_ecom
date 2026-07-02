import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import DepartmentAccordion from "@/components/categories/DepartmentAccordion";
import {
  DEFAULT_OPEN_DEPARTMENTS,
  DEPARTMENTS,
  departmentMatchesQuery,
  getDefaultExpandedSubs,
} from "@/data/categories";

export default function Categories() {
  const searchRef = useRef(null);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [openDepts, setOpenDepts] = useState(() => new Set(DEFAULT_OPEN_DEPARTMENTS));
  const [expandedSubs, setExpandedSubs] = useState(getDefaultExpandedSubs);
  const [lastSyncedQuery, setLastSyncedQuery] = useState("");

  const searchQuery = search.toLowerCase().trim();

  const sortedDepartments = useMemo(() => {
    const list = [...DEPARTMENTS];
    list.sort((a, b) => {
      const cmp = a.name.localeCompare(b.name);
      return sortOrder === "asc" ? cmp : -cmp;
    });
    return list;
  }, [sortOrder]);

  const visibleDepartments = useMemo(() => {
    if (!searchQuery) return sortedDepartments;
    return sortedDepartments.filter((dept) => departmentMatchesQuery(dept, searchQuery));
  }, [sortedDepartments, searchQuery]);

  const isEmpty = searchQuery.length > 0 && visibleDepartments.length === 0;

  // Sync openDepts when search query changes — using state comparison instead of ref/effect
  if (lastSyncedQuery !== searchQuery) {
    setLastSyncedQuery(searchQuery);
    if (!searchQuery) {
      setOpenDepts(new Set(DEFAULT_OPEN_DEPARTMENTS));
    } else {
      setOpenDepts(new Set(visibleDepartments.map((d) => d.name)));
    }
  }

  const toggleDept = useCallback((name) => {
    setOpenDepts((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  }, []);

  const toggleSub = useCallback((subKey) => {
    setExpandedSubs((prev) => {
      const isOpen = prev[subKey];
      if (isOpen) {
        const next = { ...prev };
        delete next[subKey];
        return next;
      }

      const deptId = subKey.split("-")[0];
      const next = {};
      Object.entries(prev).forEach(([key, value]) => {
        if (!key.startsWith(`${deptId}-`)) next[key] = value;
      });
      next[subKey] = true;
      return next;
    });
  }, []);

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
                All Categories
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <main className="py-5 bg-white">
        <div className="container categories-container">
          <div className="row mb-4 align-items-center">
            <div className="col-md-7 text-start">
              <h1 className="categories-header-title mb-2">All Categories</h1>
              <p className="categories-header-desc mb-0">
                Browse 128 categories across 10 departments — find exactly what you need
              </p>
            </div>
            <div className="col-md-5 mt-3 mt-md-0">
              <div className="d-flex gap-3 categories-filter-bar align-items-center">
                <div className="categories-search-input-group">
                  <i className="bi bi-search categories-search-icon" />
                  <input
                    ref={searchRef}
                    type="text"
                    id="categoriesSearch"
                    className="categories-search-control"
                    placeholder="Filter categories..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <span className="categories-search-shortcut">⌘K</span>
                </div>
                <div className="sort-select-wrapper">
                  <select
                    id="sortSelect"
                    className="sort-select-control"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                  >
                    <option value="asc">Sort: A-Z</option>
                    <option value="desc">Sort: Z-A</option>
                  </select>
                  <i className="bi bi-chevron-down sort-select-chevron" />
                </div>
              </div>
            </div>
          </div>

          {!isEmpty && (
            <div className="accordion mt-4" id="categoriesAccordion">
              {visibleDepartments.map((dept) => (
                <DepartmentAccordion
                  key={dept.id}
                  dept={dept}
                  isOpen={openDepts.has(dept.name)}
                  searchQuery={searchQuery}
                  expandedSubs={expandedSubs}
                  onToggleDept={toggleDept}
                  onToggleSub={toggleSub}
                />
              ))}
            </div>
          )}

          {isEmpty && (
            <div id="searchEmptyState" className="search-empty-state mt-4">
              <i className="bi bi-search search-empty-icon" />
              <h3 className="search-empty-title">No categories found</h3>
              <p className="search-empty-text">
                We couldn&apos;t find any departments or subcategories matching your query.
                Please try another search term.
              </p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
