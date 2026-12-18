import {
  e,
  url,
  fold,
  modal,
  filterBar,
  query,
  refresh,
} from "./data-loader.js?v=7.1";
export default function ({ achievements: a }) {
  const categories = [...new Set(a.map((x) => x.category))];
  $("main").append(
    `<div class="filters">${filterBar(categories, "category", "All categories")}</div><div id="results"></div>`,
  );
  function render() {
    refresh(
      categories
        .filter((c) => !$("#category").val() || $("#category").val() === c)
        .map(
          (c) =>
            `<section class="split band"><h2>${e(c)}</h2><ol class="timeline">${a.map((x, i) => (x.category !== c ? "" : `<li>${x.name ? fold(x.name, `<p>${e(x.date)} ${e(x.description)}</p>${url(x.certificate) ? `<button class="btn" data-cert="${i}">Preview certificate</button>` : ""}`) : "No public entries yet"}</li>`)).join("")}</ol></section>`,
        )
        .join(""),
    );
  }
  $("#category")
    .val(categories.includes(query) ? query : "")
    .on("change", render);
  render();
  $("#results").on("click", "[data-cert]", function () {
    const x = a[this.dataset.cert],
      path = url(x.certificate);
    modal(
      x.name,
      `${/\.pdf$/i.test(path) ? `<iframe title="Certificate" src="${path}"></iframe>` : `<img alt="Certificate" src="${path}">`}<a href="${path}" download>Download certificate</a>`,
    );
  });
}
