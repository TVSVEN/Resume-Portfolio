export async function load() {
  const entries = await Promise.all(
    ["profile", "education", "projects", "achievements"].map(
      async (key) => {
        const path = "data/" + key + ".json";
        async function read(url) {
          const response = await fetch(url, { cache: "no-cache" });
          if (!response.ok) throw Error(key + " HTTP " + response.status);
          const data = await response.json();
          if (!data || !Object.keys(data).length) throw Error(key);
          return [key, data];
        }
        // Retry once with a fresh URL if an edge cache serves a stale error.
        return read(path).catch(() => read(path + "?retry=" + Date.now()));
      },
    ),
  );
  // Older cached entry points still expect this array after the Skills page was retired.
  return { skills: [], ...Object.fromEntries(entries) };
}
// Escape all data before interpolation. Reject executable URLs.
export function e(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
export function url(value) {
  return /^(https:\/\/|assets\/)[^\s]+$/.test(value) ? e(value) : "";
}
export const show = (v) =>
  e(Array.isArray(v) ? v.join(", ") : v) || "Not provided";
export const list = (items) =>
  "<ul>" + items.map((x) => "<li>" + e(x) + "</li>").join("") + "</ul>";
export const facts = (obj) =>
  "<dl>" +
  Object.entries(obj)
    .filter(([, v]) => (Array.isArray(v) ? v.some(Boolean) : !!v))
    .map(([k, v]) => `<div><dt>${e(k)}</dt><dd>${show(v)}</dd></div>`)
    .join("") +
  "</dl>";
export function fold(label, body, open = false) {
  return `<div class="fold"><button class="expand" aria-expanded="${open}">${e(label)}</button><div class="details" ${open ? "" : 'style="display:none"'}>${body}</div></div>`;
}
export function modal(title, body) {
  const d = document.querySelector("dialog");
  d.innerHTML = `<button class="close" aria-label="Close">×</button><h2 id="modalTitle">${e(title)}</h2>${body}`;
  d.showModal();
  d.querySelector(".close").onclick = () => d.close();
  $(d).children().hide().fadeIn(150);
  d.scrollTop = 0;
}
export function save(key, value) {
  try {
    localStorage.setItem("ts-" + key, JSON.stringify(value));
  } catch {
    notice("Browser storage unavailable");
  }
}
export function read(key) {
  try {
    return JSON.parse(localStorage.getItem("ts-" + key));
  } catch {
    return null;
  }
}
export function notice(msg) {
  $("#notice").stop(true, true).text(msg).fadeIn(120).delay(2200).fadeOut(200);
}
export async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    notice("Copied to clipboard");
  } catch {
    modal(
      "Copy manually",
      `<textarea aria-label="Text to copy">${e(text)}</textarea>`,
    );
    $("dialog textarea").trigger("focus").trigger("select");
  }
}
export function filterBar(values, id, label) {
  return `<select id="${id}" aria-label="${label}"><option value="">${label}</option>${[...new Set(values)].map((x) => `<option>${e(x)}</option>`).join("")}</select>`;
}
export const query = new URLSearchParams(location.search).get("q") || "";
export const matches = (text, q) =>
  text.toLowerCase().includes(q.trim().toLowerCase());
export function refresh(content) {
  $("#results")
    .stop(true, true)
    .html(content || "<p>No matches. Try another filter.</p>")
    .hide()
    .fadeIn(180);
}
