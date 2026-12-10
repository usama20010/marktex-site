/* =====================================================================
   MARKTEX — behaviour
   - fills every [TOKEN] from CONFIG in assets/content.js
   - EN / AR switch (RTL)
   - request flow: hosted Tally form when FORM_URL is set,
     otherwise the built-in form that composes one WhatsApp/email message
   No frameworks, no build step, no network calls of its own.
   ===================================================================== */
(function () {
  'use strict';

  var CFG = (typeof CONFIG !== 'undefined') ? CONFIG : {};
  var EN = (typeof I18N_EN !== 'undefined') ? I18N_EN : {};
  var lang = 'ar';
  try { lang = localStorage.getItem('marktex-lang') || 'ar'; } catch (e) {}
  var titleBase = document.title;
  var descEl = document.querySelector('meta[name="description"]');
  var descBase = descEl ? descEl.getAttribute('content') : '';

  var PH_TEST = /\[[A-Z][A-Z0-9_]*\]/;
  var PH_ALL = /\[([A-Z][A-Z0-9_]*)\]/g;

  function cfg(key) {
    var v = CFG[key];
    if (v === undefined || v === null || v === '') return '';
    if (typeof v === 'object') return String(v[lang] || v.en || '').trim();
    return String(v).trim();
  }
  function t(key, fallback) {
    if (lang === 'en' && EN[key]) return EN[key];
    return fallback || '';
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------------- placeholders ---------------- */
  function fillPlaceholders(root) {
    var walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p || p.closest('script,style,.ph')) return NodeFilter.FILTER_REJECT;
        return PH_TEST.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);

    nodes.forEach(function (node) {
      var text = node.nodeValue;
      var frag = document.createDocumentFragment();
      var last = 0, m;
      PH_ALL.lastIndex = 0;
      while ((m = PH_ALL.exec(text))) {
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        var token = m[1];
        var value = cfg(token);
        var span = document.createElement('span');
        if (value) {
          span.className = 'ph-filled';
          span.textContent = value;
        } else {
          span.className = 'ph';
          span.textContent = '[' + token + ']';
          span.title = 'Placeholder: fill ' + token + ' in assets/content.js';
        }
        frag.appendChild(span);
        last = m.index + m[0].length;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      if (node.parentNode) node.parentNode.replaceChild(frag, node);
    });
  }

  /* ---------------- language ---------------- */
  var originals = new Map();
  var phOriginals = new Map();

  function captureOriginals() {
    $$('[data-i18n]').forEach(function (el) { originals.set(el, el.textContent); });
    $$('[data-i18n-ph]').forEach(function (el) { phOriginals.set(el, el.getAttribute('placeholder') || ''); });
  }

  function applyLang(next, firstRun) {
    lang = (next === 'ar') ? 'ar' : 'en';
    var html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var base = originals.has(el) ? originals.get(el) : el.textContent;
      el.textContent = (lang === 'en' && EN[key]) ? EN[key] : base;
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-ph');
      var base = phOriginals.has(el) ? phOriginals.get(el) : '';
      el.setAttribute('placeholder', (lang === 'en' && EN[key]) ? EN[key] : base);
    });

    document.title = (lang === 'en' && EN['meta.title']) ? EN['meta.title'] : titleBase;
    if (descEl) descEl.setAttribute('content', (lang === 'en' && EN['meta.desc']) ? EN['meta.desc'] : descBase);

    try { localStorage.setItem('marktex-lang', lang); } catch (e) {}

    fillCountries();
    renderSample();
    renderHeroDoc();
    renderPlanNames();
    fillPlaceholders(document.body);
    setupLinks();
    renderHosted();
    if (!firstRun) updateSummary();
  }

  /* ---------------- links ---------------- */
  function digits(s) { return String(s || '').replace(/[^\d]/g, ''); }

  function waLink(text) {
    var num = digits(cfg('WHATSAPP'));
    if (!num) return '';
    var base = 'https://wa.me/' + num;
    return text ? base + '?text=' + encodeURIComponent(text) : base;
  }
  function mailLink(subject, body) {
    var to = cfg('EMAIL');
    if (!to) return '';
    var q = [];
    if (subject) q.push('subject=' + encodeURIComponent(subject));
    if (body) q.push('body=' + encodeURIComponent(body));
    return 'mailto:' + to + (q.length ? '?' + q.join('&') : '');
  }

  function setupLinks() {
    var wa = waLink('');
    var mail = mailLink('', '');
    var inUrl = cfg('LINKEDIN_URL');

    [['#footWa', wa], ['#footMail', mail], ['#footIn', inUrl]].forEach(function (pair) {
      var el = $(pair[0]);
      if (!el) return;
      if (pair[1]) { el.setAttribute('href', pair[1]); el.removeAttribute('aria-disabled'); }
      else { el.setAttribute('href', '#'); el.setAttribute('aria-disabled', 'true'); }
    });

    var heroWa = $('[data-hero-wa]');
    if (heroWa) {
      var heroMsg = lang === 'ar'
        ? 'مرحبًا ماركتكس، عايز أعدّل سيرتي الذاتية.'
        : 'Hi Marktex, I would like a CV check.';
      heroWa.setAttribute('href', waLink(heroMsg) || '#request');
    }
  }

  /* ---------------- hosted (Tally) form ---------------- */
  function formUrl() {
    var url = cfg('FORM_URL');
    if (lang === 'en' && cfg('FORM_URL_EN')) url = cfg('FORM_URL_EN');
    return url;
  }

  function renderHosted() {
    var hosted = $('#hostedFlow');
    var local = $('#localFlow');
    if (!hosted || !local) return;
    var url = formUrl();
    if (!url) {
      hosted.hidden = true;
      local.hidden = false;
      var n1 = $('#step1'), n1h = $('#step1h');
      if (n1) n1.hidden = false;
      if (n1h) n1h.hidden = true;
      $$('#summary [data-live]').forEach(function (el) { el.hidden = false; });
      return;
    }
    hosted.hidden = false;
    local.hidden = true;
    var s1 = $('#step1'), s1h = $('#step1h');
    if (s1) s1.hidden = true;
    if (s1h) s1h.hidden = false;
    $$('#summary [data-live]').forEach(function (el) { el.hidden = true; });

    var open = $('#hostedOpen');
    if (open) { open.setAttribute('href', url); open.hidden = false; }

    var hostWa = $('#hostedWa');
    if (hostWa) {
      var msg = lang === 'ar'
        ? 'مرحبًا ماركتكس، عايز أعدّل سيرتي الذاتية.'
        : 'Hi Marktex, I would like a CV check.';
      var link = waLink(msg);
      if (link) { hostWa.setAttribute('href', link); hostWa.hidden = false; }
      else { hostWa.hidden = true; }
    }

    var frame = $('#hostedFrame');
    if (frame) {
      var src = url;
      if (/tally\.so\/embed\//.test(url) && url.indexOf('?') === -1) {
        src = url + '?alignLeft=1&hideTitle=1&transparentBackground=1';
      }
      if (frame.getAttribute('src') !== src) frame.setAttribute('src', src);
      frame.hidden = false;
    }
  }

  /* ---------------- country code + phone ---------------- */
  function countryList() { return (typeof COUNTRIES !== 'undefined') ? COUNTRIES : []; }

  function fillCountries() {
    var sel = $('#f-cc');
    if (!sel) return;
    var keep = sel.value;
    sel.textContent = '';
    countryList().forEach(function (c) {
      var o = document.createElement('option');
      o.value = c.dial;
      o.textContent = '+' + c.dial + ' · ' + ((lang === 'ar') ? c.ar : c.en);
      sel.appendChild(o);
    });
    if (keep) sel.value = keep;
    if (!sel.value && sel.options.length) sel.selectedIndex = 0;
    sel.setAttribute('aria-label', t('req.ccLabel', 'مفتاح الدولة'));
  }

  function dialCode() {
    var sel = $('#f-cc');
    return sel ? sel.value : '';
  }

  function phoneDigits() {
    var inp = $('#f-wa');
    var raw = inp ? inp.value : '';
    var d = raw.replace(/\D/g, '');
    var cc = dialCode();
    if (cc && d.indexOf(cc) === 0 && d.length - cc.length >= 7) d = d.slice(cc.length);
    return d.replace(/^0+/, '');
  }

  function phoneIntl() {
    var d = phoneDigits();
    if (!d) return '';
    var cc = dialCode();
    return (cc ? '+' + cc + ' ' : '') + d;
  }

  function phoneValid() {
    var d = phoneDigits();
    return d.length >= 7 && d.length <= 12;
  }

  /* ---------------- built-in form ---------------- */
  var form = $('#requestForm');
  var result = $('#result');
  var resultText = $('#resultText');
  var notReady = $('#notReady');

  function fieldValue(name) {
    var el = form ? form.elements[name] : null;
    if (!el) return '';
    if (el instanceof RadioNodeList || (el.length && !el.tagName)) {
      var picked = form.querySelector('input[name="' + name + '"]:checked');
      return picked ? picked.value : '';
    }
    return (el.value || '').trim();
  }

  function fieldText(name) {
    var el = form ? form.elements[name] : null;
    if (!el || !el.options) return fieldValue(name);
    var opt = el.options[el.selectedIndex];
    var txt = opt ? String(opt.textContent || opt.text || '').trim() : '';
    return txt || fieldValue(name);
  }

  /* اسم الباقة بييجي من PACKAGES في content.js — مش من نص الليبل */
  function pkgName(value) {
    var P = (typeof PACKAGES !== 'undefined') ? PACKAGES : null;
    var entry = P ? P[value] : null;
    if (entry) {
      var n = (typeof entry === 'object') ? (entry[lang] || entry.ar || entry.en) : entry;
      if (n && String(n).trim()) return String(n).trim();
    }
    return t('p' + value + '.name', '');
  }

  function renderPlanNames() {
    $$('[data-plan-name]').forEach(function (el) {
      var name = pkgName(el.getAttribute('data-plan-name'));
      if (name) el.textContent = name;
    });
  }

  function planInfo(value) {
    if (!value || value === '0') {
      return { name: t('req.pkgAny', 'مش متأكد، قولّي إنت'), price: '' };
    }
    var name = pkgName(value);
    if (!name) {
      var card = form ? form.querySelector('.pick-card input[value="' + value + '"]') : null;
      if (card && card.parentElement) {
        var b = card.parentElement.querySelector('b');
        if (b) name = (b.textContent || '').trim();
      }
    }
    var num = cfg('PRICE_' + value);
    var price = num ? [cfg('CURRENCY'), num].filter(Boolean).join(' ') : '';
    return { name: name || ('#' + value), price: price };
  }

  function updateSummary() {
    var info = planInfo(fieldValue('plan'));
    var p = $('#sumPlan'), pr = $('#sumPrice');
    if (p) p.textContent = info.name || '—';
    if (pr) pr.textContent = info.price || '—';
  }

  function buildMessage() {
    var L = {
      head: lang === 'ar' ? 'طلب تعديل سيرة ذاتية — ماركتكس' : 'CV editing request — Marktex',
      name: lang === 'ar' ? 'الاسم' : 'Name',
      wa: lang === 'ar' ? 'واتساب' : 'WhatsApp',
      email: lang === 'ar' ? 'الإيميل' : 'Email',
      role: lang === 'ar' ? 'الوظيفة المستهدفة' : 'Target role',
      country: lang === 'ar' ? 'بلد التقديم' : 'Applying in',
      cvlang: lang === 'ar' ? 'لغة السيرة' : 'CV language',
      plan: lang === 'ar' ? 'الباقة المطلوبة' : 'Requested package',
      ad: lang === 'ar' ? 'إعلان الوظيفة' : 'Job ad',
      cv: lang === 'ar' ? 'نص السيرة' : 'CV text',
      notes: lang === 'ar' ? 'ملاحظات' : 'Notes',
      next: lang === 'ar' ? 'هبعت ملف السيرة في المحادثة بعد الرسالة دي.' : 'I will send the CV file in this chat after this message.',
      steps: lang === 'ar' ? 'الخطوات: تأكيد النطاق والسعر → التسليم خلال' : 'Next: confirm scope and price → delivery within'
    };
    var info = planInfo(fieldValue('plan'));
    var lines = [L.head, ''];
    function add(label, value) { if (value) lines.push(label + ': ' + value); }
    add(L.name, fieldValue('name'));
    add(L.wa, '\u2066' + phoneIntl() + '\u2069');
    add(L.email, fieldValue('email'));
    add(L.role, fieldValue('role'));
    add(L.country, fieldText('country'));
    add(L.cvlang, fieldText('cvlang'));
    add(L.plan, info.name + (info.price ? ' (' + info.price + ')' : ''));
    add(L.ad, fieldValue('ad'));
    add(L.notes, fieldValue('notes'));
    var cv = fieldValue('cv');
    if (cv) {
      lines.push('');
      lines.push(L.cv + ':');
      lines.push(cv.length > 1200 ? cv.slice(0, 1200) + ' …' : cv);
    }
    lines.push('');
    lines.push(L.next);
    var turn = cfg('TURNAROUND');
    if (turn) lines.push(L.steps + ' ' + turn + '.');
    return lines.join('\n');
  }

  function showResult(message) {
    if (!result || !resultText) return;
    updateSummary();
    resultText.value = message;
    var wa = waLink(message);
    var mail = mailLink(lang === 'ar' ? 'طلب تعديل سيرة ذاتية — ماركتكس' : 'CV editing request — Marktex', message);
    var sendWa = $('#sendWa'), sendMail = $('#sendMail');
    if (sendWa) { if (wa) { sendWa.setAttribute('href', wa); sendWa.hidden = false; } else { sendWa.hidden = true; } }
    if (sendMail) { if (mail) { sendMail.setAttribute('href', mail); sendMail.hidden = false; } else { sendMail.hidden = true; } }
    if (notReady) notReady.hidden = !!(wa || mail);
    result.hidden = false;
    if (form) form.hidden = true;
    var aside = $('#summary');
    if (aside) aside.hidden = true;
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = $('#formError');
      var perr = $('#phoneError');
      var missing = !fieldValue('name') || !fieldValue('wa') || !fieldValue('role');
      if (perr) perr.hidden = true;
      if (err) err.hidden = !missing;
      if (!missing && !phoneValid()) {
        if (perr) perr.hidden = false;
        var ph = $('#f-wa');
        if (ph) ph.focus();
        return;
      }
      if (missing) {
        var firstEmpty = ['name', 'wa', 'role'].filter(function (k) { return !fieldValue(k); })[0];
        var el = form.elements[firstEmpty];
        if (el && el.focus) el.focus();
        return;
      }
      showResult(buildMessage());
    });
    form.addEventListener('change', updateSummary);
    form.addEventListener('input', updateSummary);
  }

  var backBtn = $('#backBtn');
  if (backBtn) backBtn.addEventListener('click', function () {
    if (result) result.hidden = true;
    var aside = $('#summary');
    if (aside) aside.hidden = false;
    if (form) { form.hidden = false; form.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });

  var copyBtn = $('#copyBtn');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var text = resultText ? resultText.value : '';
    var done = function () {
      var old = copyBtn.textContent;
      copyBtn.textContent = lang === 'ar' ? 'اتنسخت ✓' : 'Copied ✓';
      setTimeout(function () { copyBtn.textContent = old; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {
        if (resultText) { resultText.focus(); resultText.select(); }
      });
    } else if (resultText) {
      resultText.focus(); resultText.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
    }
  });


  /* ---------------- before / after sample ---------------- */
  function mk(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function heroLine(text) {
    var p = document.createElement('p');
    p.className = 'cv-line';
    String(text).split(/\[\[|\]\]/).forEach(function (part, i) {
      if (!part) return;
      if (i % 2 === 1) p.appendChild(mk('mark', '', part));
      else p.appendChild(document.createTextNode(part));
    });
    return p;
  }

  function renderHeroDoc() {
    var ALL = (typeof HERO_DOC !== 'undefined') ? HERO_DOC : null;
    var host = $('#heroDoc');
    if (!ALL || !host) return;
    var d = ALL[lang] || ALL.ar;
    host.textContent = '';

    var head = mk('div', 'cv-head');
    head.appendChild(mk('span', 'cv-mono', d.initials));
    var id = mk('span', 'cv-id');
    id.appendChild(mk('b', 'cv-name', d.name));
    id.appendChild(mk('span', 'cv-role', d.role));
    head.appendChild(id);
    host.appendChild(head);

    (d.sections || []).forEach(function (sec) {
      var box = mk('div', 'cv-sec');
      box.appendChild(mk('span', 'cv-h', sec.h));
      (sec.lines || []).forEach(function (line) { box.appendChild(heroLine(line)); });
      host.appendChild(box);
    });

    host.appendChild(mk('span', 'scan'));

    var read = $('#heroRead');
    if (read) {
      read.textContent = '';
      (d.read || []).forEach(function (x) {
        var c = mk('span', 'chip ok');
        c.appendChild(mk('i', 'chip-tick', '\u2713'));
        c.appendChild(document.createTextNode(x));
        read.appendChild(c);
      });
    }
  }

  function renderSample() {
    var ALL = (typeof SAMPLE !== 'undefined') ? SAMPLE : null;
    if (!ALL) return;
    var S = ALL[lang] || ALL.ar || ALL;
    var dir = (lang === 'ar') ? 'rtl' : 'ltr';

    var before = $('#baBefore');
    if (before) { before.setAttribute('dir', dir); before.setAttribute('lang', lang); }
    var after = $('#baAfter');
    if (after) { after.setAttribute('dir', dir); after.setAttribute('lang', lang); }
    var pbEl = $('#baBeforeParsed');
    if (pbEl && pbEl.parentElement) pbEl.parentElement.setAttribute('dir', dir);
    var paEl = $('#baAfterParsed');
    if (paEl && paEl.parentElement) paEl.parentElement.setAttribute('dir', dir);

    if (before && S.before) {
      var b = S.before;
      before.textContent = '';
      before.appendChild(mk('p', 'doc-title', b.docTitle));
      before.appendChild(mk('div', 'ba-photo'));
      before.appendChild(mk('p', 'doc-name', b.name));
      (b.meta || []).forEach(function (m) { before.appendChild(mk('p', 'doc-meta', m)); });

      var two = mk('div', 'mess-two');
      var side = mk('div', 'mess-side');
      side.appendChild(mk('p', 'doc-h', b.sideTitle));
      (b.side || []).forEach(function (x) { side.appendChild(mk('p', 'doc-meta', x)); });
      var main = mk('div', 'mess-main');
      main.appendChild(mk('p', 'doc-t', b.block));
      two.appendChild(side);
      two.appendChild(main);
      before.appendChild(two);

      before.appendChild(mk('p', 'doc-h', b.tableTitle));
      var grid = mk('div', 'ba-skill-grid');
      (b.table || []).forEach(function (x) { grid.appendChild(mk('span', '', x)); });
      before.appendChild(grid);

      (b.footer || []).forEach(function (x) { before.appendChild(mk('p', 'doc-meta', x)); });

      var pb = $('#baBeforeParsed');
      if (pb) pb.textContent = b.parsed || '';
    }

    var after = $('#baAfter');
    if (after && S.after) {
      var a = S.after;
      after.textContent = '';
      var head = mk('div', 'clean-head');
      head.appendChild(mk('p', 'doc-name', a.name));
      if (a.fakeTag) head.appendChild(mk('span', 'doc-fake', a.fakeTag));
      after.appendChild(head);
      after.appendChild(mk('p', 'doc-role', a.role));

      (a.sections || []).forEach(function (sec) {
        after.appendChild(mk('p', 'doc-h', sec.title));
        if (sec.type === 'exp' && sec.items) {
          sec.items.forEach(function (it) {
            var line = mk('p', 'doc-t exp-line');
            line.appendChild(mk('strong', '', it.title + ' — ' + it.org));
            line.appendChild(mk('span', 'doc-date', it.period));
            after.appendChild(line);
            if (it.bullets) {
              var ul = mk('ul', 'doc-list');
              it.bullets.forEach(function (x) { ul.appendChild(mk('li', '', x)); });
              after.appendChild(ul);
            }
          });
        } else if (sec.text) {
          after.appendChild(mk('p', 'doc-t', sec.text));
        }
      });

      var pa = $('#baAfterParsed');
      if (pa) pa.textContent = a.parsed || '';
    }
  }

  /* ---------------- package pickers ---------------- */
  $$('[data-pick]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-pick');
      var radio = form ? form.querySelector('input[name="plan"][value="' + value + '"]') : null;
      if (radio) { radio.checked = true; updateSummary(); }
      var target = $('#request');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------------- chrome ---------------- */
  var navToggle = $('#navToggle');
  if (navToggle) navToggle.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  $$('#nav a').forEach(function (a) {
    a.addEventListener('click', function () {
      document.body.classList.remove('nav-open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  var langToggle = $('#langToggle');
  if (langToggle) langToggle.addEventListener('click', function () {
    applyLang(lang === 'ar' ? 'en' : 'ar');
  });

  /* ---------------- boot ---------------- */
  captureOriginals();
  renderSample();
  applyLang(lang, true);
  updateSummary();
})();
