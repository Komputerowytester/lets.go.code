/*
 * lets.go.code — site behaviour.
 * Requires js/i18n.js to have run first (it defines window.LGC_I18N).
 *
 * The initial theme/language are applied by the small inline script in
 * <head> so the first paint is already correct; this file re-applies the
 * same state and wires up the interactive bits.
 */
(function () {
  "use strict";

  var prefersReducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var lightSchemeQuery = window.matchMedia("(prefers-color-scheme: light)");
  var prefersReducedMotion = prefersReducedMotionQuery.matches;
  var root = document.documentElement;

  var LANG_KEY = "lgc-lang";
  var THEME_KEY = "lgc-theme";
  var CONTACT_EMAIL = "Komputerowytester@gmail.com";
  var MOBILE_NAV_QUERY = window.matchMedia("(max-width: 760px)");

  var i18n = window.LGC_I18N || { en: {}, pl: {} };
  var currentLang = "en";

  /* ---------- Elements ---------- */
  var langEnBtn = document.getElementById("lang-en");
  var langPlBtn = document.getElementById("lang-pl");
  var themeToggle = document.getElementById("theme-toggle");
  var themeColorMeta = document.getElementById("meta-theme-color");
  var descriptionMeta = document.getElementById("meta-description");
  var navToggle = document.getElementById("nav-toggle");
  var siteNav = document.getElementById("site-nav");
  var terminalOutput = document.getElementById("terminal-output");
  var contactForm = document.getElementById("contact-form");
  var formNote = document.getElementById("form-note");
  var yearEl = document.getElementById("year");

  function readStored(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function writeStored(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }

  /* ---------- Language (i18n) ---------- */
  function t(key) {
    var dict = i18n[currentLang] || {};
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (i18n.en || {})[key] || key;
  }

  function detectInitialLang() {
    var stored = readStored(LANG_KEY);
    if (stored === "en" || stored === "pl") return stored;

    var browserLang = (navigator.language || navigator.userLanguage || "").toLowerCase();
    return browserLang.indexOf("pl") === 0 ? "pl" : "en";
  }

  function applyLanguage(lang, options) {
    var retype = !options || options.retype !== false;
    currentLang = (lang === "pl") ? "pl" : "en";
    root.setAttribute("lang", currentLang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    if (descriptionMeta) descriptionMeta.setAttribute("content", t("meta.description"));

    if (langEnBtn) langEnBtn.setAttribute("aria-pressed", String(currentLang === "en"));
    if (langPlBtn) langPlBtn.setAttribute("aria-pressed", String(currentLang === "pl"));

    updateThemeToggleLabel();
    updateNavToggleLabel();
    typeTerminal(retype);
  }

  function setLanguage(lang) {
    applyLanguage(lang);
    writeStored(LANG_KEY, lang);
  }

  if (langEnBtn) langEnBtn.addEventListener("click", function () { setLanguage("en"); });
  if (langPlBtn) langPlBtn.addEventListener("click", function () { setLanguage("pl"); });

  /* ---------- Theme toggle ---------- */
  function isLightActive() {
    var explicit = root.getAttribute("data-theme");
    if (explicit === "light") return true;
    if (explicit === "dark") return false;
    return lightSchemeQuery.matches;
  }

  function updateThemeToggleLabel() {
    if (!themeToggle) return;
    // The label describes the action, which is what a toggle button should
    // announce. aria-pressed is deliberately not used here: paired with a
    // label that also flips, it announces contradictory state.
    themeToggle.setAttribute("aria-label", isLightActive() ? t("theme.toDark") : t("theme.toLight"));
  }

  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", isLightActive() ? "#f6f8fa" : "#0a0e14");
    }
    updateThemeToggleLabel();
  }

  applyTheme(readStored(THEME_KEY));

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = isLightActive() ? "dark" : "light";
      applyTheme(next);
      writeStored(THEME_KEY, next);
    });
  }

  // Follow the OS while no explicit choice has been stored.
  addQueryListener(lightSchemeQuery, function () {
    if (!root.getAttribute("data-theme")) applyTheme(null);
  });
  addQueryListener(prefersReducedMotionQuery, function (event) {
    prefersReducedMotion = event.matches;
  });

  function addQueryListener(query, handler) {
    if (typeof query.addEventListener === "function") {
      query.addEventListener("change", handler);
    } else if (typeof query.addListener === "function") {
      query.addListener(handler); // Safari < 14
    }
  }

  /* ---------- Mobile nav ---------- */
  function updateNavToggleLabel() {
    if (!navToggle || !siteNav) return;
    var isOpen = siteNav.classList.contains("is-open");
    navToggle.setAttribute("aria-label", isOpen ? t("nav.close") : t("nav.open"));
  }

  function setNavOpen(isOpen) {
    if (!navToggle || !siteNav) return;
    siteNav.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    // A collapsed menu must not be reachable by keyboard. The CSS already
    // hides it; inert makes that independent of the visibility transition.
    if ("inert" in siteNav) siteNav.inert = MOBILE_NAV_QUERY.matches && !isOpen;
    updateNavToggleLabel();
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      setNavOpen(!siteNav.classList.contains("is-open"));
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setNavOpen(false); });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !siteNav.classList.contains("is-open")) return;
      setNavOpen(false);
      navToggle.focus();
    });

    document.addEventListener("click", function (event) {
      if (!siteNav.classList.contains("is-open")) return;
      if (siteNav.contains(event.target) || navToggle.contains(event.target)) return;
      setNavOpen(false);
    });

    // Crossing the breakpoint resets the menu: leaving mobile with it open
    // would otherwise strand aria-expanded="true" on a hidden toggle, and
    // entering mobile has to (re)apply inert to the collapsed menu.
    addQueryListener(MOBILE_NAV_QUERY, function () { setNavOpen(false); });

    setNavOpen(false);
  }

  /* ---------- Active nav link on scroll ---------- */
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".site-nav a");

  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    var linkFor = {};
    navLinks.forEach(function (link) {
      linkFor[link.getAttribute("href").replace("#", "")] = link;
    });

    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var link = linkFor[entry.target.id];
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach(function (l) { l.classList.remove("active"); });
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  function revealAll() {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealAll();
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });

    // Failsafe: .reveal starts at opacity 0, so an observer that never fires
    // would leave the page blank. On a visible page the hero is revealed
    // immediately, so "still nothing after load" means the observer is not
    // working — show everything rather than show nothing. Background tabs are
    // skipped, since there the observer is only waiting to be focused.
    window.addEventListener("load", function () {
      window.setTimeout(function () {
        if (document.visibilityState !== "visible") return;
        if (!document.querySelector(".reveal.is-visible")) revealAll();
      }, 600);
    });
  }

  /* ---------- Hero terminal typewriter ---------- */
  var terminalTypeToken = 0;

  function typeTerminal(retype) {
    if (!terminalOutput) return;
    var lines = (i18n[currentLang] || {}).terminalLines || (i18n.en || {}).terminalLines || [];
    var myToken = ++terminalTypeToken;

    if (prefersReducedMotion || retype === false) {
      terminalOutput.textContent = lines.join("");
      return;
    }

    var lineIndex = 0;
    var charIndex = 0;

    function step() {
      if (myToken !== terminalTypeToken) return; // superseded by a newer call
      if (lineIndex >= lines.length) return;
      var line = lines[lineIndex];

      if (charIndex <= line.length) {
        terminalOutput.textContent = lines.slice(0, lineIndex).join("") + line.slice(0, charIndex);
        charIndex++;
        window.setTimeout(step, 18 + Math.random() * 22);
      } else {
        lineIndex++;
        charIndex = 0;
        window.setTimeout(step, 220);
      }
    }

    step();
  }

  /* ---------- Contact form (no backend — mailto handoff) ----------
     There is no server behind this form. Submitting composes a mailto: link
     so the message still reaches CONTACT_EMAIL, and the status line below the
     button always says what happened — the form never silently no-ops.
     See README.md for how to swap in a real form backend. */
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        if (formNote) formNote.textContent = t("contact.formError");
        return;
      }

      var fields = contactForm.elements;
      var name = fields.name.value.trim();
      var email = fields.email.value.trim();
      var typeSelect = fields["project-type"];
      var projectTypeLabel = typeSelect.options[typeSelect.selectedIndex].textContent;
      var message = fields.message.value.trim();

      var subject = t("contact.mail.subject").replace("{name}", name).replace("{type}", projectTypeLabel);
      var body =
        t("contact.mail.name") + ": " + name + "\n" +
        t("contact.mail.email") + ": " + email + "\n" +
        t("contact.mail.projectType") + ": " + projectTypeLabel + "\n\n" +
        message;

      // The address itself must stay unencoded — only the query values are escaped.
      var mailtoUrl =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      // Set the note first: if no mail client is registered, the navigation
      // is a no-op and this message is all the visitor gets.
      if (formNote) {
        formNote.textContent = t("contact.formNote").replace("{email}", CONTACT_EMAIL);
      }

      window.location.href = mailtoUrl;
    });
  }

  /* ---------- Footer year ---------- */
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Init language (after everything above is wired up) ---------- */
  applyLanguage(detectInitialLang(), { retype: true });
})();
