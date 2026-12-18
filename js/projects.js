import {
  e,
  url,
  show,
  facts,
  list,
  modal,
  filterBar,
  query,
  matches,
  refresh,
  read,
  save,
  notice,
} from "./data-loader.js?v=7.1";
const fields = (x) => ({
  Domain: x.domain,
  Technologies: x.stack,
  Features: x.features,
  Status: x.status,
  "Learning outcomes": x.learning,
});
export function catalogue(items, home = false, selected = new Set()) {
  return items
    .map(
      (
        x,
      ) => `<article class="work"><figure><img loading="lazy" src="${url(x.screenshots[0]) || url(x.image)}" alt="${e(x.name)} ${x.screenshots.length ? "screenshot" : "illustrated placeholder"}"><figcaption>${x.screenshots.length ? "Screenshot" : "Cover illustration"}</figcaption></figure><div><small>${e(x.domain)} ${x.featured ? " · ★ Featured" : ""}</small><h3>${e(x.name)}</h3><p>${e(x.solution)}</p>
${home ? `<a class="text" href="projects.html?q=${encodeURIComponent(x.name)}">View project ↗</a>` : `<details><summary>Approach</summary><p>${e(x.problem)}</p>${list(x.features)}</details><div class="row"><button class="text" data-view="${e(x.name)}">Project details ↗</button><label><input type="checkbox" value="${e(x.name)}" ${selected.has(x.name) ? "checked" : ""}> Compare</label></div>`}</div></article>`,
    )
    .join("");
}
export default function ({ projects: p }) {
  const chosen = new Set();
  const get = (name) => p.find((x) => x.name === name);
  let history = read("recent");
  history = Array.isArray(history) ? history.filter(get) : [];
  $("main").append(
    `<div class="row filters"><input type="search" placeholder="Search projects" aria-label="Search projects" value="${e(query)}">${filterBar(
      p.map((x) => x.domain),
      "domain",
      "All domains",
    )}${filterBar(
      p.flatMap((x) => x.stack),
      "stack",
      "All technologies",
    )}${filterBar(["A–Z", "Z–A"], "sort", "Featured first")}<button class="btn primary" id="compare">Compare (0)</button></div><div id="selection" class="row"></div><div id="results"></div><aside id="recent"></aside>`,
  );
  function render() {
    const sort = $("#sort").val();
    const items = p.filter(
      (x) =>
        (!$("#domain").val() || x.domain === $("#domain").val()) &&
        (!$("#stack").val() || x.stack.includes($("#stack").val())) &&
        matches(
          [x.name, x.solution, x.stack, x.domain, x.features].join(" "),
          $(".filters input").val(),
        ),
    );
    items.sort((a, b) =>
      sort
        ? a.name.localeCompare(b.name) * (sort === "A–Z" ? 1 : -1)
        : Number(b.featured) - Number(a.featured),
    );
    refresh(catalogue(items, false, chosen));
  }
  function recent() {
    $("#recent").html(
      history.length
        ? `<h2>Recently viewed</h2><div class="row">${history.map((name) => `<button data-view="${e(name)}">${e(name)} ↗</button>`).join("")}<button id="clear">Clear history</button></div>`
        : "",
    );
    save("recent", history);
  }
  $(".filters").on("input change", render);
  $("main")
    .on("click", "#clear", () => {
      history = [];
      recent();
    })
    .on("click", "[data-view]", function () {
      const x = get(this.dataset.view);
      history = [x.name, ...history.filter((n) => n !== x.name)].slice(0, 3);
      recent();
      modal(
        x.name,
        `<h3>Problem</h3><p>${e(x.problem)}</p><h3>Solution</h3><p>${e(x.solution)}</p>${facts(fields(x))}<div class="row">${["github", "demo"].map((k) => (url(x[k]) ? `<a href="${url(x[k])}">${k === "github" ? "GitHub" : "Live demo"} ↗</a>` : "")).join("")}</div><div class="gallery">${
          x.screenshots
            .filter(url)
            .map(
              (src, i) =>
                `<img loading="lazy" src="${url(src)}" alt="${e(x.name)} screenshot ${i + 1}">`,
            )
            .join("") || "Screenshots not available"
        }</div>`,
      );
    });
  function selection() {
    $("#compare").text("Compare (" + chosen.size + ")");
    $("#selection").html(
      [...chosen]
        .map((n) => `<button value="${e(n)}">Remove ${e(n)} ×</button>`)
        .join(""),
    );
  }
  $("#results").on("change", ":checkbox", function () {
    if (this.checked && chosen.size >= 3) {
      this.checked = false;
      return notice("Choose up to three projects");
    }
    if (this.checked) chosen.add(this.value);
    else chosen.delete(this.value);
    selection();
  });
  $("#selection").on("click", "button", function () {
    chosen.delete(this.value);
    selection();
    render();
  });
  $("#compare").on("click", () => {
    if (chosen.size < 2)
      return notice("Select two or three projects to compare");
    const items = [...chosen].map(get);
    modal(
      "Compare projects",
      `<table><thead><tr><th>Project</th>${items.map((x) => `<th>${e(x.name)}</th>`).join("")}</tr></thead><tbody>${Object.keys(
        fields(items[0]),
      )
        .map(
          (key) =>
            `<tr><th>${key}</th>${items.map((x) => `<td>${show(fields(x)[key])}</td>`).join("")}</tr>`,
        )
        .join("")}</tbody></table>`,
    );
  });
  render();
  recent();
}
