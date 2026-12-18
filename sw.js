{\rtf1\ansi\ansicpg1252\cocoartf2909
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // InterRadios: keeps the app itself available offline. Radio streams and other sites are never touched.\
const CACHE = 'interradios-v2';\
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];\
self.addEventListener('install', e => \{ e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); \});\
self.addEventListener('activate', e => \{ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); \});\
self.addEventListener('fetch', e => \{\
  const r = e.request;\
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;\
  // network first so a new version shows up at once; the cached copy is used when offline\
  e.respondWith(fetch(r).then(res => \{ if (res.ok) \{ const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); \} return res; \})\
    .catch(() => caches.match(r, \{ignoreSearch: true\}).then(m => m || caches.match('./index.html'))));\
\});\
}