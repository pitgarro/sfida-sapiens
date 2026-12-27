// Permette di giocare senza internet. Cambia il numero di versione a ogni aggiornamento.
const CACHE = 'sfida-v1';
const FILE = [
  "./",
  "astronauta.webp",
  "cammello.webp",
  "cervo.webp",
  "granchio.webp",
  "home.jpg",
  "icona-192.png",
  "icona-512.png",
  "index.html",
  "manifest.json",
  "professore.webp",
  "salamandra.webp",
  "sfondo0.jpg",
  "sfondo1.jpg",
  "sfondo2.jpg",
  "sfondo3.jpg",
  "sfondo4.jpg",
  "sfondo5.jpg",
  "skin0.webp",
  "skin1.webp",
  "skin2.webp",
  "skin3.webp",
  "stambecco.webp"
];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));
