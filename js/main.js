// Mobile menu
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

// Gallery lightbox
const gallery = document.querySelector(".gallery");
if (gallery) {
  const buttons = [...gallery.querySelectorAll("button")];
  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.innerHTML = `
    <button class="lb-close" aria-label="Close">&times;</button>
    <button class="lb-prev" aria-label="Previous image">&lsaquo;</button>
    <img alt="">
    <button class="lb-next" aria-label="Next image">&rsaquo;</button>`;
  document.body.appendChild(box);
  const img = box.querySelector("img");
  let index = 0;

  const show = (i) => {
    index = (i + buttons.length) % buttons.length;
    const src = buttons[index].querySelector("img");
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
  };
  const open = (i) => {
    show(i);
    box.classList.add("open");
    document.body.style.overflow = "hidden";
    box.querySelector(".lb-close").focus();
  };
  const close = () => {
    box.classList.remove("open");
    document.body.style.overflow = "";
    buttons[index].focus();
  };

  buttons.forEach((b, i) => b.addEventListener("click", () => open(i)));
  box.querySelector(".lb-close").addEventListener("click", close);
  box.querySelector(".lb-prev").addEventListener("click", () => show(index - 1));
  box.querySelector(".lb-next").addEventListener("click", () => show(index + 1));
  box.addEventListener("click", (e) => { if (e.target === box) close(); });
  document.addEventListener("keydown", (e) => {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
}

// Forms: GitHub Pages can't receive form submissions on its own.
// To make them work, set the form's `action` to a form service URL
// (for example Formspree) and remove the `data-placeholder` attribute.
document.querySelectorAll("form[data-placeholder]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const note = form.querySelector(".form-note");
    if (note) note.textContent = "Thanks! This form isn't connected yet — please check back soon.";
    form.reset();
  });
});
