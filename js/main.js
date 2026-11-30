/* ==========================================================
   main.js — Navigasi, Scroll Reveal++, Timeline Progress,
              Parallax, Magnetic, Cursor Glow, Counters
   ========================================================== */

(function () {
  "use strict";

  var docEl = document.documentElement;
  docEl.classList.add("js-ready");

  /* ===== 1. Active Bottom Nav ===== */
  function setActiveBottomNav() {
    var path = window.location.pathname;
    var currentFile = path.substring(path.lastIndexOf("/") + 1) || "index.html";
    if (currentFile === "") currentFile = "index.html";

    document.querySelectorAll(".bottom-nav__link").forEach(function (link) {
      var href = link.getAttribute("href") || "";
      var targetFile = href.substring(href.lastIndexOf("/") + 1);
      var isMatch = targetFile === currentFile;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  /* ===== 2. Auto-tag & Variant Assignment ===== */
  var AUTO_REVEAL =
    ".section-header, .card, .timeline-item, .preview-step, " +
    ".gallery-card, .profile-card, .spotlight-box, .table-wrap, " +
    ".timeline-figure, .home-hero__text, .home-hero__media, " +
    ".page-hero__content, .contact-form, .filter-btn";

  function autoTagReveals() {
    document.querySelectorAll(AUTO_REVEAL).forEach(function (el) {
      if (!el.classList.contains("reveal")) el.classList.add("reveal");
    });
  }

  function assignVariants() {
    document.querySelectorAll(".reveal").forEach(function (el) {
      if (el.classList.contains("reveal--left") ||
          el.classList.contains("reveal--right") ||
          el.classList.contains("reveal--scale") ||
          el.classList.contains("reveal--blur") ||
          el.classList.contains("reveal--tilt") ||
          el.classList.contains("reveal--chars")) return;

      if (el.classList.contains("home-hero__text") ||
          el.classList.contains("page-hero__content")) {
        el.classList.add("reveal--left");
        el.classList.add("reveal--chars");
      } else if (el.classList.contains("home-hero__media")) {
        el.classList.add("reveal--right");
      } else if (el.matches("figure, .timeline-figure, .table-wrap, .spotlight-box, .profile-card")) {
        el.classList.add("reveal--scale");
        el.classList.add("reveal--tilt");
      } else if (el.classList.contains("section-header")) {
        el.classList.add("reveal--blur");
      } else if (el.classList.contains("card") || el.classList.contains("gallery-card")) {
        el.classList.add("reveal--tilt");
      }
    });
  }

  function assignStagger() {
    var groups = new Map();
    document.querySelectorAll(".reveal").forEach(function (el) {
      var key = el.parentElement;
      var n = groups.get(key) || 0;
      groups.set(key, n + 1);
      el.style.setProperty("--reveal-delay", Math.min(n, 8) * 70 + "ms");
    });
  }

  /* ===== 3. IntersectionObserver Reveal ===== */
  function initReveal() {
    var targets = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });

    targets.forEach(function (el) { observer.observe(el); });
  }

  /* ===== 4. Timeline Progress Line ===== */
  function initTimelineProgress() {
    var timelines = document.querySelectorAll(".timeline");
    if (!timelines.length) return;

    function update() {
      var vh = window.innerHeight;
      timelines.forEach(function (tl) {
        var rect = tl.getBoundingClientRect();
        var anchor = vh * 0.55;
        var passed = anchor - rect.top;
        var ratio = rect.height > 0 ? passed / rect.height : 0;
        ratio = Math.max(0, Math.min(1, ratio));
        tl.style.setProperty("--timeline-progress", (ratio * 100).toFixed(1) + "%");
      });
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { update(); ticking = false; });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ===== 5. Scroll Progress Bar ===== */
  function initScrollProgress() {
    var bar = document.querySelector(".scroll-progress");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "scroll-progress";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }
    function update() {
      var max = docEl.scrollHeight - window.innerHeight;
      var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = Math.max(0, Math.min(100, pct)) + "%";
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ===== 6. Parallax Hero Background ===== */
  function initParallax() {
    var heroes = document.querySelectorAll(".page-hero__bg, .home-hero__media img");
    if (!heroes.length) return;

    function clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }

    function update() {
      heroes.forEach(function (img) {
        var rect = img.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
        var isBg = img.classList.contains("page-hero__bg");
        var speed = isBg ? 0.18 : 0.10;
        var y = clamp(-rect.top * speed, -42, 42);
        img.style.transform = "translate3d(0, " + y.toFixed(1) + "px, 0) scale(" + (isBg ? 1.1 : 1.06) + ")";
      });
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { update(); ticking = false; });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ===== 7. Magnetic Buttons ===== */
  function initMagnetic() {
    var magnets = document.querySelectorAll(".btn--primary, .btn--secondary, .bottom-nav__link, .filter-btn");
    magnets.forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        var strength = btn.classList.contains("bottom-nav__link") ? 0.15 : 0.25;
        btn.style.transform = "translate(" + (x * strength).toFixed(1) + "px, " + (y * strength).toFixed(1) + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* ===== 8. Cursor Glow Trail ===== */
  function initCursorGlow() {
    if (window.innerWidth < 768) return;
    var glow = document.createElement("div");
    glow.className = "cursor-glow";
    glow.setAttribute("aria-hidden", "true");
    document.body.appendChild(glow);

    var x = 0, y = 0, tx = 0, ty = 0;
    document.addEventListener("mousemove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
    });

    function animate() {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      glow.style.transform = "translate(" + (x - 120) + "px, " + (y - 120) + "px)";
      requestAnimationFrame(animate);
    }
    animate();

    var interactive = "a, button, .card, .gallery-card, .timeline-item, .btn, .filter-btn, .bottom-nav__link";
    document.addEventListener("mouseover", function (e) {
      if (e.target.matches(interactive)) glow.classList.add("cursor-glow--active");
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.matches(interactive)) glow.classList.remove("cursor-glow--active");
    });
  }

  /* ===== 9. Counter Animation for Numbers ===== */
  function initCounters() {
    if (!("IntersectionObserver" in window)) return;
    var counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) { obs.observe(el); });
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-counter"), 10);
    var duration = parseInt(el.getAttribute("data-duration"), 10) || 1800;
    var suffix = el.getAttribute("data-suffix") || "";
    var start = 0;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(eased * target);
      el.textContent = current.toLocaleString("id-ID") + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString("id-ID") + suffix;
    }
    requestAnimationFrame(step);
  }

  /* ===== 10. Floating Ambient Blobs ===== */
  function initAmbientBlobs() {
    var hero = document.querySelector(".home-hero, .page-hero");
    if (!hero) return;

    var count = window.innerWidth < 768 ? 3 : 5;
    for (var i = 0; i < count; i++) {
      var blob = document.createElement("div");
      blob.className = "ambient-blob";
      blob.style.cssText = [
        "--size:" + (80 + Math.random() * 120) + "px",
        "--delay:" + (Math.random() * 8) + "s",
        "--duration:" + (12 + Math.random() * 8) + "s",
        "left:" + (Math.random() * 100) + "%",
        "top:" + (Math.random() * 100) + "%"
      ].join(";");
      hero.appendChild(blob);
    }
  }

  /* ===== 11. Page Load Reveal ===== */
  function initPageLoad() {
    document.body.classList.add("page-loaded");
  }

  /* ===== Boot ===== */
  document.addEventListener("DOMContentLoaded", function () {
    setActiveBottomNav();
    autoTagReveals();
    assignVariants();
    assignStagger();
    initReveal();
    initTimelineProgress();
    initScrollProgress();
    initParallax();
    initMagnetic();
    initCursorGlow();
    initCounters();
    initAmbientBlobs();
    initPageLoad();
  });
})();