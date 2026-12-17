(() => {
const root = document.documentElement;
const head = document.head;
if (head && !head.querySelector('link[href="assets/3d.css"]')) {
const styleLink = document.createElement("link");
styleLink.rel = "stylesheet";
styleLink.href = "assets/3d.css";
head.appendChild(styleLink);
}
const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const toggle = document.querySelector(".NavToggle");
const nav = document.getElementById("site-nav");
const inertTargets = [document.getElementById("main"), document.querySelector(".SiteFooter")].filter(Boolean);
if (toggle && nav) {
const setOpen = (open) => {
root.classList.toggle("is-menu-open", open);
toggle.setAttribute("aria-expanded", String(open));
toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
inertTargets.forEach((el) => el.toggleAttribute("inert", open));
if (open) {
const first = nav.querySelector("a");
if (first) first.focus();
}
};
toggle.addEventListener("click", () => setOpen(!root.classList.contains("is-menu-open")));
document.addEventListener("keydown", (event) => {
if (!root.classList.contains("is-menu-open")) return;
if (event.key === "Escape") {
setOpen(false);
toggle.focus();
} else if (event.key === "Tab") {
const links = Array.from(nav.querySelectorAll("a"));
const last = links[links.length - 1];
if (event.shiftKey && document.activeElement === links[0]) {
event.preventDefault();
toggle.focus();
} else if (!event.shiftKey && document.activeElement === last) {
event.preventDefault();
toggle.focus();
}
}
});
nav.addEventListener("click", (event) => {
if (event.target.closest("a") && root.classList.contains("is-menu-open")) setOpen(false);
});
}
const hours = { 0: [6, 18], 1: null, 2: [6, 18], 3: [6, 18], 4: [6, 18], 5: [6, 18], 6: [6, 18] };
const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const shortDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function nowInShop() {
try {
const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
const get = (type) => (parts.find((p) => p.type === type) || {}).value;
const dayIdx = shortDays.indexOf(get("weekday"));
const hour = Number(get("hour")) % 24;
const minute = Number(get("minute"));
if (dayIdx < 0 || Number.isNaN(hour) || Number.isNaN(minute)) return null;
return { dayIdx, minutes: hour * 60 + minute };
} catch (error) {
return null;
}
}
const fmtHour = (hour) => (hour % 12 === 0 ? 12 : hour % 12) + " " + (hour < 12 ? "AM" : "PM");
function statusText(now) {
const today = hours[now.dayIdx];
if (today && now.minutes >= today[0] * 60 && now.minutes < today[1] * 60) return "Open now, closes at " + fmtHour(today[1]);
for (let i = 0; i < 8; i++) {
const d = (now.dayIdx + i) % 7;
const span = hours[d];
if (!span) continue;
if (i === 0 && now.minutes >= span[0] * 60) continue;
const dayLabel = i === 0 ? "today" : i === 1 ? "tomorrow" : dayNames[d];
return "Closed now, opens " + dayLabel + " at " + fmtHour(span[0]);
}
return null;
}
const now = nowInShop();
if (now) {
const text = statusText(now);
if (text) document.querySelectorAll("[data-open-status]").forEach((node) => { node.textContent = text; });
document.querySelectorAll("[data-day]").forEach((row) => {
row.classList.toggle("is-today", Number(row.getAttribute("data-day")) === now.dayIdx);
});
}
const toolbar = document.querySelector("[data-menu-toolbar]");
if (toolbar) {
const chips = Array.from(toolbar.querySelectorAll("[data-filter]"));
const tiles = Array.from(document.querySelectorAll(".CatTile[data-filter]"));
const search = document.getElementById("menu-search");
const count = document.querySelector("[data-menu-count]");
const empty = document.querySelector("[data-menu-empty]");
const clearButtons = Array.from(document.querySelectorAll("[data-menu-clear]"));
const sections = Array.from(document.querySelectorAll("[data-section]"));
const items = Array.from(document.querySelectorAll("[data-menu-item]"));
const total = items.length;
const state = { cat: "all", q: "" };
const norm = (value) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
items.forEach((item) => { item.dataset.search = norm(item.textContent); });
function apply() {
let shown = 0;
sections.forEach((section) => {
const sectionCat = section.getAttribute("data-section");
const catMatch = state.cat === "all" || state.cat === sectionCat;
let visibleInSection = 0;
section.querySelectorAll("[data-menu-item]").forEach((item) => {
const textMatch = !state.q || item.dataset.search.includes(state.q);
const show = catMatch && textMatch;
item.hidden = !show;
if (show) visibleInSection += 1;
});
section.hidden = visibleInSection === 0;
shown += visibleInSection;
});
if (count) count.textContent = "Showing " + shown + " of " + total + " menu items";
if (empty) empty.hidden = shown !== 0;
chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.getAttribute("data-filter") === state.cat)));
tiles.forEach((tile) => tile.setAttribute("aria-current", String(tile.getAttribute("data-filter") === state.cat)));
}
function setCat(value) {
state.cat = value;
apply();
}
chips.forEach((chip) => chip.addEventListener("click", () => {
setCat(chip.getAttribute("data-filter"));
const list = document.getElementById("menu-list");
if (list) list.scrollIntoView({ block: "start" });
}));
tiles.forEach((tile) => tile.addEventListener("click", (event) => {
if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
const value = tile.getAttribute("data-filter");
if (value === state.cat && state.cat !== "all") {
setCat("all");
} else {
event.preventDefault();
const list = document.getElementById("menu-list");
const sectionHead = document.querySelector('[data-section="' + CSS.escape(value) + '"] .MenuHead');
const go = () => {
setCat(value);
if (list) list.scrollIntoView({ block: "start", behavior: "instant" });
};
if (document.startViewTransition && sectionHead && !reduceMotion()) {
tile.style.viewTransitionName = "cat-morph";
const vt = document.startViewTransition(() => {
tile.style.viewTransitionName = "";
sectionHead.style.viewTransitionName = "cat-morph";
go();
});
const done = () => { sectionHead.style.viewTransitionName = ""; tile.style.viewTransitionName = ""; };
vt.finished.then(done, done);
} else {
go();
}
}
}));
if (search) {
search.addEventListener("input", () => {
state.q = norm(search.value.trim());
apply();
});
}
clearButtons.forEach((button) => button.addEventListener("click", () => {
state.cat = "all";
state.q = "";
if (search) search.value = "";
apply();
if (search) search.focus();
}));
window.addEventListener("hashchange", () => {
const id = location.hash.slice(1);
if (!id) return;
const section = document.querySelector('[data-section="' + CSS.escape(id) + '"]');
if (section && state.cat !== "all" && state.cat !== id) setCat(id);
});
apply();
}

const donutLayers = "<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>";
const hero = document.querySelector(".Hero--home");
if (hero && !hero.querySelector(".HeroStage")) {
const stage = document.createElement("div");
stage.className = "HeroStage";
stage.setAttribute("aria-hidden", "true");
stage.innerHTML = '<span class="HeroStage__ring HeroStage__ring--a"><i></i></span><span class="HeroStage__ring HeroStage__ring--b"><i></i></span><span class="Donut3D">' + donutLayers + "</span>";
const heroInner = hero.querySelector(".Hero__inner");
if (heroInner) hero.insertBefore(stage, heroInner); else hero.appendChild(stage);
}
document.querySelectorAll(".Closing").forEach((closing) => {
if (closing.querySelector(".Orbit")) return;
const orbit = document.createElement("div");
orbit.className = "Orbit";
orbit.setAttribute("aria-hidden", "true");
orbit.innerHTML = '<span class="Orbit__ring Orbit__ring--a"><i></i></span><span class="Orbit__ring Orbit__ring--b"><i></i></span><span class="Orbit__ring Orbit__ring--c"><i></i></span><span class="Orbit__core"></span>';
closing.insertBefore(orbit, closing.firstChild);
});
document.querySelectorAll(".MenuHead").forEach((menuHead) => {
if (menuHead.querySelector(".MenuHead__donut")) return;
const holder = document.createElement("span");
holder.className = "MenuHead__donut";
holder.setAttribute("aria-hidden", "true");
holder.innerHTML = '<span class="DonutMini">' + donutLayers + "</span>";
menuHead.appendChild(holder);
});
const trustBar = document.querySelector(".TrustBar");
if (trustBar && !reduceMotion() && "IntersectionObserver" in window) {
const items = Array.from(trustBar.querySelectorAll(".TrustBar__item"));
const countUp = (el) => {
const match = el.textContent.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
if (!match) return;
const target = parseFloat(match[1]);
const decimals = (match[1].split(".")[1] || "").length;
const suffix = match[2];
const start = performance.now();
const tick = (now) => {
const p = Math.min(1, (now - start) / 1100);
const eased = 1 - Math.pow(1 - p, 3);
el.textContent = (target * eased).toFixed(decimals) + suffix;
if (p < 1) requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
};
trustBar.classList.add("is-ready");
const barObserver = new IntersectionObserver((entries) => {
entries.forEach((entry) => {
if (!entry.isIntersecting) return;
entry.target.classList.add("is-in");
const value = entry.target.querySelector(".TrustBar__value");
if (value) countUp(value);
barObserver.unobserve(entry.target);
});
}, { threshold: 0.35 });
items.forEach((item) => barObserver.observe(item));
}
if (!reduceMotion() && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
document.querySelectorAll(".CatTile").forEach((tile) => {
tile.addEventListener("pointermove", (event) => {
const rect = tile.getBoundingClientRect();
const x = (event.clientX - rect.left) / rect.width - 0.5;
const y = (event.clientY - rect.top) / rect.height - 0.5;
tile.style.setProperty("--ry", (x * 14).toFixed(2) + "deg");
tile.style.setProperty("--rx", (-y * 12).toFixed(2) + "deg");
});
tile.addEventListener("pointerleave", () => {
tile.style.removeProperty("--ry");
tile.style.removeProperty("--rx");
});
});
}
})();
