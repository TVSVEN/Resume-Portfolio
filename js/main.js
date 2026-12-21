import { cgpaLabel } from "./education.js?v=13";
import { load, e, url, facts, copy } from "./data-loader.js?v=8";
import { navigation } from "./navigation.js?v=15";
import { search } from "./search.js?v=15";
import { animate } from "./animations.js?v=8";

import { catalogue } from "./projects.js?v=15";

function home({ profile: p, projects, achievements, education }) {
  const selected = projects.filter((x) => x.featured);
  const names = p.name.trim().split(/\s+/);
  const last = names.splice(-1);
  const first = names.join(" ");
  $("main").html(`<section class="hero personal"><div class="intro">
<div class="eyebrow">Personal portfolio</div>
<h1>${e(first)}<br>${e(last.join(" "))}</h1>
<div class="role">${e(p.roles[0])}</div>
${cgpaLabel(education)}
<p>${e(p.homeIntro || p.introduction)}</p>
<div class="row"><a class="btn primary" href="resume.html">View Resume →</a><a class="btn" href="biodata.html?v=13">About Me</a><a class="btn" href="projects-achievements.html?tab=Projects">Explore Projects <b>↗</b></a><a class="text" href="contact.html">Contact Me →</a></div></div>
<figure class="art"><div class="frame"><img src="${url(p.portrait) || "assets/images/landscape.svg"}" alt="${p.portrait ? e(p.name) : "Illustrated evergreen mountains and lake beneath a golden sun"}"></div><i aria-hidden="true">✦</i><figcaption>${e(p.year)} &nbsp; / &nbsp; ${e(p.semester)}</figcaption></figure></section>
<div class="highlights band"><a href="biodata.html?v=13#education"><small>Education ↗</small>${e(p.course)}</a>${achievements
    .filter((x) => x.featured || x.category === "Certifications")
    .slice(0, 2)
    .map(
      (x) =>
        `<a href="projects-achievements.html?tab=${encodeURIComponent(x.category)}"><small>${x.category === "Certifications" ? "Coursework" : e(x.category)} ↗</small>${e(x.name)}</a>`,
    )
    .join("")}</div>
<section class="band"><div class="row between"><h2>Selected projects</h2><a class="text" href="projects-achievements.html?tab=Projects">All projects ↗</a></div>${catalogue(selected, true)}</section>
<aside class="band"><h2>Profile at a glance</h2>${facts({ Studies: [p.course, p.semester].filter(Boolean).join(" · "), Interests: p.interests.slice(0, 3), Internships: p.availability })}<button class="btn" id="summary">Copy profile summary</button></aside>`);
  $("#summary").on("click", () =>
    copy(
      [
        p.name,
        p.homeIntro || p.introduction,
        p.semester,
        p.interests.join(", "),
        selected.map((x) => x.name).join(", "),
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
async function start() {
  const page = document.body.dataset.page;
  const data = await load();
  const p = data.profile;
  data.skills = data.skills.filter(
    (x) => !p.technical || p.technical.includes(x.name),
  );
  for (const name of p.technical || [])
    if (!data.skills.some((x) => x.name === name))
      data.skills.push({
        name,
        category: "Additional skills",
        description: "",
        icon: name.slice(0, 2),
      });
  for (const [key, category] of [
    ["certifications", "Certifications"],
    ["achievements", "Awards"],
    ["activities", "Activities"],
  ]) {
    for (const name of p[key] || [])
      data.achievements.push({
        name: name.split("|")[0].trim(),
        category,
        description: name.split("|")[1] || "",
        confirmed: true,
      });
  }
  data.achievements = data.achievements.filter((x) => x.name && (page === "resume" || x.category !== "Awards"));
  document.title = document.title.split(" | ")[0] + " | " + p.name;
  navigation(data.profile, page);
  search(data);
  const titles = {
    biodata: "Bio-Data",
    skills: "Technical skills",
    "projects-achievements": "Projects & Activities",
    resume: "Professional resume",
    contact: "Contact",
  };
  if (titles[page])
    $("main").html(
      `<div class="heading"><div class="eyebrow">${e(data.profile.name)}</div><h1>${titles[page]}<span>.</span></h1></div>`,
    );
  if (page === "index") home(data);
  else if (titles[page])
    await (
      await import(
        "./" +
          (page === "projects-achievements" ? "projects" : page) +
          ".js?v=15"
      )
    ).default(data);
  animate();
}
start().catch(() => {
  $("main").html(
    '<h1>Portfolio unavailable</h1><p>Check the data files and connection, then reload this page.</p><a href="index.html">Home</a>',
  );
});
