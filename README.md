# What the Woods Keep

A quiet, responsive static archive for writing, the turning year, the seven classical planetary forces, art, and Christian formation. It uses semantic HTML, CSS, and a small script; there is no build step.

## Preview

Open `index.html` in a browser. The seasonal section uses the visitor's local date. The current image URLs and Google Fonts need an internet connection; replace them with local files for a fully self-contained offline copy.

## Editing

- **Introduction and sections:** edit the prose directly in `index.html`. Search for the visible heading or paragraph you want to replace.
- **Planetary forces:** the orbit links and force list are in the `#forces` section. Add a dedicated section by copying a section pattern and updating its link target.
- **Essays:** replace “Every Thought is so Fleeting” and the two notebook links with your own writing. For longer pieces, make a new HTML file (for example `essays/stone.html`) and link to it from the notebook list. Keep paragraphs inside `<p>` tags and use headings in order.
- **Seasonal writing:** edit the seasonal copy in `script.js` in the `north` array. The month-to-season mapping is also in that file and is written for the Northern Hemisphere.
- **Art and photographs:** replace the Unsplash image URLs in `styles.css` (`.hero-image`, `.art-one` through `.art-three`, and `.formation-image`). Local files can live in an `images/` directory and use paths such as `url('images/woods.jpg')`. Credit photographs and artworks in `index.html`.
- **Library:** change the sample reading list in the `#library` section. Replace each `href="#library"` with a relative PDF path such as `documents/reading.pdf` and put the PDF in that directory.
- **Site title and description:** update the `<title>` and description near the top of `index.html`.

## Design notes

The palette uses warm charcoal `#20251f`, deeper forest `#191e1a`, bone `#e8e4d9`, muted moss `#9aa786`, and amber `#c3a676`. Cormorant Garamond carries reading and display text; DM Sans is reserved for navigation and small labels. Spacing is generous, with thin rules and quiet circles referencing planetary paths and the turning year. Keep image treatments subdued and favor real, credited work.

## Deploy

This is a plain static site. To publish with GitHub Pages, push the files to a repository and select the branch and root folder under **Settings → Pages**. Cloudflare Pages and Netlify can deploy the repository with no build command and the project root as the output directory.

## Accessibility and performance

The site uses landmarks, descriptive link labels, image descriptions, visible focus behavior from native links, and a reduced-motion preference. Images are loaded from Unsplash and fonts from Google Fonts; host optimized local assets if you want predictable availability and fewer third-party requests.

## Writing workflow

The Writing Desk supports multiple local drafts, autosaves them in the current browser, and can export one draft as Markdown or all drafts as a JSON archive. Browser storage is not a backup: use **Export archive** and keep the downloaded JSON in a backed-up folder. Import that JSON after moving browsers or devices. To publish, copy `writing-template.html`, replace its sample text with your own, and add a link in `writings.html`.

## Voice and source practice

The first-person passages on the threshold and Formation pages are editorial framing based on the owner’s pasted writing, not quotations. The original essay remains a separate page. Review these passages as drafts and replace any wording that does not sound like you. Sky & Study separates direct observation, historical teaching, and personal interpretation; keep that distinction when adding material.

## Force studies and geometry

The Seven Forces hub links to `sun.html`, `moon.html`, `mercury.html`, `venus.html`, `mars.html`, `jupiter.html`, and `saturn.html`. Each page is a short study with an observation, a question, and a path back to the hub. `geometry.html` contains a proportion slider and a construction note; it is an invitation to test a shape, not evidence that one ratio explains nature.

## Art references

The Art & Echoes page currently links to Wikimedia Commons records for works by Caspar David Friedrich and William Blake. The links identify the work and its public-domain record. If you replace images, retain creator, title, date, source, and rights information with the image.
