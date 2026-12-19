import { digital, academicLines, activityLines } from "./digital.js?v=11";
import { viewer } from "./viewer.js?v=8";
export default function ({ profile, achievements, education }) {
  if (
    profile.resumePDF &&
    new URLSearchParams(location.search).get("view") === "pdf"
  ) {
    $("main").append('<a class="text" href="resume.html">← Digital résumé</a>');
    return viewer(profile.resumePDF);
  }
  const activities = activityLines(achievements);
  const qualifications = academicLines(profile, education);
  const confirmed = (category) =>
    achievements
      .filter((x) => x.category === category && x.confirmed)
      .map((x) => x.name);
  $("main").html(
    digital({
      ...profile,
      qualifications,
      activities,
      certifications: confirmed("Certifications"),
      achievements: confirmed("Awards"),
    }),
  );
  $(".print-digital").on("click", () => window.print());
  $(".cv-head").hide().fadeIn(250);
}
