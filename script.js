/* ============================================================
   EDIT THIS PART ONLY. Everything below the line is the engine.
   ============================================================ */

// Add your projects here. Copy one block, fill it in, and put a comma between blocks.
// Example (remove the // at the start of each line to use it):
//   {
//     title: "Your project title",
//     category: "Promo",
//     description: "One or two lines about the project.",
//     software: ["Premiere Pro", "After Effects"],
//     youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
//   },
const PROJECTS = [

];

// Fill in whatever you want visitors to see. Leave "" to hide a button.
const CONTACT = {
  email: "kshitij0105@gmail.com",
  phone: "+91 9552948047",
  instagram: "",  // example: "https://instagram.com/yourname"
  linkedin: "",   // example: "https://linkedin.com/in/yourname"
  youtube: ""     // example: "https://youtube.com/@yourchannel"
};

/* ===================== ENGINE ===================== */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ytId = u => { const m = (u || "").match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : null; };

const grid = $("#grid"), filters = $("#filters");
let activeCat = "All";

function renderFilters() {
  const cats = [...new Set(PROJECTS.map(p => p.category).filter(Boolean))];
  if (cats.length < 2) { filters.innerHTML = ""; return; }
  filters.innerHTML = ["All", ...cats].map(c =>
    `<button type="button" aria-pressed="${c === activeCat}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
}

function renderGrid() {
  if (!PROJECTS.length) {
    grid.innerHTML = [1, 2, 3].map(() =>
      `<article class="card glass ph"><div class="thumb"></div><div class="body"><h3>Project coming soon</h3><p>New work is being added.</p></div></article>`).join("");
    return;
  }
  grid.innerHTML = PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => activeCat === "All" || p.category === activeCat).map(({ p, i }) => {
    const id = ytId(p.youtube);
    const img = p.thumbnail || (id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : "");
    return `<article class="card glass tilt" tabindex="0" role="button" data-i="${i}" aria-label="Watch ${esc(p.title)}">
      <div class="thumb">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ""}<span class="pbtn"></span></div>
      <div class="body"><span class="tag">${esc(p.category)}</span><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
      <div class="sw">${(p.software || []).map(s => `<span>${esc(s)}</span>`).join("")}</div></div></article>`;
  }).join("");
}

filters.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  activeCat = b.dataset.cat; renderFilters(); renderGrid();
});

/* Video plays inside the site */
const dlg = $("#dlg"), stage = $("#stage");
function openProject(i) {
  const p = PROJECTS[i]; if (!p) return;
  const id = ytId(p.youtube);
  if (id) {
    stage.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${esc(p.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  } else if (p.thumbnail) {
    stage.innerHTML = `<img src="${esc(p.thumbnail)}" alt="${esc(p.title)}">`;
  } else return;
  dlg.showModal();
}
grid.addEventListener("click", e => { const c = e.target.closest(".card[data-i]"); if (c) openProject(+c.dataset.i); });
grid.addEventListener("keydown", e => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const c = e.target.closest(".card[data-i]"); if (c) { e.preventDefault(); openProject(+c.dataset.i); }
});
dlg.addEventListener("close", () => { stage.innerHTML = ""; });   // stops the video
$("#close").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

/* Mobile menu */
const burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
menu.addEventListener("click", e => {
  if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
});

/* Contact buttons */
const labels = { email: "Email me", phone: "Call me", instagram: "Instagram", linkedin: "LinkedIn", youtube: "YouTube" };
const links = Object.keys(labels).filter(k => CONTACT[k]).map(k => {
  const href = k === "email" ? "mailto:" + CONTACT[k] : k === "phone" ? "tel:" + CONTACT[k].replace(/[^+\d]/g, "") : CONTACT[k];
  return `<a href="${esc(href)}" ${k === "email" || k === "phone" ? "" : 'target="_blank" rel="noopener"'}>${k === "phone" ? esc(CONTACT.phone) : labels[k]}</a>`;
});
$("#links").innerHTML = links.length ? links.join("") : "<p>Contact details coming soon.</p>";

/* Glass light follows the pointer; cards tilt slightly (desktop only) */
if (matchMedia("(pointer:fine)").matches && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
  document.addEventListener("pointermove", e => {
    const g = e.target.closest && e.target.closest(".glass"); if (!g) return;
    const r = g.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    g.style.setProperty("--mx", x + "px"); g.style.setProperty("--my", y + "px");
    if (g.classList.contains("tilt"))
      g.style.transform = `perspective(900px) rotateX(${(0.5 - y / r.height) * 6}deg) rotateY(${(x / r.width - 0.5) * 8}deg) translateY(-4px)`;
  });
  document.addEventListener("pointerleave", e => {
    if (e.target.classList && e.target.classList.contains("tilt")) e.target.style.transform = "";
  }, true);
}

$("#year").textContent = new Date().getFullYear();
renderFilters(); renderGrid();
