# Thejas Venkatesh Sudhakaran · Portfolio

[Open the website](https://tvsven.github.io/Resume-Portfolio/) · [Assignment guide](ASSIGNMENT.md)

## Pages

| Page | Purpose |
| --- | --- |
| [Home](index.html) | Portrait, career objective, education and selected work |
| [Bio-Data](biodata.html) | Personal profile, goals, academic timeline, grades, professional links and browser drafts |
| [Skills](skills.html) | Search and category filtering |
| [Projects & Achievements](projects-achievements.html) | Project comparison, event timeline and six category tabs |
| [Resume](resume.html) | Digital résumé, print view and public PDF |
| [Contact](contact.html) | Enquiry composer with validation and copy or mailto actions |

The old About, Education, Projects and Achievements documents redirect to the new destinations. Keep these files for bookmarks. Use Ctrl+K for site search and Escape to dismiss dialogs.

## Edit Bio-Data

1. Select Edit Bio-Data on the profile page. Preview temporarily displays changes. Open the editor again to keep editing.
2. Save writes a draft to LocalStorage in this browser only. Cancel discards the current form changes. Reset removes the browser draft and restores the published data. Clearing site storage also removes the draft.
3. Export JSON downloads bio-data.json with profile and education objects. Review every field for privacy. To publish, put the contents of each object in its corresponding file under data, without the outer wrapper. Avoid overwriting newer changes from another device.
4. Commit the reviewed changes to main and check the Pages deployment. Local drafts do not sync across devices. Reset your draft to see public changes.

Never enter confidential information on a shared computer. LocalStorage is readable by anyone using the same browser profile. The draft editor is independent of GitHub authentication. It has no ability to publish.

The separate Owner publishing link opens edit.html. That workflow requires a TVSVEN fine-grained GitHub token restricted to Resume-Portfolio with Contents read and write access. It updates repository files through GitHub and triggers a Pages rebuild. Use only the trusted HTTPS site. Never commit or share a token. File changes can create separate commits. Review repository history if interrupted. A public commit cannot be made private by hiding a field later.

## Data and assets

| File | What to change |
| --- | --- |
| data/profile.json | Identity, portrait, contact fields, interests, technical skill selection, résumé highlights and PDF path. The intro field contains the career objective. |
| data/education.json | Academic stages, coursework, results, CGPA and semester records. Store unknown numeric values as null. Both digital résumé and Bio-Data use these stages. |
| data/skills.json | Skill catalogue, category, description, icon abbreviation and optional confirmed level. Include the name in profile.technical for display. |
| data/projects.json | Projects, domains, filters, features, status, images and optional HTTPS links. Use unique names for comparisons and history. |
| data/achievements.json | Events, achievements and coursework. Use confirmed only for verified records. Only approved public certificate paths should be set. A project field matching a project name enables a details shortcut. |

Use UTF-8 and valid JSON. Place approved photographs and screenshots under assets/images and certificates under assets/certificates. The public two-page PDF under assets/documents is a snapshot of the public digital résumé. It is separate from the private original. After changing public records, open Resume, choose Print / Save PDF, select A4 with browser headers and footers disabled, review both pages, then replace the public PDF. Changing profile visibility does not redact a PDF.

## Code and hosting

The js directory holds shared loading, navigation, search, animations, theme and page-specific modules. css contains themes, style, layouts, sections and print rules. Fonts, jQuery and PDF.js are local. No build or application server is needed. For optional local testing, use HTTP rather than opening files directly.

GitHub Pages serves main from the repository root with .nojekyll. Pull the latest main before editing locally. Stage only reviewed files, commit and push. Check the Pages workflow, the public URL and any updated downloads. When changing module dependencies, update version query strings together to avoid stale cached scripts. If relocating the site, update sitemap.xml, robots.txt and the base in 404.html.
