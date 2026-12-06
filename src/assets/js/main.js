(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];
  var STORAGE_KEY = "site-lang";
  var dict = window.I18N || {};

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) {
      return o == null ? undefined : o[k];
    }, obj);
  }

  /* Pick language: ?lang= in URL > saved choice > browser language > kk */
  function initialLang() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(fromUrl) !== -1) return fromUrl;
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* storage blocked */ }
    if (LANGS.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    if (LANGS.indexOf(nav) !== -1) return nav;
    return "kk";
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function renderList(node, items) {
    node.textContent = "";
    (items || []).forEach(function (t) { node.appendChild(el("li", null, t)); });
  }

  function renderCards(node, items) {
    node.textContent = "";
    (items || []).forEach(function (it) {
      var li = el("li", "card");
      li.appendChild(el("h3", null, it.title));
      if (it.meta) li.appendChild(el("p", "card-meta", it.meta));
      if (it.text) li.appendChild(el("p", null, it.text));
      if (it.link && /^https:\/\//.test(it.link)) {
        var a = el("a", "card-link", it.linkLabel || it.link);
        a.href = it.link;
        a.rel = "noopener noreferrer";
        a.target = "_blank";
        li.appendChild(a);
      }
      node.appendChild(li);
    });
  }

  function renderContactLinks(t) {
    var ul = document.getElementById("contact-links");
    if (!ul) return;
    ul.textContent = "";
    var links = window.CONTACT_LINKS || {};
    if (links.email) {
      var li = el("li"), a = el("a", null, t.contact.email + ": " + links.email);
      a.href = "mailto:" + links.email;
      li.appendChild(a); ul.appendChild(li);
    }
    if (links.github) {
      var li2 = el("li"), a2 = el("a", null, t.contact.github);
      a2.href = links.github; a2.rel = "noopener noreferrer"; a2.target = "_blank";
      li2.appendChild(a2); ul.appendChild(li2);
    }
  }

  var currentLang = "kk";

  function applyLang(lang) {
    var t = dict[lang];
    if (!t) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t.meta.description);

    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var v = get(t, n.getAttribute("data-i18n"));
      if (typeof v === "string") n.textContent = v;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (n) {
      var v = get(t, n.getAttribute("data-i18n-alt"));
      if (typeof v === "string") n.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-i18n-list]").forEach(function (n) {
      renderList(n, get(t, n.getAttribute("data-i18n-list")));
    });
    document.querySelectorAll("[data-i18n-cards]").forEach(function (n) {
      renderCards(n, get(t, n.getAttribute("data-i18n-cards")));
    });
    renderContactLinks(t);

    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    var toggle = document.querySelector(".nav-toggle");
    if (toggle) toggle.setAttribute("aria-label", t.ui.menu);

    /* Re-show validation messages in the new language if they are visible */
    document.querySelectorAll(".error[data-err]").forEach(function (p) {
      p.textContent = get(t, p.getAttribute("data-err")) || "";
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    var url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  }

  function setupLangButtons() {
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
    });
  }

  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    function close() { toggle.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); }
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  function setupForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var status = document.getElementById("cf-status");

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

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name, msg = form.elements.message;
      var nameVal = name.value.trim(), msgVal = msg.value.trim();
      var ok = true;
      if (nameVal.length < 2) { setError(name, "form.errName"); ok = false; } else setError(name, null);
      if (msgVal.length < 10) { setError(msg, "form.errMessage"); ok = false; } else setError(msg, null);
      if (!ok) {
        status.textContent = "";
        form.querySelector('[aria-invalid="true"]').focus();
        return;
      }
      var to = (window.CONTACT_LINKS || {}).email;
      if (!to) return; /* no public address configured: never build a broken mailto: */
      status.textContent = get(dict[currentLang], "form.ok");
      var href = "mailto:" + encodeURIComponent(to) +
        "?subject=" + encodeURIComponent("Website: " + nameVal) +
        "&body=" + encodeURIComponent(msgVal);
      window.location.href = href;
    });
  }

  function setupReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(function (n) { n.classList.add("visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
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
