import { e, url, save, copy } from "./data-loader.js?v=8";
export function navigation(p, page) {
  const pages = {
    index: "Home",
    biodata: "Bio-Data",
    skills: "Skills",
    "projects-achievements": "Projects &amp; Achievements",
    resume: "Resume",
    contact: "Contact",
  };
  const link = (file) => {
    const title = pages[file];
    return `<a href="${file}.html" ${file === page ? 'aria-current="page"' : ""}>${title}</a>`;
  };
  const primary = ["index", "biodata", "projects-achievements", "resume"];
  $("header").html(
    `<progress aria-label="Reading progress" max="1" value="0"></progress><div class="wrap row"><a class="logo" aria-label="Home" href="index.html">TS<span>.</span></a><nav>${primary.map(link).join("")}</nav><div class="row tools"><button id="search" aria-label="Search portfolio" title="Search (Ctrl + K)"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7.5"/><path d="m16 16 6 6"/></svg></button><button id="theme" aria-label="Toggle dark mode"><svg viewBox="0 0 24 24"><path d="M21 14A9.4 9.4 0 0 1 10 2 10 10 0 1 0 21 14Z"/></svg></button></div></div>`,
  );
  const root = document.documentElement;
  function theme() {
    const dark = root.dataset.theme === "dark";
    $("#theme")
      .attr("aria-pressed", dark)
      .attr("title", dark ? "Light mode" : "Dark mode");
  }
  theme();
  $("#theme").on("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    save("theme", root.dataset.theme);
    theme();
  });
  $("footer").html(
    `<div class="wrap row"><small>© ${new Date().getFullYear()} ${e(p.name)}</small>${Object.keys(pages).slice(1).map(link).join("")}${[
      "GitHub",
      "LinkedIn",
    ]
      .map((label) => {
        let href = url(p[label.toLowerCase()]);
        return href ? `<a href="${href}">${label} ↗</a>` : "";
      })
      .join(
        "",
      )}<button id="share">Copy website link ↗</button></div><button id="top" aria-label="Back to top">↑</button>`,
  );
  $("#share").on("click", () => copy(new URL("./", location.href).href));
}
