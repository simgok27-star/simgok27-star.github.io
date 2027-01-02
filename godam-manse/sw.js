/* ============================================================================
   사주담 — 서비스 워커 v3.1.6 (오프라인 캐시)
   ----------------------------------------------------------------------------
   · 앱 파일을 처음 설치할 때 기기 캐시에 담고, 이후에는 캐시에서만 답한다.
   · GET 요청만 캐시한다 — AI 상담의 POST(Worker)는 그대로 통과,
     그 밖의 외부 요청·추적 없음.
   · v3.1.6: 금백수청(金白水淸) 4칸 예외(core v3.1.6) — 辛酉·辛戌·癸酉·癸戌 월령이면서 金·水 세력 중심·木·火가 격을 깨뜨리지 않는 원국은
     한난조습 火 1차 필요 대신 원국이 깨지지 않는 金·水를 용신·희신, 木·火를 기신으로 확정 — core·app.js·styles.css 내용이 바뀌어 캐시 이름을 3.1.6 으로 올린다.
   · v3.1.5: 용신 분석 틀 재설계(core v3.1.5) — 절기 한난조습 → 월령 조후(120칸 감사) → 억부 병합 → 지지 통근 → 합국 기신 가드 ·
     화면에 주용신 + 함께 쓰는 기운 · 지지 통근 · 병합 근거 · 합국 기신 가드 단락 추가 — app.js·core 내용이 바뀌어 캐시 이름을 3.1.5 로 올린다.
   · v3.1.4: 로그아웃하면 화면의 이름·대표 사주 표시를 즉시 내리고 초기 화면으로(대표 사주 상태 해제 · 저장 사주 목록은 보존 ·
     flag 'godam.free.v1.logged_out_cleared.v1' 로 새로고침 후에도 자동 대표 복원 금지) — app.js 내용이 바뀌어 캐시 이름을 3.1.4 로 올린다.
   · v3.1.3: 신년운세 연도 자동 전환(매년 11월부터 다음 해) — 내 사주풀이 2번째 탭·올해의 개운법·나의 귀인 ②·진로·연애·AI 템플릿·
     정통 용신 카드의 12운성/유입 주의 문구를 코어 G.newYearTargetYear 기준으로 계산 + 홈 상단 헤더 로그아웃 칩(회원·미리보기 전용) ·
     캐시 이름을 3.1.3 으로 올려 기존 설치도 새 코어·app.js·styles.css 를 다시 받는다.
   · v3.1.2: 월령 중심 정통 용신 재설계(코어·app.js·ai-chat.js·styles.css 내용 변경) · 캐시 이름을 3.1.2 로 올려
     기기에 남은 옛 코어 캐시를 새 것으로 바꾼다. · 캐시 조회는 ignoreSearch(같은 파일의 ?v= 쿼리 차이를 무시).
   · v3.1.2 보완: 만세력 '학문적 명리 요약 통변' 오행 분포·내 사주풀이 없는 오행 문단의 옛 '대운·세운으로 보충' 문장을
     v3.1.2 기준(겉글자 없음·지장간 암장 여부·조후·억부 용신 기준 유입 주의)으로 교체 — sw.js 내용이 바뀌어 기존 설치도 새 코어를 다시 받는다.
   ========================================================================== */
'use strict';

var CACHE_NAME = 'godam-manse-free-3.1.6';   /* 2027-01-02 v3.1.6 사주담 — 금백수청(金白水淸) 4칸 예외(辛酉·辛戌·癸酉·癸戌) · 자산 주소 ?v=316 */
var ASSETS = [
  './',
  './index.html',
  './styles.css?v=316',
  './app.js?v=316',
  './js/godam-core.v1.5.0.js?v=316',
  './js/ai-chat.js?v=316',
  './js/tarot-minor.js?v=316',
  './js/tarot.js?v=316',
  './js/godam-career.js?v=316',
  './js/kakao-auth.js?v=316',
  './manifest.webmanifest',
  './icons/logo-lockup.png',
  './icons/seal-mark.png',
  './icons/icon-192.png?v=316',
  './icons/icon-512.png?v=316',
  './icons/icon-180.png?v=316',
  './icons/icon-maskable-512.png?v=316',
  './icons/favicon-64.png?v=316',
  './icons/og-share.png?v=316',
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
