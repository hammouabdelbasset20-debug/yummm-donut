/* Yummm Donut: mobile menu and today's open status. No dependencies. */
(() => {
  const root = document.documentElement;

  /* ----- menu sheet (phones) ----- */
  const toggle = document.querySelector(".NavToggle");
  const nav = document.getElementById("site-nav");
  const main = document.getElementById("main");
  if (toggle && nav) {
    const setOpen = (open) => {
      root.classList.toggle("is-menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (main) main.toggleAttribute("inert", open);
    };
    toggle.addEventListener("click", () => setOpen(!root.classList.contains("is-menu-open")));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && root.classList.contains("is-menu-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });
  }

  /* ----- open now, in the shop's timezone (America/New_York) ----- */
  /* 0 Sunday ... 6 Saturday. [opens, closes] in 24h, null = closed. */
  const hours = {
    0: [6, 18],
    1: null,
    2: [6, 18],
    3: [6, 18],
    4: [6, 18],
    5: [6, 18],
    6: [6, 18]
  };
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const shortDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  function nowInShop() {
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      }).formatToParts(new Date());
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

  function fmtHour(hour) {
    const h = hour % 12 === 0 ? 12 : hour % 12;
    return h + " " + (hour < 12 ? "AM" : "PM");
  }

  function statusText(now) {
    const today = hours[now.dayIdx];
    if (today && now.minutes >= today[0] * 60 && now.minutes < today[1] * 60) {
      return "Open now, closes at " + fmtHour(today[1]);
    }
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
    if (text) {
      document.querySelectorAll("[data-open-status]").forEach((node) => {
        node.textContent = text;
      });
    }
    document.querySelectorAll("[data-day]").forEach((row) => {
      const day = Number(row.getAttribute("data-day"));
      row.classList.toggle("is-today", day === now.dayIdx);
    });
  }
})();

/* ----- Motion layer 2: reveal, count-up, pointer spotlight ----- */
(() => {
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Scroll reveal (React Bits BlurText / Split Text, Anime.js stagger, Motion in-view) */
  const reveals = Array.from(document.querySelectorAll(".Reveal"));
  reveals.forEach((el) => {
    let index = 0;
    let prev = el.previousElementSibling;
    while (prev) {
      if (prev.classList && prev.classList.contains("Reveal")) index += 1;
      prev = prev.previousElementSibling;
    }
    el.style.setProperty("--reveal-index", String(Math.min(index, 4)));
  });
  if (reveals.length) {
    if ("IntersectionObserver" in window && !reduced) {
      root.classList.add("has-reveal");
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* Count up numbers once in view (React Bits CountUp idea, vanilla rAF) */
  const counters = Array.from(document.querySelectorAll("[data-countup]"));
  counters.forEach((el) => {
    const end = Number(el.getAttribute("data-countup"));
    const decimals = Number(el.getAttribute("data-decimals") || 0);
    if (!Number.isFinite(end)) return;
    const run = () => {
      if (reduced) {
        el.textContent = end.toFixed(decimals);
        return;
      }
      const start = performance.now();
      const duration = 1200;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (end * eased).toFixed(decimals);
        if (t < 1) window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    };
    if ("IntersectionObserver" in window && !reduced) {
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            counterObserver.unobserve(entry.target);
            run();
          }
        });
      }, { threshold: 0.6 });
      counterObserver.observe(el);
    } else {
      run();
    }
  });

  /* Pointer spotlight and soft tilt (React Bits SpotlightCard, Kokonut UI Spotlight Cards) */
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (finePointer && !reduced) {
    const tiltTargets = document.querySelectorAll(".Card--spotlight, .Quote--spotlight, .ContactCard, .CatCard, .InfoTile");
    tiltTargets.forEach((el) => {
      el.addEventListener("pointermove", (event) => {
        const rect = el.getBoundingClientRect();
        const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
        el.style.setProperty("--spot-x", (x * 100).toFixed(1) + "%");
        el.style.setProperty("--spot-y", (y * 100).toFixed(1) + "%");
        el.style.setProperty("--tilt-y", ((x - 0.5) * 7).toFixed(2) + "deg");
        el.style.setProperty("--tilt-x", ((0.5 - y) * 5).toFixed(2) + "deg");
      });
      el.addEventListener("pointerleave", () => {
        el.style.removeProperty("--spot-x");
        el.style.removeProperty("--spot-y");
        el.style.removeProperty("--tilt-x");
        el.style.removeProperty("--tilt-y");
      });
    });
  }
})();
