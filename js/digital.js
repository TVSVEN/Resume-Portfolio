import { e, url, facts } from "./data-loader.js?v=8";
export function actions(p) {
  return url(p.resumePDF)
    ? `<a class="btn primary" href="resume.html?view=pdf">View Resume ↗</a><a class="btn" href="${url(p.resumePDF)}" download="Thejas-Sudhakaran-Resume.pdf">Download Resume ↓</a>`
    : "";
}
const tags = (items) =>
  '<div class="badges">' +
  items.map((x) => "<span>" + e(x) + "</span>").join("") +
  "</div>";
function heading(label, path) {
  return `<h2><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>${label}</h2>`;
}
function timeline(title, entries) {
  if (!entries?.length) return "";
  return `<section>${heading(title, "M2 9L12 4L22 9L12 14ZM6 12V17Q12 22 18 17V12M22 9V16")}<ol class="journey">${entries
    .map((line) => {
      const [year, name, institution, score] = line
        .split("|")
        .map((x) => e(x.trim()));
      return `<li><small>${year}</small>${name ? "<h3>" + name + "</h3>" : ""}${institution || ""}${score ? "<strong>" + score + "</strong>" : ""}</li>`;
    })
    .join("")}</ol></section>`;
}
function abilities(items) {
  if (!items?.length) return "";
  const groups = {
    Programming: ["C", "Python", "Java", "JavaScript"],
    "Web & frameworks": [
      "HTML5",
      "CSS3",
      "React",
      "jQuery",
      "Spring Boot",
      "Flask",
      "FastAPI",
      "SQLAlchemy",
    ],
    "Data & tools": [
      "MySQL",
      "SQLite",
      "Git",
      "GitHub",
      "Visual Studio Code",
      "MySQL Workbench",
      "JSON",
    ],
    "Operating systems": ["Windows", "Ubuntu", "Linux", "Android"],
    "Computer science": [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Computer Networks",
      "Database Management Systems",
      "Operating Systems",
    ],
  };
  const grouped = Object.values(groups).flat();
  groups.Other = items.filter((x) => !grouped.includes(x));
  return `<section>${heading("Technical skills", "M8 6L2 12L8 18M16 6L22 12L16 18M14 3L10 21")}${Object.entries(
    groups,
  )
    .map(([label, all]) => {
      const selected = all.filter((x) => items.includes(x));
      return selected.length ? `<h3>${label}</h3>${tags(selected)}` : "";
    })
    .join("")}</section>`;
}
function entries(title, lines, projects = false) {
  if (!lines?.length) return "";
  return `<section>${heading(title, projects ? "M2 6H9L11 8H22V20H2Z" : "M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z")}${lines
    .map((line) => {
      const [label, description, stack] = line.split("|").map((x) => x.trim());
      return `<article class="${projects ? "case" : "activity"}"><h3>${e(label)}</h3>${description ? `<p>${e(description)}</p>` : ""}${stack ? tags(stack.split(",").map((x) => x.trim())) : ""}</article>`;
    })
    .join("")}</section>`;
}
export function digital(p, preview = false) {
  const contact = ["GitHub", "LinkedIn"]
    .map((x) =>
      url(p[x.toLowerCase()])
        ? `<a class="text" href="${url(p[x.toLowerCase()])}" rel="noopener" target="_blank">${x} ↗</a>`
        : "",
    )
    .join("");
  return `<article class="digital"><div class="cv-head">
 <img src="${url(p.portrait)}" alt="${e(p.name)}">
 <div><div class="eyebrow">${e(p.roles[0])}</div><h1>${e(p.name)}<span>.</span></h1><p>${e(p.intro)}</p>
 <div class="row">${contact}${preview ? "" : actions(p)}${preview ? "" : '<button class="btn print-digital">Print / Save PDF</button>'}</div></div></div>
 <div class="cv-columns"><aside>
 ${timeline("Education", p.qualifications?.split("\n").filter(Boolean))}
 ${abilities(p.technical)}
 ${facts({ Course: p.course, College: p.college, University: p.university, Status: [p.semester, p.year].filter(Boolean), Location: p.city, "Date of birth": p.birth, Email: p.email, Phone: p.phone, Languages: p.languages, Hobbies: p.hobbies, Interests: p.interests, Strengths: p.strengths, Availability: p.availability })}
 </aside><div>
 ${p.objective ? `<section><h2>Career objective</h2><p>${e(p.objective)}</p></section>` : ""}
 ${timeline("Experience", p.work)}
 ${entries("Selected projects", p.highlights, true)}
 ${entries("Certifications", p.certifications)}
 ${entries("Achievements & awards", p.achievements)}
 ${entries("Hackathons & activities", p.activities)}
 </div></div></article>`;
}

// Compose the public timeline from the same rows as Bio-Data.
export function academicLines(profile, education) {
  return education.stages
    .map((stage, i) =>
      [
        stage.year,
        stage.qualification,
        i ? stage.school : profile.college,
        i
          ? stage.result
          : education.cgpa == null
            ? ""
            : "CGPA " + education.cgpa + "/10",
      ].join(" | "),
    )
    .join("\n");
}
export function activityLines(items) {
  return items
    .filter(
      (x) =>
        x.confirmed &&
        [
          "Hackathons",
          "Volunteering",
          "Activities",
          "Extracurricular activities",
        ].includes(x.category),
    )
    .map((x) => x.name + " | " + (x.description || ""));
}
