(() => {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- scroll reveal ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = parseInt(el.getAttribute("data-delay") || "0", 10);
          window.setTimeout(function () { el.classList.add("is-visible"); }, delay);
          io.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- hero parallax ---------- */
  var heroArt = document.querySelector("[data-hero-art]");
  if (heroArt && !reduceMotion && window.matchMedia("(hover: hover)").matches) {
    var raf = 0, tx = 0, ty = 0;
    window.addEventListener(
      "mousemove",
      function (e) {
        tx = (e.clientX / window.innerWidth - 0.5) * 18;
        ty = (e.clientY / window.innerHeight - 0.5) * 12;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          heroArt.style.transform =
            "translate(calc(-50% + " + tx.toFixed(1) + "px), calc(-50% + " + ty.toFixed(1) + "px))";
        });
      },
      { passive: true }
    );
  }

  /* ---------- mobile nav toggle ---------- */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- current year ---------- */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Calendly popup, lazy-loaded on click only ---------- */
  var calTrigger = document.querySelector("[data-calendly-popup]");
  if (calTrigger) {
    var calLoaded = false;
    var calLoading = false;
    var calPending = [];

    function loadCalendlyAssets(onReady, onError) {
      if (calLoaded) { onReady(); return; }
      calPending.push({ ready: onReady, error: onError });
      if (calLoading) return;
      calLoading = true;

      var css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "https://assets.calendly.com/assets/external/widget.css";
      document.head.appendChild(css);

      var script = document.createElement("script");
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      script.onload = function () {
        calLoaded = true;
        calLoading = false;
        calPending.forEach(function (p) { p.ready(); });
        calPending = [];
      };
      script.onerror = function () {
        calLoading = false;
        calPending.forEach(function (p) { p.error(); });
        calPending = [];
      };
      document.body.appendChild(script);
    }

    calTrigger.addEventListener("click", function (e) {
      var url = calTrigger.getAttribute("data-calendly-popup");
      e.preventDefault();
      loadCalendlyAssets(
        function () {
          if (window.Calendly && window.Calendly.initPopupWidget) {
            window.Calendly.initPopupWidget({ url: url });
          } else {
            window.open(url, "_blank", "noopener");
          }
        },
        function () {
          // Calendly's CDN failed to load — fall back to opening the booking page directly
          window.open(url, "_blank", "noopener");
        }
      );
    });
  }
})();
