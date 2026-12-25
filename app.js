const EMAIL = "vannyapeehu@gmail.com";

const LIVE_SITES = [
  {
    id: "monolith",
    num: "DEMO 01",
    name: "Bhoomi Monolith",
    subtitle: "Dark High-Rise & Plot Matrix",
    heroTag: "DARK LUXURY",
    deckSub: "SVG Floor Plans · Plot Matrix",
    poster: "./assets/demo-monolith.webp",
    url: "https://gvergdxgfv.github.io/bhoomi-monolith-concept/",
    desc: "Ultra-modern obsidian launch template featuring SVG floor-plan explorer, clickable 12-plot availability grid, timeline roadmap & RERA compliance strip.",
    tags: ["SVG Floor Plans", "Plot Matrix", "Dark Luxury"]
  },
  {
    id: "cedar",
    num: "DEMO 02",
    name: "Cedar Mist Villas",
    subtitle: "Himachal Hill Retreat",
    heroTag: "HIMALAYAN ESTATES",
    deckSub: "Route Selector · Yield Estimator",
    poster: "./assets/demo-cedar.webp",
    url: "https://gvergdxgfv.github.io/cedar-mist-himachal/",
    desc: "Alpine forest estate concept tailored for Solan, Kasauli & Shimla builders — with drive-time route selector and homestay rental yield estimator.",
    tags: ["Route Selector", "Yield Estimator", "Himachal"]
  },
  {
    id: "aurelia",
    num: "DEMO 03",
    name: "Aurelia Estates",
    subtitle: "Plotted Colony & Luxury Villas",
    heroTag: "EDITORIAL LUXURY",
    deckSub: "Project Filters · EMI Calculator",
    poster: "./assets/demo-aurelia.webp",
    url: "https://gvergdxgfv.github.io/aurelia-estates-concept/",
    desc: "Warm editorial luxury showcase inspired by Bhopal property developers — featuring project filters, interactive EMI calculator, and gated inquiry flow.",
    tags: ["Editorial Serif", "EMI Calculator", "Responsive"]
  },
  {
    id: "khp",
    num: "DEMO 04",
    name: "KHP Civil Contractors",
    subtitle: "Turnkey Construction Pitch",
    heroTag: "TURNKEY BUILDERS",
    deckSub: "Cost Estimator · Package Matrix",
    poster: "./assets/demo-khp.webp",
    url: "https://gvergdxgfv.github.io/khp-civil-concept/",
    desc: "Bespoke pitch site built for civil contractors — featuring per-sq.ft. construction cost estimator, transparent package tiers, and project showcase.",
    tags: ["Cost Calculator", "Package Matrix", "Lead Funnel"]
  }
];

// Local tiny WebP thumbs for 01–08; full-res 1400_webp Behance CDN used in Lightbox!
const BIM_PLATES = [
  { thumb: "./assets/bim-01.webp", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/dac1e3242312179.696a3c105be65.jpg" },
  { thumb: "./assets/bim-02.webp", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8a5a9b242312179.696a3c105e051.jpg" },
  { thumb: "./assets/bim-03.webp", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b2af23242312179.696a3c105c79e.jpg" },
  { thumb: "./assets/bim-04.webp", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8b7b1d242312179.696a3c105d738.jpg" },
  { thumb: "./assets/bim-05.webp", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/10b446242312179.696a3c105b528.jpg" },
  { thumb: "./assets/bim-06.webp", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b465ec242312179.696a3c105fda2.jpg" },
  { thumb: "./assets/bim-07.webp", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f8c433242312179.696a3c105f6b6.jpg" },
  { thumb: "./assets/bim-08.webp", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f0ddb6242312179.696a3c10611b7.png" },
  { thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a840ef242312179.696a3c105e677.jpg", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a840ef242312179.696a3c105e677.jpg" },
  { thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b78209242312179.696a3c105d0ea.jpg", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b78209242312179.696a3c105d0ea.jpg" },
  { thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/06c07f242312179.696a3c10604cf.jpg", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/06c07f242312179.696a3c10604cf.jpg" },
  { thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/3c7e3b242312179.696a3c106254d.png", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/3c7e3b242312179.696a3c106254d.png" },
  { thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/cff994242312179.696a3c1061b7d.jpg", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/cff994242312179.696a3c1061b7d.jpg" },
  { thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ade5c3242312179.696a3c1060c08.png", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ade5c3242312179.696a3c1060c08.png" },
  { thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/814482242312179.696a3c1062c24.png", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/814482242312179.696a3c1062c24.png" },
  { thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/931d39242312179.696a3c105f008.jpg", full: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/931d39242312179.696a3c105f008.jpg" }
];

const TRACKS = [
  { id: "4ha0Z4tnU6K70HXmeqTjQq", title: "Kasai Drill", tag: "TRACK 01 · SPOTIFY", art: "./assets/track-kasai.webp" },
  { id: "1BeTzaJwDG1Dq5tzFjQs5H", title: "Sun n Moon", tag: "TRACK 02 · SPOTIFY", art: "./assets/track-sunnmoon.webp" },
  { id: "76AaAgxSFTiHluQxF7vp16", title: "Purple City", tag: "TRACK 03 · SPOTIFY", art: "./assets/track-purplecity.webp" }
];

const TOOLS_CODE = ["Python", "JavaScript", "HTML / CSS", "C#", "Flutter", "React / Next.js", "SQL", "FFmpeg", "Gen AI & Bots"];
const TOOLS_MEDIA = ["Revit", "AutoCAD", "Twinmotion", "Premiere Pro", "After Effects", "FL Studio", "InDesign .jsx"];

// Toast helper
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

// Copy email helpers
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    showToast(`Copied ${EMAIL}`);
    const lbl = document.getElementById("copyEmailLabel");
    if (lbl) { lbl.textContent = "Email Copied ✓"; setTimeout(() => { lbl.textContent = "Copy Email"; }, 2200); }
  } catch {
    showToast(`Email: ${EMAIL}`);
  }
}
document.getElementById("copyEmailHero").addEventListener("click", copyEmail);
document.getElementById("copyEmailContact").addEventListener("click", copyEmail);

// Live IST clock (low frequency update every 20s)
const istClock = document.getElementById("istClock");
function updateClock() {
  try {
    const t = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true
    }).format(new Date());
    istClock.textContent = `${t} IST`;
  } catch { istClock.textContent = "India"; }
}
updateClock();
setInterval(updateClock, 20000);

// Scroll progress hairline + compact dock state (passive + rAF)
const siteHeader = document.getElementById("siteHeader");
const progressBar = document.getElementById("scrollProgress");
let ticking = false;
window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
      siteHeader.classList.toggle("scrolled", y > 36);
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const navMobile = document.getElementById("navMobile");
menuBtn.addEventListener("click", () => {
  const open = navMobile.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
navMobile.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => { navMobile.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); })
);

// Glass card spotlight (desktop pointer only)
if (window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  });
}

// Scroll reveals + Scroll spy
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
  });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const navPill = document.getElementById("navPill");
const navSlider = document.getElementById("navSlider");
const navLinks = Array.from(document.querySelectorAll(".nav-pill a"));
let activeNavLink = null;

function moveNavSlider(target) {
  if (!target || !navSlider || navPill.offsetParent === null) {
    if (navSlider) navSlider.style.opacity = "0";
    return;
  }
  navSlider.style.width = `${target.offsetWidth}px`;
  navSlider.style.transform = `translateX(${target.offsetLeft}px)`;
  navSlider.style.opacity = "1";
}

navLinks.forEach((link) => {
  link.addEventListener("mouseenter", () => moveNavSlider(link));
  link.addEventListener("focus", () => moveNavSlider(link));
});
navPill.addEventListener("mouseleave", () => moveNavSlider(activeNavLink));
window.addEventListener("resize", () => moveNavSlider(activeNavLink), { passive: true });

const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      activeNavLink = navLinks.find((l) => l.getAttribute("href") === `#${entry.target.id}`) || null;
      navLinks.forEach((l) => l.classList.toggle("active", l === activeNavLink));
      moveNavSlider(activeNavLink);
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((s) => spy.observe(s));

// Hero Showcase Deck switcher (instant WebP swap)
let deckIdx = 0;
const deckDots = document.getElementById("deckDots");
deckDots.innerHTML = LIVE_SITES.map(
  (s, i) => `<button type="button" class="deck-dot ${i === 0 ? "active" : ""}" data-i="${i}" aria-label="Preview ${s.name}"></button>`
).join("");
function showDeck(i) {
  deckIdx = i;
  const s = LIVE_SITES[i];
  document.getElementById("deckIndex").textContent = `FEATURED · 0${i + 1} / 04`;
  document.getElementById("deckTag").textContent = s.heroTag;
  const img = document.getElementById("deckImg");
  img.src = s.poster;
  img.alt = `${s.name} concept website preview`;
  document.getElementById("deckTitle").textContent = s.name;
  document.getElementById("deckSub").textContent = s.deckSub;
  deckDots.querySelectorAll(".deck-dot").forEach((d, idx) => d.classList.toggle("active", idx === i));
}
deckDots.querySelectorAll(".deck-dot").forEach((btn) =>
  btn.addEventListener("click", () => showDeck(Number(btn.dataset.i)))
);
document.getElementById("deckLink").addEventListener("click", () => selectSite(LIVE_SITES[deckIdx], false));

// Live Websites Lab (Click-to-load iframe facade!)
const labTabs = document.getElementById("labTabs");
const labPoster = document.getElementById("labPoster");
const labPosterImg = document.getElementById("labPosterImg");
const iframeSlot = document.getElementById("iframeSlot");
const iframeLoader = document.getElementById("iframeLoader");
const iframeWrap = document.getElementById("iframeWrap");
const browserStage = document.getElementById("browserStage");
const labModeToggle = document.getElementById("labModeToggle");

const labFallbackBar = document.getElementById("labFallbackBar");
const labFallbackLink = document.getElementById("labFallbackLink");
let currentSite = LIVE_SITES[0];
let liveMode = false;
let loadTimer;

function mountIframe(site) {
  liveMode = true;
  clearTimeout(loadTimer);
  browserStage.classList.add("is-live");
  labPoster.classList.add("hidden");
  iframeLoader.classList.remove("hidden");
  labFallbackBar.hidden = false;
  labFallbackLink.href = site.url;
  labModeToggle.textContent = "Live ✓ · Poster";
  labModeToggle.classList.add("live");
  iframeSlot.innerHTML = "";
  const iframe = document.createElement("iframe");
  iframe.title = `${site.name} live interactive website`;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.src = site.url;
  iframe.addEventListener("load", () => {
    clearTimeout(loadTimer);
    iframeLoader.classList.add("hidden");
  });
  // Never trap visitors in an infinite spinner if an embedded viewer blocks framing
  loadTimer = setTimeout(() => {
    iframeLoader.classList.add("hidden");
  }, 5500);
  iframeSlot.appendChild(iframe);
}

function showPoster() {
  liveMode = false;
  clearTimeout(loadTimer);
  browserStage.classList.remove("is-live");
  labFallbackBar.hidden = true;
  iframeSlot.innerHTML = "";
  iframeLoader.classList.add("hidden");
  labPoster.classList.remove("hidden");
  labModeToggle.textContent = "Interact Live";
  labModeToggle.classList.remove("live");
}

function selectSite(site, keepLive = liveMode) {
  currentSite = site;
  document.querySelectorAll(".lab-tab").forEach((t) => {
    const active = t.dataset.id === site.id;
    t.classList.toggle("active", active);
    t.setAttribute("aria-selected", String(active));
  });
  document.getElementById("labUrlText").textContent = site.url;
  document.getElementById("labOpenLink").href = site.url;
  document.getElementById("posterOpenLink").href = site.url;
  labFallbackLink.href = site.url;
  document.getElementById("labTitle").textContent = `${site.name} — ${site.subtitle}`;
  document.getElementById("labDesc").textContent = site.desc;
  document.getElementById("labTags").innerHTML = site.tags.map((t) => `<span>${t}</span>`).join("");
  labPosterImg.src = site.poster;
  labPosterImg.alt = `${site.name} preview poster`;
  if (keepLive) mountIframe(site);
  else showPoster();
}

labTabs.innerHTML = LIVE_SITES.map(
  (s) => `
    <button type="button" class="lab-tab" data-id="${s.id}" role="tab" aria-selected="false">
      <span class="lt-num">${s.num}</span>
      <strong>${s.name}</strong>
      <small>${s.subtitle}</small>
    </button>`
).join("");
labTabs.querySelectorAll(".lab-tab").forEach((btn) =>
  btn.addEventListener("click", () => selectSite(LIVE_SITES.find((s) => s.id === btn.dataset.id)))
);
document.getElementById("launchIframeBtn").addEventListener("click", () => mountIframe(currentSite));
labModeToggle.addEventListener("click", () => (liveMode ? showPoster() : mountIframe(currentSite)));

document.querySelectorAll(".vp-btn[data-vp]").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".vp-btn[data-vp]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const vp = btn.dataset.vp;
    browserStage.classList.remove("framed", "mode-tablet", "mode-mobile");
    if (vp === "desktop") {
      iframeWrap.style.width = "100%";
    } else if (vp === "tablet") {
      browserStage.classList.add("framed", "mode-tablet");
      iframeWrap.style.width = "min(784px, 100%)";
    } else {
      browserStage.classList.add("framed", "mode-mobile");
      iframeWrap.style.width = "min(410px, 100%)";
    }
  })
);
selectSite(LIVE_SITES[0], false);

// 3D BIM Gallery (instant local WebP 01–08 + Behance 1400px Lightbox)
const bimGrid = document.getElementById("bimGrid");
let bimExpanded = false;
bimGrid.innerHTML = BIM_PLATES.map(
  (p, i) => `
    <button type="button" class="bim-tile reveal ${i >= 8 ? "hidden-extra" : ""}" data-idx="${i}" aria-label="Open render ${i + 1} of ${BIM_PLATES.length}">
      <img src="${p.thumb}" alt="Architectural BIM visualization render ${i + 1}" width="560" height="420" loading="lazy" decoding="async" />
      <span>${String(i + 1).padStart(2, "0")}</span>
    </button>`
).join("");
bimGrid.querySelectorAll(".reveal").forEach((el) => io.observe(el));

document.getElementById("bimExpandBtn").addEventListener("click", (e) => {
  bimExpanded = !bimExpanded;
  bimGrid.querySelectorAll(".bim-tile.hidden-extra").forEach((tile) => {
    tile.style.display = bimExpanded ? "block" : "none";
  });
  e.target.textContent = bimExpanded ? "Show Less" : "Show All 16 Renders";
});

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCounter = document.getElementById("lbCounter");
let lbIdx = 0;

function showLightbox(i) {
  lbIdx = (i + BIM_PLATES.length) % BIM_PLATES.length;
  lbImg.src = BIM_PLATES[lbIdx].full;
  lbCounter.textContent = `${String(lbIdx + 1).padStart(2, "0")} / ${BIM_PLATES.length}`;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeLightbox() { lightbox.hidden = true; document.body.style.overflow = ""; }
bimGrid.querySelectorAll(".bim-tile").forEach((btn) =>
  btn.addEventListener("click", () => showLightbox(Number(btn.dataset.idx)))
);
document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", () => showLightbox(lbIdx - 1));
document.getElementById("lbNext").addEventListener("click", () => showLightbox(lbIdx + 1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

// Custom Hi-Fi Spotify Facade Audio Cards
const audioGrid = document.getElementById("audioGrid");
audioGrid.innerHTML = TRACKS.map(
  (t) => `
    <article class="track-card" data-track-id="${t.id}">
      <div class="track-row">
        <img class="track-art" src="${t.art}" alt="${t.title} cover art" width="72" height="72" loading="lazy" decoding="async" />
        <div class="track-info">
          <span class="mono-tag gold">${t.tag}</span>
          <strong>${t.title}</strong>
          <small>prodbyeviloid</small>
        </div>
      </div>
      <button type="button" class="track-play" data-play="${t.id}">▶ Load Spotify Player</button>
    </article>`
).join("");

audioGrid.querySelectorAll(".track-play").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.play;
    const card = btn.closest(".track-card");
    const t = TRACKS.find((x) => x.id === id);
    card.classList.add("loaded");
    card.innerHTML = `<iframe src="https://open.spotify.com/embed/track/${id}?utm_source=generator&theme=0" title="${t.title} by prodbyeviloid on Spotify" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
  });
});

// Grouped real toolkit chips (zero arbitrary % bars)
function renderTools(id, items) {
  document.getElementById(id).innerHTML = items.map((name) => `<span>${name}</span>`).join("");
}
renderTools("toolsCode", TOOLS_CODE);
renderTools("toolsMedia", TOOLS_MEDIA);

// Project Brief Builder
let selectedScope = "Website / Landing Page";
document.querySelectorAll(".scope-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".scope-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedScope = btn.dataset.scope;
  })
);
function buildBrief() {
  const name = document.getElementById("bName").value.trim();
  const contact = document.getElementById("bContact").value.trim();
  const timeline = document.getElementById("bTimeline").value;
  const brand = document.getElementById("bBrand").value.trim() || "N/A";
  const note = document.getElementById("bNote").value.trim() || "No extra details yet.";
  if (!name || !contact) return null;
  return `Hi Vedant,\n\nService: ${selectedScope}\nName: ${name}\nBrand / Project: ${brand}\nContact: ${contact}\nTimeline: ${timeline}\n\nDetails:\n${note}`;
}
const bfStatus = document.getElementById("bfStatus");
document.getElementById("copyBriefBtn").addEventListener("click", async () => {
  const text = buildBrief();
  if (!text) {
    bfStatus.style.color = "#e26d6d";
    bfStatus.textContent = "Please fill in your name and email or WhatsApp.";
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    bfStatus.style.color = "#3fb984";
    bfStatus.textContent = "Formatted brief copied — ready to paste into WhatsApp, LinkedIn, or DM!";
    showToast("Project brief copied ✓");
  } catch {
    bfStatus.style.color = "#d9a85b";
    bfStatus.textContent = "Clipboard blocked — use 'Send via Email' instead.";
  }
});
document.getElementById("briefForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = buildBrief();
  if (!text) {
    bfStatus.style.color = "#e26d6d";
    bfStatus.textContent = "Please fill in your name and email or WhatsApp.";
    return;
  }
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project Inquiry: ${selectedScope}`)}&body=${encodeURIComponent(text)}`;
  bfStatus.style.color = "#3fb984";
  bfStatus.textContent = "Opening your mail client with the formatted brief!";
});

// Quick-Jump Command Palette (Ctrl+K / ⌘K)
const CMD_ACTIONS = [
  { label: "Live Websites Lab", hint: "Section", run: () => location.hash = "#lab" },
  { label: "Selected Engineering & CivilSathi", hint: "Section", run: () => location.hash = "#work" },
  { label: "3D BIM & Visualization Gallery", hint: "Section", run: () => location.hash = "#bim" },
  { label: "Sound Design & Music Vault", hint: "Section", run: () => location.hash = "#audio" },
  { label: "Services & Capabilities", hint: "Section", run: () => location.hash = "#services" },
  { label: "Start a Project / Brief Builder", hint: "Section", run: () => location.hash = "#contact" },
  ...LIVE_SITES.map((s) => ({
    label: `Demo: ${s.name}`, hint: "Live Site", run: () => { selectSite(s, false); location.hash = "#lab"; }
  })),
  { label: `Copy Email (${EMAIL})`, hint: "Action", run: copyEmail },
  { label: "Open GitHub Profile", hint: "External", run: () => window.open("https://github.com/gvergdxgfv", "_blank", "noopener") },
  { label: "Open CivilSathi on Google Play", hint: "External", run: () => window.open("https://play.google.com/store/apps/details?id=com.buildit.buildit_flutter&pcampaignid=web_share", "_blank", "noopener") },
  { label: "Open Behance 3D Portfolio", hint: "External", run: () => window.open("https://www.behance.net/gallery/242312179/Architecture-portfolio", "_blank", "noopener") },
  { label: "Open LinkedIn", hint: "External", run: () => window.open("https://www.linkedin.com/in/vedant-tiwari-3104ba262/", "_blank", "noopener") }
];

const cmdModal = document.getElementById("cmdModal");
const cmdInput = document.getElementById("cmdInput");
const cmdList = document.getElementById("cmdList");

function renderCmd(q = "") {
  const ql = q.trim().toLowerCase();
  const hits = CMD_ACTIONS.filter((a) => !ql || a.label.toLowerCase().includes(ql) || a.hint.toLowerCase().includes(ql));
  cmdList.innerHTML = hits.length
    ? hits.map((a, idx) => `<li class="cmd-item"><button type="button" data-idx="${idx}"><span>${a.label}</span><small>${a.hint}</small></button></li>`).join("")
    : `<li class="cmd-item"><button type="button" disabled><span>No matches</span><small>Try "demo" or "email"</small></button></li>`;
  cmdList.querySelectorAll("button[data-idx]").forEach((btn) =>
    btn.addEventListener("click", () => {
      closeCmd();
      hits[Number(btn.dataset.idx)].run();
    })
  );
}
function openCmd() {
  cmdModal.hidden = false;
  document.body.style.overflow = "hidden";
  cmdInput.value = "";
  renderCmd("");
  setTimeout(() => cmdInput.focus(), 10);
}
function closeCmd() { cmdModal.hidden = true; document.body.style.overflow = ""; }

document.getElementById("cmdTrigger").addEventListener("click", openCmd);
document.getElementById("cmdTriggerMobile").addEventListener("click", () => {
  navMobile.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); openCmd();
});
document.getElementById("cmdClose").addEventListener("click", closeCmd);
cmdInput.addEventListener("input", () => renderCmd(cmdInput.value));
cmdModal.addEventListener("click", (e) => { if (e.target === cmdModal) closeCmd(); });

// Global keyboard shortcuts (Lightbox + Command Palette)
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    cmdModal.hidden ? openCmd() : closeCmd();
    return;
  }
  if (!cmdModal.hidden && e.key === "Escape") { closeCmd(); return; }
  if (!lightbox.hidden) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLightbox(lbIdx - 1);
    if (e.key === "ArrowRight") showLightbox(lbIdx + 1);
  }
});
