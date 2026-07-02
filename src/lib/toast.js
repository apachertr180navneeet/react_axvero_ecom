let toastTimer;

export function showToast(message) {
  let toast = document.querySelector(".axvero-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "axvero-toast";
    document.body.appendChild(toast);
  }

  if (toastTimer) clearTimeout(toastTimer);
  toast.innerHTML = `<i class="bi bi-check-circle-fill"></i> ${message}`;
  toast.classList.add("show");

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}
