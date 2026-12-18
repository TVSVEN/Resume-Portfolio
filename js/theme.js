try {
  document.documentElement.dataset.theme =
    JSON.parse(localStorage.getItem("ts-theme")) || "light";
} catch {}
