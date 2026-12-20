// GitHub checks write access on every request. Never persist the credential.
const owner = "TVSVEN",
  site = "Resume-Portfolio",
  vault = "Resume-Profile-Private";
const useVault = false;
const el = (id) => document.getElementById(id);
const status = (message) => (el("status").textContent = message);
import { digital, academicLines, activityLines } from "./digital.js?v=14";
const fields = {
  work: [
    "Experience · one per line (period | role | organisation | description)",
    "list",
  ],
  activities: [
    "Additional activities · one per line (title | description)",
    "list",
  ],
  highlights: [
    "Résumé projects · one per line (title | description | technologies)",
    "list",
  ],
  name: ["Full name"],
  homeIntro: ["Home introduction", "textarea"],
  introduction: ["Bio-Data introduction", "textarea"],
  roles: ["Professional titles · one per line", "list"],
  intro: ["Résumé career objective", "textarea"],
  objective: ["Additional career goals (optional)", "textarea"],
  course: ["Engineering course"],
  college: ["College"],
  university: ["University"],
  semester: ["Semester"],
  year: ["Academic year"],
  qualifications: [
    "Education · one per line (year | qualification | institution | result)",
    "textarea",
  ],
  technical: ["Portfolio skills · one per line", "list"],
  resumeSkills: [
    "Résumé skills · one group per line (category | comma-separated skills)",
    "list",
  ],
  certifications: ["Additional certifications · one per line", "list"],
  achievements: ["Additional achievements · one per line", "list"],
  languages: ["Languages known · one per line", "list"],
  hobbies: ["Hobbies · one per line", "list"],
  interests: ["Professional interests · one per line", "list"],
  strengths: ["Strengths · one per line", "list"],
  availability: ["Internship availability"],
};
const personal = {
  birth: ["Date of birth", "date"],
  city: ["Location"],
  email: ["Contact page and résumé email", "email"],
  collegeEmail: ["College email (Bio-Data)", "email"],
  personalEmail: ["Personal email (Bio-Data)", "email"],
  phone: ["Contact number", "tel"],
  linkedin: ["LinkedIn profile", "url"],
  github: ["GitHub profile", "url"],
};
el("scope").textContent = useVault
  ? "Select Resume-Portfolio and Resume-Profile-Private."
  : "Select Resume-Portfolio.";
el("privacy").textContent = useVault
  ? "Unchecked details stay in the private repository. Check Publish only for details you want to share."
  : "Only checked details are saved. Unchecked values are discarded.";
let token = "",
  publicFile,
  privateFile,
  academicFile,
  eventFile;
async function api(route, body) {
  const response = await fetch("https://api.github.com/" + route, {
    method: body ? "PUT" : "GET",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    cache: "no-store",
    redirect: "error",
    credentials: "omit",
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok)
    throw Error(
      response.status === 409
        ? "Profile has changed. Cancel and reopen before editing."
        : "GitHub rejected the request (" +
            response.status +
            "). Check account, repository access and token expiry.",
    );
  return response.json();
}
async function readFile(repo, path) {
  const meta = await api("repos/" + owner + "/" + repo);
  if (
    meta.owner.login !== owner ||
    !meta.permissions?.push ||
    meta.private !== (repo === vault)
  )
    throw Error("Check repository visibility and write access.");
  const route = "repos/" + owner + "/" + repo + "/contents/" + path;
  const file = await api(route);
  const data = JSON.parse(
    new TextDecoder().decode(
      Uint8Array.from(atob(file.content), (ch) => ch.charCodeAt(0)),
    ),
  );
  return { route, sha: file.sha, data };
}
async function writeFile(file, data) {
  if (JSON.stringify(file.data) === JSON.stringify(data)) return;
  const bytes = new TextEncoder().encode(JSON.stringify(data, null, 2) + "\n");
  const content = btoa(
    Array.from(bytes, (b) => String.fromCharCode(b)).join(""),
  );
  const result = await api(file.route, {
    message: "Update portfolio profile",
    content,
    sha: file.sha,
  });
  file.sha = result.content.sha;
  file.data = data;
}
function display() {
  for (const [key, [title, type = "text"]] of Object.entries({
    ...fields,
    ...personal,
  })) {
    const sensitive = key in personal;
    const box = document.createElement("div"),
      label = document.createElement("label");
    const input = document.createElement(
      type === "list" || type === "textarea" ? "textarea" : "input",
    );
    input.id = "field-" + key;
    if (input.tagName === "INPUT") input.type = type;
    input.maxLength = type === "list" || type === "textarea" ? 3000 : 180;
    input.required = [
      "name",
      "roles",
      "intro",
      "college",
      "course",
      "university",
    ].includes(key);
    if (type === "url") input.pattern = "https://.+";
    const value = publicFile.data[key] ?? privateFile?.data[key] ?? "";
    input.value = Array.isArray(value) ? value.join("\n") : value;
    label.textContent = title;
    label.append(input);
    box.append(label);
    if (sensitive) {
      const control = document.createElement("label"),
        check = document.createElement("input");
      check.type = "checkbox";
      check.id = "publish-" + key;
      check.checked = !!publicFile.data[key];
      control.append(check, " Publish " + title.toLowerCase());
      box.append(control);
    }
    el(sensitive ? "sensitive" : "public").append(box);
  }
  el("login").hidden = true;
  el("profile").hidden = false;
}
function clear() {
  token = "";
  publicFile = privateFile = academicFile = eventFile = null;
  el("profile").reset();
  el("sample").close();
  el("sample").replaceChildren();
  el("token").value = "";
  el("public").replaceChildren();
  el("sensitive").replaceChildren();
  el("login").hidden = false;
  el("profile").hidden = true;
}
addEventListener("pagehide", clear);
el("cancel").onclick = () => {
  clear();
  location.replace("biodata.html");
};
el("login").onsubmit = async (event) => {
  event.preventDefault();
  if (window.top !== window.self || !isSecureContext)
    return status("Open the secure editor directly.");
  token = el("token").value.trim();
  el("token").value = "";
  const button = event.submitter;
  button.disabled = true;
  status("Checking access…");
  try {
    if ((await api("user")).login !== owner)
      throw Error("Only the site owner can edit this profile.");
    [publicFile, academicFile, eventFile] = await Promise.all(
      ["profile", "education", "achievements"].map((key) =>
        readFile(site, "data/" + key + ".json"),
      ),
    );
    publicFile.data.qualifications = academicLines(
      publicFile.data,
      academicFile.data,
    );
    if (useVault) privateFile = await readFile(vault, "profile.json");
    display();
    status("");
  } catch (error) {
    clear();
    status(error.message);
  } finally {
    button.disabled = false;
  }
};
el("profile").onsubmit = async (event) => {
  event.preventDefault();
  const data = { ...publicFile.data },
    hidden = {},
    sharing = [];
  for (const [key, [label, type]] of Object.entries({
    ...fields,
    ...personal,
  })) {
    const input = el("field-" + key),
      value = input.value.trim();
    if (input.required && !value) {
      input.focus();
      return status("Complete " + label);
    }
    if (key in personal && !el("publish-" + key).checked) {
      if (value) hidden[key] = value;
      delete data[key];
    } else {
      if (key in personal && value) sharing.push(label);
      data[key] =
        type === "list"
          ? [
              ...new Set(
                value
                  .split(/\r?\n/)
                  .map((x) => x.trim())
                  .filter(Boolean),
              ),
            ]
          : value || null;
    }
  }
  if (event.submitter.id === "preview") {
    const sample = el("sample");
    sample.innerHTML =
      '<button class="close" aria-label="Close preview">×</button><p>Public preview · unsaved</p>' +
      digital(
        {
          ...data,
          activities: [...activityLines(eventFile.data), ...data.activities],
        },
        true,
      );
    sample.querySelector("button").onclick = () => sample.close();
    const photo = el("photo").files[0];
    if (photo) {
      const src = URL.createObjectURL(photo);
      sample.querySelector("img").src = src;
      sample.onclose = () => URL.revokeObjectURL(src);
    }
    sample.showModal();
    sample.scrollTop = 0;
    return;
  }
  if (
    sharing.length &&
    !confirm(
      "Publish these fields in permanent public Git history? " +
        sharing.join(", "),
    )
  )
    return;
  const academic = structuredClone(academicFile.data);
  if (data.qualifications !== publicFile.data.qualifications) {
    const lines = (data.qualifications || "").split("\n");
    if (lines.length !== academic.stages.length)
      return status(
        "Keep one row per academic stage. Use Edit Bio-Data to update the overall CGPA.",
      );
    for (const [i, line] of lines.entries()) {
      const parts = line.split("|").map((x) => x.trim());
      if (parts.length !== 4)
        return status(
          "Use four columns separated by | for each qualification.",
        );
      const [year, qualification, school, result] = parts;
      Object.assign(academic.stages[i], { year, qualification });
      if (i) Object.assign(academic.stages[i], { school, result });
      else {
        if (school !== publicFile.data.college) data.college = school;
        const value = result.replace(/^CGPA\s*/i, "").replace(/\/10$/, "");
        if (
          value &&
          (!Number.isFinite(Number(value)) ||
            Number(value) < 0 ||
            Number(value) > 10)
        )
          return status("CGPA must be between 0 and 10.");
        academic.cgpa = value ? Number(value) : null;
      }
    }
  }
  delete data.qualifications;
  const pdf = el("document").files[0];
  if (
    pdf &&
    (!el("approve").checked ||
      pdf.size > 5242880 ||
      (await pdf.slice(0, 5).text()) !== "%PDF-")
  )
    return status("Select a valid PDF up to 5 MB and approve publication.");
  event.submitter.disabled = true;
  el("cancel").disabled = true;
  status("Saving…");
  let privateSaved = false;
  try {
    const photo = el("photo").files[0];
    if (photo) {
      if (
        !["image/jpeg", "image/png"].includes(photo.type) ||
        photo.size > 5242880
      )
        throw Error("Choose a JPEG or PNG up to 5 MB.");
      const decoded = await createImageBitmap(photo);
      decoded.close();
      const path =
        "assets/images/portrait." +
        (photo.type === "image/jpeg" ? "jpg" : "png");
      const route = "repos/" + owner + "/" + site + "/contents/" + path;
      let previous;
      try {
        previous = await api(route);
      } catch (error) {
        if (!error.message.includes("(404)")) throw error;
      }
      const content = await encodeFile(photo);
      await api(route, {
        message: "Update public portrait",
        content,
        sha: previous?.sha,
      });
      data.portrait = path;
    }
    if (pdf) {
      const path = "assets/documents/Thejas-Sudhakaran-Resume.pdf";
      const route = "repos/" + owner + "/" + site + "/contents/" + path;
      let previous;
      try {
        previous = await api(route);
      } catch (error) {
        if (!error.message.includes("(404)")) throw error;
      }
      const content = await encodeFile(pdf);
      await api(route, {
        message: "Publish approved resume PDF",
        content,
        sha: previous?.sha,
      });
      data.resumePDF = path;
    }
    if (useVault) {
      await writeFile(privateFile, hidden);
      privateSaved = true;
    }
    await writeFile(academicFile, academic);
    await writeFile(publicFile, data);
    clear();
    status(
      "Saved. Allow a few minutes for GitHub Pages to publish, then refresh Bio-Data.",
    );
  } catch (error) {
    status(
      (privateSaved ? "Private changes saved. Public update failed. " : "") +
        error.message,
    );
  } finally {
    event.submitter.disabled = false;
    el("cancel").disabled = false;
  }
};

function encodeFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = () => reject(Error("File could not be read."));
    reader.readAsDataURL(file);
  });
}
