/* ============================================================================
   고담 만세력 — 서비스 워커 v2.4.0 (오프라인 캐시)
   ----------------------------------------------------------------------------
   · 앱 파일을 처음 설치할 때 기기 캐시에 담고, 이후에는 캐시에서만 답한다.
   · 외부 요청·추적 없음 (connect-src 'none').
   ========================================================================== */
'use strict';

var CACHE_NAME = 'godam-manse-free-2.4.0';   /* 2026-12-26 v2.4.0 AI 상담 탭 · 캐릭터 14종 갤러리 · 첫인사/맞춤 요약 · v3 선택 버튼 — ai-chat.js 추가 */
var ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './js/godam-core.v1.5.0.js',
  './js/ai-chat.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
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
