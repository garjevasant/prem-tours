/* ============ CONFIG ============
   Launch se pehle apna real number daalo (country code ke saath, sirf digits).
*/
const BUSINESS_WHATSAPP = "919850101772";
const BUSINESS_PHONE = "+919850101772";
const BUSINESS_SECONDARY_PHONE = "+919665775421";

/* ============ HELPERS ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const img = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const waUrl = (msg) => `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(msg)}`;
const canHover = matchMedia("(hover:hover)").matches;
const reduceMotion = matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ============ ICONS ============ */
const ICONS = {
  arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
  up: '<path d="m18 15-6-6-6 6M12 9v12"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11"/><path d="m9 12 2 2 4-4"/>',
  sparkles: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3ZM19 14l1.2 2.8L23 18l-2.8 1.1L19 22l-1.1-2.9L15 18l2.9-1.2L19 14Z"/>',
  car: '<path d="m5 11 1.5-5h11L19 11M3 11h18v7H3zM6 18v2m12-2v2M6 14h.01M18 14h.01M5 11l-2 2v3m16-5 2 2v3"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  wind: '<path d="M3 8h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h6a3 3 0 1 1-3 3"/>',
  fuel: '<path d="M3 22h12M5 22V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v17M5 7h8M15 10h2l3 3v6a2 2 0 0 1-4 0v-4h-1"/>',
  bag: '<rect x="4" y="7" width="16" height="14" rx="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2M8 11v6M16 11v6"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  plane: '<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',
  mountain: '<path d="m8 3 4 8 2-3 7 12H3L8 3Z"/><path d="m3 20 6-8 3 4 2-3"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.1 10.3a16 16 0 0 0 6 6l1.9-1.9a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z"/>',
  msg: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  x: '<path d="m18 6-12 12M6 6l12 12"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h2a4 4 0 0 0 4-4V9a4 4 0 0 1 4-4h1"/><path d="m17 2 3 3-3 3"/>'
};
const icon = (n) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;
const paintIcons = (root = document) => $$("[data-i]", root).forEach((el) => (el.innerHTML = icon(el.dataset.i)));

/* ============ DATA (yahan edit karo) ============ */
const CARS = [
  { name: "Maruti Swift", type: "Hatchback", cat: "sedan", sub: "Hatchback", price: 12, photo: "images/swift.png", alt: "Red Maruti Swift hatchback", seats: "5 seats", fuel: "Petrol", transmission: "Manual" },
  { name: "Maruti WagonR", type: "Hatchback", cat: "sedan", sub: "Hatchback", price: 11, photo: "images/wagonr.png", alt: "Silver Maruti WagonR hatchback", seats: "5 seats", fuel: "CNG / Petrol", transmission: "Manual" },
  { name: "Maruti Dzire", type: "Sedan", cat: "sedan", sub: "Sedan", price: 12, photo: "images/dzire.png", alt: "Blue Maruti Dzire sedan", seats: "5 seats", fuel: "CNG / Petrol", transmission: "Manual" },
  { name: "Hyundai Aura", type: "Sedan", cat: "sedan", sub: "Sedan", price: 12, photo: "images/hyundai-aura.png", alt: "White Hyundai Aura sedan", seats: "5 seats", fuel: "CNG / Petrol", transmission: "Manual" },
  { name: "Toyota Etios", type: "Sedan", cat: "sedan", sub: "Sedan", price: 13, photo: "images/etios.png", alt: "White Toyota Etios sedan", seats: "5 seats", fuel: "Diesel / Petrol", transmission: "Manual" },
  { name: "Honda City", type: "Sedan", cat: "sedan", sub: "Sedan", price: 15, photo: "images/honda-city.png", alt: "Silver Honda City sedan", seats: "5 seats", fuel: "Petrol", transmission: "Auto / Manual" },
  { name: "Maruti Ertiga", type: "MPV", cat: "muv", sub: "MPV", price: 15, photo: "images/ertiga.png", alt: "White Maruti Ertiga MPV", seats: "7 seats", fuel: "Petrol / CNG", transmission: "Manual" },
  { name: "Kia Carens", type: "MPV", cat: "muv", sub: "MPV", price: 16, photo: "images/kia-carens.png", alt: "Blue Kia Carens MPV", seats: "7 seats", fuel: "Diesel / Petrol", transmission: "Manual" },
  { name: "Toyota Innova Crysta", type: "SUV / MPV", cat: "muv", sub: "SUV / MPV", price: 19, photo: "images/innova-crysta.png", alt: "Toyota Innova Crysta for family travel", seats: "7 seats", fuel: "Diesel", transmission: "Manual" },
  { name: "Toyota Innova Hycross", type: "MPV", cat: "muv", sub: "MPV", price: 22, photo: "images/innova-hycross.png", alt: "Grey Toyota Innova Hycross MPV", seats: "7 seats", fuel: "Hybrid", transmission: "Auto" },
  { name: "Mahindra Scorpio-N", type: "SUV", cat: "suv", sub: "SUV", price: 18, photo: "images/scorpio.png", alt: "Black Mahindra Scorpio-N SUV", seats: "7 seats", fuel: "Diesel", transmission: "Manual" },
  { name: "Mahindra XUV700", type: "SUV", cat: "suv", sub: "SUV", price: 20, photo: "images/xuv700.png", alt: "Black Mahindra XUV700 SUV", seats: "7 seats", fuel: "Diesel", transmission: "Auto" },
  { name: "Toyota Fortuner", type: "SUV", cat: "suv", sub: "SUV", price: null, photo: "images/fortuner.png", alt: "Green Toyota Fortuner SUV", seats: "7 seats", fuel: "Diesel", transmission: "Auto" },
  { name: "Mahindra Thar", type: "SUV", cat: "suv", sub: "SUV", price: null, photo: "images/thar.png", alt: "Red Mahindra Thar SUV", seats: "4 seats", fuel: "Diesel", transmission: "Manual" },
  { name: "Ford Transit 17-Seater", type: "Group Van", cat: "group", sub: "17-Seater Van", price: null, photo: "images/ford-transit-17-seater.png", alt: "White Ford Transit 17-seater passenger van", seats: "17 seats", fuel: "Diesel", transmission: "Manual" },
  { name: "Force Tempo Traveller", type: "Group Van", cat: "group", sub: "Tempo Traveller", price: null, photo: "images/tempo-traveller.png", alt: "White Force Tempo Traveller 13-seater", seats: "13 seats", fuel: "Diesel", transmission: "Manual" },
  { name: "Mercedes E-Class", type: "Luxury", cat: "group", sub: "Luxury", price: null, photo: "images/mercedes-e-class.png", alt: "Mercedes E-Class luxury sedan", seats: "4 seats", fuel: "Petrol", transmission: "Auto" }
];
const SERVICES = [
  ["plane", "Airport pickup & drop", "Reliable transfers to Pune and Mumbai airports, planned around your flight."],
  ["route", "Outstation journeys", "One-way and round-trip cabs for easy travel across Maharashtra and beyond."],
  ["pin", "Local & hourly rentals", "Explore Pune at your pace with local rides and flexible hourly bookings."],
  ["building", "Corporate travel", "Dependable employee transport and tailored monthly fleet arrangements."],
  ["sparkles", "Weddings & events", "Comfortable guest transfers and special-occasion vehicle arrangements."],
  ["mountain", "Tours & pilgrimages", "Scenic hill-station breaks, temple visits and custom group itineraries."]
];
const PACKAGES = [
  ["Airport transfer", "Pune ↔ Mumbai Airport", "Pune to Mumbai Airport", "photo-1570710891163-6d3b5c47248b", "Mumbai city skyline at dusk"],
  ["Temple trail", "Pune ↔ Shirdi & Shani Shingnapur", "Pune to Shirdi and Shani Shingnapur", "photo-1548013146-72479768bada", "Indian temple architecture for a pilgrimage journey"],
  ["Hill-station escape", "Mahabaleshwar & Panchgani", "Pune to Mahabaleshwar and Panchgani", "photo-1470770841072-f978cf4d019e", "Green mountain landscape around Mahabaleshwar"],
  ["Quick weekend break", "Lonavala & Khandala", "Pune to Lonavala and Khandala", "photo-1500530855697-b586d89ba3ee", "Scenic mountain escape near Lonavala"]
];
const ROUTES = ["Pune to Mumbai Airport", "Shirdi Darshan", "Mahabaleshwar Tours", "Ashtavinayak Yatra", "Corporate Cabs", "Wedding Rentals", "24x7 Support"];

/* ============ RENDER ============ */
const spec = (i, t) => `<span class="spec"><i class="spec-icon" data-i="${i}"></i>${t}</span>`;
$("#fleetGrid").innerHTML = CARS.map((c) => `
  <article class="car-card spot" data-category="${c.cat}">
    <div class="car-image"><img src="${c.photo}" alt="${c.alt}" loading="lazy"></div>
    <div class="car-body">
      <div class="car-title-row"><div><span class="car-category">${c.sub}</span><h3>${c.name}</h3></div></div>
      <div class="spec-grid"><span class="spec">${c.seats}</span><span class="spec">${c.fuel}</span><span class="spec">${c.transmission}</span><span class="spec">AC</span></div>
      <div class="car-actions">
        <div class="price">${c.price ? `₹${c.price}<small>/ km · indicative</small>` : "Enquire<small>for your itinerary</small>"}</div>
        <a class="btn btn-primary btn-small" href="#" data-whatsapp="Hello, I would like to book a ${c.name}. Please share availability and fare.">Book now</a>
      </div>
    </div>
  </article>`).join("");

$("#servicesGrid").innerHTML = SERVICES.map(([i, t, d]) =>
  `<article class="service-card spot"><span class="service-icon" data-i="${i}"></span><h3>${t.replace("&", "&amp;")}</h3><p>${d}</p></article>`).join("");

$("#packagesGrid").innerHTML = PACKAGES.map(([tag, title, route, photo, alt]) => `
  <article class="package-card"><img src="${img(photo)}" alt="${alt}" loading="lazy">
    <div class="package-content"><span>${tag}</span><h3>${title.replace("&", "&amp;")}</h3>
      <a class="btn btn-outline" href="#" data-whatsapp="Hello, I would like to enquire about a ${route} trip. Please share options and fare.">Ask about this route <i data-i="arrow"></i></a></div>
  </article>`).join("");

const marqueeGroup = (hidden) => `<div class="marquee-group"${hidden ? ' aria-hidden="true"' : ""}>${ROUTES.map((r) => `<span class="marquee-item">${r}</span>`).join("")}</div>`;
$("#marquee").innerHTML = marqueeGroup(false) + marqueeGroup(true);

$("#carType").innerHTML = '<option value="">Select a vehicle</option>' + CARS.map((c) => `<option value="${c.name}">${c.name} — ${c.type}</option>`).join("");

paintIcons();

/* ============ LINKS ============ */
$$("[data-whatsapp]").forEach((a) => { a.href = waUrl(a.dataset.whatsapp); a.target = "_blank"; a.rel = "noopener noreferrer"; });
$$("[data-call]").forEach((a) => (a.href = `tel:${BUSINESS_PHONE}`));
$$("[data-secondary-call]").forEach((a) => (a.href = `tel:${BUSINESS_SECONDARY_PHONE}`));
$$("[data-phone-display]").forEach((n) => (n.textContent = BUSINESS_PHONE.replace(/^(\+\d{2})(\d{5})(\d{5})$/, "$1 $2 $3")));

/* ============ TOAST ============ */
let toastTimer;
function toast(msg, error = false) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.toggle("error", error);
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}

/* ============ FARE ESTIMATOR ============ */
const fareEl = $("#fareVal"), kmEl = $("#km");
let shownFare = 0, fareRaf;
function tween(to) {
  cancelAnimationFrame(fareRaf);
  const from = shownFare, t0 = performance.now(), dur = reduceMotion ? 1 : 500;
  const step = (now) => {
    const p = Math.min((now - t0) / dur, 1);
    shownFare = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
    fareEl.textContent = "≈ ₹" + shownFare.toLocaleString("en-IN");
    if (p < 1) fareRaf = requestAnimationFrame(step);
  };
  fareRaf = requestAnimationFrame(step);
}
function currentFare() {
  const car = CARS.find((c) => c.name === $("#carType").value);
  if (!car) return null;
  if (!car.price) return 0;
  return car.price * Number(kmEl.value) * ($("#tripType").value === "Round trip" ? 2 : 1);
}
function updateFare() {
  $("#kmOut").textContent = kmEl.value;
  const f = currentFare();
  if (f === null) { fareEl.textContent = "Select a vehicle"; shownFare = 0; }
  else if (f === 0) { fareEl.textContent = "On enquiry"; shownFare = 0; }
  else tween(f);
  const pct = ((kmEl.value - kmEl.min) / (kmEl.max - kmEl.min)) * 100;
  kmEl.style.background = `linear-gradient(90deg,var(--g) ${pct}%,rgba(148,163,184,.2) ${pct}%)`;
}
["carType", "tripType", "km"].forEach((id) => $("#" + id).addEventListener("input", updateFare));
updateFare();

/* ============ FORMS ============ */
function validate(form) {
  let first = null;
  $$("input[required],select[required]", form).forEach((el) => {
    const bad = !el.checkValidity() || !el.value.trim();
    el.closest(".field").classList.toggle("invalid", bad);
    if (bad && !first) first = el;
  });
  if (first) { first.focus(); toast("Please fill the highlighted fields", true); return false; }
  return true;
}
$$("form").forEach((f) => f.addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("invalid")));

$("#booking").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate(e.target)) return;
  const v = new FormData(e.target), fare = currentFare();
  const msg = ["Hello Prem Tours and Travels, I'd like a trip quote.", `Vehicle: ${v.get("car")}`, `Pickup: ${v.get("pickup")}`, `Date: ${v.get("date")}`, `Trip type: ${v.get("trip")}`, `Approx. distance: ${v.get("km")} km`, fare ? `Indicative fare: ₹${fare.toLocaleString("en-IN")}` : ""].filter(Boolean).join("\n");
  window.open(waUrl(msg), "_blank", "noopener,noreferrer");
  toast("Opening WhatsApp with your trip details ✓");
});
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate(e.target)) return;
  const v = new FormData(e.target);
  const msg = ["Hello Prem Tours and Travels, I'd like to enquire about a trip.", `Name: ${v.get("name")}`, `Phone: ${v.get("phone")}`, `Pickup / destination: ${v.get("pickup")}`, `Trip details: ${v.get("message") || "Not specified"}`].join("\n");
  window.open(waUrl(msg), "_blank", "noopener,noreferrer");
  e.target.reset();
  toast("Thanks! Opening WhatsApp ✓");
});

/* ============ FLEET FILTER ============ */
const cards = $$(".car-card");
$$(".filter-btn").forEach((btn) => btn.addEventListener("click", () => {
  $$(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
  const f = btn.dataset.filter;
  let n = 0;
  cards.forEach((c) => {
    const show = f === "all" || c.dataset.category === f;
    c.hidden = !show;
    c.classList.remove("pop");
    if (show) { void c.offsetWidth; c.style.setProperty("--d", n++ * 0.07 + "s"); c.classList.add("pop"); }
  });
}));

/* ============ MOBILE MENU ============ */
const menuToggle = $("#menuToggle"), navLinks = $("#navLinks");
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuToggle.innerHTML = icon(open ? "x" : "menu");
}
menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
$$("a", navLinks).forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

/* ============ SCROLL REVEAL (with stagger) ============ */
$$("[data-stagger]").forEach((p) => [...p.children].forEach((c, i) => (c.dataset.d = i)));
cards.forEach((c, i) => (c.dataset.d = i % 3));
const revealIO = new IntersectionObserver((entries, o) => entries.forEach((en) => {
  if (!en.isIntersecting) return;
  const el = en.target;
  setTimeout(() => el.classList.add("in"), (el.dataset.d || 0) * 90);
  o.unobserve(el);
}), { threshold: 0.12 });
$$("[data-reveal],.service-card,.package-card,.stat-card,.contact-card,.car-card").forEach((el) => revealIO.observe(el));

/* ============ COUNTERS ============ */
const countIO = new IntersectionObserver((entries, o) => entries.forEach((en) => {
  if (!en.isIntersecting) return;
  const n = en.target, end = +n.dataset.count, suf = n.dataset.suffix || "", t0 = performance.now();
  const step = (now) => {
    const p = Math.min((now - t0) / 1600, 1);
    n.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))) + suf;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  o.unobserve(n);
}), { threshold: 0.6 });
$$("[data-count]").forEach((n) => countIO.observe(n));

/* ============ SCROLLSPY ============ */
const spyIO = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (!en.isIntersecting) return;
  $$("a", navLinks).forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach((s) => spyIO.observe(s));

/* ============ SCROLL EFFECTS ============ */
const bar = $("#scrollBar"), nav = $("#navbar"), topBtn = $("#toTop"), ring = $(".progress"), heroBg = $("#heroBg");
let lastY = 0, ticking = false;
function onScroll() {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? y / max : 0;
  bar.style.transform = `scaleX(${p})`;
  ring.style.strokeDashoffset = 113 - p * 113;
  topBtn.classList.toggle("visible", y > 420);
  nav.classList.toggle("scrolled", y > 30);
  if (!reduceMotion && y < 1000) heroBg.style.setProperty("--py", y * 0.25 + "px");
  lastY = y; ticking = false;
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();
topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

/* ============ POINTER EFFECTS ============ */
document.addEventListener("pointermove", (e) => {
  const s = e.target.closest?.(".spot");
  if (s) { const r = s.getBoundingClientRect(); s.style.setProperty("--mx", e.clientX - r.left + "px"); s.style.setProperty("--my", e.clientY - r.top + "px"); }
});
if (canHover && !reduceMotion) {
  cards.forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--ry", (x - 0.5) * 9 + "deg");
      c.style.setProperty("--rx", (0.5 - y) * 9 + "deg");
    });
    c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
  });
  $$(".magnetic").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener("pointerleave", () => (b.style.transform = ""));
  });
}
document.addEventListener("click", (e) => {
  const b = e.target.closest(".btn");
  if (!b) return;
  const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), s = document.createElement("span");
  s.className = "ripple";
  s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  b.appendChild(s);
  setTimeout(() => s.remove(), 650);
});

/* ============ INIT ============ */
$("#year").textContent = new Date().getFullYear();
const now = new Date();
$("#tripDate").min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const hideLoader = () => $("#loader").classList.add("done");
addEventListener("load", () => setTimeout(hideLoader, 600));
setTimeout(hideLoader, 3000);
