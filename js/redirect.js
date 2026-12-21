const link = new URL(document.querySelector("#destination").href);
const query = new URLSearchParams(location.search).get("q");
if (document.querySelector("#destination").hasAttribute("data-preserve")) {
  link.search = location.search;
  link.hash = location.hash;
} else if (query) {
  if (link.hash === "#achievements") {
    link.searchParams.set(
      "tab",
      ["Certifications", "Hackathons"].includes(query)
        ? query
        : "Activities",
    );
    link.hash = "";
  } else link.searchParams.set("q", query);
}
location.replace(link.href);
