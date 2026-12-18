import { digital } from "./digital.js";
import { viewer } from "./viewer.js";
export default function ({ profile }) {
  if (
    profile.resumePDF &&
    new URLSearchParams(location.search).get("view") === "pdf"
  ) {
    $("main").append('<a class="text" href="resume.html">← Digital résumé</a>');
    return viewer(profile.resumePDF);
  }
  $("main").html(digital(profile));
  $(".print-digital").on("click", () => window.print());
  $(".cv-head").hide().fadeIn(250);
}
