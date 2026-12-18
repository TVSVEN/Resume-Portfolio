import { e, url, show, copy } from "./data-loader.js?v=7.1";
export default function ({ profile: p }) {
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const ready = email.test(p.email);
  $("main")
    .append(`<section class="split"><aside><h2>Contact details</h2><p>${e(p.name)} · ${e(p.college)}</p><dl>${Object.entries(
    {
      Email: p.email,
      Phone: p.phone,
      GitHub: p.github,
      LinkedIn: p.linkedin,
      City: p.city,
      Internships: p.availability,
    },
  )
    .filter(([, v]) => v)
    .map(
      ([label, v]) =>
        `<div><dt>${label}</dt><dd>${url(v) ? `<a href="${url(v)}">${e(v)} ↗</a>` : show(v)}</dd></div>`,
    )
    .join(
      "",
    )}</dl>${ready ? '<button class="text" id="emailCopy">Copy email address</button>' : ""}</aside>
<form novalidate><h2>Compose a message</h2><p>${ready ? "Open your email app to review and send." : "No public email yet. You can write and copy a message here."}</p>
${["Full name", "Email address", "Subject", "Message"].map((label, i) => `<label>${label}${i === 3 ? '<textarea required maxlength="2000" aria-describedby="err3"></textarea>' : `<input required type="${i === 1 ? "email" : "text"}" aria-describedby="err${i}">`}<span id="err${i}" class="error"></span></label>`).join("")}
<output>0 / 2000</output><div class="row"><button class="btn primary">Copy message</button>${ready ? '<button value="mail" class="btn">Open email app</button>' : ""}</div></form></section>`);
  $("#emailCopy").on("click", () => copy(p.email));
  $("textarea").on("input", function () {
    $("output").text(this.value.length + " / 2000");
  });
  $("form")[0].onsubmit = (event) => {
    event.preventDefault();
    const fields = [...document.querySelectorAll("form input,form textarea")];
    const values = fields.map((x) => x.value.trim());
    fields.forEach((x, i) => {
      const error = !values[i]
        ? "Required field"
        : i === 1 && !email.test(values[i])
          ? "Enter a valid email address"
          : i === 3 && values[i].length < 20
            ? "Write at least 20 characters"
            : "";
      $("#err" + i).text(error);
      x.setAttribute("aria-invalid", !!error);
    });
    const invalid = fields.find(
      (x) => x.getAttribute("aria-invalid") === "true",
    );
    if (invalid) return invalid.focus();
    const [name, address, subject, message] = values;
    const body = message + "\n\n" + name + "\n" + address;
    if (event.submitter?.value === "mail" && ready)
      location.href =
        "mailto:" +
        p.email +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
    else copy(subject + "\n\n" + body);
  };
}
