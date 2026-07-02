export const SAVED_ADDRESSES = [
  {
    id: "home",
    badge: "Home (Default)",
    name: "Navneet Kumar",
    line1: "123 Fashion Avenue, Sector 44",
    line2: "Gurugram, Haryana — 122001",
    text: "123 Fashion Avenue, Sector 44, Gurugram, Haryana — 122001",
    phone: "+91 99999 88888",
  },
  {
    id: "office",
    badge: "Office",
    name: "Navneet Kumar",
    line1: "Tower B, DLF Cyber Hub",
    line2: "DLF Cyber City, Gurugram — 122002",
    text: "Tower B, 5th Floor, Cyber Hub, DLF Cyber City, Gurugram — 122002",
    phone: "+91 99999 77777",
  },
];

export const BANK_OPTIONS = [
  "State Bank of India (SBI)",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Kotak Mahindra Bank",
];

export function getDeliveryEstimateDate() {
  const estDate = new Date();
  estDate.setDate(estDate.getDate() + 2);
  return estDate.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export function generateOrderNumber() {
  return `AXV-2026-${Math.floor(10000 + Math.random() * 90000)}`;
}

export function getCardLogo(digits) {
  if (digits.startsWith("4")) return "VISA";
  if (digits.startsWith("5")) return "Mastercard";
  if (digits.startsWith("3")) return "Amex";
  return "Card";
}

export function formatCardNumberInput(raw) {
  const value = raw.replace(/\D/g, "");
  let formatted = "";
  for (let i = 0; i < value.length; i++) {
    if (i > 0 && i % 4 === 0) formatted += " ";
    formatted += value[i];
  }
  const display =
    formatted.length > 0
      ? formatted + "•••• •••• •••• ••••".slice(formatted.length)
      : "•••• •••• •••• ••••";
  return { value, formatted, display };
}

export function formatExpiryInput(raw) {
  let val = raw.replace(/\D/g, "");
  if (val.length > 2) val = `${val.slice(0, 2)}/${val.slice(2, 4)}`;
  return val;
}
