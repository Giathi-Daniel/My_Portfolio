// Daniel Giathi portfolio — no third-party scripts, no innerHTML.
(() => {
  "use strict";

  document.documentElement.classList.add("js");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ----- Mobile navigation -----
  const toggle = document.querySelector(".nav__toggle");
  const links = document.getElementById("navLinks");

  const setMenu = (open) => {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
  links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // ----- Active nav link on scroll -----
  const navAnchors = [...links.querySelectorAll('a[href^="#"]')];
  const sections = navAnchors.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navAnchors.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));
  }

  // ----- Typing roles -----
  const roleEl = document.getElementById("roleText");
  const roles = [
    "Payments & API Engineer",
    "Full-Stack Engineer",
    "M-PESA Daraja Specialist",
    "Security-minded Builder",
  ];

  if (roleEl && !reduceMotion) {
    let r = 0, i = roles[0].length, deleting = true;
    const tick = () => {
      const word = roles[r];
      i += deleting ? -1 : 1;
      roleEl.textContent = word.slice(0, i);
      let delay = deleting ? 40 : 75;
      if (!deleting && i === word.length) { deleting = true; delay = 2200; }
      else if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 350; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 2400);
  }

  // ----- Project filter -----
  const filterBtns = document.querySelectorAll(".project-filter .chip");
  const projects = document.querySelectorAll("#projects [data-category]");
  const groups = document.querySelectorAll("#projects .project-group");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("chip--active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      projects.forEach((card) => {
        const show = filter === "all" || card.dataset.category.split(" ").includes(filter);
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-visible");
      });
      groups.forEach((g) => {
        const any = g.querySelector("[data-category]:not(.is-hidden)");
        g.classList.toggle("is-hidden", !any);
        g.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      });
    });
  });

  // ----- Reveal on scroll -----
  const revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  }

  // ----- Contact form (Formspree, progressive enhancement) -----
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setStatus = (msg, ok) => {
    status.textContent = msg;
    status.classList.toggle("is-ok", ok === true);
    status.classList.toggle("is-error", ok === false);
  };

  if (form && window.fetch) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let firstInvalid = null;
      form.querySelectorAll("input[required], textarea[required]").forEach((field) => {
        const value = field.value.trim();
        const valid = value.length > 0 && (field.type !== "email" || EMAIL_RE.test(value));
        field.setAttribute("aria-invalid", String(!valid));
        if (!valid && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) { setStatus("Please fill in every field with a valid email.", false); firstInvalid.focus(); return; }

      const button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      setStatus("Sending…");
      try {
        const res = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus("Thanks, your message is on its way. I'll reply within 24 hours.", true);
      } catch {
        setStatus("Something went wrong. Please email giathidaniel252@gmail.com directly.", false);
      } finally {
        button.disabled = false;
      }
    });
  }

  // ----- Footer year -----
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
