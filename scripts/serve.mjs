import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.eot': 'application/vnd.ms-fontobject' };
const root = process.cwd();

createServer((req, res) => {
	let file = join(root, normalize(decodeURIComponent(new URL(req.url, 'http://localhost').pathname)));
	try {
		if (statSync(file).isDirectory()) {
			file = join(file, 'index.html');
		}
		statSync(file);
	} catch {
		res.writeHead(404).end();
		return;
	}
	res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
	createReadStream(file).pipe(res);
}).listen(12345, 'localhost', () => console.log('Demo on http://localhost:12345/demo/'));
