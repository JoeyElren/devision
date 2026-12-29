/* ==========================================================================
   Devision — i18n loader
   8 locales, persisted in localStorage, applied to [data-i18n] nodes.
   Exposes window.DEVISION.t(key) for other scripts.
   ========================================================================== */
(function () {
  "use strict";

  var LOCALES = window.DEVISION_LOCALES || {};
  var SAVE_KEY = "devision_lang";

  function detectLang() {
    var saved = null;
    try { saved = localStorage.getItem(SAVE_KEY); } catch (e) {}
    if (saved && LOCALES[saved]) return saved;

    var nav = (navigator.language || "en").toLowerCase();
    if (nav.indexOf("zh") === 0) return "zh-CN";
    var map = { ja: "ja", ko: "ko", de: "de", fr: "fr", es: "es", pt: "pt" };
    var two = nav.slice(0, 2);
    return map[two] || "en";
  }

  var current = detectLang();

  function dict() {
    return (LOCALES[current] && LOCALES[current].dict) || LOCALES.en.dict;
  }

  function t(key) {
    var d = dict();
    if (d[key] != null) return d[key];
    return (LOCALES.en.dict && LOCALES.en.dict[key]) || key;
  }

  function applyLang(code) {
    if (!LOCALES[code]) code = "en";
    current = code;
    try { localStorage.setItem(SAVE_KEY, code); } catch (e) {}
    document.documentElement.lang = code;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    var titleEl = document.querySelector("[data-i18n-title]");
    if (titleEl) document.title = t(titleEl.dataset.i18nTitle);
    var descEl = document.querySelector("[data-i18n-desc]");
    if (descEl) descEl.setAttribute("content", t(descEl.dataset.i18nDesc));

    document.querySelectorAll(".lang-select").forEach(function (sel) {
      sel.value = current;
    });

    document.dispatchEvent(new CustomEvent("devision:langchange", { detail: { lang: current } }));
  }

  function initSelects() {
    document.querySelectorAll(".lang-select").forEach(function (sel) {
      sel.innerHTML = "";
      Object.keys(LOCALES).forEach(function (code) {
        var o = document.createElement("option");
        o.value = code;
        o.textContent = LOCALES[code].label;
        sel.appendChild(o);
      });
      sel.value = current;
      sel.addEventListener("change", function () { applyLang(sel.value); });
    });
  }

  window.DEVISION = {
    t: t,
    lang: function () { return current; },
    applyLang: applyLang
  };

  initSelects();
  applyLang(current);
})();
