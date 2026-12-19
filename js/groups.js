import { e, url, facts, modal } from "./data-loader.js?v=8";
export const categories = [
  "All",
  "Projects",
  "Certifications",
  "Hackathons",
  "Awards",
  "Activities",
];
export function group(x) {
  return categories.includes(x.category) ? x.category : "Activities";
}
export function yearOf(x) {
  return String(x.date || "").match(/\b(?:19|20)\d{2}\b/)?.[0] || "";
}
export function eventGroups(records, all) {
  return categories
    .slice(2)
    .map((category) => {
      const items = records.filter((x) => group(x) === category);
      if (!items.length) return "";
      return `<section class="events ${category}" id="${category}"><div class="row between"><h2>${category}</h2>${all ? `<button class="text" data-tab="${category}">Explore ${category.toLowerCase()} ↗</button>` : ""}</div><div class="event-list">${items
        .map((x) => {
          const info = {
            Organisation: x.organiser || x.issuer,
            Subject: x.subject,
            Technologies: x.technologies,
            Contribution: x.contribution,
            "Learning outcomes": x.learning,
            Result: x.confirmed ? x.result : null,
          };
          return `<article><small>${[x.featured ? "★ Featured" : "", x.date, x.category === "Volunteering" ? "Volunteering" : "", x.confirmed === false ? (category === "Awards" ? "Award unconfirmed" : "Coursework") : ""].filter(Boolean).map(e).join(" · ")}</small><h3>${e(x.name)}</h3><p>${e(x.description)}</p>
 ${Object.values(info).some(Boolean) ? `<details><summary>Details</summary>${facts(info)}</details>` : ""}
 <div class="row">${x.project ? `<button class="text" data-view="${e(x.project)}">View ${e(x.project)} ↗</button>` : ""}${url(x.credential) ? `<a href="${url(x.credential)}">Credential ↗</a>` : ""}${url(x.certificate) ? `<button class="btn" data-cert="${e(x.certificate)}">Preview certificate</button>` : ""}</div></article>`;
        })
        .join("")}</div></section>`;
    })
    .join("");
}
export function previewCertificates() {
  $("#results").on("click", "[data-cert]", function () {
    const src = url(this.dataset.cert);
    modal(
      "Certificate",
      `${/\.pdf$/i.test(src) ? `<iframe title="Certificate" src="${src}"></iframe>` : `<img src="${src}" alt="Certificate">`}<a class="btn" href="${src}" download>Download certificate</a>`,
    );
  });
}
