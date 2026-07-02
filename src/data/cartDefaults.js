export const DEFAULT_CART_ITEMS = [
  {
    id: "1",
    brand: "Woodland",
    name: "Premium Linen Casual Shirt",
    price: 1299,
    original: 2599,
    qty: 1,
    img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=360&fit=crop&q=80",
    size: "M",
    color: "Blue",
    colorDot: "#3b82f6",
  },
  {
    id: "2",
    brand: "Nike",
    name: "Air Zoom Running Sport Shoes",
    price: 3499,
    original: 6999,
    qty: 1,
    img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=360&fit=crop&q=80",
    size: "UK 9",
    color: "Black",
    colorDot: "#1f2937",
  },
  {
    id: "3",
    brand: "Baggit",
    name: "Premium Leather Crossbody Bag",
    price: 2199,
    original: 4399,
    qty: 1,
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&h=360&fit=crop&q=80",
    style: "Crossbody",
    color: "Tan",
    colorDot: "#92400e",
  },
];

export const COUPON_DISCOUNT = 500;

export function formatCurrency(num) {
  return `₹${num.toLocaleString("en-IN")}`;
}

export function calcCartSummary(items, couponApplied = false) {
  let subtotal = 0;
  let totalOriginal = 0;
  let itemCount = 0;

  items.forEach((item) => {
    const price = parseInt(item.price, 10);
    const original = parseInt(item.original, 10) || price * 2;
    const qty = parseInt(item.qty, 10) || 1;
    subtotal += price * qty;
    totalOriginal += original * qty;
    itemCount += qty;
  });

  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal > 999 ? 0 : 99;
  const discount = couponApplied ? COUPON_DISCOUNT : 0;
  const total = subtotal + tax + shipping - discount;
  const savings = totalOriginal - subtotal + discount;

  return { subtotal, tax, shipping, discount, total, savings, itemCount };
}
