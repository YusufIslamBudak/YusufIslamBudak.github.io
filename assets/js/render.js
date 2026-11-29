// assets/js/render.js
// Pure functions that turn portfolio-data.js into HTML strings.
// Used in the browser (window.PortfolioRender) and by tools/prerender.js (Node),
// so the static HTML that crawlers see and the live page are always identical.
(function (root, factory) {
	if (typeof module === 'object' && module.exports) module.exports = factory();
	else root.PortfolioRender = factory();
})(typeof self !== 'undefined' ? self : this, function () {
	'use strict';

	// Escape text for HTML content / attribute values.
	function h(value) {
		return String(value == null ? '' : value)
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&#39;');
	}

	// global-lang.js writes data-tr / data-en back with innerHTML, so the attribute
	// value must itself be escaped HTML (double escaping) to stay plain text.
	function i18n(tr, en) {
		const t = tr == null ? '' : tr;
		const e = en == null || en === '' ? t : en;
		return ' data-tr="' + h(h(t)) + '" data-en="' + h(h(e)) + '"';
	}

	// Leaf element with bilingual text.
	function t(tag, tr, en, attrs) {
		return '<' + tag + (attrs ? ' ' + attrs : '') + i18n(tr, en) + '>' + h(tr) + '</' + tag + '>';
	}

	function gallery(id, images, headingTr, headingEn) {
		if (!images || !images.length) return '';
		const items = images.map(function (img, i) {
			return '<div class="gallery-item" role="button" tabindex="0" data-gallery="' + h(id) + '" data-index="' + i + '">' +
				'<img src="' + h(img.src) + '" alt="' + h(img.caption) + '" loading="lazy" decoding="async">' +
				t('div', img.caption, img.captionEn, 'class="gallery-caption"') +
				'</div>';
		}).join('');
		return '<div class="expandable-content" id="expand-' + h(id) + '">' +
			'<div class="gallery-heading"><i class="fas fa-camera" aria-hidden="true"></i> ' + t('span', headingTr, headingEn) + '</div>' +
			'<div class="photo-gallery" data-gallery-id="' + h(id) + '">' + items + '</div>' +
			'</div>';
	}

	function expandButton(id) {
		return '<button type="button" class="expand-trigger" data-expand="expand-' + h(id) + '" aria-expanded="false" aria-controls="expand-' + h(id) + '" aria-label="Görselleri göster / Show photos"><i class="fas fa-chevron-down" aria-hidden="true"></i></button>';
	}

	const R = {};

	R.summary = function (p) {
		return (p.summaryPoints || []).map(function (s) { return t('li', s.tr, s.en); }).join('');
	};

	R.skills = function (p) {
		return (p.skills || []).map(function (s) { return '<li><span class="skill-tag">' + h(s) + '</span></li>'; }).join('');
	};

	R.focus = function (p) {
		return (p.currentFocus || []).map(function (f) {
			return '<article class="focus-card">' + t('p', f.tr, f.en) + '</article>';
		}).join('');
	};

	R.heroText = function (p) {
		return '<header>' +
			t('span', p.headline, p.headlineEn, 'class="hero-pill"') +
			'<h1 id="hero-name">' + h(p.displayName || p.name) + '</h1>' +
			t('p', p.intro, p.introEn, 'id="hero-intro" class="hero-intro"') +
			'</header>' +
			t('p', p.bio, p.bioEn, 'id="hero-bio"');
	};

	R.highlights = function (p) {
		return (p.keyFacts || []).map(function (f) {
			return '<article class="focus-card stat-card">' +
				'<strong class="stat-value">' + h(f.value) + '</strong>' +
				t('span', f.label, f.labelEn, 'class="stat-label"') +
				'</article>';
		}).join('');
	};

	R.homeCards = function (p) {
		return (p.articles || []).map(function (a) {
			return '<article class="project-card">' +
				t('span', a.publisher, a.publisherEn, 'class="project-tag"') +
				t('h3', a.title, a.titleEn) +
				t('p', a.description, a.descriptionEn) +
				'<ul class="actions"><li><a class="button" href="' + h(a.url) + '"' + i18n('Detayları Gör', 'View Details') + '>Detayları Gör</a></li></ul>' +
				'</article>';
		}).join('');
	};

	R.articles = function (p) {
		return (p.articles || []).map(function (a, idx) {
			const id = 'article-' + idx;
			const hasImg = a.images && a.images.length;
			const paper = a.paperUrl
				? '<li><a class="button small primary" href="' + h(a.paperUrl) + '" target="_blank" rel="noopener noreferrer"' + i18n(a.paperLabel || 'Bildiriyi Aç', a.paperLabelEn || 'Open Paper') + '>' + h(a.paperLabel || 'Bildiriyi Aç') + '</a></li>'
				: '';
			return '<article class="article-card">' +
				t('span', a.publisher, a.publisherEn, 'class="article-tag"') +
				t('h3', a.title, a.titleEn) +
				t('p', a.description, a.descriptionEn) +
				'<div class="article-footer">' +
				'<span class="date"><i class="fas fa-calendar-week" aria-hidden="true"></i> ' + t('span', a.date, a.dateEn) + '</span>' +
				'<ul class="actions">' + paper +
				'<li><a class="button small" href="' + h(a.url) + '"' + i18n('Proje Detayı', 'Project Details') + '>Proje Detayı</a></li></ul>' +
				'</div>' +
				(hasImg ? expandButton(id) + gallery(id, a.images, 'Araştırma Görselleri', 'Research Gallery') : '') +
				'</article>';
		}).join('');
	};

	R.career = function (p) {
		return (p.careerHistory || []).map(function (c, idx) {
			const id = 'career-' + idx;
			const hasImg = c.images && c.images.length;
			const logo = c.logo
				? '<img src="' + h(c.logo) + '" alt="' + h(c.company) + ' logosu" loading="lazy" decoding="async">'
				: '<div class="career-initial" aria-hidden="true">' + h(c.emoji || '💼') + '</div>';
			const bullets = (c.highlights && c.highlights.length)
				? '<ul class="career-points">' + c.highlights.map(function (b) { return t('li', b.tr, b.en); }).join('') + '</ul>'
				: '';
			const type = c.type === 'education'
				? t('span', 'Eğitim', 'Education', 'class="career-type"')
				: '';
			return '<div class="career-card' + (c.type === 'education' ? ' is-education' : '') + '">' +
				'<div class="career-logo-container"><div class="career-logo">' + logo + '</div></div>' +
				'<div class="career-content">' +
				'<div class="career-header"><div>' +
				t('h3', c.role, c.roleEn, 'class="career-title"') +
				t('p', c.company, c.companyEn, 'class="career-company"') +
				'</div>' + type + '</div>' +
				'<div class="career-meta">' +
				'<span><i class="fas fa-calendar-alt" aria-hidden="true"></i> ' + t('span', c.date, c.dateEn) + '</span>' +
				'<span><i class="fas fa-map-marker-alt" aria-hidden="true"></i> ' + t('span', c.location, c.locationEn) + '</span>' +
				'</div>' +
				t('p', c.description, c.descriptionEn, 'class="career-desc"') +
				bullets +
				(hasImg ? expandButton(id) + gallery(id, c.images, 'Görseller', 'Gallery') : '') +
				'</div></div>';
		}).join('');
	};

	R.certificates = function (p) {
		return (p.certificates || []).map(function (c) {
			const icon = c.logo
				? '<img src="' + h(c.logo) + '" alt="' + h(c.issuer) + ' logosu" loading="lazy" decoding="async" style="width:24px;height:24px;object-fit:contain;vertical-align:middle;">'
				: '<i class="fas fa-certificate" aria-hidden="true"></i>';
			const action = c.urlTr
				? '<a href="' + h(encodeURI(c.urlTr)) + '" class="button fit small cert-url" data-url-tr="' + h(encodeURI(c.urlTr)) + '" data-url-en="' + h(encodeURI(c.urlEn || c.urlTr)) + '" target="_blank" rel="noopener noreferrer"' + i18n('Belgeyi Görüntüle', 'View Certificate') + '>Belgeyi Görüntüle</a>'
				: t('span', 'Belge talep üzerine paylaşılır', 'Available on request', 'class="cert-note"');
			return '<article class="cert-card">' +
				'<div class="cert-header"><div class="cert-icon">' + icon + '</div>' +
				'<div class="cert-meta"><i class="fas fa-calendar-alt" aria-hidden="true"></i> ' + t('span', c.date, c.dateEn) + '</div></div>' +
				t('h3', c.title, c.titleEn, 'class="cert-title"') +
				t('div', c.issuer, c.issuerEn, 'class="cert-issuer"') +
				t('p', c.description, c.descriptionEn, 'class="cert-desc"') +
				'<div style="margin-top:auto;padding-top:1.5rem;">' + action + '</div>' +
				'</article>';
		}).join('');
	};

	R.references = function (p) {
		return (p.references || []).map(function (r) {
			return '<article class="ref-card">' +
				'<div class="ref-header">' + t('span', r.categoryTr, r.categoryEn, 'class="ref-tag"') +
				'<div class="ref-icon"><i class="' + h(r.icon) + '" aria-hidden="true"></i></div></div>' +
				'<h3 class="ref-name">' + h(r.name) + '</h3>' +
				t('div', r.title, r.titleEn, 'class="ref-title"') +
				'<div class="actions"><a href="' + h(r.url) + '" class="button primary fit small" target="_blank" rel="noopener noreferrer">' +
				'<i class="fab fa-linkedin" style="margin-right:6px;" aria-hidden="true"></i> LinkedIn</a></div>' +
				'</article>';
		}).join('');
	};

	R.contact = function (p) {
		return t('p', p.contactText, p.contactTextEn) +
			'<ul class="contact">' +
			'<li class="icon solid fa-envelope"><a href="mailto:' + h(p.email) + '">' + h(p.email) + '</a></li>' +
			'<li class="icon brands fa-github"><a href="' + h(p.githubUrl) + '" target="_blank" rel="noopener noreferrer">' + h(p.githubUrl.replace(/^https:\/\//, '')) + '</a></li>' +
			'<li class="icon brands fa-linkedin-in"><a href="' + h(p.linkedinUrl) + '" target="_blank" rel="noopener noreferrer">' + h(p.linkedinUrl.replace(/^https:\/\/www\./, '').replace(/\/$/, '')) + '</a></li>' +
			'</ul>';
	};

	// Plain, single-column résumé (ozgecmis.html) — semantic, ATS- and print-friendly.
	R.resume = function (p) {
		const jobs = (p.careerHistory || []).filter(function (c) { return c.type !== 'education'; });
		const edu = (p.careerHistory || []).filter(function (c) { return c.type === 'education'; });
		const sec = function (tr, en, body) {
			return '<section class="resume-section">' + t('h2', tr, en) + body + '</section>';
		};
		const item = function (c) {
			const points = (c.highlights || []).map(function (b) { return t('li', b.tr, b.en); }).join('');
			return '<article class="resume-item">' +
				'<div class="resume-item-head">' +
				'<h3>' + t('span', c.role, c.roleEn) + ' <span class="resume-org">— ' + t('span', c.company, c.companyEn) + '</span></h3>' +
				t('span', c.date, c.dateEn, 'class="resume-date"') +
				'</div>' +
				t('p', c.description, c.descriptionEn) +
				(points ? '<ul>' + points + '</ul>' : '') +
				'</article>';
		};
		const contact = '<ul class="resume-contact">' +
			'<li>' + t('span', 'İstanbul, Türkiye', 'Istanbul, Türkiye') + '</li>' +
			'<li><a href="mailto:' + h(p.email) + '">' + h(p.email) + '</a></li>' +
			'<li><a href="' + h(p.linkedinUrl) + '">linkedin.com/in/yusuf-islam-budak</a></li>' +
			'<li><a href="' + h(p.githubUrl) + '">github.com/YusufIslamBudak</a></li>' +
			'<li><a href="https://yusufislambudak.github.io/">yusufislambudak.github.io</a></li>' +
			'</ul>';
		return '<header class="resume-header">' +
			'<h1>' + h(p.displayName || p.name) + '</h1>' +
			t('p', p.headline, p.headlineEn, 'class="resume-headline"') +
			contact +
			'</header>' +
			sec('Profil', 'Profile', t('p', p.bio, p.bioEn)) +
			sec('Deneyim', 'Experience', jobs.map(item).join('')) +
			sec('Eğitim', 'Education', edu.map(item).join('')) +
			sec('Yayınlar ve Araştırma', 'Publications & Research', (p.articles || []).map(function (a) {
				return '<article class="resume-item"><div class="resume-item-head"><h3>' + t('span', a.title, a.titleEn) +
					' <span class="resume-org">— ' + t('span', a.publisher, a.publisherEn) + '</span></h3>' +
					t('span', a.date, a.dateEn, 'class="resume-date"') + '</div>' +
					t('p', a.description, a.descriptionEn) + '</article>';
			}).join('')) +
			sec('Teknik Beceriler', 'Technical Skills', '<ul class="resume-skills">' +
				(p.currentFocus || []).map(function (f) { return t('li', f.tr, f.en); }).join('') + '</ul>') +
			sec('Sertifikalar ve Belgeler', 'Certificates', '<ul class="resume-certs">' +
				(p.certificates || []).map(function (c) {
					return '<li>' + t('span', c.title, c.titleEn) + ' <span class="resume-org">— ' + t('span', c.issuer, c.issuerEn) + ', ' + h(c.date) + '</span></li>';
				}).join('') + '</ul>') +
			sec('Referanslar', 'References', t('p', 'Referans listesi için: yusufislambudak.github.io/referanslar.html', 'For references see: yusufislambudak.github.io/referanslar.html'));
	};

	R.h = h;
	R.i18n = i18n;
	return R;
});
