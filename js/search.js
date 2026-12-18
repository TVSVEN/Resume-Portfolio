import { modal, e, matches } from "./data-loader.js";
export function search({ projects, skills, education, achievements, profile }) {
  const records = [];
  function add(page, title, key, info) {
    records.push({ page, title, key, info });
  }
  projects.forEach((x) =>
    add("projects", x.name, x.name, [
      x.domain,
      x.stack,
      x.solution,
      x.features,
    ]),
  );
  skills.forEach((x) =>
    add("skills", x.name, x.name, [x.category, x.description]),
  );
  education.stages.forEach((x, i) =>
    add("education", x.title, x.title, [
      x.school,
      x.coursework,
      i ? "" : profile.college,
      i ? "" : profile.university,
    ]),
  );
  achievements
    .filter((x) => x.name)
    .forEach((x) =>
      add("achievements", x.name, x.category, [x.category, x.description]),
    );
  $("#search").on("click", () => {
    modal(
      "Search portfolio",
      '<input type="search" autofocus placeholder="Search projects, skills, education…" aria-label="Search portfolio"><div id="hits"></div>',
    );
    $("dialog input")
      .on("input", function () {
        $("#hits").html(
          records
            .filter((x) =>
              matches([x.page, x.title, x.info].join(" "), this.value),
            )
            .map(
              (x) =>
                `<a class="hit" href="${x.page}.html?q=${encodeURIComponent(x.key)}">${e(x.title)} <small>${x.page} ↗</small></a>`,
            )
            .join("") || "No results",
        );
      })
      .trigger("input")
      .trigger("focus");
  });
  $(document).on("keydown", (event) => {
    if (event.ctrlKey && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (!$("dialog")[0].open) $("#search").trigger("click");
    }
  });
}
