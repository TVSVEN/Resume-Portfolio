import { group } from "./groups.js?v=8";
import { modal, e, matches } from "./data-loader.js?v=8";
export function search({ projects, skills, education, achievements, profile }) {
  const records = [];
  function add(page, title, key, info) {
    records.push({ page, title, key, info });
  }
  skills.forEach((x) =>
    add("skills", x.name, x.name, [x.category, x.description]),
  );
  add("biodata", "Personal profile", "", [
    profile.name,
    profile.college,
    profile.languages,
  ]);
  add("biodata", "Email and professional links", "personal", [
    "email",
    profile.collegeEmail,
    profile.personalEmail,
    "contact",
    profile.linkedin,
    profile.github,
  ]);
  projects.forEach((x) =>
    add("projects", x.name, x.name, [
      x.domain,
      x.stack,
      x.solution,
      x.features,
    ]),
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
      add("achievements", x.name, x.name, [
        x.category,
        x.description,
        x.technologies,
        x.subject,
        group(x),
      ]),
    );
  function link(x) {
    const key = encodeURIComponent(x.key);
    if (x.page === "education") return "biodata.html?q=" + key + "#education";
    if (x.page === "biodata") return "biodata.html#" + (key || "personal");
    if (x.page === "skills") return "skills.html?q=" + key;
    return (
      "projects-achievements.html?tab=" +
      (x.page === "projects"
        ? "Projects"
        : group(achievements.find((a) => a.name === x.title))) +
      "&amp;q=" +
      key
    );
  }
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
                `<a class="hit" href="${link(x)}">${e(x.title)} <small>${x.page} ↗</small></a>`,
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
