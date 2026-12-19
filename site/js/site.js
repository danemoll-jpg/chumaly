/* =========================================================
   Chumaly — shared header, photo menu, footer, lightbox,
   swipe carousels and contact-form helpers.

   To add/rename a page in the menu, edit MENU below.
   To change the phone/email everywhere, edit CONTACT.
   ========================================================= */

const CONTACT = {
  phone: "770-926-5340",
  phoneLink: "+17709265340",
  email: "chumaly@gmail.com",
  location: "Anniston, Alabama",
  facebook: "https://www.facebook.com/Lydiachumachenkomoll",
  googleReviews: "https://share.google/ojZAVdN8wM13rMJ8e",
};

// Each menu item shows a photo tile. img paths are relative to the site root.
const MENU = [
  { group: "Maltese", items: [
    { href: "maltese-puppies.html", label: "Maltese Puppies", img: "thumbs/editor/photoroom-20260722-202757.jpg" },
    { href: "our-breeders.html",    label: "Maltese Adults",  img: "thumbs/73e39e27-f662-4e5d-9cff-03e3d9e9cc9b.jpg" },
  ]},
  { group: "Yorkies", items: [
    { href: "yorkie-puppies.html",  label: "Yorkie Puppies",  img: "thumbs/50571611-10218230301730675-4624571581740351488-n.jpg" },
    { href: "our-breeders1.html",   label: "Yorkie Adults",   img: "thumbs/capri-1.jpg" },
  ]},
  { group: "Photos & More", items: [
    { href: "index.html",            label: "Home",             img: "thumbs/jiin-baby-boy-tes-yea-081419.jpg" },
    { href: "gallery.html",          label: "Gallery",          img: "thumbs/468079965-10235139345326197-7368899303602741092-n.jpg" },
    { href: "pups-sold.html",        label: "Pups Sold",        img: "thumbs/557479128-10239213524898140-36556539784583854-n.jpg" },
    { href: "about-us.html",         label: "About Us",         img: "thumbs/published/e2652b9c-e072-481e-a5b4-54cd329f9aba.jpg" },
    { href: "health-guarantee.html", label: "Health Guarantee", img: "thumbs/barbie.jpg" },
    { href: "testimonial.html",      label: "Reviews",          img: "thumbs/monet-031822.jpg" },
    { href: "contact-form.html",     label: "Contact Us",       img: "thumbs/download.jpg" },
  ]},
];

// Links shown across the top of the header on computers (phones use the photo menu).
const TOP_LINKS = [
  ["maltese-puppies.html", "Maltese Puppies"],
  ["our-breeders.html", "Maltese Adults"],
  ["yorkie-puppies.html", "Yorkie Puppies"],
  ["our-breeders1.html", "Yorkie Adults"],
  ["gallery.html", "Gallery"],
  ["about-us.html", "About Us"],
  ["contact-form.html", "Contact Form"],
];

const currentPage = (location.pathname.split("/").pop() || "index.html").toLowerCase();

/* ---------- Header + photo menu ---------- */
function buildHeader() {
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <a class="logo" href="index.html" aria-label="Chumaly home">
      <span class="logo-name">Chumaly</span>
      <span class="logo-tag">Maltese &amp; Yorkies</span>
    </a>
    <nav class="top-links" aria-label="Main pages">
      ${TOP_LINKS.map(([href, label]) => `<a href="${href}"${href === currentPage ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
    </nav>
    <button class="menu-btn" type="button" aria-label="Open menu" aria-controls="site-menu" aria-expanded="false"><span></span></button>`;

  const groups = MENU.map(g => `
    <h2>${g.group}</h2>
    <ul class="tiles">
      ${g.items.map(i => `
        <li class="tile"><a href="${i.href}"${i.href === currentPage ? ' aria-current="page"' : ""}>
          <img src="${i.img}" alt="" loading="lazy" width="300" height="300"><span>${i.label}</span>
        </a></li>`).join("")}
    </ul>`).join("");

  const menu = document.createElement("nav");
  menu.className = "menu";
  menu.id = "site-menu";
  menu.setAttribute("aria-label", "Site menu");
  menu.innerHTML = `
    <div class="menu-top">
      <a class="logo" href="index.html"><span class="logo-name">Chumaly</span></a>
      <button class="menu-close" type="button" aria-label="Close menu">&times;</button>
    </div>
    ${groups}
    <div class="menu-contact btn-row">
      <a class="btn" href="sms:${CONTACT.phoneLink}">Text Us</a>
      <a class="btn btn-soft" href="tel:${CONTACT.phoneLink}">Call</a>
      <a class="btn btn-soft" href="mailto:${CONTACT.email}">Email</a>
    </div>`;

  document.body.prepend(header, menu);
  const skip = document.createElement("a");
  skip.className = "skip-link"; skip.href = "#main"; skip.textContent = "Skip to content";
  document.body.prepend(skip);

  const openBtn = header.querySelector(".menu-btn");
  const closeBtn = menu.querySelector(".menu-close");
  const setOpen = open => {
    menu.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    openBtn.setAttribute("aria-expanded", String(open));
    if (open) closeBtn.focus(); else openBtn.focus();
  };
  openBtn.addEventListener("click", () => setOpen(true));
  closeBtn.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("open")) setOpen(false);
  });
}

/* ---------- Footer + sticky phone action bar ---------- */
function buildFooter() {
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <img class="divider" src="design/published/f995273f026e454365101e25b327d744.gif" alt="" width="255" height="76" loading="lazy">
    <div class="footer-title">We would love to have you visit soon!</div>
    <div><a href="tel:${CONTACT.phoneLink}">${CONTACT.phone}</a> &middot; <a href="mailto:${CONTACT.email}">${CONTACT.email}</a></div>
    <div>${CONTACT.location}</div>
    <div class="social">
      <a href="${CONTACT.facebook}" target="_blank" rel="noopener">Facebook</a>
      <a href="${CONTACT.googleReviews}" target="_blank" rel="noopener">Google Reviews</a>
    </div>
    <div>&copy; ${new Date().getFullYear()} Chumaly Maltese &amp; Yorkies</div>`;
  document.body.append(footer);

  const bar = document.createElement("nav");
  bar.className = "action-bar";
  bar.setAttribute("aria-label", "Quick contact");
  bar.innerHTML = `
    <a href="sms:${CONTACT.phoneLink}"><span aria-hidden="true">💬</span>Text</a>
    <a href="tel:${CONTACT.phoneLink}"><span aria-hidden="true">📞</span>Call</a>
    <a href="contact-form.html"><span aria-hidden="true">🐾</span>Inquire</a>`;
  document.body.append(bar);
}

/* ---------- Swipe carousels on dog cards ---------- */
function initCarousels() {
  document.querySelectorAll(".slides").forEach(track => {
    const slides = track.children;
    if (slides.length < 2) return;
    const dots = document.createElement("div");
    dots.className = "dots";
    [...slides].forEach((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `Photo ${i + 1} of ${slides.length}`);
      b.addEventListener("click", () => track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" }));
      dots.append(b);
    });
    track.after(dots);
    const update = () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      [...dots.children].forEach((d, j) => d.setAttribute("aria-current", String(i === j)));
    };
    track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    update();
  });
}

/* ---------- Lightbox: tap any photo link to view full size, swipe between ---------- */
function initLightbox() {
  const links = [...document.querySelectorAll("a[data-lightbox]")];
  if (!links.length) return;

  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Photo viewer");
  box.innerHTML = `
    <img alt="">
    <div class="lb-caption"></div>
    <button class="lb-close" type="button" aria-label="Close">&times;</button>
    <button class="lb-prev" type="button" aria-label="Previous photo">&#8249;</button>
    <button class="lb-next" type="button" aria-label="Next photo">&#8250;</button>
    <div class="lb-count"></div>`;
  document.body.append(box);

  const img = box.querySelector("img");
  const caption = box.querySelector(".lb-caption");
  const count = box.querySelector(".lb-count");
  let group = [], index = 0, lastFocus = null;

  const show = i => {
    index = (i + group.length) % group.length;
    const a = group[index];
    img.src = a.href;
    img.alt = a.querySelector("img")?.alt || "";
    caption.textContent = a.dataset.caption || "";
    count.textContent = group.length > 1 ? `${index + 1} / ${group.length}` : "";
    box.querySelector(".lb-prev").hidden = box.querySelector(".lb-next").hidden = group.length < 2;
  };
  const open = a => {
    group = links.filter(l => l.dataset.lightbox === a.dataset.lightbox);
    lastFocus = a;
    box.classList.add("open");
    document.body.classList.add("menu-open");
    show(group.indexOf(a));
    box.querySelector(".lb-close").focus();
  };
  const close = () => {
    box.classList.remove("open");
    document.body.classList.remove("menu-open");
    img.removeAttribute("src");
    lastFocus?.focus();
  };

  links.forEach(a => a.addEventListener("click", e => { e.preventDefault(); open(a); }));
  box.querySelector(".lb-close").addEventListener("click", close);
  box.querySelector(".lb-prev").addEventListener("click", () => show(index - 1));
  box.querySelector(".lb-next").addEventListener("click", () => show(index + 1));
  box.addEventListener("click", e => { if (e.target === box) close(); });
  document.addEventListener("keydown", e => {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });

  // Swipe left/right on phones
  let startX = null;
  box.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });
}

/* ---------- Contact form: prefill "puppy of interest" from ?puppy=Name ---------- */
function initForms() {
  const params = new URLSearchParams(location.search);
  const puppy = params.get("puppy");
  const field = document.querySelector("#puppy-interest");
  if (puppy && field) field.value = puppy;
  const breed = params.get("breed");
  const breedField = document.querySelector("#breed");
  if (breed && breedField) breedField.value = breed;

  // Health guarantee: fill today's date
  document.querySelectorAll("input[type=date][data-today]").forEach(i => {
    if (!i.value) i.value = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD in local time
  });
}

/* ---------- Editable content (photos, puppies, reviews) ----------
   The lists live in the data/ folder and are edited through Pages CMS
   (see ADMIN-GUIDE.md). This turns them into the page. */
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Small thumbnail if one exists, else a resized copy from Netlify, else the original photo.
function photoImg(path, alt, w, h) {
  const file = path.replace(/^\/?images\//, "");
  const tries = [`thumbs/${file}`, `/.netlify/images?url=/${path}&w=800`, path];
  return `<img src="${esc(tries[0])}" data-tries="${esc(JSON.stringify(tries.slice(1)))}" alt="${esc(alt)}" loading="lazy" width="${w}" height="${h}" onerror="const t=JSON.parse(this.dataset.tries||'[]');if(t.length){this.src=t.shift();this.dataset.tries=JSON.stringify(t)}">`;
}

// A photo is either a plain path or { photo, caption }.
function photoGrid(d, group, fallbackAlt) {
  return (d.photos || d.items || []).map(item => {
    const p = typeof item === "string" ? { photo: item } : item;
    if (!p.photo) return "";
    const cap = (p.caption || "").trim();
    return `<li><figure style="margin:0"><a href="${esc(p.photo)}" data-lightbox="${group}" data-caption="${esc(cap)}">${photoImg(p.photo, cap || fallbackAlt, 400, 400)}</a>${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}</figure></li>`;
  }).join("");
}

// Mom can type a Position number on a dog: 1 = first on the page, 3 = third, a number
// past the end = last. Dogs left blank keep their editor order and fill the other spots.
function byPosition(items) {
  const slots = new Array(items.length).fill(null);
  const numbered = items
    .map((item, i) => ({ item, i, pos: Math.round(Number(item?.position)) }))
    .filter(x => x.pos >= 1)
    .sort((a, b) => a.pos - b.pos || a.i - b.i);
  for (const { item, pos } of numbered) {
    let at = Math.min(pos, slots.length) - 1;
    while (at < slots.length && slots[at]) at++;          // taken: next spot down
    if (at === slots.length) at = slots.lastIndexOf(null); // none below: last free spot
    slots[at] = item;
  }
  const rest = items.filter(item => !numbered.some(x => x.item === item));
  return slots.map(s => s ?? rest.shift());
}

const RENDERERS = {
  gallery: (d, el) => photoGrid(d, el.dataset.group || "gallery", el.dataset.alt || "Chumaly puppy"),
  sold: (d, el) => photoGrid(d, "sold", "Chumaly puppy with new owner"),
  // Puppy cards and adult-dog cards look the same. Puppies can also show Mom and Dad.
  // Breeder cards (data-ask="no") have no "Ask about" button and may have no name.
  puppies: (d, el) => byPosition(d.puppies || d.dogs || d.items || []).map((p, n) => {
    const id = String(p.name || `${el.dataset.key || "dog"}-${n + 1}`).toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const name = (p.name || "").trim();
    const ask = el.dataset.ask !== "no" && name;
    const paras = String(p.description || "").split(/\n\s*\n/).map(t => t.trim()).filter(Boolean);
    const parent = (role, name, photo) => {
      name = (name || "").trim();
      if (!name && !photo) return "";
      const label = `${role}${name ? `: ${esc(name)}` : ""}`;
      const pic = photo ? `<a href="${esc(photo)}" data-lightbox="${esc(id)}-parents" data-caption="${esc(role)}${name ? `: ${esc(name)}` : ""}">${photoImg(photo, `${role}${name ? ", " + name : ""}`, 300, 300)}</a>` : `<span class="no-photo" aria-hidden="true">🐾</span>`;
      return `<figure>${pic}<figcaption>${label}</figcaption></figure>`;
    };
    const parents = parent("Mom", p.mom_name, p.mom_photo) + parent("Dad", p.dad_name, p.dad_photo);
    const slides = (p.photos || []).map(src =>
      `<a href="${esc(src)}" data-lightbox="${esc(id)}" data-caption="${esc(name)}">${photoImg(src, name || "Chumaly dog", 600, 510)}</a>`).join("");
    const q = `contact-form.html?puppy=${encodeURIComponent(name)}&amp;breed=${el.dataset.breed || ""}`;
    return `<article class="card" id="${esc(id)}">
  ${slides ? `<div class="slides">${slides}</div>` : ""}
  <div class="card-body">
    ${name ? `<h3>${esc(name)}</h3>` : ""}
    ${p.badge ? `<div class="badge-wrap"><span class="badge">${esc(p.badge)}</span></div>` : ""}
    ${paras.map(t => `<p>${esc(t)}</p>`).join("")}
    ${parents ? `<div class="parents"><h4>Meet the Parents</h4><div class="parents-row">${parents}</div></div>` : ""}
    ${ask ? `<div class="btn-row"><a class="btn" href="${q}">Ask about ${esc(name)}</a></div>` : ""}
  </div>
</article>`;
  }).join(""),
  // The big photo at the top of a puppies page. With no top_photo set, the page's own photo stays.
  hero: (d, el) => {
    const path = (d.top_photo || "").trim();
    if (!path) return el.innerHTML;
    const tries = [`/.netlify/images?url=/${path}&w=1200`, path];
    return `<a href="${esc(path)}" data-lightbox="hero"><img class="hero-img" src="${esc(tries[0])}" data-tries="${esc(JSON.stringify(tries.slice(1)))}" alt="${esc(el.dataset.alt || "")}" width="800" height="600" onerror="const t=JSON.parse(this.dataset.tries||'[]');if(t.length){this.src=t.shift();this.dataset.tries=JSON.stringify(t)}"></a>`;
  },
  reviews: (d, el) => (d.reviews || []).slice(0, Number(el.dataset.limit) || undefined).map(r =>
    `<blockquote class="review"><p>${esc(r.text)}</p><footer>&mdash; ${esc(r.name)}${r.date ? `, <span>${esc(new Date(r.date + "T12:00:00").toLocaleDateString("en-US", { month: "long", year: "numeric" }))}</span>` : ""}</footer></blockquote>`).join(""),
};

// data-key picks one list out of a file that holds several (e.g. a breeders file's "girls").
// A section marked data-show-when-filled stays hidden unless its list has something in it.
async function renderContent() {
  const files = {};
  const load = src => files[src] ??= fetch(`data/${src}.json`, { cache: "no-cache" })
    .then(res => { if (!res.ok) throw new Error(res.status); return res.json(); });
  const jobs = [...document.querySelectorAll("[data-content]")].map(async el => {
    const kind = el.dataset.content;
    const src = el.dataset.src || kind;
    try {
      const raw = await load(src);
      const data = el.dataset.key ? { items: raw[el.dataset.key] || [] } : raw;
      el.innerHTML = RENDERERS[kind](data, el);
      if (el.innerHTML.trim())
        for (let w = el.closest("[data-show-when-filled]"); w; w = w.parentElement.closest("[data-show-when-filled]")) w.hidden = false;
    } catch (e) {
      console.warn("Could not load", src, e);
    }
  });
  await Promise.all(jobs);
}

buildHeader();
buildFooter();
renderContent().then(() => {
  initCarousels();
  initLightbox();
});
initForms();
