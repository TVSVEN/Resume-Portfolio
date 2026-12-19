import { e, matches, filterBar, refresh, query } from "./data-loader.js?v=8";
export default function ({ skills }) {
  $("main").append(
    `<div class="row filters"><input type="search" aria-label="Search skills" placeholder="Search skills" value="${e(query)}">${filterBar(
      skills.map((x) => x.category),
      "category",
      "All categories",
    )}</div><div id="results"></div>`,
  );
  function render() {
    const selected = $("#category").val();
    const groups = skills
      .filter(
        (x) =>
          (!selected || x.category === selected) &&
          matches(
            [x.name, x.description, x.category].join(" "),
            $("main input").val(),
          ),
      )
      .reduce((all, x) => {
        (all[x.category] ??= []).push(x);
        return all;
      }, Object.create(null));
    refresh(
      Object.entries(groups)
        .map(
          ([group, items]) =>
            `<section class="band"><h2>${e(group)}</h2><div class="grid">${items
              .map((x) => {
                const level =
                  ["Beginner", "Intermediate", "Advanced"].indexOf(x.level) + 1;
                return `<article class="skill"><b aria-hidden="true">${e(x.icon)}</b><div><h3>${e(x.name)}</h3>${e(x.description)}${level ? `<small>${e(x.level)}</small><div class="level" style="--level:${level}"></div>` : ""}</div></article>`;
              })
              .join("")}</div></section>`,
        )
        .join(""),
    );
  }
  $(".filters").on("input change", render);
  render();
}
