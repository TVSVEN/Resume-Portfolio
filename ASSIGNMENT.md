# Web Technology Programming Assignment 1
## Six-page personal portfolio and digital résumé

Thejas Venkatesh Sudhakaran · Computer Science and Engineering · CMR Institute of Technology, Bengaluru

[Public website](https://tvsven.github.io/Resume-Portfolio/) · [Repository](https://github.com/TVSVEN/Resume-Portfolio)

## Objective and problem statement

Present an academic profile, technical work and professional contact options in a browser. Reduce repeated navigation and let a student demonstrate changes without publishing personal information. Keep a printable résumé available to recruiters.

## Architecture

Six independent HTML documents share CSS and JavaScript modules. Each document identifies its page through the body data-page attribute. The main module loads five JSON sources concurrently, builds common navigation and search, and calls a page renderer. GitHub Pages serves static files. All rendering, filtering, validation and animations run on the client.

## Implementation map

| Concept | Files | Viva demonstration |
| --- | --- | --- |
| HTML5 | index.html, biodata.html, skills.html, projects-achievements.html, resume.html, contact.html | Separate documents, semantic header and footer, navigation, headings, progress, native forms and dialogs |
| CSS3 | css/themes.css, css/style.css, css/layouts.css, css/sections.css, css/print.css | Custom properties, Grid, Flexbox, responsive type, sticky navigation, reduced motion and print page breaks |
| JavaScript and JSON | js/main.js, js/data-loader.js, data/*.json | Fetch and Promise.all, error retry, arrays, objects, text escaping and optional fields |
| Home | js/main.js | Rotate professional roles, link to education and featured categories, copy a profile summary |
| Bio-Data | js/biodata.js, js/education.js, js/links.js | Scroll to subsections, highlight the active one, expand the academic timeline, show results and professional contacts |
| Local editing | js/draft.js | Preview, save a browser-only draft, reset and download JSON via Blob. No automatic publication occurs. |
| Skills | js/skills.js | Filter and reduce skill records into named groups |
| Projects & Achievements | js/showcase.js, js/groups.js, js/projects.js | Search across separate JSON sources, filter by category and year, sort projects, open native dialogs and compare a Set of up to three selections |
| Resume | js/resume.js, js/digital.js, js/viewer.js | Combine confirmed activities and academic records, render the public PDF using PDF.js, zoom, print or download |
| Contact | js/contact.js, js/links.js | Validate five fields, count characters, copy the enquiry or open a mail client when an email is configured |
| jQuery | js/animations.js, js/biodata.js, js/data-loader.js | Event delegation, slideToggle, fadeIn, fadeOut, animated scrolling and result transitions |
| Storage | js/theme.js, js/projects.js, js/draft.js | Use JSON.stringify and JSON.parse with LocalStorage for theme, recent projects and drafts |
| Navigation | js/navigation.js, js/search.js, js/redirect.js | Ctrl+K search, query parameters, section anchors and compatibility redirects |

## Academic calculations

Each valid SGPA from 0 to 10 produces a bar with width equal to SGPA divided by 10 times 100 percent. Unknown marks remain blank. If an overall CGPA is unavailable and graded terms have positive credit counts, a weighted estimate divides the sum of SGPA times credits by the sum of credits. The estimate is labelled separately.

## Deployment and evaluation

Publish only reviewed public files. Push to main and configure GitHub Pages to publish from the root of that branch. Wait for deployment, then test the HTTPS site in a fresh browser. See README.md for editing and export instructions.

For a lab demonstration, open Bio-Data and enter a temporary SGPA in Preview. Reset the draft before leaving the computer. Search for Smart India Hackathon 2026, select the Hackathons tab, and follow the Agent Forge link to LoanDocVerify. Compare two projects and reopen one from history. Finally, print the digital résumé, inspect both public PDF pages and try submitting an incomplete contact form.

## Learning outcomes and conclusion

The project demonstrates how multiple HTML pages can render consistent views from shared JSON. It distinguishes browser storage from public deployment, local validation from message delivery, and live digital content from a fixed PDF snapshot.
