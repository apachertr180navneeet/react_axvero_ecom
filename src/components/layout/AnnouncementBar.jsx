import { Link } from "react-router-dom";

export default function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="d-flex gap-4 header-top-left">
          <span>
            English <i className="bi bi-chevron-down ms-1" />
          </span>
          <span>
            Indian Rupee <i className="bi bi-chevron-down ms-1" />
          </span>
        </div>
        <div className="d-flex gap-4 header-top-right">
          <Link to="/seller/login" className="announcement-bar-link">
            Become a Seller ! <i className="bi bi-chevron-down ms-1" />
          </Link>
          <span>Helpline: +911169261706</span>
        </div>
      </div>
    </div>
  );
}
