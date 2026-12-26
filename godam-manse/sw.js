/* ============================================================================
   고담 만세력 — 서비스 워커 v2.5.0 (오프라인 캐시)
   ----------------------------------------------------------------------------
   · 앱 파일을 처음 설치할 때 기기 캐시에 담고, 이후에는 캐시에서만 답한다.
   · 외부 요청·추적 없음 (connect-src 'none').
   ========================================================================== */
'use strict';

var CACHE_NAME = 'godam-manse-free-2.5.0';   /* 2026-12-26 v2.5.0 고담 타로 탭(메이저 22장 + 뒷면 · js/tarot.js) — 캐시 이름으로 확실히 갱신 */
var ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './js/godam-core.v1.5.0.js',
  './js/ai-chat.js',
  './js/tarot.js',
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
  './icons/characters/donbok.svg',
  './icons/tarot/back.jpg',
  './icons/tarot/00_fool.jpg',
  './icons/tarot/01_magician.jpg',
  './icons/tarot/02_high_priestess.jpg',
  './icons/tarot/03_empress.jpg',
  './icons/tarot/04_emperor.jpg',
  './icons/tarot/05_hierophant.jpg',
  './icons/tarot/06_lovers.jpg',
  './icons/tarot/07_chariot.jpg',
  './icons/tarot/08_strength.jpg',
  './icons/tarot/09_hermit.jpg',
  './icons/tarot/10_wheel.jpg',
  './icons/tarot/11_justice.jpg',
  './icons/tarot/12_hanged_man.jpg',
  './icons/tarot/13_death.jpg',
  './icons/tarot/14_temperance.jpg',
  './icons/tarot/15_devil.jpg',
  './icons/tarot/16_tower.jpg',
  './icons/tarot/17_star.jpg',
  './icons/tarot/18_moon.jpg',
  './icons/tarot/19_sun.jpg',
  './icons/tarot/20_judgement.jpg',
  './icons/tarot/21_world.jpg'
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
