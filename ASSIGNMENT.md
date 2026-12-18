# Web Technology Programming Assignment 1
## Multi-page personal resume and biodata website

Thejas Sudhakaran · Computer Science and Engineering · CMR Institute of Technology, Bengaluru · 5th semester · 2026–2027

[Open the verified website](https://tvsven.github.io/Resume-Portfolio/) · [View source](https://github.com/TVSVEN/Resume-Portfolio)

## Objective

Build a public, accessible portfolio that demonstrates HTML5, CSS3, JavaScript, JSON and jQuery through a practical resume.

## Problem statement

A student needs to present education, skills and project work across independent pages. Recruiters also need a concise printable version. Updating the same records by hand in several documents can lead to inconsistencies. This project uses one set of JSON files to populate multiple views.

## Architecture and technologies

Each navigation link requests a separate HTML document. The browser applies shared style sheets, loads preferences and runs the main JavaScript module. Fetch requests for five JSON files run concurrently. The module reads the body’s data-page attribute and calls the page renderer. A new page rebuilds the common navigation and search index. GitHub Pages only serves files.

For example, changing the name of a featured project changes the home list, project catalogue, search results and resume after the updated JSON is published. The browser keeps a small list of recently viewed names locally. No visitor account is involved.

## Implementation and page guide

| Concept | Files | Demonstration |
| --- | --- | --- |
| HTML5 structure | All HTML files, js/navigation.js | Header, main, navigation links, footer, reading progress and native dialog |
| Home | index.html, js/main.js | Figure with caption, animated roles, featured records and a copyable profile |
| Biodata | about.html, js/main.js | Definition lists and a jQuery control to expand the career objective |
| Academic timeline | education.html, js/education.js | Ordered list, expandable details and an accessible results table. Bar width equals SGPA divided by ten times 100%. Missing grades stay blank. |
| Academic calculation | data/education.json, js/education.js | For graded semesters with credits, divide the sum of SGPA times credits by total credits. This estimate is separate from an official CGPA. |
| Skill catalogue | skills.html, js/skills.js | Filter by query and category, then reduce the matches into groups. Confirmed levels use a three-step CSS indicator. |
| Projects | projects.html, js/projects.js | Filter and sort records, inspect details, open a screenshot gallery when available and compare two or three items in a table. A Set prevents duplicate selections. |
| Experience | achievements.html, js/achievements.js | Filter six sections and expand entries. Approved certificate paths enable preview and download. |
| Resume | resume.html, js/resume.js, css/print.css | Combine records in one A4 view. Print media rules expand collapsed content and remove site controls. The browser provides PDF output. |
| Contact | contact.html, js/contact.js | Validate trimmed values, email format and a 20-character minimum. Copy a message or open the visitor’s email client when a recipient is configured. |
| CSS3 | css/themes.css, css/style.css, css/layouts.css | Variables, local fonts, Flexbox, Grid, clamp, media queries, pseudo-elements, transitions and keyframes |
| JavaScript and JSON | js/data-loader.js, data/*.json | Fetch, await, response.json(), error handling and safe text interpolation. JSON objects contain arrays of records and nested lists. |
| Browser storage | js/theme.js, js/data-loader.js, js/projects.js | JSON.stringify converts values to text. JSON.parse reconstructs theme and history preferences. |
| Search and accessibility | js/search.js, js/navigation.js | Ctrl+K opens a search dialog, matching links pass a query to independent pages and Escape closes the dialog. |
| jQuery | assets/libraries/jquery.min.js, js/animations.js, js/main.js, js/data-loader.js | Delegated events, slideToggle, slideUp, slideDown, fadeIn, fadeOut and animate. Reduced motion disables animation. |

## Public hosting procedure

1. Review all public files and exclude private data, local browser tests and credentials.
2. Commit the static files to main and push to the public TVSVEN/Resume-Portfolio repository.
3. In Settings → Pages, publish from the main branch and root folder. The .nojekyll file allows static file delivery.
4. Check the Pages deployment, then open the HTTPS link in a fresh browser context. Verify the JSON requests and navigate across the pages.
5. Push subsequent changes to main. See [README.md](README.md) for file locations and update commands.

## Evaluation and testing

The public home page returned HTTP 200. The hosted pages, styles, scripts, data, images, fonts, sitemap and robots file were checked. A missing path returned 404. A Chrome run exercised the live site. Local tests used Chrome, Edge, Firefox and Playwright WebKit on Windows. WebKit gives engine-level coverage only. Native Safari, macOS and Linux remain untested.

All eight pages were checked for horizontal overflow at 1280×720, 1366×768, 1440×900, 1536×864, 1920×1080 and 2560×1440. Browser checks covered navigation, theme persistence, accordions, Ctrl+K, Escape, search, sorting, filtering, comparison, project history and form errors. Chrome generated a one-page A4 PDF. No console errors appeared during those runs.

For a short demonstration, search for FinSight with Ctrl+K. Clear the project query and choose two projects to compare. Open one project, reload and show the recent list. Finally collapse a resume section and use print preview to show that its content is still included.

## Learning outcomes

- Explain why independent HTML files can share JavaScript modules and data.
- Trace a JSON record through filtering, rendering and browser storage.
- Distinguish client-side validation from message delivery.
- Apply print styling and test a static deployment independently of the development computer.

## Conclusion

The public portfolio presents one academic profile through eight pages and a print view. The site keeps unconfirmed scores, contact information and certificate files out of the published records. Original illustrations stand in for unavailable photographs and screenshots.

