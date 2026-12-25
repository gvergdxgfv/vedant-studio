const LIVE_SITES = [
  {
    id: "aurelia",
    num: "DEMO 01",
    name: "Aurelia Estates",
    subtitle: "Plotted Colony & Luxury Villas",
    url: "https://gvergdxgfv.github.io/aurelia-estates-concept/",
    desc: "Warm editorial luxury showcase inspired by Bhopal property developers — featuring project filters, interactive EMI calculator, and gated inquiry flow.",
    tags: ["Editorial Serif", "EMI Calculator", "Responsive"]
  },
  {
    id: "khp",
    num: "DEMO 02",
    name: "KHP Civil Contractors",
    subtitle: "Turnkey Construction Pitch",
    url: "https://gvergdxgfv.github.io/khp-civil-concept/",
    desc: "Bespoke pitch site built for civil contractors — featuring per-sq.ft. construction cost estimator, transparent package tiers, and project showcase.",
    tags: ["Cost Calculator", "Package Matrix", "Lead Funnel"]
  },
  {
    id: "cedar",
    num: "DEMO 03",
    name: "Cedar Mist Villas",
    subtitle: "Himachal Hill Retreat",
    url: "https://gvergdxgfv.github.io/cedar-mist-himachal/",
    desc: "Alpine forest estate concept tailored for Solan, Kasauli & Shimla builders — with drive-time route selector and homestay rental yield estimator.",
    tags: ["Route Selector", "Yield Estimator", "Himachal"]
  },
  {
    id: "monolith",
    num: "DEMO 04",
    name: "Bhoomi Monolith",
    subtitle: "Dark High-Rise & Plot Matrix",
    url: "https://gvergdxgfv.github.io/bhoomi-monolith-concept/",
    desc: "Ultra-modern obsidian launch template featuring SVG floor-plan explorer, clickable 12-plot availability grid, timeline roadmap & RERA compliance strip.",
    tags: ["SVG Floor Plans", "Plot Matrix", "Dark Luxury"]
  }
];

const BIM_IMAGES = [
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/dac1e3242312179.696a3c105be65.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8a5a9b242312179.696a3c105e051.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b2af23242312179.696a3c105c79e.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8b7b1d242312179.696a3c105d738.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/10b446242312179.696a3c105b528.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b465ec242312179.696a3c105fda2.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f8c433242312179.696a3c105f6b6.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f0ddb6242312179.696a3c10611b7.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a840ef242312179.696a3c105e677.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b78209242312179.696a3c105d0ea.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/06c07f242312179.696a3c10604cf.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/3c7e3b242312179.696a3c106254d.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/cff994242312179.696a3c1061b7d.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ade5c3242312179.696a3c1060c08.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/814482242312179.696a3c1062c24.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/931d39242312179.696a3c105f008.jpg"
];

const SPOTIFY_TRACKS = [
  "4ha0Z4tnU6K70HXmeqTjQq",
  "1BeTzaJwDG1Dq5tzFjQs5H",
  "76AaAgxSFTiHluQxF7vp16"
];

const SKILLS_CODE = [
  ["C#", 85],
  ["Python", 80],
  ["Gen AI & Automation", 80],
  ["JavaScript", 75],
  ["SQL", 75],
  ["Flutter / App Dev", 70],
  ["Unity / Game Dev", 65],
  ["React / Next.js", 60]
];

const SKILLS_MEDIA = [
  ["FL Studio", 95],
  ["Revit / AutoCAD", 90],
  ["Music Prod / Mixing", 90],
  ["Twinmotion", 85],
  ["Premiere Pro / AE", 80]
];

// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const navMobile = document.getElementById("navMobile");
menuBtn.addEventListener("click", () => {
  const open = navMobile.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
navMobile.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navMobile.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Glass card mouse spotlight
document.querySelectorAll(".glass-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

// Scroll reveals
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Scroll spy active nav link
const navLinks = Array.from(document.querySelectorAll(".nav-pill a"));
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);
sections.forEach((s) => spy.observe(s));

// Live Websites Lab
const labTabs = document.getElementById("labTabs");
const labIframe = document.getElementById("labIframe");
const iframeLoader = document.getElementById("iframeLoader");
const iframeWrap = document.getElementById("iframeWrap");
const browserStage = document.getElementById("browserStage");
let currentSite = LIVE_SITES[0];

labIframe.addEventListener("load", () => iframeLoader.classList.add("hidden"));

function selectSite(site) {
  currentSite = site;
  document.querySelectorAll(".lab-tab").forEach((t) => {
    const active = t.dataset.id === site.id;
    t.classList.toggle("active", active);
    t.setAttribute("aria-selected", String(active));
  });
  document.getElementById("labUrlText").textContent = site.url;
  document.getElementById("labOpenLink").href = site.url;
  document.getElementById("labTitle").textContent = `${site.name} — ${site.subtitle}`;
  document.getElementById("labDesc").textContent = site.desc;
  document.getElementById("labTags").innerHTML = site.tags.map((t) => `<span>${t}</span>`).join("");
  iframeLoader.classList.remove("hidden");
  labIframe.title = `${site.name} live preview`;
  labIframe.src = site.url;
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

document.querySelectorAll(".vp-btn[data-vp]").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".vp-btn[data-vp]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const vp = btn.dataset.vp;
    if (vp === "desktop") {
      browserStage.classList.remove("framed");
      iframeWrap.style.width = "100%";
    } else if (vp === "tablet") {
      browserStage.classList.add("framed");
      iframeWrap.style.width = "min(768px, 100%)";
    } else {
      browserStage.classList.add("framed");
      iframeWrap.style.width = "min(390px, 100%)";
    }
  })
);
document.getElementById("labReload").addEventListener("click", () => {
  iframeLoader.classList.remove("hidden");
  labIframe.src = currentSite.url;
});
selectSite(LIVE_SITES[0]);

// 3D BIM Gallery & Lightbox
const bimGrid = document.getElementById("bimGrid");
let bimExpanded = false;
bimGrid.innerHTML = BIM_IMAGES.map(
  (url, i) => `
    <button type="button" class="bim-tile reveal ${i >= 8 ? "hidden-extra" : ""}" data-idx="${i}" aria-label="Open render ${i + 1} of ${BIM_IMAGES.length}">
      <img src="${url}" alt="Architectural BIM visualization render ${i + 1}" loading="lazy" />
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
  lbIdx = (i + BIM_IMAGES.length) % BIM_IMAGES.length;
  lbImg.src = BIM_IMAGES[lbIdx];
  lbCounter.textContent = `${String(lbIdx + 1).padStart(2, "0")} / ${BIM_IMAGES.length}`;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}
bimGrid.querySelectorAll(".bim-tile").forEach((btn) =>
  btn.addEventListener("click", () => showLightbox(Number(btn.dataset.idx)))
);
document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", () => showLightbox(lbIdx - 1));
document.getElementById("lbNext").addEventListener("click", () => showLightbox(lbIdx + 1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showLightbox(lbIdx - 1);
  if (e.key === "ArrowRight") showLightbox(lbIdx + 1);
});

// Spotify Embeds
document.getElementById("spotifyGrid").innerHTML = SPOTIFY_TRACKS.map(
  (id, i) => `
    <iframe
      src="https://open.spotify.com/embed/track/${id}?utm_source=generator&theme=0"
      title="Spotify track ${i + 1} by prodbyeviloid"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"></iframe>`
).join("");

// Skills bars
function renderSkills(id, items) {
  document.getElementById(id).innerHTML = items
    .map(
      ([name, pct]) => `
      <div class="sb-row">
        <div class="sb-top"><span>${name}</span><span>${pct}%</span></div>
        <div class="sb-track"><div class="sb-fill" style="width:${pct}%"></div></div>
      </div>`
    )
    .join("");
}
renderSkills("skillsCode", SKILLS_CODE);
renderSkills("skillsMedia", SKILLS_MEDIA);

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
  const subject = encodeURIComponent(`Project Inquiry: ${selectedScope}`);
  const body = encodeURIComponent(text);
  window.location.href = `mailto:vannyapeehu@gmail.com?subject=${subject}&body=${body}`;
  bfStatus.style.color = "#3fb984";
  bfStatus.textContent = "Opening your mail client with the formatted project brief!";
});
