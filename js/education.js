import { e, show, facts, fold, query } from "./data-loader.js?v=7.1";
export default function ({ education: a, profile: p }) {
  const valid = (x) => Number.isFinite(x.sgpa) && x.sgpa >= 0 && x.sgpa <= 10;
  const terms = a.terms.filter(valid);
  const credits = terms.every(
    (x) => Number.isFinite(x.credits) && x.credits > 0,
  )
    ? terms.reduce((s, x) => s + x.credits, 0)
    : 0;
  $("main")
    .append(`<div class="split"><section><h2>Academic journey</h2><ol class="timeline">${a.stages.map((s, i) => `<li>${fold(s.title, facts({ Institution: i ? s.school : p.college, ...(i ? {} : { University: p.university, Course: p.course, Status: [p.semester, p.year] }), Coursework: s.coursework, Achievements: s.achievements }), query ? s.title === query : !i)}</li>`).join("")}</ol></section>
<section><h2>Academic performance</h2><p>Overall CGPA · ${show(a.cgpa ?? (credits ? (terms.reduce((s, x) => s + x.sgpa * x.credits, 0) / credits).toFixed(2) + " (weighted estimate)" : ""))}</p>
<table><thead><tr><th>Semester</th><th>SGPA</th><th>Credits</th></tr></thead><tbody>${a.terms.map((x) => `<tr><td>${e(x.semester)}</td><td>${valid(x) ? `${x.sgpa}<div class="bar" style="width:${10 * x.sgpa}%"></div>` : "—"}</td><td>${e(x.credits) || "—"}</td></tr>`).join("")}</tbody></table>${terms.length ? "" : "<p>The chart will appear once grades are available.</p>"}</section></div>`);
}
