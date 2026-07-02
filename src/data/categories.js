export const DEFAULT_OPEN_DEPARTMENTS = ["Men's Fashion", "Beauty & Personal Care"];

export function categoryLink({ category, subcategory, type }) {
  const params = new URLSearchParams();
  if (subcategory) params.set("subcategory", subcategory);
  if (type) params.set("type", type);
  const qs = params.toString();
  return `/category/${category}${qs ? `?${qs}` : ""}`;
}

export const DEPARTMENTS = [
  {
    id: "mens",
    name: "Men's Fashion",
    icon: "bi-person-fill",
    meta: "6 subcategories • 2,400+ products",
    subcategories: [
      {
        id: "topwear",
        title: "Topwear",
        icon: "bi-tag-fill",
        defaultExpanded: true,
        items: [
          { label: "Shirts", href: categoryLink({ category: "Mens", subcategory: "Shirts" }), arrow: true },
          { label: "T-Shirts", href: categoryLink({ category: "Mens", subcategory: "T-Shirts" }), arrow: true },
          { label: "Polo Shirts", href: categoryLink({ category: "Mens", subcategory: "PoloShirts" }), arrow: true },
          { label: "Hoodies & Sweatshirts", href: categoryLink({ category: "Mens", subcategory: "Sweaters" }), arrow: true },
          { label: "Jackets & Coats", href: categoryLink({ category: "Mens", subcategory: "Jackets" }), arrow: true },
        ],
      },
      {
        id: "bottomwear",
        title: "Bottomwear",
        icon: "bi-layout-sidebar",
        meta: "4 items",
        items: [
          { label: "Jeans", href: categoryLink({ category: "Mens", subcategory: "Jeans" }), arrow: true },
          { label: "Chinos", href: categoryLink({ category: "Mens", subcategory: "Chinos" }), arrow: true },
          { label: "Joggers", href: categoryLink({ category: "Mens", subcategory: "Joggers" }), arrow: true },
          { label: "Shorts", href: categoryLink({ category: "Mens", subcategory: "Shorts" }), arrow: true },
        ],
      },
      {
        id: "footwear",
        title: "Footwear",
        icon: "bi-layers-half",
        items: [
          { label: "Sports Shoes", href: categoryLink({ category: "Footwear", type: "Sports" }), arrow: true },
          { label: "Sneakers", href: categoryLink({ category: "Footwear", type: "Sneakers" }), arrow: true },
          { label: "Casual Shoes", href: categoryLink({ category: "Footwear", type: "Casual" }), arrow: true },
          { label: "Formal Shoes", href: categoryLink({ category: "Footwear", type: "Formal" }), arrow: true },
          { label: "Sandals & Slippers", href: categoryLink({ category: "Footwear", type: "Sandals" }), arrow: true },
        ],
      },
      {
        id: "accessories",
        title: "Accessories",
        icon: "bi-gem",
        meta: "6 items",
        items: [
          { label: "Belts", href: categoryLink({ category: "Accessories", type: "Belts" }), arrow: true },
          { label: "Wallets", href: categoryLink({ category: "Accessories", type: "Wallets" }), arrow: true },
          { label: "Sunglasses", href: categoryLink({ category: "Accessories", type: "Sunglasses" }), arrow: true },
          { label: "Socks", href: categoryLink({ category: "Accessories", type: "Socks" }), arrow: true },
          { label: "Hats", href: categoryLink({ category: "Accessories", type: "Hats" }), arrow: true },
          { label: "Scarves", href: categoryLink({ category: "Accessories", type: "Scarves" }), arrow: true },
        ],
      },
      {
        id: "watches",
        title: "Watches",
        icon: "bi-watch",
        meta: "12 items",
        items: [
          { label: "Analog Watches", href: categoryLink({ category: "Accessories", type: "Analog" }), arrow: true },
          { label: "Digital Watches", href: categoryLink({ category: "Accessories", type: "Digital" }), arrow: true },
          { label: "Smartwatches", href: categoryLink({ category: "Accessories", type: "Smart" }), arrow: true },
        ],
      },
      {
        id: "bags",
        title: "Bags & Luggage",
        icon: "bi-briefcase-fill",
        meta: "8 items",
        items: [
          { label: "Backpacks", href: categoryLink({ category: "Bags", type: "Backpacks" }), arrow: true },
          { label: "Duffle Bags", href: categoryLink({ category: "Bags", type: "Duffels" }), arrow: true },
          { label: "Messenger Bags", href: categoryLink({ category: "Bags", type: "Messengers" }), arrow: true },
        ],
      },
      {
        id: "eyewear",
        title: "Eyewear",
        icon: "bi-eye-fill",
        meta: "5 items",
        items: [
          { label: "Reading Glasses", href: categoryLink({ category: "Accessories", type: "Reading" }), arrow: true },
          { label: "Computer Glasses", href: categoryLink({ category: "Accessories", type: "Computer" }), arrow: true },
        ],
      },
      {
        id: "jewellery",
        title: "Jewellery",
        icon: "bi-award-fill",
        meta: "9 items",
        items: [
          { label: "Rings & Bands", href: categoryLink({ category: "Accessories", type: "Rings" }), arrow: true },
          { label: "Bracelets", href: categoryLink({ category: "Accessories", type: "Bracelets" }), arrow: true },
        ],
      },
    ],
  },
  {
    id: "electronics",
    name: "Electronics",
    icon: "bi-laptop",
    meta: "8 subcategories • 3,100+ products",
    subcategories: [
      {
        id: "mobiles",
        title: "Mobiles & Tablets",
        icon: "bi-phone",
        meta: "15 items",
        items: [
          { label: "Smartphones", href: categoryLink({ category: "Electronics", type: "Smartphones" }) },
          { label: "Tablets", href: categoryLink({ category: "Electronics", type: "Tablets" }) },
        ],
      },
      {
        id: "laptops",
        title: "Laptops & Desktops",
        icon: "bi-display",
        meta: "10 items",
        items: [
          { label: "Laptops", href: categoryLink({ category: "Electronics", type: "Laptops" }) },
          { label: "Peripherals", href: categoryLink({ category: "Electronics", type: "Accessories" }) },
        ],
      },
      {
        id: "audio",
        title: "Audio & Speakers",
        icon: "bi-headphones",
        meta: "24 items",
        items: [
          { label: "Headphones", href: categoryLink({ category: "Electronics", type: "Headphones" }) },
          { label: "Bluetooth Speakers", href: categoryLink({ category: "Electronics", type: "Speakers" }) },
        ],
      },
    ],
  },
  {
    id: "beauty",
    name: "Beauty & Personal Care",
    icon: "bi-palette",
    meta: "5 subcategories • 4,700+ products",
    subcategories: [
      {
        id: "skincare",
        title: "Skincare",
        icon: "bi-droplet-fill",
        meta: "8 items",
        items: [
          { label: "Cleansers", href: categoryLink({ category: "Beauty", type: "Cleansers" }) },
          { label: "Moisturizers", href: categoryLink({ category: "Beauty", type: "Moisturizers" }) },
          { label: "Serums & Treatments", href: categoryLink({ category: "Beauty", type: "Serums" }) },
        ],
      },
      {
        id: "makeup",
        title: "Makeup",
        icon: "bi-brush",
        meta: "12 items",
        items: [
          { label: "Face Makeup", href: categoryLink({ category: "Beauty", type: "Face" }) },
          { label: "Eye Makeup", href: categoryLink({ category: "Beauty", type: "Eyes" }) },
          { label: "Lipsticks & Gloss", href: categoryLink({ category: "Beauty", type: "Lips" }) },
        ],
      },
      {
        id: "hair",
        title: "Hair Care",
        icon: "bi-scissors",
        meta: "6 items",
        items: [
          { label: "Shampoos", href: categoryLink({ category: "Beauty", type: "Shampoos" }) },
          { label: "Conditioners", href: categoryLink({ category: "Beauty", type: "Conditioners" }) },
        ],
      },
      {
        id: "fragrance",
        title: "Fragrance",
        icon: "bi-flower1",
        meta: "4 items",
        items: [
          { label: "Perfumes", href: categoryLink({ category: "Beauty", type: "Perfumes" }) },
          { label: "Deodorants", href: categoryLink({ category: "Beauty", type: "Deodorants" }) },
        ],
      },
    ],
  },
  {
    id: "home",
    name: "Home & Living",
    icon: "bi-house",
    meta: "7 subcategories • 5,900+ products",
    subcategories: [
      {
        id: "decor",
        title: "Home Decor",
        icon: "bi-patch-check",
        meta: "22 items",
        items: [
          { label: "Vases & Pots", href: categoryLink({ category: "HomeDecor", type: "Vases" }) },
          { label: "Wall Decor", href: categoryLink({ category: "HomeDecor", type: "WallArt" }) },
        ],
      },
      {
        id: "kitchen",
        title: "Kitchen & Dining",
        icon: "bi-egg-fried",
        meta: "35 items",
        items: [
          { label: "Cookware", href: categoryLink({ category: "HomeDecor", type: "Cookware" }) },
          { label: "Tableware", href: categoryLink({ category: "HomeDecor", type: "Tableware" }) },
        ],
      },
    ],
  },
  {
    id: "sports",
    name: "Sports & Fitness",
    icon: "bi-dribbble",
    meta: "6 subcategories • 2,200+ products",
    subcategories: [
      {
        id: "fitness",
        title: "Fitness Equipment",
        icon: "bi-activity",
        meta: "12 items",
        items: [
          { label: "Dumbbells & Weights", href: categoryLink({ category: "Sports", type: "Weights" }) },
          { label: "Treadmills", href: categoryLink({ category: "Sports", type: "Treadmills" }) },
        ],
      },
    ],
  },
  {
    id: "kids",
    name: "Kids & Baby",
    icon: "bi-emoji-smile-fill",
    meta: "5 subcategories • 1,800+ products",
    subcategories: [
      {
        id: "boys",
        title: "Boys Clothing",
        icon: "bi-backpack",
        meta: "25 items",
        items: [
          { label: "T-shirts & Shirts", href: categoryLink({ category: "Kids", type: "BoysShirts" }) },
        ],
      },
    ],
  },
  {
    id: "grocery",
    name: "Grocery & Food",
    icon: "bi-basket3-fill",
    meta: "6 subcategories • 6,100+ products",
    subcategories: [
      {
        id: "beverages",
        title: "Beverages",
        icon: "bi-cup-hot",
        meta: "75 items",
        items: [
          { label: "Coffee", href: "#" },
          { label: "Tea & Herbal", href: "#" },
        ],
      },
    ],
  },
  {
    id: "gaming",
    name: "Gaming",
    icon: "bi-controller",
    meta: "4 subcategories • 1,200+ products",
    subcategories: [
      {
        id: "console",
        title: "Console Games",
        icon: "bi-unity",
        meta: "60 items",
        items: [
          { label: "PS5 Games", href: "#" },
          { label: "Xbox Games", href: "#" },
          { label: "Nintendo Switch", href: "#" },
        ],
      },
    ],
  },
];

export function getDefaultExpandedSubs() {
  const expanded = {};
  DEPARTMENTS.forEach((dept) => {
    dept.subcategories.forEach((sub) => {
      if (sub.defaultExpanded) {
        expanded[`${dept.id}-${sub.id}`] = true;
      }
    });
  });
  return expanded;
}

export function departmentMatchesQuery(dept, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  if (dept.name.toLowerCase().includes(q)) return true;
  return dept.subcategories.some(
    (sub) =>
      sub.title.toLowerCase().includes(q) ||
      sub.items.some((item) => item.label.toLowerCase().includes(q)),
  );
}

export function subcategoryMatchInfo(sub, query) {
  if (!query) return { match: false, nestedMatch: false };
  const q = query.toLowerCase();
  const titleMatch = sub.title.toLowerCase().includes(q);
  const nestedMatch = sub.items.some((item) => item.label.toLowerCase().includes(q));
  return { match: titleMatch || nestedMatch, nestedMatch };
}
