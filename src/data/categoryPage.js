export const CATEGORY_HERO_BG = "/model.png";

export const HERO_PRODUCT_CARDS = [
  {
    id: 1,
    imageFirst: true,
    title: "Product Name in Here",
    price: "INR 300.000",
    img: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?w=200&h=200&fit=crop&q=80",
    alt: "Cotton Cable Knit Polo",
  },
  {
    id: 2,
    imageFirst: false,
    title: "Product Name in Here",
    price: "INR 300.000",
    img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=200&h=200&fit=crop&q=80",
    alt: "Loose Fit Cotton Tee",
  },
];

export const LATEST_COLLECTION = [
  {
    label: "Brown Shirt",
    img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop&q=80",
    size: "sm",
  },
  {
    label: "Patterned Trousers",
    img: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=600&h=800&fit=crop&q=80",
    size: "lg",
  },
  {
    label: "Light Blue Jeans",
    img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&h=800&fit=crop&q=80",
    size: "lg",
  },
  {
    label: "Black Patterned Tee",
    img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&h=800&fit=crop&q=80",
    size: "sm",
  },
];

export const DRESS_STYLES = [
  { label: "Casual", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=400&fit=crop&q=80", wide: true },
  { label: "Formal", img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=400&fit=crop&q=80", wide: true },
  { label: "Partywear", img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop&q=80", wide: false },
  { label: "Ethnic wear", img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=400&fit=crop&q=80", wide: true },
  { label: "Activewear", img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop&q=80", wide: false },
  { label: "Rainwear", img: "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?w=600&h=400&fit=crop&q=80", wide: true },
  { label: "Mens", img: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=600&h=400&fit=crop&q=80", wide: true },
];

export const NEW_WEEK_PRODUCTS = [1, 2, 3, 4];

export const BEST_OUTFITS = [
  {
    title: "Loose Fit Cotton Tee",
    subtitle: "Modern Style",
    price: "Rs 800",
    img: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500&h=660&fit=crop&q=80",
  },
  {
    title: "Cotton Cable Knit Polo",
    subtitle: "Casual Trend",
    price: "Rs 999",
    img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500&h=660&fit=crop&q=80",
  },
  {
    title: "Linen Long-Sleeve Shirt",
    subtitle: "Elegant Classic",
    price: "Rs 1200",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&h=660&fit=crop&q=80",
  },
  {
    title: "Textured Patterned Tee",
    subtitle: "Urban Edge",
    price: "Rs 599",
    img: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=500&h=660&fit=crop&q=80",
  },
];

export const FEATURED_COLLECTIONS = [
  { title: "Dark Textured Tee", subtitle: "New Season", img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&h=660&fit=crop&q=80", tall: false },
  { title: "Classic Plaid & Jeans", subtitle: "Essential Fit", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=860&fit=crop&q=80", tall: true },
  { title: "Classic Blue Tee", subtitle: "Sportswear", img: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&h=660&fit=crop&q=80", tall: false },
  { title: "Minimalist White Outfit", subtitle: "Summer Style", img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&h=660&fit=crop&q=80", tall: false },
  { title: "Vintage Flannel Shirt", subtitle: "Retro Vibes", img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500&h=660&fit=crop&q=80", tall: false },
];

export function formatCategoryName(slug) {
  if (!slug) return "Westernwear";
  return slug
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ");
}

export function getActiveSubcategory(searchParams) {
  return (
    searchParams.get("subcategory") ||
    searchParams.get("type") ||
    searchParams.get("brand") ||
    "Shirts"
  );
}
