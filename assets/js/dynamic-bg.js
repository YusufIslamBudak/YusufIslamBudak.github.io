// assets/js/dynamic-bg.js — subtle particle network behind the page.
(function () {
	if (document.getElementById('dynamic-bg-canvas')) return; // guard against double inclusion
	if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	const canvas = document.createElement('canvas');
	canvas.id = 'dynamic-bg-canvas';
	canvas.setAttribute('aria-hidden', 'true');
	Object.assign(canvas.style, {
		position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
		zIndex: -1, pointerEvents: 'none', opacity: 0.4
	});
	document.body.prepend(canvas);

	const ctx = canvas.getContext('2d');
	const LINK = 150;
	let width = 0, height = 0, particles = [], rafId = null;

	function resize() {
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		width = window.innerWidth;
		height = window.innerHeight;
		canvas.width = width * dpr;
		canvas.height = height * dpr;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		const target = Math.round(Math.min(width / 15, 60));
		while (particles.length < target) particles.push(makeParticle());
		particles.length = target;
	}

	function makeParticle() {
		return {
			x: Math.random() * (width || window.innerWidth),
			y: Math.random() * (height || window.innerHeight),
			vx: (Math.random() - 0.5) * 0.5,
			vy: (Math.random() - 0.5) * 0.5,
			r: Math.random() * 2 + 1,
			a: Math.random() * 0.5 + 0.1
		};
	}

	function frame() {
		const base = document.documentElement.getAttribute('data-theme') === 'dark' ? 'rgba(88, 166, 255,' : 'rgba(31, 111, 235,';
		ctx.clearRect(0, 0, width, height);
		ctx.lineWidth = 1;
		for (let i = 0; i < particles.length; i++) {
			const p = particles[i];
			for (let j = i + 1; j < particles.length; j++) {
				const q = particles[j];
				const dx = p.x - q.x, dy = p.y - q.y;
				const d2 = dx * dx + dy * dy;
				if (d2 < LINK * LINK) {
					ctx.strokeStyle = base + (1 - Math.sqrt(d2) / LINK) * 0.2 + ')';
					ctx.beginPath();
					ctx.moveTo(p.x, p.y);
					ctx.lineTo(q.x, q.y);
					ctx.stroke();
				}
			}
		}
		for (let i = 0; i < particles.length; i++) {
			const p = particles[i];
			p.x += p.vx; p.y += p.vy;
			if (p.x < 0 || p.x > width) p.vx *= -1;
			if (p.y < 0 || p.y > height) p.vy *= -1;
			ctx.fillStyle = base + p.a + ')';
			ctx.beginPath();
			ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
			ctx.fill();
		}
		rafId = requestAnimationFrame(frame);
	}

	let resizeTimer;
	window.addEventListener('resize', function () {
		clearTimeout(resizeTimer);
		resizeTimer = setTimeout(resize, 150);
	});
	document.addEventListener('visibilitychange', function () {
		if (document.hidden) { cancelAnimationFrame(rafId); rafId = null; }
		else if (!rafId) rafId = requestAnimationFrame(frame);
	});

	resize();
	rafId = requestAnimationFrame(frame);
})();
