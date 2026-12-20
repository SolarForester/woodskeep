# What the Woods Keep

A static personal archive for writing, seasonal observation, planetary symbolism, art, and spiritual formation. It uses HTML, CSS, and small vanilla JavaScript files; no build step is required.

## Pages

- `index.html` — threshold and navigation
- `forces.html` — radial selector and seven force questions
- `sun.html` through `saturn.html` — individual planetary studies
- `seasons.html` — season-aware field notebook prompt
- `writings.html`, `every-thought.html`, `writing-template.html` — essays and publishing pattern
- `write.html` — local multi-draft writing desk
- `sky.html`, `geometry.html` — astronomy / astrology study path and proportion exercise
- `art.html`, `formation.html`, `library.html` — image dialogue, Christian formation, and reading list

## Add writing

Write at `write.html`. Drafts autosave in this browser. Use **Download this note (.md)** to export one piece or **Export archive** to save all drafts as JSON. Browser storage can be cleared; keep exported files in a backed-up folder. Import a saved JSON archive on another browser with **Import archive**.

To publish an essay, copy `writing-template.html` to a new HTML file, replace the title and sample prose with your own writing, and add a link to it in `writings.html`. The template only gives your words a readable page; it does not rewrite them.

## Edit the site

Edit each page’s text directly in its HTML file. `styles.css` contains the palette, typography, responsive layouts, and page-specific image backdrops. `script.js` updates the seasonal indicator. `sky.js` powers the weekday display. `desk.js` manages local drafts. Keep relative filenames when linking pages so they work under a GitHub Pages project path.

The first-person framing on the threshold and Formation pages is editorial copy based on the owner’s pasted writing, not a direct quotation. Review and revise it to preserve the owner’s voice. The original essay remains separately attributed to the owner as personal writing.

## Images and rights

Background photographs and fonts load from external services. The art page links to Wikimedia Commons records for each named artwork; retain creator, title, date, source, and rights details when replacing an image. Host optimized local copies if offline reliability is important.

## Deploy with GitHub Pages

The site is plain static output. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, and save. GitHub Pages expects the entry page `index.html` in the publishing source root. Updates are published after they are committed to the selected branch.

## Design notes

Warm charcoal `#20251f`, deep forest `#191e1a`, bone `#e5e0d4`, moss `#879477`, and amber `#b89a68`. Cormorant Garamond carries display and reading text; DM Sans and DM Mono handle navigation, notes, and labels. Keep image overlays dark enough for reading and motion restrained.
