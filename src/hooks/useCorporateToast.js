import { useCallback, useState } from "react";

let toastId = 0;

export function useCorporateToast(variant = "success") {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback(
    (message) => {
      const id = ++toastId;
      setToasts((prev) => [...prev, { id, message, variant }]);

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4300);
    },
    [variant],
  );

  return { toasts, showToast };
}
