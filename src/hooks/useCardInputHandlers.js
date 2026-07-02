import {
  formatCardNumberInput,
  formatExpiryInput,
} from "@/data/checkoutDefaults";

export function useCardInputHandlers(setCard) {
  const onCardNumber = (raw) => {
    const { value, formatted, display } = formatCardNumberInput(raw);
    setCard((prev) => ({
      ...prev,
      digits: value,
      number: formatted,
      numberDisplay: display,
    }));
  };

  const onCardName = (name) => {
    setCard((prev) => ({ ...prev, name }));
  };

  const onCardExpiry = (raw) => {
    const expiry = formatExpiryInput(raw);
    setCard((prev) => ({ ...prev, expiry }));
  };

  const onCardCvv = (raw) => {
    const cvv = raw.replace(/\D/g, "").slice(0, 3);
    setCard((prev) => ({ ...prev, cvv }));
  };

  return { onCardNumber, onCardName, onCardExpiry, onCardCvv };
}
