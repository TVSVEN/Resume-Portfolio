import { contacts, bindCopy, isEmail } from "./links.js?v=8";
import { e, copy } from "./data-loader.js?v=8";
export default function ({ profile: p }) {
  const ready = isEmail(p.email);
  $("main")
    .append(`<section class="split conversation"><aside><h2>Let’s connect</h2><p>Get in touch about an internship, a role on your team, a project or an academic question.</p>${contacts(p)}${p.availability ? `<p>${e(p.availability)}</p>` : ""}</aside>
 <form novalidate><h2>Compose a message</h2><p>${ready ? "Review and send in your email app." : "Copy your message and paste it into a LinkedIn conversation."}</p>
 ${["Full name", "Email address", "Subject", "Purpose of contacting", "Message"].map((label, i) => `<label>${label}${i === 4 ? '<textarea required maxlength="2000" aria-describedby="err4"></textarea>' : i === 3 ? `<select required aria-describedby="err3"><option value="">Choose a purpose</option>${["Internship Opportunity", "Job Opportunity", "Project Collaboration", "Academic Enquiry", "General Enquiry"].map((x) => "<option>" + x + "</option>").join("")}</select>` : `<input required type="${i === 1 ? "email" : "text"}" aria-describedby="err${i}">`}<span class="error" id="err${i}"></span></label>`).join("")}
 <output>0 / 2000</output><div class="row"><button class="btn primary">Copy message</button>${ready ? '<button value="mail" class="btn">Open email app</button>' : ""}</div></form></section>`);
  bindCopy(p);
  $("textarea").on("input", function () {
    $("output").text(this.value.length + " / 2000");
  });
  $("form")[0].onsubmit = (event) => {
    event.preventDefault();
    const fields = [
      ...document.querySelectorAll("form input,form select,form textarea"),
    ];
    const values = fields.map((x) => x.value.trim());
    fields.forEach((x, i) => {
      const error = !values[i]
        ? "Required field"
        : i === 1 && !isEmail(values[i])
          ? "Enter a valid email address"
          : i === 4 && values[i].length < 20
            ? "Write at least 20 characters"
            : "";
      $("#err" + i).text(error);
      x.setAttribute("aria-invalid", !!error);
    });
    const invalid = fields.find(
      (x) => x.getAttribute("aria-invalid") === "true",
    );
    if (invalid) return invalid.focus();
    const [name, address, subject, purpose, message] = values;
    const body = purpose + "\n\n" + message + "\n\n" + name + "\n" + address;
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
