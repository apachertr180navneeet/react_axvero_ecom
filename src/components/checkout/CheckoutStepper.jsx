const STEPS = [
  { id: 1, label: "Shipping", icon: "bi-geo-alt-fill" },
  { id: 2, label: "Payment", icon: "bi-credit-card-2-front-fill" },
  { id: 3, label: "Review", icon: "bi-check-circle-fill" },
];

export default function CheckoutStepper({ currentStep }) {
  const progressWidth = currentStep === 1 ? "0%" : currentStep === 2 ? "50%" : "100%";

  return (
    <div className="checkout-stepper">
      <div className="stepper-progress-bar" id="stepperProgressBar" style={{ width: progressWidth }} />
      {STEPS.map((step) => {
        let className = "step-item";
        if (step.id === currentStep) className += " active";
        else if (step.id < currentStep) className += " completed";

        return (
          <div key={step.id} className={className} id={`step-node-${step.id}`}>
            <div className="step-icon">
              <i className={`bi ${step.icon}`} />
            </div>
            <div className="step-label">{step.label}</div>
          </div>
        );
      })}
    </div>
  );
}
