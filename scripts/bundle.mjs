import { copyFileSync, globSync, readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { minify } from 'html-minifier-terser';

const read = (file) => readFileSync(file, 'utf8').replace(/^\uFEFF/, '');

const quote = (html) =>
	html
		.split(/^/m)
		.map((line) => `"${line.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/"/g, '\\"')}"`)
		.join(' +\n    ') || '""';

const templates = [];
for (const file of globSync('**/*.html', { cwd: 'ts' }).sort()) {
	const html = await minify(read(`ts/${file}`), {
		collapseBooleanAttributes: true,
		collapseWhitespace: true,
		removeComments: true,
		removeRedundantAttributes: true,
		removeScriptTypeAttributes: true,
		removeStyleLinkTypeAttributes: true,
	});
	templates.push(`\n  $templateCache.put('lui/templates/${file}',\n    ${quote(html)}\n  );\n`);
}
const templateModule = `angular.module('lui').run(['$templateCache', function($templateCache) {\n  'use strict';\n${templates.join('\n')}\n}]);\n`;

const sources = [read('.temp/lucca-ui-ts.js'), templateModule, ...globSync('js/**/*.js').sort().map(read)];
writeFileSync('dist/lucca-ui.js', sources.join(';'));
copyFileSync('.temp/lucca-ui-ts.d.ts', 'dist/lucca-ui.d.ts');

for (const file of ['dist/lucca-ui.js', 'node_modules/iban/iban.js', 'node_modules/@cgross/angular-notify/dist/angular-notify.min.js', 'node_modules/ui-cropper/compile/minified/ui-cropper.js']) {
	copyFileSync(file, `demo/libs/${basename(file)}`);
}
