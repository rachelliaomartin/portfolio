# portfolio

Rachel Martin's student journalist portfolio, a static site hosted on GitHub Pages.

The design is a bright, color-coded news-site layout using the four colors from the original Squarespace site: navy `#0a1a4f`, light blue `#7cc5f9`, sky blue `#c7edfc` and pastel yellow `#fdfdd0`. Each section has its own color (Writing navy, Photography light blue, Graphics sky blue, About yellow). Fonts are Jost (headlines) and Source Sans 3 (text) from Google Fonts.

## Pages
- `index.html`: home (lead story, top stories, and rows of writing, photography and graphics)
- `writing.html`: article list; each card links to its own `writing-*.html` article page
- `writing-*.html`: one page per article (excerpts link to the full story on the LHS Epic website)
- `photography.html`, `graphics.html`: image galleries (click an image to enlarge)
- `about.html`: bio + contact form

To change a page's section color, edit the color variables at the top of `css/style.css`.

Styles are in `css/style.css`, and the menu, lightbox and form code is in `js/main.js`. Images are in `images/`.

## Preview locally
```
python3 -m http.server 8765
```
Then open http://localhost:8765.

## Forms
GitHub Pages can't receive form submissions. To make the subscribe and contact forms work, point them at a form service (for example Formspree): give the `<form>` an `action` URL and `method="POST"`, and remove `data-placeholder`.
