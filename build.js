// Assemble dist/index.html (un seul fichier, sans dépendance)
const fs = require('fs');
const path = require('path');
const src = (f) => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
let html = src('app.html');
html = html.replace('/*ENGINE*/', () => src('engine.js'))
  .replace('/*I18N*/', () => ['fr', 'en', 'es', 'pt', 'it', 'de', 'el', 'zh', 'ru', 'ar', 'sq', 'uk', 'settings'].filter((l) => fs.existsSync(path.join(__dirname, 'src', 'lang', l + '.js'))).map((l) => src('lang/' + l + '.js')).join('\n'))
  .replace('/*APP*/', () => src('app.js'));
fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist', 'index.html'), html);
console.log('dist/index.html', (html.length / 1024).toFixed(1), 'Ko');
