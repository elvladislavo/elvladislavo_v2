/* ═══════════════════════════════════════════════════════════════════════
   elvladislavo — site behaviour
   ───────────────────────────────────────────────────────────────────────
   Vanilla JS, no dependencies, no motion engine: the layout is a grid
   and stays still. This file only does what HTML cannot:
   01 language · 02 nav state · 03 mobile menu · 04 services · 05 form
   Copy lives in js/i18n.js (window.ELV_I18N), loaded before this file.
   ═══════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  var root = document.documentElement;
  var I18N = window.ELV_I18N || { COPY: { en: {} }, META: {} };
  var COPY = I18N.COPY;
  var META = I18N.META;

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ── 01 · Language ──────────────────────────────────────────────────── */

  var lang = COPY[root.lang] ? root.lang : 'en';
  var langWasExplicit = /[?&]lang=(pl|en|ru)\b/.test(location.search);
  try { langWasExplicit = langWasExplicit || !!localStorage.getItem('elv-lang'); } catch (e) {}

  function t(key) { return (COPY[lang] && COPY[lang][key]) || COPY.en[key] || ''; }

  function setMeta(sel, attr, value) {
    var el = $(sel);
    if (el && value) el.setAttribute(attr, value);
  }

  function applyLang(next, remember) {
    if (!COPY[next]) return;
    lang = next;
    root.lang = next;
    var dict = COPY[next];

    $$('[data-i18n]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-html')];
      if (v != null) el.innerHTML = v;
    });
    $$('[data-i18n-alt]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-alt')];
      if (v != null) el.setAttribute('alt', v);
    });

    var m = META[next];
    if (m) {
      document.title = m.title;
      setMeta('meta[name="description"]', 'content', m.desc);
      setMeta('meta[property="og:title"]', 'content', m.title);
      setMeta('meta[property="og:description"]', 'content', m.desc);
      setMeta('meta[property="og:locale"]', 'content', m.locale);
      setMeta('meta[property="og:locale:alternate"]', 'content', m.alt);
      setMeta('meta[name="twitter:title"]', 'content', m.title);
      setMeta('meta[name="twitter:description"]', 'content', m.desc);
    }

    $$('.lang__btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === next;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    // Only an explicit pick (a click, or ?lang= in the URL) is remembered;
    // an auto-detected language stays re-detectable on the next visit.
    if (remember) { try { localStorage.setItem('elv-lang', next); } catch (e) {} }
  }

  /* ── 02 · Nav state ─────────────────────────────────────────────────── */

  function initNavState() {
    var links = $$('[data-nav]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute('aria-current'); });
        var a = byId[e.target.id];
        if (a) a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    Object.keys(byId).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) io.observe(sec);
    });
  }

  /* ── 03 · Mobile menu ───────────────────────────────────────────────── */

  function initMobileMenu() {
    var burger = $('#burger');
    var menu = $('#mobile-menu');
    if (!burger || !menu) return;

    function setOpen(open) {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.classList.toggle('is-open', open);
      root.classList.toggle('menu-open', open);
      if (open) menu.removeAttribute('inert'); else menu.setAttribute('inert', '');
      if (open) { var first = $('a', menu); if (first) first.focus(); }
    }

    burger.addEventListener('click', function () {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });
    $$('a', menu).forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { setOpen(false); burger.focus(); }
    });
    var wide = window.matchMedia('(min-width: 900px)');
    var onWide = function (e) { if (e.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }

  /* ── 04 · Services ──────────────────────────────────────────────────── */

  function initServices() {
    $$('.svc__row').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.svc__item');
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
        item.classList.toggle('is-open', !open);
      });
    });
  }

  /* ── 05 · Form ──────────────────────────────────────────────────────
     No back end is wired up: the form validates, then hands a fully
     composed message to the visitor's mail client. Point ENDPOINT at a
     POST handler (Formspree, Basin, your own script) to send it directly. */

  var ENDPOINT = '';
  var MAIL = 'hello@elvladislavo.com';

  function initForm() {
    var form = $('#contactForm');
    if (!form) return;
    var status = $('#formStatus');
    var btn = $('#sendBtn');
    var checked = false;

    var rules = [
      { id: 'f-name',  err: 'err.name',  test: function (v) { return v.trim().length >= 2; } },
      { id: 'f-email', err: 'err.email', test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } },
      { id: 'f-need',  err: 'err.need',  test: function (v) { return !!v; } },
      { id: 'f-msg',   err: 'err.msg',   test: function (v) { return v.trim().length >= 10; } }
    ];

    function validateOne(rule) {
      var input = document.getElementById(rule.id);
      var field = input.closest('.field');
      var msg = field.querySelector('.field__err');
      var ok = rule.test(input.value);
      field.classList.toggle('is-bad', !ok);
      input.setAttribute('aria-invalid', ok ? 'false' : 'true');
      msg.textContent = ok ? '' : t(rule.err);
      return ok;
    }

    rules.forEach(function (rule) {
      var input = document.getElementById(rule.id);
      ['blur', 'input', 'change'].forEach(function (ev) {
        input.addEventListener(ev, function () { if (checked) validateOne(rule); });
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      checked = true;

      // Honeypot: a real person never fills this in.
      var el = form.elements;
      if (el.company && el.company.value) return;

      var bad = rules.filter(function (r) { return !validateOne(r); });
      if (bad.length) {
        status.textContent = t('form.bad');
        status.className = 'form__status is-bad';
        var first = document.getElementById(bad[0].id);
        if (first) first.focus();
        return;
      }

      status.textContent = t('form.sending');
      status.className = 'form__status';
      btn.disabled = true;

      var payload = {
        name: el.name.value.trim(),
        email: el.email.value.trim(),
        need: el.need.value,
        message: el.message.value.trim(),
        lang: lang
      };

      var done = function (ok) {
        btn.disabled = false;
        status.textContent = ok ? t('form.ok') : t('form.fail');
        status.className = 'form__status ' + (ok ? 'is-ok' : 'is-bad');
        if (ok) { form.reset(); checked = false; }
      };

      if (ENDPOINT) {
        fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        }).then(function (r) { done(r.ok); }).catch(function () { done(false); });
        return;
      }

      var subject = 'Project enquiry — ' + payload.name;
      var body = [
        payload.message, '', '—',
        'Name: ' + payload.name,
        'Email: ' + payload.email,
        'Needs: ' + payload.need
      ].join('\n');

      window.location.href = 'mailto:' + MAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      setTimeout(function () { done(true); }, 400);
    });
  }

  /* ── Boot ───────────────────────────────────────────────────────────── */

  function init() {
    var yr = $('#yr');
    if (yr) yr.textContent = new Date().getFullYear();

    applyLang(lang, langWasExplicit);
    $$('.lang__btn').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang'), true); });
    });

    initNavState();
    initMobileMenu();
    initServices();
    initForm();
    root.classList.add('is-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
