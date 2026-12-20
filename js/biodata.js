import { e, url, facts, read, copy } from "./data-loader.js?v=8";
import { contacts, isEmail } from "./links.js?v=8";
import education, { cgpaLabel } from "./education.js?v=13";
import { editBio } from "./draft.js?v=12";
const sections = {
  personal: "Personal Profile",
  education: "Educational Qualifications",
};
export default function biodata({ profile, education: academic }) {
  const source = { profile, education: academic };
  let saved = read("bio-v1"),
    draft = saved;
  if (saved?.profile) {
    for (const key of ["collegeEmail", "personalEmail"]) {
      if (!(key in saved.profile)) saved.profile[key] = profile[key];
    }
  }
  const main = $("main");
  main.html(`<div class="bio-layout"><aside class="directory"><div class="eyebrow">Bio-Data</div>
 ${Object.entries(sections)
   .map(([id, label]) => `<a href="#${id}">${label}</a>`)
   .join("")}
 <button id="editBio" class="btn">Edit Bio-Data</button>
 <a class="text" href="edit.html">Owner publishing ↗</a></aside><div id="bio"></div></div>`);
  function render(data, mode = "") {
    const p = data.profile;
    const emails = [
      ["College email", p.collegeEmail],
      ["Personal email", p.personalEmail],
    ].filter(([, address]) => isEmail(address));
    const emailRows = emails
      .map(
        ([label, address], i) =>
          `<div><dt>${label}</dt><dd class="bio-address"><a href="mailto:${e(address)}">${e(address)}</a><button type="button" class="text" data-copy-address="${i}" aria-label="Copy ${label.toLowerCase()}">Copy</button></dd></div>`,
      )
      .join("");
    $("#bio")
      .html(`${mode ? `<div class="draft-note">${mode} · Visible only in this browser</div>` : ""}
 <section id="personal"><div class="bio-head"><img src="${url(p.portrait)}" alt="${e(p.name)}"><div><div class="eyebrow">Personal profile</div><h1>${e(p.name)}</h1><strong>${e(p.roles[0])}</strong><p>${e(p.introduction)}</p>${cgpaLabel(data.education)}</div></div>
 ${facts({ "Academic status": [p.semester, p.year].filter(Boolean), Location: p.city, "Date of birth": p.birth, Languages: p.languages, Strengths: p.strengths, Hobbies: p.hobbies, "Professional interests": p.interests, Internships: p.availability })}
 ${emailRows ? `<dl id="emails">${emailRows}</dl>` : ""}
 ${contacts({ ...p, email: null })}</section>
 <section id="education"><h2>Educational Qualifications</h2></section>
 `);
    education(data);
    $("#emails button").on("click", function () {
      copy(emails[this.dataset.copyAddress][1]);
    });
    active();
  }
  const offset = () => $("header").outerHeight() + 24;
  function active() {
    let id = "personal";
    for (const key of Object.keys(sections))
      if (
        document.getElementById(key)?.getBoundingClientRect().top <=
        offset() + 5
      )
        id = key;
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2)
      id = "education";
    $(".directory a[href^='#']")
      .removeAttr("aria-current")
      .filter('[href="#' + id + '"]')
      .attr("aria-current", "location");
  }
  function jump(id, instant = false) {
    if (!Object.hasOwn(sections, id)) return;
    $("html,body")
      .stop(true)
      .animate(
        { scrollTop: $("#" + id).offset().top - offset() },
        instant ? 0 : 340,
      );
  }
  $(".directory").on("click", "a[href^='#']", function (event) {
    event.preventDefault();
    history.pushState(null, "", this.hash);
    jump(this.hash.slice(1));
  });
  $(window)
    .on("scroll resize", active)
    .on("popstate", () => jump(location.hash.slice(1) || "personal"));
  render(saved || source, saved ? "Saved draft" : "");
  $("#editBio").on("click", () =>
    editBio(draft || source, (data, mode) => {
      draft = data;
      render(
        data || source,
        mode === "preview" ? "Unsaved preview" : data ? "Saved draft" : "",
      );
      jump("personal");
    }),
  );
  document.fonts.ready.then(() =>
    requestAnimationFrame(() =>
      jump(
        location.hash === "#contact" ? "personal" : location.hash.slice(1),
        true,
      ),
    ),
  );
}
