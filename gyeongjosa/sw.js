/* 경조사 노트 — 가벼운 서비스 워커
   화면(index)은 네트워크 우선(항상 최신), 아이콘·매니페스트는 캐시 우선.
   오프라인이면 마지막으로 저장된 화면을 보여 줍니다.
   ※ 화면을 새로 배포할 때는 아래 CACHE 이름의 버전을 올려 주세요. */
var CACHE = 'gyeongjosa-note-v22';
var ASSETS = [
  './',
  './index.html',
  './privacy.html',
  './manifest.json',
  './og-image.png',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png',
  './favicon-32.png',
  './banner-hero.jpg'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(ASSETS.map(function (u) {
        return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;
  /* 이 앱의 폴더(/gyeongjosa/) 밖 요청은 가로채지 않는다 */
  if (url.pathname.indexOf(new URL('./', self.location).pathname) !== 0) return;

  /* 화면 이동: 네트워크 우선, 실패하면 캐시
     - 앱 첫 화면(/gyeongjosa/, index.html)만 캐시의 index.html 자리를 갱신한다.
     - privacy.html 등 다른 페이지는 그 페이지의 캐시를 그대로 사용한다
       (이동할 때마다 index.html 캐시가 덮어써지지 않도록). */
  if (req.mode === 'navigate') {
    var base = new URL('./', self.location).pathname;
    var isApp = (url.pathname === base || url.pathname === base + 'index.html');
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok && isApp) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put('./index.html', copy); });
        }
        return res;
      }).catch(function () {
        if (isApp) {
          return caches.match('./index.html').then(function (hit) {
            return hit || caches.match('./');
          });
        }
        return caches.match(req).then(function (hit) {
          return hit || caches.match('./index.html');
        });
      })
    );
    return;
  }

  /* 그 밖의 파일: 캐시 우선, 없으면 받아서 저장 */
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
