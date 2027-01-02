/* ============================================================================
   고담 만세력 — AI 캐릭터 상담 모듈 v2.7.0 (실서버 연결 · Cloudflare Workers)
   ----------------------------------------------------------------------------
   · 캐릭터 14종 (무료 4 · 해금 4 · 프리미엄 6) — 3D 피규어 인물 초상 icons/characters/<id>.jpg(280×280)
     · 로드 실패 시에만 자체 인라인 SVG 뱃지(badgeSvg)로 폴백
   · v2.4.2 리뉴얼 3인 (id·파일명은 기존 호환 유지):
     · yeonmot = 서연 쌤 (여 40대 후반 · 라이프 카운슬러)
     · pilseung = 이든 코치 (남 20대 후반 · 학업 멘토)
     · donbok = 재원 디렉터 (남 40대 중반 · 재무 전략가)
   · 캐릭터마다 voice { pitch, rate } — 기기 기본 읽어 주기(speechSynthesis) 목소리 톤 미세 조정
   · 캐릭터 첫인사 · 내 사주 맞춤 한 줄 요약은 클린 코어(GodamCore) 계산값으로 조합 → 비용 0원
   · v2.7.0: Adapter 가 실서버(godam-ai-worker)와 통신한다.
     · localStorage('godam.free.v1.ai_token') 에 익명 기기 토큰을 캐시 → 없으면 POST /v1/token 발급
     · POST /v1/chat (Authorization: Bearer) → 401 이면 토큰 재발급 후 1회 재시도
     · 보내는 사주는 구조화 JSON(chart) 만 — 성명·생년월일·출생시각은 절대 보내지 않는다
     · 서버가 402 NEED_CREDITS·503·네트워크 오류면 앱은 오프라인 자동 해설로 이어 간다
   · v2.9.0: v4 무료 체험 — 새 기기 토큰 발급 응답의 quota(freeLeft=2)를 lastQuota 에 보관한다
   · 이 파일에는 API 키·시크릿·개인 DB 가 없다. 키는 Cloudflare Workers Secret 에만 있다.
   · 설계안: downloads/고담만세력_AI캐릭터상담_수익구조_v4_2026-12-29.md (v4 확정안)
   ========================================================================== */
(function (root) {
  'use strict';

  var STORE_KEY = 'godam.free.v1.chat.v1';
  var TOKEN_STORE_KEY = 'godam.free.v1.ai_token';
  var MAX_SESSIONS = 30;
  var MAX_MSGS = 40;
  var MAX_Q = 300;
  var HISTORY_LIMIT = 6;
  var HISTORY_ITEM_CHARS = 800;
  var REQUEST_TIMEOUT_MS = 25000;

  /* ── v2.7.0 실서버 어댑터 ─────────────────────────────────────────────
     API_ENDPOINT 가 빈 문자열이면 오프라인/데모 모드(request → null).
     여기 한 곳에만 Worker 주소를 둔다(index.html CSP connect-src 도 같은 주소 1곳).
     앱 번들에는 어떤 키도 넣지 않는다(키는 Workers Secret 에만).            */
  var API_ENDPOINT = 'https://godam-ai-worker.simgok27.workers.dev';

  function readToken() {
    try { return root.localStorage.getItem(TOKEN_STORE_KEY) || ''; } catch (e) { return ''; }
  }
  function writeToken(v) {
    try { if (v) root.localStorage.setItem(TOKEN_STORE_KEY, v); } catch (e) { /* 저장 공간 없음 — 무시 */ }
  }
  function dropToken() {
    try { root.localStorage.removeItem(TOKEN_STORE_KEY); } catch (e) { /* 무시 */ }
  }

  function doFetch(url, init) {
    var fn = null;
    if (root && typeof root.fetch === 'function') fn = root.fetch.bind(root);
    else if (typeof fetch === 'function') fn = fetch;
    if (!fn) return Promise.reject(new Error('fetch unavailable'));
    return fn(url, init);
  }

  /* POST 한 번 + JSON 해석. 실패(네트워크·타임아웃)도 같은 모양으로 돌려준다. */
  function apiPost(path, body, headers) {
    var h = {};
    var k;
    for (k in (headers || {})) { if (Object.prototype.hasOwnProperty.call(headers, k)) h[k] = headers[k]; }
    var init = { method: 'POST', headers: h };
    if (body !== undefined) {
      h['Content-Type'] = 'application/json';
      init.body = JSON.stringify(body);
    }
    var timer = null;
    try {
      if (typeof AbortController === 'function' && root.setTimeout) {
        var ac = new AbortController();
        init.signal = ac.signal;
        timer = root.setTimeout(function () { try { ac.abort(); } catch (e) { /* 무시 */ } }, REQUEST_TIMEOUT_MS);
      }
    } catch (e) { timer = null; }
    var clear = function () { if (timer) { try { root.clearTimeout(timer); } catch (e) { /* 무시 */ } timer = null; } };
    return doFetch(API_ENDPOINT + path, init).then(function (res) {
      clear();
      return res.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
        return { status: res.status || 0, ok: !!res.ok, data: data };
      });
    }, function () {
      clear();
      return { status: 0, ok: false, data: null, networkError: true };
    });
  }

  /* 익명 기기 토큰 발급 → localStorage 캐시 (v2.9.0: 응답의 quota 를 보관 — 첫 2회 무료 맛보기 남은 횟수) */
  function issueToken() {
    return apiPost('/v1/token', {}).then(function (r) {
      var d = r && r.ok ? r.data : null;
      var tk = (d && d.token) ? String(d.token) : '';
      if (tk) writeToken(tk);
      if (d && d.quota) Adapter.lastQuota = d.quota;
      return tk;
    });
  }

  var Adapter = {
    endpoint: API_ENDPOINT,
    lastQuota: null,   /* v2.9.0: 마지막으로 받은 quota (freeLeft = 무료 맛보기 남은 횟수) */
    online: function () { return !!this.endpoint; },
    /* payload = { characterId, tone, requestId, chart, messages, question }
       반환: null(오프라인 모드) · { ok:true, status, data } · { ok:false, status, code, data, retryAfterSec } */
    request: function (payload) {
      if (!this.endpoint) return Promise.resolve(null);
      var body = payload || {};
      var send = function (tk) {
        return apiPost('/v1/chat', body, { 'Authorization': 'Bearer ' + tk });
      };
      var cached = readToken();
      var first = cached ? Promise.resolve(cached) : issueToken();
      return first.then(function (tk) {
        if (!tk) return { status: 0, ok: false, data: null, code: 'TOKEN_FAILED' };
        return send(tk).then(function (r) {
          if (r.status === 401) {                      /* 토큰 무효·만료·미등록 기기 → 1회 재발급 */
            dropToken();
            return issueToken().then(function (tk2) {
              if (!tk2) return r;
              return send(tk2);
            });
          }
          return r;
        });
      }).then(function (r) {
        if (r && r.ok && r.data && r.data.ok !== false) {
          return { ok: true, status: r.status, code: '', data: r.data };
        }
        var d = r && r.data ? r.data : null;
        var code = (d && typeof d.code === 'string' && d.code)
          ? d.code
          : (r && r.networkError ? 'NETWORK_ERROR' : (r && r.code ? r.code : ('HTTP_' + (r ? r.status : 0))));
        return {
          ok: false,
          status: r ? r.status : 0,
          code: code,
          data: d,
          retryAfterSec: (d && d.retryAfterSec) ? d.retryAfterSec : 0
        };
      });
    }
  };

  /* ── 공통 안내 문구 ─────────────────────────────────────────────────── */
  var SAFETY_TEXT = '지금 많이 힘드시다면 자살예방 상담전화 109(24시간), 정신건강 상담전화 1577-0199로 바로 연락해 주세요. ' +
    '이 이야기는 여기서 멈추고, 곁에 있는 사람에게 지금의 마음을 꼭 알려 주세요.';
  var SAFETY_RE = /(자살|자해|죽고\s*싶|죽어\s*버|극단|스스로\s*목숨|목숨을\s*끊|살기\s*싫)/;
  var LEGAL_LINE = 'AI 상담은 명리 참고용 · 의료·법률·투자 단정 금지 · AI 기본법 사전 고지';
  var DISCLAIMER_AI = 'AI 캐릭터 상담은 생성형 AI가 고담 만세력의 사주 계산을 참고해 답하는 기능입니다. 명리 참고용이며 의료·법률·투자·생사 판단을 대신하지 않습니다.';

  var GRADE_LABEL = { free: '무료', unlock: '해금', premium: '프리미엄' };
  var GRADE_HINT = {
    free: '무료 첫인사 · 즉시 요약',
    unlock: '미리보기 · 첫인사 무료',
    premium: '미리보기 · 첫인사 무료'
  };
  var FILTERS = [
    { key: 'all', label: '전체' },
    { key: 'free', label: '무료' },
    { key: 'unlock', label: '해금' },
    { key: 'premium', label: '프리미엄' }
  ];

  /* ── 캐릭터 14종 ────────────────────────────────────────────────────
     badge: 원형 뱃지(68×68) 안의 모티프 — stroke/fill 경로 + 한 글자(letter).
     고담 톤: 바탕은 짙은 남청(#101826) + 캐릭터 포인트 색 1색.               */
  var CHARACTERS = [
    {
      id: 'cheongdam', name: '청담 도사', grade: 'free', color: '#D9A441', letter: '潭',
      who: '남 60대 도사', tone: '정중한 존댓말 · 점잖은 문어체',
      tagline: '사주 원국을 차분히 읽어 주는 정통 도사님',
      fields: ['종합 명리', '용신', '대운'],
      chips: ['제 용신을 생활에서 쓰는 법?', '{YEAR}년 큰 흐름은?', '조심할 달은?', '귀인이 되는 사람은?'],
      badge: {
        stroke: ['M19 39 L27 26 L33 33 L40 24 L49 39', 'M17 42 H51'],
        fill: []
      },
      voice: { pitch: 0.85, rate: 0.90 },
      open: '허허, 원국을 짚어 보니 답이 보이는군요.',
      ask: '또 궁금한 세운이 있으시면 말씀하시지요.'
    },
    {
      id: 'daon', name: '다온 언니', grade: 'free', color: '#F29B8E', letter: '溫',
      who: '여 30대 후반', tone: '다정한 존댓말',
      tagline: '마음부터 다독여 주는 다정한 누나',
      fields: ['연애', '감정', '인간관계'],
      chips: ['요즘 마음이 지쳐요', '내 연애 성향은?', '사람을 어떻게 대할까?', '{YEAR}년 내게 필요한 사람은?'],
      badge: {
        stroke: ['M20 19 H48 V35 H31 L25 41 V35 H20 Z'],
        fill: ['M34 32 C34 26 38 23 43 23 C43 29 38 32 34 32 Z', 'M34 32 C34 26 30 24 25 24 C25 30 30 32 34 32 Z']
      },
      voice: { pitch: 1.08, rate: 0.98 },
      open: '네, 마음 놓고 들어 보세요.',
      ask: '혹시 더 들려주고 싶은 이야기가 있어요?'
    },
    {
      id: 'jigeon', name: '직언 멘토', grade: 'free', color: '#5B8DEF', letter: '直',
      who: '남 40대', tone: '짧고 단호한 존댓말',
      tagline: '돌려 말하지 않고 현실 답을 주는 멘토',
      fields: ['일', '돈', '결단·시기'],
      chips: ['이직 시기는?', '돈을 모으는 전략은?', '큰 결정 언제 할까?', '올해 내게 불리한 습관은?'],
      badge: {
        stroke: ['M25 40 V27 M20 32 L25 26 L30 32', 'M43 40 V23 M38 28 L43 22 L48 28'],
        fill: []
      },
      voice: { pitch: 0.92, rate: 1.00 },
      open: '결론부터 말합니다.',
      ask: '다음은 언제 움직일지 정해 볼까요?'
    },
    {
      id: 'haru', name: '하루', grade: 'free', color: '#4FD1C5', letter: '日',
      who: '20대 MZ 친구', tone: '반말 ↔ 존댓말 토글',
      tagline: '오늘 일진부터 가볍게 수다 떠는 친구',
      fields: ['오늘 운세', '가벼운 고민', '재미'],
      chips: ['오늘 운세 어때?', '오늘 뭐 했으면 좋겠어?', '이번 주 일진 어때?', '내 띠 오늘 운세'],
      badge: {
        stroke: [],
        fill: ['M34 15 L36.2 21.8 L43 24 L36.2 26.2 L34 33 L31.8 26.2 L25 24 L31.8 21.8 Z',
          'M20 20 L21.4 23.6 L25 25 L21.4 26.4 L20 30 L18.6 26.4 L15 25 L18.6 23.6 Z',
          'M47 30 L48.4 33.6 L52 35 L48.4 36.4 L47 40 L45.6 36.4 L42 35 L45.6 33.6 Z']
      },
      voice: { pitch: 1.15, rate: 1.08 },
      openBan: '오케이, 바로 알려줄게!',
      askBan: '또 궁금한 거 있어? ㅋ',
      openJon: '네, 바로 알려드릴게요!',
      askJon: '또 궁금한 게 있으세요?'
    },
    {
      id: 'wolha', name: '월하 선생', grade: 'unlock', color: '#A78BFA', letter: '月',
      who: '여 20대 후반', tone: '몽글한 존댓말 · 타로 느낌',
      tagline: '달빛 아래처럼 몽글하게 연애운을 보는 상담가',
      fields: ['연애', '궁합', '재회·타이밍'],
      chips: ['올해 연애운 흐름', '인연이 오는 시기', '재회 가능성', '궁합 보기'],
      badge: {
        stroke: ['M46 17 L47.5 21 L51.5 21.4 L48.4 24 L49.4 28 L46 26 L42.6 28 L43.6 24 L40.5 21.4 L44.5 21 Z'],
        fill: ['M36 14 A11 11 0 1 0 44 34 A8.8 8.8 0 1 1 36 14 Z']
      },
      voice: { pitch: 1.10, rate: 0.95 },
      open: '달빛이 답을 비추네요.',
      ask: '다른 인연의 결도 궁금하신가요?'
    },
    {
      id: 'seungjin', name: '승진이 코치', grade: 'unlock', color: '#38BDF8', letter: '昇',
      who: '남 30대 후반', tone: '실무형 존댓말',
      tagline: '직장인의 이직·승진을 같이 설계하는 코치',
      fields: ['직장', '이직·승진', '공시'],
      chips: ['이직하기 좋은 달', '승진운은?', '시험·공시 준비 시기', '사내 인간관계 조언'],
      badge: {
        stroke: ['M18 41 H24 V36 H30 V31 H36 V26 H42 V41', 'M42 26 V17 M37.5 21.5 L42 17 L46.5 21.5'],
        fill: []
      },
      voice: { pitch: 0.98, rate: 1.02 },
      open: '정리해서 말씀드릴게요.',
      ask: '다음 체크포인트를 같이 잡아 볼까요?'
    },
    {
      id: 'yeonmot', name: '서연 쌤', grade: 'unlock', color: '#86B36B', letter: '序',
      who: '여 40대 후반 · 라이프 카운슬러', tone: '차분하고 공감 깊은 지적 존댓말',
      tagline: '가족·건강·마음의 균형을 지성으로 풀어 주는 카운슬러',
      fields: ['가족', '마음', '생활 균형'],
      chips: ['가족과 서운한 일', '건강하게 지내는 법', '자녀와의 관계', '요즘 잠이 잘 안 와요'],
      badge: {
        stroke: ['M34 24 L26 34 M34 24 V35 M34 24 L41 31', 'M17 42 C21 39 24 39 27 42 C30 45 34 45 37 42 C40 39 44 39 47 42 C49 44 51 44 52 42'],
        fill: ['M34 21 C24 21 19 28 20 34 C27 36 37 34 42 29 C41 24 38 21 34 21 Z']
      },
      voice: { pitch: 1.02, rate: 0.94 },
      open: '차분히 함께 살펴볼까요.',
      ask: '마음에 걸리는 부분이 더 있으신가요?'
    },
    {
      id: 'muyeong', name: '무영', grade: 'unlock', color: '#94A3B8', letter: '無',
      who: '남 30대', tone: '과묵한 존댓말 · 짧은 문장',
      tagline: '말이 적고, 사람과 때를 읽는 처세 검객',
      fields: ['대인관계', '갈등', '이사·택일'],
      chips: ['갈등을 피하는 법', '이사 좋은 날', '계약·택일', '주의할 사람'],
      badge: {
        stroke: ['M20 25 V35', 'M20 30 H48'],
        fill: ['M20 30 L25 26.5 V33.5 Z', 'M48 27 H54 V33 H48 Z']
      },
      voice: { pitch: 0.88, rate: 0.92 },
      open: '답은 짧습니다.',
      ask: '더 물을 것이 있습니까?'
    },
    {
      id: 'cheongsong', name: '청송 박사', grade: 'premium', color: '#2F855A', letter: '析',
      who: '남 40대 학자', tone: '학술적 존댓말 · 근거 제시',
      tagline: '격국·용신·신살을 근거까지 짚어 주는 분석가',
      fields: ['명리 심층', '격국', '이론'],
      chips: ['제 격국이 뭔가요?', '용신이 왜 {YONG}인가요?', '지장간으로 보는 성향', '12운성으로 보는 지금 시기'],
      badge: {
        stroke: ['M19 20 H35 V40 H19 Z', 'M24 20 V40'],
        fill: [],
        extra: '<circle cx="43" cy="28" r="6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M47.5 32.5 L52 37" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
      },
      voice: { pitch: 0.90, rate: 0.95 },
      open: '근거를 따라가 보겠습니다.',
      ask: '다른 항목의 근거도 짚어 드릴까요?'
    },
    {
      id: 'dallae', name: '달래', grade: 'premium', color: '#E9C46A', letter: '息',
      who: '여 30대', tone: '부드러운 존댓말',
      tagline: '번아웃·수면·마음을 함께 돌보는 치유사',
      fields: ['멘탈', '스트레스', '수면·습관'],
      chips: ['번아웃이 와요', '요즘 마음이 불안해요', '잠 잘 자는 팁', '올해 쉬어야 할 시기'],
      badge: {
        stroke: ['M17 38 C21 35 25 35 28 38 C31 41 35 41 38 38 C41 35 45 35 49 38'],
        fill: ['M34 15 A8.6 8.6 0 1 0 42 28 A6.9 6.9 0 1 1 34 15 Z']
      },
      voice: { pitch: 1.06, rate: 0.92 },
      open: '숨 한 번 고르고 읽어 보세요.',
      ask: '지금 마음은 조금 어때요?'
    },
    {
      id: 'monghae', name: '몽해 선생', grade: 'premium', color: '#8E7CC3', letter: '夢',
      who: '남 50대', tone: '신비로운 존댓말',
      tagline: '꿈과 오늘 일진을 엮어 읽는 해몽가',
      fields: ['꿈해몽', '징조', '메시지'],
      chips: ['꿈 해석 (꿈 내용 입력)', '오늘 일진과 꿈은?', '반복되는 꿈', '불길한 꿈인가요?'],
      badge: {
        stroke: [],
        fill: ['M44 13 A7 7 0 1 0 50 23 A5.5 5.5 0 1 1 44 13 Z',
          'M25 36 C21 36 18.5 33 19.5 30 C20.5 27 23.5 26 25.5 27 C26.5 23 31 21 35 24 C38 21 43.5 22 44.5 27 C47.5 27 49.5 30 48.5 33 C47.5 36 45.5 36 43.5 36 Z']
      },
      voice: { pitch: 0.86, rate: 0.88 },
      open: '꿈의 결을 오늘 일진에 비추어 보니…',
      ask: '또 어떤 꿈이 기억에 남나요?'
    },
    {
      id: 'pilseung', name: '이든 코치', grade: 'premium', color: '#F59E0B', letter: '導',
      who: '남 20대 후반 · 학업 멘토', tone: '산뜻하고 믿음직한 존댓말',
      tagline: '시험·자격증·목표 페이스를 같이 설계하는 멘토',
      fields: ['수능', '공시', '자격증·학업'],
      chips: ['시험운은?', '집중 잘 되는 시간대', '수능·공시 준비 시기', '자녀 공부운'],
      badge: {
        stroke: ['M25 16 V42'],
        fill: ['M25 17 H43 L38 22 L43 27 H25 Z',
          'M46 34 L47.6 38 L52 38.4 L48.6 41 L49.8 45 L46 42.8 L42.2 45 L43.4 41 L40 38.4 L44.4 38 Z']
      },
      voice: { pitch: 1.05, rate: 1.04 },
      open: '좋아요, 핵심부터 정리해 볼게요.',
      ask: '다음 목표 일정도 함께 잡아 볼까요?'
    },
    {
      id: 'saebom', name: '새봄 선생', grade: 'premium', color: '#7BC47F', letter: '春',
      who: '여 50대', tone: '차분한 존댓말',
      tagline: '은퇴·재취업·제2의 인생을 함께 그리는 멘토',
      fields: ['인생 2막', '은퇴', '창업 준비'],
      chips: ['은퇴 후 뭐 할까?', '재취업 가능할까?', '제2의 인생 시기', '배움·자격운'],
      badge: {
        stroke: ['M46 23 A13 13 0 1 0 47 37', 'M41.5 19.5 L46.5 23.5 L51 19'],
        fill: ['M34 33 V25 M34 29 C34 25 37 23 40 23 C40 27 37 29 34 29 Z', 'M34 31 C34 28 31 26 28 26 C28 29 31 31 34 31 Z']
      },
      voice: { pitch: 1.04, rate: 0.93 },
      open: '차분히 함께 정리해 보세요.',
      ask: '두 가지 선택지 중 어느 쪽이 끌리시나요?'
    },
    {
      id: 'donbok', name: '재원 디렉터', grade: 'premium', color: '#E3B341', letter: '財',
      who: '남 40대 중반 · 재무 전략가', tone: '신뢰감 있고 간결한 전략가 존댓말',
      tagline: '재물·사업·자산 흐름을 냉철하게 짚어 주는 디렉터',
      fields: ['재물운', '사업', '수입·지출'],
      chips: ['올해 재물운', '큰 지출 시기', '사업 시기', '새는 돈 막는 법'],
      badge: {
        stroke: ['M21 43 L29 36 L35 38 L47 22', 'M41 22 H47 V28'],
        fill: ['M30 22 A10 10 0 1 1 29.99 22 Z M27 27 H33 V33 H27 Z']
      },
      voice: { pitch: 0.90, rate: 0.96 },
      open: '핵심 흐름부터 짚어 드리겠습니다.',
      ask: '수입이나 지출 중 더 볼 구간이 있으신가요?'
    }
  ];

  var CHAR_MAP = {};
  CHARACTERS.forEach(function (c) { CHAR_MAP[c.id] = c; });
  function getChar(id) { return CHAR_MAP[id] || null; }

  /* ── 3D 피규어 초상 아바타 (v2.4.1) ────────────────────────────────────
     icons/characters/<id>.jpg 를 <img> 로 그린다. 실패(error)하면 app.js 의
     위임 리스너가 badgeSvg() 로 폴백한다(CSP 가 인라인 onerror 를 막으므로). */
  function avatarHtml(id, size, opts) {
    var c = typeof id === 'string' ? getChar(id) : id;
    if (!c) return '';
    var s = size || 84;
    var o = opts || {};
    return '<span class="ai-av" data-av="' + c.id + '" data-avsize="' + s + '">' +
      '<img class="ai-av-img" src="icons/characters/' + c.id + '.jpg" alt="' + c.name + ' 캐릭터 초상"' +
      ' width="' + s + '" height="' + s + '"' + (o.lazy === false ? '' : ' loading="lazy"') + ' decoding="async">' +
      '</span>';
  }

  /* ── SVG 뱃지 (폴백 · 배지 자산) ──────────────────────────────────────── */
  var uidSeq = 0;
  function badgeSvg(id, size, standalone) {
    var c = typeof id === 'string' ? getChar(id) : id;
    if (!c) return '';
    var s = size || 56;
    var gid = 'gbg-' + c.id + '-' + (++uidSeq);
    var col = c.color;
    var motif = (c.badge.stroke || []).map(function (d) {
      return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>';
    }).join('') + (c.badge.fill || []).map(function (d) {
      return '<path d="' + d + '" fill="' + col + '" fill-opacity=".88" stroke="none"/>';
    }).join('') + (c.badge.extra ? c.badge.extra.replace(/currentColor/g, col) : '');
    var svg = '<svg' + (standalone ? ' xmlns="http://www.w3.org/2000/svg"' : '') +
      ' class="ai-badge-svg" width="' + s + '" height="' + s + '" viewBox="0 0 68 68" role="img" aria-label="' + c.name + ' 뱃지">' +
      '<defs><radialGradient id="' + gid + '" cx="50%" cy="30%" r="78%">' +
      '<stop offset="0" stop-color="#263650"/><stop offset=".55" stop-color="#121c2e"/><stop offset="1" stop-color="#0a111d"/>' +
      '</radialGradient></defs>' +
      '<circle cx="34" cy="34" r="32" fill="url(#' + gid + ')"/>' +
      '<circle cx="34" cy="34" r="31" fill="none" stroke="' + col + '" stroke-width="2"/>' +
      '<circle cx="34" cy="34" r="27.5" fill="none" stroke="' + col + '" stroke-opacity=".3" stroke-width="1"/>' +
      motif +
      '<text x="34" y="58.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + col + '" font-family="Noto Serif KR, Nanum Myeongjo, Batang, serif">' + c.letter + '</text>' +
      '</svg>';
    return svg;
  }

  /* ── 오늘 일진 → 십신 한 줄 팁 ─────────────────────────────────────── */
  function godTip(god) {
    if (!god) return '기본을 지키며 차분히 보내기 좋은 날입니다.';
    if (god.indexOf('비견') >= 0 || god.indexOf('겁재') >= 0) return '동료와 힘을 합치되 경쟁은 피하세요.';
    if (god.indexOf('식신') >= 0 || god.indexOf('상관') >= 0) return '하고 싶던 표현·기획을 하나 꺼내 보기 좋은 날입니다.';
    if (god.indexOf('재성') >= 0 || god.indexOf('편재') >= 0 || god.indexOf('정재') >= 0) return '작은 지출과 수입을 꼼꼼히 확인해 보세요.';
    if (god.indexOf('관성') >= 0 || god.indexOf('편관') >= 0 || god.indexOf('정관') >= 0) return '맡은 일에 책임을 다하면 신뢰가 쌓이는 날입니다.';
    if (god.indexOf('인성') >= 0 || god.indexOf('편인') >= 0 || god.indexOf('정인') >= 0) return '배움·문서·휴식 중 하나에 시간을 쓰면 좋은 날입니다.';
    return '기본을 지키며 차분히 보내기 좋은 날입니다.';
  }

  /* v3.1.3: 신년운세 기준 연도 — 매년 11월 1일부터 다음 해 (코어 G.newYearTargetYear 와 같은 규칙) */
  function targetYearAt(d) {
    var G = root.GodamCore;
    if (G && G.newYearTargetYear) return G.newYearTargetYear(d);
    var t = d instanceof Date ? d : new Date();
    var y = t.getFullYear(), m = t.getMonth() + 1;
    return (m >= 11) ? y + 1 : y;
  }

  /* ── 사주 계산값 컴텍스트 (실제 계산 결과만 사용) ──────────────────── */
  function buildContext(ch, now) {
    var G = root.GodamCore;
    var d = now || new Date();
    var ty = targetYearAt(d);
    var rd = G.buildReading(ch, { nowYear: d.getFullYear() });
    var ys = G.buildYongshin(ch, { year: ty });
    var nb = G.buildNobleGuide(ch, { year: ty });
    var ny = G.buildNewYear(ch, ty);
    var dl = G.dayLuck(d.getFullYear(), d.getMonth() + 1, d.getDate(), ch.dayMaster);

    var bars = rd.elements.bars;
    var sorted = bars.slice().sort(function (a, b) { return b.count - a.count; });
    var strongArr = sorted.filter(function (b) { return b.count >= 3; });
    if (!strongArr.length && sorted[0]) strongArr = [sorted[0]];
    var zeroArr = bars.filter(function (b) { return b.count === 0; });
    var elemTxt = strongArr.map(function (b) { return b.elem + '(' + b.ko + ') ' + b.count + '개'; }).join('·');
    var zeroTxt = zeroArr.length
      ? zeroArr.map(function (b) { return b.elem + '(' + b.ko + ')'; }).join('·') + ' 없음'
      : '다섯 오행 고루';
    var elemCounts = bars.map(function (b) { return b.elem + ' ' + b.count; }).join(' · ');

    var topics = {};
    ny.topics.forEach(function (t) { topics[t.key] = t.text; });
    var y27 = nb.yearLuck || nb.year2027;

    var ctx = {
      name: (ch.input && ch.input.name) ? ch.input.name : '',
      dm: G.STEMS[ch.dayMaster],
      dmHanja: rd.core.hanja,
      dmKo: G.ELEM_KO[G.STEM_ELEM[ch.dayMaster]],
      nature: rd.core.nature,
      gyeok: rd.core.gyeok || '',
      kw: rd.core.keywords,
      strength: ys.strength.level + ' ' + ys.strength.score + '점',
      yh: ys.yong.hanja, yko: ys.yong.ko, yrel: ys.yong.rel,
      hh: ys.heesin.hanja, hko: ys.heesin.ko,
      gh: ys.gisin.hanja, gko: ys.gisin.ko,
      johu: ys.johu.active ? ys.johu.hanja : '',
      elemTxt: elemTxt, zeroTxt: zeroTxt, elemCounts: elemCounts,
      profile: ys.profile,
      reasonText: ys.reasonText,
      /* v3.1.1 정통 용신 — 조후·억부 모드 · 한난조습 · 지장간 암장 · 무오행 · 합국 · 12운성 */
      mode: ys.mode.label, modeKey: ys.mode.key, modeText: ys.mode.text,
      climate: ys.climate.gradeLabel, climateGrade: ys.climate.grade, climateText: ys.climate.gradeText,
      hiddenElems: ys.jijangganSummary.hiddenOnly.map(function (h) { return h.hanja; }).join('·'),
      hiddenElemsText: ys.jijangganSummary.hiddenOnlyText,
      trulyAbsent: ys.absentWarnings.map(function (w) { return w.hanja; }).join('·'),
      trulyAbsentText: ys.jijangganSummary.trulyAbsentText,
      relations: ys.relations.map(function (r) { return r.label.replace(/\(.*\)/, '') + ' ' + r.chars + '→' + r.hanja; }).join(' · '),
      unseong: ys.unseong.summary,
      absentWarnings: ys.absentWarnings.map(function (w) { return w.title + ' — ' + w.yearNote; }).join(' '),
      johuNote: ys.johu.note || '', heesinNote: ys.heesinNote || '',
      yongPresence: ys.yong.presenceLabel, flowNote: ys.flowNote,
      /* v3.1.2 월령 조후 · 겉글자 없음·미약 암장 · 대운별 오행 판정 */
      decidedBy: ys.decidedBy || '', johuRule: ys.johuRule ? (ys.johuRule.monthHanja + '월 ' + ys.johuRule.dayStemHanja + ' → ' + ys.johuRule.mainHanja + '(' + ys.johuRule.chars + ') 우선, ' + ys.johuRule.subHanja + ' 보조') : '',
      weakHidden: (ys.weakHiddenWarnings || []).map(function (w) { return w.hanja; }).join('·'),
      weakHiddenText: (ys.weakHiddenWarnings || []).map(function (w) { return w.title + ' ' + w.text + ' ' + w.yearNote; }).join(' '),
      daewoonPlan: (ys.unseong && ys.unseong.daewoonOutlook) ? ys.unseong.daewoonOutlook.map(function (o) {
        return o.name + ' 대운(' + o.startAge + '~' + o.endAge + '세) 천간 ' + o.stem + '(' + o.stemHanja + ') ' + o.stemJudge.label + ' · 지지 ' + o.branch + '(' + o.branchHanja + ') ' + o.branchJudge.label + ' — ' + o.memo;
      }).join(' / ') : '',
      /* v3.1.5 함께 쓰는 기운(보조 용신) · 지지 통근 · 병합 근거 · 합국 기신 가드 */
      subYong: ys.subYong ? (ys.subYong.hanja + '(' + ys.subYong.ko + '·' + ys.subYong.rel + ')') : '',
      subYongText: ys.subYong ? ys.subYong.text : '',
      yongRootText: ys.yongRoot ? ys.yongRoot.text : '',
      blendText: ys.blend ? ys.blend.text : '',
      guardText: ys.guardText || '',
      /* v3.1.6 금백수청(金白水淸) 4칸 예외 — 辛酉·辛戌·癸酉·癸戌 월령(용신·희신 金·水 · 기신 木·火) */
      geumbaek: ys.geumbaek && ys.geumbaek.applies ? (ys.geumbaek.name + ' 월령 금백수청(金白水淸)') : '',
      geumbaekText: ys.geumbaekText || '',
      y27name: ny.name, y27sg: ny.stemGod, y27bg: ny.branchGod, y27kw: ny.keywords.join('·'),
      y27stem: y27.stem.char, y27sl: y27.stem.label, y27branch: y27.branch.char, y27bl: y27.branch.label,
      y27head: y27.headline,
      /* v3.1.3: 연도 자동 전환 — 전 화면·템플릿 공용 기준 연도 */
      year: ty, yearPillar: ny.name, yearNameKo: ny.nameKo, yearLabel: ty + ' ' + ny.nameKo + '년',
      goodMonths: ny.goodMonths, cautionMonths: ny.cautionMonths, monthSummary: ny.monthSummary,
      nySummary: ny.summary, nyKeys: ny.keywords,
      topics: topics,
      today: dl.name, todayKo: dl.nameKo, tsg: dl.stemGod, tbg: dl.branchGod,
      zodiac: ch.zodiac,
      hourUnknown: !!ch.hourUnknown
    };
    ctx.topic = function (k) { return topics[k] || ''; };
    return ctx;
  }

  /* ── v2.7.0 실서버로 보내는 구조화 사주 JSON (설계안 3.3) ──────────
     성명·생년월일·출생시각·양음력은 넣지 않는다. 계산 결과(간지·십신·지장간·오행·
     강약·용신·대운·2027 세운·오늘 일진·띠·나이대)만 보낸다. */
  function ageBandOf(chart, d) {
    var G = root.GodamCore;
    if (!G || !chart || !chart.solar) return '';
    var man = null;
    try { man = G.manAge(chart.solar.y, chart.solar.m, chart.solar.d, d); } catch (e) { man = null; }
    if (man === null || man === undefined || man < 0 || !isFinite(man)) return '';
    return (Math.floor(man / 10) * 10) + 's';
  }

  function buildChartPayload(chart, now) {
    var G = root.GodamCore;
    if (!G || !chart || !chart.pillars) return null;
    var d = now || new Date();
    var dm = chart.dayMaster;
    var out = {
      v: 1,
      gender: chart.gender === 'F' ? 'F' : 'M',
      dayMaster: G.STEMS[dm],
      dayMasterElement: G.ELEM[G.STEM_ELEM[dm]] || G.ELEM_KO[G.STEM_ELEM[dm]] || ''
    };
    var band = ageBandOf(chart, d);
    if (band) out.ageBand = band;

    var order = ['year', 'month', 'day', 'hour'];
    var pillars = {}, tenGods = {}, jangan = {};
    order.forEach(function (k) {
      var q = chart.pillars[k];
      if (!q || q.stem < 0 || q.branch < 0) return;
      pillars[k] = [G.STEMS[q.stem], G.BRANCHES[q.branch]];
      tenGods[k] = [q.stemGod || '', q.branchGod || ''];
      var jg = '';
      try { jg = G.janganInfo(q.branch, dm).map(function (x) { return x.char; }).join(''); } catch (e) { jg = ''; }
      jangan[k] = jg;
    });
    if (Object.keys(pillars).length) out.pillars = pillars;
    if (Object.keys(tenGods).length) out.tenGods = tenGods;
    if (Object.keys(jangan).length) out.jangan = jangan;

    var rd = null, ys = null;
    try { rd = G.buildReading(chart, { nowYear: d.getFullYear() }); } catch (e) { rd = null; }
    try { ys = G.buildYongshin(chart, { year: targetYearAt(d) }); } catch (e) { ys = null; }

    if (rd && rd.elements && rd.elements.bars) {
      var elements = {};
      rd.elements.bars.forEach(function (b) { elements[b.elem] = b.count; });
      out.elements = elements;
    }
    if (ys) {
      out.strength = ys.strength ? ys.strength.level : '';
      out.yongshin = ys.yong ? ys.yong.hanja : '';
      out.huisin = ys.heesin ? ys.heesin.hanja : '';
      out.gisin = ys.gisin ? ys.gisin.hanja : '';
      out.yongshinReason = ys.reasonText || '';
      /* v3.1.1 정통 용신 — mode · climate · hiddenElems · trulyAbsent · relations · unseong · absentWarnings */
      out.mode = ys.mode ? (ys.mode.label + (ys.mode.decidedBy ? ' (' + ys.mode.decidedBy + ')' : '')) : '';
      out.climate = ys.climate ? ys.climate.gradeLabel : '';
      out.johuRule = ys.johuRule ? (ys.johuRule.monthHanja + '월 ' + ys.johuRule.dayStemHanja + ' → ' + ys.johuRule.mainHanja + '(' + ys.johuRule.chars + ') 우선, ' + ys.johuRule.subHanja + ' 보조') : '';
      out.weakHidden = ys.weakHiddenWarnings ? ys.weakHiddenWarnings.map(function (w) { return w.hanja; }) : [];
      out.weakHiddenWarnings = ys.weakHiddenWarnings ? ys.weakHiddenWarnings.slice(0, 5).map(function (w) { return w.title + ' — ' + w.yearNote; }) : [];
      out.daewoonPlan = (ys.unseong && ys.unseong.daewoonOutlook) ? ys.unseong.daewoonOutlook.map(function (o) { return o.name + '(' + o.stemHanja + o.stemJudge.label + '/' + o.branchHanja + o.branchJudge.label + ')'; }) : [];
      out.hiddenElems = ys.jijangganSummary ? ys.jijangganSummary.hiddenOnly.map(function (h) { return h.hanja; }) : [];
      out.trulyAbsent = ys.absentWarnings ? ys.absentWarnings.map(function (w) { return w.hanja; }) : [];
      out.relations = ys.relations ? ys.relations.slice(0, 8).map(function (r) { return r.label.replace(/\(.*\)/, '') + ' ' + r.chars + '→' + r.hanja; }) : [];
      out.unseong = ys.unseong ? ys.unseong.summary : '';
      out.absentWarnings = ys.absentWarnings ? ys.absentWarnings.slice(0, 5).map(function (w) { return w.title + ' — ' + w.yearNote; }) : [];
      out.flowNote = ys.flowNote || '';
      /* v3.1.5 함께 쓰는 기운(보조 용신) · 지지 통근 · 병합 근거 · 합국 기신 가드 */
      out.subYong = ys.subYong ? (ys.subYong.hanja + '(' + ys.subYong.ko + '·' + ys.subYong.rel + ')') : '';
      out.yongRoot = ys.yongRoot ? ys.yongRoot.text : '';
      out.blend = ys.blend ? ys.blend.text : '';
      out.guardText = ys.guardText || '';
      /* v3.1.6 금백수청(金白水淸) 4칸 예외 — 辛酉·辛戌·癸酉·癸戌 월령(용신·희신 金·水 · 기신 木·火) */
      out.geumbaek = ys.geumbaek && ys.geumbaek.applies ? (ys.geumbaek.name + ' 월령 금백수청(金白水淸)') : '';
      out.geumbaekText = ys.geumbaekText || '';
    }

    var dw = rd && rd.fortune ? rd.fortune.daewoon : null;
    if (dw) {
      out.daewoon = {
        current: dw.before ? '' : (dw.name || ''),
        ageRange: (dw.before ? '' : ((dw.startAge || '') + '–' + (dw.endAge || ''))),
        unknown: !!dw.before
      };
    }

    try {
      var nb = G.buildNobleGuide(chart, { year: targetYearAt(d) });
      var y27 = nb && (nb.yearLuck || nb.year2027);
      if (y27) {
        var sk = y27.stem ? y27.stem.key : '', bk = y27.branch ? y27.branch.key : '';
        var grade = (sk === 'yong' || bk === 'yong') ? '용신'
          : (y27.goodCount > 0 ? '희신' : (y27.badCount > 0 ? '기신' : '평'));
        out.seyoon2027 = { pillar: y27.pillar || '', grade: grade, headline: y27.headline || '' };
        out.seyoonYear = { year: targetYearAt(d), pillar: y27.pillar || '', nameKo: y27.nameKo || '', grade: grade, headline: y27.headline || '' };
      }
    } catch (e) { /* 세운 계산 실패 시 생략 */ }

    try {
      var dl = G.dayLuck(d.getFullYear(), d.getMonth() + 1, d.getDate(), dm);
      if (dl) {
        out.today = {
          date: d.getFullYear() + '-' + (d.getMonth() + 1 < 10 ? '0' : '') + (d.getMonth() + 1) + '-' + (d.getDate() < 10 ? '0' : '') + d.getDate(),
          iljin: dl.name || '',
          tenGodOfDay: dl.stemGod || ''
        };
      }
    } catch (e) { /* 일진 계산 실패 시 생략 */ }
    if (chart.zodiac) out.zodiac = chart.zodiac;
    return out;
  }

  /* 최근 6개 대화만 { role, content } 로 (서버 history 상한과 동일) */
  function historyOf(msgs) {
    if (!Array.isArray(msgs)) return [];
    return msgs.filter(function (m) { return m && typeof m.t === 'string' && m.t.trim(); })
      .slice(-HISTORY_LIMIT)
      .map(function (m) {
        return { role: m.r === 'u' ? 'user' : 'assistant', content: String(m.t).slice(0, HISTORY_ITEM_CHARS) };
      });
  }

  /* ── 캐릭터 첫인사 (오프라인 템플릿 · LLM 0원) ─────────────────────── */
  function greeting(id, tone, ctx) {
    switch (id) {
      case 'cheongdam': return '반갑습니다. 일간 ' + ctx.dmHanja + ', 용신 ' + ctx.yh + '(' + ctx.yko + ')의 원국을 펼쳐 보았습니다. 오늘은 어떤 이야기가 궁금하시지요?';
      case 'daon': return '안녕하세요, 다온이에요. ' + ctx.dmHanja + ' 일간이시군요 — 단단해 보여도 속은 누구보다 다정한 분이에요. 편하게 이야기해 주세요.';
      case 'jigeon': return '앉으세요. ' + ctx.dmHanja + ' 일간, 용신 ' + ctx.yh + '(' + ctx.yko + ') — 핵심부터 짚어 드릴게요. 무엇이 궁금하십니까?';
      case 'haru': return tone === 'jon'
        ? '안녕하세요! 하루예요. ' + ctx.dmHanja + ' 일간이시군요 — 오늘 ' + ctx.today + '日 일진부터 가볍게 얘기해 봐요.'
        : '안녕~ 나 하루야! ' + ctx.dmHanja + ' 일간이라며? 오늘 ' + ctx.today + '日이니까 일진부터 가볍게 얘기해 보자 ㅋ';
      case 'wolha': return '달빛이 원국 위로 내려앉았네요. ' + ctx.dmHanja + ' 일간, 용신 ' + ctx.yh + '(' + ctx.yko + ') — 오늘은 어떤 인연이 궁금하세요?';
      case 'seungjin': return '안녕하세요, 승진이 코치입니다. ' + ctx.dmHanja + ' 일간·용신 ' + ctx.yh + '(' + ctx.yko + ') 기준으로 커리어를 정리해 드릴게요. 지금 가장 고민되는 지점은 어디인가요?';
      case 'yeonmot': return '안녕하세요, 서연 쌤입니다. ' + ctx.dmHanja + ' 일간, 용신 ' + ctx.yh + '(' + ctx.yko + ')의 결을 보면 지금은 마음의 균형을 다시 맞추기 좋은 때예요. 편하게 이야기 나누어요.';
      case 'muyeong': return '…' + ctx.dmHanja + ' 일간, 용신 ' + ctx.yh + '. 궁금한 것을 말하세요. 짧게 답하겠습니다.';
      case 'cheongsong': return '반갑습니다. 일간 ' + ctx.dmHanja + ', 용신 ' + ctx.yh + '(' + ctx.yko + ')로 판정된 원국입니다. 어떤 근거가 궁금하신지 말씀해 주세요.';
      case 'dallae': return '어서 오세요. ' + ctx.dmHanja + ' 일간에 용신 ' + ctx.yh + '(' + ctx.yko + ')이네요. 숨 한 번 고르고, 지금 마음부터 이야기해 주세요.';
      case 'monghae': return '어서 오세요, 꿈의 문이 열려 있네요. ' + ctx.dmHanja + ' 일간에 용신 ' + ctx.yh + '(' + ctx.yko + ') — 오늘 밤 어떤 꿈을 꾸셨나요?';
      case 'pilseung': return '안녕하세요, 이든 코치예요. ' + ctx.dmHanja + ' 일간·용신 ' + ctx.yh + '(' + ctx.yko + ') 기준으로 공부 페이스를 같이 짜 드릴게요. 지금 목표부터 말씀해 주세요.';
      case 'saebom': return '반갑습니다. ' + ctx.dmHanja + ' 일간에 용신 ' + ctx.yh + '(' + ctx.yko + ') — 새로운 계절을 준비하기 좋은 원국이네요. 어떤 선택이 고민이신가요?';
      case 'donbok': return '반갑습니다, 재원 디렉터입니다. ' + ctx.dmHanja + ' 일간에 용신 ' + ctx.yh + '(' + ctx.yko + ') — 재물의 흐름부터 차분히 짚어 드리겠습니다. 어떤 부분이 궁금하십니까?';
      default: return '반갑습니다. 무엇이 궁금하시지요?';
    }
  }

  /* ── 내 사주 맞춤 한 줄 핵심 요약 (실제 계산값 + 캐릭터 말투) ──────── */
  function summary(id, tone, ctx) {
    var y27 = ctx.yearLabel + '은 ' + ctx.y27sg + '·' + ctx.y27bg + ' — ' + ctx.y27kw + '의 해';
    var y27n = ctx.year + '년은 천간 ' + ctx.y27stem + '(' + ctx.y27sl + ')·지지 ' + ctx.y27branch + '(' + ctx.y27bl + ') — ' + ctx.y27kw + '의 해';
    switch (id) {
      case 'cheongdam': return ctx.dmHanja + ' 일간·용신 ' + ctx.yh + '(' + ctx.yko + '·' + ctx.yrel + ') — ' + ctx.elemTxt + ' 분포로 ' + ctx.strength + '. ' + ctx.yko + ' 기운을 기르는 일이 곧 복이 되고, ' + y27 + '입니다.';
      case 'daon': return ctx.dmHanja + ' 일간 — ' + ctx.kw.join('·') + ', 그 속에 다정한 마음이 숨어 있어요. 용신 ' + ctx.yh + '(' + ctx.yko + ')처럼 ' + ctx.profile.role + ' 곁에서 빛나고, ' + y27n + '예요.';
      case 'jigeon': return '결론. ' + ctx.dmHanja + ' 일간·용신 ' + ctx.yh + '(' + ctx.yko + ') — 지금은 벌이기보다 ' + ctx.yrel + '을 쌓아 뒤를 받칠 때입니다. ' + ctx.yearLabel + '은 ' + ctx.y27sg + '·' + ctx.y27bg + ', ' + ctx.y27kw + '의 해 — 준비된 자리에 앉으세요.';
      case 'haru': return tone === 'jon'
        ? '오늘 ' + ctx.today + '日, ' + ctx.dmHanja + ' 일간 기준 ' + ctx.tsg + ' 기운이 도는 날이에요. 용신 ' + ctx.yh + '(' + ctx.yko + ') 기운을 챙기면 좋고, ' + y27 + '예요.'
        : '오늘 ' + ctx.today + '日, 네 ' + ctx.dmHanja + ' 일간엔 ' + ctx.tsg + ' 기운이 도는 날이야. 용신 ' + ctx.yh + '(' + ctx.yko + ') 기운 챙기면 운이 트이고, ' + y27 + '야 ㅋ';
      case 'wolha': return '달빛이 ' + ctx.yh + '(' + ctx.yko + ') 기운을 부르네요. ' + ctx.dmHanja + ' 일간의 인연은 ' + ctx.profile.role + '에게서 옵니다. ' + ctx.year + ' ' + ctx.y27branch + '(' + ctx.y27bl + ')의 해, ' + ctx.y27kw + '의 결이 인연의 문을 두드려요.';
      case 'seungjin': return '정리하면 ' + ctx.dmHanja + ' 일간·용신 ' + ctx.yh + '(' + ctx.yko + ') — 지금은 승진 명분(성과·문서)을 쌓을 구간입니다. ' + ctx.yearLabel + '은 ' + ctx.y27sg + '·' + ctx.y27bg + ', ' + ctx.y27kw + '의 해 — 커리어의 문이 열려요.';
      case 'yeonmot': return ctx.dmHanja + ' 일간·용신 ' + ctx.yh + '(' + ctx.yko + ') — ' + ctx.elemTxt + ' 분포 속에서 마음의 균형은 ' + ctx.yko + ' 기운을 일상에 두는 데서 풀립니다. ' + y27n + '예요.';
      case 'muyeong': return ctx.dmHanja + ' 일간, 용신 ' + ctx.yh + '(' + ctx.yko + '). 사람은 ' + ctx.profile.role + ' 곁에 두세요. ' + ctx.year + ' ' + ctx.y27stem + '(' + ctx.y27sl + ')·' + ctx.y27branch + '(' + ctx.y27bl + ') — 서두르지 않으면 됩니다.';
      case 'cheongsong': return '근거는 겉글자 분포 ' + ctx.elemCounts + '에 지장간 가중과 합국을 더한 세력입니다. 한난조습은 ' + ctx.climate + ', 용신 기준은 ' + ctx.mode + ' — ' + ctx.strength + ', 용신 ' + ctx.yh + '(' + ctx.yko + '·' + ctx.yrel + ') · 희신 ' + ctx.hh + ' · 기신 ' + ctx.gh + '로 판정됩니다. ' + ctx.year + ' ' + ctx.yearPillar + '년은 천간 ' + ctx.y27stem + ' ' + ctx.y27sl + '·지지 ' + ctx.y27branch + ' ' + ctx.y27bl + ' — ' + ctx.y27kw + '의 해입니다.';
      case 'dallae': return ctx.dmHanja + ' 일간에 용신 ' + ctx.yh + '(' + ctx.yko + ') — 마음이 어지럽다면 ' + ctx.yko + ' 기운을 닮은 5분의 호흡이 필요해요. ' + y27 + ', 지금의 지침은 지나가는 구간이에요.';
      case 'monghae': return '오늘은 ' + ctx.today + '日 ' + ctx.tsg + ' 기운 — 꿈의 상징이 오늘 일진과 만나요. ' + ctx.dmHanja + ' 일간·용신 ' + ctx.yh + '(' + ctx.yko + '), ' + y27n + '예요.';
      case 'pilseung': return ctx.dmHanja + ' 일간·용신 ' + ctx.yh + '(' + ctx.yko + ') — 집중력은 오전 ' + ctx.yh + '(' + ctx.yko + ') 기운이 도는 시간대가 가장 좋아요. ' + y27 + ', 계획대로 쌓으면 문이 열립니다.';
      case 'saebom': return ctx.dmHanja + ' 일간·용신 ' + ctx.yh + '(' + ctx.yko + ') — 인생 2막에는 ' + ctx.profile.roles.slice(0, 2).join('·') + ' 같은 사람 곁의 일이 새 씨앗이 됩니다. ' + y27n + '예요.';
      case 'donbok': return ctx.dmHanja + ' 일간에 용신 ' + ctx.yh + '(' + ctx.yko + ') — 재물은 ' + ctx.yrel + '의 문에서 들어옵니다. ' + y27 + '라 수입 줄기가 갈라집니다.';
      default: return ctx.dmHanja + ' 일간·용신 ' + ctx.yh + ' — ' + y27 + '입니다.';
    }
  }

  /* ── 추천 질문 칩 4개 (캐릭터별 · 용신 등 실제 값 반영) ────────────── */
  function chips(id, ctx) {
    var c = getChar(id);
    if (!c) return [];
    return c.chips.map(function (s) { return s.replace('{YONG}', ctx.yh + '(' + ctx.yko + ')').replace(/\{YEAR\}/g, String(ctx.year)); });
  }

  /* ── 오프라인 규칙 기반 데모 답변 (질문 키워드 → 실제 계산값) ──────── */
  function demoBody(ctx, q) {
    var t = String(q || '');
    var G = root.GodamCore;
    if (/조심할 달|조심할|주의할 달|불리한 달/.test(t)) {
      var cm = ctx.cautionMonths || [], gm = ctx.goodMonths || [];
      return ctx.year + '년 조심할 달은 ' + (cm.length ? cm.join('·') + '월' : '뚜렷이 없습니다') + '입니다. ' +
        (gm.length ? '흐름이 순조로운 달은 ' + gm.join('·') + '월입니다. ' : '') +
        '조심할 달에는 큰 결정과 큰 지출을 한 박자 늦추고 기본을 지키는 편이 좋습니다.';
    }
    if (/꿈/.test(t)) {
      var res = null;
      try { res = G.dreamSearch(t.replace(/꿈\s*해석|꿈|꿈이야기/g, ' ').trim() || t, {}); } catch (e) { res = null; }
      if (res && res.total && res.items && res.items[0]) {
        var e = res.items[0];
        return '꿈해몽 사전에서 「' + e.title + '」(' + e.grade + ')을 찾았습니다. ' + e.text +
          ' 오늘은 ' + ctx.today + '日 ' + ctx.tsg + ' 기운이 도는 날이니 ' + e.tip;
      }
      return '꿈의 내용을 조금 더 구체적으로 적어 주시면 꿈해몽 사전에서 찾아 드릴게요. 오늘 ' + ctx.today + '日 ' +
        ctx.dmHanja + ' 일간 기준 ' + ctx.tsg + ' 기운이 도는 날 — ' + godTip(ctx.tsg);
    }
    if (/연애|인연|재회|궁합|결혼|사랑|마음|성향|사람|관계|대인|지쳐|외로/.test(t)) {
      return ctx.topic('people') + ' 용신 ' + ctx.yh + '(' + ctx.yko + '·' + ctx.yrel + ')의 인연은 ' + ctx.profile.role +
        ' — ' + ctx.profile.who + '. ' + ctx.profile.env;
    }
    if (/돈|재물|재테크|투자|지출|사업|수입|연봉|소비|저축|재산/.test(t)) {
      return ctx.topic('wealth') + ' 일간 ' + ctx.dmHanja + ' 기준 기신 ' + ctx.gh + '(' + ctx.gko + ') 기운이 강한 달에는 큰 지출을 한 박자 늦추세요.';
    }
    if (/이직|승진|직장|회사|시험|공시|수능|자격|공부|학업|자녀|은퇴|재취업|창업|2의 인생|제2|인생|커리어/.test(t)) {
      return ctx.topic('work') + ' ' + ctx.yearLabel + '은 ' + ctx.y27sg + '·' + ctx.y27bg + ' — ' + ctx.y27kw + '의 해입니다.';
    }
    if (/건강|잠|수면|번아웃|불안|스트레스|쉬어야|피곤/.test(t)) {
      return ctx.topic('health');
    }
    if (/오늘|일진|이번 주|띠|운세|뭐 했으면/.test(t)) {
      return '오늘은 ' + ctx.today + '日, 일간 ' + ctx.dmHanja + ' 기준 천간 ' + ctx.tsg + '·지지 ' + ctx.tbg +
        '의 기운이 도는 날입니다. ' + godTip(ctx.tsg) + ' ' + ctx.zodiac + '인 당신에게는 ' + ctx.todayKo + '일의 기운이 한층 또렷하게 다가옵니다.';
    }
    if (/용신|귀인|희신|기신|격국|대운|사주|오행|강약/.test(t)) {
      return '일간 ' + ctx.dmHanja + '의 용신은 ' + ctx.yh + '(' + ctx.yko + '·' + ctx.yrel + '), 희신은 ' + ctx.hh + ', 기신은 ' + ctx.gh +
        '입니다. 근거: ' + ctx.reasonText + '. 한난조습은 ' + ctx.climate + ' — 용신 기준은 ' + ctx.mode + '입니다. ' +
        (ctx.johuRule ? '월령 조후는 ' + ctx.johuRule + '입니다. ' : '') +
        (ctx.hiddenElems ? '지장간에 암장된 기운은 ' + ctx.hiddenElems + '(' + ctx.hiddenElemsText + ')으로 실근 자격을 인정하되 겉글자보다 약하게 봅니다. ' : '') +
        (ctx.weakHidden ? '겉글자 없이 지장간에 미약하게만 숨어 있는 오행은 ' + ctx.weakHidden + '입니다 — 용신·희신으로 억지로 채우지 않고, 대운·세운으로 강하게 들어올 때 건강·손실 균형을 살피세요. ' : '') +
        (ctx.trulyAbsent ? '원국에 온전히 없는 오행은 ' + ctx.trulyAbsent + '입니다 — 없는 오행은 용신으로 채우지 않고, 그 기운이 들어오는 운에는 건강·지출·관계의 균형을 살피세요. ' : '') +
        (ctx.relations ? '합국은 ' + ctx.relations + '. ' : '') +
        '생활에서는 방향은 ' + ctx.profile.direction + ' 쪽, 색은 ' + ctx.profile.color + ' 계열을 곁에 두고, ' + ctx.profile.env;
    }
    /* 기본: {기준 연도} 총운 + 월별 요약 */
    return '일간 ' + ctx.dmHanja + ' — ' + ctx.nature + ' · ' + ctx.strength + ' · 한난조습 ' + ctx.climate + ' · 용신 ' + ctx.yh + '(' + ctx.yko + '·' + ctx.yrel +
      ')·희신 ' + ctx.hh + '·기신 ' + ctx.gh + ' (' + ctx.mode + '). ' +
      (ctx.weakHidden ? '겉글자 없음·미약 암장 오행 ' + ctx.weakHidden + '은 채우지 말고 유입 시 건강·손실 균형을 살펴보세요. ' : '') +
      (ctx.trulyAbsent ? '원국에 온전히 없는 오행 ' + ctx.trulyAbsent + '은 억지로 채우기보다 유입 시 건강·손실 균형을 살피는 편이 좋습니다. ' : '') +
      ctx.yearLabel + '은 ' + ctx.y27sg + '·' + ctx.y27bg + ' — ' + ctx.y27kw + '의 해입니다. ' + ctx.monthSummary;
  }

  /* 하루(반말) — MZ 친구 말투 전용 짧은 답변 (같은 계산값 사용) */
  function godTipBan(god) {
    var g = god || '';
    if (g.indexOf('비견') >= 0 || g.indexOf('겁재') >= 0) return '친구랑 힘 합치는 건 좋은데 경쟁은 살짝 피해 ㅋ';
    if (g.indexOf('식신') >= 0 || g.indexOf('상관') >= 0) return '하고 싶던 거 하나 꺼내 봐 — 표현·기획이 잘 풀려 ㅋ';
    if (g.indexOf('재성') >= 0) return '작은 지출·수입 한 번씩 확인해 봐 ㅋ';
    if (g.indexOf('관성') >= 0) return '맡은 일만 깔끔하게 해내면 신뢰가 쌓여 ㅋ';
    if (g.indexOf('인성') >= 0) return '공부·문서·쉬기 중 하나에 시간 써 봐 ㅋ';
    return '기본만 지키면 차분하게 흘러가 ㅋ';
  }
  function haruBanAnswer(ctx, q) {
    var t = String(q || '');
    if (/조심할 달|조심할|주의할 달/.test(t)) {
      var cm = ctx.cautionMonths || [], gm = ctx.goodMonths || [];
      return ctx.year + '년 조심할 달은 ' + (cm.length ? cm.join('·') + '월이야' : '딱히 없어') + '. ' +
        (gm.length ? '순조로운 달은 ' + gm.join('·') + '월이고, ' : '') + '조심할 달엔 큰 결정·큰 지출은 한 박자 늦춰 ㅋ';
    }
    if (/꿈/.test(t)) {
      var res = null;
      try { res = root.GodamCore.dreamSearch(t.replace(/꿈\s*해석|꿈|꿈이야기/g, ' ').trim() || t, {}); } catch (e) { res = null; }
      if (res && res.total && res.items && res.items[0]) {
        var e = res.items[0];
        return '꿈해몽 사전에서 「' + e.title + '」(' + e.grade + ') 찾았어! ' + e.text + ' 한마디: ' + e.tip;
      }
      return '꿈 내용을 좀 더 구체적으로 적어 주면 사전에서 찾아 줄게. 오늘 ' + ctx.today + '日 ' + ctx.dmHanja + ' 기준으론 ' + ctx.tsg + ' 기운 도는 날이야 ㅋ';
    }
    if (/연애|인연|재회|궁합|결혼|사랑|마음|성향|사람|관계|대인|지쳐/.test(t)) {
      return '네 ' + ctx.dmHanja + ' 일간에 용신 ' + ctx.yh + '(' + ctx.yko + ') — 인연은 ' + ctx.profile.role + ' 쪽이야. ' + ctx.profile.who +
        '. ' + ctx.year + '년엔 ' + ctx.y27sg + '·' + ctx.y27bg + '의 해라서 ' + ctx.y27kw + ' 결이 인연에 들어와 ㅋ 만남은 ' + ctx.profile.direction + ' 쪽, ' + ctx.profile.color + ' 색이 잘 맞아.';
    }
    if (/돈|재물|재테크|투자|지출|사업|수입|연봉|소비|저축/.test(t)) {
      return ctx.yearLabel + '은 ' + ctx.y27sg + '·' + ctx.y27bg + ' — ' + ctx.y27kw + '의 해야. 돈은 한 번에 크게보다 조금씩 자주 들어오는 쪽이라, 기신 ' + ctx.gh + '(' + ctx.gko + ') 기운 강한 달만 피하면 돼 ㅋ';
    }
    if (/이직|승진|직장|회사|시험|공시|수능|자격|공부|학업|자녀|은퇴|재취업|창업|인생|커리어/.test(t)) {
      return ctx.year + '년은 ' + ctx.y27sg + '·' + ctx.y27bg + ' — ' + ctx.y27kw + '의 해야! ' + ctx.strength + '이고 용신 ' + ctx.yh + '(' + ctx.yko + ')라 기회는 준비된 자리에 와 ㅋ 꾸준함이 이겨.';
    }
    if (/건강|잠|수면|번아웃|불안|스트레스|쉬어야|피곤/.test(t)) {
      return '마음이 과열됐으면 ' + ctx.yko + ' 기운으로 식혀 줘 — 오늘 5분 숨 고르기, 밤엔 화면 끄기! ' + ctx.year + ' ' + ctx.y27kw + '의 해라 지금 피곤은 지나가는 구간이야 ㅋ';
    }
    if (/오늘|일진|이번 주|띠|운세|뭐 했으면/.test(t)) {
      return '오늘 ' + ctx.today + '日! 네 일간 ' + ctx.dmHanja + ' 기준으론 ' + ctx.tsg + ' 기운 도는 날이야. ' + godTipBan(ctx.tsg).replace(/\s*ㅋ$/, '') +
        ' ' + ctx.zodiac + '인 너한테는 ' + ctx.todayKo + '일 기운이 더 또렷해 ㅋ';
    }
    if (/용신|귀인|희신|기신|격국|대운|사주|오행|강약/.test(t)) {
      return '일간 ' + ctx.dmHanja + ' 용신은 ' + ctx.yh + '(' + ctx.yko + '·' + ctx.yrel + '), 희신은 ' + ctx.hh + ', 기신은 ' + ctx.gh + ' 기운이야. ' +
        ctx.reasonText + '. 한난조습은 ' + ctx.climate + ' — 용신 기준은 ' + ctx.mode + '이야. ' +
        (ctx.weakHidden ? '겉글자 없이 미약하게만 숨어 있는 ' + ctx.weakHidden + ' 기운은 억지로 채우지 말고, 대운·세운으로 강하게 들어올 때 건강·손실만 챙겨 봐. ' : '') +
        (ctx.trulyAbsent ? '원국에 온전히 없는 ' + ctx.trulyAbsent + ' 기운은 억지로 채우지 말고, 그 기운이 들어오는 해엔 건강·지출 균형만 챙겨 봐. ' : '') +
        '방향은 ' + ctx.profile.direction + ' 쪽, 색은 ' + ctx.profile.color + ' 계열 챙겨 봐 ㅋ';
    }
    return '일간 ' + ctx.dmHanja + ' · ' + ctx.strength + ' · 한난조습 ' + ctx.climate + ' · 용신 ' + ctx.yh + '(' + ctx.yko + '·' + ctx.yrel + ')·희신 ' + ctx.hh + '·기신 ' + ctx.gh +
      (ctx.weakHidden ? ' · 미약 암장 ' + ctx.weakHidden + '은 채우지 말고 유입만 조심해' : '') +
      (ctx.trulyAbsent ? ' · 없는 오행 ' + ctx.trulyAbsent + '은 채우지 말고 유입만 조심해' : '') +
      '. ' + ctx.yearLabel + '은 ' + ctx.y27sg + '·' + ctx.y27bg + ' — ' + ctx.y27kw + '의 해야 ㅋ 궁금한 거 콕 집어서 다시 물어봐!';
  }

  function demoAnswer(id, tone, ctx, question) {
    if (SAFETY_RE.test(String(question || ''))) {
      return { kind: 'safety', text: SAFETY_TEXT };
    }
    var c = getChar(id) || CHARACTERS[0];
    var ban = (id === 'haru' && tone !== 'jon');
    if (ban) {
      var bBody = haruBanAnswer(ctx, question);
      var bAsk = bBody.indexOf('ㅋ') >= 0 ? c.askBan.replace(/\s*ㅋ$/, '') : c.askBan;
      return { kind: 'demo', text: c.openBan + ' ' + bBody + ' ' + bAsk };
    }
    var open = c.open || c.openJon;
    var ask = c.ask || c.askJon;
    var body = demoBody(ctx, question);
    return { kind: 'demo', text: open + ' ' + body + ' ' + ask };
  }

  /* ── 대화 저장소 (localStorage · 기기 안) ───────────────────────────── */
  function emptyStore() {
    return { v: 1, sessions: {}, prefs: { haruTone: 'ban' }, unlocked: { characters: [] } };
  }
  function loadChatStore() {
    try {
      var raw = root.localStorage.getItem(STORE_KEY);
      if (!raw) return emptyStore();
      var d = JSON.parse(raw);
      if (!d || typeof d !== 'object') return emptyStore();
      if (!d.sessions || typeof d.sessions !== 'object') d.sessions = {};
      if (!d.prefs) d.prefs = { haruTone: 'ban' };
      if (!d.prefs.haruTone) d.prefs.haruTone = 'ban';
      if (!d.unlocked) d.unlocked = { characters: [] };
      if (!Array.isArray(d.unlocked.characters)) d.unlocked.characters = [];
      d.v = 1;
      return d;
    } catch (e) { return emptyStore(); }
  }
  function saveChatStore(store) {
    try {
      /* 오래된 세션부터 정리 (최대 30세션) */
      var keys = Object.keys(store.sessions);
      if (keys.length > MAX_SESSIONS) {
        keys.sort(function (a, b) { return (store.sessions[a].updatedAt || 0) - (store.sessions[b].updatedAt || 0); });
        keys.slice(0, keys.length - MAX_SESSIONS).forEach(function (k) { delete store.sessions[k]; });
      }
      root.localStorage.setItem(STORE_KEY, JSON.stringify(store));
      return true;
    } catch (e) { return false; }
  }
  /* 사주 키 — 저장 명식 id 또는 간지+성별 해시. 이름은 키에 넣지 않는다. */
  function chartKey(chart, recordId) {
    if (recordId) return 'rec:' + recordId;
    var G = root.GodamCore;
    var order = ['year', 'month', 'day', 'hour'];
    var parts = order.map(function (k) {
      var q = chart.pillars[k];
      if (!q || q.stem < 0 || q.branch < 0) return '-';
      return G.STEMS[q.stem] + G.BRANCHES[q.branch];
    });
    return 'tmp:' + parts.join('') + ':' + chart.gender;
  }
  function getSession(store, ckey, charId) {
    var byChart = store.sessions[ckey];
    if (!byChart || !byChart[charId]) return null;
    var s = byChart[charId];
    if (!s || !Array.isArray(s.msgs)) return null;
    return s;
  }
  function putSession(store, ckey, charId, session) {
    if (!store.sessions[ckey]) store.sessions[ckey] = {};
    session.updatedAt = Date.now();
    if (session.msgs.length > MAX_MSGS) {
      session.msgs = session.msgs.slice(0, 2).concat(session.msgs.slice(-(MAX_MSGS - 2)));
    }
    store.sessions[ckey][charId] = session;
    saveChatStore(store);
  }
  function dropSession(store, ckey, charId) {
    if (store.sessions[ckey]) {
      delete store.sessions[ckey][charId];
      if (!Object.keys(store.sessions[ckey]).length) delete store.sessions[ckey];
      saveChatStore(store);
    }
  }

  function gradeCounts() {
    var c = { all: CHARACTERS.length, free: 0, unlock: 0, premium: 0 };
    CHARACTERS.forEach(function (x) { c[x.grade]++; });
    return c;
  }

  root.GodamAI = {
    STORE_KEY: STORE_KEY,
    TOKEN_STORE_KEY: TOKEN_STORE_KEY,
    API_ENDPOINT: API_ENDPOINT,
    HISTORY_LIMIT: HISTORY_LIMIT,
    MAX_Q: MAX_Q,
    CHARACTERS: CHARACTERS,
    GRADE_LABEL: GRADE_LABEL,
    GRADE_HINT: GRADE_HINT,
    FILTERS: FILTERS,
    LEGAL_LINE: LEGAL_LINE,
    DISCLAIMER_AI: DISCLAIMER_AI,
    SAFETY_TEXT: SAFETY_TEXT,
    Adapter: Adapter,
    get: getChar,
    avatarHtml: avatarHtml,
    badgeSvg: badgeSvg,
    buildContext: buildContext,
    buildChartPayload: buildChartPayload,
    historyOf: historyOf,
    greeting: greeting,
    summary: summary,
    chips: chips,
    voice: function (id) { var c = getChar(id); return (c && c.voice) ? c.voice : { pitch: 1, rate: 1 }; },
    demoAnswer: demoAnswer,
    isUnsafe: function (t) { return SAFETY_RE.test(String(t || '')); },
    gradeCounts: gradeCounts,
    loadChatStore: loadChatStore,
    saveChatStore: saveChatStore,
    chartKey: chartKey,
    getSession: getSession,
    putSession: putSession,
    dropSession: dropSession,
    emptyStore: emptyStore
  };
})(typeof window !== 'undefined' ? window : this);
