import { load, e, url, show, facts, copy } from "./data-loader.js";
import { navigation } from "./navigation.js";
import { search } from "./search.js";
import { animate } from "./animations.js";
import { catalogue } from "./projects.js";

function home({ profile: p, skills, projects }) {
  const selected = projects.filter((x) => x.featured);
  const tech = skills.filter((x) => x.featured).map((x) => x.name);
  const [first, ...last] = p.name.split(" ");
  $("main").html(`<section class="hero"><div class="intro">
<div class="eyebrow">Personal portfolio</div>
<h1>${e(first)}<br>${e(last.join(" "))}<span>.</span></h1>
<div class="role">${e(p.roles[0])}</div>
<p>${e(p.intro)} ${e(p.objective)}</p>
<div class="row"><a class="btn primary" href="resume.html"><svg viewBox="0 0 24 24"><path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h6"/></svg>View Resume</a>${p.resumePDF ? `<a class="btn" href="${url(p.resumePDF)}" download>Download Resume ↓</a>` : ""}<a class="btn" href="projects.html">Explore Projects <b>↗</b></a><a class="text" href="contact.html">Contact Me →</a></div></div>
<figure class="art"><div class="frame"><img src="${url(p.portrait) || "assets/images/landscape.svg"}" alt="${p.portrait ? e(p.name) : "Illustrated evergreen mountains and lake beneath a golden sun"}"></div><i aria-hidden="true">✦</i><figcaption>${e(p.year)} &nbsp; / &nbsp; ${e(p.semester)}</figcaption></figure></section>
<section class="band"><div class="row between"><h2>Featured skills</h2><a class="text" href="skills.html">All skills ↗</a></div><div class="row tech">${tech.map((x) => `<a href="skills.html?q=${encodeURIComponent(x)}">${e(x)}</a>`).join("")}</div></section>
<section class="band"><div class="row between"><h2>Selected projects</h2><a class="text" href="projects.html">All projects ↗</a></div>${catalogue(selected, true)}</section>
<aside class="band"><h2>Profile at a glance</h2>${facts({ Education: p.college, University: p.university, Interests: p.interests, Internships: p.availability })}<button class="btn" id="summary">Copy profile summary</button></aside>`);
  $("#summary").on("click", () =>
    copy(
      [
        p.name,
        p.intro,
        p.semester,
        p.interests.join(", "),
        tech.join(", "),
        selected.map((x) => x.name).join(", "),
        p.objective,
      ].join("\n"),
    ),
  );
  let i = 0;
  if (
    p.roles.length > 1 &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    setInterval(
      () =>
        $(".role").fadeOut(220, function () {
          $(this)
            .text(p.roles[++i % p.roles.length])
            .fadeIn(220);
        }),
      4500,
    );
}
function about({ profile: p }) {
  $("main").append(
    `<section class="split"><aside><img class="bio-photo" src="${url(p.portrait)}" alt="${e(p.name)}"><h2>Introduction</h2><p>${e(p.intro)}</p><div id="more" hidden>${p.objective ? `<h3>Career objective</h3><p>${e(p.objective)}</p>` : ""}${facts({ "Professional interests": p.interests })}</div><button class="text" aria-expanded="false">Read more</button></aside><article><div class="row between"><h2>Biodata</h2><a class="text" href="edit.html">Edit Profile ↗</a></div>${facts({ "Full name": p.name, "Engineering studies": p.course, College: p.college, University: p.university, Status: [p.semester, p.year], "Professional title": p.roles[0], "Date of birth": p.birth, Location: p.city, Qualifications: p.qualifications, "Technical skills": p.technical, Certifications: p.certifications, Achievements: p.achievements, Email: p.email, Phone: p.phone, LinkedIn: p.linkedin, GitHub: p.github, Languages: p.languages, "Interests and hobbies": p.hobbies, Strengths: p.strengths })}</article></section>`,
  );
  $("#more")
    .removeAttr("hidden")
    .hide()
    .next()
    .on("click", function () {
      let open = $(this).attr("aria-expanded") === "true";
      $(this)
        .text(open ? "Read more" : "Read less")
        .attr("aria-expanded", !open);
      $("#more").stop(true, true)[open ? "slideUp" : "slideDown"](220);
    });
}
async function start() {
  const page = document.body.dataset.page;
  const data = await load();
  const p = data.profile;
  if (p.technical) {
    data.skills = data.skills.filter((x) => p.technical.includes(x.name));
    for (const name of p.technical)
      if (!data.skills.some((x) => x.name === name))
        data.skills.push({
          name,
          category: "Additional skills",
          icon: name.slice(0, 2),
          description: "",
        });
  }
  for (const [key, category] of [
    ["certifications", "Certifications"],
    ["achievements", "Achievements"],
  ]) {
    for (const name of p[key] || [])
      data.achievements.push({ name, category, description: "" });
  }
  data.achievements = data.achievements.filter((x) => x.name);
  document.title = document.title.split(" | ")[0] + " | " + p.name;
  navigation(data.profile, page);
  search(data);
  const titles = {
    about: "About me",
    education: "Education",
    skills: "Technical skills",
    projects: "Projects",
    achievements: "Achievements & certifications",
    resume: "Professional resume",
    contact: "Contact",
  };
  if (titles[page])
    $("main").html(
      `<div class="heading"><div class="eyebrow">${e(data.profile.name)}</div><h1>${titles[page]}<span>.</span></h1></div>`,
    );
  if (page === "index") home(data);
  else if (page === "about") about(data);
  else if (titles[page]) (await import("./" + page + ".js")).default(data);
  animate();
}
start().catch(() => {
  $("main").html(
    '<h1>Portfolio unavailable</h1><p>Check the data files and connection, then reload this page.</p><a href="index.html">Home</a>',
  );
});
