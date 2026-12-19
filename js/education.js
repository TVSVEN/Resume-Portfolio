import { e, show, facts, fold, query } from "./data-loader.js?v=8";
export default function ({ education: a, profile: p }) {
  const valid = (x) => Number.isFinite(x.sgpa) && x.sgpa >= 0 && x.sgpa <= 10;
  const terms = a.terms.filter(valid);
  const credits = terms.every(
    (x) => Number.isFinite(x.credits) && x.credits > 0,
  )
    ? terms.reduce((s, x) => s + x.credits, 0)
    : 0;
  $("#education")
    .append(`<div class="academics"><section><h3>Academic journey</h3><ol class="timeline">${a.stages.map((s, i) => `<li>${fold(s.title, facts({ Qualification: s.qualification, Year: s.year, Result: s.result, Institution: i ? s.school : p.college, ...(i ? {} : { University: p.university, Course: p.course, Status: [p.semester, p.year] }), Coursework: s.coursework, "Academic distinctions": s.achievements }), query ? s.title === query : !i)}</li>`).join("")}</ol></section>
<section><h3>Academic performance</h3><p>Overall CGPA · ${show(a.cgpa ?? (credits ? (terms.reduce((s, x) => s + x.sgpa * x.credits, 0) / credits).toFixed(2) + " (weighted estimate)" : ""))}</p>
<table><thead><tr><th>Semester</th><th>SGPA</th><th>Credits</th></tr></thead><tbody>${a.terms.map((x) => `<tr><td>${e(x.semester)}</td><td>${valid(x) ? `${x.sgpa}<div class="bar" style="width:${10 * x.sgpa}%"></div>` : "—"}</td><td>${e(x.credits) || "—"}</td></tr>`).join("")}</tbody></table>${terms.length ? "" : "<p>The chart will appear once grades are available.</p>"}</section></div>`);
}
