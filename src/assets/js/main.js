/*
 * Site behaviour: language switching (kk / ru / en), mobile menu,
 * contact form validation (mailto:) and the scroll reveal animation.
 * All text is inserted with textContent, never innerHTML.
 */
(function () {
  "use strict";

  /* ---------- Constants and state ---------- */

  var LANGS = ["kk", "ru", "en"];
  var DEFAULT_LANG = "kk";
  var STORAGE_KEY = "site-lang";
  var dict = window.I18N || {};
  var currentLang = DEFAULT_LANG;

  /* ---------- Small helpers ---------- */

  /* Read a nested value by dotted path, e.g. get(t, "form.errName") */
  function get(obj, path) {
    return path.split(".").reduce(function (o, k) {
      return o == null ? undefined : o[k];
    }, obj);
  }

  function isSupported(lang) {
    return LANGS.indexOf(lang) !== -1;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function each(selector, fn) {
    document.querySelectorAll(selector).forEach(fn);
  }

  /* Opens in a new tab without giving the new page access to this one */
  function makeExternal(a) {
    a.rel = "noopener noreferrer";
    a.target = "_blank";
  }

  function readSavedLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; /* storage blocked */ }
  }

  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }

  /* ---------- Choosing the language ---------- */

  /* Priority: ?lang= in URL > saved choice > browser language > kk */
  function initialLang() {
    var candidates = [
      new URLSearchParams(location.search).get("lang"),
      readSavedLang(),
      (navigator.language || "").slice(0, 2).toLowerCase()
    ];
    for (var i = 0; i < candidates.length; i++) {
      if (isSupported(candidates[i])) return candidates[i];
    }
    return DEFAULT_LANG;
  }

  /* ---------- Rendering lists, cards and links ---------- */

  function renderList(node, items) {
    node.textContent = "";
    (items || []).forEach(function (text) {
      node.appendChild(el("li", null, text));
    });
  }

  function renderCard(item) {
    var li = el("li", "card");
    li.appendChild(el("h3", null, item.title));
    if (item.meta) li.appendChild(el("p", "card-meta", item.meta));
    if (item.text) li.appendChild(el("p", null, item.text));
    if (item.link && /^https:\/\//.test(item.link)) { /* only https links are shown */
      var a = el("a", "card-link", item.linkLabel || item.link);
      a.href = item.link;
      makeExternal(a);
      li.appendChild(a);
    }
    return li;
  }

  function renderCards(node, items) {
    node.textContent = "";
    (items || []).forEach(function (item) {
      node.appendChild(renderCard(item));
    });
  }

  function linkItem(text, href, external) {
    var li = el("li");
    var a = el("a", null, text);
    a.href = href;
    if (external) makeExternal(a);
    li.appendChild(a);
    return li;
  }

  function renderContactLinks(t) {
    var ul = document.getElementById("contact-links");
    if (!ul) return;
    ul.textContent = "";
    var links = window.CONTACT_LINKS || {};
    if (links.email) {
      ul.appendChild(linkItem(t.contact.email + ": " + links.email, "mailto:" + links.email, false));
    }
    if (links.github) {
      ul.appendChild(linkItem(t.contact.github, links.github, true));
    }
  }

  /* ---------- Applying a language ---------- */

  function updateDocumentMeta(lang, t) {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t.meta.description);
  }

  function translateStaticText(t) {
    each("[data-i18n]", function (n) {
      var v = get(t, n.getAttribute("data-i18n"));
      if (typeof v === "string") n.textContent = v;
    });
    each("[data-i18n-alt]", function (n) {
      var v = get(t, n.getAttribute("data-i18n-alt"));
      if (typeof v === "string") n.setAttribute("alt", v);
    });
    each("[data-i18n-aria]", function (n) {
      var v = get(t, n.getAttribute("data-i18n-aria"));
      if (typeof v === "string") n.setAttribute("aria-label", v);
    });
  }

  function renderDynamicContent(t) {
    each("[data-i18n-list]", function (n) {
      renderList(n, get(t, n.getAttribute("data-i18n-list")));
    });
    each("[data-i18n-cards]", function (n) {
      renderCards(n, get(t, n.getAttribute("data-i18n-cards")));
    });
    renderContactLinks(t);
  }

  function updateControls(lang, t) {
    each("[data-lang]", function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    var toggle = document.querySelector(".nav-toggle");
    if (toggle) toggle.setAttribute("aria-label", t.ui.menu);
  }

  /* Re-show validation messages in the new language if they are visible */
  function retranslateErrors(t) {
    each(".error[data-err]", function (p) {
      p.textContent = get(t, p.getAttribute("data-err")) || "";
    });
  }

  function rememberLang(lang) {
    saveLang(lang);
    var url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  }

  function applyLang(lang) {
    var t = dict[lang];
    if (!t) return;
    currentLang = lang;
    updateDocumentMeta(lang, t);
    translateStaticText(t);
    renderDynamicContent(t);
    updateControls(lang, t);
    retranslateErrors(t);
    rememberLang(lang);
  }

  /* ---------- Setup ---------- */

  function setupLangButtons() {
    each("[data-lang]", function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
    });
  }

  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      /* If focus is inside the mobile menu, move it to the button before the menu hides */
      if (nav.classList.contains("open") && nav.contains(document.activeElement)) toggle.focus();
      setOpen(false);
    });
  }

  function setupForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var status = document.getElementById("cf-status");

    /* Each field: minimum trimmed length and the error message key */
    var rules = [
      { input: form.elements.name, min: 2, errKey: "form.errName" },
      { input: form.elements.message, min: 10, errKey: "form.errMessage" }
    ];

    /* key = message key to show, or null to clear the error */
    function setError(input, key) {
      var p = document.getElementById(input.id + "-err");
      if (key) {
        p.setAttribute("data-err", key);
        p.textContent = get(dict[currentLang], key);
        input.setAttribute("aria-invalid", "true");
      } else {
        p.removeAttribute("data-err");
        p.textContent = "";
        input.removeAttribute("aria-invalid");
      }
    }

    /* Checks every field (so all errors show at once); returns true if all valid */
    function validate() {
      var ok = true;
      rules.forEach(function (r) {
        var valid = r.input.value.trim().length >= r.min;
        setError(r.input, valid ? null : r.errKey);
        if (!valid) ok = false;
      });
      return ok;
    }

    function buildMailto(to, name, message) {
      return "mailto:" + encodeURIComponent(to) +
        "?subject=" + encodeURIComponent("Website: " + name) +
        "&body=" + encodeURIComponent(message);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) {
        status.textContent = "";
        form.querySelector('[aria-invalid="true"]').focus();
        return;
      }
      var to = (window.CONTACT_LINKS || {}).email;
      if (!to) return; /* no public address configured: never build a broken mailto: */
      status.textContent = get(dict[currentLang], "form.ok");
      window.location.href = buildMailto(to, form.elements.name.value.trim(), form.elements.message.value.trim());
    });
  }

  function setupReveal() {
    var items = document.querySelectorAll(".reveal");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduceMotion) {
      items.forEach(function (n) { n.classList.add("visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    items.forEach(function (n) { io.observe(n); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.classList.add("js");
    setupLangButtons();
    setupNav();
    setupForm();
    applyLang(initialLang());
    setupReveal();
  });
})();
