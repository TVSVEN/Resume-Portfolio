import { e, url, facts, read } from "./data-loader.js?v=8";
import { contacts, bindCopy } from "./links.js?v=8";
import education from "./education.js?v=8";
import { editBio } from "./draft.js?v=9";
const sections = {
  personal: "Personal Profile",
  education: "Educational Qualifications",
  contact: "Contact Information",
};
export default function biodata({ profile, education: academic }) {
  const source = { profile, education: academic };
  let saved = read("bio-v1"),
    draft = saved;
  const main = $("main");
  main.html(`<div class="bio-layout"><aside class="directory"><div class="eyebrow">Bio-Data</div>
 ${Object.entries(sections)
   .map(([id, label]) => `<a href="#${id}">${label}</a>`)
   .join("")}
 <button id="editBio" class="btn">Edit Bio-Data</button>
 <a class="text" href="edit.html">Owner publishing ↗</a></aside><div id="bio"></div></div>`);
  function render(data, mode = "") {
    const p = data.profile;
    $("#bio")
      .html(`${mode ? `<div class="draft-note">${mode} · Visible only in this browser</div>` : ""}
 <section id="personal"><div class="bio-head"><img src="${url(p.portrait)}" alt="${e(p.name)}"><div><div class="eyebrow">Personal profile</div><h1>${e(p.name)}<span>.</span></h1><strong>${e(p.roles[0])}</strong><p>${e(p.introduction)}</p></div></div>
 ${facts({ "Academic status": [p.semester, p.year].filter(Boolean), Location: p.city, "Date of birth": p.birth, Languages: p.languages, Strengths: p.strengths, Hobbies: p.hobbies, "Professional interests":p.interests, Internships:p.availability })}</section>
 <section id="education"><h2>Educational Qualifications</h2></section>
 <section id="contact"><h2>Contact Information</h2>${contacts(p)}<a class="btn primary" href="contact.html">Contact Me →</a></section>`);
    education(data);
    bindCopy(p);
    if (!p.email) {
      $("#contact .channels").prepend('<button type="button" class="btn" id="addEmail">Add email address</button>');
      $("#addEmail").on("click", () => {
        $("#editBio").trigger("click");
        $("#draft input[name=email]").trigger("focus");
      });
    }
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
      id = "contact";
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
    requestAnimationFrame(() => jump(location.hash.slice(1), true)),
  );
}
