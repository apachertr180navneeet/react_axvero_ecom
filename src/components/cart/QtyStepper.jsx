export default function QtyStepper({ qty, onChange, min = 1, max = 10 }) {
  return (
    <div className="qty-stepper">
      <button
        type="button"
        onClick={() => onChange(qty - 1)}
        disabled={qty <= min}
        aria-label="Decrease quantity"
      >
        <i className="bi bi-dash" />
      </button>
      <span className="qty-value">{qty}</span>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        disabled={qty >= max}
        aria-label="Increase quantity"
      >
        <i className="bi bi-plus" />
      </button>
    </div>
  );
}
