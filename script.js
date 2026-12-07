'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const profile = window.CV_PROFILE || {};
const root = document.documentElement;
const themeButton = $('#theme-toggle');
const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>';
const moon = '<path d="M20.8 15.6A9 9 0 0 1 8.4 3.2 9 9 0 1 0 20.8 15.6Z"/>';
function setTheme(theme, persist = false) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-label', theme === 'dark' ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
  themeButton.querySelector('svg').innerHTML = theme === 'dark' ? sun : moon;
  $('meta[name="theme-color"]').content = theme === 'dark' ? '#101312' : '#f5f6f1';
  if (persist) { try { localStorage.setItem('rifki-cv-theme', theme); } catch (_) {} }
}
let stored = null;
try { stored = localStorage.getItem('rifki-cv-theme'); } catch (_) {}
setTheme(stored === 'light' ? 'light' : 'dark');
themeButton.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));
const nav = $('#navigation');
const menuButton = $('#menu-toggle');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
}
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$$('a', nav).forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuButton.focus(); } });
document.addEventListener('click', e => { if (!nav.contains(e.target) && !menuButton.contains(e.target)) setMenu(false); });
$('#print-cv').addEventListener('click', () => window.print());

// Foto, kontak, dan sertifikat diisi hanya bila data nyata tersedia.
if (profile.photo) {
  const photo = $('#profile-photo');
  photo.addEventListener('load', () => { photo.hidden = false; $('#monogram').hidden = true; }, { once: true });
  photo.addEventListener('error', () => { photo.hidden = true; $('#monogram').hidden = false; }, { once: true });
  if (photo.getAttribute('src') !== profile.photo) photo.src = profile.photo;
  if (photo.complete) { photo.hidden = !photo.naturalWidth; $('#monogram').hidden = Boolean(photo.naturalWidth); }
}
function safeUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try { const url = new URL(value); return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null; } catch (_) { return null; }
}
function linkButton(label, href) {
  const a = document.createElement('a');
  a.className = 'button secondary'; a.href = href; a.textContent = label + ' ↗';
  if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  return a;
}
const contact = $('#contact-links');
const contactItems = [];
if (typeof profile.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) contactItems.push(['Email', 'mailto:' + profile.email.trim()]);
for (const [label, key] of [['WhatsApp','whatsapp'],['Instagram','instagram'],['GitHub','github'],['LinkedIn','linkedin']]) {
  const url = safeUrl(profile[key]); if (url) contactItems.push([label, url]);
}
if (contactItems.length) contact.replaceChildren(...contactItems.map(([label, href]) => linkButton(label, href)));
const certs = Array.isArray(profile.certificates) ? profile.certificates.filter(c => c && typeof c.title === 'string' && c.title.trim()) : [];
if (certs.length) {
  const list = $('#certificates-list'); list.className = 'certificates-list'; list.replaceChildren();
  certs.forEach(c => {
    const article = document.createElement('article'); article.className = 'experience-row';
    const icon = document.createElement('span'); icon.className = 'exp-icon'; icon.textContent = '◎'; icon.setAttribute('aria-hidden','true');
    const body = document.createElement('div'); const title = document.createElement('h3'); title.textContent = c.title;
    const sub = document.createElement('p'); sub.textContent = [c.issuer, c.year].filter(Boolean).join(' · ');
    body.append(title,sub); article.append(icon,body);
    const url = safeUrl(c.url); if (url) article.append(linkButton('Lihat sertifikat',url)); list.append(article);
  });
}

const projects = {
  fruit: {"category": "01 / IOT / AGRICULTURE / 2024", "title": "Sistem Penanaman Buah Naga Berbasis IoT", "description": "Proyek sistem penanaman buah naga untuk kebutuhan budidaya off-season.", "points": ["Penerapan IoT pada sistem penanaman buah naga.", "Fokus pada kebutuhan budidaya di luar musim."], "tags": ["IoT", "Pertanian cerdas"], "note": "Proyek akademik berdasarkan CV. Ilustrasi bersifat konseptual, bukan dokumentasi, hasil pengukuran, atau klaim performa."},
  warning: {"category": "02 / IOT / EARLY WARNING / 2024", "title": "Sistem Peringatan Dini Bencana Alam", "description": "Pengembangan sistem peringatan dini bencana alam berbasis IoT menggunakan ESP32.", "points": ["Pengembangan sistem peringatan dini berbasis IoT.", "Penggunaan ESP32 sebagai perangkat dalam proyek."], "tags": ["ESP32", "IoT"], "note": "Proyek akademik berdasarkan CV. Ilustrasi bersifat konseptual, bukan dokumentasi, hasil pengukuran, atau klaim performa."},
  nutrient: {"category": "03 / IOT / COMMUNITY SERVICE / 2025", "title": "Sistem Nutrisi Otomatis Berbasis IoT", "description": "Penerapan dan pendampingan sistem nutrisi otomatis untuk pembenihan hortikultura.", "points": ["Penerapan dan pendampingan sistem nutrisi otomatis berbasis IoT.", "Tujuan kegiatan: meningkatkan produktivitas pembenihan hortikultura.", "Lokasi: Screen House Yayasan Wadah Jalinan Dermawan, Gunungpati, Semarang."], "tags": ["IoT", "Otomasi", "Pengabdian"], "note": "Proyek akademik berdasarkan CV. Ilustrasi bersifat konseptual, bukan dokumentasi, hasil pengukuran, atau klaim performa."},
  antenna: {"category": "04 / RF / ANTENNA DESIGN", "title": "Desain Antena Mikrostrip 2,4 GHz", "description": "Desain antena mikrostrip dengan konfigurasi array 4 × 1 menggunakan CST Studio Suite.", "points": ["Desain antena mikrostrip pada frekuensi 2,4 GHz.", "Konfigurasi array 4 × 1.", "Simulasi desain menggunakan CST Studio Suite."], "tags": ["CST Studio Suite", "2,4 GHz", "Antena"], "note": "Proyek akademik berdasarkan CV. Ilustrasi bersifat konseptual, bukan dokumentasi, hasil pengukuran, atau klaim performa."},
  drive: {"category": "05 / RF / DRIVE TEST", "title": "Analisis Kualitas Jaringan Seluler", "description": "Analisis kualitas jaringan 2G, 3G, dan 4G melalui metode drive test.", "points": ["Analisis kualitas jaringan seluler generasi 2G, 3G, dan 4G.", "Metode drive test menggunakan TEMS Investigation."], "tags": ["TEMS Investigation", "Drive test", "2G / 3G / 4G"], "note": "Proyek akademik berdasarkan CV. Ilustrasi bersifat konseptual, bukan dokumentasi, hasil pengukuran, atau klaim performa."},
  bts: {"category": "06 / RF / NETWORK PLANNING", "title": "Optimasi Perencanaan BTS 4G", "description": "Optimasi perencanaan jaringan BTS 4G menggunakan software Atoll.", "points": ["Perencanaan BTS untuk jaringan 4G.", "Penggunaan Atoll sebagai software perencanaan dan optimasi."], "tags": ["Atoll", "BTS 4G", "RF Planning"], "note": "Proyek akademik berdasarkan CV. Ilustrasi bersifat konseptual, bukan dokumentasi, hasil pengukuran, atau klaim performa."},
  link: {"category": "07 / RF / LINK PLANNING", "title": "Perencanaan Link Ungaran–Karangawen", "description": "Analisis perencanaan link dan pengukuran jarak antara site Ungaran dan Karangawen.", "points": ["Analisis perencanaan link antara dua site.", "Pengukuran jarak site Ungaran dan Karangawen menggunakan Pathloss 5."], "tags": ["Pathloss 5", "Link planning"], "note": "Proyek akademik berdasarkan CV. Ilustrasi bersifat konseptual, bukan dokumentasi, hasil pengukuran, atau klaim performa."},

  routing: {category:'08 / PRAKTIKUM API', title:'Geocoding & Routing', description:'Praktikum pemrograman yang mengeksplorasi penggunaan GraphHopper API untuk mengubah nama lokasi menjadi koordinat dan membaca informasi rute dalam format JSON.', points:['Mengirim HTTP request melalui Python.','Membaca koordinat dari hasil geocoding.','Mempelajari jarak, estimasi waktu perjalanan, serta instruksi rute.','Menangani respons API dan kemungkinan kesalahan.'], tags:['Python','Requests','REST API','GraphHopper','JSON'], note:'Konteks: praktikum dan eksplorasi akademik. Ilustrasi rute pada kartu bersifat skematis, bukan hasil pengukuran aktual.'},
  network: {category:'09 / SIMULASI JARINGAN', title:'Network Simulation', description:'Pembelajaran jaringan melalui Cisco Packet Tracer, dengan simulasi konfigurasi perangkat dan pemeriksaan konektivitas serta layanan jaringan.', points:['Mengenal konfigurasi router dan switch.','Melakukan pengujian konektivitas antarperangkat.','Mempelajari pemeriksaan status dan troubleshooting layanan jaringan.'], tags:['Cisco Packet Tracer','CLI','Networking'], note:'Konteks: tugas praktikum. Diagram pada kartu merupakan ilustrasi konsep, bukan dokumentasi topologi yang diklaim selesai.'},
  portfolio: {category:'10 / VIBE CODING', title:'Personal Digital CV', description:'Website CV berbasis front-end dengan pendekatan AI-assisted development untuk membangun identitas digital pribadi.', points:['HTML5 untuk struktur semantik.','CSS3 untuk layout responsif dan dua pilihan tema.','JavaScript untuk navigasi mobile, filter, modal detail, dan pengaturan profil.','Disiapkan untuk repository GitHub dan hosting Vercel.'], tags:['HTML5','CSS3','JavaScript','Vibe Coding'], note:'Website yang sedang Anda lihat merupakan proyek ini. Publikasi dilakukan setelah data pribadi dan isi CV diverifikasi.'}
};
const filters = $$('.filter');
const cards = $$('.project-card');
filters.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filters.forEach(b => { b.classList.toggle('active',b===button); b.setAttribute('aria-pressed',String(b===button)); });
  let count = 0;
  cards.forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; if (!card.hidden) count++; });
  $('#project-count').textContent = String(count).padStart(2,'0') + ' PROYEK';
}));
const dialog = $('#project-dialog');
let lastTrigger = null;
$$('.project-open').forEach(button => button.addEventListener('click', () => {
  const item = projects[button.dataset.project]; if (!item) return;
  $('#dialog-category').textContent = item.category;
  $('#dialog-title').textContent = item.title;
  $('#dialog-description').textContent = item.description;
  $('#dialog-points').replaceChildren(...item.points.map(point => { const li = document.createElement('li'); li.textContent = point; return li; }));
  $('#dialog-tags').replaceChildren(...item.tags.map(tag => { const span = document.createElement('span'); span.textContent = tag; return span; }));
  $('#dialog-note').textContent = item.note;
  lastTrigger = button; dialog.showModal(); $('#dialog-close').focus();
}));
$('#dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { if (lastTrigger) lastTrigger.focus(); });

// Animasi ringan, tetapi konten tetap tampil apabila observer tidak didukung.
if ('IntersectionObserver' in window) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    root.classList.add('js');
    const items = $$('.section');
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); reveal.unobserve(entry.target); } }), {threshold:0.05});
    items.forEach(item => { item.classList.add('reveal'); reveal.observe(item); });
  }
}
// Keep navigation highlighting in sync, including when returning to the hero.
const trackedSections = $$('.section').filter(section => $(`nav a[href="#${section.id}"]`));
function syncNavigation() {
  const threshold = $('.site-header').getBoundingClientRect().height + 110;
  let current = null;
  for (const section of trackedSections) {
    if (section.getBoundingClientRect().top <= threshold) current = section;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4 && window.scrollY > 0) current = trackedSections[trackedSections.length - 1];
  for (const link of $$('nav a')) {
    if (current && link.getAttribute('href') === '#' + current.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', syncNavigation, {passive:true});
window.addEventListener('resize', syncNavigation);
syncNavigation();
