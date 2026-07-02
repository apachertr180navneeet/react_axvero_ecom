const ICONS = {
  success: "bi-check-circle-fill text-success",
  primary: "bi-compass text-purple",
  green: "bi-recycle text-success",
};

const CLASSES = {
  success: "careers-toast",
  primary: "locator-toast",
  green: "sus-toast",
};

const CONTAINERS = {
  success: "careers-toast-container",
  primary: "locator-toast-container",
  green: "sus-toast-container",
};

export default function CorporateToastContainer({ toasts }) {
  if (!toasts.length) return null;

  const variant = toasts[0]?.variant || "success";

  return (
    <div className={CONTAINERS[variant]}>
      {toasts.map((toast) => (
        <div key={toast.id} className={CLASSES[toast.variant]}>
          <i className={`bi ${ICONS[toast.variant]}`} style={{ fontSize: "1.4rem" }} />
          <div dangerouslySetInnerHTML={{ __html: toast.message }} />
        </div>
      ))}
    </div>
  );
}
