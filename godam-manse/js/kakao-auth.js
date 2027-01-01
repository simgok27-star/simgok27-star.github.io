/* ============================================================================
   사주담 — 카카오 1초 로그인 · 가입 기념 3,000 복채 (7일 기한) 모듈  (v3.0.5 · 2027-01-01)
   ----------------------------------------------------------------------------
   방향 (승희 님 확정): 강제 로그인 벽 없음 — 비회원 즉시 체험 + 선택형 카카오 1초 로그인 혜택.
     · 기능은 모두 로그인 없이 그대로 쓸 수 있고, 로그인은 '가입 기념 3,000 복채'를 받는 선택.
     · 첫인사·사주 맞춤 한 줄 요약은 로그인/광고 없이 계속 무료.
   v3.0.5: 첫 방문 선택형 카카오 로그인 바텀시트(#kakao-choice-sheet)가 세션당 1회만
     조용히 제안하도록, '로그인 없이 바로 보기'로 닫아 둔 표시를 sessionStorage 에 둔다.
     · isChoiceDismissed() / dismissChoice() — 세션(탭)을 새로 열면 다시 1회 제안.

   지금 상태 (정직성 원칙):
     · 카카오 개발자 앱 키(KAKAO_CLIENT_ID / KAKAO_JS_KEY)와 REDIRECT_URI 가 아직 비어 있다.
     · 그래서 실제 카카오 OAuth 는 아직 동작하지 않는다 — '카카오 로그인 완료'라고 속이지 않는다.
     · 키를 채우면 아래 CONFIG 두 줄만으로 실제 카카오 OAuth 인가 코드 흐름이 열린다:
         CONFIG.KAKAO_CLIENT_ID = '카카오 REST API 키'
         CONFIG.REDIRECT_URI    = '사이트 주소(스킴 포함) simgok27-star.github.io/godam-manse/'
       → authorize 리다이렉트 → 돌아온 ?code=... 를 Worker(/v1/auth/kakao)에 보내
         회원 + 3,000 복채(7일 만료)를 받아 이 기기에 저장하고 환영 팝업을 띄운다.
       (서버 설계·D1 스키마·카카오 디벨로퍼스 설정: work/godam_manse/KAKAO_AUTH_SETUP.md)

   저장 키 (localStorage):
     godam.free.v1.member.v1        회원(또는 미리보기 체험) — { nickname, provider, creditsTotal, used, joinedAt, expireAt, preview }
     godam.free.v1.kakao.state.v1   OAuth state (CSRF 방지용 1회 값)
   저장 키 (sessionStorage) — v3.0.5:
     godam.free.v1.kakao_choice_dismissed.v1   '1' 이면 이 세션에서는 선택형 시트를 다시 띄우지 않는다
   외부 스크립트·SDK 없음. 카카오 인증서버(kauth.kakao.com)로의 이동은 사용자가 버튼을 눌렀을 때만 일어난다.
   ========================================================================== */
(function (global) {
  'use strict';

  /* ── 설정 (카카오 개발자 앱 키를 받으면 여기 두 줄만 채우면 된다) ───────────── */
  var CONFIG = {
    KAKAO_CLIENT_ID: '',      /* 카카오 디벨로퍼스 > 내 애플리케이션 > REST API 키 (없으면 KAKAO_JS_KEY) */
    KAKAO_JS_KEY: '',         /* JavaScript 키 (선택 — REST API 키가 없을 때만 씀) */
    REDIRECT_URI: '',         /* 카카오 로그인 > Redirect URI 에 등록한 전체 주소 (예: 스킴 + simgok27-star.github.io/godam-manse/) */
    AUTH_ENDPOINT: 'https://godam-ai-worker.simgok27.workers.dev/v1/auth/kakao'
  };

  var MEMBER_KEY = 'godam.free.v1.member.v1';
  var STATE_KEY = 'godam.free.v1.kakao.state.v1';
  var CHOICE_KEY = 'godam.free.v1.kakao_choice_dismissed.v1';   /* v3.0.5: 세션당 1회 제안 — '로그인 없이 바로 보기'로 닫음 */
  var SIGNUP_CREDITS = 3000;      /* 가입 기념 복채 */
  var CREDIT_UNIT = 1000;         /* AI 상담 1회 = 1,000 복채 → 3,000 복채 = AI 상담 3회 */
  var CREDIT_DAYS = 7;            /* 사용 기한 7일 (지나면 자동 소멸) */
  var DEFAULT_NICKNAME = '사주담 회원';

  var listeners = [];

  /* ── 작은 유틸 ─────────────────────────────────────────────────────────── */
  function getJSON(key) {
    try { var s = global.localStorage.getItem(key); return s ? JSON.parse(s) : null; }
    catch (e) { return null; }
  }
  function setJSON(key, val) {
    try { global.localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (e) { return false; }
  }
  function delKey(key) {
    try { global.localStorage.removeItem(key); } catch (e) { /* ignore */ }
  }
  function isoPlusDays(base, days) {
    return new Date(base.getTime() + days * 24 * 60 * 60 * 1000).toISOString();
  }
  function emit() {
    var st = status();
    listeners.forEach(function (fn) { try { fn(st); } catch (e) { /* ignore */ } });
  }

  /* ── 상태 ─────────────────────────────────────────────────────────────── */
  function isConfigured() {
    var id = CONFIG.KAKAO_CLIENT_ID || CONFIG.KAKAO_JS_KEY;
    return !!(id && CONFIG.REDIRECT_URI);
  }

  /* 남은 복채 — 만료(7일)가 지나면 0 (자동 소멸) */
  function remainingCredits(member, at) {
    if (!member) return 0;
    var t = (at || new Date()).getTime();
    var exp = Date.parse(member.expireAt || '');
    if (!isFinite(exp) || t >= exp) return 0;
    var total = Number(member.creditsTotal) || 0;
    var used = Number(member.used) || 0;
    return Math.max(0, total - used);
  }
  function isExpired(member, at) {
    if (!member) return false;
    var exp = Date.parse(member.expireAt || '');
    return !(isFinite(exp) && (at || new Date()).getTime() < exp);
  }

  function normalize(m) {
    if (!m || !m.joinedAt) return null;
    return {
      nickname: String(m.nickname || DEFAULT_NICKNAME),
      provider: m.provider || 'kakao',
      creditsTotal: Number(m.creditsTotal) || 0,
      used: Number(m.used) || 0,
      joinedAt: m.joinedAt,
      expireAt: m.expireAt || '',
      preview: !!m.preview
    };
  }

  function loadMember() { return normalize(getJSON(MEMBER_KEY)); }

  /* '2027년 1월 8일까지' — 만료일 표기 */
  function expireLabel(member) {
    var m = normalize(member || loadMember());
    if (!m || !m.expireAt) return '';
    var d = new Date(m.expireAt);
    if (!isFinite(d.getTime())) return '';
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일까지';
  }

  function makeMember(nickname, preview, credits, expireAt) {
    var n = new Date();
    var total = Number(credits) || SIGNUP_CREDITS;
    return {
      nickname: String(nickname || DEFAULT_NICKNAME),
      provider: 'kakao',
      creditsTotal: total,
      used: 0,
      joinedAt: n.toISOString(),
      expireAt: expireAt || isoPlusDays(n, CREDIT_DAYS),
      preview: !!preview
    };
  }

  /* ── 미리보기 체험 — 실제 카카오 계정과 연결되지 않은, 이 기기 안에서만 보이는 환영 혜택 ── */
  function grantPreviewMember() {
    var m = makeMember(DEFAULT_NICKNAME, true, SIGNUP_CREDITS, '');
    setJSON(MEMBER_KEY, m);
    emit();
    return normalize(m);
  }

  /* ── 실제 카카오 OAuth 흐름 (키를 채우면 바로 동작) ───────────────────────── */
  function randomState() {
    var s = '';
    try {
      var a = new Uint8Array(12);
      (global.crypto || global.msCrypto).getRandomValues(a);
      for (var i = 0; i < a.length; i++) s += ('0' + a[i].toString(16)).slice(-2);
    } catch (e) {
      s = String(Date.now()) + Math.floor(Math.random() * 1e9).toString(16);
    }
    return s;
  }

  function authorizeUrl(state) {
    var id = CONFIG.KAKAO_CLIENT_ID || CONFIG.KAKAO_JS_KEY;
    return 'https://kauth.kakao.com/oauth/authorize?response_type=code' +
      '&client_id=' + encodeURIComponent(id) +
      '&redirect_uri=' + encodeURIComponent(CONFIG.REDIRECT_URI) +
      '&state=' + encodeURIComponent(state) +
      '&scope=' + encodeURIComponent('profile_nickname');
  }

  /* 카카오 로그인 시작 — 키가 없으면 아무 것도 하지 않고 { ok:false, reason:'not_configured' } */
  function startLogin() {
    if (!isConfigured()) return { ok: false, reason: 'not_configured' };
    var state = randomState();
    setJSON(STATE_KEY, state);
    try { global.location.href = authorizeUrl(state); }
    catch (e) { return { ok: false, reason: 'navigate_failed' }; }
    return { ok: true };
  }

  /* 돌아온 ?code=...&state=... 를 Worker 에서 회원으로 교환 → 저장 → 환영 팝업 */
  function consumeCallback() {
    var search = '';
    try { search = String(global.location.search || ''); } catch (e) { search = ''; }
    if (!search || search.indexOf('code=') < 0) return null;
    var params = {};
    search.replace(/^\?/, '').split('&').forEach(function (kv) {
      var p = kv.split('=');
      if (p[0]) params[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '');
    });
    var saved = getJSON(STATE_KEY);
    if (!params.code || !params.state || !saved || saved !== params.state) return { ok: false, reason: 'state_mismatch' };
    delKey(STATE_KEY);
    /* 주소창에서 인가 코드를 지운다 (뒤로가기·공유 시 코드가 남지 않게) */
    try {
      var clean = global.location.pathname + (global.location.hash || '');
      if (global.history && global.history.replaceState) global.history.replaceState(null, '', clean);
    } catch (e) { /* ignore */ }

    function finish(data) {
      if (!data || !data.ok || !data.member) return { ok: false, reason: (data && data.error) || 'exchange_failed' };
      var mm = data.member;
      var m = makeMember(mm.nickname, false, mm.credits || SIGNUP_CREDITS, mm.expireAt || '');
      setJSON(MEMBER_KEY, m);
      emit();
      return { ok: true, member: normalize(m) };
    }

    if (!global.fetch) return { ok: false, reason: 'no_fetch' };
    return global.fetch(CONFIG.AUTH_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: params.code, redirectUri: CONFIG.REDIRECT_URI, state: params.state })
    }).then(function (r) { return r.json(); }).then(finish).catch(function () { return { ok: false, reason: 'network' }; });
  }

  function logout() {
    delKey(MEMBER_KEY);
    emit();
  }

  /* ── v3.0.5: 선택형 로그인 시트 — 세션에 한 번 닫아 두면 그 세션에서는 다시 묻지 않는다 ── */
  function isChoiceDismissed() {
    try { return global.sessionStorage.getItem(CHOICE_KEY) === '1'; }
    catch (e) { return false; }
  }
  function dismissChoice() {
    try { global.sessionStorage.setItem(CHOICE_KEY, '1'); return true; }
    catch (e) { return false; }
  }

  /* AI 상담 1회 차감(앞으로 실서버 복채 연동 때 사용) — 지금은 로컬 잔액만 다룬다 */
  function spendCredits(n) {
    var m = loadMember();
    if (!m) return false;
    var need = Number(n) || 1;
    var cost = need * CREDIT_UNIT;
    if (remainingCredits(m) < cost) return false;
    m.used = (Number(m.used) || 0) + cost;
    setJSON(MEMBER_KEY, m);
    emit();
    return true;
  }

  function status() {
    var m = loadMember();
    var left = remainingCredits(m);
    return {
      configured: isConfigured(),
      member: m,
      credits: left,
      creditsTotal: m ? m.creditsTotal : 0,
      expired: isExpired(m),
      preview: !!(m && m.preview),
      expireLabel: expireLabel(m),
      unitPerQuestion: CREDIT_UNIT
    };
  }

  function init(opts) {
    opts = opts || {};
    if (typeof opts.onChange === 'function') listeners.push(opts.onChange);
    var cb = consumeCallback();
    return cb || null;
  }

  global.KakaoAuth = {
    CONFIG: CONFIG,
    SIGNUP_CREDITS: SIGNUP_CREDITS,
    CREDIT_DAYS: CREDIT_DAYS,
    CREDIT_UNIT: CREDIT_UNIT,
    isConfigured: isConfigured,
    loadMember: loadMember,
    remainingCredits: remainingCredits,
    expireLabel: expireLabel,
    grantPreviewMember: grantPreviewMember,
    isChoiceDismissed: isChoiceDismissed,
    dismissChoice: dismissChoice,
    startLogin: startLogin,
    consumeCallback: consumeCallback,
    logout: logout,
    spendCredits: spendCredits,
    status: status,
    init: init
  };
})(window);
