// global-lang.js — Bilingual toggle system (TR / EN)
// Elements carry data-tr / data-en attributes; call window.applyLanguage() after
// injecting new markup. A "languagechange" event is dispatched on every switch.

(function () {
	function read() {
		try { return localStorage.getItem('lang') === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; }
	}
	function write(value) {
		try { localStorage.setItem('lang', value); } catch (e) { /* storage blocked */ }
	}

	let currentLang = read();

	window.getLanguage = function () { return currentLang; };

	window.applyLanguage = window.updateLanguageDOM = function () {
		document.querySelectorAll('[data-tr]').forEach(function (el) {
			const val = currentLang === 'en' && el.hasAttribute('data-en')
				? el.getAttribute('data-en')
				: el.getAttribute('data-tr');
			if (val !== null && el.innerHTML !== val) el.innerHTML = val;
		});

		const btn = document.getElementById('lang-toggle');
		if (btn) {
			btn.textContent = currentLang === 'tr' ? 'EN' : 'TR';
			btn.setAttribute('aria-label', currentLang === 'tr' ? 'Switch to English' : 'Türkçeye geç');
		}
		document.documentElement.lang = currentLang;
	};

	function boot() {
		const btn = document.getElementById('lang-toggle');
		if (btn) {
			btn.addEventListener('click', function () {
				currentLang = currentLang === 'tr' ? 'en' : 'tr';
				write(currentLang);
				window.applyLanguage();
				document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: currentLang } }));
			});
		}
		window.applyLanguage();
	}

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
	else boot();
})();
