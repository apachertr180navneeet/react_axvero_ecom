export const ACCOUNT_PROFILE_DEFAULTS = {
  fullName: "Navneet Kumar",
  email: "navneet@axvero.com",
  phone: "+91 99999 88888",
  dob: "1998-06-15",
  gender: "Male",
  location: "New Delhi, India",
  memberSince: "June 2026",
  tier: "Gold Member",
};

export const ACCOUNT_ORDERS = [
  {
    id: "AXV-2026-001847",
    date: "Placed on June 18, 2026 · 3 items",
    status: "delivered",
    statusLabel: "Delivered",
    statusIcon: "bi-check-circle-fill",
    total: 8256,
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=150&h=180&fit=crop&q=80",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=150&h=180&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=150&h=180&fit=crop&q=80",
    ],
    actions: [
      { type: "reorder", label: "Reorder", icon: "bi-arrow-repeat" },
      { type: "view", label: "View Details", icon: "bi-eye", primary: true },
    ],
  },
  {
    id: "AXV-2026-001632",
    date: "Placed on June 12, 2026 · 2 items",
    status: "shipped",
    statusLabel: "Shipped",
    statusIcon: "bi-truck",
    total: 4698,
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=150&h=180&fit=crop&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=150&h=180&fit=crop&q=80",
    ],
    actions: [{ type: "track", label: "Track Order", icon: "bi-geo", primary: true }],
  },
  {
    id: "AXV-2026-001298",
    date: "Placed on May 28, 2026 · 1 item",
    status: "processing",
    statusLabel: "Processing",
    statusIcon: "bi-clock",
    total: 2199,
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=150&h=180&fit=crop&q=80",
    ],
    actions: [
      { type: "cancel", label: "Cancel", icon: "bi-x-circle", danger: true },
      { type: "view", label: "View Details", icon: "bi-eye", primary: true },
    ],
  },
];

export const ACCOUNT_ADDRESSES = [
  {
    id: "home",
    default: true,
    type: "Home",
    typeIcon: "bi-house-door",
    name: "Navneet Kumar",
    line1: "123 Fashion Avenue, Sector 44",
    line2: "Gurugram, Haryana — 122001",
    phone: "+91 99999 88888",
  },
  {
    id: "office",
    default: false,
    type: "Office",
    typeIcon: "bi-building",
    name: "Navneet Kumar",
    line1: "Tower B, 5th Floor, Cyber Hub",
    line2: "DLF Cyber City, Gurugram — 122002",
    phone: "+91 99999 77777",
  },
];

export const ACCOUNT_WISHLIST = [
  {
    id: "w1",
    name: "Cotton Cable Shirt",
    price: 1299,
    original: 2599,
    img: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?w=400&h=400&fit=crop&q=80",
  },
  {
    id: "w2",
    name: "Skyline Zip-Up Hoodie",
    price: 1999,
    original: 3499,
    img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop&q=80",
  },
  {
    id: "w3",
    name: "Classic Running Shoes",
    price: 4599,
    original: 7999,
    img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop&q=80",
  },
  {
    id: "w4",
    name: "Linen Summer Dress",
    price: 2499,
    original: 4999,
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop&q=80",
  },
];

export const ACCOUNT_NAV = [
  { id: "profile", label: "My Profile", icon: "bi-person" },
  { id: "orders", label: "My Orders", icon: "bi-box-seam" },
  { id: "addresses", label: "Saved Addresses", icon: "bi-geo-alt" },
  { id: "wishlist", label: "Wishlist", icon: "bi-heart" },
  { id: "divider" },
  { id: "password", label: "Change Password", icon: "bi-shield-lock" },
];

export function getInitials(name) {
  return (name || "NK")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function checkPasswordStrength(password) {
  let strength = 0;
  if (password.length >= 6) strength++;
  if (password.length >= 10) strength++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) strength++;

  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  const colors = ["", "#ef4444", "#f59e0b", "#059669", "#059669"];

  return {
    strength,
    label: labels[strength] || "",
    color: colors[strength] || "",
  };
}
