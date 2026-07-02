import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import AccountSidebar from "@/components/account/AccountSidebar";
import AddressesPanel from "@/components/account/AddressesPanel";
import OrdersPanel from "@/components/account/OrdersPanel";
import PasswordPanel from "@/components/account/PasswordPanel";
import ProfilePanel from "@/components/account/ProfilePanel";
import WishlistPanel from "@/components/account/WishlistPanel";

const PANELS = {
  profile: ProfilePanel,
  orders: OrdersPanel,
  addresses: AddressesPanel,
  wishlist: WishlistPanel,
  password: PasswordPanel,
};

export default function Account() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get("tab");
  const activePanel = tabParam && PANELS[tabParam] ? tabParam : "profile";

  const handleSelectPanel = (panelId) => {
    setSearchParams(panelId === "profile" ? {} : { tab: panelId }, { replace: true });
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  const ActivePanel = PANELS[activePanel] || ProfilePanel;

  return (
    <>
      <nav className="axv-breadcrumb">
        <div className="container">
          <ul className="axv-breadcrumb-list">
            <li>
              <Link to="/">
                <i className="bi bi-house-door" /> Home
              </Link>
            </li>
            <li className="bc-sep">
              <i className="bi bi-chevron-right" />
            </li>
            <li className="active">My Account</li>
          </ul>
        </div>
      </nav>

      <section className="account-page-section">
        <div className="container">
          <div className="account-layout">
            <AccountSidebar activePanel={activePanel} onSelectPanel={handleSelectPanel} />
            <div className="account-content">
              <ActivePanel key={activePanel} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
