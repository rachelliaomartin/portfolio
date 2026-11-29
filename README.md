# portfolio

Rachel Martin's student journalist portfolio, a static site hosted on GitHub Pages.

## Pages
- `index.html`: home (hero + Select Works)
- `writing.html`: articles. To add a "Read More" link, add an `<a class="read-more" href="...">Read More</a>` under a post title.
- `photography.html`, `graphics.html`: image galleries (click an image to enlarge)
- `about.html`: bio + contact form

Styles are in `css/style.css`, and the menu, lightbox and form code is in `js/main.js`. Images are in `images/`.

## Preview locally
```
python3 -m http.server 8765
```
Then open http://localhost:8765.

## Forms
GitHub Pages can't receive form submissions. To make the subscribe and contact forms work, point them at a form service (for example Formspree): give the `<form>` an `action` URL and `method="POST"`, and remove `data-placeholder`.
