'use strict';
// ---------- menu ----------
function openMenu() {
  sidebar.classList.add('open'); scrim.hidden = false; openBtn.setAttribute('aria-expanded', 'true');
  root.classList.add('menu-open'); main.inert = true;
  sideGroups(GROUP[current]);
  var cur = sidebar.querySelector('.chap[aria-current="true"]'); if (cur) cur.focus();
}
function closeMenu() {
  if (!sidebar.classList.contains('open')) return;
  sidebar.classList.remove('open'); scrim.hidden = true; openBtn.setAttribute('aria-expanded', 'false');
  root.classList.remove('menu-open'); main.inert = false;
  if (sidebar.contains(document.activeElement)) openBtn.focus({ preventScroll: true });
}
// desktop: the menu can shrink to a strip of portraits; the choice is kept in this browser
var sideToggle = document.getElementById('side-toggle');
function setSideMini(on, persist) {
  root.classList.toggle('side-mini', on);
  sideToggle.setAttribute('aria-expanded', on ? 'false' : 'true');
  if (persist) LS.set('fgc-side-mini', on);
}
sideToggle.addEventListener('click', function () { setSideMini(!root.classList.contains('side-mini'), true); });
document.addEventListener('click', function (e) {
  if (!e.target.closest('[data-home]')) return;
  closeMenu(); window.scrollTo({ top: 0, behavior: behavior });
});

// ---------- chapters ----------
var onShow = {};   // chapter id -> function called every time that chapter is shown
var onLang = [];   // functions called after every language switch
function show(id, scroll, keepHash) {
  if (ORDER.indexOf(id) === -1) return;
  current = id;
  var secs = main.querySelectorAll(':scope > section');
  for (var i = 0; i < secs.length; i++) secs[i].classList.toggle('active', secs[i].id === id);
  sidebar.querySelectorAll('.chap').forEach(function (b) {
    b.setAttribute('aria-current', b.getAttribute('data-go') === id ? 'true' : 'false');
  });
  reader.setAttribute('data-group', GROUP[id]); main.setAttribute('data-group', GROUP[id]);
  sideGroups(GROUP[id]);
  mTitle.textContent = tr('chapter.' + id);
  LS.set('fgc-last-chapter', id);
  if (!keepHash) { try { history.replaceState(null, '', '#' + id); } catch (e) {} }
  if (id === 'roster' && !keepHash) { roster.open = null; renderRoster(); }
  if (id === 'punish') renderPunish();   // loads the two fighters it needs the first time it is shown
  if (id === 'matchup') renderMatchup();
  if (onShow[id]) onShow[id]();
  buildIndex();
  closeMenu();
  if (scroll) reader.scrollIntoView({ behavior: behavior, block: 'start' });
}
// sidebar: one group open at a time, so the menu fits the screen; the current chapter stays in view
var sideList = document.getElementById('side-list');
function setGroupOpen(g, on) {
  g.classList.toggle('collapsed', !on);
  var h = g.querySelector('.group-head'); if (h) h.setAttribute('aria-expanded', on ? 'true' : 'false');
}
function sideGroups(active) {
  sidebar.querySelectorAll('.group').forEach(function (g) {
    var on = g.getAttribute('data-group') === active;
    setGroupOpen(g, on); g.classList.toggle('current', on);
  });
  var cur = sidebar.querySelector('.chap[aria-current="true"]');
  if (!cur) return;
  var s = sideList.getBoundingClientRect(), c = cur.getBoundingClientRect();
  if (c.top < s.top + 8 || c.bottom > s.bottom - 8) sideList.scrollTop += c.top - s.top - s.height / 3;
}
sidebar.querySelectorAll('.group-head').forEach(function (h) {
  h.setAttribute('role', 'button'); h.setAttribute('tabindex', '0'); h.setAttribute('aria-expanded', 'true');
  function flip() {
    var g = h.parentNode, mini = root.classList.contains('side-mini') && !sidebar.classList.contains('open');
    var on = mini || g.classList.contains('collapsed');
    if (mini) setSideMini(false, true);
    sidebar.querySelectorAll('.group').forEach(function (o) { setGroupOpen(o, o === g && on); });
  }
  h.addEventListener('click', flip);
  h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
});
function resolveTarget(hash) {
  if (!hash) return null;
  return (lang === 'pt' && document.getElementById(hash + '-pt')) || document.getElementById(hash) ||
    document.getElementById(hash.replace(/-pt$/, ''));
}

// ---------- language ----------
function setLang(l, persist) {
  lang = l === 'pt' ? 'pt' : 'en';
  root.setAttribute('data-lang', lang);
  root.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-lang-set]').forEach(function (b) {
    b.setAttribute('aria-pressed', b.getAttribute('data-lang-set') === lang ? 'true' : 'false');
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function (i) {
    i.setAttribute('placeholder', tr(i.getAttribute('data-i18n-ph')));
  });
  document.querySelectorAll('[data-i18n-text]').forEach(function (i) {
    i.textContent = tr(i.getAttribute('data-i18n-text'));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (i) {
    i.setAttribute('aria-label', tr(i.getAttribute('data-i18n-aria')));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(function (i) {
    i.setAttribute('title', tr(i.getAttribute('data-i18n-title')));
  });
  if (mTitle) mTitle.textContent = tr('chapter.' + current);
  placeWidgets();
  onLang.forEach(function (f) { try { f(); } catch (e) {} });
  buildIndex();
  if (persist) LS.set('fgc-lang', lang);
  renderChart();
  if (dg.el) drawGauge();
  if (glossaryInput) runGlossarySearch();
  if (rangeEls.input) drawRange();
}

// ---------- pick up where you left off (this browser only) ----------
function resumeHeads(id) {
  var box = document.querySelector('#' + id + ' > .l-' + lang);
  if (!box) return [];
  return Array.prototype.filter.call(box.querySelectorAll('h3'), function (h) { return !h.closest('.widget, .toc, details, [hidden]'); });
}
var resumeTimer = null;
function saveSpot() {
  if (!current || reader.getBoundingClientRect().top > window.innerHeight * 0.5) return;   // still on the cover
  var spot = { c: current, h: -1, ch: null };
  if (current === 'roster' && roster.open) spot.ch = roster.open;
  else resumeHeads(current).forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) spot.h = i; });
  LS.set('fgc-last-spot', spot);
}
window.addEventListener('scroll', function () {
  if (resumeTimer) clearTimeout(resumeTimer);
  resumeTimer = setTimeout(function () { resumeTimer = null; saveSpot(); renderResume(); }, 400);
}, { passive: true });
function renderResume() {
  var b = document.querySelector('[data-resume]'); if (!b) return;
  var s = LS.get('fgc-last-spot');
  if (!s || ORDER.indexOf(s.c) === -1 || (s.c === 'intro' && s.h < 1)) { b.hidden = true; return; }
  var t = tr('chapter.' + s.c);
  if (s.ch && ROSTER[s.ch]) t += ' · ' + ROSTER[s.ch].name;
  else if (s.h >= 0) { var h = resumeHeads(s.c)[s.h]; if (h) t += ' · ' + h.textContent.replace(/\s+/g, ' ').trim(); }
  b.querySelector('.resume-t').textContent = t;
  b.hidden = false;
}
document.addEventListener('click', function (e) {
  if (!e.target.closest('[data-resume]')) return;
  var s = LS.get('fgc-last-spot'); if (!s) return;
  if (s.ch && ROSTER[s.ch]) { openChar(s.ch); return; }
  var h;
  show(s.c, false);
  h = resumeHeads(s.c)[s.h];
  (h || reader).scrollIntoView({ behavior: behavior, block: 'start' });
});
onLang.push(renderResume);

// ---------- page index and reading progress ----------
var onpage = document.getElementById('onpage'), onpageList = document.getElementById('onpage-list'), onpagePct = document.getElementById('onpage-pct');
var progressBar = document.getElementById('progress');
var wideIndex = window.matchMedia('(min-width: 1240px)');
var indexHeads = [];
function buildIndex() {
  indexHeads = resumeHeads(current);
  var on = indexHeads.length > 2;
  onpage.hidden = !on; reader.classList.toggle('has-index', on);
  onpage.classList.toggle('dup', !!document.querySelector('#' + current + ' > .l-' + lang + ' .toc'));   // narrow screens: the chapter has its own contents box
  onpageList.innerHTML = '';
  if (on) indexHeads.forEach(function (h, i) {
    var a = document.createElement('a'), li = document.createElement('li'), t = h.cloneNode(true);
    t.querySelectorAll('.sf6-tag').forEach(function (x) { x.remove(); });
    a.href = '#' + (h.id || current); a.setAttribute('data-index', i); a.textContent = t.textContent.replace(/\s+/g, ' ').trim();
    li.appendChild(a); onpageList.appendChild(li);
  });
  onpage.open = wideIndex.matches;
  trackReading();
}
wideIndex.addEventListener('change', function () { onpage.open = wideIndex.matches; });
onpageList.addEventListener('click', function (e) {
  var a = e.target.closest('[data-index]'); if (!a) return;
  e.preventDefault(); e.stopPropagation();
  if (!wideIndex.matches) onpage.open = false;
  var h = indexHeads[+a.getAttribute('data-index')]; if (h) h.scrollIntoView({ behavior: behavior, block: 'start' });
});
var trackFrame = 0;
function trackReading() {
  trackFrame = 0;
  var r = main.getBoundingClientRect(), span = r.height - window.innerHeight, p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : (r.bottom <= window.innerHeight ? 1 : 0);
  progressBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
  onpagePct.textContent = Math.round(p * 100) + '%';
  if (onpage.hidden) return;
  var at = 0;
  indexHeads.forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) at = i; });
  if (p === 1) at = indexHeads.length - 1;
  var links = onpageList.querySelectorAll('a');
  for (var i = 0; i < links.length; i++) {
    if (i === at && links[i].getAttribute('aria-current') !== 'true') {
      links[i].setAttribute('aria-current', 'true');
      if (wideIndex.matches) { var b = onpageList, o = links[i].offsetTop - b.offsetTop; if (o < b.scrollTop + 40 || o > b.scrollTop + b.clientHeight - 60) b.scrollTop = o - b.clientHeight / 2; }
    } else if (i !== at) links[i].removeAttribute('aria-current');
  }
}
function queueTrack() { if (!trackFrame) trackFrame = requestAnimationFrame(trackReading); }
window.addEventListener('scroll', queueTrack, { passive: true });
window.addEventListener('resize', queueTrack);
window.addEventListener('pagehide', saveSpot);
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') saveSpot(); });
