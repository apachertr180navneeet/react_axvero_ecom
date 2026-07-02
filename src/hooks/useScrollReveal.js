import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  // Include content slightly below the fold (hero is ~85vh)
  return rect.top < window.innerHeight * 1.25 && rect.bottom > 0;
}

export function useScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    let observer;

    const init = () => {
      const elements = document.querySelectorAll(".reveal");
      if (!elements.length) return;

      observer?.disconnect();

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
      );

      elements.forEach((el) => {
        el.classList.remove("revealed");
        if (isInViewport(el)) {
          el.classList.add("revealed");
        } else {
          observer.observe(el);
        }
      });
    };

    const frame = requestAnimationFrame(init);

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);
}

export function useStickyHeader() {
  useEffect(() => {
    const header = document.querySelector(".main-header");
    const backToTop = document.getElementById("backToTop");
    if (!header) return;

    const onScroll = () => {
      if (window.scrollY > 10) header.classList.add("scrolled");
      else header.classList.remove("scrolled");

      if (backToTop) {
        if (window.scrollY > 500) backToTop.classList.add("visible");
        else backToTop.classList.remove("visible");
      }
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}
