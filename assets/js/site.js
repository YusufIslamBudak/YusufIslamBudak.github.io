// assets/js/site.js — shared behaviour for every page.
// Load order: portfolio-data.js → render.js → global-lang.js → site.js
(function () {
	'use strict';

	const profile = window.portfolioProfile;
	const R = window.PortfolioRender;
	const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	function storage(key, value) {
		try {
			if (value === undefined) return localStorage.getItem(key);
			localStorage.setItem(key, value);
		} catch (e) { /* private mode / blocked storage */ }
		return null;
	}

	function currentLang() {
		return storage('lang') === 'en' ? 'en' : 'tr';
	}

	// ── 1. Data-driven blocks ([data-render="name"]) ─────────────────────────
	// The HTML already contains a prerendered copy (tools/prerender.js); rendering
	// again keeps the page correct even if the prerender step was forgotten.
	if (profile && R) {
		document.querySelectorAll('[data-render]').forEach(function (el) {
			const fn = R[el.getAttribute('data-render')];
			if (typeof fn === 'function') el.innerHTML = fn(profile);
		});
	}
	if (window.applyLanguage) window.applyLanguage();

	// ── 2. Theme toggle (initial theme is applied by the inline <head> snippet) ──
	const themeToggle = document.getElementById('theme-toggle');
	function syncThemeIcon() {
		if (!themeToggle) return;
		const dark = document.documentElement.getAttribute('data-theme') === 'dark';
		themeToggle.classList.toggle('fa-sun', dark);
		themeToggle.classList.toggle('fa-moon', !dark);
		themeToggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
	}
	if (themeToggle) {
		syncThemeIcon();
		themeToggle.addEventListener('click', function () {
			const dark = document.documentElement.getAttribute('data-theme') === 'dark';
			if (dark) document.documentElement.removeAttribute('data-theme');
			else document.documentElement.setAttribute('data-theme', 'dark');
			storage('theme', dark ? 'light' : 'dark');
			syncThemeIcon();
		});
	}

	// ── 3. Language-dependent links (CV + certificate PDFs) ───────────────────
	function syncLangLinks() {
		const en = currentLang() === 'en';
		document.querySelectorAll('a[data-url-tr]').forEach(function (a) {
			const url = en ? a.getAttribute('data-url-en') : a.getAttribute('data-url-tr');
			if (url) a.href = url;
		});
	}
	syncLangLinks();
	document.addEventListener('languagechange', syncLangLinks);

	// CV menu (<details>): close on outside click, Escape or after choosing a file.
	const cvMenus = document.querySelectorAll('details.cv-menu');
	document.addEventListener('click', function (e) {
		cvMenus.forEach(function (d) {
			if (d.open && (!d.contains(e.target) || e.target.closest('.cv-options a'))) d.open = false;
		});
	});
	document.addEventListener('keydown', function (e) {
		if (e.key !== 'Escape') return;
		cvMenus.forEach(function (d) {
			if (d.open) { d.open = false; d.querySelector('summary').focus(); }
		});
	});

	// Print button on the résumé page.
	document.querySelectorAll('[data-print]').forEach(function (btn) {
		btn.addEventListener('click', function () { window.print(); });
	});

	// ── 4. Expandable galleries & project accordions ─────────────────────────
	function toggleExpand(btn) {
		const target = document.getElementById(btn.getAttribute('data-expand'));
		if (!target) return;
		const open = target.classList.toggle('open');
		btn.classList.toggle('active', open);
		btn.setAttribute('aria-expanded', open ? 'true' : 'false');
	}

	function toggleProject(id, forceOpen) {
		const project = document.getElementById(id);
		if (!project) return;
		const body = project.querySelector('.featured-body');
		const header = project.querySelector('.featured-header');
		const open = forceOpen || !project.classList.contains('expanded');
		project.classList.toggle('expanded', open);
		if (body) body.classList.toggle('expanded', open);
		if (header) header.setAttribute('aria-expanded', open ? 'true' : 'false');
		if (forceOpen) {
			setTimeout(function () {
				project.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
			}, 150);
		}
	}
	window.toggleProject = toggleProject;

	// ── 5. Lightbox ──────────────────────────────────────────────────────────
	const overlay = document.createElement('div');
	overlay.className = 'lightbox-overlay';
	overlay.setAttribute('role', 'dialog');
	overlay.setAttribute('aria-modal', 'true');
	overlay.setAttribute('aria-label', 'Görsel / Image');
	overlay.innerHTML =
		'<button type="button" class="lightbox-close" aria-label="Kapat / Close"><i class="fas fa-times" aria-hidden="true"></i></button>' +
		'<button type="button" class="lightbox-nav prev" aria-label="Önceki / Previous"><i class="fas fa-chevron-left" aria-hidden="true"></i></button>' +
		'<button type="button" class="lightbox-nav next" aria-label="Sonraki / Next"><i class="fas fa-chevron-right" aria-hidden="true"></i></button>' +
		'<img alt="">' +
		'<div class="lightbox-caption"></div>';
	document.body.appendChild(overlay);

	let items = [];
	let index = 0;
	let lastFocus = null;

	function show() {
		const item = items[index];
		if (!item) return;
		const img = overlay.querySelector('img');
		img.src = item.src;
		img.alt = item.caption;
		overlay.querySelector('.lightbox-caption').textContent = item.caption;
		const multi = items.length > 1;
		overlay.querySelector('.prev').hidden = !multi;
		overlay.querySelector('.next').hidden = !multi;
	}
	function openLightbox(galleryId, i) {
		const gallery = document.querySelector('[data-gallery-id="' + galleryId + '"]');
		if (!gallery) return;
		items = Array.prototype.map.call(gallery.querySelectorAll('.gallery-item'), function (el) {
			const img = el.querySelector('img');
			const cap = el.querySelector('.gallery-caption');
			return { src: img ? img.currentSrc || img.src : '', caption: cap ? cap.textContent.trim() : '' };
		});
		index = i || 0;
		lastFocus = document.activeElement;
		show();
		overlay.classList.add('active');
		document.body.style.overflow = 'hidden';
		overlay.querySelector('.lightbox-close').focus();
	}
	function closeLightbox() {
		overlay.classList.remove('active');
		document.body.style.overflow = '';
		if (lastFocus && lastFocus.focus) lastFocus.focus();
	}
	function nav(dir) {
		if (!items.length) return;
		index = (index + dir + items.length) % items.length;
		show();
	}
	window.openLightbox = openLightbox;
	window.closeLightbox = closeLightbox;
	window.navLightbox = nav;

	overlay.addEventListener('click', function (e) {
		if (e.target === overlay || e.target.closest('.lightbox-close')) closeLightbox();
		else if (e.target.closest('.prev')) nav(-1);
		else if (e.target.closest('.next')) nav(1);
	});

	// ── 6. Delegated click / keyboard handling ───────────────────────────────
	function activate(target, e) {
		const expandBtn = target.closest('[data-expand]');
		if (expandBtn) { e.stopPropagation(); toggleExpand(expandBtn); return true; }
		const galleryItem = target.closest('.gallery-item[data-gallery]');
		if (galleryItem) {
			openLightbox(galleryItem.getAttribute('data-gallery'), parseInt(galleryItem.getAttribute('data-index'), 10) || 0);
			return true;
		}
		const header = target.closest('.featured-header');
		if (header && !target.closest('a, button:not(.featured-header)')) {
			const project = header.closest('.featured-project');
			if (project && project.id) { toggleProject(project.id); return true; }
		}
		return false;
	}
	document.addEventListener('click', function (e) { activate(e.target, e); });
	document.addEventListener('keydown', function (e) {
		if (overlay.classList.contains('active')) {
			if (e.key === 'Escape') closeLightbox();
			else if (e.key === 'ArrowLeft') nav(-1);
			else if (e.key === 'ArrowRight') nav(1);
			return;
		}
		if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"]')) {
			if (activate(e.target, e)) e.preventDefault();
		}
	});

	// Make accordion headers keyboard accessible.
	document.querySelectorAll('.featured-project .featured-header').forEach(function (header) {
		header.setAttribute('role', 'button');
		header.setAttribute('tabindex', '0');
		header.setAttribute('aria-expanded', 'false');
	});

	// Deep link: projeler.html#gps-tubitak opens and scrolls to that project.
	function openFromHash() {
		const id = decodeURIComponent(window.location.hash.slice(1));
		const target = id && document.getElementById(id);
		if (target && target.classList.contains('featured-project')) toggleProject(id, true);
	}
	openFromHash();
	window.addEventListener('hashchange', openFromHash);

	// ── 7. Scroll reveal ─────────────────────────────────────────────────────
	const revealSelector = 'section, .project-card, .focus-card, .article-card, .career-card, .cert-card, .ref-card, .featured-project, .profile-card';
	const revealEls = document.querySelectorAll(revealSelector);
	if (reduceMotion || !('IntersectionObserver' in window)) {
		revealEls.forEach(function (el) { el.classList.add('reveal', 'active'); });
	} else {
		const observer = new IntersectionObserver(function (entries, obs) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add('active');
					obs.unobserve(entry.target);
				}
			});
		}, { threshold: 0.08 });
		revealEls.forEach(function (el, i) {
			el.classList.add('reveal');
			if (!el.matches('section')) el.style.transitionDelay = (i % 4) * 0.08 + 's';
			observer.observe(el);
		});
	}
	const banner = document.getElementById('banner');
	if (banner) banner.classList.add('active');
})();
