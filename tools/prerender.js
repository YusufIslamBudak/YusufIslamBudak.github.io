#!/usr/bin/env node
// tools/prerender.js — bakes portfolio-data.js into the HTML pages.
//
// Every page contains blocks like
//   <div data-render="career"><!-- render:career --> … <!-- /render:career --></div>
// This script fills the space between the markers with the output of the
// matching function in assets/js/render.js, so the content is present in the
// static HTML (search engines, link previews, no-JS visitors).
//
// Usage:  node tools/prerender.js          rewrite pages
//         node tools/prerender.js --check  exit 1 if any page is out of date
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const render = require(path.join(root, 'assets/js/render.js'));

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'portfolio-data.js'), 'utf8'), sandbox, { filename: 'portfolio-data.js' });
const profile = sandbox.window.portfolioProfile;
if (!profile) {
	console.error('portfolio-data.js did not define window.portfolioProfile');
	process.exit(1);
}

const check = process.argv.includes('--check');
const marker = /<!-- render:([A-Za-z]+) -->[\s\S]*?<!-- \/render:\1 -->/g;
let stale = 0;

for (const file of fs.readdirSync(root).filter((f) => f.endsWith('.html'))) {
	const full = path.join(root, file);
	const before = fs.readFileSync(full, 'utf8');
	const after = before.replace(marker, (whole, name) => {
		if (typeof render[name] !== 'function') {
			console.error(`${file}: unknown render block "${name}"`);
			process.exitCode = 1;
			return whole;
		}
		return `<!-- render:${name} -->${render[name](profile)}<!-- /render:${name} -->`;
	});
	if (after !== before) {
		stale++;
		if (check) console.log(`out of date: ${file}`);
		else {
			fs.writeFileSync(full, after);
			console.log(`prerendered: ${file}`);
		}
	}
}

if (check && stale) process.exit(1);
if (!stale) console.log('all pages up to date');
