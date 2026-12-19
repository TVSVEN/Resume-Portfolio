import { e, facts, fold, query } from "./data-loader.js?v=8";
export default function ({ education: a, profile: p }) {
  $("#education")
    .append(`<div class="academics"><section><div class="row between"><h3>Academic journey</h3>${a.cgpa != null ? `<strong class="overall">Overall CGPA · ${e(a.cgpa)}</strong>` : ""}</div><ol class="timeline">${a.stages.map((s, i) => `<li>${fold(s.title, facts({ Qualification: s.qualification, Year: s.year, Result: s.result, Institution: i ? s.school : p.college, ...(i ? {} : { University: p.university, Course: p.course, Status: [p.semester, p.year] }), Coursework: s.coursework, "Academic distinctions": s.achievements }), query ? s.title === query : !i)}</li>`).join("")}</ol></section></div>`);
}
