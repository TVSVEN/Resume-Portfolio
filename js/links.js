import { e, url, copy } from "./data-loader.js?v=8";
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export function contacts(p) {
  return `<div class="channels">${isEmail(p.email) ? `<div><a href="mailto:${encodeURIComponent(p.email)}">${e(p.email)}</a> <button class="text" id="emailCopy">Copy email address</button></div>` : ""}
 ${["GitHub", "LinkedIn"]
   .map((label) => {
     const path = url(p[label.toLowerCase()]);
     return path
       ? `<a href="${path}" target="_blank" rel="noopener">${label} ↗</a>`
       : "";
   })
   .join("")}
 ${p.phone ? `<a href="tel:${e(p.phone.replace(/[^+\d]/g, ""))}">${e(p.phone)}</a>` : ""}</div>`;
}
export function bindCopy(p) {
  $("#emailCopy").on("click", () => copy(p.email));
}
