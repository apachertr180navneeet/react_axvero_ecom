export default function SaleToastContainer({ toasts }) {
  return (
    <div className="sale-toast-container">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`sale-toast ${toast.type === "success" ? "toast-success" : ""} ${toast.fading ? "fade-out" : ""}`}
        >
          {toast.type === "success" && (
            <i className="bi bi-check-circle-fill sale-toast-icon" />
          )}
          {toast.type === "info" && (
            <i className="bi bi-bell-fill text-purple sale-toast-icon" />
          )}
          {toast.type !== "success" && toast.type !== "info" && (
            <i className="bi bi-lightning-fill text-purple sale-toast-icon" />
          )}
          <div
            className="sale-toast-message"
            dangerouslySetInnerHTML={{ __html: toast.message }}
          />
        </div>
      ))}
    </div>
  );
}
