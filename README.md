# Thejas Sudhakaran · Resume portfolio

[Open the live website](https://tvsven.github.io/Resume-Portfolio/) · [Assignment and viva guide](ASSIGNMENT.md)

An eight-page static site for Web Technology Programming Assignment 1. The site uses locally served fonts, jQuery and original SVG illustrations. No build step, database or application server is required.

## Project structure

```text
RESUME/
├── index.html, about.html, education.html, skills.html
├── projects.html, achievements.html, resume.html, contact.html, 404.html
├── data/
│   ├── profile.json, education.json, skills.json
│   └── projects.json, achievements.json
├── js/
│   ├── main.js, data-loader.js, navigation.js, theme.js, search.js
│   ├── education.js, skills.js, projects.js, achievements.js
│   └── resume.js, contact.js, animations.js
├── css/
│   └── themes.css, style.css, layouts.css, print.css
├── assets/
│   ├── fonts/       Inter and Playfair Display WOFF2 files and licences
│   ├── icons/       ts.svg
│   ├── images/      landscape.svg and cover0.svg through cover4.svg
│   ├── libraries/   jquery.min.js (3.7.1, MIT)
│   ├── certificates/    .gitkeep
│   └── documents/       .gitkeep
├── .gitignore, .nojekyll, sitemap.xml, robots.txt
└── README.md, ASSIGNMENT.md
```

## Personalise the site

Everything committed here is public, including its history. Publish only approved material. Keep the JSON keys and value types intact. Use null for optional text or numbers and [] for empty lists. Save as UTF-8 without trailing commas.

| File | Changes |
| --- | --- |
| [profile.json](data/profile.json) | Update academic status, introduction, objectives and rotating roles. Set city, availability, languages, hobbies and strengths when known. Add a public email to enable email copying and mailto. Use full HTTPS profile URLs for github and linkedin. Set portrait to assets/images/portrait.jpg after adding a photo. |
| [education.json](data/education.json) | Edit school details, coursework and achievements. Add semester records as needed. Use numeric SGPA from 0 to 10 and positive credits. An explicit cgpa takes precedence over the estimated credit-weighted average of recorded grades. |
| [skills.json](data/skills.json) | Edit categories, descriptions and icon abbreviations. Set featured to true for home links. Only set level to Beginner, Intermediate or Advanced after confirmation. |
| [projects.json](data/projects.json) | Supply stack, learning, status, github and demo when verified. Add public image paths to screenshots. The first replaces the illustrated cover. Keep names unique for comparison and history. |
| [achievements.json](data/achievements.json) | Keep entries in desired timeline order. Add dates and descriptions, replace empty entries and set confirmed only after verification. Update wording when status changes. Link an approved PDF or image via certificate only after reviewing it for personal data. |

Use Resume → Save Resume as PDF and select A4. Disable browser headers and footers. To offer a fixed download, place the reviewed PDF under assets/documents and set resumePDF in profile.json. Replace that PDF after content changes. The print view always uses current JSON.

## Update GitHub Pages

Edit a file on GitHub and commit to main, or use the local checkout. For example, after updating the profile, run

```sh
git add data/profile.json
git commit -m "Update profile"
git push origin main
```

Stage any new public assets too. Check the Pages workflow under Actions and reload the published page. If moving the site, update the base path in 404.html and the URLs in sitemap.xml and robots.txt. The repository robots.txt only controls crawlers if served at the domain root.

For optional local testing, serve the repository root over HTTP. Opening HTML directly from disk can block ES modules and Fetch. Use Ctrl+K to search and Escape to close dialogs. Theme and recent projects stay in local browser storage. The contact form never stores or sends messages itself.



## Owner editing

From About, open Edit Profile. Create an expiring fine-grained token for TVSVEN at https://github.com/settings/personal-access-tokens/new. Select only Resume-Portfolio with Contents read and write access. Enter the token only on the trusted editor page. Never share or commit it. Click Edit, update details, then Save. Cancel clears the session. Wait for the Pages deployment and refresh.

Public saves update data/profile.json on main. Unchecked personal fields are discarded. Previously published values remain in Git history. The editor cannot remove details from an uploaded document. The optional PDF input requires separate explicit approval. It publishes the original file and enables the two-page viewer, print, zoom and download controls. PDF.js and its licence are bundled in assets/libraries. Pull the latest main before making local changes after an online save.

## Digital résumé

The digital view and the editor preview use js/digital.js and shared data/profile.json. Edit one record per line using the field labels as guides. Remove a line to remove that record. Preview includes only the personal fields marked for publication. You can also replace the public portrait with a JPEG or PNG. File updates use separate GitHub commits, so check the repository if a save is interrupted. With no approved PDF, visitors can print the digital page or use their browser to save it. Uploading an approved original enables a separate PDF viewer and direct download.
