/* ============================================================================
   고담 만세력 — 고담 타로 모듈 v2.6.0 (오프라인 · 비용 0원)
   ----------------------------------------------------------------------------
   · 정통 풀 덱 78장 — 메이저 아르카나 22장 (0 바보 ~ XXI 세계) + 마이너 아르카나 56장.
     메이저 그림: icons/tarot/<id>.jpg · 마이너 그림: icons/tarot/minor/<id>.jpg (js/tarot-minor.js).
     카드 뒷면은 icons/tarot/back.jpg.
   · 덱 선택: 'major' 메이저 22장 | 'full' 전체 78장(풀 덱 · 기본값). drawCards(n, deckKey).
     선택한 덱은 localStorage 'godam.free.v1.tarot.deck.v1' 에 저장.
   · 카드마다 직접 집필한 한국어 해설:
       keywordsUp / keywordsRev  (정·역방향 키워드 3개씩)
       dailyUp / dailyRev        (오늘의 타로 한 장 총운)
       tipUp / tipRev            (실천 팁 1줄)
       loveUp / loveRev          (연애·관계)
       workUp / workRev          (직장·일·결단)
       moneyUp / moneyRev        (재물·흐름)
   · 역방향 확률 30% (정방향 70%) — 화면에서는 카드를 180° 돌려 보이고 '역방향' 배지.
   · 오늘의 카드는 날짜(YYYY-MM-DD) 기준 localStorage 'godam.free.v1.tarot.v1' 에 하루 1회 고정 저장.
   · 외부 API·서버·키·광고 없음. 네트워크 호출 없음 (CSP connect-src 'none' 유지).
   · 해설은 자기 성찰과 참고용이며, 의료·법률·투자 판단을 대신하지 않는다.
   ========================================================================== */
(function (root) {
  'use strict';

  var STORE_KEY = 'godam.free.v1.tarot.v1';
  var REV_RATE = 0.30;      /* 역방향 30% / 정방향 70% */
  var MAX_DAYS = 30;        /* 하루 1장 기록은 최근 30일만 보관 */

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  /* ── 메이저 아르카나 22장 ────────────────────────────────────────────
     id = icons/tarot/<id>.jpg 파일 이름 (00_fool ~ 21_world)                */
  var CARDS = [
    {
      id: '00_fool', num: '0', ko: '바보', en: 'The Fool', img: 'icons/tarot/00_fool.jpg',
      keywordsUp: ['새 출발', '순수', '모험'], keywordsRev: ['무모함', '머뭇거림', '준비 부족'],
      dailyUp: '아직 아무것도 정해지지 않은 빈 들판이 가장 넓은 가능성입니다. 오늘은 완벽한 계획보다 가벼운 첫걸음 하나가 길을 엽니다.',
      tipUp: '미뤄 둔 일 하나를 10분만 시작해 보세요.',
      dailyRev: '출발점에 서 있으면서도 한 걸음이 두려워 제자리를 맴돕니다. 준비가 끝날 때까지 기다리면 때는 지나갑니다.',
      tipRev: '가장 작은 첫 행동 하나만 정해 오늘 안에 끝내 보세요.',
      loveUp: '수줍어도 먼저 마음을 여는 쪽이 새 인연의 문을 엽니다. 꾸밈없는 표현이 상대의 마음을 움직입니다.',
      loveRev: '설렘만 앞서거나 반대로 지나치게 조심스러워 관계가 겉돕니다. 상대의 속도도 함께 살펴보세요.',
      workUp: '새로운 일에 겁내지 않고 뛰어드는 기운입니다. 경험이 없어도 배우며 해내는 시도가 좋은 결과를 부릅니다.',
      workRev: '준비 없는 덤벙댐이나 끝없는 망설음이 일을 늦춥니다. 작은 것 하나를 확실히 정하고 움직이세요.',
      moneyUp: '작은 씨앗에 투자하는 마음으로 새로운 수입의 길을 시험해 볼 때입니다. 잃어도 감당할 만큼만 시작하세요.',
      moneyRev: '충동적인 지출이나 대충 넘긴 계산이 새는 돈을 만듭니다. 오늘은 큰 결제를 하루만 미뤄 보세요.'
    },
    {
      id: '01_magician', num: 'I', ko: '마술사', en: 'The Magician', img: 'icons/tarot/01_magician.jpg',
      keywordsUp: ['실행력', '재능', '집중'], keywordsRev: ['산만함', '과장', '미흡한 준비'],
      dailyUp: '필요한 도구는 이미 손안에 다 있습니다. 오늘은 생각만 하던 일을 실제로 꺼내 놓으면 뜻밖에 잘 풀립니다.',
      tipUp: '머릿속 계획 하나를 오늘 안에 눈에 보이는 결과물로 옮겨 보세요.',
      dailyRev: '의욕만 앞서고 손이 따라오지 않거나, 하겠다는 말만 커집니다. 하나에만 집중해 끝까지 마무리하세요.',
      tipRev: '오늘 할 일은 딱 한 가지로 좁히고 나머지는 내일로 넘기세요.',
      loveUp: '솔직한 말 한마디와 작은 정성이 마음을 움직입니다. 표현을 아끼지 마세요.',
      loveRev: '말이 행동보다 앞서거나 다그치는 표현이 상대를 지치게 합니다. 약속한 것은 작게라도 꼭 지키세요.',
      workUp: '아이디어를 실제로 만들어 내는 날입니다. 발표·기획·협상에서 주도권을 잡기 좋습니다.',
      workRev: '벌여 놓은 일이 많아 어느 것도 끝나지 않을 수 있습니다. 우선순위 하나만 잡으세요.',
      moneyUp: '자신의 재능을 돈으로 바꾸는 길이 열립니다. 능력을 값있게 쓰는 방법을 고민해 보세요.',
      moneyRev: '수익을 앞세운 계획이 실제 계산과 어긋날 수 있습니다. 숫자를 두 번 확인하세요.'
    },
    {
      id: '02_high_priestess', num: 'II', ko: '여사제', en: 'The High Priestess', img: 'icons/tarot/02_high_priestess.jpg',
      keywordsUp: ['직관', '내면의 소리', '신중함'], keywordsRev: ['불안한 추측', '비밀', '흐려진 판단'],
      dailyUp: '말로 다 설명되지 않는 느낌이 오늘의 나침반입니다. 서두르지 않고 조용히 마음을 가라앉히면 답이 보입니다.',
      tipUp: '결정 전에 5분만 조용히 눈을 감고 마음에 드는 느낌을 적어 보세요.',
      dailyRev: '머릿속 추측이 커져 사실이 아닌 것을 걱정하고 있습니다. 확인하지 않은 일로 마음을 쓰지 마세요.',
      tipRev: '걱정되는 일은 상대에게 직접 물어 사실을 확인하세요.',
      loveUp: '상대가 말하지 않는 마음까지 헤아리는 날입니다. 조용히 곁을 지켜 주는 것이 큰 위로가 됩니다.',
      loveRev: '숨기고 싶은 마음이나 오해가 쌓일 수 있습니다. 짐작 대신 부드럽게 물어보세요.',
      workUp: '자료를 차분히 읽고 이면의 의도를 파악하기 좋습니다. 공부·연구·기획에 힘이 실립니다.',
      workRev: '정보가 불투명해 엉뚱하게 판단할 수 있습니다. 서류와 조건을 다시 확인하세요.',
      moneyUp: '겉으로 잘 드러나지 않는 지출·수입의 흐름을 살피기 좋은 날입니다. 통장과 고정 지출을 조용히 점검해 보세요.',
      moneyRev: '확인하지 않은 금액이나 계약을 믿고 넘기지 마세요. 숨은 비용이 있을 수 있습니다.'
    },
    {
      id: '03_empress', num: 'III', ko: '여황제', en: 'The Empress', img: 'icons/tarot/03_empress.jpg',
      keywordsUp: ['풍요', '돌봄', '결실'], keywordsRev: ['지친 마음', '과한 욕심', '소홀한 돌봄'],
      dailyUp: '뿌린 만큼 자라는 풍요의 기운이 감돕니다. 오늘은 나와 곁을 따뜻하게 돌보는 데 마음을 쓰면 좋은 결실이 따라옵니다.',
      tipUp: '가까운 사람에게 따뜻한 말 한마디를 건네고, 나도 푹 쉬어 주세요.',
      dailyRev: '주느라 지치거나 반대로 욕심이 앞서 마음이 메마를 수 있습니다. 먼저 나를 채워 주세요.',
      tipRev: '오늘은 나를 위한 식사 한 끼와 충분한 잠을 아끼지 마세요.',
      loveUp: '따뜻한 배려와 안정감이 관계를 풍요롭게 합니다. 함께 먹고 나누는 시간이 마음을 가깝게 합니다.',
      loveRev: '돌봄이 지나쳐 부담이 되거나, 소홀함이 서운함으로 남을 수 있습니다. 상대의 형편도 살피세요.',
      workUp: '꾸준히 가꾼 일이 결실로 드러납니다. 창작·교육·사람을 돌보는 일에 좋은 성과가 있습니다.',
      workRev: '욕심내어 일을 많이 벌리면 품질이 떨어집니다. 내게 맞는 분량을 지키세요.',
      moneyUp: '재물이 차근차근 모입니다. 집과 생활을 가꾸는 데 쓰는 돈이 좋은 씨앗이 됩니다.',
      moneyRev: '과소비나 기분 전환용 지출이 커질 수 있습니다. 필요한 것과 갖고 싶은 것을 나눠 보세요.'
    },
    {
      id: '04_emperor', num: 'IV', ko: '황제', en: 'The Emperor', img: 'icons/tarot/04_emperor.jpg',
      keywordsUp: ['질서', '책임', '안정'], keywordsRev: ['고집', '엄격함', '통제욕'],
      dailyUp: '틀을 세우고 다스리는 기운이 강합니다. 오늘은 미뤄 둔 규칙과 일정을 정리하면 마음이 단단해집니다.',
      tipUp: '오늘 할 일과 지출 한도를 종이에 적어 눈에 보이게 두세요.',
      dailyRev: '고집과 통제가 관계를 답답하게 할 수 있습니다. 한 번 더 남의 말을 들어 주세요.',
      tipRev: '내 뜻과 다른 의견 하나를 끝까지 들어 보세요.',
      loveUp: '책임감 있고 든든한 모습이 신뢰를 줍니다. 앞날을 함께 그리는 대화가 좋습니다.',
      loveRev: '상대를 내 방식대로만 이끌려 하면 숨 막힐 수 있습니다. 여백을 주세요.',
      workUp: '체계를 잡고 이끄는 자리에서 힘을 발휘합니다. 결단과 계획이 먹힙니다.',
      workRev: '윗사람이나 규칙과 부딪칠 수 있습니다. 정면충돌보다 때와 방법을 고르세요.',
      moneyUp: '장기 계획과 예산 관리에 좋은 날입니다. 고정비 점검과 저축 비중 조정이 도움이 됩니다.',
      moneyRev: '지나친 자기 확신으로 큰 결정을 밀어붙이지 마세요. 전문가의 의견을 들어 보세요.'
    },
    {
      id: '05_hierophant', num: 'V', ko: '교황', en: 'The Hierophant', img: 'icons/tarot/05_hierophant.jpg',
      keywordsUp: ['전통', '조언', '배움'], keywordsRev: ['형식에 갇힘', '고루함', '융통성 부족'],
      dailyUp: '오래 검증된 방법과 어른의 조언이 길을 보여 줍니다. 혼자 고민하기보다 배움의 문을 두드려 보세요.',
      tipUp: '믿을 만한 선배나 전문가에게 오늘 궁금한 것을 한 가지 물어보세요.',
      dailyRev: '틀에 박힌 방식이 오늘의 상황에 맞지 않을 수 있습니다. 형식보다 본질을 보세요.',
      tipRev: '"원래 그렇게 해 왔다"는 이유만으로 고르지 말고 한 번 의심해 보세요.',
      loveUp: '서로의 가치관과 약속을 확인하기 좋은 날입니다. 진지한 관계로 나아가는 대화가 통합니다.',
      loveRev: '주변의 기대나 형식에 맞추려다 두 사람의 마음이 뒷전이 될 수 있습니다.',
      workUp: '공부·자격·교육과 멘토의 도움으로 실력이 쌓입니다. 기본기를 다지기 좋습니다.',
      workRev: '관행대로만 하다 보면 기회를 놓칩니다. 더 나은 방법을 조심스레 제안해 보세요.',
      moneyUp: '안정된 저축과 검증된 상품이 정답인 날입니다. 기초를 다지세요.',
      moneyRev: '남들이 한다는 말만 믿고 따라가지 마세요. 조건을 꼼꼼히 읽으세요.'
    },
    {
      id: '06_lovers', num: 'VI', ko: '연인', en: 'The Lovers', img: 'icons/tarot/06_lovers.jpg',
      keywordsUp: ['사랑', '선택', '조화'], keywordsRev: ['우유부단', '엇갈린 선택', '불화'],
      dailyUp: '마음이 향하는 곳이 무엇인지 솔직하게 보게 됩니다. 오늘의 선택은 감정과 책임을 함께 저울에 올리면 좋습니다.',
      tipUp: '두 가지 선택지 앞에 각각의 이유를 세 줄씩 적어 보세요.',
      dailyRev: '이쪽저쪽 재다가 기회를 놓치거나, 서로의 기대가 어긋날 수 있습니다. 솔직한 대화로 풀어 보세요.',
      tipRev: '미루고 있는 선택 하나를 오늘 안에 마음으로라도 정해 보세요.',
      loveUp: '서로의 마음이 통하는 흐름입니다. 진심을 다해 다가가면 관계가 깊어집니다.',
      loveRev: '고민이 길어지거나 서로 다른 것을 바라보며 삐걱거릴 수 있습니다. 원하는 것을 정확히 말해 보세요.',
      workUp: '좋은 동료·파트너와의 협업이 빛을 봅니다. 함께 일할 사람을 고르기 좋은 날입니다.',
      workRev: '결정을 미루다 일이 꼬일 수 있습니다. 기준을 정하고 빨리 고르세요.',
      moneyUp: '돈을 쓰는 이유를 분명히 하면 좋은 선택이 됩니다. 공동 지출도 미리 정해 두세요.',
      moneyRev: '충동과 고민이 번갈아 드는 날입니다. 결제 전 하루만 묵혀 보세요.'
    },
    {
      id: '07_chariot', num: 'VII', ko: '전차', en: 'The Chariot', img: 'icons/tarot/07_chariot.jpg',
      keywordsUp: ['추진력', '의지', '전진'], keywordsRev: ['급한 추진', '방향 상실', '충돌'],
      dailyUp: '목표를 향해 거침없이 나아가는 기운입니다. 두 마리 말을 다스리듯 마음과 행동을 같은 방향으로 맞추면 승산이 큽니다.',
      tipUp: '오늘의 목표 한 가지를 정해 점심 전에 하나라도 진전을 만드세요.',
      dailyRev: '속도만 앞서 방향이 엇갈리거나 주변과 부딪칠 수 있습니다. 고삐를 잠시 늦추세요.',
      tipRev: '서두르기 전에 지금 가는 방향이 맞는지 한 번 확인하세요.',
      loveUp: '적극적인 고백과 행동이 관계를 앞으로 밀고 나갑니다. 망설이던 한 걸음이 통합니다.',
      loveRev: '밀어붙이는 표현이 상대를 부담스럽게 할 수 있습니다. 힘을 빼고 기다려 보세요.',
      workUp: '추진력이 필요한 일에 좋습니다. 경쟁·발표·마감에서 앞서 나갈 수 있습니다.',
      workRev: '성급한 결정이나 무리한 일정이 실수를 부릅니다. 속도를 줄이세요.',
      moneyUp: '목표 금액을 정하고 밀고 나가기 좋은 날입니다. 수입을 늘릴 기회가 보입니다.',
      moneyRev: '빨리 벌려는 마음에 무리한 선택을 하지 마세요. 지출 속도를 조절하세요.'
    },
    {
      id: '08_strength', num: 'VIII', ko: '힘', en: 'Strength', img: 'icons/tarot/08_strength.jpg',
      keywordsUp: ['용기', '인내', '부드러운 힘'], keywordsRev: ['자신감 부족', '조급함', '지침'],
      dailyUp: '사자에게 부드럽게 손을 얹듯, 강함보다 다정한 인내가 오늘의 힘입니다. 화를 누그러뜨리면 더 큰 것을 이룹니다.',
      tipUp: '화가 날 때 숨을 세 번 고르고, 할 말을 한 문장으로 줄여 보세요.',
      dailyRev: '자신감이 흔들리거나 조급함이 앞서 감정이 날카로워질 수 있습니다. 잠시 쉬며 기운을 채우세요.',
      tipRev: '오늘은 나를 다그치지 말고 10분이라도 조용히 쉬어 주세요.',
      loveUp: '포용과 인내가 관계를 깊게 합니다. 서두르지 않는 마음이 상대를 안심시킵니다.',
      loveRev: '서운함이 쌓여 참다가 날카롭게 터질 수 있습니다. 작을 때 부드럽게 꺼내세요.',
      workUp: '어려운 일도 끈기로 해내는 날입니다. 사람을 다루는 일에 부드러운 리더십이 통합니다.',
      workRev: '지치거나 자신이 없어 하던 일을 미루게 될 수 있습니다. 작은 성공 하나부터 쌓으세요.',
      moneyUp: '조급하게 쫓기보다 꾸준히 모으는 힘이 좋은 날입니다. 참는 만큼 모입니다.',
      moneyRev: '위축된 마음에 무리한 투자나 충동 구매를 하지 마세요. 일단 멈추세요.'
    },
    {
      id: '09_hermit', num: 'IX', ko: '은둔자', en: 'The Hermit', img: 'icons/tarot/09_hermit.jpg',
      keywordsUp: ['성찰', '지혜', '고요함'], keywordsRev: ['고립', '외로움', '과한 생각'],
      dailyUp: '등불을 들고 조용히 안을 들여다보는 날입니다. 바깥의 소음을 잠시 멀리하면 오래 미뤄 둔 답이 보입니다.',
      tipUp: '하루 15분, 휴대폰을 내려놓고 지금의 고민을 글로 적어 보세요.',
      dailyRev: '혼자 너무 깊이 생각하다 고립되거나 남의 말을 차단할 수 있습니다. 한 사람에게라도 마음을 열어 보세요.',
      tipRev: '고민을 믿을 만한 사람 한 명에게 말로 꺼내 보세요.',
      loveUp: '조용히 성찰하며 내가 원하는 관계가 무엇인지 알게 됩니다. 서두르지 않아도 좋습니다.',
      loveRev: '마음을 닫고 혼자만의 시간을 길게 가지면 상대가 거리감을 느낄 수 있습니다.',
      workUp: '집중해서 깊이 파고들기 좋은 날입니다. 기획·연구·정리 작업에 성과가 있습니다.',
      workRev: '도움을 거절하고 혼자 떠안으면 일이 막힙니다. 동료의 손을 잡으세요.',
      moneyUp: '지출을 조용히 돌아보고 새는 돈을 막기 좋은 날입니다.',
      moneyRev: '이 일 저 일 고민만 늘고 실행이 늦어집니다. 작은 정리부터 시작하세요.'
    },
    {
      id: '10_wheel', num: 'X', ko: '운명의 수레바퀴', en: 'Wheel of Fortune', img: 'icons/tarot/10_wheel.jpg',
      keywordsUp: ['전환점', '행운', '흐름'], keywordsRev: ['흔들리는 흐름', '어긋난 타이밍', '정체'],
      dailyUp: '돌고 도는 흐름이 새 국면을 만듭니다. 우연한 만남이나 뜻밖의 소식이 기회가 될 수 있으니 열린 마음으로 맞이하세요.',
      tipUp: '오늘 들어오는 작은 제안이나 연락에 귀를 기울여 보세요.',
      dailyRev: '흐름이 내 뜻대로 돌지 않아 답답할 수 있습니다. 때를 기다리며 기운을 모으세요.',
      tipRev: '지금 바꿀 수 없는 일은 잠시 내려놓고, 바꿀 수 있는 것 하나에 집중하세요.',
      loveUp: '뜻밖의 인연이나 관계의 새로운 전환이 찾아옵니다. 흐름에 몸을 맡겨 보세요.',
      loveRev: '타이밍이 어긋나 오해가 생길 수 있습니다. 성급히 판단하지 마세요.',
      workUp: '일의 방향이 바뀌는 전환점이 올 수 있습니다. 변화를 기회로 삼으세요.',
      workRev: '계획이 자꾸 어긋날 수 있습니다. 유연하게 대안을 준비하세요.',
      moneyUp: '예상치 못한 수입이나 기회가 흐름을 바꿀 수 있습니다. 준비된 사람에게 행운이 옵니다.',
      moneyRev: '오르내림이 클 수 있으니 무리한 투자는 피하세요.'
    },
    {
      id: '11_justice', num: 'XI', ko: '정의', en: 'Justice', img: 'icons/tarot/11_justice.jpg',
      keywordsUp: ['공정', '균형', '책임'], keywordsRev: ['불공평', '편견', '회피'],
      dailyUp: '저울처럼 균형을 맞추는 날입니다. 감정보다 사실을, 남의 말보다 근거를 놓고 판단하면 옳은 선택이 됩니다.',
      tipUp: '결정하기 전에 양쪽의 이유를 똑같이 한 줄씩 적어 보세요.',
      dailyRev: '한쪽으로 기운 판단이나 책임 회피가 문제를 키울 수 있습니다. 팩트를 다시 확인하세요.',
      tipRev: '내 잘못일 수 있다는 가능성을 한 번 열어 두세요.',
      loveUp: '공정하고 솔직한 대화가 신뢰를 쌓습니다. 서로의 입장을 같은 무게로 들어 주세요.',
      loveRev: '기운 관계나 억울한 감정이 쌓일 수 있습니다. 감정을 정리해 요구할 것을 분명히 하세요.',
      workUp: '계약·서류·평가에서 정당한 결과를 얻기 좋은 날입니다. 원칙대로 해내세요.',
      workRev: '부당한 대우나 불리한 조건이 보일 수 있습니다. 근거를 갖고 조용히 바로잡으세요.',
      moneyUp: '수입과 지출의 균형을 맞추기 좋습니다. 장부를 정리하고 정당한 대가를 받으세요.',
      moneyRev: '불공정한 계약이나 조건을 그대로 받아들이지 마세요. 다시 협의하세요.'
    },
    {
      id: '12_hanged_man', num: 'XII', ko: '매달린 사람', en: 'The Hanged Man', img: 'icons/tarot/12_hanged_man.jpg',
      keywordsUp: ['전환된 시각', '멈춤', '내려놓음'], keywordsRev: ['답답한 정체', '헛된 희생', '집착'],
      dailyUp: '거꾸로 매달려 세상을 다른 쪽에서 보는 날입니다. 멈춰 있는 듯해도 시각을 바꾸면 이전에 없던 답이 보입니다.',
      tipUp: '문제를 반대 입장에서 한 번만 다시 생각해 보세요.',
      dailyRev: '정체가 길어지거나 보상 없는 희생에 지칠 수 있습니다. 내려놓을 것을 정하세요.',
      tipRev: '붙잡고 있는 것 하나를 "일단 내려놓기"로 정해 보세요.',
      loveUp: '상대의 입장에서 다시 바라보면 오해가 풀립니다. 잠시 기다려 주는 것이 약이 됩니다.',
      loveRev: '한쪽만 참는 관계가 오래되면 지칩니다. 당당하게 원하는 것을 말하세요.',
      workUp: '잠시 멈추고 일의 순서를 바꾸면 막힌 곳이 풀립니다. 기다림이 전략이 됩니다.',
      workRev: '때를 놓치거나 매달릴 대상을 잘못 볼 수 있습니다. 손익을 다시 따져 보세요.',
      moneyUp: '당장의 이익보다 시간을 두고 지켜보는 편이 좋습니다. 묶인 돈을 점검하세요.',
      moneyRev: '손실을 인정하지 못해 더 붙잡고 있을 수 있습니다. 손절 기준을 정하세요.'
    },
    {
      id: '13_death', num: 'XIII', ko: '죽음', en: 'Death', img: 'icons/tarot/13_death.jpg',
      keywordsUp: ['끝맺음', '새로운 시작', '변화'], keywordsRev: ['변화 거부', '질질 끄는 끝', '두려움'],
      dailyUp: '끝이 반드시 나쁜 것만은 아닙니다. 오래 붙잡아 둔 것이 정리될 때 새 계절이 열립니다.',
      tipUp: '더 이상 필요 없는 습관·물건·약속 하나를 오늘 정리해 보세요.',
      dailyRev: '끝내야 할 것을 미루면 더 오래 괴롭습니다. 담담히 마무리할 용기를 내 보세요.',
      tipRev: '미뤄 둔 끝맺음 하나를 적어 놓고 어떻게 마무리할지 정하세요.',
      loveUp: '관계의 낡은 모습이 끝나고 새로운 단계로 넘어갑니다. 두려워 말고 변화를 받아들이세요.',
      loveRev: '바뀌지 않는 관계에 매달리거나, 끝내지 못한 채 지치게 됩니다. 솔직하게 마주하세요.',
      workUp: '오래된 방식을 접고 새 시작을 준비하기 좋은 날입니다. 변화가 성장입니다.',
      workRev: '변화를 거부하거나 이직·전환을 미루게 될 수 있습니다. 작은 시도부터 하세요.',
      moneyUp: '묵은 부채나 낭비 항목을 정리하면 재물의 흐름이 맑아집니다.',
      moneyRev: '잃은 것을 아쉬워하며 무리하게 만회하려 하지 마세요. 정리하고 새 출발하세요.'
    },
    {
      id: '14_temperance', num: 'XIV', ko: '절제', en: 'Temperance', img: 'icons/tarot/14_temperance.jpg',
      keywordsUp: ['균형', '조화', '절제'], keywordsRev: ['과함', '불균형', '조급함'],
      dailyUp: '두 잔의 물을 알맞게 섞듯, 극단을 피하고 가운데를 찾는 날입니다. 천천히 섞을수록 좋은 결과가 됩니다.',
      tipUp: '오늘 한 가지 습관(먹기·일·쇼핑)을 평소보다 조금만 줄여 보세요.',
      dailyRev: '한쪽으로 치우치거나 과하게 몰두해 균형이 깨질 수 있습니다. 속도를 늦추세요.',
      tipRev: '오늘의 과한 지출이나 야식을 하나만 덜어 내세요.',
      loveUp: '서로의 온도를 맞춰 가면 관계가 깊어집니다. 서두르지 않는 조화가 통합니다.',
      loveRev: '한쪽이 과하게 몰입하거나 반대로 무관심해질 수 있습니다. 균형을 맞춰 보세요.',
      workUp: '여러 가지를 함께 조율하며 부드럽게 진행하기 좋습니다. 협업에 힘이 실립니다.',
      workRev: '일이 몰리거나 성급함이 실수를 만듭니다. 순서를 나눠 처리하세요.',
      moneyUp: '수입과 지출을 섞어 균형 잡기 좋은 날입니다. 분산이 안정을 부릅니다.',
      moneyRev: '과한 지출이나 편중된 투자를 경계하세요. 비중을 조정하세요.'
    },
    {
      id: '15_devil', num: 'XV', ko: '악마', en: 'The Devil', img: 'icons/tarot/15_devil.jpg',
      keywordsUp: ['유혹', '집착', '족쇄'], keywordsRev: ['해방', '끊어 냄', '자각'],
      dailyUp: '달콤한 유혹이나 끊기 어려운 습관이 오늘 유난히 보입니다. 족쇄는 내가 원하면 풀 수 있다는 것을 기억하세요.',
      tipUp: '나를 묶는 습관·관계·지출 하나를 이름 붙여 인식해 보세요.',
      dailyRev: '끊어야 할 것을 끊어내고 스스로를 옭아매던 습관에서 벗어나는 기운입니다. 용기를 내 보세요.',
      tipRev: '끊기로 마음먹은 것 하나를 오늘부터 멈춰 보세요.',
      loveUp: '질투나 집착이 커지기 쉬운 날입니다. 사랑과 소유를 구별해 보세요.',
      loveRev: '지독한 집착이나 해로운 관계에서 벗어날 용기가 생깁니다. 스스로를 위해 단호해지세요.',
      workUp: '돈벌이의 유혹이나 과로에 빠지기 쉽습니다. 경계선을 지키세요.',
      workRev: '불편했던 굴레와 습관에서 벗어나 자유로워지는 날입니다. 새 규칙을 세우세요.',
      moneyUp: '쉬운 돈과 과한 지출의 유혹을 조심하세요. 지금의 소비가 오래 남습니다.',
      moneyRev: '빚이나 과소비의 굴레를 끊기 좋은 날입니다. 자동결제와 습관 지출을 정리하세요.'
    },
    {
      id: '16_tower', num: 'XVI', ko: '탑', en: 'The Tower', img: 'icons/tarot/16_tower.jpg',
      keywordsUp: ['갑작스러운 변화', '균열', '재정비'], keywordsRev: ['작은 균열', '위기 모면', '미뤄진 변화'],
      dailyUp: '쌓아 둔 작은 균열이 드러나 무너지더라도, 그 자리에 더 단단한 기초를 다시 세울 수 있습니다. 놀라지 말고 사실을 보세요.',
      tipUp: '오늘 흔들린 일은 무엇을 고쳐야 하는지 알려 준 신호로 적어 보세요.',
      dailyRev: '큰 충격은 피했지만 작은 균열이 보입니다. 미루지 말고 지금 고치세요.',
      tipRev: '작게 흔들린 일 하나를 오늘 안에 점검해 보세요.',
      loveUp: '쌓였던 오해나 감춰 둔 문제가 드러날 수 있습니다. 감정보다 해결에 집중하세요.',
      loveRev: '큰 다툼은 피해 갈 수 있지만, 작은 불편을 그냥 넘기지 마세요.',
      workUp: '예상치 못한 변화가 생겨도 당황하지 마세요. 그 자리에서 더 나은 방법을 세우게 됩니다.',
      workRev: '위기를 모면했지만 원인은 그대로입니다. 뒤처리와 대비를 해 두세요.',
      moneyUp: '예상 밖의 지출이 생길 수 있습니다. 비상금을 확인해 두세요.',
      moneyRev: '큰 위기는 넘겼으나 작은 새는 돈을 막아야 합니다. 내역을 점검하세요.'
    },
    {
      id: '17_star', num: 'XVII', ko: '별', en: 'The Star', img: 'icons/tarot/17_star.jpg',
      keywordsUp: ['희망', '치유', '영감'], keywordsRev: ['흐려진 희망', '자신감 부족', '지침'],
      dailyUp: '어둠 속에서도 빛나는 별처럼 조용한 희망이 오늘을 밝힙니다. 상처는 천천히 치유되고 있습니다.',
      tipUp: '오늘 밤, 작게라도 기대하는 일 하나를 적어 보세요.',
      dailyRev: '기대가 흐려지고 자신감이 떨어질 수 있습니다. 기운을 회복할 작은 것부터 찾으세요.',
      tipRev: '나를 위로하는 일 하나(산책·음악·차 한 잔)를 오늘 꼭 하세요.',
      loveUp: '꾸밈없이 솔직한 모습이 상대를 끌어당깁니다. 희망을 잃지 마세요.',
      loveRev: '지친 마음에 상대가 멀게 느껴질 수 있습니다. 먼저 나를 돌보고 다가가세요.',
      workUp: '아이디어가 샘솟고 미래를 그리기 좋은 날입니다. 오래 가는 꿈을 키우세요.',
      workRev: '의욕이 떨어져 시작이 어렵다면 작은 일부터 하나만 해내세요.',
      moneyUp: '조금씩 씨앗을 심듯 준비하면 장차 좋은 결실을 맺습니다. 서두르지 마세요.',
      moneyRev: '조급한 만회보다 현실적인 계획을 다시 세우세요.'
    },
    {
      id: '18_moon', num: 'XVIII', ko: '달', en: 'The Moon', img: 'icons/tarot/18_moon.jpg',
      keywordsUp: ['불안', '환상', '직관'], keywordsRev: ['안개 걷힘', '진실 드러남', '두려움 극복'],
      dailyUp: '달빛 아래 길이 흐릿하게 보입니다. 불안은 실제보다 크게 느껴지니, 지금 보이는 것만 믿지 말고 확인하세요.',
      tipUp: '불안이 드는 일은 사실과 내 추측을 나눠 적어 보세요.',
      dailyRev: '안개가 걷히며 오해와 두려움이 풀립니다. 진실이 드러나 마음이 맑아집니다.',
      tipRev: '미뤄 둔 확인 한 가지를 오늘 직접 해 보세요.',
      loveUp: '오해나 어긋난 기대가 생기기 쉬운 날입니다. 짐작 대신 솔직히 물어보세요.',
      loveRev: '감춰 둔 이야기가 드러나 오히려 관계가 맑아집니다. 솔직함이 약입니다.',
      workUp: '정보가 흐릿해 판단이 어려울 수 있습니다. 확인되지 않은 것에 기대지 마세요.',
      workRev: '막혔던 문제의 실마리가 보이고 흐름이 밝아집니다. 차분히 풀어 보세요.',
      moneyUp: '불명확한 거래나 조건을 조심하세요. 서류를 다시 확인하세요.',
      moneyRev: '숨은 비용과 오해가 풀리며 흐름이 투명해집니다. 정리하기 좋습니다.'
    },
    {
      id: '19_sun', num: 'XIX', ko: '태양', en: 'The Sun', img: 'icons/tarot/19_sun.jpg',
      keywordsUp: ['성공', '활력', '기쁨'], keywordsRev: ['지친 활기', '지연', '과한 자신감'],
      dailyUp: '해가 높이 뜨듯 활기와 기쁨이 흐르는 날입니다. 밝게 행동할수록 좋은 일이 모여듭니다.',
      tipUp: '오늘 감사한 일 세 가지를 소리 내어 말해 보세요.',
      dailyRev: '기운이 떨어지거나 기대보다 결과가 늦어질 수 있습니다. 쉬어 가며 기운을 채우세요.',
      tipRev: '무리한 일정 하나를 덜어 내고 일찍 잠자리에 들어 보세요.',
      loveUp: '따뜻하고 밝은 마음이 사람을 모읍니다. 함께 웃는 시간이 관계를 빛나게 합니다.',
      loveRev: '기대가 어긋나 서운할 수 있습니다. 서로의 상황을 너그럽게 봐 주세요.',
      workUp: '능력을 드러내고 성과를 내기 좋은 날입니다. 자신감을 가지되 겸손함을 잃지 마세요.',
      workRev: '피곤이 쌓여 실수가 나올 수 있습니다. 속도를 조절하고 휴식을 챙기세요.',
      moneyUp: '재물운이 밝습니다. 기쁨을 나누는 지출은 좋은 기운을 부릅니다.',
      moneyRev: '들뜬 마음에 과소비가 생길 수 있습니다. 계획한 만큼만 쓰세요.'
    },
    {
      id: '20_judgement', num: 'XX', ko: '심판', en: 'Judgement', img: 'icons/tarot/20_judgement.jpg',
      keywordsUp: ['각성', '부름', '재기의 기회'], keywordsRev: ['자책', '미련', '판단 지연'],
      dailyUp: '나팔 소리에 잠에서 깨어나듯, 지나온 일을 돌아보고 새로 일어설 때가 왔습니다. 과거의 실수는 다음을 위한 지혜입니다.',
      tipUp: '지난달의 나를 떠올리며 잘한 것 하나, 고칠 것 하나를 적어 보세요.',
      dailyRev: '과거의 실수를 자책하거나 미련에 붙잡혀 앞으로 나아가지 못할 수 있습니다.',
      tipRev: '스스로에게 "그때는 그럴 만했다"고 한 번 말해 주세요.',
      loveUp: '오래된 관계의 문제가 다시 드러나며 제대로 풀어볼 기회가 옵니다. 용서와 화해가 통합니다.',
      loveRev: '옛 상처나 미련이 발목을 잡을 수 있습니다. 지난 일과 오늘을 분리해 보세요.',
      workUp: '지난 경험이 재평가받고 다시 시작할 기회가 찾아옵니다. 도전에 응하세요.',
      workRev: '결정을 미루거나 과거의 판단을 후회하며 맴돌 수 있습니다. 새 기준으로 다시 보세요.',
      moneyUp: '묵은 재정을 돌아보고 다시 일어설 좋은 때입니다. 밀린 정산과 재정비에 좋습니다.',
      moneyRev: '지난 지출·투자를 후회하며 무리하게 만회하려 하지 마세요. 다시 계획을 세우세요.'
    },
    {
      id: '21_world', num: 'XXI', ko: '세계', en: 'The World', img: 'icons/tarot/21_world.jpg',
      keywordsUp: ['완성', '성취', '조화'], keywordsRev: ['마무리 부족', '미완의 느낌', '질질 끄는 일'],
      dailyUp: '하나의 매듭이 완성되는 기운입니다. 끝까지 마무리하고 다음 세계로 발을 내딛기 좋은 날입니다.',
      tipUp: '지금 거의 끝난 일 하나를 완전히 마무리해 보세요.',
      dailyRev: '거의 다 왔으면서 마지막 한 걸음이 부족할 수 있습니다. 매듭을 단단히 지으세요.',
      tipRev: '내일로 미룬 마지막 한 가지를 오늘 끝내 보세요.',
      loveUp: '관계가 한 단계 성숙하고 원만해집니다. 함께 이룬 것에 감사해 보세요.',
      loveRev: '마음에 걸림이 남아 완전한 화해를 미룰 수 있습니다. 작은 마무리를 하세요.',
      workUp: '긴 사업·프로젝트가 결실을 맺는 날입니다. 성과를 자축하고 다음 계획을 준비하세요.',
      workRev: '마지막 점검이 느슨해 실점할 수 있습니다. 세부를 다시 확인하세요.',
      moneyUp: '준비해 온 재정이 안정을 찾고 결실로 돌아옵니다. 다음 목표를 세울 때입니다.',
      moneyRev: '마무리가 흐지부지되면 수익이 줄 수 있습니다. 마지막 점검을 하세요.'
    }
  ];

  /* ── 마이너 아르카나 56장 합치기 — js/tarot-minor.js (window.GodamTarotMinor) ──
     메이저 22장은 arcana:'major', 마이너 56장은 arcana:'minor' · suit · suitKo · rank · num · sprite 를 가진다. */
  var MAJOR = CARDS.map(function (c) { if (!c.arcana) c.arcana = 'major'; return c; });
  var MINOR = (root.GodamTarotMinor && root.GodamTarotMinor.CARDS) ? root.GodamTarotMinor.CARDS : [];
  CARDS = CARDS.concat(MINOR);

  var MAP = {};
  CARDS.forEach(function (c) { MAP[c.id] = c; });

  /* ── 덱 선택 — 메이저 22장 | 전체 78장(풀 덱 · 기본값) ───────────────── */
  var DECK_KEY = 'godam.free.v1.tarot.deck.v1';
  var DEFAULT_DECK = 'full';
  var DECKS = [
    { key: 'major', label: '메이저 22장', desc: '메이저 아르카나 22장만으로 뽑습니다.' },
    { key: 'full', label: '전체 78장(풀 덱)', desc: '메이저 22장 + 마이너 56장, 정통 78장 풀 덱에서 뽑습니다.' }
  ];
  function getDeck(key) {
    for (var i = 0; i < DECKS.length; i++) if (DECKS[i].key === key) return DECKS[i];
    return DECKS[DECKS.length - 1];          /* 기본값 전체 78장(풀 덱) */
  }
  function deckCards(key) { return getDeck(key).key === 'major' ? MAJOR : CARDS; }
  function loadDeck() {
    try { var k = root.localStorage ? root.localStorage.getItem(DECK_KEY) : null; return getDeck(k).key; }
    catch (e) { return DEFAULT_DECK; }
  }
  function saveDeck(key) {
    try { if (root.localStorage) root.localStorage.setItem(DECK_KEY, getDeck(key).key); } catch (e) { /* 저장 못 해도 화면은 계속 */ }
  }
  /* 결과 카드의 아르카나/슈트 배지 — '메이저 · IX' | '완드 · A' | '컵 · 퀸' */
  function arcanaLabel(c) {
    if (!c) return '';
    if (c.arcana === 'minor') return c.suitKo + ' · ' + c.num;
    return '메이저 · ' + c.num;
  }

  var TOPICS = [
    { key: 'love', label: '연애·관계', icon: '💗', up: 'loveUp', rev: 'loveRev', desc: '마음이 향하는 곳과 관계의 흐름을 봅니다.' },
    { key: 'work', label: '직장·결단', icon: '🗂️', up: 'workUp', rev: 'workRev', desc: '일의 방향과 지금 내릴 결단을 봅니다.' },
    { key: 'money', label: '재물·흐름', icon: '🪙', up: 'moneyUp', rev: 'moneyRev', desc: '돈이 들어오고 나가는 흐름을 봅니다.' }
  ];

  var POSITIONS = [
    { key: 'past', label: '과거', en: 'PAST', sub: '지나온 바탕' },
    { key: 'now', label: '현재', en: 'NOW', sub: '지금의 중심' },
    { key: 'future', label: '미래', en: 'FUTURE', sub: '앞으로의 결' }
  ];

  var LEGAL_LINE = '타로는 자기 성찰과 참고용이며, 의료·법률·투자 판단을 대신하지 않습니다.';

  /* 3카드 위치별 해설 머리말 — 위치에 맞춘 시선으로 카드의 주제 해설을 이어 붙인다 */
  var POS_LEAD = {
    past: { up: '지금의 바탕이 된 지나온 흐름 — ', rev: '지나온 길에 남은 매듭 — ' },
    now: { up: '지금 중심에 선 힘 — ', rev: '지금 흔들리는 자리 — ' },
    future: { up: '앞으로 열리는 결 — ', rev: '앞으로 조심할 결 — ' }
  };

  /* 한 줄 종합 조언 — 주제별 × 역방향 장수(0~3) */
  var THREE_ADVICE = {
    love: [
      '세 장 모두 정방향 — 마음을 숨기지 말고 먼저 표현할 때 관계가 부드럽게 앞으로 나아갑니다.',
      '정방향이 흐름을 이끕니다 — 작은 오해는 솔직한 말 한마디로 금세 풀립니다.',
      '역방향이 섞여 있습니다 — 상대의 속도를 재촉하지 말고 하나씩 확인하며 다가가세요.',
      '세 장 모두 역방향 — 마음을 짐작하지 말고 직접 물어보며 속도를 늦추세요.'
    ],
    work: [
      '세 장 모두 정방향 — 미뤄 둔 결단을 내리고 계획대로 밀고 나가기 좋습니다.',
      '정방향이 흐름을 이끕니다 — 핵심에 집중하면 좋은 결과가 따라옵니다.',
      '역방향이 섞여 있습니다 — 서두르지 말고 우선순위를 다시 정리하세요.',
      '세 장 모두 역방향 — 지금은 큰 결단보다 상황을 정리하고 때를 기다리세요.'
    ],
    money: [
      '세 장 모두 정방향 — 꾸준히 이어 온 흐름이 결실로 돌아옵니다. 계획한 대로 이어 가세요.',
      '정방향이 흐름을 이끕니다 — 작은 수입과 지출을 꼼꼼히 챙기면 안정이 커집니다.',
      '역방향이 섞여 있습니다 — 지출 속도를 조절하고 큰 결정은 한 번 더 확인하세요.',
      '세 장 모두 역방향 — 지금은 새 투자보다 새는 돈을 막고 기반을 다질 때입니다.'
    ]
  };

  /* ── 작은 도우미 ───────────────────────────────────────────────────── */
  function get(id) { return MAP[id] || null; }
  function getTopic(key) {
    for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i].key === key) return TOPICS[i];
    return TOPICS[0];
  }
  function getPosition(key) {
    for (var i = 0; i < POSITIONS.length; i++) if (POSITIONS[i].key === key) return POSITIONS[i];
    return POSITIONS[0];
  }

  /* 난수 — 테스트에서는 T._rng 를 잠시 바꿔 고정할 수 있다 */
  function rnd() { return (typeof T._rng === 'function') ? T._rng() : Math.random(); }
  function randInt(n) {
    var x = rnd();
    if (typeof x !== 'number' || !isFinite(x) || x < 0) x = 0;
    if (x >= 1) x = 0.999999;
    return Math.floor(x * n);
  }
  function isRev() { return rnd() < REV_RATE; }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = randInt(i + 1);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* 서로 다른 n장을 뽑는다 — 각 장은 정방향 70% / 역방향 30%
     deckKey: 'major' 메이저 22장 | 'full' 전체 78장(기본값)                             */
  function drawCards(n, deckKey) {
    var pool = deckCards(deckKey);
    n = Math.max(1, Math.min(pool.length, n | 0));
    var ids = pool.map(function (c) { return c.id; });
    shuffle(ids);
    return ids.slice(0, n).map(function (id) { return { id: id, rev: isRev() }; });
  }

  function todayStr(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  /* ── localStorage 저장소 'godam.free.v1.tarot.v1' ───────────────────── */
  function emptyStore() { return { v: 1, daily: {} }; }
  function loadStore() {
    try {
      var raw = root.localStorage ? root.localStorage.getItem(STORE_KEY) : null;
      var s = raw ? JSON.parse(raw) : null;
      if (!s || typeof s !== 'object') return emptyStore();
      if (!s.daily || typeof s.daily !== 'object') s.daily = {};
      s.v = 1;
      return s;
    } catch (e) { return emptyStore(); }
  }
  function saveStore(s) {
    try { if (root.localStorage) root.localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) { /* 저장 못 해도 화면은 계속 */ }
  }
  function getDaily(store, date) {
    var it = store && store.daily ? store.daily[date] : null;
    if (!it || !get(it.id)) return null;
    return { id: it.id, rev: !!it.rev };
  }
  function setDaily(store, date, card) {
    store.daily[date] = { id: card.id, rev: !!card.rev, ts: Date.now() };
    var keys = Object.keys(store.daily).sort();
    while (keys.length > MAX_DAYS) { delete store.daily[keys.shift()]; }
    store.v = 1;
    return store;
  }

  /* ── 해설 조합 ─────────────────────────────────────────────────────── */
  function topicText(card, dir, topicKey) {
    var t = getTopic(topicKey);
    return card[dir === 'rev' ? t.rev : t.up];
  }
  function positionText(posKey, dir, card, topicKey) {
    var lead = (POS_LEAD[posKey] || POS_LEAD.now)[dir === 'rev' ? 'rev' : 'up'];
    return lead + topicText(card, dir, topicKey);
  }
  function overallAdvice(topicKey, picks) {
    var rev = 0;
    picks.forEach(function (p) { if (p.rev) rev++; });
    var fut = get(picks[2] && picks[2].id) || CARDS[0];
    var dir = (picks[2] && picks[2].rev) ? '역방향' : '정방향';
    var tbl = THREE_ADVICE[topicKey] || THREE_ADVICE.love;
    return '미래 자리의 「' + fut.ko + '」 ' + dir + '이 열쇠입니다. ' + tbl[rev];
  }

  var T = {
    STORE_KEY: STORE_KEY,
    DECK_KEY: DECK_KEY,
    DEFAULT_DECK: DEFAULT_DECK,
    DECKS: DECKS,
    REV_RATE: REV_RATE,
    MAX_DAYS: MAX_DAYS,
    CARDS: CARDS,
    MAJOR: MAJOR,
    MINOR: MINOR,
    TOPICS: TOPICS,
    POSITIONS: POSITIONS,
    LEGAL_LINE: LEGAL_LINE,
    POS_LEAD: POS_LEAD,
    THREE_ADVICE: THREE_ADVICE,
    get: get,
    getTopic: getTopic,
    getPosition: getPosition,
    getDeck: getDeck,
    loadDeck: loadDeck,
    saveDeck: saveDeck,
    arcanaLabel: arcanaLabel,
    drawCards: drawCards,
    todayStr: todayStr,
    emptyStore: emptyStore,
    loadStore: loadStore,
    saveStore: saveStore,
    getDaily: getDaily,
    setDaily: setDaily,
    topicText: topicText,
    positionText: positionText,
    overallAdvice: overallAdvice,
    _rng: null
  };

  root.GodamTarot = T;
})(typeof window !== 'undefined' ? window : this);
