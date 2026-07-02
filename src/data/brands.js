export const BRAND_CATEGORIES = ["All", "Fashion", "Beauty", "Electronics", "Home", "Kids"];

export const TRENDING_BRANDS = ["Nike", "Adidas", "Levi's", "Samsung", "Sony", "Apple", "Zara"];

export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const FEATURED_BRANDS = [
  {
    name: "Nike",
    title: "Discover Nike",
    category: "Fashion",
    slug: "Nike",
    categoryLink: "Mens",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=600&fit=crop&q=80",
    icon: "bi-lightning-fill",
  },
  {
    name: "Levi's",
    title: "Original Levi's",
    category: "Fashion",
    slug: "Levis",
    categoryLink: "Mens",
    img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=600&fit=crop&q=80",
    icon: "bi-shield-check",
  },
  {
    name: "Intel",
    title: "Future-proof Intel",
    category: "Electronics",
    slug: "Intel",
    categoryLink: "Electronics",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=600&fit=crop&q=80",
    icon: "bi-cpu",
  },
  {
    name: "L'Oréal",
    title: "Because You're Worth It",
    category: "Beauty",
    slug: "LOreal",
    categoryLink: "Women",
    img: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&h=600&fit=crop&q=80",
    icon: "bi-flower1",
  },
];

export const BRANDS_BY_LETTER = {
  A: [
    { name: "Adidas", category: "Fashion", categoryLink: "Mens", slug: "Adidas", icon: "bi-activity", products: 140, badge: "trending" },
    { name: "Apple", category: "Electronics", categoryLink: "Electronics", slug: "Apple", icon: "bi-apple", products: 410 },
    { name: "Amazon", category: "Home", categoryLink: "HomeDecor", slug: "Amazon", icon: "bi-cart3", products: 250 },
    { name: "Armani", category: "Fashion", categoryLink: "Mens", slug: "Armani", icon: "bi-gem", products: 160 },
    { name: "Asus", category: "Electronics", categoryLink: "Electronics", slug: "Asus", icon: "bi-cpu", products: 125 },
    { name: "Avon", category: "Beauty", categoryLink: "Beauty", slug: "Avon", icon: "bi-flower1", products: 90 },
  ],
  B: [
    { name: "Bosch", category: "Home", categoryLink: "HomeDecor", slug: "Bosch", icon: "bi-wrench", products: 180 },
    { name: "Bose", category: "Electronics", categoryLink: "Electronics", slug: "Bose", icon: "bi-headphones", products: 110, badge: "premium" },
    { name: "Burberry", category: "Fashion", categoryLink: "Mens", slug: "Burberry", icon: "bi-umbrella", products: 220 },
    { name: "Benefit", category: "Beauty", categoryLink: "Beauty", slug: "Benefit", icon: "bi-sparkles", products: 95 },
    { name: "Balenciaga", category: "Fashion", categoryLink: "Mens", slug: "Balenciaga", icon: "bi-bag", products: 135 },
    { name: "Puma", category: "Fashion", categoryLink: "Mens", slug: "Puma", icon: "bi-lightning", products: 190 },
  ],
  C: [
    { name: "Canon", category: "Electronics", categoryLink: "Electronics", slug: "Canon", icon: "bi-camera", products: 140 },
    { name: "Coach", category: "Fashion", categoryLink: "Bags", slug: "Coach", icon: "bi-briefcase", products: 120 },
    { name: "Casio", category: "Electronics", categoryLink: "Accessories", slug: "Casio", icon: "bi-watch", products: 80, badge: "new" },
    { name: "Cisco", category: "Electronics", categoryLink: "Electronics", slug: "Cisco", icon: "bi-cloud", products: 70 },
  ],
};

export function loadBrandHistory() {
  try {
    return JSON.parse(localStorage.getItem("viewedBrands")) || [];
  } catch {
    return [];
  }
}

export function saveBrandHistory(history) {
  localStorage.setItem("viewedBrands", JSON.stringify(history));
}

export function trackBrandView(brandName) {
  let history = loadBrandHistory();
  history = history.filter((item) => item !== brandName);
  history.unshift(brandName);
  if (history.length > 5) history.pop();
  saveBrandHistory(history);
  return history;
}

export function clearBrandHistory() {
  localStorage.removeItem("viewedBrands");
}
