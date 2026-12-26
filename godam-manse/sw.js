/* ============================================================================
   고담 만세력 — 서비스 워커 v2.4.2 (오프라인 캐시)
   ----------------------------------------------------------------------------
   · 앱 파일을 처음 설치할 때 기기 캐시에 담고, 이후에는 캐시에서만 답한다.
   · 외부 요청·추적 없음 (connect-src 'none').
   ========================================================================== */
'use strict';

var CACHE_NAME = 'godam-manse-free-2.4.2';   /* 2026-12-26 v2.4.2 캐릭터 리뉴얼 3인 초상(.jpg 교체) + 🎤 마이크·🔊 읽어 주기 — 캐시 이름으로 확실히 갱신 */
var ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './js/godam-core.v1.5.0.js',
  './js/ai-chat.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/characters/cheongdam.jpg',
  './icons/characters/daon.jpg',
  './icons/characters/jigeon.jpg',
  './icons/characters/haru.jpg',
  './icons/characters/wolha.jpg',
  './icons/characters/seungjin.jpg',
  './icons/characters/yeonmot.jpg',
  './icons/characters/muyeong.jpg',
  './icons/characters/cheongsong.jpg',
  './icons/characters/dallae.jpg',
  './icons/characters/monghae.jpg',
  './icons/characters/pilseung.jpg',
  './icons/characters/saebom.jpg',
  './icons/characters/donbok.jpg',
  './icons/characters/cheongdam.svg',
  './icons/characters/daon.svg',
  './icons/characters/jigeon.svg',
  './icons/characters/haru.svg',
  './icons/characters/wolha.svg',
  './icons/characters/seungjin.svg',
  './icons/characters/yeonmot.svg',
  './icons/characters/muyeong.svg',
  './icons/characters/cheongsong.svg',
  './icons/characters/dallae.svg',
  './icons/characters/monghae.svg',
  './icons/characters/pilseung.svg',
  './icons/characters/saebom.svg',
  './icons/characters/donbok.svg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) { return cache.addAll(ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return caches.match('./index.html');
    })
  );
});
