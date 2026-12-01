// files хавтсанд байгаа хичээлийн файлуудын жагсаалтыг (files/manifest.json) шинэчилнэ.
// Ажиллуулах: node update-files.js
// Дэмжих төрөл: .pdf .docx .pptx .xlsx   — Дэд хавтасны нэр нь сайт дээр бүлгийн нэр болно.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, 'files');
const MAN = path.join(ROOT, 'manifest.json');
const EXT = new Set(['.pdf', '.docx', '.pptx', '.xlsx']);
let old = {};
try { (JSON.parse(fs.readFileSync(MAN, 'utf8')).items || []).forEach(i => old[i.file] = i); } catch (e) {}
const items = [];
(function walk(dir) {
  for (const name of fs.readdirSync(dir).sort((a, b) => a.localeCompare(b, 'mn', { numeric: true }))) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) { walk(full); continue; }
    const ext = path.extname(name).toLowerCase();
    if (!EXT.has(ext) || name.startsWith('~$')) continue;
    const rel = 'files/' + path.relative(ROOT, full).split(path.sep).join('/');
    const parent = path.basename(path.dirname(full));
    const folder = path.dirname(full) === ROOT ? 'Бусад' : parent.replace(/\s+/g, ' ').trim();
    let title = name.slice(0, -ext.length).replace(/_/g, ' ').replace(/\s*\(\d+\)$/, '').replace(/\s+/g, ' ').replace(/\s+([,.])/g, '$1').trim();
    title = title.charAt(0).toUpperCase() + title.slice(1);
    const prev = old[rel];
    items.push({ folder: prev ? prev.folder : folder, title: prev ? prev.title : title, file: rel, size: fs.statSync(full).size });
  }
})(ROOT);
fs.writeFileSync(MAN, JSON.stringify({ updated: new Date().toISOString().slice(0, 10), items }, null, 1));
const byFolder = {};
items.forEach(i => byFolder[i.folder] = (byFolder[i.folder] || 0) + 1);
console.log('files/manifest.json шинэчлэгдлээ: нийт ' + items.length + ' файл');
Object.entries(byFolder).forEach(([f, n]) => console.log('  📁 ' + f + ': ' + n));
