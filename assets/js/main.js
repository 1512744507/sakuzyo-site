/* ==========================================================================
   sakuzyo 介绍站 · 交互脚本
   模块：主题 / 导航 / 滚动效果 / 计数 / 筛选 / 目录
   ========================================================================== */
(function () {
  'use strict';

  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 主题 ---------- */
  const THEME_KEY = 'sakuzyo-theme';

  const readTheme = () => { try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } };
  const writeTheme = v => { try { localStorage.setItem(THEME_KEY, v); } catch (e) { /* ignore */ } };

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0b12' : '#f7f8fc');
  }

  function initTheme() {
    const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    applyTheme(readTheme() || system);

    const btn = $('#themeToggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      writeTheme(next);
    });

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
      if (!readTheme()) applyTheme(e.matches ? 'dark' : 'light');
    });
  }

  /* ---------- 导航 ---------- */
  function initNav() {
    const toggle = $('#navToggle');
    const nav = $('#primaryNav');
    if (!toggle || !nav) return;

    const close = () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '打开菜单');
    };

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    });

    $$('a', nav).forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { close(); toggle.focus(); }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 820) close(); });
  }

  /* ---------- 滚动 UI ---------- */
  function initScrollUI() {
    const header = $('#siteHeader');
    const toTop = $('#toTop');

    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (toTop) toTop.classList.toggle('is-visible', y > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toTop) {
      toTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      });
    }
  }

  /* ---------- 入场动画 ---------- */
  function initReveal() {
    const items = $$('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window) || reduced) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        setTimeout(() => el.classList.add('is-visible'), i * 60);
        io.unobserve(el);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => io.observe(el));

    // Safety net: if the observer has not revealed something that is already in
    // the viewport (tall pages, print, screenshot tooling), reveal it anyway.
    setTimeout(() => {
      $$('.reveal:not(.is-visible)').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-visible');
      });
    }, 500);
  }

  /* ---------- 数字滚动 ---------- */
  function initCounters() {
    const counters = $$('[data-count]');
    if (!counters.length) return;

    const write = (el, val, dec, suffix) => {
      el.textContent = (dec ? val.toFixed(dec) : Math.round(val).toLocaleString('zh-CN')) + suffix;
    };

    const run = el => {
      const target = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || '0', 10);
      const suffix = el.dataset.suffix || '';
      const dur = 1300;
      const t0 = performance.now();
      const frame = now => {
        const p = Math.min((now - t0) / dur, 1);
        write(el, target * (1 - Math.pow(1 - p, 3)), dec, suffix);
        if (p < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(el => write(el, parseFloat(el.dataset.count), parseInt(el.dataset.decimals || '0', 10), el.dataset.suffix || ''));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (reduced) {
          write(el, parseFloat(el.dataset.count), parseInt(el.dataset.decimals || '0', 10), el.dataset.suffix || '');
        } else {
          run(el);
        }
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(el => io.observe(el));
  }

  /* ---------- 导航高亮 ---------- */
  function initScrollSpy() {
    const links = $$('.nav-list a');
    const sections = links
      .map(l => { const id = l.getAttribute('href'); return id && id.startsWith('#') ? $(id) : null; })
      .filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
  }

  /* ---------- 作品筛选 ---------- */
  function initFilter() {
    const bar = $('[data-filter]');
    const grid = $('[data-filter-target]');
    if (!bar || !grid) return;

    const cards = $$('[data-tags]', grid);
    const empty = $('[data-filter-empty]');

    bar.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      const key = btn.dataset.filter;

      $$('.filter-btn', bar).forEach(b => b.classList.toggle('is-active', b === btn));

      let shown = 0;
      cards.forEach(card => {
        const tags = (card.dataset.tags || '').split(' ');
        const hit = key === 'all' || tags.includes(key);
        card.classList.toggle('is-hidden', !hit);
        if (hit) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    });
  }

  /* ---------- 目录高亮（专辑页） ---------- */
  function initToc() {
    const toc = $('[data-toc]');
    if (!toc) return;
    const links = $$('a', toc);
    const targets = links
      .map(a => { const id = a.getAttribute('href'); return id && id.startsWith('#') ? $(id) : null; })
      .filter(Boolean);
    if (!targets.length || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === id));
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    targets.forEach(t => io.observe(t));
  }

  /* ---------- 年份 ---------- */
  function initYear() {
    const el = $('#year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ---------- 启动 ---------- */
  function init() {
    initTheme();
    initNav();
    initScrollUI();
    initReveal();
    initCounters();
    initScrollSpy();
    initFilter();
    initToc();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
