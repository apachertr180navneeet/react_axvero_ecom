import { useNavigate } from "react-router-dom";
import { ACCOUNT_NAV } from "@/data/accountDefaults";
import { useAuthStore } from "@/stores/authStore";

export default function AccountSidebar({ activePanel, onSelectPanel }) {
  const navigate = useNavigate();
  const { userName, logout } = useAuthStore();
  const email = "navneet@axvero.com";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="account-sidebar">
      <div className="sidebar-user-header">
        <div className="sidebar-avatar">
          <i className="bi bi-person-fill" />
        </div>
        <div>
          <div className="sidebar-user-name">{userName || "Navneet Kumar"}</div>
          <div className="sidebar-user-email">{email}</div>
        </div>
      </div>
      <ul className="sidebar-nav">
        {ACCOUNT_NAV.map((item) =>
          item.id === "divider" ? (
            <li key="divider">
              <div className="nav-divider" />
            </li>
          ) : (
            <li key={item.id}>
              <a
                href="#"
                className={activePanel === item.id ? "active" : ""}
                data-panel={item.id}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPanel(item.id);
                }}
              >
                <i className={`bi ${item.icon}`} /> {item.label}
              </a>
            </li>
          ),
        )}
        <li>
          <a
            href="#"
            className="logout-link"
            onClick={(e) => {
              e.preventDefault();
              handleLogout();
            }}
          >
            <i className="bi bi-box-arrow-right" /> Logout
          </a>
        </li>
      </ul>
    </aside>
  );
}
