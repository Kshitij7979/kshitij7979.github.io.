/* ============================================================
   EDIT THIS PART ONLY. Everything below the line is the engine.
   ============================================================ */

// Each work item needs: type ("video" or "design"), title, category, description, software, note (the small label).
// VIDEO sources (use one): youtube (link), instagram (reel link), or video (an .mp4 file uploaded to GitHub).
//   Optional: thumbnail (cover image file), shape ("vertical" or "horizontal"), stat (for example "1.3M+ views").
// DESIGN source: image (an image file uploaded to GitHub, next to index.html).
// Items appear in this order; the video tab shows the first 9 and a "Show all" button for the rest.
const PROJECTS = [
  {
    "type": "video",
    "title": "Murud Janjira Fort",
    "category": "Long-form",
    "description": "Long-form sea fort exploration with clean fade-in transitions, Marathi captions and steady presenter pacing.",
    "software": [
      "Premiere Pro",
      "After Effects"
    ],
    "note": "Edited for RoadWheel Rane",
    "stat": "1.3M+ views",
    "shape": "horizontal",
    "youtube": "https://www.youtube.com/watch?v=Trz_S47EXgY"
  },
  {
    "type": "video",
    "title": "AllMiles: IPL Finals Fever Contest",
    "category": "Reels",
    "description": "High-energy sports campaign reel with textured orange and navy backdrops, sharp geometric shard transitions and kinetic typography.",
    "software": [
      "After Effects",
      "Premiere Pro"
    ],
    "note": "Company work, AllMiles",
    "shape": "vertical",
    "instagram": "https://www.instagram.com/reel/DWbgsASkYVP/",
    "thumbnail": "allmiles-ipl-cover.jpg"
  },
  {
    "type": "video",
    "title": "Comet Shoes: Indian Sneaker Market Story",
    "category": "Reels",
    "description": "Presenter-led brand story on the Indian sneaker market, with animated captions, B-roll and warm light-leak transitions.",
    "software": [
      "Premiere Pro",
      "After Effects",
      "Gemini"
    ],
    "note": "Brand story, Comet Shoes",
    "shape": "vertical",
    "video": "vid-comet-shoes.mp4",
    "thumbnail": "vid-comet-shoes.jpg"
  },
  {
    "type": "video",
    "title": "AllMiles: Mumbai Hustle Commercial",
    "category": "Reels",
    "description": "Corporate commute spot contrasting Mumbai's fast skyline with comfortable backseat rides, with smooth pacing, motion-blurred car shots and clear text hierarchy.",
    "software": [
      "Premiere Pro",
      "Higgsfield"
    ],
    "note": "Company work, AllMiles",
    "shape": "vertical",
    "instagram": "https://www.instagram.com/reel/DUniDFiCPdX/",
    "thumbnail": "allmiles-mumbai-hustle-cover.jpg"
  },
  {
    "type": "video",
    "title": "Sinhgad Fort, Part 3",
    "category": "Long-form",
    "description": "Historical trek episode with stylised black-and-white recap graphics, storytelling pace and Marathi subtitles.",
    "software": [
      "Premiere Pro",
      "After Effects"
    ],
    "note": "Edited for RoadWheel Rane",
    "stat": "977K+ views",
    "shape": "horizontal",
    "youtube": "https://www.youtube.com/watch?v=9f_4qyzpMBM"
  },
  {
    "type": "video",
    "title": "AllMiles x Tokyo Drift: Peak Hour Traffic",
    "category": "Reels",
    "description": "Pop-culture mashup of Tokyo Drift clips and an AI-generated AllMiles sedan shot, paced for social engagement.",
    "software": [
      "After Effects"
    ],
    "note": "Company work, AllMiles",
    "shape": "vertical",
    "instagram": "https://www.instagram.com/reel/DVEMYcAiLtp/",
    "thumbnail": "allmiles-tokyo-drift-cover.jpg"
  },
  {
    "type": "video",
    "title": "Memory Price Alert 2027: RAM & SSD Explainer",
    "category": "Reels",
    "description": "59-second talking-head tech reel on rising RAM and SSD prices, with motion graphics, hardware B-roll and a price-increase graphic.",
    "software": [
      "Claude",
      "Gemini",
      "Premiere Pro"
    ],
    "note": "Personal concept",
    "shape": "vertical",
    "video": "vid-ram-ssd.mp4",
    "thumbnail": "vid-ram-ssd.jpg"
  },
  {
    "type": "video",
    "title": "Khushi: Facebook Performance Bonus Explained",
    "category": "Reels",
    "description": "17-second Hinglish reel explaining Facebook's Performance bonus, with animated captions, an animated ₹500 note and 3D-tilted phone mockups.",
    "software": [
      "Premiere Pro",
      "After Effects"
    ],
    "note": "Made for Khushi",
    "shape": "vertical",
    "video": "vid-khushi-facebook.mp4",
    "thumbnail": "vid-khushi-facebook.jpg"
  },
  {
    "type": "video",
    "title": "AllMiles: Happy Customer Testimonial",
    "category": "Reels",
    "description": "Branded customer testimonial reel with an animated title card, Mumbai skyline graphics and clean speech-bubble framing.",
    "note": "Company work, AllMiles",
    "shape": "vertical",
    "instagram": "https://www.instagram.com/reel/DaUf_XYgOVy/",
    "thumbnail": "allmiles-testimonial-cover.jpg"
  },
  {
    "type": "video",
    "title": "Lohagad Fort Secret Passage",
    "category": "Long-form",
    "description": "On-location fort architecture vlog with unhurried documentary pacing and Marathi subtitles.",
    "software": [
      "Premiere Pro",
      "After Effects"
    ],
    "note": "Edited for RoadWheel Rane",
    "stat": "320K+ views",
    "shape": "horizontal",
    "youtube": "https://www.youtube.com/watch?v=r6slUq72VqU"
  },
  {
    "type": "video",
    "title": "Kulaba Fort, Alibag",
    "category": "Long-form",
    "description": "Coastal fort walkthrough combining gimbal movement, historical narration and clean captions.",
    "software": [
      "Premiere Pro",
      "After Effects"
    ],
    "note": "Edited for RoadWheel Rane",
    "stat": "232K+ views",
    "shape": "horizontal",
    "youtube": "https://www.youtube.com/watch?v=3LYHSZv_fGU"
  },
  {
    "type": "video",
    "title": "Ramshej Fort Trek",
    "category": "Long-form",
    "description": "Long-form historical trek documentary with wide hillside framing, Marathi subtitles and branded overlays.",
    "software": [
      "Premiere Pro",
      "After Effects"
    ],
    "note": "Edited for RoadWheel Rane",
    "stat": "225K+ views",
    "shape": "horizontal",
    "youtube": "https://www.youtube.com/watch?v=QAw3MSdnfLk"
  },
  {
    "type": "video",
    "title": "Padmadurg Sea Fort",
    "category": "Long-form",
    "description": "On-location sea fort history vlog with steady medium framing, captions and channel branding.",
    "software": [
      "Premiere Pro",
      "After Effects"
    ],
    "note": "Edited for RoadWheel Rane",
    "stat": "207K+ views",
    "shape": "horizontal",
    "youtube": "https://www.youtube.com/watch?v=1mP9Ov5bRqE"
  },
  {
    "type": "video",
    "title": "PUBG Mobile Electric Logo Reveal",
    "category": "Motion Graphics",
    "description": "6-second logo reveal with glowing gold electric arcs tracing the PUBG MOBILE logo on a dark reflective floor.",
    "software": [
      "After Effects"
    ],
    "note": "Personal concept",
    "shape": "horizontal",
    "video": "vid-pubg-logo.mp4",
    "thumbnail": "vid-pubg-logo.jpg"
  },
  {
    "type": "video",
    "title": "HORIZON: Advanced Glitch Text Reveal",
    "category": "Motion Graphics",
    "description": "5-second glitch title animation where digital blocks and particles assemble into a neon-green HORIZON title.",
    "software": [
      "After Effects"
    ],
    "note": "Personal project",
    "shape": "horizontal",
    "video": "vid-horizon-glitch.mp4",
    "thumbnail": "vid-horizon-glitch.jpg"
  },
  {
    "type": "video",
    "title": "KB Colourful Gradient Logo Reveal",
    "category": "Motion Graphics",
    "description": "3-second logo reveal where a purple-to-blue light sweep reveals a KB monogram on a dark background.",
    "software": [
      "After Effects"
    ],
    "note": "Personal project",
    "shape": "horizontal",
    "video": "vid-kb-reveal.mp4",
    "thumbnail": "vid-kb-reveal.jpg"
  },
  {
    "type": "design",
    "title": "AllMiles Navi Mumbai Airport Cab Standee",
    "category": "Standee",
    "description": "Digital standee promoting AllMiles cab bookings at Navi Mumbai International Airport, with fares, app download QR codes and the pickup location.",
    "software": [
      "Gemini",
      "Photoshop"
    ],
    "image": "allmiles-navi-mumbai-standee.jpg",
    "note": "Company work, AllMiles"
  },
  {
    "type": "design",
    "title": "AllMiles Corporate Mobility B2B Flyer",
    "category": "Marketing",
    "description": "B2B flyer promoting AllMiles corporate cab services: fixed pricing, surge savings, airport transfers, employee commute and executive travel.",
    "software": [
      "Gemini",
      "Photoshop"
    ],
    "image": "allmiles-b2b-flyer.jpg",
    "note": "Company work, AllMiles"
  },
  {
    "type": "design",
    "title": "AllMiles Ride Booking WhatsApp Broadcast",
    "category": "Marketing",
    "description": "WhatsApp broadcast creative promoting AllMiles ride bookings, with fixed fares, high cab availability, service benefits and a discount code.",
    "software": [
      "Gemini",
      "Photoshop"
    ],
    "image": "allmiles-whatsapp-broadcast.jpg",
    "note": "Company work, AllMiles"
  },
  {
    "type": "design",
    "title": "AllMiles Premium Cabs Airport Standee",
    "category": "Standee",
    "description": "Standee for AllMiles premium sedan and SUV rides, with a discount code, the pickup pillar location and QR codes to book.",
    "software": [
      "Photoshop"
    ],
    "image": "allmiles-premium-cabs-standee.jpg",
    "note": "Company work, AllMiles"
  },
  {
    "type": "design",
    "title": "Spider-Man Spider-Verse Sneaker Ad",
    "category": "Product Ad",
    "description": "Personal concept ad for Spider-Verse-inspired sneakers, built around red-and-blue comic styling and comfort.",
    "software": [
      "Canva",
      "Photoshop"
    ],
    "image": "spiderman-shoes.jpg",
    "note": "Personal concept"
  }
];

// Wacky Verse videos (they play inside the site). platform: "youtube" or "instagram"
const WV_VIDEOS = [
  { platform: "youtube", url: "https://youtube.com/shorts/E5kG0ji8NsM", title: "Germany & Switzerland Built a Bridge That Missed by 54 CM! 🌉😱" },
  { platform: "youtube", url: "https://youtube.com/shorts/ksvhJzuKvyA", title: "Why Breaking a Golf Ball Makes It Fly 2X Farther! ⛳🤯" },
  // Instagram does not share cover pictures. Upload a cover image to GitHub and name it in "thumb".
  { platform: "instagram", url: "https://www.instagram.com/reel/DgnRFOQocz0/", title: "What If Earth Stopped Spinning for Just 1 Second? 🌍", thumb: "wv-earth-spinning.jpg" },
  { platform: "instagram", url: "https://www.instagram.com/reel/Dg7rA2gCgan/", title: "The Soldier Who Fought WWII for 29 Years After It Ended 🤯 | Hiroo Onoda", thumb: "wv-hiroo-onoda.jpg" }
];

/* ===================== ENGINE ===================== */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ytId = u => { const m = (u || "").match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : null; };
const igId = u => ((u || "").match(/reel\/([\w-]+)/) || [])[1];

const grid = $("#grid"), filters = $("#filters"), tabs = $(".tabs"), moreBtn = $("#more");
const LIMIT = 9;
let activeType = "video", activeCat = "All", expanded = false;
const ofType = () => PROJECTS.filter(p => (p.type || "video") === activeType);

function renderFilters() {
  const cats = [...new Set(ofType().map(p => p.category).filter(Boolean))];
  filters.innerHTML = cats.length < 2 ? "" : ["All", ...cats].map(c =>
    `<button type="button" aria-pressed="${c === activeCat}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
}

function renderGrid() {
  grid.className = "grid " + activeType;
  const list = ofType();
  if (!list.length) {
    grid.innerHTML = [1, 2, 3].map(() =>
      `<article class="card glass ph"><div class="thumb"></div><div class="body"><h3>Coming soon</h3><p>New ${activeType === "video" ? "videos are" : "designs are"} being added.</p></div></article>`).join("");
    moreBtn.hidden = true; return;
  }
  const shown = list.filter(p => activeCat === "All" || p.category === activeCat);
  const cut = activeType === "video" && !expanded && shown.length > LIMIT;
  grid.innerHTML = (cut ? shown.slice(0, LIMIT) : shown).map(p => {
    const i = PROJECTS.indexOf(p), id = ytId(p.youtube);
    const img = p.thumbnail || p.image || (id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : "");
    return `<article class="card glass tilt" tabindex="0" role="button" data-i="${i}" aria-label="Open ${esc(p.title)}">
      <div class="thumb${p.shape === "vertical" ? " vert" : ""}">${img ? `<img src="${esc(img)}" alt="${activeType === "design" ? esc(p.title) : ""}" loading="lazy" onerror="this.remove()">` : ""}<span class="pbtn"></span></div>
      <div class="body"><span class="tag">${esc(p.category)}</span>${p.note ? `<span class="note">${esc(p.note)}</span>` : ""}${p.stat ? `<span class="note stat">${esc(p.stat)}</span>` : ""}<h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
      <div class="sw">${(p.software || []).map(s => `<span>${esc(s)}</span>`).join("")}</div></div></article>`;
  }).join("");
  moreBtn.hidden = !(activeType === "video" && shown.length > LIMIT);
  moreBtn.textContent = expanded ? "Show fewer" : `Show all ${shown.length} videos`;
}

tabs.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  activeType = b.dataset.type; activeCat = "All"; expanded = false;
  tabs.querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", x === b));
  renderFilters(); renderGrid();
});
filters.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  activeCat = b.dataset.cat; renderFilters(); renderGrid();
});
moreBtn.addEventListener("click", () => { expanded = !expanded; renderGrid(); });

/* Videos play inside the site; designs open large */
const dlg = $("#dlg"), stage = $("#stage");
function openProject(i) {
  const p = PROJECTS[i]; if (!p) return;
  const yid = ytId(p.youtube), iid = igId(p.instagram), vert = p.shape === "vertical";
  let ext = "";
  if (p.video) {
    stage.className = vert ? "tall" : "";
    stage.innerHTML = `<video src="${esc(p.video)}" ${p.thumbnail ? `poster="${esc(p.thumbnail)}"` : ""} controls autoplay playsinline></video>`;
  } else if (yid) {
    stage.className = vert ? "tall" : "";
    stage.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${yid}?autoplay=1&rel=0&playsinline=1" title="${esc(p.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    ext = `<a href="${esc(p.youtube)}" target="_blank" rel="noopener">Watch on YouTube</a>`;
  } else if (iid) {
    stage.className = "tall ig";
    stage.innerHTML = `<iframe src="https://www.instagram.com/reel/${iid}/embed/" title="${esc(p.title)}" scrolling="no" allow="encrypted-media; fullscreen" allowfullscreen></iframe>`;
    ext = `<a href="${esc(p.instagram)}" target="_blank" rel="noopener">Open on Instagram</a>`;
  } else if (p.image || p.thumbnail) {
    stage.className = "img";
    stage.innerHTML = `<img src="${esc(p.image || p.thumbnail)}" alt="${esc(p.title)}">`;
  } else return;
  const sw = (p.software || []).join(", ");
  $("#info").innerHTML = `<h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>${p.note ? `<p class="stack">${esc(p.note)}</p>` : ""}${sw ? `<p class="stack">Software used: ${esc(sw)}</p>` : ""}${ext ? `<p class="stack">${ext}</p>` : ""}`;
  dlg.showModal();
}
grid.addEventListener("click", e => { const c = e.target.closest(".card[data-i]"); if (c) openProject(+c.dataset.i); });
grid.addEventListener("keydown", e => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const c = e.target.closest(".card[data-i]"); if (c) { e.preventDefault(); openProject(+c.dataset.i); }
});
dlg.addEventListener("close", () => { stage.innerHTML = ""; $("#info").innerHTML = ""; });   // stops the video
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

/* ---- Original logos: tries each source in turn; shows a letter badge if none loads ---- */
const D = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/", SI = "https://cdn.simpleicons.org/";
const fav = u => "https://www.google.com/s2/favicons?sz=128&domain_url=" + encodeURIComponent(u);
const ICONS = {
  pr: [D + "premierepro/premierepro-original.svg", D + "premierepro/premierepro-plain.svg"],
  ae: [D + "aftereffects/aftereffects-original.svg", D + "aftereffects/aftereffects-plain.svg"],
  ps: [D + "photoshop/photoshop-plain.svg", D + "photoshop/photoshop-original.svg"],
  canva: [SI + "canva", D + "canva/canva-original.svg"],
  capcut: [SI + "capcut", fav("https://www.capcut.com")],
  higgsfield: [fav("https://higgsfield.ai")],
  flow: [fav("https://labs.google/flow")],
  youtube: [D + "youtube/youtube-original.svg", SI + "youtube"],
  instagram: [D + "instagram/instagram-original.svg", SI + "instagram"],
  facebook: [D + "facebook/facebook-original.svg", SI + "facebook"],
  linkedin: [D + "linkedin/linkedin-original.svg", D + "linkedin/linkedin-plain.svg", SI + "linkedin"]
};
document.querySelectorAll(".track").forEach(t =>
  t.insertAdjacentHTML("beforeend", t.innerHTML.replace(/<span class="mi"/g, '<span class="mi dup" aria-hidden="true"')));
function initIcons(root = document) { root.querySelectorAll("img[data-i]:not([data-ok])").forEach(img => { img.dataset.ok = 1;
  const list = ICONS[img.dataset.i] || []; let n = 0;
  const fail = () => { if (++n < list.length) img.src = list[n]; else { const s = document.createElement("span"); s.className = "fb"; s.textContent = img.dataset.fb; img.replaceWith(s); } };
  img.addEventListener("error", fail);
  if (list.length) img.src = list[0]; else fail();
  });
}
initIcons();

/* ---- Chapter index follows the scroll ---- */
const rail = [...document.querySelectorAll(".rail a")];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) rail.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
rail.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s) spy.observe(s); });

/* ---- Wacky Verse: vertical videos play inside the site ---- */
const wvGrid = $("#wvgrid");
const wvId = v => (v.url.match(/(?:shorts\/|reel\/|v=|youtu\.be\/)([\w-]+)/) || [])[1];
wvGrid.innerHTML = WV_VIDEOS.map((v, i) => {
  const id = wvId(v), yt = v.platform === "youtube";
  return `<article class="wv-card ${yt ? "yt" : "ig"}" tabindex="0" role="button" data-i="${i}" aria-label="Play ${esc(v.title)}">${(v.thumb || yt) ? `<img class="bg" src="${esc(v.thumb || "https://img.youtube.com/vi/" + id + "/hqdefault.jpg")}" alt="" loading="lazy" onerror="this.remove()">` : ""}<span class="plat ib sm"><img data-i="${v.platform}" data-fb="${yt ? "YT" : "Ig"}" alt="" width="20" height="20"></span><span class="pbtn"></span><span class="cap">${esc(v.title)}</span></article>`;
}).join("");
initIcons(wvGrid);
function openWV(i) {
  const v = WV_VIDEOS[i]; if (!v) return;
  const id = wvId(v), yt = v.platform === "youtube";
  stage.className = "tall" + (yt ? "" : " ig");
  stage.innerHTML = yt
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
    : `<iframe src="https://www.instagram.com/reel/${id}/embed/" title="${esc(v.title)}" scrolling="no" allow="encrypted-media; fullscreen" allowfullscreen></iframe>`;
  $("#info").innerHTML = `<h3>${esc(v.title)}</h3><p class="stack"><a href="${esc(v.url)}" target="_blank" rel="noopener">${yt ? "Watch on YouTube" : "Open on Instagram"}</a></p>`;
  dlg.showModal();
}
wvGrid.addEventListener("click", e => { const c = e.target.closest(".wv-card"); if (c) openWV(+c.dataset.i); });
wvGrid.addEventListener("keydown", e => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const c = e.target.closest(".wv-card"); if (c) { e.preventDefault(); openWV(+c.dataset.i); }
});
