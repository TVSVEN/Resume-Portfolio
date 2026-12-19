import { e, modal, notice } from "./data-loader.js?v=8";
const fields = {
  name: "Full name",
  introduction: "Personal introduction",
  roles: "Professional titles",
  semester: "Current semester",
  year: "Academic year",
  languages: "Languages",
  strengths: "Strengths",
  hobbies: "Hobbies",
  intro: "Career objective",
  objective: "Career goals",
  interests: "Professional interests",
  availability: "Internship availability",
  course: "Degree specialisation",
  college: "College",
  university: "University",
  city: "Location",
  email: "Professional email",
  phone: "Public phone",
  github: "GitHub",
  linkedin: "LinkedIn",
};
function field(label, name, value, type = "text", attrs = "") {
  return `<label>${e(label)}${type === "textarea" ? `<textarea name="${name}" ${attrs}>${e(value)}</textarea>` : `<input name="${name}" type="${type}" value="${e(value)}" ${attrs}>`}</label>`;
}
const score = (label, key, value) =>
  field(label, key, value, "number", 'min="0" max="10" step="0.01"');
export function editBio(current, apply) {
  const { profile: p, education: a } = current;
  modal(
    "Edit Bio-Data",
    `<p>Save keeps a draft in this browser only. Anyone using this browser profile can read it. To publish, review your exports, update the source JSON files and redeploy GitHub Pages.</p>
 <form id="draft"><div class="grid">${Object.entries(fields)
   .map(([key, label]) => {
     const array = Array.isArray(p[key]);
     const type = ["github", "linkedin"].includes(key)
       ? "url"
       : key === "email"
         ? "email"
         : ["intro", "objective", "introduction"].includes(key)
           ? "textarea"
           : "text";
     return field(
       label + (array ? " · comma separated" : ""),
       key,
       array ? p[key].join(", ") : p[key],
       type,
       ["name", "roles", "intro", "college", "course", "university"].includes(
         key,
       )
         ? "required"
         : type === "url"
           ? 'pattern="https://.+"'
           : "",
     );
   })
   .join("")}</div>
 <h3>Academic records</h3>
 ${a.stages.map((s, i) => `<fieldset><legend>${e(s.title)}</legend>${i ? field("Institution", "school" + i, s.school) : ""}${field("Qualification", "title" + i, s.qualification)}${field("Year", "year" + i, s.year)}${i ? field("Result", "result" + i, s.result) : score("Overall CGPA", "cgpa", a.cgpa)}${field("Coursework · comma separated", "courses" + i, s.coursework.join(", "))}</fieldset>`).join("")}
 <div class="grid">${a.terms.map((t, i) => `<div>${score("Semester " + t.semester + " SGPA", "sgpa" + i, t.sgpa)}${field("Semester " + t.semester + " credits", "credits" + i, t.credits, "number", 'min="0" step="0.5"')}</div>`).join("")}</div>
 <div class="row draft-actions"><button value="save" class="btn primary">Save</button><button value="preview" class="btn">Preview</button><button type="button" id="discard">Cancel</button><button type="button" id="reset">Reset</button><button value="export">Export JSON</button></div><p id="draft-status" role="status"></p></form>`,
  );
  const d = document.querySelector("dialog");
  $("#discard").on("click", () => d.close());
  $("#reset").on("click", () => {
    if (
      !confirm(
        "Discard this browser’s draft and restore the published Bio-Data?",
      )
    )
      return;
    try {
      localStorage.removeItem("ts-bio-v1");
      d.close();
      apply(null, "reset");
    } catch {
      $("#draft-status").text("Storage is unavailable.");
    }
  });
  $("#draft")[0].onsubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.target),
      value = (k) => String(form.get(k) || "").trim();
    const number = (k) => (value(k) === "" ? null : Number(value(k)));
    const list = (k) =>
      value(k)
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean);
    const data = structuredClone(current),
      profile = data.profile,
      education = data.education;
    for (const k in fields)
      profile[k] = Array.isArray(p[k]) ? list(k) : value(k) || null;
    if (!profile.name || !profile.roles.length || !profile.intro)
      return $("#draft-status").text(
        "Enter a name, professional title and objective.",
      );
    education.cgpa = number("cgpa");
    education.terms.forEach((t, i) => {
      t.sgpa = number("sgpa" + i);
      t.credits = number("credits" + i);
    });
    education.stages.forEach((s, i) => {
      if (i) {
        s.school = value("school" + i);
        s.result = value("result" + i);
      }
      s.year = value("year" + i);
      s.qualification = value("title" + i);
      s.coursework = list("courses" + i);
    });
    const mode = event.submitter.value;
    if (mode === "export") {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(
        new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
      );
      a.download = "bio-data.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      return;
    }
    if (mode === "save")
      try {
        localStorage.setItem("ts-bio-v1", JSON.stringify(data));
      } catch {
        return $("#draft-status").text(
          "Could not save locally. Export JSON instead.",
        );
      }
    d.close();
    apply(data, mode);
    notice(
      mode === "save"
        ? "Saved to this browser"
        : "Preview only · reload to exit",
    );
  };
}
