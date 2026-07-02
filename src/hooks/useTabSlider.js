import { useCallback, useEffect, useRef, useState } from "react";

function getVisibleCardsCount() {
  const width = window.innerWidth;
  if (width <= 576) return 1;
  if (width <= 991) return 2;
  return 3;
}

export function useTabSlider({ cardSelector, getCategoryClass }) {
  const trackRef = useRef(null);
  const [category, setCategory] = useState("men");
  const [index, setIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  const itemClass = getCategoryClass(category);

  const updateSlider = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const items = track.querySelectorAll(`.${itemClass}`);
    const visibleCount = getVisibleCardsCount();
    const newMaxIndex = Math.max(0, items.length - visibleCount);

    setMaxIndex(newMaxIndex);
    setIndex((current) => {
      const clampedIndex = Math.min(current, newMaxIndex);

      if (items.length > 0) {
        const cardWidth = items[0].getBoundingClientRect().width;
        const gap = 24;
        track.style.transform = `translateX(-${clampedIndex * (cardWidth + gap)}px)`;
      }

      return clampedIndex;
    });
  }, [itemClass]);

  const switchCategory = useCallback(
    (cat) => {
      const track = trackRef.current;
      if (!track) return;

      setCategory(cat);
      setIndex(0);
      track.style.transform = "translateX(0)";

      track.querySelectorAll(cardSelector).forEach((item) => {
        const targetClass = getCategoryClass(cat);
        item.style.display = item.classList.contains(targetClass) ? "flex" : "none";
      });

      requestAnimationFrame(() => updateSlider());
    },
    [cardSelector, getCategoryClass, updateSlider],
  );

  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);

  const next = useCallback(() => {
    setIndex((i) => Math.min(maxIndex, i + 1));
  }, [maxIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const items = track.querySelectorAll(`.${itemClass}`);
    const visibleCount = getVisibleCardsCount();
    const newMaxIndex = Math.max(0, items.length - visibleCount);
    const clampedIndex = Math.min(index, newMaxIndex);

    setMaxIndex(newMaxIndex);

    if (items.length > 0) {
      const cardWidth = items[0].getBoundingClientRect().width;
      const gap = 24;
      track.style.transform = `translateX(-${clampedIndex * (cardWidth + gap)}px)`;
    }
  }, [index, itemClass]);

  useEffect(() => {
    window.addEventListener("resize", updateSlider);
    return () => window.removeEventListener("resize", updateSlider);
  }, [updateSlider]);

  useEffect(() => {
    switchCategory("men");
  }, [switchCategory]);

  const canPrev = index > 0;
  const canNext = index < maxIndex;

  return { trackRef, category, switchCategory, prev, next, canPrev, canNext };
}

