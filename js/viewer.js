import { url } from "./data-loader.js?v=7.1";
export async function viewer(path) {
  const src = url(path);
  $("main")
    .append(`<div class="row viewer-tools"><strong id="count" role="status">Loading PDF…</strong>
 <button class="btn" id="minus" aria-label="Zoom out">−</button><output id="zoom">100%</output><button id="plus" class="btn" aria-label="Zoom in">+</button>
 <a class="text" target="_blank" rel="noopener" href="${src}">Original PDF ↗</a>
 <button id="print" disabled class="btn">Print Resume</button><a class="btn primary" download="Thejas-Sudhakaran-Resume.pdf" href="${src}">Download Resume ↓</a></div>
 <section tabindex="0" class="viewer" aria-label="Resume PDF pages"></section>`);
  try {
    const pdfjs = await import("../assets/libraries/pdf.min.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = new URL(
      "../assets/libraries/pdf.worker.min.mjs",
      import.meta.url,
    ).href;
    const pdf = await pdfjs.getDocument({ url: path, isEvalSupported: false })
      .promise;
    let zoom = 100;
    function resize(step) {
      zoom = Math.min(200, Math.max(50, zoom + step));
      $("#zoom").text(zoom + "%");
      $(".viewer").css("--page", 8 * zoom + "px");
      $("#minus").prop("disabled", zoom === 50);
      $("#plus").prop("disabled", zoom === 200);
    }
    $("#plus").on("click", () => resize(25));
    $("#minus").on("click", () => resize(-25));
    for (let n = 1; n <= pdf.numPages; n++) {
      const page = await pdf.getPage(n);
      const viewport = page.getViewport({ scale: 3 });
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.setAttribute("aria-label", "Resume page " + n);
      canvas.setAttribute("role", "img");
      await page.render({ canvasContext: canvas.getContext("2d"), viewport })
        .promise;
      $(".viewer").append(canvas);
    }
    $("#count").text(pdf.numPages + " pages");
    $("#print")
      .prop("disabled", false)
      .on("click", () => window.print());
  } catch {
    $("#count").text("Open the original PDF to view or print.");
  }
}
