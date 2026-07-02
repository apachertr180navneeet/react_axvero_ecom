import { useMemo, useState } from "react";
import CorporateToastContainer from "@/components/corporate/CorporateToastContainer";
import PageBreadcrumb from "@/components/corporate/PageBreadcrumb";
import { useCorporateToast } from "@/hooks/useCorporateToast";

const PERKS = [
  {
    icon: "bi-briefcase",
    title: "Hybrid Freedom",
    text: "Flexible hybrid working structures setup to balance deep focus from home and collaboration at key flagships.",
  },
  {
    icon: "bi-heart-pulse",
    title: "Wellness & Health",
    text: "Comprehensive health insurance coverage along with active monthly mental and physical wellness allowances.",
  },
  {
    icon: "bi-book",
    title: "Learning Budgets",
    text: "Generous annual stipends set aside for digital courses, masterclasses, and international fashion summits.",
  },
  {
    icon: "bi-percent",
    title: "Product Discount",
    text: "An exclusive, generous 40% discount on all active designer streetwear and homeware collections.",
  },
];

const FILTERS = [
  { id: "All", label: "All Careers" },
  { id: "Tech", label: "Technology" },
  { id: "Design", label: "Creative & Design" },
  { id: "Operations", label: "Operations" },
  { id: "Customer Success", label: "Customer Success" },
];

const JOBS = [
  {
    id: 1,
    category: "Tech",
    title: "Senior Frontend Engineer (React / PHP)",
    description: "Craft premium ecommerce checkouts and high-performance catalog filters.",
    type: "Full-time",
    location: "Bengaluru HQs",
  },
  {
    id: 2,
    category: "Design",
    title: "Lead Knitwear Designer",
    description: "Lead selection of organic fibers and sketch our luxury winter layers capsule.",
    type: "Full-time",
    location: "Mumbai Studio",
  },
  {
    id: 3,
    category: "Operations",
    title: "Logistics & Supply Chain Manager",
    description: "Oversee carbon-neutral warehouse supply routes and express dispatch.",
    type: "Full-time",
    location: "Bengaluru Hub",
  },
  {
    id: 4,
    category: "Customer Success",
    title: "Customer Experience Lead",
    description: "Ensure high levels of service and direct custom sizing advice globally.",
    type: "Full-time",
    location: "Remote (India)",
  },
  {
    id: 5,
    category: "Design",
    title: "Junior UI/UX Designer",
    description: "Assist in creating digital assets, layout wires, and email campaigns.",
    type: "Internship",
    location: "Bengaluru HQs",
  },
];

export default function Careers() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [targetRole, setTargetRole] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { toasts, showToast } = useCorporateToast("success");

  const filteredJobs = useMemo(
    () => JOBS.filter((job) => activeFilter === "All" || job.category === activeFilter),
    [activeFilter],
  );

  const openApplyModal = (role) => {
    setTargetRole(role);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSubmitting(false);
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const applicantName = form.applicantName.value;
    const roleApplied = targetRole;

    setSubmitting(true);

    setTimeout(() => {
      closeModal();
      showToast(
        `🎉 Success! Application submitted for <strong>${roleApplied}</strong>. Thank you, ${applicantName}!`,
      );
    }, 1500);
  };

  return (
    <>
      <PageBreadcrumb label="Careers" />

      <section className="careers-hero">
        <div className="careers-hero-pattern" />
        <div className="container position-relative">
          <h1 className="careers-hero-title">Shape the Future of Retail</h1>
          <p className="careers-hero-desc">
            We are always searching for developers, artists, operational managers, and thinkers who
            challenge patterns. Come design the retail revolution.
          </p>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="container py-4">
          <div className="text-center max-width-600 mx-auto mb-5">
            <span className="text-purple fw-bold uppercase letter-spacing-1 mb-2 d-inline-block">
              THE WORKPLACE
            </span>
            <h2 className="h1 fw-bold" style={{ color: "var(--clr-dark)" }}>
              Perks & Benefits
            </h2>
            <p className="text-muted">
              We provide an ecosystem where you can grow, learn, rest, and create outstanding work.
            </p>
          </div>
          <div className="row g-4">
            {PERKS.map((perk) => (
              <div key={perk.title} className="col-md-6 col-lg-3">
                <div className="perk-card">
                  <div className="perk-icon-box">
                    <i className={`bi ${perk.icon}`} />
                  </div>
                  <h3 className="h5 fw-bold mb-2">{perk.title}</h3>
                  <p className="text-muted small mb-0">{perk.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-light border-top border-bottom">
        <div className="container py-4">
          <div className="text-center max-width-600 mx-auto mb-5">
            <span className="text-purple fw-bold uppercase letter-spacing-1 mb-2 d-inline-block">
              OPEN ROLES
            </span>
            <h2 className="h1 fw-bold" style={{ color: "var(--clr-dark)" }}>
              Explore Openings
            </h2>
            <p className="text-muted">Find your matching space and join our creative ecosystem.</p>
          </div>

          <div className="careers-filter-row">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`career-filter-pill${activeFilter === filter.id ? " active" : ""}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-10">
              {filteredJobs.map((job) => (
                <div key={job.id} className="job-card">
                  <div>
                    <h3 className="h5 fw-bold mb-1">{job.title}</h3>
                    <p className="text-muted mb-0 small">{job.description}</p>
                    <div className="job-meta-badges">
                      <span className="job-badge badge-type">{job.type}</span>
                      <span className="job-badge badge-loc">{job.location}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-apply-now"
                    onClick={() => openApplyModal(job.title)}
                  >
                    Apply Now
                  </button>
                </div>
              ))}

              {filteredJobs.length === 0 && (
                <div className="text-center py-5">
                  <i className="bi bi-briefcase-slash text-muted" style={{ fontSize: "3rem" }} />
                  <h4 className="mt-3 fw-bold text-dark">No roles open in this department</h4>
                  <p className="text-muted small">
                    Try selecting another category or check back in later!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {showModal && (
        <>
          <div className="modal-backdrop fade show" onClick={closeModal} />
          <div className="modal fade show d-block" tabIndex={-1} aria-modal="true" role="dialog">
            <div className="modal-dialog modal-dialog-centered">
              <div
                className="modal-content border-0 overflow-hidden"
                style={{ borderRadius: "var(--radius-lg)" }}
              >
                <div className="modal-header careers-modal-header">
                  <h5 className="modal-title careers-modal-title">Submit Application</h5>
                  <button
                    type="button"
                    className="careers-modal-close"
                    aria-label="Close"
                    onClick={closeModal}
                  >
                    <i className="bi bi-x-lg" />
                  </button>
                </div>
                <div className="modal-body careers-modal-body">
                  <form onSubmit={handleApplySubmit}>
                    <div className="mb-3">
                      <label className="form-label fw-semibold text-muted" style={{ fontSize: "0.85rem" }}>
                        Applying For
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-custom bg-light fw-bold"
                        value={targetRole}
                        readOnly
                      />
                    </div>
                    <div className="mb-3">
                      <label
                        htmlFor="applicantName"
                        className="form-label fw-semibold text-muted"
                        style={{ fontSize: "0.85rem" }}
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="applicantName"
                        name="applicantName"
                        className="form-control form-control-custom"
                        placeholder="e.g. Navneet Kumar"
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label
                        htmlFor="applicantEmail"
                        className="form-label fw-semibold text-muted"
                        style={{ fontSize: "0.85rem" }}
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="applicantEmail"
                        name="applicantEmail"
                        className="form-control form-control-custom"
                        placeholder="name@domain.com"
                        required
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="applicantCover"
                        className="form-label fw-semibold text-muted"
                        style={{ fontSize: "0.85rem" }}
                      >
                        Tell us about yourself (Optional)
                      </label>
                      <textarea
                        id="applicantCover"
                        className="form-control form-control-custom"
                        rows={4}
                        placeholder="Briefly describe your passion for retail and style..."
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn btn-purple-custom w-100 py-3 fw-bold"
                      style={{
                        background: "var(--clr-primary)",
                        color: "#fff",
                        border: "none",
                        borderRadius: "var(--radius-sm)",
                      }}
                    >
                      {submitting ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          />
                          Sending Application...
                        </>
                      ) : (
                        "Submit Application"
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <CorporateToastContainer toasts={toasts} />
    </>
  );
}
