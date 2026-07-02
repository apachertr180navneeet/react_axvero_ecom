import confetti from "canvas-confetti";

export function fireConfetti() {
  const duration = 4 * 1000;
  const end = Date.now() + duration;
  const colors = ["#6A0DAD", "#A855F0", "#059669", "#3b82f6"];

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors,
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };

  frame();
}
