import { e, url, fold, list } from "./data-loader.js";
export default function ({
  profile: p,
  skills,
  projects,
  achievements: a,
  education,
}) {
  if (p.resumePDF)
    return import("./viewer.js").then((module) => module.viewer(p.resumePDF));
  const groups = [...new Set(skills.map((x) => x.category))];
  const blocks = {
    "Professional summary": e(p.intro),
    "Career objective": e(p.objective),
    Education: [
      p.course,
      p.college,
      p.university,
      p.semester,
      p.year,
      ...education.stages.slice(1).map((x) => x.school),
    ]
      .filter(Boolean)
      .map(e)
      .join(" · "),
    "Technical skills": groups
      .map(
        (g) =>
          `<div><strong>${e(g)}</strong> — ${skills
            .filter((x) => x.category === g)
            .map((x) => e(x.name))
            .join(", ")}</div>`,
      )
      .join(""),
    Projects: projects
      .map(
        (x) =>
          `<div><strong>${e(x.name)}</strong> — ${e(x.solution)} ${e(x.stack.join(", "))}</div>`,
      )
      .join(""),
    "Coursework and certifications": list(
      education.stages
        .flatMap((s) => s.coursework)
        .concat(
          a
            .filter((x) => x.confirmed && x.category === "Certifications")
            .map((x) => x.name),
        ),
    ),
    "Achievements and activities": list(
      a
        .filter(
          (x) =>
            x.name &&
            x.category !== "Certifications" &&
            (x.confirmed ||
              [
                "Volunteering",
                "Hackathons",
                "Extracurricular activities",
              ].includes(x.category)),
        )
        .map((x) => x.name),
    ),
  };
  const contact = [p.email, p.github, p.linkedin, p.city]
    .filter(Boolean)
    .map(e)
    .join(" · ");
  $("main").append(
    `<div class="row filters"><button class="btn primary print">Print Resume</button><button class="btn print" id="pdf">Save Resume as PDF</button>${url(p.resumePDF) ? `<a download href="${url(p.resumePDF)}">Download Resume</a>` : ""}</div><article class="paper"><h2>${e(p.name)}</h2>${contact || "<small>Contact details not published</small>"}${Object.entries(
      blocks,
    )
      .map(([title, body]) => fold(title, body, true))
      .join("")}</article>`,
  );
  $(".print").on("click", function () {
    if (this.id === "pdf")
      alert("Choose Save as PDF in the print dialog and select A4 paper.");
    window.print();
  });
}
