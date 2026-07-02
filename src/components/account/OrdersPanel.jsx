import { formatCurrency } from "@/data/cartDefaults";
import { ACCOUNT_ORDERS } from "@/data/accountDefaults";
import { showToast } from "@/lib/toast";

function handleOrderAction(type) {
  if (type === "reorder") showToast("Reorder added to cart!");
  else if (type === "cancel") showToast("Cancellation requested");
}

export default function OrdersPanel() {
  return (
    <div className="account-panel active" id="panel-orders">
      <div className="panel-card" style={{ paddingBottom: 12 }}>
        <h2 className="panel-title">My Orders</h2>
        <p className="panel-subtitle">Track and manage your recent purchases</p>
      </div>

      {ACCOUNT_ORDERS.map((order) => (
        <div key={order.id} className="order-card">
          <div className="order-header">
            <div className="order-id-group">
              <div className="order-id">Order #{order.id}</div>
              <div className="order-date">{order.date}</div>
            </div>
            <span className={`order-status-badge badge-${order.status}`}>
              <i className={`bi ${order.statusIcon}`} /> {order.statusLabel}
            </span>
          </div>
          <div className="order-items-row">
            {order.images.map((img, i) => (
              <div key={i} className="order-item-thumb">
                <img src={img} alt="Product" />
              </div>
            ))}
          </div>
          <div className="order-bottom-row">
            <div className="order-total">{formatCurrency(order.total)}</div>
            <div className="order-actions">
              {order.actions.map((action) => (
                <button
                  key={action.label}
                  type="button"
                  className={`btn-order-action${action.primary ? " primary" : ""}`}
                  style={
                    action.danger
                      ? { color: "#ef4444", borderColor: "#fee2e2" }
                      : undefined
                  }
                  onClick={() => handleOrderAction(action.type)}
                >
                  <i className={`bi ${action.icon} me-1`} /> {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
