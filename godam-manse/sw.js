/* ============================================================================
   사주담 — 서비스 워커 v3.0.9 (오프라인 캐시)
   ----------------------------------------------------------------------------
   · 앱 파일을 처음 설치할 때 기기 캐시에 담고, 이후에는 캐시에서만 답한다.
   · GET 요청만 캐시한다 — AI 상담의 POST(Worker)는 그대로 통과,
     그 밖의 외부 요청·추적 없음.
   · v3.0.9: 로고 서체 교체(고운바탕 Bold) · 앱 아이콘·og-share.png 캐시 목록에 ?v=309 주소 반영 ·
     캐시 조회는 ignoreSearch(같은 파일의 ?v= 쿼리 차이를 무시)로 안전하게 찾는다.
   ========================================================================== */
'use strict';

var CACHE_NAME = 'godam-manse-free-3.0.9';   /* 2027-01-01 v3.0.9 사주담 — 공식 로고 가로 서체 교체(먹빛 붓글씨 1 → 고운바탕 Bold #1E1E1E) · 앱 아이콘·og-share.png ?v=309 캐시 갱신 · UI·기능·테마는 v3.0.8 그대로 */
var ASSETS = [
  './',
  './index.html',
  './styles.css?v=309',
  './app.js?v=309',
  './js/godam-core.v1.5.0.js?v=309',
  './js/ai-chat.js?v=309',
  './js/tarot-minor.js?v=309',
  './js/tarot.js?v=309',
  './js/godam-career.js?v=309',
  './js/kakao-auth.js?v=309',
  './manifest.webmanifest',
  './icons/logo-lockup.png',
  './icons/seal-mark.png',
  './icons/icon-192.png?v=309',
  './icons/icon-512.png?v=309',
  './icons/icon-180.png?v=309',
  './icons/icon-maskable-512.png?v=309',
  './icons/favicon-64.png?v=309',
  './icons/og-share.png?v=309',
  './icons/home/manse_card_bg.jpg',
  './icons/home/reading_card_bg.jpg',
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
  './icons/tarot/21_world.jpg',
  './icons/tarot/minor/w01_ace.jpg',
  './icons/tarot/minor/w02.jpg',
  './icons/tarot/minor/w03.jpg',
  './icons/tarot/minor/w04.jpg',
  './icons/tarot/minor/w05.jpg',
  './icons/tarot/minor/w06.jpg',
  './icons/tarot/minor/w07.jpg',
  './icons/tarot/minor/w08.jpg',
  './icons/tarot/minor/w09.jpg',
  './icons/tarot/minor/w10.jpg',
  './icons/tarot/minor/w11_page.jpg',
  './icons/tarot/minor/w12_knight.jpg',
  './icons/tarot/minor/w13_queen.jpg',
  './icons/tarot/minor/w14_king.jpg',
  './icons/tarot/minor/c01_ace.jpg',
  './icons/tarot/minor/c02.jpg',
  './icons/tarot/minor/c03.jpg',
  './icons/tarot/minor/c04.jpg',
  './icons/tarot/minor/c05.jpg',
  './icons/tarot/minor/c06.jpg',
  './icons/tarot/minor/c07.jpg',
  './icons/tarot/minor/c08.jpg',
  './icons/tarot/minor/c09.jpg',
  './icons/tarot/minor/c10.jpg',
  './icons/tarot/minor/c11_page.jpg',
  './icons/tarot/minor/c12_knight.jpg',
  './icons/tarot/minor/c13_queen.jpg',
  './icons/tarot/minor/c14_king.jpg',
  './icons/tarot/minor/s01_ace.jpg',
  './icons/tarot/minor/s02.jpg',
  './icons/tarot/minor/s03.jpg',
  './icons/tarot/minor/s04.jpg',
  './icons/tarot/minor/s05.jpg',
  './icons/tarot/minor/s06.jpg',
  './icons/tarot/minor/s07.jpg',
  './icons/tarot/minor/s08.jpg',
  './icons/tarot/minor/s09.jpg',
  './icons/tarot/minor/s10.jpg',
  './icons/tarot/minor/s11_page.jpg',
  './icons/tarot/minor/s12_knight.jpg',
  './icons/tarot/minor/s13_queen.jpg',
  './icons/tarot/minor/s14_king.jpg',
  './icons/tarot/minor/p01_ace.jpg',
  './icons/tarot/minor/p02.jpg',
  './icons/tarot/minor/p03.jpg',
  './icons/tarot/minor/p04.jpg',
  './icons/tarot/minor/p05.jpg',
  './icons/tarot/minor/p06.jpg',
  './icons/tarot/minor/p07.jpg',
  './icons/tarot/minor/p08.jpg',
  './icons/tarot/minor/p09.jpg',
  './icons/tarot/minor/p10.jpg',
  './icons/tarot/minor/p11_page.jpg',
  './icons/tarot/minor/p12_knight.jpg',
  './icons/tarot/minor/p13_queen.jpg',
  './icons/tarot/minor/p14_king.jpg',
  './icons/tarot/minor_sheets/w_sheet.jpg',
  './icons/tarot/minor_sheets/c_sheet.jpg',
  './icons/tarot/minor_sheets/s_sheet.jpg',
  './icons/tarot/minor_sheets/p_sheet.jpg'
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
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return caches.match('./index.html');
    })
  );
});
