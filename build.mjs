// Compiles index.src.html (JSX via in-browser Babel) into a self-contained
// index.html with the JSX precompiled to classic-runtime React.createElement
// calls — instant load, no Babel CDN. Run: node build.mjs
import { readFileSync, writeFileSync } from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const Babel = require('@babel/standalone');

let html = readFileSync('index.src.html', 'utf8');

const startTag = '<script type="text/x-jsx" id="app-src">';
const s = html.indexOf(startTag);
if (s < 0) throw new Error('app-src script not found');
const contentStart = s + startTag.length;
const contentEnd = html.indexOf('</script>', contentStart);
const jsx = html.slice(contentStart, contentEnd);

let { code } = Babel.transform(jsx, { presets: [['react', { runtime: 'classic' }]], compact: false });
code = code.replace(/<\/script>/g, '<\\/script>'); // guard against early tag close

// 1) drop the Babel CDN
html = html.replace('<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>\n', '');
// 2) swap the x-jsx source block for the compiled JS (function replacer => no $ interpretation)
const xjsxStart = html.indexOf(startTag);
const xjsxEnd = html.indexOf('</script>', xjsxStart) + '</script>'.length;
const xjsxBlock = html.slice(xjsxStart, xjsxEnd);
html = html.replace(xjsxBlock, () => '<script>\n' + code + '\n</script>');
// 3) remove the bootstrap (compile-in-browser) block — no longer needed
const bootStart = html.indexOf('<script>\n/* Compile the JSX above');
if (bootStart >= 0) {
  const bootEnd = html.indexOf('</script>', bootStart) + '</script>'.length;
  html = html.slice(0, bootStart) + html.slice(bootEnd).replace(/^\s*\n/, '');
}

writeFileSync('index.html', html);
console.log('Built index.html (' + html.length + ' bytes, compiled app ' + code.length + ' bytes)');
