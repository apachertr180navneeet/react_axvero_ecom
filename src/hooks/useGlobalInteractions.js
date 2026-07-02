import { useEffect } from "react";
import { showToast } from "@/lib/toast";
import { useCartStore } from "@/stores/cartStore";

export function useGlobalInteractions() {
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    const onClick = (e) => {
      const wishlistBtn = e.target.closest(".wishlist-btn, .must-have-wishlist");
      if (wishlistBtn) {
        e.preventDefault();
        e.stopPropagation();
        const icon = wishlistBtn.querySelector("i");
        if (!icon) return;
        if (icon.classList.contains("bi-heart")) {
          icon.classList.remove("bi-heart");
          icon.classList.add("bi-heart-fill");
          wishlistBtn.classList.add("wishlist-active");
          showToast("Added to wishlist!");
        } else {
          icon.classList.remove("bi-heart-fill");
          icon.classList.add("bi-heart");
          wishlistBtn.classList.remove("wishlist-active");
          showToast("Removed from wishlist");
        }
        return;
      }

      const cartBtn = e.target.closest(".add-cart-btn, .new-col-plus-btn");
      if (cartBtn) {
        e.preventDefault();
        e.stopPropagation();
        addItem({ id: Date.now(), name: "Product", price: 0 });
        showToast("Added to cart!");
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [addItem]);
}
