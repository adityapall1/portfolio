/* ==========================================================================
   Aditya Pall — Portfolio scripts
   --------------------------------------------------------------------------
   Everything here is a small progressive enhancement; the site works fine
   with JavaScript disabled. Four jobs:

   1. Nav hairline    — adds a bottom border to the sticky nav once you
                        scroll away from the very top.
   2. Scroll reveal   — fades in elements with class "reveal" as they enter
                        the viewport (skipped if the visitor prefers
                        reduced motion).
   3. Scroll-spy      — highlights the nav link for the section in view.
   4. Footer year     — keeps the copyright year current automatically.
   ========================================================================== */

(function () {
  "use strict";

  /* ---- 1. Nav hairline on scroll ---------------------------------------- */
  var nav = document.getElementById("nav");
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle("nav--scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // set the correct state on page load too
  }

  /* ---- 2. Scroll-reveal animation --------------------------------------- */
  var prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var revealEls = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    // No animation: show everything immediately.
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target); // animate once only
          }
        });
      },
      { threshold: 0.12 } // start the fade when ~12% of the element shows
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---- 3. Scroll-spy: highlight the active nav link ---------------------- */
  // Collects nav links that point to an on-page section (href="#…"),
  // then watches those sections and marks the matching link.
  var sectionLinks = document.querySelectorAll('.nav__links a[href^="#"]');

  if (sectionLinks.length && "IntersectionObserver" in window) {
    var linkFor = {}; // section id -> nav link element
    sectionLinks.forEach(function (link) {
      linkFor[link.getAttribute("href").slice(1)] = link;
    });

    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var link = linkFor[entry.target.id];
          if (!link) return;
          if (entry.isIntersecting) {
            sectionLinks.forEach(function (l) {
              l.classList.remove("is-active");
            });
            link.classList.add("is-active");
          }
        });
      },
      // A narrow horizontal band around the upper-middle of the viewport:
      // whichever section crosses it is "active".
      { rootMargin: "-20% 0px -70% 0px" }
    );

    Object.keys(linkFor).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) spyObserver.observe(section);
    });
  }

  /* ---- 4. Footer year ---------------------------------------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
