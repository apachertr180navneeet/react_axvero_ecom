import { ChevronUp } from "react-bootstrap-icons";

export default function BackToTop() {
  return (
    <button
      id="backToTop"
      className="back-to-top"
      aria-label="Back to top"
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <ChevronUp />
    </button>
  );
}
