import {
  categories,
  eventGroups,
  group,
  yearOf,
  previewCertificates,
} from "./groups.js?v=8";
import { e, filterBar, query, matches, refresh } from "./data-loader.js?v=8";
export function showcase(projects, events, draw) {
  const params = new URLSearchParams(location.search);
  let tab = categories.includes(params.get("tab")) ? params.get("tab") : "All";
  const years = events.map(yearOf).filter(Boolean).sort().reverse();
  $("main")
    .append(`<p class="lead">Explore software I’ve built, hackathons I’ve taken part in and my work beyond the classroom.</p>
 <div class="tabs" role="group" aria-label="Portfolio categories">${categories.map((c) => `<button data-tab="${c}">${c}</button>`).join("")}</div>
 <div class="row filters"><input type="search" placeholder="Search projects and achievements" aria-label="Search projects and achievements" value="${e(query)}">
 ${filterBar(
   projects.map((x) => x.domain),
   "domain",
   "All domains",
 )}
 ${filterBar(
   projects.flatMap((x) => x.stack),
   "stack",
   "All technologies",
 )}
 ${filterBar(["A–Z", "Z–A"], "sort", "Featured first")}
 ${filterBar(years, "year", "All years")}
 <button class="btn primary" id="compare">Compare (0)</button>
 </div><div id="selection" class="row"></div><div id="results"></div><aside id="recent"></aside>`);
  function render() {
    const all = tab === "All",
      allowProjects = all || tab === "Projects";
    $(".tabs button").each(function () {
      $(this).attr("aria-pressed", this.dataset.tab === tab);
    });
    $("#domain,#stack,#sort,#compare,#recent,#selection").toggle(allowProjects);
    $("#year").toggle(tab !== "Projects" && years.length > 0);
    const q = $(".filters input").val(),
      sort = $("#sort").val(),
      domain = $("#domain").val(),
      stack = $("#stack").val(),
      year = $("#year").val();
    const items =
      allowProjects && !year
        ? projects.filter(
            (x) =>
              (!domain || x.domain === domain) &&
              (!stack || x.stack.includes(stack)) &&
              matches(
                [
                  x.name,
                  x.solution,
                  x.stack,
                  x.domain,
                  x.problem,
                  x.features,
                ].join(" "),
                q,
              ),
          )
        : [];
    items.sort((x, y) =>
      sort
        ? x.name.localeCompare(y.name) * (sort === "A–Z" ? 1 : -1)
        : Number(y.featured) - Number(x.featured),
    );
    const hits = events.filter(
      (x) =>
        (all || group(x) === tab) &&
        !stack &&
        !domain &&
        (!year || yearOf(x) === year) &&
        matches(Object.values(x).join(" "), q),
    );
    const compact = all && !q && !domain && !stack && !sort;
    const projectPart = items.length
      ? `<section><div class="row between"><h2>${compact ? "Featured projects" : "Projects"}</h2>${compact ? '<button class="text" data-tab="Projects">All projects ↗</button>' : ""}</div>${draw(compact ? items.filter((x) => x.featured) : items)}</section>`
      : "";
    const eventPart = eventGroups(hits, all);
    refresh(
      projectPart +
        (eventPart ? `<div id="achievements">${eventPart}</div>` : ""),
    );
  }
  $("main").on("click", "[data-tab]", function () {
    tab = this.dataset.tab;
    $(".filters select").val("");
    $(".filters input").val("");
    history.replaceState(null, "", "?tab=" + tab);
    render();
    if (!this.closest(".tabs")) $(".tabs")[0].scrollIntoView();
  });
  $(".filters").on("input change", function () {
    if (this.id === "year") $("#domain,#stack").val("");
    if (["domain", "stack"].includes(this.id)) $("#year").val("");
    render();
  });
  previewCertificates();
  render();
  if (location.hash === "#achievements")
    requestAnimationFrame(() =>
      document.getElementById("achievements")?.scrollIntoView(),
    );
  return render;
}
