/* ============================================================================
   고담 만세력 — 사주로 보는 MBTI · 성향 · 진로 · 연애 · 이상형 모듈 v1.2 (무료 앱 v2.8.2 · 2026-12-27)
   ----------------------------------------------------------------------------
   · 외부 API 0원 · 오프라인 전용. 입력된 사주(computeChart 결과)와 클린 코어
     (GodamCore)의 계산값만으로 '사주 MBTI 16유형'과 '일·진로·성향',
     '연애 스타일 · 이상형' 해설을 조합한다.
   · v2.8.2 추가 — GodamCareer.buildLove(ch, opts):
       내 연애 스타일 10유형(일간 음양 × 주격 십신 5묶음) · 키워드 3 · 해석 · 결과 복사
       잘 맞는 이상형 분위기(용신·희신 오행) · 찰떡 궁합 사주 MBTI 2유형(치우친 두 축 반전)
       연애 강점 4 vs 주의할 갈등 패턴 4(과다·부족 오행 · 기신) · 만남의 자리
       2027 丁未년 연애 흐름 1~2문장 · 월하 선생(wolha) · 다온 언니(daon) · 서연 쌤(yeonmot) AI 연결
   · 사주 MBTI 4축(결정론 — 같은 사주 → 항상 같은 결과):
       E ↔ I (외향·발산 ↔ 내향·집중)  : 양(陽) 기운 + 火木 + 식상·재성  vs  음(陰) 기운 + 水金 + 인성·비겁
       S ↔ N (현실·실무 ↔ 직관·통찰)  : 土金 + 재성·관성 + 정재·정관·편재  vs  水木火 + 인성·식상 + 편인·식신·상관
       T ↔ F (논리·원칙 ↔ 공감·관계)  : 金 + 관성 + 편재·편인  vs  木火 + 식상·정인·비겁 + 정인·비견·식신
       J ↔ P (계획·체계 ↔ 유연·적응)  : 관성·정재·정관 + 土金  vs  식상·편재·상관 + 水火
     각 축은 '중립 기대값 대비 상대 비율'로 점수를 내어 0~100% 양방향 게이지로 보여 준다.
   · 사용하는 근거: 일간(오행·음양) · 월지(계절) · 월지 십신·격국 ·
     십신 5묶음 분포 · 십신 10종 개수 · 오행 개수 · 생조 점수(신강/중화/신약) ·
     용신·희신·기신 · 2027 정미년 세운 · 만 나이.
   · 구성:
       상단 — 사주 MBTI 4글자 배지 · 유형 별칭(16유형 자체 집필) · 핵심 해석 · 결과 복사 · 4축 밸런스 게이지
       ① 핵심 기질 & 일하는 스타일 — 키워드 4 + 해설 + 월지 계절 리듬
       ② 잘 맞는 진로 · 직무 TOP 5 — 십신·오행·용신 가중 점수순 + 적합도 + 이유
       ③ 강점 vs 주의할 업무 패턴 — 2단 비교(강점 4 · 주의 4)
       ④ 잘 맞는 환경 & 협업 팁 — 조직↔독립 게이지 + 파트너 MBTI 2유형 + 기신 주의
       ⑤ 연령·상황별 전환 안내 — 만 나이 구간 1줄 현실 팁 + 2027 일·커리어 한 줄
   · 네트워크·저장소 접근 없음. 공식 심리검사가 아닌 재미·탐색용 해설이다.
   ========================================================================== */
(function (root) {
  'use strict';
  var G = root.GodamCore;
  if (!G) return;

  var GROUP_KEYS = ['비겁', '식상', '재성', '관성', '인성'];
  var GROUP_HANJA = { 비겁: '比劫', 식상: '食傷', 재성: '財星', 관성: '官星', 인성: '印星' };
  var GOD_GROUP = {
    '비견': '비겁', '겁재': '비겁', '식신': '식상', '상관': '식상',
    '편재': '재성', '정재': '재성', '편관': '관성', '정관': '관성',
    '편인': '인성', '정인': '인성'
  };
  var MBTI_DISCLAIMER = '공식 심리검사가 아닌, 사주 오행·십신을 바탕으로 풀이한 재미·탐색용 유형입니다.';
  var LOVE_DISCLAIMER = '공식 심리검사가 아닌, 사주 오행·십신을 바탕으로 풀이한 재미·탐색용 분석입니다.';

  /* v3.1.3: 수험 기운의 기준 연도 — 매년 11월 1일부터 다음 해 (앱 newYearTargetYear · 코어 G.newYearTargetYear 와 같은 규칙)
     진로 '일·커리어 한 줄' · 연애 흐름이 해마다 자동으로 바뀐다. */
  function targetYearOf(d) {
    if (G && G.newYearTargetYear) return G.newYearTargetYear(d);
    var t = d instanceof Date ? d : new Date();
    var y = t.getFullYear(), m = t.getMonth() + 1;
    return (m >= 11) ? y + 1 : y;
  }

  /* ── 십신 5묶음 — 일하는 모습·강점·주의·협업 ────────────────────────── */
  var GROUP_WORK = {
    비겁: {
      kw: '주도력',
      style: '내 판단으로 방향을 잡고 앞장서는 힘이 강해요. 맡은 일은 내 일처럼 밀고 나가고, 동료와 힘을 합칠 때 가장 크게 빛납니다.',
      strength: '스스로 서려는 주도력 — 결정이 빠르고 책임을 피하지 않아요.',
      watch: '고집과 경쟁 심리 — 혼자 다 떠안거나 남과 비교하다 지치기 쉬워요.',
      collab: '주도권을 나눠 맡길 수 있고, 말보다 실력으로 신뢰를 주는 동료와 잘 맞아요.'
    },
    식상: {
      kw: '표현력',
      style: '머릿속 생각과 재주를 말과 결과물로 꺼내는 힘이 커요. 기획·제작·설명처럼 새로 만들어 보여 주는 일에서 능률이 오릅니다.',
      strength: '생각을 말과 결과물로 꺼내는 표현력 — 기획·제작·교육에서 빛나요.',
      watch: '말이 앞서거나 일을 벌려 놓기만 하는 과욕 — 하나를 끝맺는 습관이 약이 됩니다.',
      collab: '내 아이디어를 정리해 실행으로 옮겨 줄 꼼꼼한 동료와 짝을 이루면 강해요.'
    },
    재성: {
      kw: '현실감각',
      style: '자원을 챙기고 실질 성과로 끝맺는 감각이 좋아요. 숫자·일정·사람을 관리하는 자리에서 현실적인 성과를 만들어 냅니다.',
      strength: '자원을 관리하고 성과를 끝맺는 힘 — 숫자와 마감에 강해요.',
      watch: '일과 돈에 붙들려 쉬지 못하고, 지나치게 계산적으로 보일 수 있어요.',
      collab: '시작과 영감을 불어넣어 줄 기획·표현형 동료와 함께할 때 결실이 커져요.'
    },
    관성: {
      kw: '책임감',
      style: '맡은 자리와 역할을 다하는 책임감이 커요. 규칙과 질서가 있는 조직 안에서 신뢰를 쌓고, 윗사람과 아래 사람을 잇는 자리에서 힘을 냅니다.',
      strength: '책임감과 원칙 — 조직의 신뢰를 얻고 자리를 지키는 힘.',
      watch: '부담을 혼자 떠안고 기대에 맞추려다 지치기 쉬워요 — 나누어 맡기고 쉬어 가세요.',
      collab: '부담을 나눠 주고 내 편에서 대신 말해 줄 든든한 선배·동료와 잘 맞아요.'
    },
    인성: {
      kw: '흡수력',
      style: '배우고 깊이 생각하며 사람을 키워 내는 힘이 커요. 공부·자격·상담처럼 알고 나누는 일에서 오래 빛나며, 주변의 후원도 잘 받습니다.',
      strength: '배우고 익혀 깊이 나누는 힘 — 학습·자격·상담에서 강해요.',
      watch: '생각과 준비가 길어져 실행이 늦어지기 쉬워요 — 작은 시도부터 시작해 보세요.',
      collab: '생각을 현실로 옮겨 줄 추진력 있는 동료와 함께하면 실행이 빨라져요.'
    }
  };

  var STRENGTH_KW = { strong: '밀어붙이는 추진', balanced: '균형 잡힌 완주', weak: '주변과 함께하는 협업' };

  /* ── 일간 10천간 — 일하는 스타일 ────────────────────────────────────── */
  var DM_WORK = [
    { /* 甲 */ style: '큰 나무처럼 곧게 뻗는 甲木은 목표를 세우면 원칙과 책임감으로 끌고 가는 리더형이에요. 시작하는 힘과 긴 호흡이 강점이고, 내 길만 고집하지 않도록 남의 방법도 들어 보면 팀이 더 커집니다.',
      strengths: ['앞장서서 길을 여는 리더십', '원칙과 책임으로 끝까지 밀고 가는 추진력'],
      watch: ['고집과 융통성 부족', '일을 혼자 다 하려다 지침'], orgBias: 2 },
    { /* 乙 */ style: '화초와 덩굴처럼 유연한 乙木은 어떤 환경에도 부드럽게 적응하고, 섬세한 말솜씨로 사람을 챙기는 조율형이에요. 큰 조직의 촉수처럼 필요한 곳을 찾아 이어 주지만, 속마음을 참다 화가 쌓이지 않게 표현이 필요해요.',
      strengths: ['환경을 읽고 유연하게 적응하는 섬세함', '부드러운 소통으로 사람 사이를 잇는 조율력'],
      watch: ['눈치 보느라 속마음을 참음', '변화가 크면 중심을 잡기 어려움'], orgBias: 6 },
    { /* 丙 */ style: '태양처럼 밝고 열정적인 丙火는 존재 자체로 분위기를 살리고 사람을 끌어당기는 표현형이에요. 무대·영업·발표처럼 앞에 서는 자리에서 빛나지만, 기세가 앞서면 감정 기복과 과한 추진이 생길 수 있어요.',
      strengths: ['분위기를 살리고 사람을 끌어당기는 발산력', '빠른 실행으로 기회를 잡는 열정'],
      watch: ['기세가 앞서 감정 기복·과열이 생김', '마무리 없이 다음 일로 넘어가기 쉬움'], orgBias: -4 },
    { /* 丁 */ style: '등촉처럼 은은하고 따뜻한 丁火는 한 곳에 집중해 깊이 파고드는 전문형이에요. 세밀한 관찰과 사람 마음을 읽는 직관으로 디테일이 필요한 일에서 빛나며, 생각이 많아질 때는 혼자 삭이지 말고 나눠 말하는 것이 좋아요.',
      strengths: ['한 분야를 깊이 파고드는 집중력', '작은 결까지 읽어 내는 섬세한 직관'],
      watch: ['생각이 많아져 예민해짐', '고민을 혼자 삭이다 결정을 미룸'], orgBias: 2 },
    { /* 戊 */ style: '산처럼 중후한 戊土는 포용력과 신뢰감이 커서 사람들이 의지하고 찾아오는 중심형이에요. 조직·관리·중재처럼 누군가를 담아내는 자리에서 힘을 내며, 변화에 둔감해 고집으로 비치지 않게 작은 변화부터 받아들이면 좋아요.',
      strengths: ['흔들리지 않는 신뢰감과 사람을 담는 그릇', '중심을 잡고 조직을 안정시키는 중재력'],
      watch: ['변화에 둔감하고 고집으로 비칠 수 있음', '속 이야기를 잘 안 꺼내 소통이 늦어짐'], orgBias: 10 },
    { /* 己 */ style: '논밭처럼 꼼꼼하고 실속 있는 己土는 맡은 자리를 조용히 잘 가꾸는 실무형이에요. 세부를 챙기고 현실을 착실히 만들어 가는 힘이 좋지만, 걱정이 많아지거나 속을 잘 드러내지 않으니 마음의 여유를 챙겨 주세요.',
      strengths: ['디테일을 챙기고 실무를 착실히 굴러가게 하는 힘', '현실을 가꾸어 신뢰를 쌓는 성실함'],
      watch: ['걱정이 많아지고 마음이 좁아질 수 있음', '속을 드러내지 않아 오해를 삼'], orgBias: 8 },
    { /* 庚 */ style: '쇠와 바위처럼 단단한 庚金은 결단이 빠르고 의리를 지키는 추진형이에요. 어려운 판단이 필요한 자리에서 옳고 그름을 가르며 일을 밀어붙이지만, 직설적인 표현이 단단해 보일 수 있어 부드러운 말을 곁들이면 좋아요.',
      strengths: ['밀어붙이는 추진력과 결단력', '옳고 그름을 가리는 원칙·의리'],
      watch: ['직설적인 말이 차갑게 들릴 수 있음', '밀어붙이다 유연함을 잃기 쉬움'], orgBias: -6 },
    { /* 辛 */ style: '보석처럼 정밀하고 예민한 辛金은 가치 있는 것을 세공하듯 다듬는 장인형이에요. 디테일과 미적 감각, 가치를 알아보는 안목이 뛰어나지만 기준이 높아 자신과 남에게 예민해지기 쉬우니 완벽보다 균형을 택해 보세요.',
      strengths: ['디테일과 미적 감각으로 품질을 높이는 힘', '가치와 본질을 알아보는 안목'],
      watch: ['기준이 높아 자신과 남에게 예민해짐', '완벽을 기다리다 일이 늦어짐'], orgBias: 2 },
    { /* 壬 */ style: '바다와 강처럼 지혜와 포부가 큰 壬水는 흐름을 읽고 넓게 움직이는 전략형이에요. 큰 그림을 보고 유연하게 길을 바꾸는 힘이 있지만, 생각이 넓어 산만해지지 않도록 하나를 정해 끝맺는 힘을 길러 보세요.',
      strengths: ['큰 그림을 보고 흐름을 읽는 지혜', '상황에 맞게 길을 바꾸는 유연한 전략'],
      watch: ['생각이 넓어 산만해지기 쉬움', '여러 길을 열어 두느라 끝맺음이 늦어짐'], orgBias: -8 },
    { /* 癸 */ style: '이슬과 비처럼 섬세한 癸水는 감수성이 풍부하고 스며들 듯 사람을 챙기는 공감형이에요. 조용히 오래 버티는 인내와 섬세한 공감이 강점이지만, 생각이 많아 뒤로 미루지 않도록 작은 결정부터 바로 해 보세요.',
      strengths: ['조용히 오래 버티는 인내와 섬세한 공감', '흐름을 놓치지 않는 관찰력'],
      watch: ['생각이 많아 결정을 뒤로 미룸', '감정을 안으로 삭여 지치기 쉬움'], orgBias: 4 }
  ];

  /* ── 월지 계절 — 일의 리듬 ──────────────────────────────────────────── */
  var SEASON_WORK = [
    { key: 'spring', name: '봄 · 木', title: '시작과 성장의 계절', line: '새로 시작하고 키워 나가는 일에서 리듬을 타요 — 기획·교육·출판처럼 자라게 하는 일이 잘 맞아요.' },   /* 寅卯辰 */
    { key: 'summer', name: '여름 · 火', title: '표현과 확산의 계절', line: '드러내고 알리고 사람을 움직이는 일에서 기운이 오릅니다 — 발표·영업·콘텐츠·강의가 잘 맞아요.' },  /* 巳午未 */
    { key: 'autumn', name: '가을 · 金', title: '결단과 수확의 계절', line: '매듭짓고 정리해 성과로 거두는 일에서 능률이 올라요 — 회계·관리·품질·감사가 잘 맞아요.' },       /* 申酉戌 */
    { key: 'winter', name: '겨울 · 水', title: '지혜와 저장의 계절', line: '깊이 생각하고 자료를 쌓아 준비하는 일에서 힘이 납니다 — 연구·상담·분석·기획이 잘 맞아요.' }         /* 亥子丑 */
  ];
  var SEASON_INDEX = [3, 3, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3];   /* 子丑 겨울 · 寅卯辰 봄 · 巳午未 여름 · 申酉戌 가을 */

  /* ── 진로 · 직무 도메인 10종 ───────────────────────────────────────────
     groups: 십신 묶음별 가중치 · elems: [木, 火, 土, 金, 水] 가중치 */
  var DOMAINS = [
    { id: 'plan', title: '기획 · 전략',
      groups: { '식상': 1.8, '재성': 1.2, '관성': 0.5 }, elems: [1.2, 0.8, 0.5, 0.3, 0.5],
      jobs: ['서비스·사업 기획', '전략기획', 'PM·PO', '컨설턴트'],
      line: '생각을 구조로 정리해 실행 계획으로 옮기는 일' },
    { id: 'tech', title: '전문기술 · 연구',
      groups: { '식상': 1.4, '인성': 1.6 }, elems: [0.4, 0.3, 0.4, 1.3, 1.3],
      jobs: ['엔지니어·개발', '연구개발(R&D)', '데이터 분석', '품질·기술'],
      line: '전문 지식을 깊이 파고들어 기술·연구로 풀어내는 일' },
    { id: 'sales', title: '영업 · 마케팅 · 대인',
      groups: { '재성': 1.6, '식상': 1.1, '비겁': 0.5 }, elems: [0.3, 1.5, 0.5, 0.4, 0.8],
      jobs: ['영업·영업기획', '마케팅·브랜드', '고객관리(CRM)', '사업개발(BD)'],
      line: '사람과 시장을 읽고 설득해 성과를 만드는 일' },
    { id: 'teach', title: '교육 · 상담 · 자문',
      groups: { '인성': 1.8, '식상': 1.2 }, elems: [1.2, 0.5, 0.9, 0.3, 0.6],
      jobs: ['교사·강사', '상담사·코치', '교육 기획·학원', '작가·자문'],
      line: '아는 것과 경험을 풀어 남의 성장을 돕는 일' },
    { id: 'create', title: '창작 · 미디어 · 콘텐츠',
      groups: { '식상': 2.0, '비겁': 0.4 }, elems: [1.0, 1.4, 0.3, 0.5, 0.5],
      jobs: ['콘텐츠 기획·작가', 'PD·영상·방송', '디자인·크리에이터', '광고·카피'],
      line: '느낌과 생각을 콘텐츠·작품으로 꺼내 보여 주는 일' },
    { id: 'finance', title: '재무 · 자산관리',
      groups: { '재성': 2.0, '관성': 0.7 }, elems: [0.3, 0.4, 0.9, 1.5, 0.6],
      jobs: ['회계·경리·세무', '재무기획·자금', '자산관리·투자분석', '구매·원가'],
      line: '숫자와 자원을 정확히 다뤄 돈의 흐름을 지키는 일' },
    { id: 'org', title: '조직 · 행정 · 관리',
      groups: { '관성': 2.0, '인성': 0.8 }, elems: [0.4, 0.4, 1.3, 0.8, 0.4],
      jobs: ['공무원·공공기관', '인사·노무·총무', '운영관리·관리자', '금융·법무 사무'],
      line: '규칙과 책임으로 조직을 안정시키고 일을 굴러가게 하는 일' },
    { id: 'care', title: '의료 · 복지 · 돌봄',
      groups: { '인성': 1.6, '식상': 0.9 }, elems: [0.6, 0.5, 1.1, 0.5, 1.0],
      jobs: ['간호·의료기술', '사회복지·재활', '보육·건강관리', '심리·생활 상담'],
      line: '사람의 몸과 마음을 살피고 곁에서 돌보는 일' },
    { id: 'trade', title: '사업 · 유통 · 무역',
      groups: { '재성': 1.8, '비겁': 0.9, '식상': 0.5 }, elems: [0.3, 0.5, 0.9, 0.8, 1.4],
      jobs: ['자영업·소상공인', '유통·물류·구매', '무역·해외영업', '부동산·서비스업'],
      line: '물건·사람·돈의 흐름을 내 것으로 만들어 수익을 내는 일' },
    { id: 'art', title: '예술 · 디자인 · 감성',
      groups: { '식상': 1.8, '인성': 0.7 }, elems: [1.0, 1.2, 0.3, 0.8, 0.5],
      jobs: ['디자인·일러스트', '음악·공연·영상', '공예·패션·공간', '전시·문화기획'],
      line: '감각과 미적 안목으로 아름다움을 다듬는 일' }
  ];

  var REL_ACTION = {
    비겁: '동료와 힘을 합치고 내 편을 만들어 주세요.',
    식상: '배운 것을 말·글로 꺼내 보여 주세요.',
    재성: '목표를 숫자와 마감으로 구체화하세요.',
    관성: '역할과 책임을 문서로 분명히 하세요.',
    인성: '배움·자격·문서·후원을 가까이 두세요.'
  };

  /* ── 연령 구간별 현실 팁 ─────────────────────────────────────────────── */
  var STAGES = [
    { max: 19, key: 'teens', title: '진로 탐색기 · 10대', line: '좋아하는 것과 잘하는 것의 교집합을 넓혀 보세요 — 동아리·인턴·자격증 경험이 적성의 실마리가 됩니다.' },
    { max: 29, key: 'twenties', title: '쌓는 시기 · 20대', line: '한 분야의 기본기를 3년 이상 깊게 파고들면 30대 선택지가 넓어져요 — 이직은 "배울 것이 남았는가"로 판단하세요.' },
    { max: 39, key: 'thirties', title: '전문화·승진 시기 · 30대', line: '강점 한 가지를 직함으로 만들 때예요 — 관리자 트랙과 전문가 트랙을 나란히 그려 보세요.' },
    { max: 49, key: 'forties', title: '확장·전환 시기 · 40대', line: '쌓은 경험을 후배·조직에 옮기는 동시에, 재취업·사업·강의 같은 제2의 축을 가벼운 부업으로 먼저 시험해 보세요.' },
    { max: 59, key: 'fifties', title: '재편·제2의 인생 시기 · 50대', line: '퇴직은 끝이 아니라 역할 전환이에요 — 상담·강연·자문·소규모 사업처럼 경험을 상품으로 바꿔 보세요.' },
    { max: 200, key: 'senior', title: '지혜 나눔 시기 · 60대+', line: '오래 쌓은 전문성을 강연·상담·집필·멘토링으로 나누면 자리와 보람이 함께 옵니다 — 무리한 확장보다 체력에 맞는 페이스가 중요해요.' }
  ];

  var YEAR_CAREER = {
    비겁: '동료·독립·경쟁의 기운이 커지는 해예요 — 함께하는 일은 좋지만 지출과 과열 경쟁은 다스리세요.',
    식상: '배운 것을 표현하고 새로 시도하기 좋은 해예요 — 기획·콘텐츠·교육에서 성과가 보이기 쉬워요.',
    재성: '실질 성과·수입·관리에서 결실을 챙기는 해예요 — 숫자와 마감을 챙기면 돈이 따라옵니다.',
    관성: '책임·직급·자리의 변화가 오는 해예요 — 문서와 명분을 갖추면 신뢰가 자리를 잡아요.',
    인성: '배움·자격·후원이 따르는 해예요 — 공부와 준비에 투자하면 든든한 바탕이 됩니다.'
  };

  var ORG_DOM = { '비겁': -18, '식상': -10, '재성': 0, '관성': 20, '인성': 12 };
  var ORG_YONG = { '관성': 10, '인성': 8, '재성': 0, '식상': -6, '비겁': -10 };

  /* ── 사주 MBTI 16유형 (자체 집필) ─────────────────────────────────────── */
  var TYPES = {
    ISTJ: { nick: '새기는 실무가', kw: ['원칙', '책임', '꼼꼼'],
      desc: '규칙과 순서를 지키며 맡은 일을 끝까지 해내는 실무형이에요. 숫자와 기한에 강하고, 말보다 결과로 신뢰를 쌓습니다. 다만 갑작스러운 변화 앞에서는 한 박자 쉬어 가는 유연함이 약이 됩니다.' },
    ISFJ: { nick: '다독이는 수호자', kw: ['다정', '성실', '배려'],
      desc: '곁에 있는 사람의 필요를 먼저 알아채고 조용히 챙기는 수호자예요. 꼼꼼한 실무력과 따뜻한 책임감으로 팀의 바탕이 됩니다. 다만 거절을 잘 못 해 지치기 쉬우니 내 몫의 휴식을 챙기세요.' },
    INFJ: { nick: '꿰뚫는 조언자', kw: ['통찰', '신념', '공감'],
      desc: '사람과 흐름의 속뜻을 깊이 읽어 내는 통찰형이에요. 한번 마음먹으면 뜻과 신념을 오래 밀고 갑니다. 생각이 깊은 만큼 완벽을 기다리지 말고, 작게라도 먼저 꺼내 보여 주세요.' },
    INTJ: { nick: '고요한 설계자', kw: ['전략', '논리', '효율'],
      desc: '머릿속에 큰 그림을 그리고 치밀하게 설계하는 전략형이에요. 효율과 논리를 중시하며 혼자서도 해답을 찾아냅니다. 다만 차가워 보이지 않게 과정을 나눠 말하면 사람들이 더 따라옵니다.' },
    ISTP: { nick: '차분한 해결사', kw: ['실전', '집중', '침착'],
      desc: '말수는 적어도 문제 앞에서는 누구보다 빠르게 손을 움직이는 실전형이에요. 도구와 원리를 다루는 감각이 좋고, 급할 때 침착합니다. 계획을 조금만 적어 두면 실력이 오래 갑니다.' },
    ISFP: { nick: '섬세한 감성 장인', kw: ['감각', '온화', '장인'],
      desc: '자기 감각과 취향을 조용히 다듬는 예술가형이에요. 사람과 자연의 결을 섬세하게 느끼고, 자기 방식의 아름다움을 만들어 냅니다. 갈등이 생기면 속으로 삭이지 말고 부드럽게 말해 보세요.' },
    INFP: { nick: '조용한 이상가', kw: ['가치', '공감', '몰입'],
      desc: '마음속에 소중한 가치와 그리움의 그림을 품은 이상가예요. 공감이 깊고, 좋아하는 일에는 끝없이 몰입합니다. 현실의 작은 루틴 하나를 곁들이면 꿈이 오래 이어집니다.' },
    INTP: { nick: '탐구하는 이론가', kw: ['호기심', '분석', '구조'],
      desc: '“왜 그럴까”를 끝까지 파고드는 호기심 많은 분석형이에요. 개념과 구조를 정리하는 데 탁월합니다. 다만 생각만 쌓지 말고 하나를 골라 밖으로 꺼내 보여 주면 빛을 봅니다.' },
    ESTP: { nick: '거침없는 돌파자', kw: ['순발력', '현장', '행동'],
      desc: '눈앞의 기회를 재빨리 잡고 몸으로 부딪혀 길을 여는 돌파형이에요. 현장 감각과 순발력이 뛰어나고, 사람을 시원하게 끌어당깁니다. 다만 충동적인 지출과 말은 한 번 더 챙기세요.' },
    ESFP: { nick: '무대 위의 분위기꾼', kw: ['밝음', '즐거움', '순간'],
      desc: '존재 자체로 무대를 밝히고 사람들의 기분을 띄우는 분위기 메이커예요. 오늘을 즐기고, 함께하는 순간을 살리는 힘이 있습니다. 다만 내일의 계획을 조금만 적어 두면 더 오래 빛납니다.' },
    ENFP: { nick: '불꽃 같은 영감러', kw: ['영감', '열정', '가능성'],
      desc: '새로운 사람과 아이디어에 불꽃처럼 뻗어 가는 영감형이에요. 공감과 상상력이 풍부하고, 사람에게 영감을 줍니다. 여러 불씨 중 하나를 골라 끝까지 지켜 주는 연습이 필요해요.' },
    ENTP: { nick: '재치 있는 도전자', kw: ['재치', '질문', '혁신'],
      desc: '틀을 깨는 질문과 재치로 판을 흔드는 아이디어형이에요. 토론을 즐기고 어디서든 길을 찾아냅니다. 다만 말이 앞서지 않도록 상대의 속도도 살펴 주세요.' },
    ESTJ: { nick: '밀어붙이는 총괄자', kw: ['추진', '규칙', '결과'],
      desc: '목표를 세우고 규칙과 일정으로 팀을 이끌어 결과를 만드는 총괄형이에요. 추진력과 책임감이 강하고, 결정이 빠릅니다. 다만 남의 속도를 기다려 주면 조직이 더 단단해집니다.' },
    ESFJ: { nick: '살뜰한 분위기 리더', kw: ['친화', '책임', '배려'],
      desc: '사람들의 마음과 분위기를 살뜰히 챙기며 팀을 하나로 묶는 관계형 리더예요. 책임감과 친화력이 뛰어납니다. 다만 남의 기대에 맞추느라 나를 잊지 않도록 내 시간을 남겨 두세요.' },
    ENFJ: { nick: '타오르는 기획자', kw: ['열정', '영향력', '기획'],
      desc: '사람의 가능성을 먼저 알아보고 함께 불을 붙이는 기획자형이에요. 말과 열정으로 사람을 모으고, 큰 그림을 현실로 옮깁니다. 다만 남의 몫까지 떠안지 않도록 경계를 그려 주세요.' },
    ENTJ: { nick: '앞장서는 지휘관', kw: ['결단', '전략', '지휘'],
      desc: '큰 목표를 세우고 조직을 끌어 결과로 증명하는 지휘관형이에요. 결단력과 전략이 빠르고, 어려운 결정도 밀고 갑니다. 다만 속도를 늦추고 사람의 이야기를 들으면 더 큰 판을 만듭니다.' }
  };

  var COMPLEMENT_LINE = {
    EI: {
      E: '부딪히기 전에 밖으로 꺼내 주는 추진력이 결정을 앞당깁니다.',
      I: '먼저 듣고 정리해 주는 차분함이 내 추진력의 균형을 잡아 줍니다.'
    },
    SN: {
      S: '현실의 숫자와 일정으로 아이디어를 착지시켜 줍니다.',
      N: '아이디어와 큰 그림을 먼저 던져 주어 시야를 넓혀 줍니다.'
    },
    TF: {
      T: '논리와 원칙으로 기준을 잡아 주어 결정이 빨라집니다.',
      F: '사람의 마음을 읽고 분위기를 챙겨 관계가 오래갑니다.'
    },
    JP: {
      J: '계획과 마감을 단단히 잡아 일이 결과로 이어집니다.',
      P: '상황에 맞게 유연하게 길을 틀어 주어 판이 넓어집니다.'
    }
  };

  function groupOf(god) { return GOD_GROUP[god] || null; }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function uniq(arr) {
    var out = [], seen = {};
    arr.forEach(function (x) { if (x && !seen[x]) { seen[x] = 1; out.push(x); } });
    return out;
  }
  function bucket10(pct) { return clamp(Math.round(pct / 10), 0, 10); }
  function bucket20(pct) { return clamp(Math.round(pct / 5), 0, 20); }

  /* ── 사주 MBTI: 십신 10종 개수 · 양기 비율 ─────────────────────────── */
  function godCountsOf(ch) {
    var gc = { 비견: 0, 겁재: 0, 식신: 0, 상관: 0, 편재: 0, 정재: 0, 편관: 0, 정관: 0, 편인: 0, 정인: 0 };
    ['year', 'month', 'hour'].forEach(function (k) {
      var p = ch.pillars[k];
      if (p.stem >= 0 && p.stemGod && gc[p.stemGod] != null) gc[p.stemGod]++;
    });
    ['year', 'month', 'day', 'hour'].forEach(function (k) {
      var p = ch.pillars[k];
      if (p.branch >= 0 && p.branchGod && gc[p.branchGod] != null) gc[p.branchGod]++;
    });
    var total = 0, k;
    for (k in gc) { if (Object.prototype.hasOwnProperty.call(gc, k)) total += gc[k]; }
    return { counts: gc, total: total };
  }

  function yangGlyphShare(ch) {
    var y = 0, n = 0;
    ['year', 'month', 'day', 'hour'].forEach(function (k) {
      var p = ch.pillars[k];
      if (p.stem >= 0) { n++; if (p.stem % 2 === 0) y++; }
      if (p.branch >= 0) { n++; if (p.branch % 2 === 0) y++; }
    });
    return n ? y / n : 0.5;
  }

  /* 중립 기대값 대비 상대 비율 → 양방향 비율(%) */
  function axisPct(posRaw, posNeutral, negRaw, negNeutral) {
    var pr = posRaw / posNeutral;
    var nr = negRaw / negNeutral;
    var sum = pr + nr;
    var d = sum > 0 ? (pr - nr) / sum : 0;
    return Math.round(clamp(50 + d * 45, 10, 90));
  }

  function buildMbti(ch, rd, gcInfo) {
    var ec = ch.elemCount;
    var total = ch.hourUnknown ? 6 : 8;
    var dist = rd.tenGods.dist;
    var gc = gcInfo.counts;
    var gt = gcInfo.total || 1;
    var yShare = yangGlyphShare(ch);
    var yangPct = Math.round(yShare * 100);

    /* E ↔ I */
    var Eraw = 0.30 * yShare + 0.35 * ((ec[0] + ec[1]) / total) + 0.35 * ((dist.식상 + dist.재성) / gt);
    var Iraw = 0.30 * (1 - yShare) + 0.35 * ((ec[3] + ec[4]) / total) + 0.25 * (dist.인성 / gt) + 0.10 * (dist.비겁 / gt);
    var pctE = axisPct(Eraw, 0.43, Iraw, 0.36);

    /* S ↔ N */
    var eEarthMetal = (ec[2] + ec[3]) / total;
    var Sraw = 0.45 * eEarthMetal + 0.45 * ((dist.재성 + dist.관성) / gt) + 0.10 * ((gc.정재 + gc.정관 + gc.편재) / gt);
    var Nraw = 0.45 * (1 - eEarthMetal) + 0.45 * ((dist.인성 + dist.식상) / gt) + 0.10 * ((gc.편인 + gc.식신 + gc.상관) / gt);
    var pctS = axisPct(Sraw, 0.39, Nraw, 0.48);

    /* T ↔ F */
    var Traw = 0.40 * (ec[3] / total) + 0.30 * (dist.관성 / gt) + 0.30 * ((gc.편재 + gc.편인) / gt);
    var Fraw = 0.40 * ((ec[0] + ec[1]) / total) + 0.30 * ((dist.식상 + gc.정인 + dist.비겁) / gt) + 0.30 * ((gc.정인 + gc.비견 + gc.식신) / gt);
    var pctT = axisPct(Traw, 0.20, Fraw, 0.43);

    /* J ↔ P */
    var Jraw = 0.30 * (dist.관성 / gt) + 0.25 * (gc.정재 / gt) + 0.15 * (gc.정관 / gt) + 0.30 * eEarthMetal;
    var Praw = 0.30 * (dist.식상 / gt) + 0.25 * (gc.편재 / gt) + 0.30 * ((ec[4] + ec[1]) / total) + 0.15 * (gc.상관 / gt);
    var pctJ = axisPct(Jraw, 0.22, Praw, 0.22);

    var axes = [
      { key: 'EI', left: 'E', right: 'I', leftKo: '외향·발산', rightKo: '내향·집중', pctL: pctE, pctR: 100 - pctE,
        letter: pctE >= 50 ? 'E' : 'I',
        why: '양 기운 ' + yangPct + '% · 火木 ' + (ec[1] + ec[0]) + '자 · 식상·재성 ' + (dist.식상 + dist.재성) + '자 ↔ 음 기운 ' + (100 - yangPct) + '% · 水金 ' + (ec[4] + ec[3]) + '자 · 인성 ' + dist.인성 + '자 → ' + (pctE >= 50 ? '밖으로 발산하는 E' : '안으로 모으는 I') },
      { key: 'SN', left: 'S', right: 'N', leftKo: '현실·실무', rightKo: '직관·통찰', pctL: pctS, pctR: 100 - pctS,
        letter: pctS >= 50 ? 'S' : 'N',
        why: '土金 ' + (ec[2] + ec[3]) + '자 · 재성·관성 ' + (dist.재성 + dist.관성) + '자 ↔ 水木火 ' + (ec[4] + ec[0] + ec[1]) + '자 · 인성·식상 ' + (dist.인성 + dist.식상) + '자 → ' + (pctS >= 50 ? '현실·실무 S' : '직관·통찰 N') },
      { key: 'TF', left: 'T', right: 'F', leftKo: '논리·원칙', rightKo: '공감·관계', pctL: pctT, pctR: 100 - pctT,
        letter: pctT >= 50 ? 'T' : 'F',
        why: '金 ' + ec[3] + '자 · 관성 ' + dist.관성 + '자 · 편재·편인 ' + (gc.편재 + gc.편인) + '자 ↔ 木火 ' + (ec[0] + ec[1]) + '자 · 식상·정인·비겁 ' + (dist.식상 + gc.정인 + dist.비겁) + '자 → ' + (pctT >= 50 ? '논리·원칙 T' : '공감·관계 F') },
      { key: 'JP', left: 'J', right: 'P', leftKo: '계획·체계', rightKo: '유연·적응', pctL: pctJ, pctR: 100 - pctJ,
        letter: pctJ >= 50 ? 'J' : 'P',
        why: '관성 ' + dist.관성 + '자 · 정재 ' + gc.정재 + '자 · 土金 ' + (ec[2] + ec[3]) + '자 ↔ 식상 ' + dist.식상 + '자 · 편재 ' + gc.편재 + '자 · 水火 ' + (ec[4] + ec[1]) + '자 → ' + (pctJ >= 50 ? '계획·체계 J' : '유연·적응 P') }
    ];
    axes.forEach(function (a) {
      a.bucketL = bucket20(a.pctL);
      a.bucketR = bucket20(a.pctR);
      a.barClassL = 'b' + bucket20(a.pctL);
      a.barClassR = 'b' + bucket20(a.pctR);
      a.leftPct = a.pctL; a.rightPct = a.pctR;
    });

    var code = axes.map(function (a) { return a.letter; }).join('');
    var t = TYPES[code] || TYPES.ISTJ;
    var partners = buildPartners(code, axes);

    return {
      code: code, nick: t.nick, desc: t.desc, kw: t.kw.slice(),
      axes: axes, partners: partners, disclaimer: MBTI_DISCLAIMER
    };
  }

  function buildPartners(code, axes) {
    var letters = code.split('');
    var order = [0, 1, 2, 3].slice().sort(function (a, b) {
      var da = Math.abs(axes[a].pctL - 50), db = Math.abs(axes[b].pctL - 50);
      return db - da || a - b;
    });
    function flipAt(idx) {
      var arr = letters.slice();
      var a = axes[idx];
      arr[idx] = a.letter === a.left ? a.right : a.left;
      return arr.join('');
    }
    function whyFor(idx) {
      var a = axes[idx];
      var other = a.letter === a.left ? a.right : a.left;
      var myPct = a.letter === a.left ? a.pctL : a.pctR;
      return '나의 ' + a.letter + ' ' + myPct + '%를 ' + other + '로 채워 주는 유형 — ' + COMPLEMENT_LINE[a.key][other];
    }
    var list = [];
    var used = {};
    var labels = ['부족한 결을 채워 주는 짝', '시야를 넓혀 주는 짝'];
    for (var k = 0; k < order.length && list.length < 2; k++) {
      var idx = order[k];
      var c2 = flipAt(idx);
      if (used[c2]) continue;
      used[c2] = 1;
      var t2 = TYPES[c2] || TYPES.ISTJ;
      list.push({
        code: c2, nick: t2.nick, kw: t2.kw.slice(), axis: axes[idx].key,
        label: labels[list.length], why: whyFor(idx)
      });
    }
    return list;
  }

  function buildCopyText(res) {
    var m = res.mbti;
    var lines = [];
    lines.push('[고담 만세력 · 사주 MBTI] ' + (res.name ? res.name + ' 님' : '내 사주') + ' — ' + m.code + ' ' + m.nick);
    lines.push(m.desc);
    m.axes.forEach(function (a) {
      lines.push(a.left + ' ' + a.pctL + '% ↔ ' + a.right + ' ' + a.pctR + '% (' + a.leftKo + ' ↔ ' + a.rightKo + ')');
    });
    var f = res.facts;
    lines.push('일간 ' + f.dayMaster + '(' + f.dayMasterElemHanja + '·' + f.dayMasterElemKo + ') · 용신 ' + f.yongHanja + '(' + f.yongKo + '·' + f.yongRel + ') · 십신 ' +
      GROUP_KEYS.map(function (g) { return g + ' ' + (f.dist[g] || 0); }).join(' · '));
    lines.push('추천 진로 TOP 3: ' + res.jobs.slice(0, 3).map(function (j) { return j.title; }).join(', '));
    lines.push('함께 일하면 좋은 파트너: ' + m.partners.map(function (p) { return p.code + ' ' + p.nick; }).join(' · '));
    lines.push('※ ' + MBTI_DISCLAIMER);
    return lines.join('\n');
  }

  function scoreDomain(d, ctx) {
    var dist = ctx.dist, ec = ctx.ec, total = ctx.total;
    var gw = 0, gs = 0, g;
    for (g in d.groups) {
      if (!Object.prototype.hasOwnProperty.call(d.groups, g)) continue;
      var w = d.groups[g];
      gw += w;
      gs += w * (dist[g] || 0);
    }
    var gAvg = gw > 0 ? gs / gw : 0;
    var gNorm = Math.min(1.2, gAvg / 1.8);

    var ew = 0, es = 0, e;
    for (e = 0; e < 5; e++) { ew += d.elems[e]; es += d.elems[e] * ec[e]; }
    var eShare = ew > 0 ? es / ew / total : 0;
    var eNorm = Math.min(1.2, eShare / 0.22);

    var bonus = 0;
    if (d.groups[ctx.dominant] != null && d.groups[ctx.dominant] >= 1.0) bonus += 6;
    if (ctx.ties.length > 1) {
      ctx.ties.forEach(function (t) { if (t !== ctx.dominant && d.groups[t] != null && d.groups[t] >= 1.0) bonus += 2; });
    }
    var ye = ctx.yongElem, he = ctx.heesinElem, ge = ctx.gisinElem;
    if (d.elems[ye] >= 0.8) bonus += 6; else if (d.elems[ye] >= 0.4) bonus += 2;
    if (d.elems[he] >= 0.8) bonus += 3;
    if (d.elems[ge] >= 1.2) bonus -= 4;
    if (ctx.johuElem >= 0 && d.elems[ctx.johuElem] >= 0.8) bonus += 2;

    var raw = 46 + 26 * gNorm + 16 * eNorm + bonus;
    return Math.round(clamp(raw, 55, 98));
  }

  function domainWhy(d, ctx) {
    var dist = ctx.dist, ec = ctx.ec;
    var gTop = null, gVal = 0, g;
    for (g in d.groups) {
      if (!Object.prototype.hasOwnProperty.call(d.groups, g)) continue;
      var v = (dist[g] || 0) * d.groups[g];
      if (v > gVal) { gVal = v; gTop = g; }
    }
    var eTop = -1, eVal = 0, e;
    for (e = 0; e < 5; e++) {
      var ev = ec[e] * d.elems[e];
      if (ev > eVal) { eVal = ev; eTop = e; }
    }
    var parts = [];
    if (gTop && dist[gTop] > 0) parts.push(GROUP_HANJA[gTop] + '(' + gTop + ') ' + dist[gTop] + '자');
    if (eTop >= 0 && ec[eTop] > 0) parts.push(G.ELEM[eTop] + '(' + G.ELEM_KO[eTop] + ') ' + ec[eTop] + '개');
    var head = parts.length ? '원국의 ' + parts.join(' · ') + '가 받쳐 주는 ' : '';
    var rel = '';
    var y = ctx.ys.yong, h = ctx.ys.heesin, gi = ctx.ys.gisin;
    if (d.elems[y.elem] >= 0.8) rel = ' 용신 ' + y.hanja + '(' + y.ko + '·' + y.rel + ') 기운과도 결이 잘 맞습니다.';
    else if (d.elems[h.elem] >= 0.8) rel = ' 희신 ' + h.hanja + '(' + h.ko + '·' + h.rel + ') 기운이 거들어 줍니다.';
    else if (d.elems[gi.elem] >= 1.2) rel = ' 다만 기신 ' + gi.hanja + '(' + gi.ko + '·' + gi.rel + ') 기운이 강해 무리하면 쉽게 지쳐요.';
    return head + d.line + '에 결이 맞습니다.' + rel;
  }

  function buildJobs(ctx) {
    var list = DOMAINS.map(function (d, idx) {
      var score = scoreDomain(d, ctx);
      return {
        id: d.id, order: idx, rank: 0, title: d.title, score: score,
        bucket: bucket10(score), scoreClass: 's' + bucket10(score) * 10,
        jobs: d.jobs.slice(), line: d.line, why: domainWhy(d, ctx)
      };
    });
    list.sort(function (a, b) { return b.score - a.score || a.order - b.order; });
    var top = list.slice(0, 5);
    top.forEach(function (it, i) { it.rank = i + 1; });
    return top;
  }

  function buildOrg(ch, rd, ys, st, dmW) {
    var dominant = rd.tenGods.dominant;
    var ties = (rd.tenGods.ties && rd.tenGods.ties.length) ? rd.tenGods.ties : (dominant ? [dominant] : []);
    var org = 55;
    if (ties.length) {
      var sum = 0;
      ties.forEach(function (g) { sum += (ORG_DOM[g] || 0); });
      org += sum / ties.length;
    }
    org += st.levelKey === 'strong' ? -8 : (st.levelKey === 'weak' ? 8 : 0);
    org += ORG_YONG[ys.yong.rel] || 0;
    org += dmW.orgBias || 0;
    org = Math.round(clamp(org, 18, 88));
    var ind = 100 - org;
    var level, label, comment;
    if (org >= 66) {
      level = 'org'; label = '조직 · 기관 적합';
      comment = '조직 적합도 ' + org + '% — 역할과 보고 체계가 분명한 조직에서 능력이 안정돼요. 다만 자율이 큰 프로젝트를 하나쯤 맡으면 더 살아납니다.';
    } else if (org >= 45) {
      level = 'hybrid'; label = '조직 + 자율 하이브리드';
      comment = '조직 적합도 ' + org + '% — 규칙 있는 조직과 자율적인 환경 사이에서 균형을 잡는 유형이에요. 직무 자율성이 큰 자리(프로젝트 리드·전문직)가 특히 잘 맞아요.';
    } else {
      level = 'ind'; label = '독립 · 1인 · 자유직 적합';
      comment = '조직 적합도 ' + org + '% — 상하 보고가 많은 곳보다 1인 사업·프리랜서·전문직처럼 스스로 결정하는 환경에서 빛나요. 조직에 있어야 한다면 결과로 평가받는 자리를 고르세요.';
    }
    return {
      org: org, ind: ind, level: level, label: label, comment: comment,
      bucketOrg: bucket10(org), bucketInd: bucket10(ind)
    };
  }

  function buildStage(ch, rd, now) {
    var nowD = now instanceof Date ? now : new Date();
    var age = G.manAge(ch.solar.y, ch.solar.m, ch.solar.d, nowD);
    if (age == null) age = 0;
    var stg = STAGES[STAGES.length - 1];
    for (var i = 0; i < STAGES.length; i++) { if (age <= STAGES[i].max) { stg = STAGES[i]; break; } }
    var ty = targetYearOf(nowD);
    var ny = G.seyoonForYear(ty, ch.dayMaster);
    var yearLine = '';
    if (ny) {
      var g1 = groupOf(ny.stemGod), g2 = groupOf(ny.branchGod);
      var line1 = g1 ? YEAR_CAREER[g1] : '';
      var line2 = (g2 && g2 !== g1) ? YEAR_CAREER[g2] : '';
      yearLine = ty + ' ' + ny.name + '년(' + ny.nameKo + ') — 천간 ' + ny.stemGod + ' · 지지 ' + ny.branchGod + '. ' + line1 + (line2 ? ' ' + line2 : '');
    }
    return {
      age: age, ageText: '만 ' + age + '세', key: stg.key, title: stg.title, line: stg.line, year: ty, yearLine: yearLine
    };
  }

  /* 머리 카드 공용 값 — 생년월일 줄 · 명리 요약 칩 4 (진로 탭·연애 탭 동일) */
  /* v3.1.1: 겉글자 0 오행을 '없음'으로 단정하지 않고 지장간 암장/진짜 무오행을 구분해 적는다 */
  function buttNote(i, ys) {
    var nm = G.ELEM[i] + '(' + G.ELEM_KO[i] + ')';
    if (ys && ys.jijangganSummary && ys.jijangganSummary.trulyAbsent.indexOf(i) >= 0) return nm + '·진짜 무오행';
    if (ys && ys.elemDetail && ys.elemDetail.presence && ys.elemDetail.presence[i] === 'hidden') return nm + '·지장간 암장';
    return nm;
  }

  function baseFacts(ch, rd, st, ys) {
    var dm = ch.dayMaster, dmDesc = G.ILGAN_DESC[dm];
    var monthBranchHanja = G.BRANCHES[ch.pillars.month.branch];
    var monthGod = rd.core.monthGod;
    var gyeok = rd.core.gyeok || '';
    return {
      birthLine: '양력 ' + G.fmtDate(ch.solar) + ' (' + G.WEEK_KO[G.weekday(ch.solarJDN)] + ') · 음력 ' + ch.lunarText +
        ' · ' + (ch.hourUnknown ? '시각 모름' : ch.hourOpt.short + ' ' + ch.clock),
      heroChips: [
        '일간 ' + G.STEMS[dm] + ' · ' + dmDesc[1],
        '월지 ' + monthBranchHanja + ' · ' + monthGod + (gyeok ? '(' + gyeok.replace(/\(.*\)/, '') + ')' : ''),
        '생조 ' + st.score + '점 · ' + st.level,
        '용신 ' + ys.yong.hanja + '(' + ys.yong.ko + '·' + ys.yong.rel + ')'
      ]
    };
  }

  /**
   * 성향 · 진로 탐색 — 내 사주 기반 분석 (오프라인 · 결정적)
   * @param {object} ch computeChart() 결과
   * @param {object} [opts] { now: Date, nowYear: number }
   */
  function build(ch, opts) {
    var o = opts || {};
    var now = o.now instanceof Date ? o.now : new Date();
    var nowYear = o.nowYear || now.getFullYear();
    var dm = ch.dayMaster, dmElem = G.STEM_ELEM[dm];
    var rd = G.buildReading(ch, { nowYear: nowYear });
    var st = G.yongshinStrength(ch);
    var ys = G.buildYongshin(ch);
    var dmW = DM_WORK[dm];
    var dmDesc = G.ILGAN_DESC[dm];
    var dist = rd.tenGods.dist;
    var dominant = rd.tenGods.dominant || '비겁';
    var ties = rd.tenGods.ties || [dominant];
    var gw = GROUP_WORK[dominant];
    var ec = ch.elemCount;
    var total = ch.hourUnknown ? 6 : 8;
    var johuElem = ys.johu && ys.johu.active ? ys.johu.elem : -1;
    var gcInfo = godCountsOf(ch);
    var hf = baseFacts(ch, rd, st, ys);

    var ctx = {
      dist: dist, ec: ec, total: total, dominant: dominant, ties: ties,
      yongElem: ys.yong.elem, heesinElem: ys.heesin.elem, gisinElem: ys.gisin.elem, johuElem: johuElem, ys: ys
    };

    /* 사주 MBTI 16유형 (4축 게이지) */
    var mbti = buildMbti(ch, rd, gcInfo);

    /* ① 핵심 기질 키워드 4개: 일간 키워드 2 · 십신 대표 키워드 · 강약 키워드 */
    var ilganKeywords = rd.core.keywords || [];
    var keywords = uniq([
      ilganKeywords[0], ilganKeywords[1], gw.kw, STRENGTH_KW[st.levelKey] || STRENGTH_KW.balanced
    ]).slice(0, 4);

    var season = SEASON_WORK[SEASON_INDEX[ch.pillars.month.branch]];
    var monthBranchHanja = G.BRANCHES[ch.pillars.month.branch];
    var monthBranchKo = G.BRANCHES_KO[ch.pillars.month.branch];
    var monthGod = rd.core.monthGod;
    var gyeok = rd.core.gyeok || '';
    var distText = GROUP_KEYS.map(function (g) { return g + ' ' + (dist[g] || 0); }).join(' · ');
    var core = {
      keywords: keywords,
      lead: dmDesc[0] + '(' + dmDesc[1] + ') — ' + dmDesc[2] + '.',
      style: dmW.style,
      seasonTitle: season.title,
      seasonLine: season.line,
      monthLine: '월지 ' + monthBranchHanja + '(' + monthBranchKo + ') · ' + season.name + ' — ' + season.title,
      small: '월지 십신은 ' + monthGod + (gyeok ? ' — ' + gyeok : '') + ' · 십신 분포 ' + distText
    };

    /* ③ 강점 vs 주의할 업무 패턴 */
    var strengths = uniq([
      dmW.strengths[0], dmW.strengths[1], gw.strength,
      '용신 ' + ys.yong.hanja + '(' + ys.yong.ko + '·' + ys.yong.rel + ')을 살리면 힘이 붙어요 — ' + (REL_ACTION[ys.yong.rel] || '')
    ]).slice(0, 4);
    var watch = uniq([
      dmW.watch[0], dmW.watch[1], gw.watch,
      '기신 ' + ys.gisin.hanja + '(' + ys.gisin.ko + '·' + ys.gisin.rel + ')의 「' + ys.gisinFriction + '」 성향이 과해지면 지쳐요 — 거리 조절과 휴식이 약입니다.'
    ]).slice(0, 4);

    /* ④ 환경 · 협업 */
    var org = buildOrg(ch, rd, ys, st, dmW);
    var prof = G.yongshinProfileOf(ys.yong.elem);
    var zeroIdx = rd.elements.zero || [];
    var zeroNote = '';
    if (zeroIdx.length) {
      zeroNote = '겉글자엔 ' + zeroIdx.map(function (i) { return buttNote(i, ys); }).join(' · ') +
        ' 기운이 없어요 — 일터·동료·환경으로 채우면 균형이 잡힙니다.' +
        (ys && ys.jijangganSummary && ys.jijangganSummary.trulyAbsent.length
          ? ' 원국에 온전히 없는 무오행(' + ys.jijangganSummary.trulyAbsent.map(function (i) { return G.ELEM_KO[i]; }).join('·') + ')은 억지로 채우기보다 그 기운이 들어오는 운에 건강·손실 균형을 살피세요.'
          : '');
    }
    var env = {
      org: org.org, ind: org.ind, level: org.level, label: org.label, comment: org.comment,
      bucketOrg: org.bucketOrg, bucketInd: org.bucketInd,
      jobsText: prof.jobs.join(' · '),
      partnerText: '용신 ' + prof.hanja + '(' + prof.ko + ') 기운의 사람 — ' + prof.who + '. 역할: ' + prof.roles.join(' · ') + '.',
      meetText: prof.env,
      collabText: gw.collab,
      gisinText: '기신 ' + ys.gisin.hanja + '(' + ys.gisin.ko + '·' + ys.gisin.rel + ')의 「' + ys.gisinFriction + '」 스타일과는 거리 조절 — 역할 경계를 문서로 나눠 두면 편해요.',
      zeroNote: zeroNote
    };

    /* ⑤ 연령·상황별 전환 안내 */
    var stage = buildStage(ch, rd, now);

    /* ② 진로 · 직무 TOP 5 */
    var jobs = buildJobs(ctx);

    var facts = {
      dayMaster: G.STEMS[dm], dayMasterHanja: dmDesc[0], dayMasterKo: G.STEMS_KO[dm],
      dayMasterElem: dmElem, dayMasterElemKo: G.ELEM_KO[dmElem], dayMasterElemHanja: G.ELEM[dmElem],
      dayMasterCls: G.ELEM_CLASS[dmElem], yinYang: dm % 2 === 0 ? '양' : '음',
      monthBranch: monthBranchHanja, monthBranchKo: monthBranchKo, monthGod: monthGod, gyeok: gyeok,
      dominant: dominant, ties: ties.slice(), dist: dist,
      strengthScore: st.score, strengthLevel: st.level, strengthKey: st.levelKey,
      yongHanja: ys.yong.hanja, yongKo: ys.yong.ko, yongRel: ys.yong.rel, yongCls: ys.yong.cls,
      heesinHanja: ys.heesin.hanja, heesinKo: ys.heesin.ko, heesinRel: ys.heesin.rel,
      gisinHanja: ys.gisin.hanja, gisinKo: ys.gisin.ko, gisinRel: ys.gisin.rel,
      elemCount: ec.slice(), hourUnknown: !!ch.hourUnknown
    };

    var result = {
      name: ch.input.name || '',
      gender: ch.gender, zodiac: ch.zodiac,
      birthLine: hf.birthLine,
      dm: {
        hanja: dmDesc[0], nature: dmDesc[1], image: dmDesc[2], ko: G.STEMS_KO[dm],
        elemHanja: G.ELEM[dmElem], elemKo: G.ELEM_KO[dmElem], elemCls: G.ELEM_CLASS[dmElem],
        yinYang: dm % 2 === 0 ? '양' : '음', keywords: ilganKeywords.slice()
      },
      heroChips: hf.heroChips.slice(),
      mbti: mbti,
      core: core,
      jobs: jobs,
      compare: { strengths: strengths, watch: watch },
      env: env,
      stage: stage,
      facts: facts,
      disclaimer: '사주 규칙(일간·월지·십신·오행·용신) 기반 참고 해설입니다 — 적성은 타고난 한쪽 결일 뿐, 경험과 선택으로 넓어집니다. 정밀 진로 상담은 아래 AI 코치를 활용해 보세요.'
    };
    result.copyText = buildCopyText(result);
    return result;
  }

  /* ══════════════════════════════════════════════════════════════════════
     v2.8.2 — 연애 · 이상형 (GodamCareer v1.2 · 오프라인 · 결정론)
     · 일간 음양(양간/음간) + 주격 십신 5묶음 → 연애 유형 10종
     · 용신·희신·기신 + 오행 과다/부족 → 이상형 분위기 · 강점/주의 · 만남의 자리
     · 사주 MBTI 4축 중 가장 치우친 두 축을 반전 → 찰떡 궁합 MBTI 2유형
     ══════════════════════════════════════════════════════════════════════ */
  var LOVE_TYPES = {
    '비겁_양': { badge: '직진 헌신형', kw: ['직진', '의리', '보호본능'],
      desc: '한눈에 마음이 꽂히면 망설이지 않고 먼저 다가가는 스타일이에요. 내 사람이라고 정하면 앞장서서 지키고 두 사람 사이의 의리를 끝까지 지킵니다. 다만 서두르는 만큼 상대의 속도도 살펴 주면 마음이 더 오래갑니다.',
      good: ['좋아하면 숨기지 않고 먼저 다가가는 솔직함', '내 사람을 앞장서서 지키는 의리와 보호 본능'],
      caution: ['서두르다 상대의 속도를 놓치기 쉬워요', '내 방식이 옳다며 밀어붙이면 부담을 줄 수 있어요'] },
    '비겁_음': { badge: '자유로운 교감형', kw: ['자유로움', '쿨함', '동반자'],
      desc: '서로의 공간을 존중하고 친구처럼 편하게 오래 가는 스타일이에요. 얽매이기보다 같은 취미와 리듬을 나누는 사이에서 마음이 열립니다. 다만 편안함이 지나쳐 설렘을 당연하게 여기지 않도록 가끔은 먼저 표현해 주세요.',
      good: ['서로의 공간을 존중하는 편안한 교감', '친구처럼 솔직하게 털어놓는 쿨한 소통'],
      caution: ['편안함에 익숙해져 설렘 표현을 미루기 쉬워요', '거리를 둔 채 속마음을 못 꺼내 오해를 살 수 있어요'] },
    '식상_양': { badge: '표현하는 로맨티스트', kw: ['표현력', '설렘', '재치'],
      desc: '마음이 커지면 말과 이벤트로 확실하게 표현하는 스타일이에요. 함께 웃고 떠들며 분위기를 띄우는 데 능하고, 좋아하는 사람 앞에서는 재주가 더 살아납니다. 다만 말이 앞서 상대가 받을 준비가 됐는지 한 번 더 살펴 주세요.',
      good: ['좋아하는 마음을 말과 행동으로 아낌없이 표현해요', '분위기를 살리고 설렘을 만드는 재치'],
      caution: ['말이 앞서 상대의 마음이 따라오지 못할 수 있어요', '기세가 오르면 감정 기복이 생기기 쉬워요'] },
    '식상_음': { badge: '섬세한 로맨티스트', kw: ['감성', '디테일', '은근함'],
      desc: '작은 표정과 분위기를 읽어 마음을 조용히 스며들게 하는 스타일이에요. 편지나 작은 선물처럼 정성 어린 표현에 강점이 있고, 기억할 디테일을 잘 챙깁니다. 다만 꾹 참고 기다리다 속앓이하지 말고 먼저 한마디 건네 보세요.',
      good: ['상대의 미세한 기분 변화를 읽어 주는 섬세함', '작은 정성과 디테일로 마음을 오래 남겨요'],
      caution: ['마음을 짐작만 하고 표현을 미루다 속앓이하기 쉬워요', '생각이 많아지면 예민해져 서운함이 쌓일 수 있어요'] },
    '재성_양': { badge: '살뜰한 현실 챙김형', kw: ['챙김', '책임', '현실감'],
      desc: '좋아하는 사람의 현실을 든든하게 챙기며 행동으로 사랑을 증명하는 스타일이에요. 약속과 계획을 지키고, 함께하는 생활을 현실적으로 꾸려 갑니다. 다만 챙김의 방향이 내 기준에 맞춰질 때는 상대가 고맙지만 갇힌 기분을 느낄 수 있어요.',
      good: ['말보다 행동과 생활로 마음을 증명하는 든든함', '약속과 계획을 지켜 안정감을 주는 책임감'],
      caution: ['챙김의 기준을 내 방식으로 정해 놓기 쉬워요', '현실 조건만 따지면 마음을 재는 것처럼 보일 수 있어요'] },
    '재성_음': { badge: '알뜰한 배려 실속형', kw: ['배려', '실속', '안정'],
      desc: '작은 것까지 세심히 살펴 조용히 챙겨 주는 스타일이에요. 화려한 이벤트보다 일상의 불편함을 알아채고 슬쩍 채워 주는 배려가 몸에 배 있습니다. 다만 자기 마음은 뒷전으로 미루기 쉬우니 받을 것도 배워 보세요.',
      good: ['일상의 작은 불편까지 알아채는 섬세한 배려', '조용하고 안정적으로 곁을 지키는 실속'],
      caution: ['내 마음은 뒤로 미루고 챙기기만 하다 지치기 쉬워요', '표현이 적어 상대가 마음을 오해할 수 있어요'] },
    '관성_양': { badge: '다정한 리드형', kw: ['리드', '책임', '다정'],
      desc: '관계의 방향을 잡아 주고 앞에서 이끌어 주는 스타일이에요. 함께 가고 싶은 그림이 분명하고, 상대가 기대는 모습에 책임감을 느낍니다. 다만 리드가 통제로 느껴지지 않도록 상대의 선택을 먼저 물어봐 주세요.',
      good: ['관계의 방향을 잡아 주는 든든한 리더십', '상대가 기대고 싶어지는 책임감과 다정함'],
      caution: ['리드가 통제로 보이지 않게 상대의 선택을 먼저 물어보세요', '혼자 다 짊어지려다 부담과 지침으로 이어질 수 있어요'] },
    '관성_음': { badge: '차분한 신뢰형', kw: ['신뢰', '한결같음', '조용함'],
      desc: '말보다 행동과 꾸준함으로 신뢰를 쌓아 오래 가는 스타일이에요. 약속을 지키고 상대의 편에서 조용히 자리를 지킵니다. 다만 표현을 아끼다 보니 무심해 보일 수 있으니, 마음이 고마울 때는 말로 꼭 남겨 주세요.',
      good: ['약속을 지키고 곁을 지키는 한결같음', '상대의 편에서 조용히 힘이 되어 주는 신뢰감'],
      caution: ['표현을 아끼다 무심해 보일 수 있어요', '서운해도 참아 두면 어느 날 한꺼번에 터지기 쉬워요'] },
    '인성_양': { badge: '든든한 포용형', kw: ['포용', '든든함', '이해'],
      desc: '넓게 품어 주고 든든한 울타리가 되어 주는 스타일이에요. 상대의 부족한 점도 이해하려 하고, 함께 있으면 편안함을 줍니다. 다만 품어 주기만 하다 내 필요를 말하지 않으면 관계가 한쪽으로 기울 수 있어요.',
      good: ['상대를 넓게 품어 주는 그릇과 이해심', '곁에 있으면 마음이 놓이는 든든한 울타리'],
      caution: ['내 필요를 말하지 않고 품어 주기만 하다 지치기 쉬워요', '배려가 과하면 상대가 의지하다 무뎌질 수 있어요'] },
    '인성_음': { badge: '신중한 짝사랑형', kw: ['신중', '순정', '상상력'],
      desc: '마음을 오래 품고 천천히 확인하며 다가가는 스타일이에요. 상대의 상황과 감정을 살피느라 먼저 다가서기까지 시간이 걸리지만, 한번 마음을 정하면 깊고 오래갑니다. 다만 생각만 쌓다 타이밍을 놓치지 않도록 작은 표현부터 시작해 보세요.',
      good: ['한번 마음을 정하면 깊고 오래가는 순정', '상대의 처지를 헤아리는 섬세한 배려'],
      caution: ['마음을 오래 품기만 하다 타이밍을 놓치기 쉬워요', '생각이 길어지면 혼자 상처받고 지칠 수 있어요'] }
  };

  var LOVE_GROUP = {
    비겁: { good: '주도권과 자신감으로 관계를 이끄는 힘' },
    식상: { good: '재치와 표현으로 상대의 기분을 띄우는 힘' },
    재성: { good: '현실을 챙기고 약속을 지키는 든든한 힘' },
    관성: { good: '책임감과 예의로 관계를 단단하게 지키는 힘' },
    인성: { good: '배려와 이해로 상대를 편안하게 품는 힘' }
  };

  /* 오행별 이상형 — 첫인상(look) · 성격·말투(talk) · 함께 있을 때의 기운(vibe) · 부족할 때 채우는 법(fill) */
  var LOVE_IDEAL = [
    { look: '깔끔하고 자연스러운 옷차림에 표정에 생기가 도는 사람 — 첫인상부터 시원하고 산뜻한 느낌',
      talk: '새 일을 함께 꿈꾸고 “해 보자” 하고 북돋아 주는 말투',
      vibe: '나도 모르게 성장하고 싶어지는 기분이 듭니다',
      fill: '새로운 것에 함께 도전하고 성장을 북돋아 주는 사람에게서 채워집니다.' },
    { look: '눈이 반짝이고 표정이 밝은 사람 — 웃을 때 주변까지 환해지는 첫인상',
      talk: '먼저 말을 걸고 리액션을 아끼지 않는, 다정하고 활기찬 말투',
      vibe: '기운이 올라오고 웃음이 끊이지 않습니다',
      fill: '표현을 아끼지 않고 분위기를 밝혀 주는 사람에게서 채워집니다.' },
    { look: '단정하고 편안한 옷차림에 말과 행동이 차분한 사람 — 보는 것만으로 믿음이 가는 첫인상',
      talk: '약속을 지키고 현실을 함께 챙겨 주는 묵직하고 다정한 말투',
      vibe: '마음이 놓이고 안정감이 듭니다',
      fill: '약속을 지키고 일상을 함께 챙겨 주는 사람에게서 채워집니다.' },
    { look: '정돈된 스타일과 또렷한 눈빛 — 말이 분명하고 매듭이 깔끔한 첫인상',
      talk: '원칙이 분명하고 돌려 말하지 않는 명확한 말투',
      vibe: '생각이 정리되고 결단이 쉬워집니다',
      fill: '기준이 분명하고 일을 깔끔하게 정리해 주는 사람에게서 채워집니다.' },
    { look: '조용하고 깊은 눈빛 — 말이 잔잔하고 생각이 넓어 보이는 첫인상',
      talk: '경청을 잘하고 지혜로운 조언을 건네는 차분한 말투',
      vibe: '마음이 가라앉고 생각이 깊어집니다',
      fill: '차분히 들어 주고 생각할 여유를 주는 사람에게서 채워집니다.' }
  ];

  var LOVE_ELEM_OVER = [
    '성장과 시작을 바라는 마음이 커서 상대에게도 “더 나아지자”를 자꾸 요구하게 돼요. 쉬어 가는 날도 함께 만들어 주세요.',
    '좋아하는 마음이 앞서 감정 기복과 과열이 생기기 쉬워요. 한 박자 쉬어 가는 습관이 약이 됩니다.',
    '안정을 바라느라 즉흥적인 설렘과 변화에 둔감해, 고집으로 비칠 수 있어요.',
    '기준이 또렷한 만큼 서운한 점을 또박또박 따지며 차갑게 들릴 수 있어요.',
    '생각이 넓어지는 만큼 마음을 안으로 삭이거나 결정을 미루기 쉬워요.'
  ];
  var LOVE_ELEM_ZERO = [
    '새로운 시도와 성장의 설렘을 상대에게서 채우려 하기 쉬워요. 함께 뭔가를 시작해 보세요.',
    '마음은 있어도 표현과 설렘을 꺼내는 데 서툴 수 있어요. 말과 표정으로 먼저 표현해 보세요.',
    '안정된 일상과 현실을 챙기는 감각이 약해 관계가 허둥지둥 흐를 수 있어요. 생활의 약속을 정해 두세요.',
    '선을 긋고 정리하는 데 서툴러 마음을 애매하게 남기기 쉬워요. 제대로 매듭짓는 연습이 필요해요.',
    '감정을 가라앉히고 생각할 여유가 부족해 쉽게 달아오를 수 있어요. 쉬어 가는 시간을 꼭 두세요.'
  ];
  var LOVE_GISIN = {
    비겁: '질투와 비교심이 올라와 혼자 경쟁하듯 애태우지 않도록 마음을 가라앉히세요.',
    식상: '서운한 말을 앞세워 상대에게 상처를 주지 않도록 한 박자 쉬어 말하세요.',
    재성: '현실 조건으로 마음을 재는 계산이 앞서지 않도록 솔직한 감정을 먼저 나누세요.',
    관성: '다그치고 통제하려는 마음이 앞서지 않도록 상대의 속도를 물어보세요.',
    인성: '생각만 쌓아 표현을 미루지 말고 작은 마음부터 말로 꺼내세요.'
  };
  var LOVE_YONG_ACTION = {
    비겁: '당당함과 자신감이 관계의 중심을 잡아 줍니다.',
    식상: '재치 있는 표현과 다정한 말이 설렘을 오래 이어 줍니다.',
    재성: '현실을 함께 꾸려 가는 챙김이 안정적인 사랑을 만듭니다.',
    관성: '책임과 예의가 신뢰를 쌓아 관계를 단단하게 합니다.',
    인성: '배려와 이해가 상대의 마음을 편안하게 감쌉니다.'
  };
  var LOVE_COMPLEMENT_LINE = {
    EI: {
      E: '이끄는 내 곁에서 차분히 들어 주고 받아 주는 여유가 관계를 오래가게 합니다.',
      I: '안으로 품는 내 마음을 먼저 꺼내 주고 분위기를 밝혀 주는 추진력이 설렘을 만듭니다.'
    },
    SN: {
      S: '현실의 약속과 생활을 단단히 챙겨 주어 마음이 편안해집니다.',
      N: '새로운 시선과 상상력으로 데이트마다 설렘을 더해 줍니다.'
    },
    TF: {
      T: '감정에 휩쓸리지 않고 차분히 정리해 주어 갈등이 길어지지 않습니다.',
      F: '내 말투와 표정을 읽고 먼저 공감해 주어 마음이 가라앉습니다.'
    },
    JP: {
      J: '약속과 계획을 단단히 챙겨 주어 만남이 안정적으로 이어집니다.',
      P: '즉흥적인 데이트와 여행으로 관계에 산소 같은 설렘을 불어넣습니다.'
    }
  };
  var LOVE_YEAR = {
    비겁: '모임·동료 인연이 가까워져 익숙한 인연이 설렘으로 바뀌기 쉬워요.',
    식상: '표현과 데이트가 즐거워져 마음을 말과 행동으로 꼭 표현해 보세요.',
    재성: '현실 조건이 맞는 인연이 관계로 이어지기 좋은 해예요.',
    관성: '책임과 약속의 기운이 커져 진지한 관계로 한 단계 나아가기 좋아요.',
    인성: '배움·모임에서 마음이 통하는 인연을 만나기 좋은 해예요.'
  };
  var LOVE_AI = {
    primary: { id: 'wolha', name: '월하 선생' },
    alt: [
      { id: 'daon', name: '다온 언니', sub: '연애 · 감정' },
      { id: 'yeonmot', name: '서연 쌤', sub: '마음 · 관계' }
    ]
  };

  /* 찰떡 궁합 사주 MBTI 2유형 — 가장 치우친 두 축을 반전 (부족한 결을 채워 주는 짝) */
  function buildLovePartners(code, axes) {
    var letters = code.split('');
    var order = [0, 1, 2, 3].slice().sort(function (a, b) {
      var da = Math.abs(axes[a].pctL - 50), db = Math.abs(axes[b].pctL - 50);
      return db - da || a - b;
    });
    function flipAt(idx) {
      var arr = letters.slice();
      var a = axes[idx];
      arr[idx] = a.letter === a.left ? a.right : a.left;
      return arr.join('');
    }
    var labels = ['마음을 채워 주는 짝', '관계를 넓혀 주는 짝'];
    var list = [], used = {};
    for (var k = 0; k < order.length && list.length < 2; k++) {
      var idx = order[k];
      var c2 = flipAt(idx);
      if (used[c2]) continue;
      used[c2] = 1;
      var a = axes[idx];
      var other = a.letter === a.left ? a.right : a.left;
      var myPct = a.letter === a.left ? a.pctL : a.pctR;
      var t2 = TYPES[c2] || TYPES.ISTJ;
      list.push({
        code: c2, nick: t2.nick, kw: t2.kw.slice(), axis: a.key, label: labels[list.length],
        why: '나의 ' + a.letter + ' ' + myPct + '%를 ' + other + '로 채워 주는 유형 — ' + LOVE_COMPLEMENT_LINE[a.key][other]
      });
    }
    return list;
  }

  function buildLoveCopyText(res) {
    var t = res.type, id = res.ideal, mt = res.meet;
    var lines = [];
    lines.push('[고담 만세력 · 연애 이상형] ' + (res.name ? res.name + ' 님' : '내 사주') + ' — ' + t.badge);
    lines.push('키워드: ' + t.keywords.join(' · '));
    lines.push(t.desc);
    lines.push('이상형 첫인상: ' + id.look);
    lines.push('이상형 성격·말투: ' + id.talk);
    lines.push('편안한 기운: ' + id.eco);
    lines.push('찰떡 궁합 사주 MBTI: ' + res.partners.map(function (p) { return p.code + ' ' + p.nick; }).join(' · '));
    lines.push('연애 강점: ' + res.compare.strengths.slice(0, 3).join(' / '));
    lines.push('주의할 패턴: ' + res.compare.watch.slice(0, 2).join(' / '));
    lines.push('만남의 자리: ' + mt.place);
    if (mt.yearLine) lines.push((mt.year || targetYearOf()) + ' 연애 흐름: ' + mt.yearLine);
    lines.push('※ ' + LOVE_DISCLAIMER);
    return lines.join('\n');
  }

  /**
   * 연애 · 이상형 — 내 사주 기반 분석 (오프라인 · 결정적)
   * @param {object} ch computeChart() 결과
   * @param {object} [opts] { now: Date, nowYear: number }
   */
  function buildLove(ch, opts) {
    var o = opts || {};
    var nowYear = o.nowYear || (o.now instanceof Date ? o.now.getFullYear() : new Date().getFullYear());
    var dm = ch.dayMaster;
    var dmDesc = G.ILGAN_DESC[dm];
    var rd = G.buildReading(ch, { nowYear: nowYear });
    var st = G.yongshinStrength(ch);
    var ys = G.buildYongshin(ch);
    var ec = ch.elemCount;
    var dist = rd.tenGods.dist;
    var dominant = rd.tenGods.dominant || '비겁';
    var gcInfo = godCountsOf(ch);
    var hf = baseFacts(ch, rd, st, ys);

    /* 1. 내 연애 스타일 — 일간 음양 + 주격 십신 */
    var polarity = dm % 2 === 0 ? '양' : '음';
    var lkey = dominant + '_' + polarity;
    var lt = LOVE_TYPES[lkey] || LOVE_TYPES['비겁_' + polarity];
    var ilganKw = rd.core.keywords || [];
    var keywords = uniq([lt.kw[0], lt.kw[1], ilganKw[0], lt.kw[2]]).slice(0, 3);
    var type = {
      key: lkey, group: dominant, polarity: polarity, badge: lt.badge, keywords: keywords, desc: lt.desc,
      why: '일간 ' + dmDesc[1] + ' · 십신 ' + dominant + ' ' + (dist[dominant] || 0) + '자 우세 → ' + lt.badge
    };

    /* 2. 이상형 분위기 & 편안한 기운 — 용신·희신·기신 + 빈 오행 */
    var yElem = ys.yong.elem, hElem = ys.heesin.elem;
    var prof = G.yongshinProfileOf(yElem);
    var idl = LOVE_IDEAL[yElem];
    var zeroEls = rd.elements.zero || [];
    var lowEls = rd.elements.low || [];
    var weakEls = zeroEls.length ? zeroEls : lowEls;
    var zeroNote = '';
    if (weakEls.length) {
      zeroNote = (zeroEls.length ? '겉글자엔 ' : '원국에 ') + weakEls.map(function (i) { return buttNote(i, ys); }).join(' · ') +
        (zeroEls.length ? ' 기운이 없어요 — ' : ' 기운이 적어요 — ') +
        weakEls.map(function (i) { return LOVE_IDEAL[i].fill; }).join(' ');
    }
    var zodiacText = prof.zodiacs.map(function (z) { return z.name; }).join(' · ');
    var ideal = {
      elem: yElem, elemHanja: prof.hanja, elemKo: prof.ko,
      heesinHanja: ys.heesin.hanja, heesinKo: ys.heesin.ko, heesinRel: ys.heesin.rel,
      look: idl.look, talk: idl.talk, who: prof.who, roles: prof.roles.slice(),
      zodiacs: prof.zodiacs.map(function (z) { return z.name; }), zodiacText: zodiacText,
      eco: '용신 ' + ys.yong.hanja + '(' + ys.yong.ko + '·' + ys.yong.rel + ') 기운의 사람 — ' + prof.who + '. 함께 있으면 ' + idl.vibe + '.',
      heesin: '희신 ' + ys.heesin.hanja + '(' + ys.heesin.ko + '·' + ys.heesin.rel + ') 기운도 곁들이면 좋아요 — 함께 있으면 ' + LOVE_IDEAL[hElem].vibe + '.',
      zeroNote: zeroNote
    };

    /* 3. 찰떡 궁합 사주 MBTI 2유형 */
    var mbti = buildMbti(ch, rd, gcInfo);
    var partners = buildLovePartners(mbti.code, mbti.axes);

    /* 4. 연애 강점 vs 주의할 갈등 패턴 — 과다/부족 오행 · 기신 */
    var gisin = ys.gisin;
    var maxCnt = Math.max(ec[0], ec[1], ec[2], ec[3], ec[4]);
    var overElem = -1;
    for (var e = 0; e < 5; e++) {
      if (ec[e] !== maxCnt) continue;
      if (overElem < 0) overElem = e;
      if (e !== gisin.elem) { overElem = e; break; }   /* 과다 오행은 기신과 겹치지 않게 고른다 */
    }
    if (overElem < 0) overElem = 0;
    var overLine = G.ELEM[overElem] + '(' + G.ELEM_KO[overElem] + ') ' + ec[overElem] + '자 과다 — ' + LOVE_ELEM_OVER[overElem];
    var weakPick = -1;
    for (var w = 0; w < weakEls.length; w++) { if (weakEls[w] !== overElem) { weakPick = weakEls[w]; break; } }
    if (weakPick >= 0) {
      overLine += ' · ' + G.ELEM[weakPick] + '(' + G.ELEM_KO[weakPick] + ') ' + ec[weakPick] + '자 부족 — ' + LOVE_ELEM_ZERO[weakPick];
    }
    var gisinLine = '기신 ' + gisin.hanja + '(' + gisin.ko + '·' + gisin.rel + ')의 「' + ys.gisinFriction + '」이 과해지면 — ' + LOVE_GISIN[gisin.rel];
    var strengths = uniq([
      lt.good[0], lt.good[1], LOVE_GROUP[dominant].good,
      '용신 ' + ys.yong.hanja + '(' + ys.yong.ko + '·' + ys.yong.rel + ')을 살리면 — ' + LOVE_YONG_ACTION[ys.yong.rel]
    ]).slice(0, 4);
    var watch = uniq([lt.caution[0], lt.caution[1], overLine, gisinLine]).slice(0, 4);

    /* 5. 만남의 자리 · {기준 연도} {간지}년 연애 흐름 (v3.1.3 자동 전환) */
    var loveNow = o.now instanceof Date ? o.now : new Date();
    var loveTy = targetYearOf(loveNow);
    var ny = G.seyoonForYear(loveTy, ch.dayMaster);
    var yearLine = '';
    if (ny) {
      var g1 = groupOf(ny.stemGod), g2 = groupOf(ny.branchGod);
      var move = LOVE_YEAR[g2] || LOVE_YEAR[g1] || '';   /* 지지(한 해의 바닥 기운) 기준 한 줄 */
      yearLine = loveTy + ' ' + ny.name + '년(' + ny.nameKo + ') — 천간 ' + ny.stemGod + ' · 지지 ' + ny.branchGod + '. ' + move;
    }
    var meet = {
      place: prof.env,
      chips: ['방향 ' + prof.direction, '색 ' + prof.color, '용신 띠 ' + zodiacText],
      year: loveTy, name: ny ? ny.name : '', nameKo: ny ? ny.nameKo : '',
      yearLine: yearLine
    };

    var result = {
      name: ch.input.name || '',
      gender: ch.gender, zodiac: ch.zodiac,
      birthLine: hf.birthLine, heroChips: hf.heroChips.slice(),
      type: type, ideal: ideal, mbtiCode: mbti.code, partners: partners,
      compare: { strengths: strengths, watch: watch },
      meet: meet,
      ai: { primary: { id: LOVE_AI.primary.id, name: LOVE_AI.primary.name },
        alt: LOVE_AI.alt.map(function (a) { return { id: a.id, name: a.name, sub: a.sub }; }) },
      disclaimer: LOVE_DISCLAIMER
    };
    result.copyText = buildLoveCopyText(result);
    return result;
  }

  root.GodamCareer = {
    version: '1.2.0',
    build: build,
    buildLove: buildLove,
    MBTI_DISCLAIMER: MBTI_DISCLAIMER,
    LOVE_DISCLAIMER: LOVE_DISCLAIMER,
    TYPES: TYPES,
    LOVE_TYPES: LOVE_TYPES,
    DOMAINS: DOMAINS,
    STAGES: STAGES,
    GROUP_WORK: GROUP_WORK,
    DM_WORK: DM_WORK
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
