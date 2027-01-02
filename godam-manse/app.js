/* ============================================================================
   사주담 — 무료 만세력 앱 v3.1.6 화면 동작
   ----------------------------------------------------------------------------
   · v3.1.6 (2027-01-02): 금백수청(金白水淸) 4칸 예외(core v3.1.6) — 辛酉·辛戌·癸酉·癸戌 월령이면서 실제 원국이
     金·水 세력 중심(金+水 ≥ 50%) · 木·火가 격을 깨뜨리지 않는(≤ 25%) 원국이면 한난조습 火 1차 필요 대신
     원국이 깨지지 않는 金·水를 용신·희신, 木·火를 기신으로 잡는다. 화면에 '금백수청(金白水淸)' 칩·근거 한 줄 추가.
     APP_VERSION 3.1.6 · ?v=316 · SW 캐시 godam-manse-free-3.1.6
   · v3.1.5 (2027-01-02): 용신 분석 틀 전면 재설계(core v3.1.5) — 절기 한난조습 → 월령 조후(120칸 감사표) →
     억부 병합 → 지지 통근 확인 → 합국 기신 가드 · 화면에 '주용신 + 함께 쓰는 기운(보조 용신) · 지지 통근 근거 ·
     병합 근거(①~④) · 합국 기신 가드' 단락 추가(y)sCoreHtml 과 나의 용신 귀인 배지에 함께 쓰는 기운)
     · 예: 양력 2005-10-18 미시 乙酉 丙戌 乙亥 癸未 → 주용신 火(식상) · 함께 쓰는 기운 木(비겁) · 희신 水(인성) ·
       기신 金(관성 — 酉·戌 申酉戌 방합 반합 가드)
     APP_VERSION 3.1.5 · ?v=315 · SW 캐시 godam-manse-free-3.1.5
   · v3.1.4 (2027-01-02): 로그아웃하면 화면에 남아 있던 이름·대표 사주 표시를 즉시 내리고 초기(미입력) 화면으로 —
     로그아웃 실행 시 대표 사주 상태(state.chart·rdChart·진로·AI·띠) 해제 + 입력 폼 이름 비움 + 홈으로 이동 +
     토스트 '로그아웃했어요 — 화면을 초기화했어요. 로그인 없이도 기본 기능은 둘러볼 수 있어요'
     · 홈 상단 칩 → '사주 입력', 히어로 → '여덟 글자에 담긴 나의 이야기'/'내 사주 보러 가기 →', #home-logout-btn hidden,
       #screen-my → 비회원 안내 + 대표 사주 미선택 안내, #screen-ai → 복채 배지 '카카오 로그인 시 3,000 복채'
     · 기기에 저장한 사주 목록(localStorage 'godam.free.v1.persons')은 그대로 보존 — 자동 대표(저장 목록 첫 사주) 표시만 해제
     · flag 'godam.free.v1.logged_out_cleared.v1' = '1' 로 새로고침 후에도 자동 대표 복원 금지(이름 미노출 유지)
     · 다시 로그인(카카오·환영 혜택 미리보기)하거나 사용자가 직접 사주를 입력·선택하면 flag 해제 → 평소 자동 대표 복귀
     · 무료 기본 기능(사주풀이 입력 화면·꿈해몽 673건·타로·오늘의 운세·신년운세·택일 등)은 로그아웃 후에도 그대로 이용
     APP_VERSION 3.1.4 · ?v=314 · SW 캐시 godam-manse-free-3.1.4
   · v3.1.3 (2027-01-02): 전 화면 신년운세 연도 자동 전환 — 매년 11월 1일부터 다음 해(2027 정미년 → 2028 무신년 …) ·
     내 사주풀이 2번째 탭(라벨·총운·월별·올해의 개운법) · 나의 귀인 ② 용신 귀인 운 · 진로·연애 한 줄 · AI 상담 템플릿·칩 ·
     정통 용신 카드의 12운성·유입 주의 문구까지 같은 기준 연도(G.newYearTargetYear)로 계산 ·
     홈 상단 헤더에 로그아웃 칩(#home-logout-btn — 카카오 로그인·환영 혜택 미리보기 상태에서만 노출) ·
     APP_VERSION 3.1.3 · ?v=313 · SW 캐시 godam-manse-free-3.1.3
   · v3.1.2 (2027-01-01): 정통 용신 재설계 — 월령 중심(월지 가중 3.0 · 한난조습 월지 70%) ·
     궁통 조후표 10천간×12월지 · '가장 적은 오행 채우기' 폐기 · 겉글자 없음·미약 암장 분리(+유입 주의) ·
     조후 모드 희신=생용신(火→木) · 기신=용신·희신·일간을 극하는 오행 · 대운별 오행 판정 ·
     APP_VERSION 3.1.2 · ?v=312 · SW 캐시 godam-manse-free-3.1.2
   · v3.1.1 (2027-01-01): 정통 용신 엔진 개편 — 조후·억부 · 한난조습 · 지장간 가중 세력 ·
     합국(삼합·방합·반합·육합·천간합·암합) · 12운성 흐름 · 무오행 유입 주의 ·
     APP_VERSION 3.1.1 · ?v=311 · SW 캐시 godam-manse-free-3.1.1
   · v3.1.0 (2027-01-01): 꿈해몽 대폭 보강 — 자체 집필 342건 → 673건(클린 코어 v1.5.0 안 godam.dream.js 99건 +
     godam.dream.more.js 574건) · 조상·고인 전용 분류 ancestor 신설(91건: 기존 조상·무덤·장례식·돌아가신 부모님 4건 이동 +
     새 집필 87건) · 오늘 많이 찾는 꿈 14개 · 자연어 검색 엔진 개선(조사·어미·존칭 어간 추출 · 띄어쓰기 무시 · 동의어 사전 ·
     고인 표시 말 ancestor 가점 · 0건일 때 부분 일치 완화) · 화면·계산·저장 키·성명 검증·테마는 v3.0.9 그대로 ·
     APP_VERSION 3.1.0 · ?v=310 · SW 캐시 godam-manse-free-3.1.0
   · v3.0.9 (2027-01-01): 공식 로고 가로 서체 교체(먹빛 붓글씨 1 → 고운바탕 Bold #1E1E1E) — 락업 675×174 · 앱 아이콘·
     og-share.png?v=309 다시 합성 · link icon·apple-touch-icon·manifest 아이콘 주소 ?v=309 ·
     SW 캐시 godam-manse-free-3.0.9(아이콘·og-share.png ?v=309 pre-cache · ignoreSearch 조회) · 화면 동작·계산·저장 키·
     성명 검증·테마는 v3.0.8 과 100% 동일(JS 동작 변경 0 · 버전 문자열만 갱신)
   · v3.0.8 (2027-01-01): 지인 공유용 미리보기 카드 + 앱 아이콘 캐시 갱신 — index.html <head> 에 Open Graph·Twitter 카드
     메타 태그(og:image = icons/og-share.png 1200×630) · link icon·apple-touch-icon·manifest 아이콘 주소에 ?v=308 ·
     SW 캐시 godam-manse-free-3.0.8(아이콘·og-share.png ?v=308 pre-cache · ignoreSearch 조회) · 화면 동작·계산·저장 키·
     성명 검증·로고·테마는 v3.0.7 과 100% 동일(JS 동작 변경 0 · 버전 문자열만 갱신)
   · v3.0.7 (2027-01-01): 사주 입력 성명 검증 강화 — 성명은 최소 2글자 이상 필수(validatePersonName) —
     1글자·공백·자음/모음 낱자만 입력 차단 + 안내 · 외자(김철)·3글자(변승희)·복성 4글자(남궁민수) 통과 ·
     만세력 #f-name · 내 사주풀이 #r-name · 궁합 #c-a-name/#c-b-name 전 폼 적용 · minlength=2 ·
     저장된 사주 목록에서 여는 기존 조회는 그대로 · 개인정보·약관 1회 동의 토글 유지 · 계산·저장 키·UI 는 v3.0.6 그대로
   · v3.0.6 (2027-01-01): 사주담 멤버십 (월 4,900원) 안내 + 계정 공유 방지 4겹 안전장치 안내 —
     내 사주 탭 멤버십 카드(#my-membership) · 상세 모달(#membership-modal · 혜택·결제·공정 이용·공유 방지 4겹) ·
     AI 상담 히어로 하단 '월 4,900원 멤버십 안내 →' 링크 칩 · 이용약관에 멤버십·1인 이용 조항 추가 ·
     실제 결제 없음(Google Play 출시 후 구독 가능 안내만) · 계산·저장 키·기존 UI 는 v3.0.5 그대로
   · v3.0.5 (2027-01-01): 첫 방문 선택형 카카오 로그인 바텀시트(#kakao-choice-sheet) —
     홈 히어로 '내 사주 보러 가기 →' 첫 클릭에만 조용히 한 번 제안(대표 사주 없음 · 비회원 · 이 세션에
     아직 '로그인 없이 바로 보기'로 닫지 않음) · '로그인 없이 바로 보기' → 시트 닫힘 + sessionStorage 기록 +
     #screen-reading 바로 이동 · 카카오 키 미연결 시 가짜 로그인 없이 시트 안 '준비 중' 안내만 펼침 ·
     기존 내 사주 탭 회원 카드·환영 팝업·AI 상담 복채 배지·계산·저장 키는 v3.0.4 그대로
   · v3.0.4 (2027-01-01): 상단 가로 로고 「사주담」 붓글씨 크기 확대(낙관 174 그대로 · 붓글씨 164 = 94.3%) ·
     로고 그림·버전 문자열만 갈아끼움 — 화면 동작·계산·저장 키는 v3.0.3 과 100% 동일
   · v3.0.3 (2027-01-01): 공식 로고(1안 인주빛 낙관 + 먹빛 붓글씨 1 「사주담」) 가로 락업 헤더 ·
     카카오 1초 로그인(선택형 · 강제 로그인 벽 없음) + 가입 기념 3,000 복채(7일 기한) 회원 카드(#my-member) ·
     AI 상담 보유 복채 배지 · 환영 팝업(#kakao-welcome-modal) · js/kakao-auth.js 모듈 · 구조·계산·저장 키 그대로
   · v3.0.2 (2027-01-01): 글자 크기 전체 상향(styles.css v302_override — 15px 미만 한 단계씩) ·
     전각(도장 각인) 「사주담」 낙관 로고 · 월운 '지금 달' 표시에서 ' ●' 글자 제거(초록 테두리·글씨로 표시) ·
     구조·기능·계산·저장 키 100% 그대로
   · v3.0.1 (2026-12-31): 화이트 + 파스텔 테마 — 바탕 #F6F7FA · 카드 #FFFFFF · 경계 #E8EAF0 ·
     포인트 청월 블루 #2E4374 · 샴페인 골드 #A97E35 · 구조·기능·이름·저장 키 100% 그대로(스타일만 교체)
   · v3.0.0 (2026-12-31): 「사주담」 전면 UI 리빌딩 — 무광 먹밤 #0E1117 · 슬레이트 #171B24 ·
     구분선 #262C3A · 샴페인 골드 #E0BC7A 단 1색 포인트(네온·오방색 테두리 0)
     · 홈 #screen-home: sticky 헤더(로고+사주담+내 사주 칩) → Hero 1장(대표 사주가 있으면 오늘의
       총운 점수·한 줄 총평·'2027 정미년 운세 보기', 없으면 감성 카피·'내 사주 보러 가기')
       → 빠른 아이콘 5(사주풀이·궁합·타로·꿈해몽·택일) → AI 도사 14명 가로 슬라이드(#v3-rail,
       3:4 표지 카드·첫 2회 무료 배지) → 세로 추천 피드 7 → 미니멀 푸터
     · 고담풍수·PC PRO 배너(하단 슬라이드 배너)는 홈에서 완전히 제거 → #screen-my 더보기 메뉴로 이동
     · #screen-my 신설(하단 탭 '내 사주'): 대표 사주 요약 + 만세력 원국표 보기 + 저장한 사주 목록
       (최대 50명 · 보기/삭제) + 더보기(고담풍수 이야기 ↗ · 전문가용 PC PRO 안내 · 개인정보·약관)
     · 하단 고정 탭바 5개(#v3-tabbar): 홈 · AI 상담 · 타로 · 운세(#screen-calendar) · 내 사주
       (루트 탭 화면에서만 표시 · safe-area-inset-bottom 대응)
     · 기존 기능·localStorage 키(godam.free.v1.*)·Worker URL·계산 코어는 그대로
   ----------------------------------------------------------------------------
   · v2.9.7 (2026-12-30): 다크 테마 복원(짙은 남청·금빛 v2.9.2) · 출석체크 제거 · 동의 체크 해제
     · v2.9.3 ~ v2.9.6 라이트 테마 오버라이드 제거 → v2.9.2(70ab45e) 다크 테마로 복원
       (styles.css v2.9.7 블록: 새 컴포넌트만 v2.9.2 다크 팔레트로 재스타일)
     · 홈 #home-att-bar · #screen-attendance · attendance 화면/탭 제거 → 홈 한 화면 더 여유
       (localStorage 'godam.free.v1.attendance.v1' 기존 기록은 건드리지 않는다 · UI 진입만 제거)
     · 개인정보·약관 동의 체크(#f-consent · #r-consent) 자유 토글:
       체크 → 동의 저장(agreed:true · at) · 다시 눌러 해제 → 저장 삭제 · 상태 문구 즉시 전환
       (처음부터 다시 체크 가능 · 미체크로 사주 보기/사주풀이 보기 누르면 입력 유지 · 체크박스 포커스·강조·토스트)
   · v2.9.6 (2026-12-30): 개인정보 처리 안내·서비스 이용약관 최초 1회 동의 + 개운법 카드 3곳
     · 사주 입력 폼(만세력 #input-card · 내 사주풀이 #reading-form) 하단 [필수] 동의 체크
       → 최초 1회 동의 시 localStorage 'godam.free.v1.consent.v1' 에 { agreed, version, at } 저장 · 다시 묻지 않음
       → [개인정보 보기] · [약관 보기] → #legal 모달 · 홈 푸터·앱 안내에서도 열림
       → 동의 전 사주 보기/사주풀이 보기는 막고(입력 유지) 체크박스 포커스 + 안내 토스트 · 저장 사주 조회는 그대로
     · #screen-calendar #coordi-box 바로 아래 #daily-gaewun '오늘의 작은 개운법'
       (선택한 날 일진 오행 × 내 사주 일간·용신·희신·기신 → 추천 방위 · 작은 실천 · 피하면 좋은 습관 · 사주 없으면 일진 기준)
     · #screen-reading 기본 풀이 탭 하단 #rd-gaewun '내 사주 평생 개운법' (부족한 오행·용신 기반 색·방위·공간/생활 풍수·추천 습관)
     · #screen-reading 2027 정미년 탭 하단 #ny-gaewun '올해의 개운법' (세운 오행 丁火·未土 × 내 사주 · 현실적 실천 팁)
     · 전부 오프라인 규칙 · 외부 API 0원 · 부적·유료 유도·공포 표현 없음
   · v2.9.5 (2026-12-30): 탭 선명도 강화 + 숨통 · 지정일 운세 · 행운의 코디 · 출석체크 · 꿈해몽 단독 화면
     · #screen-calendar: 지정일 운세 날짜 선택기(#date-picker · #dp-date · 이전 날/다음 날/오늘로 · 빠른 날짜 칩)
       → #today-hero 가 선택한 날짜(오늘/지정일)의 일진·총운·재물/대인/건강·12띠 운세를 보여 준다 · 달력 클릭도 같은 calSel 연동
       → #coordi-box: 행운의 코디(일진 오행 × 내 일간·용신 오행 · 오프라인 규칙)
     · #screen-attendance 신설 + 홈 #home-att-bar: 하루 1회 출석(기기 저장) · 7일 도장판 · 연속/누적 일수 · 포인트 · 인센티브 단계표
       (7일 연속 AI 상담 무료 질문권은 출시 후 서버 연동 시 반영 예정 — 지금은 실제 크레딧 적립·차감 없음)
     · 명리 용어 탭·탭바 제거 → #screen-dream 단독 꿈해몽 화면(342건 검색·결과 그대로) · 홈 아래 링크 제거(출석체크 바로 교체)
   · v2.9.4 (2026-12-30): 홈 카드 색감·테두리·입체감 강화 — 바탕 #EFECE4 한 톤 + 홈 카드 9장·하단 버튼 채도·1.5px 테두리·입체 그림자(styles.css v2.9.4 블록 · 기능·로직 변경 없음)
   · v2.9.3 (2026-12-30): 밝은 화이트(웜 아이보리) 테마 전면 보정(styles.css v2.9.3 블록 · 기능·로직 변경 없음)
   · v2.9.2 (2026-12-29): 내 사주풀이 · AI 캐릭터 상담 화면 분리
     · #screen-reading: 상단 탭 3개 [기본 풀이 | 2027 정미년 | 나의 귀인] 만 (AI 상담 탭 제거 — 오프라인 자동 해설 전용)
       · 각 탭 하단 ✨ 청담 도사에게 더 물어보기 → (data-aicta) → 독립 #screen-ai 화면으로 이동
     · #screen-ai 신설: 상단 제목 'AI 캐릭터 상담' + 홈으로 + 사주가 있으면 '다른 사주'(data-ai="change")
       · 사주가 없어도 홈 ✨ AI 상담 → 14명 캐릭터 갤러리부터 (안내 배너 · 사주 입력 전)
       · 캐릭터를 고르면 사주 입력으로 안내 → 사주를 넣으면 고른 캐릭터와의 대화로 직행 (aiPendingChar)
       · 타로 월하 선생 · 진로 승진이 코치 · 연애 월하 선생 · 신년운세 청담 도사 → #screen-ai 대화로 직행
       · ai-chat.js · Worker API · 음성 읽기/마이크 정지 그대로
   · v2.9.1 (2026-12-29): 홈 화면 세로 높이 컴팩트화 — 카드 높이·세로 간격·패딩만 축소(기능·문구·디자인 그대로)
     · 390×844 한 화면에 로고부터 하단 배너·푸터까지 · 손없는 날·이사·택일·꿈해몽 3단 카드 납작하게
   · v2.9.0 (2026-12-29): 메인 화면 일반인 친화 리셋 + 수익 구조 v4 자리 정리
     - 홈: 'DB' → '저장한 사주'(기능 그대로 · 라벨만) · '일진' 카드 → '오늘의 운세'
       · {연도}년 신년운세 카드(11월부터 다음 해 자동 전환 · 2026-12 → 2027년)
       · 손없는 날 · 이사·택일 · 꿈해몽 전면 배치 · 명리 학습·사전(오행·십신·용어)은 홈 아래 '더보기'로 안쪽 이동
     - #screen-newyear: 무료 기본 총운 · 상·하반기 요약 + 심화 리포트(월별 풀버전·소장용 PDF) '오픈 예정' 카드(수익원 1)
       · G.buildNewYear(chart, year) — 연도별 60갑자 간지로 계산(2027 丁未 · 2028 戊申 …)
     - #screen-son (손없는 날): 음력 9·0일 자동 달력 · 이번 달 손없는 날 목록(이사 추천/보통/조심)
     - #screen-taekil (이사·택일): 이번 달·다음 달 길일 추천 기본 뷰 + '1년 길일 전체 보기' 광고 1편 자리(오픈 예정)
     - #screen-calendar = '오늘의 운세': 내 일간 기준 오늘의 기운 한 줄(오프라인 0원) + 기존 일진·달력·12띠 운세 유지
     - AI 상담: 첫 2회 무료 맛보기 배지 · 남은 횟수 · 3회째부터 [짧은 광고 1편 / 복채 패스] · 무료 4 / 해금 4 / 프리미엄 6 등급 표시
     - 타로·궁합·택일 확장 기능에 '광고 1편으로 열기 (출시 후 연동)' 안내 배지 — 강제 팝업 없음 · 결제 미연동
     - 하단: 고담풍수 · 1:1 실제 상담 안내 · 전문 상담가용 PC PRO 링크 유지
   · v2.8.3: 홈 왼쪽 카드(.bento-career) 문구에 '이상형' 추가 —
     뱃지 '사주 MBTI·진로·이상형' · 제목 'MBTI · 진로 · 이상형' · 부제 '성향 16유형 · 적성 · 연애·이상형'.
     메인 화면에서 바로 이상형 분석으로 찾아갈 수 있다(390/360 한 줄 · 줄임 0 · 나침반 아이콘과 여백 유지).
   · v2.8.2: #screen-career 상단 전환 탭 [MBTI · 진로] | [연애 · 이상형] —
     연애·이상형 탭: 내 연애 스타일 10유형 히어로(로즈·플럼 × 샴페인 골드) · 키워드 3 · 결과 복사 ·
     잘 맞는 이상형 분위기(용신·희신) · 찰떡 궁합 사주 MBTI 2유형 · 연애 강점 vs 주의할 갈등 패턴 ·
     만남의 자리 · 2027 丁未년 연애 흐름 · 월하 선생(wolha) + 다온 언니(daon)·서연 쌤(yeonmot) AI 연결.
     탭 전환 시 같은 명식 즉시 전환(다른 사주 입력·저장 명식 칩 공유). 홈 '사주로 보는 MBTI·진로' 카드의
     나침반 아이콘을 24px로 줄이고 오른쪽 위로 올려 제목 끝 「로」와의 겹침 해소.
   · v2.8.1: 홈 '고담풍수 TV' 중복 카드 → '사주로 보는 MBTI·진로' 카드로 교체 ·
     #screen-career 신설 — 사주 MBTI 16유형(4축 E↔I·S↔N·T↔F·J↔P 게이지 + 명리 근거) ·
     핵심 기질 · 진로·직무 TOP 5 · 강점 vs 주의 · 환경·협업(파트너 MBTI 2유형) · 전환 안내 ·
     승진이 코치/이든 코치 AI 연결. 계산·해설은 js/godam-career.js (외부 API 0원 · 결정적).
   · v2.8.0: 홈 화면 리뉴얼 + 공식 앱 로고(logo_19_b1_spaced.png) 반영.
     만세력 카드 = icons/home/manse_card_bg.jpg(금빛 천문 궤도·별자리 · 왼쪽 어두운 스크림) ·
     내 사주풀이 카드 = icons/home/reading_card_bg.jpg(보랏빛 별자리 · 왼쪽 스크림) ·
     ✨ AI 상담 줄 = 3D 피규어 3명(청담 도사·다온 언니·하루) 미니 원형 아바타 스택. 360px 홈 2단 PRO 카드 넘침 정리.
   · v2.7.0: AI 상담 탭을 실서버(godam-ai-worker.simgok27.workers.dev)에 연결.
     질문 → Adapter.request(구조화 사주 JSON chart + 최근 대화 6개 + question + tone).
     200 → 'AI 생성' 말풍선 · 200 SAFETY_BLOCK → '안전 안내'(109·1577-0199) ·
     402 NEED_CREDITS → 기존 v3 선택 버튼(광고 1편/복채 패스 · 강제 팝업 없음) ·
     409/429/502/503·네트워크 오류 → 오프라인 자동 해설 폴백 + '자동 안내(오프라인)' 배지.
     이름·생년월일·출생시각은 서버로 보내지 않고, 앱 번들에는 API 키가 없다.
   · v2.6.0: 「고담 타로」 정통 풀 덱 78장 — 메이저 22장 + 마이너 아르카나 56장(완드·컵·소드·펜타클).
     덱 선택 칩 [메이저 22장 | 전체 78장(풀 덱) · 기본값 전체 78장] · 결과 카드에 아르카나/슈트 배지
     ('메이저 · IX' · '완드 · A' · '컵 · 퀸') · 마이너 그림은 icons/tarot/minor/<id>.jpg
     (개별 jpg 가 없는 피클 미니앱에서는 슈트별 스프라이트 minor_sheets/*_sheet.jpg 로 자동 대체).
   · v2.5.0: 「고담 타로」 탭 — 메이저 아르카나 22장(남청·금박 카드 icons/tarot/*.jpg + 뒷면 back.jpg).
     오늘의 타로 1장(날짜별 하루 1회 고정 · localStorage 'godam.free.v1.tarot.v1' · 뒷면 세 장 중 택 1 →
     3D 뒤집기 · 정방향 70%/역방향 30% · 역방향은 180° 회전 + 배지) · 3카드 리딩(연애·관계/직장·결단/재물·흐름 →
     과거·현재·미래 · 한 번에 펼치기 · 한 줄 종합 조언) · 🌙 월하 선생 연결.
     타로 데이터·해설·뽑기는 js/tarot.js + js/tarot-minor.js (오프라인 자체 집필 · 외부 API 0 · 비용 0원).
   · 계산은 전부 js/godam-core.v1.5.0.js (클린 코어 v1.5) 에서 한다.
   · v2.4.2: AI 캐릭터 리뉴얼 3인 — 서연 쌤(yeonmot) · 이든 코치(pilseung) · 재원 디렉터(donbok) ·
     비용 0원 기기 기본 음성 기능 — 🎤 마이크 질문(SpeechRecognition · ko-KR · 자동 전송 안 함) ·
     🔊 답변 읽어 주기(speechSynthesis · 캐릭터별 pitch/rate) · 미지원 화면은 친절한 토스트 안내(외부 호출 0).
   · v2.4.1: AI 캐릭터 14종 3D 피규어 인물 초상(icons/characters/<id>.jpg) — 갤러리 카드 84px 둥근 사각형·
     대화 헤더 42px 원형·말풍선 36px 원형 아바타 · 로드 실패 시에만 SVG 뱃지로 폴백.
   · v2.4.0: 내 사주풀이 4번째 탭「AI 상담」 — 캐릭터 14종 갤러리 · 오프라인 첫인사·맞춤 한 줄 요약 ·
     v3 선택 버튼(짧은 광고 1회 / 복채 패스 · 강제 팝업 없음) · 사주×캐릭터별 대화 localStorage 저장.
     AI 상담 로직은 js/ai-chat.js (v2.7.0 실서버 연결 · 광고 0 · 결제 0).
   · v2.3.5: 홈 「내 사주풀이」 타일 제목 강조 · 풀이 화면에서 「다른 사주 입력」(머리 카드·상단 바)과 「저장 명식」 바로 전환 칩.
   · 저장은 이 기기 localStorage('godam.free.v1.persons') 에만 — 최대 50명.
   · 저장된 AI 대화는 'godam.free.v1.chat.v1' (사주 키 × 캐릭터별 세션).
   · 외부 요청은 AI 상담의 godam-ai-worker 한 곳뿐 · 광고 SDK 없음 · 인앱결제 없음.
   · 외부 링크(유튜브)는 사용자가 버튼을 누를 때만 주소를 조립해 연다.
   ========================================================================== */
(function () {
  'use strict';

  var G = window.GodamCore;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  var STORE_KEY = 'godam.free.v1.persons';
  var MAX_SAVED = 50;   /* 무료 저장 한도 — 2026-12-25 승희 님 결정으로 30명 → 50명 */
  var LIMIT_GUIDE = '무료 버전은 최대 ' + MAX_SAVED + '명까지 저장할 수 있습니다. ' + MAX_SAVED + '명 이상 고객 관리·4인 궁합·맞춤 결과지는 웹/PC PRO에서 이용하세요.';
  var APP_VERSION = '3.1.6';
  var LOGOUT_CLEARED_KEY = 'godam.free.v1.logged_out_cleared.v1';   /* v3.1.4: 로그아웃으로 대표 사주 표시를 내린 상태 — 새로고침 후에도 자동 대표 복원 금지 */
  var SCREENS = ['home', 'manse', 'calendar', 'reading', 'ai', 'career', 'compat', 'saved', 'dream', 'tv', 'guide', 'tarot', 'newyear', 'son', 'taekil', 'my'];
  var TAROT = window.GodamTarot;

  var NOW = new Date();
  var NOW_YEAR = NOW.getFullYear();
  var NOW_MONTH = NOW.getMonth() + 1;
  var NOW_DAY = NOW.getDate();

  var state = {
    screen: 'home',
    gender: 'M', cal: 'solar', jaSi: 'ya',
    chart: null, recordId: null, memo: '',
    selectedDw: 0, dwTouched: false,
    calView: { y: NOW_YEAR, m: NOW_MONTH },
    calSel: { y: NOW_YEAR, m: NOW_MONTH, d: NOW_DAY },
    calFilter: 'all',
    zodiacPick: null,
    rd: { gender: 'M', cal: 'solar', jaSi: 'ya' },
    rdChart: null, rdRecordId: null, rdMemo: '', rdTab: 'basic', rdSavedName: '',
    rdForceInput: false, careerIntent: false, careerChart: null, careerResult: null,
    careerTab: 'mbti', careerLoveChart: null, careerLoveResult: null,   /* v2.8.2: [MBTI · 진로] | [연애 · 이상형] 탭 */
    ai: { filter: 'all', view: 'gallery', charId: null, ui: {}, animate: false, busy: false, quota: null },
    aiIntent: false,       /* v2.9.2: AI 화면의 「다른 사주」 → input → 제출하면 AI 화면(갤러리)으로 복귀 */
    aiPendingChar: null,   /* v2.9.2: 사주 없이 고른 캐릭터 — 사주를 넣으면 그 캐릭터 대화로 직행 */
    tarot: {
      tab: 'daily', topic: 'love', deck: 'full',
      daily: { saved: null, shown: null, practice: false, picks: null },
      three: { phase: 'idle', cards: [], deal: false },
      pendFlip: null
    },
    dreamQuery: '', dreamCat: 'all',
    son: { y: NOW_YEAR, m: NOW_MONTH },
    taekil: { y: NOW_YEAR, m: NOW_MONTH, cat: 'move' },
    compat: { a: { gender: 'M', cal: 'solar', savedName: '' }, b: { gender: 'F', cal: 'solar', savedName: '' } },
    compatCharts: null, compatResult: null,
    query: ''
  };

  /* ══════════════════════════════ 배너 (교체 지점) ══════════════════════════════
     하단 슬라이드 배너의 내용은 이 배열 한 곳에서 바꿉니다.
     나중에 AdMob 배너·직접 제휴 배너로 전환할 때도 이 배열(또는
     #home-banner[data-slot="home-bottom-banner"] 마크업)만 교체하면 됩니다.
     지금은 광고 SDK·외부 스크립트 없이 앱 안의 안내 3장만 돕니다.            */
  var BANNER_SLIDES = [
    {
      id: 'youtube', cls: 'slide-youtube', kicker: '고담풍수 · YouTube',
      title: '풍수·명리 현장 이야기, 고담풍수',
      desc: '2027 재물운 · 양택 풍수 · 고담풍수기행 — 답사와 생활 풍수 영상.',
      cta: { label: '고담풍수 보기 ↗', ext: 'youtube.com/@go_dam' }
    },
    {
      id: 'pro', cls: 'slide-pro', kicker: '고담 만세력 PRO · PC 준비 중',
      title: '상담가를 위한 PC 만세력',
      desc: '신살·12운성 · 최대 4인 가족 궁합 · 내 상호를 넣은 A4/A5 결과지 · AI 프롬프트.',
      cta: { label: '앱 안내 · PRO 보기 →', go: 'guide' }
    },
    {
      id: 'adslot', cls: 'slide-ad', kicker: '광고 · 제휴 자리',
      title: '이 자리는 추후 광고·제휴 배너로 전환됩니다',
      desc: '광고 SDK 없이 안내 배너만 도는 자리입니다. data-slot="home-bottom-banner" 한 곳만 바꾸면 됩니다.',
      cta: null
    }
  ];
  var banner = { idx: 0, paused: false, timer: null };

  /* ── 화면 전환 ─────────────────────────────────────────────────────── */
  function hashScreen() {
    var h = String(location.hash || '').replace(/^#\/?/, '');
    return SCREENS.indexOf(h) >= 0 ? h : 'home';
  }
  function showScreen(name) {
    stopAiSpeech(); stopAiMic();   /* 화면을 옮기면 읽어 주기·음성 입력을 멈춘다 */
    if (SCREENS.indexOf(name) < 0) name = 'home';
    if (name !== 'reading') { state.careerIntent = false; state.rdForceInput = false; }   /* 입력 강제·진로 의도는 reading 밖으로 나가면 지운다 */
    if (name === 'career' && state.screen !== 'career') state.careerTab = 'mbti';   /* v2.8.2: 화면에 새로 들어오면 기본 탭 [MBTI · 진로] */
    state.screen = name;
    $$('.screen').forEach(function (s) { s.classList.toggle('active', s.getAttribute('data-screen') === name); });
    $('#app').setAttribute('data-screen', name);
    window.scrollTo(0, 0);
    if (name === 'home') renderHome();
    else if (name === 'manse') renderManseScreen();
    else if (name === 'calendar') renderCalendar();
    else if (name === 'reading') renderReadingScreen();
    else if (name === 'ai') renderAiScreen();   /* v2.9.2: AI 캐릭터 상담 독립 화면 */
    else if (name === 'career') renderCareerScreen();
    else if (name === 'compat') renderCompatScreen();
    else if (name === 'saved') renderSaved();
    else if (name === 'dream') renderDreamScreen();
    else if (name === 'tarot') renderTarotScreen();
    else if (name === 'newyear') renderNewYearScreen();
    else if (name === 'son') renderSonScreen();
    else if (name === 'taekil') renderTaekilScreen();
    else if (name === 'my') renderMyScreen();
    syncTabbar(name);
    updateBannerTimer();
  }
  function go(name) {
    if (SCREENS.indexOf(name) < 0) name = 'home';
    if (name !== 'reading' && name !== 'ai') { state.aiIntent = false; state.aiPendingChar = null; }   /* AI·타로 카드로 들어온 의도는 reading·ai 밖으로 나가면 지운다 */
    var h = '#/' + name;
    if (location.hash !== h) {
      try { history.pushState(null, '', h); }
      catch (e) { location.hash = h; showScreen(name); return; }
    }
    showScreen(name);
  }
  function openExternal(host) {
    /* 외부 주소는 클릭할 때만 조립한다(번들에 URL 문자열 없음 → 자동 요청 0). */
    var url = 'https' + ':' + '/' + '/' + host;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  /* ── 토스트 ───────────────────────────────────────────────────────── */
  var toastTimer = null;
  function toast(msg, isErr) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.toggle('err', !!isErr);
    t.hidden = false;
    clearTimeout(toastTimer);
    /* 긴 안내(저장 한도·PRO 유도)는 다 읽을 수 있게 글자 수에 따라 오래 보여 준다 (2.6~7초) */
    var ms = Math.max(2600, Math.min(7000, msg.length * 90));
    toastTimer = setTimeout(function () { t.hidden = true; }, ms);
  }

  /* ── 화면 안 확인·복사 시트 ─────────────────────────────────────────
     피클 미니앱 화면에는 브라우저 confirm() 창이 뜨지 않고 항상 '아니오'로 답한다.
     그래서 삭제 확인과 복사 안내는 앱 안의 시트(#ask)로 직접 띄운다. */
  var askCb = null;
  function openAsk(opts) {
    var mask = $('#ask');
    if (!mask) { if (opts.onOk && window.confirm(opts.msg)) opts.onOk(); return; }
    askCb = opts.onOk || null;
    $('#ask-msg').textContent = opts.msg || '';
    var ta = $('#ask-text');
    if (opts.text != null) { ta.value = opts.text; ta.hidden = false; }
    else { ta.value = ''; ta.hidden = true; }
    var hint = $('#ask-hint');
    hint.textContent = opts.hint || '';
    hint.hidden = !opts.hint;
    var cancel = $('#ask-cancel');
    cancel.hidden = !opts.cancel;
    cancel.textContent = opts.cancelLabel || '취소';
    $('#ask-ok').textContent = opts.okLabel || '확인';
    mask.hidden = false;
    if (opts.text != null) { try { ta.focus(); ta.select(); } catch (e) { /* ignore */ } }
  }
  function closeAsk(ok) {
    var mask = $('#ask');
    if (mask) mask.hidden = true;
    var cb = askCb;
    askCb = null;
    if (ok && cb) cb();
  }

  /* ══════════════════════════════ 개인정보 처리 안내 · 서비스 이용약관 1회 동의 (v2.9.6) ══════════════════════════════
     · 사주 입력 폼(만세력 #input-card · 내 사주풀이 #reading-form) 하단의 [필수] 동의 체크
     · 체크하면 localStorage 'godam.free.v1.consent.v1' 에 { agreed, version, at } 저장 · 다시 눌러 해제하면 삭제 (v2.9.7 자유 토글)
     · [개인정보 보기] · [약관 보기] → #legal 모달(핵심 전문). 홈 푸터·앱 안내에서도 열린다
     · 동의 전에는 사주 보기/사주풀이 보기를 막고, 입력은 그대로 둔 채 체크박스로 포커스 + 안내 토스트
       (저장해 둔 사주 조회·저장 명식 칩은 막지 않는다) */
  var CONSENT_KEY = 'godam.free.v1.consent.v1';
  var CONSENT_VERSION = '1.0';
  var CONSENT_PAIRS = [
    { box: '#f-consent', wrap: '#f-consent-box', state: '#f-consent-state' },
    { box: '#r-consent', wrap: '#r-consent-box', state: '#r-consent-state' }
  ];
  function consentLoad() {
    var data = null;
    try { data = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null'); } catch (e) { data = null; }
    if (!data || typeof data !== 'object' || data.agreed !== true || !data.at) return null;
    return data;
  }
  function consentStamp(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate());
  }
  function consentSave() {
    var data = { agreed: true, version: CONSENT_VERSION, at: new Date().toISOString(), app: APP_VERSION };
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(data)); } catch (e) { /* 저장 공간 부족·차단 시 무시 */ }
    return data;
  }
  function consentRemove() {
    try { localStorage.removeItem(CONSENT_KEY); } catch (e) { /* 차단 시 무시 */ }
  }
  /* v2.9.7: 두 폼(#f-consent · #r-consent)과 저장 상태를 '항상' 같은 값으로 맞춘다 —
     체크하면 저장(agreed:true · at), 다시 눌러 해제하면 저장 삭제(agreed 없음) → 자유롭게 토글된다.
     (v2.9.6 의 aria-disabled + '이미 동의한 기기는 체크 유지' 강제 복원을 없앴다.) */
  function syncConsentUI() {
    var c = consentLoad();
    CONSENT_PAIRS.forEach(function (p) {
      var box = $(p.box), wrap = $(p.wrap), st = $(p.state);
      if (box) {
        box.checked = !!c;
        box.removeAttribute('aria-disabled');
      }
      if (st) st.textContent = c ? ('동의 완료 · ' + consentStamp(c.at) + ' 저장됨') : '최초 1회 동의 · 이 기기에만 저장';
      if (wrap && c) wrap.classList.remove('need');
    });
  }
  function consentNeed(box) {
    var wrap = box && box.closest ? box.closest('.consent-box') : null;
    if (wrap) {
      wrap.classList.add('need');
      clearTimeout(wrap._needTimer);
      wrap._needTimer = setTimeout(function () { wrap.classList.remove('need'); }, 2400);
    }
    if (box) { try { box.focus(); } catch (e) { /* ignore */ } }
    toast('개인정보 처리 안내와 서비스 이용약관에 동의해 주세요 — 입력한 내용은 그대로 있어요.', true);
  }
  /* 사주 보기 / 사주풀이 보기 — 지금 체크된 상태가 곧 동의다(체크 저장은 change 이벤트가 먼저 저장) */
  function consentCheck(boxSel) {
    var box = $(boxSel);
    if (box && box.checked) {
      if (!consentLoad()) consentSave();
      syncConsentUI();
      return true;
    }
    if (!box && consentLoad()) { syncConsentUI(); return true; }
    consentNeed(box);
    return false;
  }
  function consentToggle(box) {
    if (!box) return;
    if (box.checked) {
      consentSave();
      syncConsentUI();
      toast('동의가 저장되었습니다 — 이 기기에만 저장되고, 다시 눌러 해제할 수 있어요.');
    } else {
      consentRemove();
      syncConsentUI();
      toast('동의를 해제했습니다 — 사주를 보려면 다시 동의 체크가 필요해요.');
    }
  }

  /* ══════════════════════════════ 성명 검증 (v3.0.7) ══════════════════════════════
     · 사주 입력의 성명은 최소 2글자 이상 — 1글자·공백·자음/모음 낱자만 입력은 차단한다.
       (한 글자 이름도 개인정보로 남는데 동의 절차가 무의미해지지 않도록)
     · 외자 이름(성+이름 2글자, 예: 김철)부터 3글자(변승희)·복성 4글자(남궁민수)·영문 이름까지 통과.
     · 저장된 사주 목록에서 여는 기존 조회(openRecord · pickReading · 저장 명식 불러오기 그대로)는 막지 않는다. */
  var NAME_MIN_LEN = 2;
  var NAME_ERR_SHORT = '이름은 2글자 이상 입력해 주세요. (예: 김철, 변승희, 남궁민수)';
  var NAME_ERR_JAMO = '완성된 이름을 2글자 이상 입력해 주세요.';
  function normalizePersonName(raw) {
    return String(raw == null ? '' : raw).trim().replace(/\s+/g, ' ');
  }
  function validatePersonName(raw) {
    var name = normalizePersonName(raw);
    var compact = name.replace(/\s+/g, '');
    if (compact.length < NAME_MIN_LEN) return { ok: false, name: name, code: 'short', msg: NAME_ERR_SHORT };
    if (/^[ㄱ-ㅎㅏ-ㅣ\s]+$/.test(name)) return { ok: false, name: name, code: 'jamo', msg: NAME_ERR_JAMO };
    return { ok: true, name: name, code: '', msg: '' };
  }
  function markNameInvalid(inp, bad) {
    if (!inp) return;
    if (bad) { inp.setAttribute('aria-invalid', 'true'); inp.classList.add('is-invalid'); }
    else { inp.removeAttribute('aria-invalid'); inp.classList.remove('is-invalid'); }
  }
  function focusField(inp) { if (!inp) return; try { inp.focus(); } catch (e) { /* ignore */ } }
  /* 이름 칸을 고쳐 2글자 이상이 되면 빨간 테두리·오류 안내를 바로 지운다 */
  function bindNameLiveCheck(inp, clearErr) {
    if (!inp) return;
    inp.addEventListener('input', function () {
      if (inp.getAttribute('aria-invalid') !== 'true') return;
      if (validatePersonName(inp.value).ok) { markNameInvalid(inp, false); if (clearErr) clearErr(''); }
    });
  }

  /* 화면 안 모달 — 개인정보 처리 안내 · 서비스 이용약관 (#legal) */
  var legalReturnFocus = null;
  function openLegal(kind) {
    var mask = $('#legal');
    if (!mask) return;
    legalReturnFocus = document.activeElement;
    mask.hidden = false;
    var body = $('#legal-body');
    if (body) body.scrollTop = 0;
    if (kind === 'terms') {
      var sec = $('#legal-terms');
      if (sec && body) body.scrollTop = Math.max(0, sec.offsetTop - 6);
    }
    var ok = $('#legal-ok');
    if (ok) { try { ok.focus(); } catch (e) { /* ignore */ } }
  }
  function closeLegal() {
    var mask = $('#legal');
    if (mask) mask.hidden = true;
    if (legalReturnFocus && legalReturnFocus.focus) { try { legalReturnFocus.focus(); } catch (e) { /* ignore */ } }
    legalReturnFocus = null;
  }

  /* ══════════════════════════════ 사주담 v3.0 홈 · 내 사주 ══════════════════════════════
     · 홈 #screen-home: sticky 헤더 → Hero 1장 → 빠른 아이콘 5 → AI 도사 14명 가로 슬라이드
       → 세로 추천 피드 7 → 미니멀 푸터
     · #screen-my: 대표 사주 요약 + 만세력 원국표 보기 + 저장한 사주 목록(최대 50명) + 더보기 메뉴
     · 하단 탭바 5개(홈·AI 상담·타로·운세·내 사주) — 루트 탭 화면에서만 보인다
     · 홈의 고담풍수·PC PRO 배너는 제거하고 #screen-my 더보기 메뉴로 옮겼다 */
  var TAB_SCREENS = ['home', 'ai', 'tarot', 'calendar', 'my'];
  function chartFromRec(r) {
    if (!r) return null;
    try {
      return G.computeChart({ name: r.name || '', gender: r.gender === 'F' ? 'F' : 'M', cal: r.cal || 'solar', y: r.y, m: r.m, d: r.d,
        hourKey: r.hourKey || 'none', trueSolar: !!r.trueSolar, jaSi: r.jaSi === 'jo' ? 'jo' : 'ya' });
    } catch (e) { return null; }
  }
  /* ══ v3.1.4: 로그아웃으로 대표 사주 표시 해제 ══════════════════════════════
     · 저장 사주 목록('godam.free.v1.persons')은 지우지 않는다 — 화면에 자동으로 뜨는 '대표 사주'(저장 목록 첫 사주)만 내린다.
     · flag 'godam.free.v1.logged_out_cleared.v1' = '1' 이면 새로고침 후에도 자동 대표를 쓰지 않아 이름이 화면에 남지 않는다.
     · 다시 로그인(카카오·환영 혜택 미리보기)하거나 사용자가 직접 사주를 입력·선택하면 flag 를 지워 평소대로 돌아간다. */
  function isLogoutCleared() {
    try { return window.localStorage.getItem(LOGOUT_CLEARED_KEY) === '1'; } catch (e) { return false; }
  }
  function setLogoutCleared(on) {
    try {
      if (on) window.localStorage.setItem(LOGOUT_CLEARED_KEY, '1');
      else window.localStorage.removeItem(LOGOUT_CLEARED_KEY);
    } catch (e) { /* 저장 공간 차단·부족 시 무시 */ }
  }
  /* 대표 사주 — 내 사주풀이/AI에서 본 사주 → 만세력에서 본 사주 → 저장한 사주 첫 번째(로그아웃 초기화 상태에서는 제외) */
  function repChart() {
    if (state.rdChart) return state.rdChart;
    if (state.chart) return state.chart;
    if (isLogoutCleared()) return null;   /* v3.1.4: 로그아웃 후에는 저장 목록 첫 사주를 자동 대표로 쓰지 않는다 */
    var list = loadPersons();
    return list.length ? chartFromRec(list[0]) : null;
  }
  function repName(ch) {
    var nm = ch && ch.input && ch.input.name ? String(ch.input.name).trim() : '';
    return nm || '내 사주';
  }
  function syncTabbar(name) {
    var tb = $('#v3-tabbar');
    if (!tb) return;
    var isTab = TAB_SCREENS.indexOf(name) >= 0;
    tb.hidden = !isTab;
    $$('.v3-tab', tb).forEach(function (b) {
      var on = b.getAttribute('data-tab') === name;
      b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    var app = $('#app');
    if (app) app.classList.toggle('has-tabbar', isTab);
  }
  function renderHome() {
    renderDbCount();
    renderHomeChip();
    renderHomeHero();
    renderHomeRail();
    renderHomeNewYear();
  }
  function renderHomeChip() {
    var el = $('#v3-me-chip-txt');
    if (!el) return;
    var ch = repChart();
    el.textContent = ch ? repName(ch) : '사주 입력';
    var chip = $('#v3-me-chip');
    if (chip) chip.setAttribute('aria-label', (ch ? repName(ch) + ' — ' : '') + '내 사주 보기·변경');
    /* v3.1.3: 홈 헤더 로그아웃 칩 — 카카오 로그인 회원(또는 환영 혜택 미리보기)일 때만 노출, 비회원은 hidden */
    var lo = $('#home-logout-btn');
    if (lo) {
      var st = kcStatus();
      var on = !!(st && st.member);
      lo.hidden = !on;
      lo.setAttribute('aria-hidden', on ? 'false' : 'true');
      lo.setAttribute('data-preview', st && st.preview ? '1' : '0');
    }
  }
  /* 오늘의 총운 점수 — dayFortuneFor 와 같은 오프라인 규칙(십신 묶음 + 용신·희신·기신)으로 0~100 점 환산 */
  function todayScoreFor(ch, y, m, d) {
    var g = G.dayLuck(y, m, d, ch.dayMaster);
    var sg = g.stemGod, bg = g.branchGod;
    var raw = (DAY_GROUP_SCORE[sg] || 0) + (DAY_GROUP_SCORE[bg] || 0) * 0.8;
    var ys = null;
    try { ys = G.buildYongshin(ch, ysYearOpts()); } catch (e) { ys = null; }
    if (ys) {
      var hitY = 0, hitG = 0, hitH = 0;
      [g.stemElem, g.branchElem].forEach(function (e) {
        if (e === ys.yong.elem) hitY++;
        if (e === ys.heesin.elem) hitH++;
        if (e === ys.gisin.elem) hitG++;
      });
      raw += hitY * 1.2 + hitH * 0.7 - hitG * 1.1;
    }
    var score = Math.max(30, Math.min(98, Math.round(62 + raw * 11)));
    var gradeKey = 'neutral', gradeLabel = '평';
    if (raw >= 1.5) { gradeKey = 'good'; gradeLabel = '길'; }
    else if (raw <= -0.8) { gradeKey = 'caution'; gradeLabel = '주의'; }
    var gS = DAY_GROUP[sg], gB = DAY_GROUP[bg];
    var mainGroup = gS === gB ? gS : (DAY_GROUP_SCORE[sg] >= DAY_GROUP_SCORE[bg] ? gS : gB);
    return { score: score, gradeKey: gradeKey, gradeLabel: gradeLabel, line: DAY_GROUP_TEXT[mainGroup].total };
  }
  function renderHomeHero() {
    var host = $('#v3-hero');
    if (!host) return;
    var ch = repChart();
    if (!ch) {
      host.innerHTML = '<div class="v3-hero-in">' +
        '<p class="v3-hero-kicker">사주담 · 오늘의 운세</p>' +
        '<p class="v3-hero-copy">여덟 글자에 담긴<br>나의 이야기</p>' +
        '<p class="v3-hero-sub">생년월일시만 넣으면 오늘의 운세와 새해 흐름을 바로 보여 드려요.</p>' +
        '<button type="button" class="v3-hero-cta" id="v3-hero-cta" data-go="reading">내 사주 보러 가기 →</button></div>';
      return;
    }
    var f = todayScoreFor(ch, NOW_YEAR, NOW_MONTH, NOW_DAY);
    var info = newYearInfo();
    var nm = (ch.input && ch.input.name) ? esc(ch.input.name) + ' 님 · ' : '';
    host.innerHTML = '<div class="v3-hero-in">' +
      '<p class="v3-hero-kicker">' + nm + '오늘 ' + NOW_MONTH + '월 ' + NOW_DAY + '일 · 오늘의 운세</p>' +
      '<p class="v3-hero-score"><span class="v3-score-num">' + f.score + '</span><span class="v3-score-unit">점</span>' +
        '<span class="v3-score-grade ' + f.gradeKey + '">총운 · ' + f.gradeLabel + '</span></p>' +
      '<p class="v3-hero-copy v3-hero-line">' + esc(f.line) + '</p>' +
      '<button type="button" class="v3-hero-cta" id="v3-hero-cta" data-go="newyear">' + info.year + ' ' + esc(info.pillar.nameKo) + '년 운세 보기 →</button></div>';
  }
  function renderHomeRail() {
    var host = $('#v3-rail');
    var AIx = window.GodamAI;
    if (!host || !AIx || !AIx.CHARACTERS) return;
    if (host.getAttribute('data-ready') === '1') return;
    host.innerHTML = AIx.CHARACTERS.map(function (c) {
      return '<button type="button" class="v3-ch" role="listitem" data-aichar="' + esc(c.id) + '" aria-label="' + esc(c.name) + ' — ' + esc(c.tagline) + ' · 첫 2회 무료">' +
        '<span class="v3-ch-art"><img src="./icons/characters/' + esc(c.id) + '.jpg" alt="' + esc(c.name) + ' 캐릭터" width="210" height="280" loading="lazy" decoding="async"></span>' +
        '<span class="v3-ch-info"><b class="v3-ch-name">' + esc(c.name) + '</b>' +
        '<small class="v3-ch-fields">' + esc((c.fields || []).join(' · ')) + '</small>' +
        '<span class="v3-ch-badge">첫 2회 무료</span></span></button>';
    }).join('');
    host.setAttribute('data-ready', '1');
  }
  /* v2.9.0 → v3.0: 홈 추천 피드 '{연도}년 {간지}년 신년운세' — 11월부터 다음 해로 자동 전환 */
  function renderHomeNewYear() {
    var info = newYearInfo();
    var t = $('#v3-feed-newyear-title'), ds = $('#v3-feed-newyear-desc');
    if (t) t.textContent = info.year + '년 ' + info.pillar.nameKo + '년 신년운세';
    if (ds) ds.textContent = '총운과 상·하반기 흐름';
  }
  function renderDbCount() {
    var n = loadPersons().length;
    var a = $('#home-db-count'); if (a) a.textContent = n + ' / ' + MAX_SAVED + '명';
    var b = $('#saved-count'); if (b) b.textContent = n + ' / ' + MAX_SAVED + '명';
    var c = $('#my-saved-count'); if (c) c.textContent = n + ' / ' + MAX_SAVED + '명';
  }

  /* ── 내 사주 탭 (#screen-my) ─────────────────────────────────────────── */
  function renderMyScreen() {
    renderMyMember();   /* v3.0.3: 카카오 1초 로그인 · 가입 기념 3,000 복채 회원 카드 */
    renderMySummary();
    renderMySaved();
    renderDbCount();
  }

  /* ── v3.0.3: 카카오 1초 로그인 + 가입 기념 3,000 복채 (7일 기한) ─────────────
     · 강제 로그인 벽 없음 — 비회원 즉시 체험, 로그인은 '3,000 복채' 혜택을 받는 선택.
     · 실제 카카오 OAuth·복채 발급은 js/kakao-auth.js 가 맡고(키 연결 전에는 미리보기 체험만),
       이 화면은 그 상태를 그린다. */
  var KAKAO = window.KakaoAuth;
  function kcStatus() {
    return (KAKAO && KAKAO.status) ? KAKAO.status()
      : { configured: false, member: null, credits: 0, expireLabel: '', preview: false };
  }
  function kcNum(n) {
    return String(n == null ? 0 : n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function kcIco() {
    /* 카카오 말풍선 아이콘 (단색 · currentColor) */
    return '<svg class="kc-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3.3c-5.1 0-9.2 3.2-9.2 7.1 0 2.5 1.6 4.7 4.1 6.1l-1 3.4c-.1.4.3.7.7.5l4-2.4c.5.1 1 .1 1.4.1 5.1 0 9.2-3.2 9.2-7.1S17.1 3.3 12 3.3z"/></svg>';
  }
  function renderMyMember() {
    var host = $('#my-member');
    if (!host) return;
    var st = kcStatus();
    var m = st.member;
    if (m) {
      var left = st.credits;
      var exp = st.expireLabel !== undefined ? st.expireLabel : (KAKAO ? KAKAO.expireLabel(m) : '');
      host.className = 'v3-member is-member' + (st.preview ? ' is-preview' : '');
      host.innerHTML =
        '<div class="km-top">' +
          '<span class="km-badge" aria-hidden="true"><img src="./icons/seal-mark.png" alt="" width="34" height="34"></span>' +
          '<span class="km-who"><small class="km-kicker">' + (st.preview ? '환영 혜택 미리보기' : '카카오 로그인 회원') + '</small>' +
          '<b class="km-name" id="km-nickname">' + esc(m.nickname) + '</b></span>' +
          '<button type="button" class="km-logout" data-kc="logout" id="kc-logout-btn">로그아웃</button>' +
        '</div>' +
        '<div class="km-offer">' +
          '<span class="km-credit"><span class="km-num" id="km-credits">' + kcNum(left) + '</span><span class="km-unit">복채</span></span>' +
          '<span class="km-tag">' + (left > 0 ? '보유 복채' : '기한 만료') + '</span>' +
        '</div>' +
        '<p class="km-desc" id="km-expire">' + (left > 0
          ? ('사용 기한: <b>' + esc(exp) + '</b> · 지나면 자동 소멸')
          : ('사용 기한이 지나 자동 소멸되었어요' + (exp ? ' (' + esc(exp.replace(/까지$/, '')) + ' 만료)' : ''))) + '</p>' +
        (st.preview ? '<p class="km-prev-note">미리보기 체험 중 — 실제 카카오 계정과 연결되지 않았어요.</p>' : '') +
        '<p class="km-guest-note">AI 상담 1회에 1,000 복채 · 첫인사와 한 줄 요약은 로그인 없이 무료</p>';
      return;
    }
    var cfg = !!st.configured;
    host.className = 'v3-member is-guest';
    host.innerHTML =
      '<div class="km-top">' +
        '<span class="km-badge" aria-hidden="true"><img src="./icons/seal-mark.png" alt="" width="34" height="34"></span>' +
        '<span class="km-who"><small class="km-kicker">사주담 회원 혜택</small>' +
        '<b class="km-title" id="km-greeting">처음 찾아와주신 인연에 감사해요</b></span>' +
      '</div>' +
      '<div class="km-offer">' +
        '<span class="km-credit"><span class="km-num">3,000</span><span class="km-unit">복채</span></span>' +
        '<span class="km-tag">가입 기념 · 7일 기한</span>' +
      '</div>' +
      '<p class="km-desc" id="km-offer-line">로그인하면 <b>3,000 복채</b> 지급 · 7일 기한 (AI 상담 3회)</p>' +
      '<button type="button" class="kc-btn" data-kc="login" id="kc-login-btn" aria-label="카카오로 1초 로그인">' + kcIco() + '<span>카카오로 1초 로그인</span></button>' +
      '<p class="km-keynote" id="kc-key-note">' + (cfg ? '카카오 계정으로 1초 만에 시작 · 닉네임만 받아요' : '카카오 앱 키 연결 준비 중 · 미리보기로 체험 가능') + '</p>' +
      '<div class="km-setup" id="kc-setup-note" role="note" hidden>' +
        '<p><b>카카오 로그인 준비 중이에요.</b> 카카오 개발자 앱 키가 아직 연결되지 않아 실제 카카오 계정 로그인은 열리지 않습니다. 키를 연결하면 이 버튼으로 <b>카카오 1초 로그인</b>이 바로 열려요.</p>' +
        '<p class="km-setup-sub">지금은 아래 <b>환영 혜택 화면 미리보기</b>로 가입 축하 팝업과 3,000 복채 혜택을 먼저 확인해 보세요.</p>' +
      '</div>' +
      (cfg ? '' : '<button type="button" class="km-preview-toggle" data-kc="preview" id="kc-preview-btn" aria-pressed="false">환영 혜택 화면 미리보기</button>') +
      '<p class="km-guest-note">비회원으로도 모든 기본 기능을 바로 이용하실 수 있어요</p>';
  }
  function openWelcomeModal(member) {
    var modal = $('#kakao-welcome-modal');
    if (!modal) return;
    var m = member || kcStatus().member;
    var el = $('#kwm-expire');
    if (el && m && KAKAO && KAKAO.expireLabel) {
      var lbl = KAKAO.expireLabel(m);
      if (lbl) el.textContent = lbl;
    }
    modal.hidden = false;
    var btn = $('#kwm-go-ai');
    if (btn) { try { btn.focus(); } catch (e) { /* ignore */ } }
  }
  function closeWelcomeModal() {
    var modal = $('#kakao-welcome-modal');
    if (modal) modal.hidden = true;
  }
  function kcAction(act) {
    var st = kcStatus();
    if (act === 'login') {
      if (st.configured && KAKAO) {
        var r = KAKAO.startLogin();
        if (r && r.ok) return;
      }
      var note = $('#kc-setup-note');
      if (note) note.hidden = false;
      toast('카카오 로그인 준비 중 — 미리보기로 환영 혜택 화면을 먼저 확인해 보세요');
      return;
    }
    if (act === 'preview') {
      if (!KAKAO || !KAKAO.grantPreviewMember) return;
      var mem = KAKAO.grantPreviewMember();
      openWelcomeModal(mem);
      return;
    }
    if (act === 'logout') {
      if (KAKAO) KAKAO.logout();
      resetActiveDisplayForLogout();   /* v3.1.4: 이름·대표 사주 표시 해제 — 저장 사주 목록은 그대로 보존 */
      go('home');                      /* 로그아웃 → 홈 초기 화면으로 깔끔하게 이동 */
      toast('로그아웃했어요 — 화면을 초기화했어요. 로그인 없이도 기본 기능은 둘러볼 수 있어요');
      return;
    }
    if (act === 'close') { closeWelcomeModal(); return; }
    if (act === 'go-ai') {
      closeWelcomeModal();
      go('ai');
      return;
    }
  }
  /* v3.1.4: 로그아웃 → 화면에 남은 대표 사주 표시를 모두 내린다 (저장 사주 목록 데이터는 건드리지 않는다) */
  function resetActiveDisplayForLogout() {
    state.chart = null; state.recordId = null; state.memo = '';
    state.rdChart = null; state.rdRecordId = null; state.rdMemo = ''; state.rdSavedName = ''; state.rdForceInput = false;
    state.careerChart = null; state.careerResult = null; state.careerLoveChart = null; state.careerLoveResult = null;
    state.ai.view = 'gallery'; state.ai.charId = null; state.ai.ui = {}; state.ai.animate = false;
    state.aiIntent = false; state.aiPendingChar = null;
    state.zodiacPick = null;
    setLogoutCleared(true);   /* 새로고침 후에도 자동 대표(저장 목록 첫 사주)를 다시 불러오지 않는다 */
    /* 입력 폼에 남아 있던 이름도 비운다 — 만세력·사주풀이 입력 화면을 다시 열어도 이름이 보이지 않게 */
    if (elName) elName.value = '';
    if (rdName) rdName.value = '';
    if (rdSaved) rdSaved.value = '';
    setReadingNote('');
    showReadingError('');
    showFormError('');
    kcsMarkDismissed();   /* 방금 로그아웃한 사람에게 이 세션에서 다시 로그인 시트를 띄우지 않는다 */
  }
  function onMemberChange() {
    var st = kcStatus();
    if (st && st.member) setLogoutCleared(false);   /* v3.1.4: 다시 로그인(미리보기 포함)하면 자동 대표 사주 표시 복귀 */
    renderMyMember();
    renderHomeChip();   /* v3.1.3: 홈 헤더 로그아웃 칩도 로그인·미리보기·로그아웃 즉시 반영 */
    renderHomeHero();   /* v3.1.4: 로그인·로그아웃에 따라 홈 히어로(개인 맞춤 ↔ 초기 카드)도 즉시 반영 */
    if (state.screen === 'my') renderMySummary();
    if (state.screen === 'ai') repaintAi();
  }

  /* ── v3.0.5: 첫 방문 선택형 카카오 로그인 바텀시트 (#kakao-choice-sheet) ────────
     · 홈 히어로 '내 사주 보러 가기 →' 클릭 시 — 대표 사주 없음 · 비회원(미리보기 회원 포함 아님) ·
       이번 세션에 아직 '로그인 없이 바로 보기'로 닫지 않았을 때만 조용히 한 번 제안한다.
     · 그 밖에는 시트 없이 곧장 #screen-reading 으로 이동한다.
     · 카카오 앱 키 미연결 상태에서는 가짜 로그인을 만들지 않고 시트 안에 준비 중 안내만 펼친다.
       (CONFIG.KAKAO_CLIENT_ID 연결 시 같은 버튼이 KAKAO.startLogin() 을 바로 실행) */
  var kcsCloseTimer = null;
  var kcsReturnFocus = null;
  function kcsDismissed() {
    return !!(KAKAO && KAKAO.isChoiceDismissed && KAKAO.isChoiceDismissed());
  }
  function kcsMarkDismissed() {
    if (KAKAO && KAKAO.dismissChoice) KAKAO.dismissChoice();
  }
  function kcsShouldOffer() {
    if (repChart()) return false;          /* 대표 사주가 이미 있음 */
    if (kcStatus().member) return false;   /* 로그인 회원 또는 미리보기 회원 */
    if (kcsDismissed()) return false;      /* 이 세션에서 '로그인 없이 바로 보기'를 이미 고름 */
    return true;
  }
  function kcsResetNote() {
    var note = $('#kcs-setup-note');
    if (note) note.hidden = true;
    var kb = $('#kcs-kakao-btn');
    if (kb) kb.setAttribute('aria-expanded', 'false');
  }
  function openKakaoChoice() {
    var mask = $('#kakao-choice-sheet');
    if (!mask || !mask.hidden) return;
    kcsResetNote();
    kcsReturnFocus = document.activeElement;
    clearTimeout(kcsCloseTimer);
    mask.hidden = false;
    mask.classList.remove('is-open');
    var raise = function () { if (!mask.hidden) mask.classList.add('is-open'); };   /* 아래에서 부드럽게 올라오는 전환 */
    if (window.requestAnimationFrame) requestAnimationFrame(function () { requestAnimationFrame(raise); });
    else setTimeout(raise, 20);
    var kb = $('#kcs-kakao-btn');
    if (kb && kb.focus) { try { kb.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  function closeKakaoChoice(refocus) {
    var mask = $('#kakao-choice-sheet');
    if (!mask || mask.hidden) return;
    mask.classList.remove('is-open');
    clearTimeout(kcsCloseTimer);
    kcsCloseTimer = setTimeout(function () { if (mask && !mask.classList.contains('is-open')) mask.hidden = true; }, 290);
    if (refocus && kcsReturnFocus && kcsReturnFocus.focus) { try { kcsReturnFocus.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    kcsReturnFocus = null;
  }
  function kcsAction(act) {
    if (act === 'kakao') {
      /* 키가 연결되면 실제 카카오 OAuth 로그인 시작 — 지금은 키가 비어 있어 실행되지 않는다 */
      if (KAKAO && KAKAO.isConfigured && KAKAO.isConfigured()) {
        var r = KAKAO.startLogin();
        if (r && r.ok) return;
      }
      var note = $('#kcs-setup-note');
      if (note) note.hidden = false;
      var kb = $('#kcs-kakao-btn');
      if (kb) kb.setAttribute('aria-expanded', 'true');
      return;
    }
    if (act === 'preview') {
      /* 내 사주 탭으로 이동해 '환영 혜택 화면 미리보기'를 바로 누를 수 있게 안내 */
      closeKakaoChoice(false);
      go('my');
      setTimeout(function () {
        var pb = $('#kc-preview-btn');
        if (pb && pb.focus) { try { pb.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
      }, 80);
      return;
    }
    if (act === 'skip') {
      kcsMarkDismissed();
      closeKakaoChoice(false);
      go('reading');
      return;
    }
    if (act === 'close') { closeKakaoChoice(true); return; }
  }
  /* AI 상담 화면 복채 배지 — 비회원: '카카오 로그인 시 3,000 복채' · 회원: '보유 3,000 복채' */
  function aiCreditChipHtml() {
    var st = kcStatus();
    var txt = st.member ? ('보유 ' + kcNum(st.credits) + ' 복채') : '카카오 로그인 시 3,000 복채';
    return '<span class="ai-hchip credit" id="ai-credit-chip"><span aria-hidden="true">🌙</span> ' + esc(txt) + '</span>';
  }
  function renderMySummary() {
    var host = $('#my-summary');
    if (!host) return;
    var ch = repChart();
    if (!ch) {
      if (loadPersons().length && isLogoutCleared()) {
        /* v3.1.4: 로그아웃으로 대표 사주 표시를 내린 상태 — 저장한 사주는 아래 목록에 그대로 보존 */
        host.innerHTML = '<p class="v3-my-kicker">대표 사주</p>' +
          '<p class="v3-my-empty-t">대표 사주가 선택되어 있지 않아요</p>' +
          '<p class="v3-my-empty-d">로그아웃해 화면을 초기화했어요. 아래 <b>저장한 사주</b>에서 직접 고르거나 새 사주를 넣어 보세요.</p>' +
          '<button type="button" class="primary v3-my-cta" data-go="reading">사주 입력하러 가기 →</button>';
        return;
      }
      host.innerHTML = '<p class="v3-my-kicker">대표 사주</p>' +
        '<p class="v3-my-empty-t">아직 저장된 사주가 없어요</p>' +
        '<p class="v3-my-empty-d">생년월일시를 넣으면 오늘의 운세와 새해 운세를 바로 보여 드려요.</p>' +
        '<button type="button" class="primary v3-my-cta" data-go="reading">사주 입력하러 가기 →</button>';
      return;
    }
    var inp = ch.input || {};
    var hopt = G.hourOptionOf ? G.hourOptionOf(inp.hourKey || 'none') : { short: '' };
    var dm = ch.pillars.day;
    var ys = null;
    try { ys = G.buildYongshin(ch, ysYearOpts()); } catch (e) { ys = null; }
    host.innerHTML = '<p class="v3-my-kicker">대표 사주</p>' +
      '<b class="v3-my-name">' + esc(repName(ch)) + '</b>' +
      '<span class="v3-my-sub">' + (ch.gender === 'F' ? '여' : '남') + ' · ' + calLabel(inp.cal || 'solar') + ' ' + inp.y + '-' + pad2(inp.m) + '-' + pad2(inp.d) + ' · ' + esc(hopt.short || '') + '</span>' +
      '<p class="v3-my-line">일간 <b>' + G.STEMS[ch.dayMaster] + '</b>(' + esc(G.ELEM_KO[dm.stemElem]) + ')' +
        (ys ? ' · 용신 <b>' + esc(ys.yong.hanja) + '(' + esc(ys.yong.ko) + ')</b>' : '') +
        (ys ? ' · ' + esc(ys.mode.label) + ' · 한난조습 ' + esc(ys.climate.gradeLabel) : '') + '</p>' +
      '<button type="button" class="primary v3-my-cta" data-my="manse">만세력 원국표 보기 →</button>';
  }
  function renderMySaved() {
    var host = $('#my-saved-list');
    var cnt = $('#my-saved-count');
    var list = loadPersons();
    if (cnt) cnt.textContent = list.length + ' / ' + MAX_SAVED + '명';
    if (!host) return;
    if (!list.length) {
      host.innerHTML = '<p class="v3-mysaved-empty">저장한 사주가 없습니다. 만세력에서 사주를 본 뒤 <b>저장</b>을 누르면 여기에 쌓여요.</p>';
      return;
    }
    host.innerHTML = list.map(function (r) {
      return '<div class="v3-srow" data-id="' + esc(r.id) + '">' +
        '<div class="v3-srow-info"><b>' + esc(r.name || '이름 없음') + '</b><small>' + esc(recSummary(r)) + '</small></div>' +
        '<div class="v3-srow-acts"><button type="button" class="v3-sbtn" data-my="open" data-id="' + esc(r.id) + '">보기</button>' +
        '<button type="button" class="v3-sbtn del" data-my="del" data-id="' + esc(r.id) + '">삭제</button></div></div>';
    }).join('');
  }
  function openMyManse() {
    var list = loadPersons();
    var wantId = state.rdRecordId || null;
    var rec = null;
    list.forEach(function (x) { if (x.id === wantId) rec = x; });
    if (!rec && list.length) rec = list[0];
    if (rec) { openRecord(rec.id); return; }
    var ch = repChart();
    if (!ch) { go('manse'); return; }
    var inp = ch.input || {};
    writeForm({ name: inp.name || '', gender: ch.gender, cal: ch.cal, y: inp.y, m: inp.m, d: inp.d,
      hourKey: inp.hourKey || 'none', trueSolar: !!inp.trueSolar, jaSi: inp.jaSi === 'jo' ? 'jo' : 'ya' });
    state.memo = state.rdMemo || '';
    if (viewCurrent(state.rdRecordId || null)) go('manse');
  }
  function myAction(act, id) {
    if (act === 'manse') { openMyManse(); return; }
    if (act === 'open' && id) { openRecord(id); return; }
    if (act === 'del' && id) { deleteRecord(id); return; }
  }

  /* ── 하단 슬라이드 배너 ────────────────────────────────────────────── */
  function renderBanner() {
    var track = $('#banner-track'), dots = $('#banner-dots');
    if (!track || !dots) return;   /* v3.0: 홈의 하단 슬라이드 배너 제거 — 배너 자리가 없으면 조용히 넘어간다 */
    track.innerHTML = BANNER_SLIDES.map(function (s, i) {
      var cta = '';
      if (s.cta && s.cta.ext) cta = '<button type="button" class="bs-btn" data-ext="' + esc(s.cta.ext) + '">' + esc(s.cta.label) + '</button>';
      else if (s.cta && s.cta.go) cta = '<button type="button" class="bs-btn" data-go="' + esc(s.cta.go) + '">' + esc(s.cta.label) + '</button>';
      else cta = '<span></span>';
      return '<article class="banner-slide ' + s.cls + '" data-slide="' + i + '" aria-label="배너 ' + (i + 1) + ' / ' + BANNER_SLIDES.length + '">' +
        '<div><p class="bs-kicker">' + esc(s.kicker) + '</p>' +
        '<p class="bs-title">' + esc(s.title) + '</p>' +
        '<p class="bs-desc">' + esc(s.desc) + '</p></div>' + cta + '</article>';
    }).join('');
    dots.innerHTML = BANNER_SLIDES.map(function (s, i) {
      return '<button type="button" class="banner-dot' + (i === 0 ? ' active' : '') + '" role="tab" data-dot="' + i +
        '" aria-label="배너 ' + (i + 1) + ' 보기" aria-selected="' + (i === 0 ? 'true' : 'false') + '"></button>';
    }).join('');
    bannerGo(0);
  }
  function bannerGo(i) {
    var n = BANNER_SLIDES.length;
    banner.idx = ((i % n) + n) % n;
    var track = $('#banner-track');
    if (!track) return;
    track.style.transform = 'translateX(' + (-banner.idx * 100) + '%)';
    $$('#banner-dots .banner-dot').forEach(function (d, k) {
      d.classList.toggle('active', k === banner.idx);
      d.setAttribute('aria-selected', k === banner.idx ? 'true' : 'false');
    });
  }
  function updateBannerTimer() {
    if (banner.timer) { clearInterval(banner.timer); banner.timer = null; }
    if (banner.paused || state.screen !== 'home' || !$('#banner-track')) return;
    banner.timer = setInterval(function () {
      if (document.visibilityState === 'hidden') return;
      bannerGo(banner.idx + 1);
    }, 4500);
  }
  function toggleBanner() {
    banner.paused = !banner.paused;
    var btn = $('#banner-toggle');
    if (!btn) return;
    btn.setAttribute('aria-pressed', banner.paused ? 'true' : 'false');
    btn.setAttribute('aria-label', banner.paused ? '배너 자동 넘김 다시 시작' : '배너 자동 넘김 멈춤');
    btn.querySelector('span').textContent = banner.paused ? '정지' : '자동';
    updateBannerTimer();
  }

  /* ══════════════════════════════ 사주 입력 폼 ══════════════════════════════ */
  var elName = $('#f-name');
  var elYear = $('#f-year'), elMonth = $('#f-month'), elDay = $('#f-day');
  var elHour = $('#f-hour'), elTrue = $('#f-truesolar');
  var form = $('#input-card'), formErr = $('#form-err');

  function fillSelect(sel, arr, val) {
    sel.innerHTML = '';
    arr.forEach(function (o) {
      var op = document.createElement('option');
      op.value = String(o.v); op.textContent = o.t;
      if (String(o.v) === String(val)) op.selected = true;
      sel.appendChild(op);
    });
  }
  function initSelects() {
    var years = [];
    for (var y = 1900; y <= 2050; y++) years.push({ v: y, t: y + '년' });
    fillSelect(elYear, years, 1990);
    var months = [];
    for (var m = 1; m <= 12; m++) months.push({ v: m, t: m + '월' });
    fillSelect(elMonth, months, 1);
    var hours = G.HOUR_OPTIONS.map(function (o) { return { v: o.key, t: o.label }; });
    fillSelect(elHour, hours, 'o');
    refreshDays();
  }
  function calLabel(cal) { return cal === 'solar' ? '양력' : (cal === 'lunarLeap' ? '음력 윤달' : '음력'); }
  function refreshDays() {
    var y = +elYear.value, m = +elMonth.value;
    var max;
    if (state.cal === 'solar') max = new Date(y, m, 0).getDate();
    else {
      var leap = state.cal === 'lunarLeap';
      max = 30;
      try {
        if (!leap || G.lunarLeapMonth(y) === m) max = G.lunarMonthDays(y, m, leap);
      } catch (e) { max = 30; }
    }
    var cur = +elDay.value || 1;
    if (cur > max) cur = max;
    var arr = [];
    for (var d = 1; d <= max; d++) arr.push({ v: d, t: d + '일' });
    fillSelect(elDay, arr, cur);
  }
  function readForm() {
    return {
      name: elName.value.trim(), gender: state.gender, cal: state.cal,
      y: +elYear.value, m: +elMonth.value, d: +elDay.value,
      hourKey: elHour.value, trueSolar: elTrue.checked, jaSi: state.jaSi
    };
  }
  function writeForm(inp) {
    elName.value = inp.name || '';
    state.gender = inp.gender === 'F' ? 'F' : 'M';
    $$('.seg-btn[data-gender]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-gender') === state.gender); });
    state.cal = (inp.cal === 'lunar' || inp.cal === 'lunarLeap') ? inp.cal : 'solar';
    $$('.seg-btn[data-cal]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-cal') === state.cal); });
    state.jaSi = inp.jaSi === 'jo' ? 'jo' : 'ya';
    $$('.seg-btn[data-jasi]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-jasi') === state.jaSi); });
    $('#lb-birth-kind').textContent = calLabel(state.cal);
    elYear.value = String(inp.y); elMonth.value = String(inp.m);
    refreshDays();
    elDay.value = String(inp.d);
    elHour.value = inp.hourKey || 'o';
    elTrue.checked = !!inp.trueSolar;
    $('#ja-choice').hidden = elHour.value !== 'ja1';
  }
  function showFormError(msg) {
    if (!msg) { formErr.hidden = true; formErr.textContent = ''; return; }
    formErr.textContent = msg;
    formErr.hidden = false;
  }
  function showInput() {
    $('#manse-input').hidden = false;
    $('#manse-view').hidden = true;
    window.scrollTo(0, 0);
  }
  function showView() {
    $('#manse-input').hidden = true;
    $('#manse-view').hidden = false;
    renderAllInOne();
    window.scrollTo(0, 0);
  }
  function renderManseScreen() {
    if (state.chart) showView(); else showInput();
  }

  /* ── 사주 보기 ─────────────────────────────────────────────────────── */
  function currentDwIndex(ch) {
    var age = G.koreanAge(ch.solar.y, NOW_YEAR);
    var idx = -1;
    ch.daewoon.list.forEach(function (d, i) { if (age >= d.startAge && age <= d.endAge) idx = i; });
    if (idx < 0) idx = 0;
    return idx;
  }
  function viewCurrent(recordId) {
    var inp = readForm();
    var ch;
    try { ch = G.computeChart(inp); }
    catch (err) { showFormError(err && err.message ? err.message : '입력을 확인해 주세요.'); return false; }
    showFormError('');
    state.chart = ch;
    setLogoutCleared(false);   /* v3.1.4: 사용자가 직접 사주를 입력·선택 → 로그아웃 초기화 해제(평소 자동 대표 복귀) */
    state.selectedDw = currentDwIndex(ch);
    state.dwTouched = false;
    if (recordId !== undefined) {
      state.recordId = recordId;
    } else {
      state.recordId = null;
      var k = identityKey(recordFromChart(ch));
      loadPersons().forEach(function (x) { if (identityKey(x) === k) { state.recordId = x.id; state.memo = x.memo || ''; } });
    }
    if (recordId === null) state.memo = '';
    showView();
    return true;
  }
  function reinput() {
    if (state.chart) writeForm(state.chart.input);
    showInput();
  }

  /* ══════════════════════════════ 한 화면 만세력 ══════════════════════════════ */
  function renderAllInOne() {
    var c = state.chart;
    if (!c) return;
    renderInfoBar(c);
    renderWonguk(c);
    renderDaewoon(c);
    renderSeyoon(c);
    renderLuck(c);
    renderMemo();
    renderSinsalDetail(c);
    renderYongshinCard(c);
    renderAnalysis(c);
  }

  function renderInfoBar(c) {
    var man = G.manAge(c.solar.y, c.solar.m, c.solar.d, NOW);
    var age = G.koreanAge(c.solar.y, NOW_YEAR);
    var h = c.hourOpt;
    var term = c.terms.current;
    var html = '<div class="ib-row1">' +
      '<b class="ib-name">' + esc(c.input.name || '이름 없음') + '</b>' +
      '<span class="ib-badge">' + (c.gender === 'M' ? '남' : '여') + '</span>' +
      '<span class="ib-age">만 ' + (man == null ? '—' : man) + '세<small>세는 ' + age + '세</small></span>' +
      '<span class="ib-zodiac">' + esc(c.zodiac) + '</span></div>';
    html += '<div class="ib-row2">' +
      '<span><em>양</em>' + G.fmtDate(c.solar) + ' <i>(' + G.WEEK_KO[G.weekday(c.solarJDN)] + ')</i></span>' +
      '<span><em>음</em>' + (c.lunar.leap ? '윤' : '') + c.lunar.m + '월 ' + c.lunar.d + '일</span>' +
      (c.hourUnknown
        ? '<span><em>시</em>시각 모름</span>'
        : '<span><em>시</em>' + esc(h.short) + ' <i>' + c.clock + (c.input.trueSolar ? ' → ' + c.clockUsed : '') + '</i> · ' + (c.input.trueSolar ? '진태양시 −30분' : '진태양시 미적용') + '</span>') +
      '<span><em>절입</em>' + esc(term.name) + ' ' + term.text.slice(5) + '</span>' +
      (c.jasiMode ? '<span class="jasi">◆ ' + esc(c.jasiText) + '</span>' : '') +
      '</div>';
    $('#info-bar').innerHTML = html;
  }

  function renderWonguk(c) {
    var p = c.pillars;
    var order = ['hour', 'day', 'month', 'year'];
    var titles = { hour: '시주', day: '일주', month: '월주', year: '년주' };
    var html = '<div class="wg-box"><table class="wg"><colgroup><col class="wg-lab"><col><col><col><col></colgroup><thead><tr><th></th>' +
      order.map(function (k) { return '<th>' + titles[k] + '<small>' + p[k].hanja + '</small></th>'; }).join('') +
      '</tr></thead><tbody>';

    html += '<tr><td class="wg-lab">천간<br>십신</td>' + order.map(function (k) {
      var q = p[k];
      if (q.stem < 0) return '<td><span class="gdb blank">—</span></td>';
      return '<td>' + (k === 'day' ? '<span class="gdb dm">일간<em>我</em></span>' : '<span class="gdb">' + q.stemGod + '</span>') + '</td>';
    }).join('') + '</tr>';

    html += '<tr><td class="wg-lab">천간</td>' + order.map(function (k) {
      var q = p[k];
      if (q.stem < 0) return '<td><span class="ch2 blank">—</span></td>';
      return '<td><span class="ch2 ' + G.ELEM_CLASS[q.stemElem] + (k === 'day' ? ' day' : '') + '">' + G.STEMS[q.stem] + '</span></td>';
    }).join('') + '</tr>';

    html += '<tr><td class="wg-lab">지지</td>' + order.map(function (k) {
      var q = p[k];
      if (q.branch < 0) return '<td><span class="ch2 blank">—</span></td>';
      return '<td><span class="ch2 ' + G.ELEM_CLASS[q.branchElem] + '">' + G.BRANCHES[q.branch] + '</span></td>';
    }).join('') + '</tr>';

    html += '<tr><td class="wg-lab">지지<br>십신</td>' + order.map(function (k) {
      var q = p[k];
      if (q.branch < 0) return '<td><span class="gdb blank">—</span></td>';
      return '<td><span class="gdb">' + q.branchGod + '</span></td>';
    }).join('') + '</tr>';

    html += '<tr class="wg-jg"><td class="wg-lab">지장간</td>' + order.map(function (k) {
      var q = p[k];
      if (q.branch < 0) return '<td><span class="jg0">—</span></td>';
      var jg = G.janganInfo(q.branch, c.dayMaster);
      var tip = jg.map(function (x) { return x.role + ' ' + x.char + '(' + x.god + ')'; }).join(' · ');
      return '<td><span title="' + esc(tip) + '">' + jg.map(function (x) { return x.char; }).join('') + '</span></td>';
    }).join('') + '</tr>';

    /* v2.2: 12운성 슬림 행 (일간 기준) */
    html += '<tr class="wg-stage"><td class="wg-lab">12운성</td>' + order.map(function (k) {
      var q = p[k];
      if (q.branch < 0) return '<td><span class="jg0">—</span></td>';
      var st = G.twelveStageOf(c.dayMaster, q.branch);
      return '<td><span class="stg" title="' + esc(st.hanja + ' · ' + st.desc) + '">' + st.ko + '</span></td>';
    }).join('') + '</tr></tbody></table><span class="wg-day-hl" aria-hidden="true"></span></div>';

    /* v3.1.1: 정통 용신 — 원국 강약 배지도 새 엔진(지장간 가중·12운성 반영) 기준으로 통일 */
    var ysm = null;
    try { ysm = G.buildYongshin(c, ysYearOpts()); } catch (e) { ysm = null; }
    html += '<div class="el-chips">' + G.ELEM.map(function (e, i) {
      return '<span class="elchip ' + G.ELEM_CLASS[i] + '"><b>' + e + '</b>(' + G.ELEM_KO[i] + ')<i>' + c.elemCount[i] + '</i></span>';
    }).join('') +
      '<span class="elchip"><b>일간</b><i>' + G.STEMS[c.dayMaster] + '</i></span>' +
      '<span class="elchip strong"' + (ysm ? ' title="' + esc('생조 ' + ysm.strength.score + '점 (' + ysm.strength.got + '/' + ysm.strength.total + ' · 지장간 가중·12운성 반영)') + '"' : '') + '><b>강약</b><i>' +
        esc(ysm ? ysm.strength.level : c.balance.replace(/\(.*\)/, '')) + '</i></span>' +
      '</div>';

    /* v3.1.1: 정통 용신 한 줄 — 용신 기준 모드 · 한난조습 · 용신 실체(겉글자/지장간 암장) */
    if (ysm) {
      html += '<div class="ys-mini">' + ysModeChip(ysm) + ysClimateChip(ysm) +
        '<span class="ys-mini-t">용신 <b>' + ysm.yong.hanja + '(' + ysm.yong.ko + '·' + esc(ysm.yong.rel) + ')</b> ' + ysPresenceTag(ysm.yong) + '</span></div>';
    }

    /* v2.2: 신살·귀인 한 줄 배지 */
    var ss = G.sinsalForChart(c);
    html += '<div class="ss-line" aria-label="신살과 귀인">' +
      (ss.items.length
        ? '<span class="ss-line-lab">신살·귀인</span>' + ss.items.map(function (it) {
            return '<span class="ss-chip kind-' + it.kind + '" title="' + esc(it.whereText + ' · ' + it.meaning) + '">' + it.name + '</span>';
          }).join('')
        : '<span class="ss-line-lab">신살·귀인</span><span class="ss-none">표시 없음</span>') +
      '</div>';

    $('#ai-wonguk').innerHTML = html;
  }

  function renderSinsalDetail(c) {
    var host = $('#card-sinsal');
    if (!host) return;
    var ss = G.sinsalForChart(c);
    var order = ['year', 'month', 'day', 'hour'];
    var titles = { year: '년주', month: '월주', day: '일주', hour: '시주' };
    var html = '<div class="card-head"><h2>12운성 · 신살·귀인 풀이</h2><span class="head-note">일간 ' + G.STEMS[c.dayMaster] + ' 기준</span></div>';
    html += '<div class="ss-sub">12운성 — 일간이 각 지지에서 갖는 기운의 단계</div><div class="ss-stage-grid">';
    order.forEach(function (k) {
      var p = c.pillars[k];
      var st = ss.twelve[k];
      html += '<div class="ss-stage' + (k === 'day' ? ' dm' : '') + '"><span class="pil">' + titles[k] + '</span>' +
        '<span class="gz">' + (p.branch < 0 ? '—' : G.STEMS[p.stem] + G.BRANCHES[p.branch]) + '</span>' +
        (st ? '<span class="st">' + st.ko + ' <small>(' + st.hanja + ')</small></span><span class="sd">' + esc(st.desc) + '</span>'
            : '<span class="st">—</span><span class="sd">시각 모름</span>') +
        '</div>';
    });
    html += '</div>';
    html += '<div class="ss-sub">신살·귀인 — 기준(일간·일주·월지·년지·일지)을 함께 표시</div>';
    if (!ss.items.length) {
      html += '<p class="ss-none">주요 신살·귀인 표시가 없는 명식입니다.</p>';
    } else {
      ss.items.forEach(function (it) {
        html += '<div class="ss-item" data-sinsal="' + it.id + '"><div class="ss-itop"><b>' + it.name + '</b>' +
          '<span class="hanja">' + it.hanja + '</span><span class="where">' + esc(it.whereText) + '</span></div>' +
          '<p>' + esc(it.meaning) + '</p></div>';
      });
    }
    html += '<p class="card-foot">신살은 유파마다 기준이 조금씩 다릅니다 — 이 앱은 위에 표시한 기준을 그대로 따릅니다. 참고 해설이며 단정적 판단이 아닙니다.</p>';
    host.innerHTML = html;
  }

  function renderDaewoon(c) {
    var curIdx = currentDwIndex(c);
    var dw = c.daewoon;
    var html = '<div class="strip-head"><h3>대운 <em>大運</em></h3>' +
      '<span class="strip-meta"><b>' + (dw.forward ? '순행' : '역행') + '</b> · 대운수 <b>' + dw.num + '세</b> · ' + esc(dw.refTerm.name) + ' 기준</span></div>';
    html += '<div class="strip" id="dw-strip">';
    dw.list.forEach(function (d, i) {
      var cls = ['sc'];
      if (i === state.selectedDw) cls.push('sel');
      if (i === curIdx) cls.push('now');
      var gs = G.tenGod(c.dayMaster, d.stem), gb = G.tenGodBranch(c.dayMaster, d.branch);
      html += '<button type="button" class="' + cls.join(' ') + '" data-dw="' + i + '" aria-label="' + d.startAge + '세부터 ' + d.endAge + '세 대운 ' + d.name + (i === curIdx ? ' (현재 대운)' : '') + '">' +
        '<span class="age">' + d.startAge + '–' + d.endAge + '</span>' +
        '<span class="gz"><span class="el ' + G.ELEM_CLASS[d.stemElem] + '">' + G.STEMS[d.stem] + '</span>' +
        '<span class="el ' + G.ELEM_CLASS[d.branchElem] + '">' + G.BRANCHES[d.branch] + '</span></span>' +
        '<span class="god' + (gs === gb ? ' one' : '') + '"><i>' + gs + '</i>' + (gs === gb ? '' : '<i>' + gb + '</i>') + '</span></button>';
    });
    html += '</div>';
    $('#ai-daewoon').innerHTML = html;

    $$('#ai-daewoon .sc').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedDw = Number(btn.getAttribute('data-dw'));
        state.dwTouched = true;
        renderDaewoon(c);
        renderSeyoon(c);
      });
    });
  }

  function seyoonRange(c) {
    var curIdx = currentDwIndex(c);
    var d = c.daewoon.list[state.selectedDw] || c.daewoon.list[0];
    var centered = !state.dwTouched || state.selectedDw === curIdx;
    var startYear = centered ? NOW_YEAR - 3 : d.startYear;
    return { d: d, centered: centered, startYear: startYear, endYear: startYear + 9 };
  }
  function renderSeyoon(c) {
    var r = seyoonRange(c);
    var html = '<div class="strip-head"><h3>세운 <em>歲運</em></h3><span class="strip-meta" id="se-meta">' +
      (r.centered
        ? r.startYear + '–' + r.endYear + ' · <b>올해 ' + NOW_YEAR + '</b>'
        : '<b>' + r.d.name + '</b> 대운 ' + r.d.startAge + '~' + r.d.endAge + '세 · ' + r.startYear + '–' + r.endYear) +
      '</span></div>';
    html += '<div class="strip" id="se-strip">';
    for (var y = r.startYear; y <= r.endYear; y++) {
      var s = G.seyoonForYear(y, c.dayMaster);
      var isNow = (y === NOW_YEAR);
      var age = G.koreanAge(c.solar.y, y);
      html += '<div class="sc' + (isNow ? ' now' : '') + '">' +
        '<span class="yr">' + y + '</span>' +
        '<span class="age">' + age + '세</span>' +
        '<span class="gz"><span class="el ' + G.ELEM_CLASS[s.stemElem] + '">' + G.STEMS[s.stem] + '</span>' +
        '<span class="el ' + G.ELEM_CLASS[s.branchElem] + '">' + G.BRANCHES[s.branch] + '</span></span>' +
        '<span class="god' + (s.stemGod === s.branchGod ? ' one' : '') + '"><i>' + s.stemGod + '</i>' + (s.stemGod === s.branchGod ? '' : '<i>' + s.branchGod + '</i>') + '</span></div>';
    }
    html += '</div>';
    $('#ai-seyoon').innerHTML = html;
  }

  function renderLuck(c) {
    /* v2.1: 만세력 화면에는 월운만 — 날짜별 일운(일진)은 일진/달력에서 본다. */
    var dm = c.dayMaster;
    var mlNow = G.monthLuckForDate(NOW_YEAR, NOW_MONTH, NOW_DAY, NOW.getHours(), NOW.getMinutes());
    var yp = mlNow.yearPillar;
    var kNow = (mlNow.monthPillar.branch - 2 + 12) % 12;
    var list = G.monthLuckList(yp.year, dm);
    var html = '<div class="strip-head"><h3>월운 <em>月運</em></h3>' +
      '<span class="strip-meta" id="luck-meta">' + yp.year + '년 <b>(' + yp.name + ')</b> · 이번 달 <b>' + list[kNow].monthNum + '월 ' + list[kNow].name + '</b></span></div>';
    html += '<div class="strip months" id="luck-strip" data-mode="month">';
    list.forEach(function (it, i) {
      var isNow = (i === kNow);
      var same = (it.stemGod === it.branchGod);
      html += '<div class="sc' + (isNow ? ' now' : '') + '" data-month="' + it.monthNum + '" aria-label="' + it.monthNum + '월 ' + it.name + (isNow ? ' (이번 달)' : '') + '">' +
        '<span class="mon">' + it.monthNum + '월</span>' +
        '<span class="gz"><span class="el ' + G.ELEM_CLASS[it.stemElem] + '">' + G.STEMS[it.stem] + '</span>' +
        '<span class="el ' + G.ELEM_CLASS[it.branchElem] + '">' + G.BRANCHES[it.branch] + '</span></span>' +
        '<span class="god' + (same ? ' one' : '') + '"><i>' + it.stemGod + '</i>' + (same ? '' : '<i>' + it.branchGod + '</i>') + '</span></div>';
    });
    html += '</div><p class="luck-hint">날짜별 일운(일진)은 「오늘의 운세」에서 날짜를 눌러 봅니다</p>';
    $('#ai-luck').innerHTML = html;
  }

  function renderMemo() {
    $('#memo-input').value = state.memo || '';
  }

  function renderAnalysis(c) {
    var an = G.buildAnalysis(c);
    var html = '<div class="card-head"><h2>학문적 명리 요약 통변</h2><span class="head-note">격국 ' + esc(an.gyeok) + '</span></div>';
    an.lines.forEach(function (l) {
      html += '<div class="an-item"><h3>' + esc(l.h) + '</h3><p>' + esc(l.t) + '</p></div>';
    });
    $('#card-analysis').innerHTML = html;
  }

  /* ── 하단 액션 바 동작 ─────────────────────────────────────────────── */
  function doAction(act) {
    if (act === 'save') saveCurrent();
    else if (act === 'delete') deleteCurrent();
    else if (act === 'share') shareCurrent();
    else if (act === 'db') go('saved');
    else if (act === 'reinput') reinput();
  }

  function chartSummaryText(c) {
    var p = c.pillars;
    var man = G.manAge(c.solar.y, c.solar.m, c.solar.d, NOW);
    var age = G.koreanAge(c.solar.y, NOW_YEAR);
    var lines = [];
    lines.push('[고담 만세력] ' + (c.input.name || '이름 없음') + ' · ' + (c.gender === 'M' ? '남' : '여') + ' · 만 ' + man + '세(세는 ' + age + '세)');
    lines.push('양력 ' + G.fmtDate(c.solar) + ' (' + G.WEEK_KO[G.weekday(c.solarJDN)] + ') · 음력 ' + c.lunarText + (c.hourUnknown ? ' · 시각 모름' : ' · ' + c.hourOpt.short + ' ' + c.clock + (c.input.trueSolar ? ' (진태양시 −30분 → ' + c.clockUsed + ')' : '')));
    lines.push('사주: 시주 ' + p.hour.name + ' · 일주 ' + p.day.name + ' · 월주 ' + p.month.name + ' · 년주 ' + p.year.name);
    var ysmC = null;
    try { ysmC = G.buildYongshin(c, ysYearOpts()); } catch (e) { ysmC = null; }
    lines.push('오행: ' + G.ELEM.map(function (e, i) { return G.ELEM_KO[i] + c.elemCount[i]; }).join(' ') + ' · 강약 ' + (ysmC ? (ysmC.strength.level + ' (생조 ' + ysmC.strength.score + '점)') : c.balance.replace(/\(.*\)/, '')));
    if (ysmC) lines.push('한난조습: ' + ysmC.climate.gradeLabel + ' · 용신 기준: ' + ysmC.mode.label + ' · 용신 ' + ysmC.yong.hanja + '(' + ysmC.yong.ko + '·' + ysmC.yong.rel + ') ' + ysmC.yong.presenceLabel);
    var cur = currentDwIndex(c), d = c.daewoon.list[cur];
    lines.push('대운: ' + (c.daewoon.forward ? '순행' : '역행') + ' ' + c.daewoon.num + '세 시작 · 현재 ' + d.name + ' (' + d.startAge + '~' + d.endAge + '세, ' + d.startYear + '~' + d.endYear + ')');
    var s = G.seyoonForYear(NOW_YEAR, c.dayMaster);
    lines.push('올해 세운: ' + NOW_YEAR + ' ' + s.name + ' (' + s.stemGod + '/' + s.branchGod + ')');
    var ml = G.monthLuckForDate(NOW_YEAR, NOW_MONTH, NOW_DAY, NOW.getHours(), NOW.getMinutes());
    lines.push('이번 달 월운: ' + NOW_MONTH + '월 ' + ml.monthPillar.name);
    var dl = G.dayLuck(NOW_YEAR, NOW_MONTH, NOW_DAY, c.dayMaster);
    lines.push('오늘 일운: ' + NOW_MONTH + '월 ' + NOW_DAY + '일 ' + dl.name + ' (' + dl.stemGod + '/' + dl.branchGod + ')');
    if (state.memo && state.memo.trim()) lines.push('메모: ' + state.memo.trim());
    return lines.join('\n');
  }
  function copyText(text) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      return ok;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return fallback(); });
    }
    return Promise.resolve(fallback());
  }
  function shareCurrent() {
    if (!state.chart) return;
    copyText(chartSummaryText(state.chart)).then(function (ok) {
      if (ok) toast('명식 요약을 복사했습니다. 붙여넣기로 공유하세요');
      else openAsk({
        msg: '명식 요약 — 글자를 길게 눌러 전체 선택한 뒤 복사하세요',
        text: chartSummaryText(state.chart),
        hint: '이 화면에서는 자동 복사가 되지 않아 글자를 직접 골라 복사합니다.',
        okLabel: '닫기'
      });
    });
  }

  /* ══════════════════════════════ 저장 (localStorage 전용) ══════════════════════════════ */
  function loadPersons() {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (!raw) return [];
      var d = JSON.parse(raw);
      var arr = Array.isArray(d) ? d : (d && Array.isArray(d.persons) ? d.persons : []);
      return arr.filter(function (r) { return r && typeof r === 'object' && r.y && r.m && r.d; });
    } catch (e) { return []; }
  }
  function persist(list) {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify({ version: 1, persons: list }));
      return true;
    } catch (e) { toast('기기 저장 공간을 쓸 수 없습니다.', true); return false; }
  }
  function identityKey(r) {
    return [r.name || '', r.gender || 'M', r.cal || 'solar', r.y, r.m, r.d, r.hourKey || 'none', r.trueSolar ? 1 : 0, r.jaSi === 'jo' ? 'jo' : 'ya'].join('|');
  }
  function recordFromChart(ch) {
    var i = ch.input;
    return {
      id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name: (i.name || '').trim(), gender: ch.gender, cal: ch.cal,
      y: i.y, m: i.m, d: i.d, hourKey: i.hourKey, trueSolar: !!i.trueSolar, jaSi: i.jaSi === 'jo' ? 'jo' : 'ya',
      memo: (state.memo || '').trim(),
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
    };
  }
  function saveCurrent() {
    if (!state.chart) return;
    var rec = recordFromChart(state.chart);
    var list = loadPersons();
    var k = identityKey(rec);
    var idx = -1;
    list.forEach(function (x, i) { if (identityKey(x) === k) idx = i; });
    if (idx >= 0) {
      rec.id = list[idx].id; rec.createdAt = list[idx].createdAt || rec.createdAt;
      list[idx] = rec;
      state.recordId = rec.id;
      persist(list);
      renderDbCount();
      toast('이미 저장된 명조를 새로 고쳤습니다 (' + list.length + '/' + MAX_SAVED + ')');
      return;
    }
    if (list.length >= MAX_SAVED) {
      toast(LIMIT_GUIDE, true);
      renderDbCount();
      return;
    }
    list.unshift(rec);
    state.recordId = rec.id;
    persist(list);
    renderDbCount();
    toast('저장했습니다 (' + list.length + '/' + MAX_SAVED + ')');
  }
  function deleteCurrent() {
    if (!state.chart) return;
    var list = loadPersons();
    var id = state.recordId;
    if (!id) {
      var k = identityKey(recordFromChart(state.chart));
      list.forEach(function (x) { if (identityKey(x) === k) id = x.id; });
    }
    var rec = null;
    list.forEach(function (x) { if (x.id === id) rec = x; });
    if (!rec) {
      toast('저장된 명조만 삭제할 수 있습니다. (아직 저장하지 않음)', true);
      return;
    }
    openAsk({
      msg: '「' + (rec.name || '이름 없음') + '」 명조를 이 기기에서 지울까요?',
      okLabel: '지우기', cancel: true,
      onOk: function () {
        persist(list.filter(function (x) { return x.id !== id; }));
        state.recordId = null;
        renderDbCount();
        toast('저장된 명조를 지웠습니다');
      }
    });
  }

  function recSummary(r) {
    var h = G.hourOptionOf(r.hourKey || 'none');
    return (r.gender === 'F' ? '여' : '남') + ' · ' + calLabel(r.cal || 'solar') + ' ' +
      r.y + '-' + pad2(r.m) + '-' + pad2(r.d) + ' · ' + h.short;
  }
  function renderSaved() {
    renderDbCount();
    var list = loadPersons();
    var noteEl = $('#saved-limit-note');
    if (noteEl) noteEl.classList.toggle('full', list.length >= MAX_SAVED);
    var q = state.query.trim().toLowerCase();
    var rows = list.filter(function (r) {
      if (!q) return true;
      var hay = [(r.name || ''), recSummary(r), r.y + '-' + r.m + '-' + r.d, r.memo || ''].join(' ').toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    var host = $('#saved-list');
    if (!rows.length) {
      host.innerHTML = '<div class="saved-empty">' + (list.length ? '검색 결과가 없습니다.' : '아직 저장한 명조가 없습니다.<br>홈 → 「만세력」에서 사주를 본 뒤 하단 <b>저장</b>을 누르면 여기에 쌓입니다.') + '</div>';
      return;
    }
    host.innerHTML = rows.map(function (r) {
      return '<div class="srow" data-id="' + esc(r.id) + '">' +
        '<div class="info"><div class="nm">' + esc(r.name || '이름 없음') + '</div><div class="sub">' + esc(recSummary(r)) + '</div></div>' +
        '<div class="acts"><button type="button" class="ghost" data-act="open">보기</button>' +
        '<button type="button" class="ghost del" data-act="del">삭제</button></div></div>';
    }).join('');
    $$('#saved-list .srow').forEach(function (row) {
      row.querySelector('[data-act="open"]').addEventListener('click', function () { openRecord(row.getAttribute('data-id')); });
      row.querySelector('[data-act="del"]').addEventListener('click', function () { deleteRecord(row.getAttribute('data-id')); });
    });
  }
  function openRecord(id) {
    var r = null;
    loadPersons().forEach(function (x) { if (x.id === id) r = x; });
    if (!r) return;
    writeForm(r);
    state.memo = r.memo || '';
    if (viewCurrent(r.id)) go('manse');
  }
  function deleteRecord(id) {
    var list = loadPersons();
    var r = null;
    list.forEach(function (x) { if (x.id === id) r = x; });
    if (!r) return;
    openAsk({
      msg: '「' + (r.name || '이름 없음') + '」 명조를 이 기기에서 지울까요?',
      okLabel: '지우기', cancel: true,
      onOk: function () {
        persist(list.filter(function (x) { return x.id !== id; }));
        if (state.recordId === id) state.recordId = null;
        renderSaved();
        renderMyScreen();
        toast('지웠습니다');
      }
    });
  }

  /* ── JSON 백업 ─────────────────────────────────────────────────────── */
  function exportJson() {
    var data = { app: '사주담', version: APP_VERSION, exportedAt: new Date().toISOString(), persons: loadPersons() };
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = '사주담_명조백업_' + NOW_YEAR + pad2(NOW_MONTH) + pad2(NOW_DAY) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    toast('백업 파일을 만들었습니다');
  }
  function importJson(file) {
    if (!file) return;
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var d = JSON.parse(String(fr.result));
        var arr = Array.isArray(d) ? d : (d && Array.isArray(d.persons) ? d.persons : null);
        if (!arr) throw new Error('형식이 맞지 않습니다');
        var list = loadPersons();
        var keys = {};
        list.forEach(function (x) { keys[identityKey(x)] = true; });
        var added = 0, skipped = 0, invalid = 0, overLimit = 0;
        arr.forEach(function (r) {
          if (!r || !r.y || !r.m || !r.d) { invalid++; return; }
          var rec = {
            id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
            name: String(r.name || '').trim(), gender: r.gender === 'F' ? 'F' : 'M',
            cal: (r.cal === 'lunarLeap' || r.cal === 'lunar') ? r.cal : 'solar',
            y: Number(r.y), m: Number(r.m), d: Number(r.d),
            hourKey: r.hourKey || 'none', trueSolar: !!r.trueSolar, jaSi: r.jaSi === 'jo' ? 'jo' : 'ya',
            memo: typeof r.memo === 'string' ? r.memo.slice(0, 500) : '',
            createdAt: r.createdAt || new Date().toISOString(), updatedAt: new Date().toISOString()
          };
          var k2 = identityKey(rec);
          if (keys[k2]) { skipped++; return; }
          if (list.length >= MAX_SAVED) { skipped++; overLimit++; return; }
          keys[k2] = true; list.push(rec); added++;
        });
        persist(list);
        renderSaved();
        if (overLimit) toast('가져오기: ' + added + '명 추가, ' + skipped + '명 건너뜀 — 무료 한도 ' + MAX_SAVED + '명을 넘는 ' + overLimit + '명은 웹/PC PRO에서 관리하세요.', true);
        else toast('가져오기 완료: ' + added + '명 추가' + (skipped ? ', ' + skipped + '명 건너뜀' : '') + (invalid ? ', ' + invalid + '건 형식 오류' : ''));
      } catch (e) {
        toast('백업 파일을 읽지 못했습니다: ' + (e && e.message ? e.message : '형식 오류'), true);
      }
    };
    fr.readAsText(file, 'utf-8');
  }

  /* ══════════════════════════════ 일진/달력 ══════════════════════════════ */
  var CAL_FILTERS = [
    { key: 'all', label: '전체' },
    { key: 'son', label: '손없는날' },
    { key: 'move', label: '이사' },
    { key: 'contract', label: '계약' },
    { key: 'meeting', label: '미팅' }
  ];
  function renderCalendar() {
    var y = state.calView.y, m = state.calView.m;
    var cal;
    try { cal = G.monthCalendar(y, m); }
    catch (e) { return; }
    var mid = G.monthLuckForDate(y, m, 15, 12, 0);
    $('#cal-month').innerHTML = y + '년 <i>(' + mid.yearPillar.name + ')</i> ' + m + '월 <i>(' + mid.monthPillar.name + ')</i>';
    var first = cal.days[0].lunar, last = cal.days[cal.days.length - 1].lunar;
    $('#cal-sub').textContent = '음력 ' + (first.leap ? '윤' : '') + first.m + '월 ' + first.d + '일 ~ ' +
      (last.leap ? '윤' : '') + last.m + '월 ' + last.d + '일';

    /* v2.2: 길일(손없는날·이사·계약·미팅) 필터 칩 */
    $('#cal-filters').innerHTML = CAL_FILTERS.map(function (f) {
      var on = state.calFilter === f.key;
      return '<button type="button" class="cal-chip' + (on ? ' active' : '') + '" data-filter="' + f.key + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        (f.key !== 'all' ? '<i class="' + f.key + '"></i>' : '') + f.label + '</button>';
    }).join('');

    var tkMap = {};
    try { G.monthTaekil(y, m).forEach(function (t) { tkMap[t.d] = t; }); } catch (e) { tkMap = {}; }

    var html = '';
    for (var b = 0; b < cal.firstWeekday; b++) html += '<div class="cal-cell blank" aria-hidden="true"></div>';

    cal.days.forEach(function (dd) {
      var isToday = (y === NOW_YEAR && m === NOW_MONTH && dd.d === NOW_DAY);
      var isSel = (y === state.calSel.y && m === state.calSel.m && dd.d === state.calSel.d);
      var tk = tkMap[dd.d];
      var match = (state.calFilter !== 'all' && tk) ? !!tk.flags[state.calFilter] : false;
      var cls = ['cal-cell'];
      if (dd.weekday === 0) cls.push('sun');
      if (dd.weekday === 6) cls.push('sat');
      if (isToday) cls.push('today');
      if (isSel) cls.push('sel');
      if (state.calFilter !== 'all') cls.push(match ? 'f-hit' : 'f-dim');
      var lunTxt = dd.lunar.d === 1 ? ((dd.lunar.leap ? '윤' : '') + dd.lunar.m + '월') : String(dd.lunar.d);
      var termTxt = dd.term ? '<span class="term ' + (dd.term.kind === '절' ? 'jeol' : 'jung') + '">' + dd.term.name + '</span>' : '';
      var dots = '';
      if (tk) {
        var dotKeys = ['son', 'move', 'contract', 'meeting'].filter(function (k) { return tk.flags[k]; });
        if (dotKeys.length) dots = '<span class="tk-dots" aria-hidden="true">' + dotKeys.map(function (k) { return '<i class="' + k + '"></i>'; }).join('') + '</span>';
      }
      var badgeTxt = tk && tk.badges.length ? ', ' + tk.badges.map(function (x) { return x.label; }).join(' ') : '';
      html += '<button type="button" class="' + cls.join(' ') + '" data-day="' + dd.d + '" data-fk="' + (match ? state.calFilter : '') + '" aria-label="' + y + '년 ' + m + '월 ' + dd.d + '일, 일진 ' + dd.ganji.nameKo + badgeTxt + '">' +
        '<span class="dnum">' + dd.d + '</span>' +
        '<span class="lun">' + lunTxt + '</span>' +
        '<span class="gj"><i class="' + G.ELEM_CLASS[dd.ganji.stemElem] + '">' + G.STEMS[dd.ganji.stem] + '</i><i class="' + G.ELEM_CLASS[dd.ganji.branchElem] + '">' + G.BRANCHES[dd.ganji.branch] + '</i></span>' +
        termTxt + dots + '</button>';
    });
    $('#cal-grid').innerHTML = html;
    $$('#cal-grid .cal-cell[data-day]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.calSel = { y: y, m: m, d: Number(btn.getAttribute('data-day')) };
        renderCalendar();
      });
    });
    $$('#cal-filters .cal-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.calFilter = chip.getAttribute('data-filter') || 'all';
        renderCalendar();
      });
    });
    renderCalDetail();
    renderZodiac();
    syncDatePicker();
    renderTodayHero();
    renderCoordi();
    renderDailyGaewun();   /* v2.9.6: 행운의 코디 바로 아래 — 오늘의 작은 개운법 */
  }
  function renderCalDetail() {
    var s = state.calSel;
    var info;
    try { info = G.dayInfo(s.y, s.m, s.d); }
    catch (e) { $('#cal-detail').innerHTML = '<div class="dim">이 날짜는 지원 범위 밖입니다.</div>'; return; }
    var gj = info.ganji;
    var wd = G.WEEK_KO[info.weekday];
    var ml = G.monthLuckForDate(s.y, s.m, s.d, 12, 0);
    var html = '<div class="big-date">' + s.y + '년 ' + s.m + '월 ' + s.d + '일 <span class="dim thin">(' + wd + ')</span></div>';
    html += '<div class="sub-date">음력 ' + info.lunar.y + '년 ' + (info.lunar.leap ? '윤' : '') + info.lunar.m + '월 ' + info.lunar.d + '일 · <b>' + ml.yearPillar.name + '년 ' + ml.monthPillar.name + '월</b></div>';
    html += '<div class="iljin-row"><span class="lbl">일진</span>' +
      '<span class="ch2 ' + G.ELEM_CLASS[gj.stemElem] + '">' + G.STEMS[gj.stem] + '</span>' +
      '<span class="ch2 ' + G.ELEM_CLASS[gj.branchElem] + '">' + G.BRANCHES[gj.branch] + '</span>' +
      '<span class="kw"><b>' + gj.nameKo + '일</b> (' + gj.name + ')<br>' + G.ELEM_KO[gj.stemElem] + ' · ' + G.ELEM_KO[gj.branchElem] + '</span></div>';
    /* v2.2: 길일 안내 (손없는날 · 이사 · 계약 · 미팅) */
    try {
      var tk = G.taekilOf(s.y, s.m, s.d);
      html += '<div class="tk-box" id="tk-box"><div class="tk-head"><span class="tk-badge">길일 안내</span>' +
        tk.badges.map(function (b) {
          var tc = b.label === '손없는날' ? 'son' : (b.label.indexOf('추천') >= 0 ? 'good' : 'caution');
          return '<span class="tk-tag ' + tc + '">' + b.label + '</span>';
        }).join('') + '</div>' +
        '<p class="tk-sum">' + esc(tk.summary) + '</p>' +
        '<div class="tk-mini">' +
        [tk.items.move, tk.items.contract, tk.items.meeting].map(function (it) {
          var c = it.grade === 'good' ? 'g' : (it.grade === 'caution' ? 'c' : 'n');
          return '<span><b>' + it.label + '</b> <span class="' + c + '">' + it.gradeText + '</span></span>';
        }).join('') +
        '<span>12신 <b>' + tk.twelve.label + '</b></span>' +
        '</div></div>';
    } catch (e) { /* 날짜 범위 밖이면 생략 */ }
    if (info.term) {
      html += '<div class="sub-date">절기 <b>' + info.term.name + '</b> ' + info.term.text + ' · ' + (info.term.kind === '절' ? '절입(월건 기준)' : '중기') + '</div>';
    }
    if (state.chart) {
      var dm = state.chart.dayMaster;
      var dl = G.dayLuck(s.y, s.m, s.d, dm);
      html += '<div class="sub-date">' + esc(state.chart.input.name || '내 사주') + ' 일간 ' + G.STEMS[dm] + ' 기준 — 천간 <b>' + dl.stemGod + '</b> · 지지 <b>' + dl.branchGod + '</b></div>';
    }
    $('#cal-detail').innerHTML = html;
  }

  /* ══════════════════════════════ 12띠 오늘의 운세 (일진/달력 하단) ══════════════════════════════ */
  function myZodiacBranch() {
    if (state.zodiacPick != null) return state.zodiacPick;
    if (state.chart) return state.chart.pillars.year.branch;
    if (isLogoutCleared()) return null;   /* v3.1.4: 로그아웃 초기화 상태에서는 저장 목록 첫 사주로 '내 띠'를 자동 강조하지 않는다 */
    var list = loadPersons();
    if (list.length) {
      try {
        var r = list[0];
        var ch = G.computeChart({
          name: r.name || '', gender: r.gender, cal: r.cal || 'solar', y: r.y, m: r.m, d: r.d,
          hourKey: r.hourKey || 'none', trueSolar: !!r.trueSolar, jaSi: r.jaSi === 'jo' ? 'jo' : 'ya'
        });
        return ch.pillars.year.branch;
      } catch (e) { /* 저장 레코드가 범위 밖이면 무시 */ }
    }
    return null;
  }
  function renderZodiac() {
    var host = $('#zodiac-box');
    if (!host) return;
    var s = state.calSel, z;
    try { z = G.zodiacFortune(s.y, s.m, s.d); }
    catch (e) { host.innerHTML = ''; return; }
    var mine = myZodiacBranch();
    var html = '<div class="card-head"><h2>12띠 오늘의 운세</h2>' +
      '<span class="head-note">' + z.m + '월 ' + z.d + '일 (' + z.weekdayText + ') · <b>' + z.ganji.nameKo + '일</b></span></div>';
    html += '<p class="zd-summary"><b>' + z.ganji.name + '</b> ' + esc(z.summary.replace(z.ganji.nameKo + '일 — ', '')) + '</p>';
    html += '<div class="zd-chips" role="group" aria-label="내 띠 고르기">' + z.list.map(function (it) {
      return '<button type="button" class="zd-chip ' + it.gradeKey + (mine === it.branch ? ' me' : '') + '" data-zodiac="' + it.branch +
        '" aria-pressed="' + (mine === it.branch ? 'true' : 'false') + '" aria-label="' + it.name + ' ' + it.grade + '">' +
        '<b>' + it.animal + '</b><i>' + it.grade + '</i></button>';
    }).join('') + '</div>';
    html += '<p class="zd-pick-note">' + (mine != null
      ? '내 띠 <b>' + z.list[mine].name + ' · ' + z.list[mine].grade + '</b> — 다른 띠를 누르면 그 카드로 이동합니다.'
      : '내 띠를 누르면 그 카드를 맨 위로 올려 강조합니다.') + '</p>';
    html += '<div class="zd-list" id="zd-list">' + z.list.map(function (it) {
      var tags = it.tags.map(function (t) { return '<span class="zd-tag ' + t.tone + '">' + t.label + '</span>'; }).join('');
      return '<article class="zd-card ' + it.gradeKey + (mine === it.branch ? ' me' : '') + '" data-zodiac-card="' + it.branch + '">' +
        '<div class="zd-top"><span class="zd-name"><b class="' + it.elemClass + '">' + it.hanja + '</b>' + it.name + '</span>' +
        '<span class="zd-grade ' + it.gradeKey + '">' + it.grade + '</span></div>' +
        '<p class="zd-headline">' + esc(it.headline) + '</p>' +
        '<div class="zd-tags">' + tags + '</div>' +
        '<ul class="zd-tips">' +
        '<li><b>재물</b><span>' + esc(it.tips.wealth) + '</span></li>' +
        '<li><b>대인</b><span>' + esc(it.tips.people) + '</span></li>' +
        '<li><b>주의</b><span>' + esc(it.tips.caution) + '</span></li></ul>' +
        '<p class="zd-pt"><span class="zd-dot ' + G.ELEM_CLASS[it.supportElem] + '"></span>오늘의 보완 기운 <b>' + it.supportElemKo + '</b> — ' +
        esc(it.color) + ' · ' + esc(it.direction) + '</p>' +
        '</article>';
    }).join('') + '</div>';
    html += '<p class="card-foot">그날 일진(일간·일지)과 띠 지지의 삼합·육합·충·형·파·해, 오행 생극을 규칙으로 계산한 참고 해설입니다 — 단정적 예언이 아닙니다.</p>';
    host.innerHTML = html;
  }
  function pickZodiac(branch) {
    var cur = myZodiacBranch();
    state.zodiacPick = (cur === branch) ? null : branch;
    renderZodiac();
    if (state.zodiacPick != null) {
      var card = $('#zd-list .zd-card[data-zodiac-card="' + state.zodiacPick + '"]');
      if (card) { try { card.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { /* ignore */ } }
    }
  }

  /* ══════════════════════════════ 오늘의 운세 · 지정일 운세 (v2.9.0 → v2.9.5) ══════════════════════════════
     · 홈 '오늘의 운세' 카드 → #screen-calendar 맨 위 — 날짜 선택기(지정일 운세)로 오늘·미래·과거 어느 날의
       일진 간지 · 내 일간 기준 총운/재물/대인/건강 요약 · 12띠 운세를 본다.
     · 달력에서 날짜를 눌러도 같은 state.calSel 을 쓰므로 지정일 운세 · 행운의 코디가 함께 연동된다.
     · 전부 오프라인 규칙 템플릿(0원) · 외부 API 없음 */
  var TODAY_GOD_ADVICE = {
    '비견': '나와 같은 기운이 도는 날 — 내 일은 내 페이스로, 동료와 함께하면 힘이 붙어요.',
    '겁재': '경쟁과 지출의 기운이 도는 날 — 큰 지출과 말다툼은 한 박자 쉬어 가세요.',
    '식신': '표현과 활동의 기운 — 먹거리·취미·새로운 시도에 좋은 날이에요.',
    '상관': '말과 재치가 살아나는 날 — 다만 윗사람과 약속에는 말을 골라 쓰세요.',
    '편재': '움직이는 재물의 기운 — 장보기·거래·외출에 활기가 도는 날이에요.',
    '정재': '꾸준한 재물의 기운 — 삅림·저축·정산을 챙기기 좋은 날이에요.',
    '편관': '책임과 긴장의 기운 — 급한 일부터 순서대로, 무리한 승부는 피하세요.',
    '정관': '질서와 신뢰의 기운 — 공적인 일·서류·약속에 좋은 날이에요.',
    '편인': '생각이 깊어지는 기운 — 문서·공부·정리에 집중하기 좋아요.',
    '정인': '배움과 후원의 기운 — 어른이나 스승의 조언이 힘이 되는 날이에요.'
  };

  /* v2.9.5 — 그날 일진(일운)의 십신을 5묶음(비겁·식상·재성·관성·인성)으로 묶어 총운·재물·대인·건강 한 줄을 고른다 */
  var DAY_GROUP = { '비견': 0, '겁재': 0, '식신': 1, '상관': 1, '편재': 2, '정재': 2, '편관': 3, '정관': 3, '편인': 4, '정인': 4 };
  var DAY_GROUP_SCORE = { '비견': 0.4, '겁재': -0.5, '식신': 1.0, '상관': -0.2, '편재': 0.7, '정재': 1.0, '편관': -0.4, '정관': 0.9, '편인': 0.2, '정인': 1.0 };
  var DAY_GROUP_TEXT = [
    { total: '나와 같은 기운이 도는 날 — 내 일은 내 페이스로 밀고 나가되 경쟁·지출은 한 박자 살피세요.',
      wealth: '들어오는 돈보다 나가는 돈이 늘기 쉬운 날 — 큰 지출과 충동구매는 미루세요.',
      people: '동료·친구와 힘이 붙는 날 — 다만 말다툼은 한 박자 쉬어 가세요.',
      health: '기운은 넘치지만 무리하면 금방 지쳐요 — 가볍게 움직이고 물을 자주 챙기세요.' },
    { total: '표현과 활동의 기운이 도는 날 — 말·글·취미·새로운 시도에 좋은 날이에요.',
      wealth: '아이디어가 돈이 되는 날 — 거래·제안·영업에 활기가 돕니다.',
      people: '말과 재치가 살아나는 날 — 윗사람에겐 말을 골라 쓰세요.',
      health: '에너지가 밖으로 뻗는 날 — 목을 달래고 무리한 과로는 피하세요.' },
    { total: '재물과 결실의 기운이 도는 날 — 거래·정산·장보기·계약을 챙기기 좋아요.',
      wealth: '현실적인 수입·지출을 점검하기 좋은 날 — 정산·저축·견적에 이득이 있어요.',
      people: '실속 있는 만남이 이어지는 날 — 계산적인 말은 삼가세요.',
      health: '바쁘게 움직이기 쉬운 날 — 식사 시간을 거르지 말고 허리를 펴 주세요.' },
    { total: '책임과 긴장의 기운이 도는 날 — 공적인 일·서류·약속을 순서대로 챙기세요.',
      wealth: '고정비·서류·계약을 확인하기 좋은 날 — 무리한 투자는 피하세요.',
      people: '윗사람·기관과의 일에 좋은 날 — 기대치를 낮추면 마음이 편해요.',
      health: '긴장이 쌓이기 쉬운 날 — 어깨·목을 풀고 잠을 넉넉히 자세요.' },
    { total: '배움과 후원의 기운이 도는 날 — 문서·공부·정리, 어른의 조언이 힘이 돼요.',
      wealth: '큰 수입보다 준비가 이득인 날 — 공부·자격·정리에 쓰면 남습니다.',
      people: '어른·스승의 조언이 힘이 되는 날 — 먼저 찾아가 물어보세요.',
      health: '생각이 깊어지며 몸이 처지기 쉬워요 — 가벼운 산책과 햇볕이 약입니다.' }
  ];

  function activeChart() {
    if (state.rdChart) return state.rdChart;
    if (state.chart) return state.chart;
    if (isLogoutCleared()) return null;   /* v3.1.4: 로그아웃 후에는 저장 목록 첫 사주를 자동 대표로 쓰지 않는다 */
    var list = loadPersons();
    if (list.length) {
      try {
        var r = list[0];
        return G.computeChart({ name: r.name || '', gender: r.gender, cal: r.cal || 'solar', y: r.y, m: r.m, d: r.d,
          hourKey: r.hourKey || 'none', trueSolar: !!r.trueSolar, jaSi: r.jaSi === 'jo' ? 'jo' : 'ya' });
      } catch (e) { return null; }
    }
    return null;
  }

  /* v2.9.5: 지정일 운세 날짜 도우미 — 지원 범위 1900-01-01 ~ 2050-12-31 */
  function calDateValid(y, m, d) {
    if (!(y >= 1900 && y <= 2050) || !(m >= 1 && m <= 12) || !(d >= 1 && d <= 31)) return false;
    var dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }
  function calShiftDay(sel, delta) {
    var dt = new Date(Date.UTC(sel.y, sel.m - 1, sel.d + delta));
    return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
  }
  function calSelIsToday() {
    var s = state.calSel;
    return s.y === NOW_YEAR && s.m === NOW_MONTH && s.d === NOW_DAY;
  }
  function setCalSel(y, m, d) {
    if (!calDateValid(y, m, d)) { toast('1900년 1월 ~ 2050년 12월 사이 날짜만 볼 수 있어요', true); return false; }
    state.calSel = { y: y, m: m, d: d };
    state.calView = { y: y, m: m };
    state.zodiacPick = null;
    renderCalendar();
    return true;
  }
  function syncDatePicker() {
    var inp = $('#dp-date'); if (!inp) return;
    var s = state.calSel;
    inp.value = s.y + '-' + pad2(s.m) + '-' + pad2(s.d);
    var prev = calShiftDay(s, -1), next = calShiftDay(s, 1);
    var pb = $('#dp-prev'), nb = $('#dp-next');
    if (pb) pb.disabled = prev.y < 1900;
    if (nb) nb.disabled = next.y > 2050;
    var sub = $('#dp-sub');
    if (sub) sub.textContent = calSelIsToday() ? '오늘 기준 · 다른 날짜를 골라 미리 봐요' : (s.y + '년 ' + s.m + '월 ' + s.d + '일 지정일 운세를 보고 있어요');
    $$('#date-picker .dp-chip').forEach(function (c) {
      var off = Number(c.getAttribute('data-dpoff')) || 0;
      var t = calShiftDay({ y: NOW_YEAR, m: NOW_MONTH, d: NOW_DAY }, off);
      c.classList.toggle('active', t.y === s.y && t.m === s.m && t.d === s.d);
    });
  }

  /* v2.9.5: 그날(지정일)의 운세 — 일진 간지 · 내 일간 기준 총운/재물/대인/건강 (오프라인 규칙 0원) */
  function dayFortuneFor(ch, y, m, d) {
    var dl = G.dayLuck(y, m, d);
    if (!ch) return { dl: dl };
    var g = G.dayLuck(y, m, d, ch.dayMaster);
    var sg = g.stemGod, bg = g.branchGod;
    var gS = DAY_GROUP[sg], gB = DAY_GROUP[bg];
    var score = (DAY_GROUP_SCORE[sg] || 0) + (DAY_GROUP_SCORE[bg] || 0) * 0.8;
    var ys = null;
    try { ys = G.buildYongshin(ch, ysYearOpts()); } catch (e) { ys = null; }
    var note = '';
    if (ys) {
      var hitY = 0, hitG = 0, hitH = 0;
      [g.stemElem, g.branchElem].forEach(function (e) {
        if (e === ys.yong.elem) hitY++;
        if (e === ys.heesin.elem) hitH++;
        if (e === ys.gisin.elem) hitG++;
      });
      score += hitY * 1.2 + hitH * 0.7 - hitG * 1.1;
      if (hitY) note = '일진의 ' + G.ELEM_KO[ys.yong.elem] + ' 기운이 내 용신과 맞물려 힘이 실리는 날이에요.';
      else if (hitG) note = '일진의 ' + G.ELEM_KO[ys.gisin.elem] + ' 기운이 내 기신과 겹쳐 — 무리한 일정은 줄이는 게 좋아요.';
      else if (hitH) note = '일진의 ' + G.ELEM_KO[ys.heesin.elem] + ' 기운이 희신을 도와 주는 날이에요.';
    }
    var gradeKey, gradeLabel;
    if (score >= 1.5) { gradeKey = 'good'; gradeLabel = '길'; }
    else if (score <= -0.8) { gradeKey = 'caution'; gradeLabel = '주의'; }
    else { gradeKey = 'neutral'; gradeLabel = '평'; }
    var mainGroup = gS === gB ? gS : (DAY_GROUP_SCORE[sg] >= DAY_GROUP_SCORE[bg] ? gS : gB);
    var wealthG = (gS === 2 || gB === 2) ? 2 : gB;
    var peopleG = (gS === 3 || gB === 3) ? 3 : gS;
    var healthG = (gS === 4 || gB === 4) ? 4 : gB;
    return {
      dl: dl, g: g, sg: sg, bg: bg,
      gradeKey: gradeKey, gradeLabel: gradeLabel,
      total: (note ? note + ' ' : '') + DAY_GROUP_TEXT[mainGroup].total,
      wealth: DAY_GROUP_TEXT[wealthG].wealth,
      people: DAY_GROUP_TEXT[peopleG].people,
      health: DAY_GROUP_TEXT[healthG].health,
      yongshin: ys
    };
  }

  function renderTodayHero() {
    var host = $('#today-hero');
    if (!host) return;
    var s = state.calSel;
    var y = s.y, m = s.m, d = s.d;
    var isToday = calSelIsToday();
    var dl, z;
    try { dl = G.dayLuck(y, m, d); } catch (e) { host.innerHTML = '<div class="dim">이 날짜는 지원 범위 밖입니다.</div>'; return; }
    try { z = G.zodiacFortune(y, m, d); } catch (e) { z = null; }
    var wd = G.WEEK_KO[dl.weekday];
    var html = '<div class="td-top"><span class="td-date">' + (isToday ? '오늘' : '지정일') + ' · ' + y + '년 ' + m + '월 ' + d + '일 (' + wd + ')</span>' +
      '<span class="td-gj"><i class="' + G.ELEM_CLASS[dl.stemElem] + '">' + G.STEMS[dl.stem] + '</i><i class="' + G.ELEM_CLASS[dl.branchElem] + '">' + G.BRANCHES[dl.branch] + '</i></span></div>';
    html += '<p class="td-summary">' + esc(z ? z.summary.replace(z.ganji.nameKo + '일 — ', '') : '그날의 기운을 보고 있어요.') + '</p>';
    var ch = activeChart();
    if (ch) {
      var f = dayFortuneFor(ch, y, m, d);
      html += '<div class="td-my"><div class="td-my-head"><b>내 일간 ' + G.STEMS[ch.dayMaster] + ' 기준</b>' +
        '<span class="td-gods">' + esc(f.sg) + ' · ' + esc(f.bg) + '</span>' +
        '<span class="td-grade ' + f.gradeKey + '">총운 · ' + f.gradeLabel + '</span></div>' +
        '<p class="td-total">' + esc(f.total) + '</p>' +
        '<div class="td-three">' +
          '<div class="td-three-item"><b>재물</b><span>' + esc(f.wealth) + '</span></div>' +
          '<div class="td-three-item"><b>대인</b><span>' + esc(f.people) + '</span></div>' +
          '<div class="td-three-item"><b>건강</b><span>' + esc(f.health) + '</span></div>' +
        '</div>' +
        '<p class="td-sub"><b>천간 ' + esc(f.sg) + '</b> ' + esc(TODAY_GOD_ADVICE[f.sg] || '') + '</p>' +
        (f.bg !== f.sg ? '<p class="td-sub"><b>지지 ' + esc(f.bg) + '</b> ' + esc(TODAY_GOD_ADVICE[f.bg] || '') + '</p>' : '') + '</div>';
    } else {
      html += '<div class="td-my td-empty"><p>생년월일을 넣으면 <b>내 일간 기준</b> ' + (isToday ? '오늘' : '그날') + '의 총운·재물·대인·건강을 한눈에 보여 드려요.</p>' +
        '<button type="button" class="ghost small" data-go="reading">내 사주 넣고 오늘 운세 보기 →</button></div>';
    }
    host.innerHTML = html;
  }

  /* ── v2.9.5: 행운의 코디(드레스코드) — 그날 일진 오행 × 내 일간·용신 오행 (오프라인 규칙 · 0원) ── */
  var CODI_ELEM = [
    { ko: '목(木)', name: '목', color: '세이지·청록 그린', hex: '#2F8F5B', soft: '#D7EFE0', point: '라임 그린', phex: '#7CB342',
      style: '린넨·면 소재 · 내추럴한 실루엣', item: '가죽 스트랩 시계 · 초록 손수건 · 나무 안경테' },
    { ko: '화(火)', name: '화', color: '딥 레드·버건디', hex: '#C0392B', soft: '#F8DAD4', point: '코랄·살구', phex: '#F28B6B',
      style: '실키한 셔츠 · 포인트 스카프 · 밝은 실루엣', item: '포인트 스카프 · 레드 립밤 · 앰버 향' },
    { ko: '토(土)', name: '토', color: '카멜·베이지', hex: '#B98A4A', soft: '#F1E3CB', point: '머스터드 옐로', phex: '#D9A62E',
      style: '울·트위드 · 안정된 클래식 핏', item: '브라운 벨트 · 캔버스 가방 · 우드 소품' },
    { ko: '금(金)', name: '금', color: '아이보리·화이트', hex: '#F4F1E7', soft: '#E7E2D5', point: '샴페인 골드·실버', phex: '#C9A54B',
      style: '단정한 재킷·셔츠 · 깔끔한 핏', item: '메탈 시계 · 실버·골드 액세서리 · 흰 손수건' },
    { ko: '수(水)', name: '수', color: '네이비·차콜', hex: '#1F3A5F', soft: '#D5DEEC', point: '스카이 블루', phex: '#4A90D9',
      style: '부드러운 니트·데님 · 슬림한 실루엣', item: '블루 계열 안경·물병 · 검정 가죽 소품' }
  ];
  function coordiFor(ch, y, m, d) {
    var dl = G.dayLuck(y, m, d);
    var S = dl.stemElem, B = dl.branchElem, D = B;
    var o = { S: S, B: B, dl: dl, hasChart: false, yong: -1, heesin: -1, gisin: -1, dmElem: -1 };
    var main, point, avoid, why, avoidWhy;
    if (ch) {
      var ys = null;
      try { ys = G.buildYongshin(ch, ysYearOpts()); } catch (e) { ys = null; }
      if (ys) {
        var Y = ys.yong.elem, H = ys.heesin.elem, Gs = ys.gisin.elem;
        o.hasChart = true; o.yong = Y; o.heesin = H; o.gisin = Gs; o.dayMaster = ch.dayMaster; o.dmElem = G.STEM_ELEM[ch.dayMaster];
        var alt = (Y + 1) % 5 === Gs ? (Y + 2) % 5 : (Y + 1) % 5;
        main = Y;
        if (S === Y || B === Y || S === H || B === H) {
          point = (H !== main && H !== Gs) ? H : (D !== main && D !== Gs ? D : alt);
          why = '일진에 내게 필요한 ' + G.ELEM_KO[Y] + ' 기운이 들어와요 — 메인 컬러로 그 기운을 그대로 살립니다.';
        } else if (S === Gs || B === Gs) {
          point = (H !== main && H !== Gs) ? H : alt;
          why = '일진에 내 기신인 ' + G.ELEM_KO[Gs] + ' 기운이 있어요 — ' + G.ELEM_KO[Y] + ' 기운으로 눌러 주고 ' + G.ELEM_KO[Gs] + ' 색은 줄이세요.';
        } else {
          point = (H !== main && H !== Gs) ? H : (D !== main && D !== Gs ? D : alt);
          why = '내 용신 ' + G.ELEM_KO[Y] + ' 기운을 메인으로, 오늘 일진의 ' + G.ELEM_KO[D] + ' 기운을 포인트로 가볍게 얹어 보세요.';
        }
        avoid = Gs;
        avoidWhy = '내 기신 ' + G.ELEM_KO[Gs] + ' 기운';
      }
    }
    if (!o.hasChart) {
      main = (D + 4) % 5;           /* 일진을 생해 주는 기운 */
      point = D;                    /* 일진 기운은 포인트로 */
      avoid = (D + 3) % 5;          /* 일진을 극하는 기운 */
      why = '일진 ' + G.ELEM_KO[D] + ' 기운을 북돋는 ' + G.ELEM_KO[main] + G.josa(G.ELEM_KO[main], '을', '를') + ' 메인으로, 일진의 ' + G.ELEM_KO[D] + ' 기운을 포인트로 얹어 보세요.';
      avoidWhy = '일진을 누르는 ' + G.ELEM_KO[avoid] + ' 기운';
    }
    o.main = main; o.point = point; o.avoid = avoid; o.why = why; o.avoidWhy = avoidWhy;
    return o;
  }
  function renderCoordi() {
    var host = $('#coordi-box');
    if (!host) return;
    var s = state.calSel;
    var ch = activeChart();
    var c;
    try { c = coordiFor(ch, s.y, s.m, s.d); } catch (e) { host.innerHTML = ''; return; }
    var M = CODI_ELEM[c.main], P = CODI_ELEM[c.point], A = CODI_ELEM[c.avoid];
    var html = '<div class="cd-head"><h2>행운의 코디</h2><span class="cd-date">' + s.m + '월 ' + s.d + '일 (' + G.WEEK_KO[c.dl.weekday] + ') · <b>' + c.dl.ganji.nameKo + '일</b></span></div>';
    html += '<p class="cd-basis">일진 <b>' + G.ELEM_KO[c.S] + '·' + G.ELEM_KO[c.B] + '</b>' +
      (c.hasChart ? ' × 내 일간 <b>' + G.ELEM_KO[c.dmElem] + '</b> · 용신 <b>' + G.ELEM_KO[c.yong] + '</b>' : ' × 내 사주 미입력 — 일진 기준 추천') + '</p>';
    html += '<p class="cd-why">' + esc(c.why) + '</p>';
    html += '<div class="cd-swatches">' +
      '<div class="cd-swatch main"><span class="cd-chip m-' + G.ELEM_CLASS[c.main] + '"></span>' +
        '<span class="cd-sw-txt"><small>메인 컬러 · ' + M.ko + '</small><b>' + esc(M.color) + '</b></span></div>' +
      '<div class="cd-swatch point"><span class="cd-chip p-' + G.ELEM_CLASS[c.point] + '"></span>' +
        '<span class="cd-sw-txt"><small>포인트 컬러 · ' + P.ko + '</small><b>' + esc(P.point) + '</b></span></div>' +
      '</div>';
    html += '<dl class="cd-rows">' +
      '<div><dt>추천 스타일 · 소재</dt><dd>' + esc(M.style) + '</dd></div>' +
      '<div><dt>행운의 소품</dt><dd>' + esc(P.item) + '</dd></div>' +
      '<div class="cd-avoid"><dt>피하면 좋은 색</dt><dd>' + esc(A.ko) + ' ' + esc(A.color) + ' <small>— ' + esc(c.avoidWhy) + '</small></dd></div>' +
      '</dl>';
    html += '<p class="cd-note">선택한 날의 일진 오행과 내 사주(일간·용신)를 오프라인 규칙으로 조합한 참고용 코디예요 — 정해진 답은 아니니 기분 좋은 선에서 골라 입어 보세요.</p>';
    host.innerHTML = html;
  }

  /* ══════════════════════════════ 개운법 (v2.9.6 — 오프라인 규칙 · 외부 API 0원) ══════════════════════════════
     · #daily-gaewun '오늘의 작은 개운법' — #screen-calendar 행운의 코디 바로 아래
       선택한 날(오늘·지정일) 일진 오행 × 내 사주(일간·용신·희신·기신; 사주 없으면 일진 오행)
       → 추천 방위 1곳 · 작은 실천 1~2줄 · 피하면 좋은 습관/상황 1줄
     · #rd-gaewun '내 사주 평생 개운법' — #screen-reading 기본 풀이 탭 하단
       부족한 오행·용신 기반 색·방위·공간/생활 풍수 팁·추천 습관
     · #ny-gaewun '올해의 개운법' — 2027 정미년 탭 하단
       올해 세운 오행(천간·지지)과 내 사주의 조화를 살린 현실적 실천 팁
     · 부적·유료 유도·공포 표현 없이 담백한 생활·공간 풍수 톤 — 참고용 안내 */
  var GAEWUN = [
    { ko: '목', hanja: '木', dir: '동쪽',
      place: '창가·베란다처럼 햇살과 바람이 드는 자리',
      space: '동쪽 창가·베란다처럼 햇살과 바람이 드는 자리에 초록 화분 하나를 두면 기운이 잘 자랍니다.',
      act: '아침에 창문을 열어 공기를 한 번 바꾸고, 5분 산책이나 화분 물 주기로 몸을 가볍게 깨워 보세요.',
      habit: '아침 산책 · 화분 가꾸기 · 새 일 하나 시작하기',
      avoid: '미뤄 둔 일을 "나중에"로 넘기며 앉아만 있기' },
    { ko: '화', hanja: '火', dir: '남쪽',
      place: '햇볕이 드는 남쪽 자리·밝은 조명 아래',
      space: '남쪽 햇볕이 드는 자리나 밝은 조명 아래를 비워 두면 마음이 환해집니다.',
      act: '햇볕을 10분 쬐고, 자리 주변을 밝게 정리하거나 고마운 사람에게 짧게 안부를 전해 보세요.',
      habit: '햇볕 쬐기 · 밝은 대화 · 좋아하는 일에 짧게 몰입하기',
      avoid: '밤늦게까지 화면을 보며 흥분과 소모를 이어 가기' },
    { ko: '토', hanja: '土', dir: '중앙·남서쪽',
      place: '거실·식탁처럼 집의 가운데 자리',
      space: '집의 가운데(거실·식탁)나 남서쪽 자리를 비우고 환기를 자주 해 주세요.',
      act: '식탁이나 책상 한 곳을 비우고, 규칙적으로 물 한 잔과 식사를 챙겨 보세요.',
      habit: '규칙적인 식사 · 정리정돈 · 흙을 만지는 활동',
      avoid: '걱정만 쌓아 두며 결정을 끝없이 미루기' },
    { ko: '금', hanja: '金', dir: '서쪽',
      place: '수납공간·현관처럼 정리해 비워 둘 자리',
      space: '서쪽 수납공간이나 현관을 정리해 비워 두면 기운이 맑아집니다.',
      act: '서랍 한 칸을 정리해 안 쓰는 물건 3가지를 덜어 내고, 미뤄 둔 연락·결정 하나를 마무리해 보세요.',
      habit: '수납 정리 · 미뤄 둔 결정 끝내기 · 성실한 마무리',
      avoid: '안 쓰는 물건을 쌓아 두거나 날카로운 말로 결론을 재촉하기' },
    { ko: '수', hanja: '水', dir: '북쪽',
      place: '조용한 서재·침실처럼 생각을 가라앉힐 자리',
      space: '북쪽 서재·침실처럼 조용한 자리에 책과 메모를 두고 잠자리를 깔끔히 하세요.',
      act: '물 한 잔을 천천히 마시고, 조용한 자리에서 책·메모로 생각을 10분 정리해 보세요.',
      habit: '충분한 수분 · 독서·명상 · 푹 자는 잠',
      avoid: '잠을 줄이고 밤늦게까지 생각만 굴리기' }
  ];

  function gaewunDayFor(ch, y, m, d) {
    var dl = G.dayLuck(y, m, d);
    var S = dl.stemElem, B = dl.branchElem;
    var ys = null;
    if (ch) { try { ys = G.buildYongshin(ch, ysYearOpts()); } catch (e) { ys = null; } }
    var focus, avoidElem, avoidLead, why, basis, note;
    if (ys) {
      var Y = ys.yong.elem, H = ys.heesin.elem, Gs = ys.gisin.elem;
      focus = Y; avoidElem = Gs;
      var hitY = (S === Y || B === Y), hitH = (S === H || B === H), hitG = (S === Gs || B === Gs);
      var hitAbs = [S, B].filter(function (e) { return ys.elemDetail && ys.elemDetail.presence[e] === 'absent'; });
      if (hitY) why = '일진의 ' + G.ELEM_KO[Y] + ' 기운이 내 용신과 맞물려 — 그 기운을 살리는 실천이 잘 통해요.';
      else if (hitH) why = '일진의 ' + G.ELEM_KO[H] + ' 기운이 내 희신을 도와 — 용신 ' + G.ELEM_KO[Y] + ' 기운을 곁들이면 좋은 날이에요.';
      else if (hitG) why = '일진의 ' + G.ELEM_KO[Gs] + ' 기운이 내 기신과 겹쳐요 — ' + G.ELEM_KO[Y] + ' 기운으로 마음을 눌러 주고, 무리한 일정은 줄여 보세요.';
      else if (hitAbs.length) why = '오늘 일진에 원국에 없던 ' + G.ELEM_KO[hitAbs[0]] + ' 기운이 들어와요 — 새 일을 벌이기보다 내 용신 ' + G.ELEM_KO[Y] + ' 기운으로 균형을 잡고 건강·지출을 한 번 더 살피세요.';
      else why = '오늘 일진은 ' + G.ELEM_KO[S] + '·' + G.ELEM_KO[B] + ' 기운 — 내 용신 ' + G.ELEM_KO[Y] + ' 기운을 곁들여 균형을 맞춰 보세요.';
      avoidLead = '내 기신 ' + G.ELEM_KO[Gs] + ' 기운 — ';
      basis = '일진 ' + G.ELEM_KO[S] + '·' + G.ELEM_KO[B] + ' × 내 일간 ' + G.ELEM_KO[ys.dayMasterElem] + ' · 용신 ' + G.ELEM_KO[Y];
      note = '일진 오행과 내 사주(일간·용신·희신·기신)를 오프라인 규칙으로 풀어낸 참고용 생활 팁이에요 — 마음에 드는 것 하나만 골라 가볍게 해 보세요.';
    } else {
      focus = B; avoidElem = (B + 3) % 5;
      avoidLead = G.ELEM_KO[avoidElem] + ' 기운 — ';
      why = '일진 ' + G.ELEM_KO[B] + ' 기운을 기준으로 고른 작은 실천 — 사주를 넣으면 내 용신에 맞춰 더 정교해져요.';
      basis = '일진 ' + G.ELEM_KO[S] + '·' + G.ELEM_KO[B] + ' × 내 사주 미입력 — 일진 오행 기준';
      note = '일진 오행만으로 고른 참고용 생활 팁이에요 — 내 사주를 넣으면 용신에 맞춘 개운법으로 바뀝니다.';
    }
    return { dl: dl, ys: ys, focus: focus, avoidElem: avoidElem, avoidLead: avoidLead, why: why, basis: basis, note: note };
  }
  function renderDailyGaewun() {
    var host = $('#daily-gaewun');
    if (!host) return;
    var s = state.calSel;
    var ch = activeChart();
    var g;
    try { g = gaewunDayFor(ch, s.y, s.m, s.d); } catch (e) { host.innerHTML = ''; return; }
    var E = GAEWUN[g.focus], A = GAEWUN[g.avoidElem];
    var html = '<div class="cd-head"><h2>오늘의 작은 개운법</h2><span class="cd-date">' + s.m + '월 ' + s.d + '일 (' + G.WEEK_KO[g.dl.weekday] + ') · <b>' + g.dl.ganji.nameKo + '일</b></span></div>';
    html += '<p class="cd-basis">' + esc(g.basis) + '</p>';
    html += '<p class="cd-why">' + esc(g.why) + '</p>';
    html += '<dl class="cd-rows gw-rows">' +
      '<div class="gw-dir"><dt>추천 방위</dt><dd><b>' + esc(E.dir) + '</b> <small>— ' + esc(E.place) + '</small></dd></div>' +
      '<div class="gw-act"><dt>작은 실천</dt><dd>' + esc(E.act) + '</dd></div>' +
      '<div class="cd-avoid gw-avoid"><dt>피하면 좋은 습관</dt><dd>' + esc(g.avoidLead) + esc(A.avoid) + '</dd></div>' +
      '</dl>';
    html += '<p class="cd-note">' + esc(g.note) + '</p>';
    host.innerHTML = html;
  }

  /* 내 사주 평생 개운법 — 부족한 오행·용신 기반 색·방위·공간/생활 풍수·추천 습관 */
  function gaewunLifeHtml(ch) {
    var ys = null;
    try { ys = G.buildYongshin(ch, ysYearOpts()); } catch (e) { ys = null; }
    if (!ys) return '';
    var Y = ys.yong.elem, H = ys.heesin.elem, Gs = ys.gisin.elem;
    var ec = ch.elemCount || [0, 0, 0, 0, 0];
    var total = ch.hourUnknown ? 6 : 8;
    /* v3.1.1: 무오행(겉+지장간에 없는 오행)은 '부족분'으로 세지 않는다 — 지장간까지 합친 실제 세력에서 가장 약한 오행을 본다 */
    var eds = ys.elemDetail.items;
    var usableItems = eds.filter(function (it) { return it.presence !== 'absent'; });
    var minItem = usableItems.slice().sort(function (a, b) { return a.power - b.power || a.elem - b.elem; })[0] || eds[0];
    var lack = (usableItems.some(function (it) { return it.elem === Y; })) ? Y : minItem.elem;
    var lackIt = eds[lack];
    var E = GAEWUN[Y], GE = GAEWUN[Gs];
    var HEP = null;
    try { HEP = G.yongshinProfileOf(H); } catch (e) { HEP = null; }
    var lackTxt = G.ELEM_KO[lack] + '(' + G.ELEM[lack] + ')';
    var lackSent = '<b>' + esc(lackTxt) + '</b> 세력이 ' + lackIt.share + '%로 가장 약해요' +
      (lackIt.presence === 'hidden' ? (lackIt.weakHiddenOnly ? '(겉글자 없음 · 미약 암장)' : '(지장간에 암장된 실근)') : '') + '.';
    var absSent = ys.absentWarnings.length
      ? ' 원국에 온전히 없는 오행(' + ys.absentWarnings.map(function (w) { return G.ELEM_KO[w.elem] + '(' + G.ELEM[w.elem] + ')'; }).join('·') + ')은 억지로 채우는 용신으로 삼지 않습니다 — 그 기운이 운으로 들어올 때 건강·지출의 균형을 살피세요.'
      : '';
    return '<section class="card rd-sec gaewun-sec" id="rd-gaewun" aria-label="내 사주 평생 개운법">' +
      '<div class="card-head"><h2>내 사주 평생 개운법</h2><span class="head-note">지장간 포함 세력 · 용신 기반</span></div>' +
      '<p class="gw-lead">원국 ' + total + '자를 지장간까지 합쳐 보면 ' + lackSent + ' 일간 ' + G.STEMS[ch.dayMaster] + '(' + esc(G.ELEM_KO[ys.dayMasterElem]) + ') 기준으로 <b>용신 ' + esc(G.ELEM[Y]) + '(' + esc(G.ELEM_KO[Y]) + ')</b> · 희신 ' + esc(G.ELEM[H]) + '(' + esc(G.ELEM_KO[H]) + ') · 기신 ' + esc(G.ELEM[Gs]) + '(' + esc(G.ELEM_KO[Gs]) + ')입니다.' + esc(absSent) + ' (' + esc(ys.mode.label) + ' · 한난조습 ' + esc(ys.climate.gradeLabel) + ')</p>' +
      '<div class="gw-swatch"><span class="cd-chip m-' + G.ELEM_CLASS[Y] + '"></span><span class="gw-sw-txt"><small>용신 ' + esc(G.ELEM[Y]) + ' 기운 · 평생 곁에 둘 색</small><b>' + esc(ys.profile.color) + '</b></span></div>' +
      '<dl class="cd-rows gw-rows">' +
        '<div><dt>방위</dt><dd><b>' + esc(ys.profile.direction) + '</b> <small>— ' + esc(E.place) + '</small></dd></div>' +
        '<div><dt>색</dt><dd>' + esc(ys.profile.color) + ' <small>— 희신 ' + esc(G.ELEM[H]) + '(' + esc(G.ELEM_KO[H]) + ')' + (HEP ? '의 ' + esc(HEP.color) : '') + '을 곁들이면 좋아요</small></dd></div>' +
        '<div><dt>공간 · 생활 풍수</dt><dd>' + esc(E.space) + '</dd></div>' +
        '<div><dt>추천 습관</dt><dd>' + esc(E.habit) + '</dd></div>' +
        '<div class="cd-avoid"><dt>덜어 낼 습관</dt><dd>기신 ' + esc(G.ELEM_KO[Gs]) + ' 기운 — ' + esc(GE.avoid) + '</dd></div>' +
      '</dl>' +
      '<p class="cd-note">원국의 부족한 오행과 용신·희신·기신을 오프라인 규칙으로 살펴 풀어낸 참고용 생활 풍수예요 — 큰일을 바꾸기보다 매일 하나씩 가볍게 곁에 두어 보세요.</p>' +
      '</section>';
  }

  /* 올해의 개운법 — 2027 정미년 세운 오행(천간 丁 火 · 지지 未 土) × 내 사주 */
  function gaewunYearFor(ch, year) {
    var ys = null;
    try { ys = G.buildYongshin(ch, ysYearOpts()); } catch (e) { ys = null; }
    var ny = G.buildNewYear(ch, year);
    if (!ys) return { ny: ny, ys: null };
    var S = ny.stemElem, B = ny.branchElem;
    var Y = ys.yong.elem, Gs = ys.gisin.elem;
    var sj = G.yongshinJudge(ys, S), bj = G.yongshinJudge(ys, B);
    var good = [S, B].filter(function (e) { return e === ys.yong.elem || e === ys.heesin.elem; });
    var bad = [S, B].filter(function (e) { return e === ys.gisin.elem; });
    var absList = [S, B].filter(function (e) { return ys.elemDetail && ys.elemDetail.presence[e] === 'absent'; });
    var focus, lead;
    if (absList.length) {
      focus = Y;
      lead = '올해는 원국에 온전히 없던 ' + G.ELEM_KO[absList[0]] + ' 기운이 들어오는 해예요 — 없는 오행을 억지로 채우기보다, 새 일을 크게 벌리지 말고 건강·지출·관계의 균형을 한 번 더 챙겨 보세요.';
    }
    else if (good.length) { focus = good[0]; lead = '올해는 ' + G.ELEM_KO[focus] + ' 기운이 내게 힘이 되는 해예요 — 그 기운을 살리는 작은 실천부터 시작해 보세요.'; }
    else if (bad.length) { focus = Y; lead = '올해는 내 기신인 ' + G.ELEM_KO[bad[0]] + ' 기운이 들어오는 해예요 — 용신 ' + G.ELEM_KO[Y] + ' 기운으로 중심을 잡아 보세요.'; }
    else { focus = Y; lead = '올해는 한쪽으로 치우치지 않는 해예요 — 평소 내 용신 ' + G.ELEM_KO[Y] + ' 기운을 꾸준히 곁에 두면 좋아요.'; }
    return { ny: ny, ys: ys, sj: sj, bj: bj, Y: Y, Gs: Gs, focus: focus, lead: lead };
  }
  function gaewunYearHtml(ch) {
    var g = gaewunYearFor(ch, newYearTargetYear(new Date()));
    if (!g.ys) return '';
    var ny = g.ny, E = GAEWUN[g.focus], GE = GAEWUN[g.Gs];
    return '<section class="card rd-sec gaewun-sec" id="ny-gaewun" aria-label="올해의 개운법">' +
      '<div class="card-head"><h2>올해의 개운법</h2><span class="head-note">' + ny.year + ' ' + esc(ny.nameKo) + '(' + esc(ny.name) + ') · ' + esc(G.ELEM_KO[ny.stemElem]) + '·' + esc(G.ELEM_KO[ny.branchElem]) + '</span></div>' +
      '<p class="gw-lead">' + esc(g.lead) + '</p>' +
      '<div class="gw-tags">' +
        '<span class="gw-tag ' + g.sj.tone + '">천간 ' + G.STEMS[ny.stem] + '(' + esc(G.ELEM[ny.stemElem]) + ') — 내게 ' + esc(g.sj.label) + '</span>' +
        '<span class="gw-tag ' + g.bj.tone + '">지지 ' + G.BRANCHES[ny.branch] + '(' + esc(G.ELEM[ny.branchElem]) + ') — 내게 ' + esc(g.bj.label) + '</span>' +
      '</div>' +
      '<dl class="cd-rows gw-rows">' +
        '<div><dt>추천 방위</dt><dd><b>' + esc(E.dir) + '</b> <small>— ' + esc(E.place) + '</small></dd></div>' +
        '<div><dt>올해의 실천</dt><dd>' + esc(E.act) + '</dd></div>' +
        '<div class="cd-avoid"><dt>한 박자 쉬어 갈 것</dt><dd>기신 ' + esc(G.ELEM_KO[g.Gs]) + ' 기운 — ' + esc(GE.avoid) + '</dd></div>' +
      '</dl>' +
      '<p class="cd-note">' + ny.year + '년 세운 오행과 내 사주(용신·희신·기신)의 조화를 오프라인 규칙으로 풀어낸 참고용 실천 팁이에요 — 큰 변화보다 매일 하나씩 해 보세요.</p>' +
      '</section>';
  }

  /* ══════════════════════════════ {연도}년 신년운세 (v2.9.0) ══════════════════════════════
     · targetYear = (month >= 11) ? year + 1 : year — 2026-12 → 2027년 · 2027-01~10 → 2027년 · 2027-11~ → 2028년
     · 계산: G.buildNewYear(chart, year) (클린 코어 · 오프라인 · 결정적 0원)
     · 무료: 총운 + 상·하반기 요약 + 월별 태그 한눈에 / 심화 리포트(월별 풀버전·소장용 PDF)는 '오픈 예정' 자리만 */
  function newYearTargetYear(now) {
    /* v3.1.3: 코어 G.newYearTargetYear 와 같은 기준(매년 11월 1일부터 다음 해) — 한 곳에서 관리 */
    if (G && G.newYearTargetYear) return G.newYearTargetYear(now);
    var d = now || new Date();
    var year = d.getFullYear();
    var month = d.getMonth() + 1;
    return (month >= 11) ? year + 1 : year;
  }
  function newYearInfo() {
    var y = newYearTargetYear(new Date());
    return { year: y, pillar: G.yearPillarOf(y) };
  }
  /* v3.1.3: 용신·귀인 카드에도 같은 기준 연도를 넘겨 — 12운성 흐름·유입 주의 문구·귀인 운이 함께 자동 전환 */
  function ysYearOpts() { return { year: newYearTargetYear(new Date()) }; }
  function nyQuickHtml(ch) {
    var list = loadPersons();
    if (!list.length) return '';
    var curKey = identityKey({ name: ch.input.name || '', gender: ch.gender, cal: ch.cal, y: ch.input.y, m: ch.input.m, d: ch.input.d,
      hourKey: ch.input.hourKey || 'none', trueSolar: !!ch.input.trueSolar, jaSi: ch.input.jaSi === 'jo' ? 'jo' : 'ya' });
    var others = list.filter(function (r) { return identityKey(r) !== curKey; });
    if (!others.length) return '';
    return '<div class="rd-quick ny-quick" role="group" aria-label="다른 사주 전환"><span class="rd-quick-lab">다른 사주</span>' +
      others.slice(0, 8).map(function (r) {
        return '<button type="button" class="rd-quick-chip" data-nypick="' + esc(r.id) + '" aria-label="' + esc(r.name || '이름 없음') + ' 명식으로 보기">' +
          '<b>' + esc(r.name || '이름 없음') + '</b><small>' + (r.gender === 'F' ? '여' : '남') + ' · ' + esc(r.y) + '년생</small></button>';
      }).join('') + '</div>';
  }
  function newYearEmptyHtml(yr, yp) {
    var html = '<section class="card cr-empty ny-empty">' +
      '<div class="cr-empty-icon" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24"><path d="M12 3.2v2.6M12 18.2v2.6M3.2 12h2.6M18.2 12h2.6M5.8 5.8l1.8 1.8M16.4 16.4l1.8 1.8M18.2 5.8l-1.8 1.8M7.6 16.4l-1.8 1.8"/><circle cx="12" cy="12" r="4"/></svg></div>' +
      '<h3 class="cr-empty-title">' + yr + '년 ' + esc(yp.nameKo) + '(' + esc(yp.name) + ')년 신년운세</h3>' +
      '<p class="cr-empty-desc">생년월일시만 넣으면 <b>' + yr + '년 총운</b>과 <b>상·하반기 요약</b>, <b>월별 흐름 한눈에</b>를 무료로 풀어 드려요.</p>' +
      '<ul class="cr-empty-points">' +
        '<li><b>총운</b> — ' + yr + ' ' + esc(yp.nameKo) + '년 기운과 핵심 키워드 3</li>' +
        '<li><b>상·하반기 요약</b> — 순조로운 달 · 조심할 달을 한눈에</li>' +
        '<li><b>심화 리포트(오픈 예정)</b> — 월별 풀버전 · 소장용 PDF</li>' +
      '</ul>' +
      '<button type="button" class="primary cr-empty-btn" data-ny="input">사주 입력하러 가기 →</button>' +
      '<p class="cr-disclaimer">※ 신년운세는 정통 명리 규칙(십신·합충·오행)을 바탕으로 풀어 쓴 참고 해설입니다 — 단정적 예언이 아닙니다.</p>' +
      '</section>';
    var list = loadPersons();
    if (list.length) {
      html += '<section class="card cr-empty-saved"><div class="card-head"><h2>저장한 사주에서 바로 보기</h2><span class="head-note">한 번 눌러 신년운세</span></div>' +
        '<div class="cr-saved-list">' + list.slice(0, 10).map(function (r) {
          return '<button type="button" class="cr-saved-btn" data-nypick="' + esc(r.id) + '" aria-label="' + esc(r.name || '이름 없음') + ' 명식으로 신년운세 보기">' +
            '<b>' + esc(r.name || '이름 없음') + '</b><small>' + (r.gender === 'F' ? '여' : '남') + ' · ' + esc(r.y) + '년생</small></button>';
        }).join('') + '</div></section>';
    }
    return html;
  }
  function newYearHtml(ch, yr, yp) {
    var ny = G.buildNewYear(ch, yr);
    var nm = (ch.input && ch.input.name) ? ch.input.name : '내 사주';
    var html = '';
    html += '<section class="card ny-hero ny-v290" id="ny-hero">' +
      '<div class="ny-head"><span class="ny-year">' + yr + '</span><b class="ny-name">' + esc(ny.nameKo) + '(' + esc(ny.name) + ')년</b>' +
      '<span class="ny-gods">' + esc(nm) + ' · 일간 ' + G.STEMS[ch.dayMaster] + ' 기준</span></div>' +
      '<div class="ny-hero-chips"><span class="ny-chip">천간 ' + esc(ny.stemCharElem) + ' · ' + esc(ny.stemGod) + '</span>' +
        '<span class="ny-chip">지지 ' + esc(ny.branchCharElem) + ' · ' + esc(ny.branchGod) + '</span></div>' +
      '<div class="rd-keywords">' + ny.keywords.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div>' +
      '<p class="ny-summary" id="ny-summary">' + esc(ny.summary) + '</p>' +
      '<div class="ny-hero-actions">' +
        '<button type="button" class="ghost small" data-ny="change">다른 사주 입력</button>' +
        '<button type="button" class="ghost small" data-ny="manse">만세력 보기 →</button>' +
      '</div>' + nyQuickHtml(ch) + '</section>';

    html += '<section class="card rd-sec ny-sec-v290" id="ny-halves"><div class="card-head"><h2>상·하반기 요약</h2><span class="head-note">무료 요약 · 월별 흐름 태그</span></div>' +
      '<div class="ny-half-list">' + ny.halves.map(function (h) {
        return '<div class="ny-half" data-half="' + h.key + '"><div class="ny-half-head"><b>' + h.label + '</b><small>' + esc(h.range) + '</small></div>' +
          '<p>' + esc(h.text) + '</p></div>';
      }).join('') + '</div>' +
      '<div class="ny-mini-months" role="group" aria-label="월별 흐름 한눈에">' + ny.months.map(function (m) {
        return '<span class="ny-mm ' + m.tagKey + '" data-ny-mm="' + m.monthNum + '"><b>' + m.monthNum + '월</b><i>' + m.tag + '</i></span>';
      }).join('') + '</div>' +
      '<p class="ny-msum">' + esc(ny.monthSummary) + '</p>' +
      '<p class="ny-mini-note">달별 상세 해설은 아래 <b>심화 리포트</b>(오픈 예정)에서 만나 보세요.</p></section>';

    /* 수익원 1 자리 — 심화 리포트 (월별 풀버전 · 소장용 PDF) · 실제 결제는 아직 미연동 → '오픈 예정' */
    html += '<section class="card rd-sec ny-report" id="ny-report">' +
      '<div class="card-head"><h2>심화 리포트</h2><span class="badge soon">오픈 예정</span></div>' +
      '<p class="ny-report-lead">무료 요약보다 더 깊게 — 아래 리포트는 정식 출시 후 열립니다.</p>' +
      '<div class="ny-report-item" data-ny-item="monthly"><div class="nyr-txt"><b>' + yr + '년 월별 풀버전</b><span>12개월 상세 해설 · 실천 가이드</span></div>' +
        '<em>1,900원</em><button type="button" class="ghost small ny-report-btn" data-ny="report">오픈 예정</button></div>' +
      '<div class="ny-report-item" data-ny-item="pdf"><div class="nyr-txt"><b>소장용 PDF</b><span>표지 · 총운 · 상·하반기 · 월별 요약</span></div>' +
        '<em>4,900원</em><button type="button" class="ghost small ny-report-btn" data-ny="report">오픈 예정</button></div>' +
      '<p class="ny-report-note">지금은 결제가 연결되지 않아요 — 버튼을 눌러도 금액이 청구되지 않습니다. 결제는 정식 출시 후 Google Play로 열립니다.</p>' +
      '</section>';

    /* AI 상담 연결 — 첫 2회 무료 맛보기 */
    html += '<section class="card ny-ai"><div class="ny-ai-top"><img src="./icons/characters/cheongdam.jpg" alt="" width="44" height="44">' +
      '<div><b>' + yr + '년 운세, 청담 도사에게 더 물어보기</b><p>AI 상담은 첫 2회 무료 맛보기 — 그 뒤엔 광고 1편 또는 복채 패스.</p></div></div>' +
      '<button type="button" class="primary ny-ai-btn" data-ny="ai">청담 도사에게 ' + yr + '년 운세 물어보기 →</button></section>';

    html += '<section class="card rd-note">' +
      '<p class="rd-disclaimer">' + esc(ny.disclaimer) + '</p>' +
      '<div class="rd-actions"><button type="button" class="primary" data-rd="reading">내 사주풀이 보기 →</button>' +
      '<button type="button" class="ghost" data-go="guide">앱 안내 · PRO 보기 →</button></div>' +
      '<p class="ny-consult"><button type="button" class="link-btn" data-ext="youtube.com/@go_dam">고담풍수 · 1:1 실제 상담 보기 ↗</button></p>' +
      '</section>';
    return html;
  }
  function renderNewYearScreen() {
    var host = $('#newyear-body');
    if (!host) return;
    var info = newYearInfo();
    var title = $('#ny-title');
    if (title) title.textContent = info.year + '년 신년운세';
    var tb = $('#ny-top-change'), sp = $('#ny-top-spacer');
    if (state.rdChart) {
      if (tb) tb.hidden = false;
      if (sp) sp.hidden = true;
      host.innerHTML = newYearHtml(state.rdChart, info.year, info.pillar);
    } else {
      if (tb) tb.hidden = true;
      if (sp) sp.hidden = false;
      host.innerHTML = newYearEmptyHtml(info.year, info.pillar);
    }
    window.scrollTo(0, 0);
  }
  function pickNewYear(id) {
    var rec = null;
    loadPersons().forEach(function (x) { if (x.id === id) rec = x; });
    if (!rec) return;
    var ok = computeReading({ name: rec.name || '', gender: rec.gender === 'F' ? 'F' : 'M', cal: rec.cal || 'solar',
      y: rec.y, m: rec.m, d: rec.d, hourKey: rec.hourKey || 'none', trueSolar: !!rec.trueSolar, jaSi: rec.jaSi === 'jo' ? 'jo' : 'ya' });
    if (ok) { renderNewYearScreen(); toast('「' + (rec.name || '이름 없음') + '」 명식으로 바꿨습니다'); }
  }
  function newYearAction(act) {
    if (act === 'input' || act === 'change') {
      renderRdSavedOptions();
      if (state.rdChart) writeReadingForm(state.rdChart.input);
      if (act === 'change') { rdName.value = ''; rdSaved.value = ''; state.rdRecordId = null; state.rdMemo = ''; }
      showReadingError('');
      state.careerIntent = false; state.aiIntent = false; state.aiPendingChar = null;
      state.rdForceInput = true;
      go('reading');
      return;
    }
    if (act === 'report') { toast('심화 리포트는 오픈 예정이에요 — 지금은 결제가 없어 금액이 청구되지 않습니다'); return; }
    if (act === 'ai') { state.rdForceInput = false; goAiChar('cheongdam'); return; }
    if (act === 'manse' && state.rdChart) { readingAction('manse'); return; }
  }

  /* ══════════════════════════════ 손없는 날 (v2.9.0) ══════════════════════════════
     · 음력 일자 끝자리 9·0(9·10·19·20·29·30일) = 손없는 날 — 월 달력에서 자동으로 찾아 보여 준다
     · 길일 정보는 G.monthTaekil(클린 코어 · 오프라인 · 결정적 0원) */
  function sonMonthRange(y, m) {
    return (y > 1900 || (y === 1900 && m > 1)) && (y < 2050 || (y === 2050 && m < 12));
  }
  function renderSonScreen() {
    var host = $('#son-body');
    if (!host) return;
    var y = state.son.y, m = state.son.m;
    var cal, tks;
    try { cal = G.monthCalendar(y, m); tks = G.monthTaekil(y, m); }
    catch (e) { host.innerHTML = '<div class="card"><p class="dim">이 달은 지원 범위(1900~2050년) 밖이에요.</p></div>'; return; }
    var mid = G.monthLuckForDate(y, m, 15, 12, 0);
    var tkMap = {};
    tks.forEach(function (t) { tkMap[t.d] = t; });
    var sonDays = tks.filter(function (t) { return t.sonEomneun; });
    var isThis = (y === NOW_YEAR && m === NOW_MONTH);

    var prevM = G.shiftMonth(y, m, -1), nextM = G.shiftMonth(y, m, 1);
    var canPrev = sonMonthRange(prevM.y, prevM.m), canNext = sonMonthRange(nextM.y, nextM.m);

    var html = '<section class="card sk-hero"><div class="sk-hero-top"><span class="sk-hero-badge">손없는 날</span>' +
      '<span class="sk-hero-sub">음력 9·0일 자동 달력</span></div>' +
      '<p class="sk-hero-desc">음력 날짜 끝자리가 <b>9나 0</b>인 날(9·10·19·20·29·30일)은 전통적으로 <b>손이 없는 날</b>이라 하여 이사를 꺼렸습니다. 이 달의 손없는 날을 달력에서 바로 보여 드려요.</p></section>';

    html += '<div class="card sk-cal-card">' +
      '<div class="cal-head"><button type="button" class="nav-btn" data-sonm="-1" aria-label="이전 달"' + (canPrev ? '' : ' disabled') + '>‹</button>' +
      '<div class="cal-title"><b>' + y + '년 <i>(' + mid.yearPillar.name + ')</i> ' + m + '월 <i>(' + mid.monthPillar.name + ')</i></b>' +
      '<span id="son-sub">손없는 날 ' + sonDays.length + '일 · 음력 9·0일</span></div>' +
      '<button type="button" class="nav-btn" data-sonm="1" aria-label="다음 달"' + (canNext ? '' : ' disabled') + '>›</button></div>' +
      '<div class="cal-week" aria-hidden="true"><span class="sun">일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span class="sat">토</span></div>' +
      '<div class="cal-grid sk-grid" id="son-grid">';
    for (var b = 0; b < cal.firstWeekday; b++) html += '<div class="cal-cell blank" aria-hidden="true"></div>';
    cal.days.forEach(function (dd) {
      var tk = tkMap[dd.d];
      var son = !!(tk && tk.sonEomneun);
      var isToday = (y === NOW_YEAR && m === NOW_MONTH && dd.d === NOW_DAY);
      var cls = ['cal-cell', 'sk-cell'];
      if (dd.weekday === 0) cls.push('sun');
      if (dd.weekday === 6) cls.push('sat');
      if (isToday) cls.push('today');
      if (son) cls.push('son-hit');
      else cls.push('son-dim');
      var lunTxt = dd.lunar.d === 1 ? ((dd.lunar.leap ? '윤' : '') + dd.lunar.m + '월') : String(dd.lunar.d);
      html += '<div class="' + cls.join(' ') + '" data-sonday="' + dd.d + '" role="listitem" aria-label="' + y + '년 ' + m + '월 ' + dd.d + '일 음력 ' + dd.lunar.m + '월 ' + dd.lunar.d + '일' + (son ? ' 손없는 날' : '') + '">' +
        '<span class="dnum">' + dd.d + '</span><span class="lun">' + lunTxt + '</span>' +
        (son ? '<span class="son-dot" aria-hidden="true"></span>' : '') + '</div>';
    });
    html += '</div>' +
      (isThis ? '' : '<button type="button" class="ghost small wide" data-sonnow="1">이번 달로 돌아가기</button>') +
      '<p class="sk-legend"><span class="son-dot" aria-hidden="true"></span> 손없는 날 (음력 9·10·19·20·29·30일)</p></div>';

    html += '<section class="card sk-list-card" id="son-list"><div class="card-head"><h2>' + m + '월 손없는 날</h2><span class="head-note">' + sonDays.length + '일 · 이사 기운 함께 보기</span></div>';
    if (!sonDays.length) {
      html += '<p class="dim">이 달에는 손없는 날이 없습니다.</p>';
    } else {
      html += '<div class="sk-list">' + sonDays.map(function (t) {
        var mv = t.items.move;
        var gcls = mv.grade === 'good' ? 'good' : (mv.grade === 'caution' ? 'caution' : 'normal');
        var wd = G.WEEK_KO[t.weekday];
        var isTd = (y === NOW_YEAR && m === NOW_MONTH && t.d === NOW_DAY);
        return '<div class="sk-row ' + gcls + (isTd ? ' today' : '') + '" data-sonday-row="' + t.d + '">' +
          '<div class="sk-row-date"><b>' + m + '월 ' + t.d + '일</b><small>(' + wd + ')' + (isTd ? ' · 오늘' : '') + '</small></div>' +
          '<div class="sk-row-body"><span class="sk-lunar">음력 ' + (t.lunar.leap ? '윤' : '') + t.lunar.m + '월 ' + t.lunar.d + '일 · ' + esc(t.ganji.nameKo) + '일</span>' +
          '<p>' + esc(mv.reason) + '</p></div>' +
          '<span class="sk-grade ' + gcls + '">이사 ' + esc(mv.gradeText) + '</span></div>';
      }).join('') + '</div>';
    }
    html += '<button type="button" class="primary wide sk-to-taekil" data-go="taekil">이사·택일 길일 추천 보기 →</button></section>';

    html += '<p class="quiet-note dim">손없는 날은 음력 일자 끝자리 9·0을 기준으로 계산합니다. 길일 등급(이사 추천/보통/조심)은 전통 택일 규칙(12신·월건 관계·귀인일)을 오프라인으로 계산한 참고 안내이며, 단정적 예언이 아닙니다.</p>';
    host.innerHTML = html;
    window.scrollTo(0, 0);
  }

  /* ══════════════════════════════ 이사·택일 길일 추천 (v2.9.0) ══════════════════════════════
     · 기본 무료 뷰: 이번 달 + 다음 달 · 주제 [이사 | 계약 | 미팅]
     · '1년 길일 전체 보기'는 정식 출시 후 광고 1편으로 열리는 확장 기능(지금은 안내만) */
  var TAEKIL_CATS = [
    { key: 'move', label: '이사' },
    { key: 'contract', label: '계약' },
    { key: 'meeting', label: '미팅' }
  ];
  function taekilAllowedMonths() {
    var a = { y: NOW_YEAR, m: NOW_MONTH };
    var b = G.shiftMonth(NOW_YEAR, NOW_MONTH, 1);
    return [a, b];
  }
  function taekilMonthAllowed(y, m) {
    return taekilAllowedMonths().some(function (x) { return x.y === y && x.m === m; });
  }
  function renderTaekilScreen() {
    var host = $('#taekil-body');
    if (!host) return;
    var allowed = taekilAllowedMonths();
    if (!taekilMonthAllowed(state.taekil.y, state.taekil.m)) state.taekil = { y: NOW_YEAR, m: NOW_MONTH, cat: state.taekil.cat };
    var y = state.taekil.y, m = state.taekil.m, cat = state.taekil.cat;
    var catDef = TAEKIL_CATS.filter(function (c) { return c.key === cat; })[0] || TAEKIL_CATS[0];
    cat = catDef.key;
    var tks;
    try { tks = G.monthTaekil(y, m); } catch (e) { host.innerHTML = '<div class="card"><p class="dim">이 달은 지원 범위 밖이에요.</p></div>'; return; }
    var mid = G.monthLuckForDate(y, m, 15, 12, 0);
    var recs = tks.filter(function (t) { return t.items[cat].grade === 'good'; });
    var isThisMonth = (y === NOW_YEAR && m === NOW_MONTH);
    var upcoming = isThisMonth ? recs.filter(function (t) { return t.d >= NOW_DAY; }) : recs;
    var nearest = upcoming.length ? upcoming[0] : null;

    var html = '<section class="card tk2-hero"><div class="tk2-hero-top"><span class="tk2-hero-badge">이사 · 택일</span><span class="tk2-hero-sub">길일 추천 · 외부 API 0원</span></div>' +
      '<p class="tk2-hero-desc">전통 택일 규칙(<b>12신 · 월건 관계 · 귀인일 · 손없는 날</b>)으로 그 달의 좋은 날을 골라 드려요. 기본 추천은 무료입니다.</p></section>';

    // 월 선택: 이번 달 · 다음 달만 (무료 기본 뷰)
    html += '<div class="tk2-month" role="group" aria-label="보고 싶은 달">' + allowed.map(function (x) {
      var on = (x.y === y && x.m === m);
      var lab = (x.y === NOW_YEAR && x.m === NOW_MONTH) ? '이번 달' : '다음 달';
      return '<button type="button" class="tk2-mbtn' + (on ? ' active' : '') + '" data-tkm="' + x.y + '-' + x.m + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + lab + ' <small>' + x.m + '월</small></button>';
    }).join('') + '</div>';

    html += '<div class="card tk2-card">' +
      '<div class="cal-head"><span class="tb-spacer"></span><div class="cal-title"><b>' + y + '년 <i>(' + mid.yearPillar.name + ')</i> ' + m + '월 <i>(' + mid.monthPillar.name + ')</i></b></div><span class="tb-spacer"></span></div>' +
      '<div class="tk2-cats" role="group" aria-label="택일 종류">' + TAEKIL_CATS.map(function (c) {
        var on = c.key === cat;
        return '<button type="button" class="tk2-cat' + (on ? ' active' : '') + '" data-tkcat="' + c.key + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + c.label + '</button>';
      }).join('') + '</div>';

    if (nearest) {
      var mv0 = nearest.items[cat];
      html += '<div class="tk2-nearest" id="tk2-nearest"><span class="tk2-nearest-lab">' + catDef.label + ' 가장 가까운 추천일</span>' +
        '<b>' + nearest.m + '월 ' + nearest.d + '일 (' + G.WEEK_KO[nearest.weekday] + ')</b>' +
        '<small>음력 ' + (nearest.lunar.leap ? '윤' : '') + nearest.lunar.m + '월 ' + nearest.lunar.d + '일 · ' + esc(nearest.ganji.nameKo) + '일</small>' +
        '<p>' + esc(mv0.reason) + '</p></div>';
    }

    html += '<div class="card-head"><h2>' + m + '월 ' + catDef.label + ' 추천일</h2><span class="head-note">' + recs.length + '일 · 추천 등급</span></div>';
    if (!recs.length) {
      html += '<p class="dim tk2-empty">이 달에는 ' + catDef.label + ' 추천일이 없어요. ' + (allowed.length > 1 ? '다음 달을 확인해 보세요.' : '') + '</p>';
    } else {
      html += '<div class="tk2-list" id="tk2-list">' + recs.map(function (t) {
        var it = t.items[cat];
        var wd = G.WEEK_KO[t.weekday];
        var isTd = (y === NOW_YEAR && m === NOW_MONTH && t.d === NOW_DAY);
        var badgeHtml = t.badges.filter(function (b) { return b.key !== cat; }).map(function (b) {
          var bc = b.label === '손없는날' ? 'son' : (b.label.indexOf('추천') >= 0 ? 'good' : 'caution');
          return '<span class="tk2-badge ' + bc + '">' + esc(b.label) + '</span>';
        }).join('');
        return '<div class="tk2-row' + (isTd ? ' today' : '') + '" data-tkday="' + t.d + '">' +
          '<div class="tk2-date"><b>' + t.d + '일</b><small>(' + wd + ')' + (isTd ? ' 오늘' : '') + '</small></div>' +
          '<div class="tk2-body"><div class="tk2-tags"><span class="tk2-badge good">' + esc(it.gradeText) + '</span>' + badgeHtml +
            '<span class="tk2-gj">' + esc(t.ganji.nameKo) + '일 · 12신 ' + esc(t.twelve.label) + '</span></div>' +
            '<p>' + esc(it.reason) + '</p></div></div>';
      }).join('') + '</div>';
    }
    html += '</div>';

    /* 수익원 2 자리 — 1년 길일 전체 보기 (광고 1편으로 열기 · 출시 후 연동) */
    html += '<section class="card ad-ext-card" id="tk2-ext">' +
      '<div class="ad-ext-head"><h3>1년 길일 전체 보기 <span class="ad-soon">광고 1편으로 열기 (출시 후 연동)</span></h3>' +
      '<p>앞으로 12개월 이사·계약·미팅 추천일을 한 번에 보는 확장 기능이에요. 지금은 이번 달·다음 달 기본 추천을 무료로 볼 수 있어요.</p></div>' +
      '<button type="button" class="ghost small ad-ext-btn" data-adext="taekil-year">광고 1편으로 열기 (출시 후 연동)</button>' +
      '<p class="ad-ext-note">지금은 광고 연동 전이라 버튼을 눌러도 광고가 나오지 않아요.</p></section>';

    html += '<p class="quiet-note dim">길일 등급은 12신(建除十二神) · 월건과 일지의 관계(삼합·육합·충·형·파·해) · 일진 오행 · 천을·문창귀인일 · 손없는 날을 점수로 합산한 참고 안내입니다. 큰 계약·이사는 현실 일정과 함께 판단하세요.</p>';
    host.innerHTML = html;
    window.scrollTo(0, 0);
  }

  /* 광고 1편으로 열기 자리(수익원 2) — 아직 광고 연동 전이라 안내만 띄운다(흐름을 막지 않음) */
  function adExtNotice(kind) {
    var names = { 'taekil-year': '1년 길일 전체 보기', 'tarot-precise': '3카드 정밀 배열', 'tarot-mind': '속마음 추가 카드', 'compat-multi': '3~4인 다인 궁합' };
    toast((names[kind] || '확장 기능') + ' — 정식 출시 후 광고 1편으로 열립니다. 지금은 광고·결제 없이 기본 보기를 무료로 이용해 주세요.');
  }

  /* ══════════════════════════════ 내 사주풀이 (v2.1) ══════════════════════════════ */
  var rdName = $('#r-name'), rdYear = $('#r-year'), rdMonth = $('#r-month'), rdDay = $('#r-day');
  var rdHour = $('#r-hour'), rdTrue = $('#r-truesolar'), rdSaved = $('#r-saved');
  var rdForm = $('#reading-form'), rdErr = $('#r-err');

  function calLabel2(cal) { return cal === 'solar' ? '양력' : (cal === 'lunarLeap' ? '음력 윤달' : '음력'); }
  function initReadingSelects() {
    var years = [];
    for (var y = 1900; y <= 2050; y++) years.push({ v: y, t: y + '년' });
    fillSelect(rdYear, years, 1990);
    var months = [];
    for (var m = 1; m <= 12; m++) months.push({ v: m, t: m + '월' });
    fillSelect(rdMonth, months, 1);
    fillSelect(rdHour, G.HOUR_OPTIONS.map(function (o) { return { v: o.key, t: o.label }; }), 'o');
    refreshReadingDays();
  }
  function refreshReadingDays() {
    var y = +rdYear.value, m = +rdMonth.value, max;
    if (state.rd.cal === 'solar') max = new Date(y, m, 0).getDate();
    else {
      var leap = state.rd.cal === 'lunarLeap';
      max = 30;
      try {
        if (!leap || G.lunarLeapMonth(y) === m) max = G.lunarMonthDays(y, m, leap);
      } catch (e) { max = 30; }
    }
    var cur = +rdDay.value || 1;
    if (cur > max) cur = max;
    var arr = [];
    for (var d = 1; d <= max; d++) arr.push({ v: d, t: d + '일' });
    fillSelect(rdDay, arr, cur);
  }
  function readReadingForm() {
    return {
      name: rdName.value.trim(), gender: state.rd.gender, cal: state.rd.cal,
      y: +rdYear.value, m: +rdMonth.value, d: +rdDay.value,
      hourKey: rdHour.value, trueSolar: rdTrue.checked, jaSi: state.rd.jaSi
    };
  }
  function writeReadingForm(inp) {
    rdName.value = inp.name || '';
    state.rd.gender = inp.gender === 'F' ? 'F' : 'M';
    $$('.seg-btn[data-rgender]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-rgender') === state.rd.gender); });
    state.rd.cal = (inp.cal === 'lunar' || inp.cal === 'lunarLeap') ? inp.cal : 'solar';
    $$('.seg-btn[data-rcal]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-rcal') === state.rd.cal); });
    state.rd.jaSi = inp.jaSi === 'jo' ? 'jo' : 'ya';
    $$('.seg-btn[data-rjasi]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-rjasi') === state.rd.jaSi); });
    $('#lb-r-birth-kind').textContent = calLabel2(state.rd.cal);
    rdYear.value = String(inp.y); rdMonth.value = String(inp.m);
    refreshReadingDays();
    rdDay.value = String(inp.d);
    rdHour.value = inp.hourKey || 'o';
    rdTrue.checked = !!inp.trueSolar;
    $('#r-ja-choice').hidden = rdHour.value !== 'ja1';
  }
  function renderRdSavedOptions() {
    var list = loadPersons();
    var opts = [{ v: '', t: list.length ? '— 직접 입력 —' : '— 저장된 명식 없음 (직접 입력) —' }];
    list.forEach(function (r) { opts.push({ v: r.id, t: (r.name || '이름 없음') + ' · ' + recSummary(r) }); });
    fillSelect(rdSaved, opts, '');
  }
  /* v2.3.5: 결과 화면일 때만 상단 바 오른쪽 「다른 사주」 버튼을 보인다(입력 화면에서는 숨김) */
  function setReadingChrome(isResult) {
    var tb = $('#rd-top-change'), sp = $('#rd-top-spacer');
    if (tb) tb.hidden = !isResult;
    if (sp) sp.hidden = !!isResult;
  }
  function showReadingInput() {
    $('#reading-input').hidden = false;
    $('#reading-result').hidden = true;
    setReadingChrome(false);
    window.scrollTo(0, 0);
  }
  function setReadingNote(text) {
    var note = $('#rd-change-note');
    if (!note) return;
    if (text) { note.innerHTML = text; note.hidden = false; }
    else { note.hidden = true; }
  }
  var RD_NOTE_CHANGE = '다른 사주를 넣어 주세요 — 바꿀 곳을 고르고 <b>사주풀이 보기</b>를 누르면 바로 새 풀이가 열립니다. 저장해 둔 명식은 맨 위에서 고를 수 있습니다.';
  /* v2.9.2: AI 캐릭터 상담은 독립 화면(#screen-ai) — 사주가 없을 때 고른 캐릭터를 기억해 두고 입력으로 안내 */
  function rdAiPendingNote(charId) {
    var c = AI.get(charId);
    var nm = c ? c.name : 'AI 캐릭터';
    return '「' + esc(nm) + '」와 이야기하려면 사주를 넣어 주세요 — 아래에 사주를 넣고 <b>사주풀이 보기</b>를 누르면 <b>' + esc(nm) + '</b>와의 AI 상담 대화가 바로 열립니다.';
  }
  var RD_NOTE_AI = '다른 사주를 넣어 주세요 — 바꿀 곳을 고르고 <b>사주풀이 보기</b>를 누르면 새 사주로 <b>AI 캐릭터 상담</b>이 바로 열립니다.';
  var RD_NOTE_CAREER = '사주로 보는 MBTI·진로 · 연애·이상형을 보려면 사주를 넣어 주세요 — 아래에 사주를 넣고 <b>사주풀이 보기</b>를 누르면 <b>사주 MBTI 16유형 · 성향 · 진로</b> · <b>연애 · 이상형</b> 결과가 바로 열립니다.';
  function renderReadingScreen() {
    renderRdSavedOptions();
    if (state.rdChart && !state.rdForceInput) {
      $('#reading-input').hidden = true;
      $('#reading-result').hidden = false;
      setReadingChrome(true);
      renderReading(state.rdChart);
    } else {
      if (state.careerIntent) setReadingNote(RD_NOTE_CAREER);
      else if (state.aiPendingChar) setReadingNote(rdAiPendingNote(state.aiPendingChar));
      else if (state.aiIntent) setReadingNote(RD_NOTE_AI);
      else setReadingNote('');
      showReadingInput();
    }
  }
  function showReadingError(msg) {
    if (!msg) { rdErr.hidden = true; rdErr.textContent = ''; return; }
    rdErr.textContent = msg; rdErr.hidden = false;
  }
  /* v2.3.5: 입력값 → 새 명식 풀이로 바로 교체(입력 폼 제출 · 저장 명식 칩 공용).
     세 탭(기본 풀이 · 2027 정미년 · 나의 귀인) 모두 새 명식으로 다시 그려진다.
     v2.9.2: 사주 없이 고른 캐릭터(aiPendingChar)가 있으면 그 캐릭터와의 AI 상담 대화(#screen-ai)로 직행,
     AI 화면의 「다른 사주」(aiIntent)로 들어온 경우에는 새 사주로 AI 캐릭터 상담 갤러리를 연다. */
  function computeReading(inp) {
    var ch;
    try { ch = G.computeChart(inp); }
    catch (err) { showReadingError(err && err.message ? err.message : '입력을 확인해 주세요.'); return false; }
    showReadingError('');
    var prevChart = state.rdChart;
    var wantCareer = state.careerIntent;   /* 홈·진로 화면 → 입력 → 진로 화면으로 바로 복귀 */
    var wantAi = state.aiIntent;           /* AI 캐릭터 상담 「다른 사주」 → 입력 → AI 화면으로 복귀 */
    var pendingChar = state.aiPendingChar; /* 사주 없이 고른 캐릭터 → 입력 후 그 캐릭터 대화로 */
    state.rdChart = ch;
    setLogoutCleared(false);   /* v3.1.4: 사용자가 직접 사주를 입력·선택 → 로그아웃 초기화 해제(평소 자동 대표 복귀) */
    state.careerChart = null; state.careerResult = null;
    state.careerLoveChart = null; state.careerLoveResult = null;
    state.careerIntent = false; state.rdForceInput = false;
    state.aiIntent = false; state.aiPendingChar = null;
    state.rdTab = 'basic';
    if (prevChart !== ch) {
      state.ai.view = 'gallery'; state.ai.charId = null; state.ai.ui = {}; state.ai.animate = false;
    }
    state.rdRecordId = null; state.rdMemo = ''; state.rdSavedName = '';
    var k = identityKey({ name: inp.name, gender: ch.gender, cal: ch.cal, y: inp.y, m: inp.m, d: inp.d, hourKey: inp.hourKey, trueSolar: inp.trueSolar, jaSi: inp.jaSi });
    loadPersons().forEach(function (x) { if (identityKey(x) === k) { state.rdRecordId = x.id; state.rdMemo = x.memo || ''; } });
    setReadingNote('');
    if (wantCareer) { go('career'); return true; }
    if (pendingChar && AI.get(pendingChar)) {
      state.ai.view = 'chat'; state.ai.charId = pendingChar; state.ai.ui = {}; state.ai.animate = true;
      go('ai');
      return true;
    }
    if (wantAi) {
      state.ai.view = 'gallery'; state.ai.charId = null; state.ai.ui = {};
      go('ai');
      return true;
    }
    $('#reading-input').hidden = true;
    $('#reading-result').hidden = false;
    setReadingChrome(true);
    renderReading(ch);
    window.scrollTo(0, 0);
    return true;
  }
  function submitReading() {
    return computeReading(readReadingForm());
  }
  /* v3.0.7: 저장된 명식에서 불러온 이름을 그대로 두고 「사주풀이 보기」를 누른 경우는 기존 조회로 보고 통과 */
  function validateReadingName(raw) {
    var v = validatePersonName(raw);
    if (v.ok) return v;
    var picked = String(state.rdSavedName || '');
    if (picked && v.name === picked) return { ok: true, name: v.name, code: 'saved', msg: '' };
    return v;
  }
  /* v2.3.5: 머리 카드 아래 「저장 명식」 바로 전환 칩 — 지금 본 명식과 다른 저장 명식을 한 번에 바꿔 본다 */
  function readingQuickHtml(ch) {
    var list = loadPersons();
    if (!list.length) return '';
    var curKey = identityKey({ name: ch.input.name || '', gender: ch.gender, cal: ch.cal, y: ch.input.y, m: ch.input.m, d: ch.input.d,
      hourKey: ch.input.hourKey || 'none', trueSolar: !!ch.input.trueSolar, jaSi: ch.input.jaSi === 'jo' ? 'jo' : 'ya' });
    var others = list.filter(function (r) { return identityKey(r) !== curKey; });
    if (!others.length) return '';
    return '<div class="rd-quick" role="group" aria-label="저장 명식 바로 보기"><span class="rd-quick-lab">저장 명식</span>' +
      others.slice(0, 8).map(function (r) {
        return '<button type="button" class="rd-quick-chip" data-rdpick="' + esc(r.id) + '" aria-label="' + esc(r.name || '이름 없음') + ' 명식으로 보기">' +
          '<b>' + esc(r.name || '이름 없음') + '</b><small>' + (r.gender === 'F' ? '여' : '남') + ' · ' + esc(r.y) + '년생</small></button>';
      }).join('') + '</div>';
  }
  function pickReading(id) {
    var rec = null;
    loadPersons().forEach(function (x) { if (x.id === id) rec = x; });
    if (!rec) return;
    var ok = computeReading({ name: rec.name || '', gender: rec.gender === 'F' ? 'F' : 'M', cal: rec.cal || 'solar',
      y: rec.y, m: rec.m, d: rec.d, hourKey: rec.hourKey || 'none', trueSolar: !!rec.trueSolar, jaSi: rec.jaSi === 'jo' ? 'jo' : 'ya' });
    if (ok) toast('「' + (rec.name || '이름 없음') + '」 명식으로 바꿨습니다');
  }
  /* v2.3.4: 내 사주풀이 머리의 사주원명 — 만세력 원국과 같은 세로 기둥 표(우→좌 시주|일주|월주|년주)
     각 열: 라벨(시주 時柱) → 천간 십신 → 천간 배지(오행 5색) → 지지 배지(오행 5색) → 지지 십신 → 지장간.
     일주 열은 만세력과 같은 둥근 모서리 형광 골드 테두리(.wg-day-hl)로 강조한다. */
  function readingWongukHtml(ch) {
    var order = ['hour', 'day', 'month', 'year'];
    return '<div class="wg-box rd-wg" role="group" aria-label="사주원명 사주기둥">' +
      '<div class="rd-wg-grid">' + order.map(function (k) {
        var q = ch.pillars[k];
        var stemGod = k === 'day' ? '<span class="gdb dm">일간<em>我</em></span>'
          : (q.stem < 0 ? '<span class="gdb blank">—</span>' : '<span class="gdb">' + esc(q.stemGod) + '</span>');
        var stem = q.stem < 0 ? '<span class="ch2 blank">—</span>'
          : '<span class="ch2 ' + G.ELEM_CLASS[q.stemElem] + (k === 'day' ? ' day' : '') + '">' + G.STEMS[q.stem] + '</span>';
        var branch = q.branch < 0 ? '<span class="ch2 blank">—</span>'
          : '<span class="ch2 ' + G.ELEM_CLASS[q.branchElem] + '">' + G.BRANCHES[q.branch] + '</span>';
        var branchGod = q.branch < 0 ? '<span class="gdb blank">—</span>' : '<span class="gdb">' + esc(q.branchGod) + '</span>';
        var jg = q.branch < 0 ? '<span class="rd-jg jg0">—</span>'
          : '<span class="rd-jg" title="지장간">' + G.janganInfo(q.branch, ch.dayMaster).map(function (x) { return x.char; }).join('') + '</span>';
        return '<div class="rd-col' + (k === 'day' ? ' day' : '') + '" data-pk="' + k + '">' +
          '<div class="rd-col-head">' + q.label + '<small>' + q.hanja + '</small></div>' +
          '<div class="rd-col-body">' + stemGod + stem + branch + branchGod + jg + '</div></div>';
      }).join('') + '</div>' +
      '<span class="wg-day-hl" aria-hidden="true"></span></div>';
  }
  function renderReading(ch) {
    var rd = G.buildReading(ch, { nowYear: NOW_YEAR });
    var core = rd.core, el = rd.elements, tg = rd.tenGods, fo = rd.fortune;
    var nm = ch.input.name || '이름 없음';
    var html = '';

    /* 머리: 명식 요약 — v2.3.4 사주원명을 만세력과 같은 우→좌(시주|일주|월주|년주) 세로 기둥 표로
       v2.3.5: 머리 카드 오른쪽에 「다른 사주 입력」 버튼 · 아래 「저장 명식」 바로 전환 칩 */
    html += '<section class="card rd-hero">' +
      '<div class="rd-hero-top"><b class="rd-name">' + esc(nm) + '</b>' +
      '<span class="ib-badge">' + (ch.gender === 'M' ? '남' : '여') + '</span>' +
      '<span class="ib-zodiac">' + esc(ch.zodiac) + '</span>' +
      '<button type="button" class="rd-change" data-rd="change" aria-label="다른 사주 입력">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>다른 사주 입력</button></div>' +
      '<p class="rd-birth">양력 ' + G.fmtDate(ch.solar) + ' (' + G.WEEK_KO[G.weekday(ch.solarJDN)] + ') · 음력 ' + esc(ch.lunarText) +
      ' · ' + esc(ch.hourUnknown ? '시각 모름' : ch.hourOpt.short + ' ' + ch.clock) + '</p>' +
      readingWongukHtml(ch) +
      '<p class="rd-dm">일간 <b>' + core.hanja + '</b> <span>' + esc(core.nature) + '</span></p>' +
      readingQuickHtml(ch) + '</section>';

    /* ① 핵심 요약 */
    html += '<section class="card rd-sec" id="rd-core"><div class="card-head"><h2>① 핵심 요약 — 일간(日干)</h2><span class="head-note">나를 뜻하는 기운</span></div>' +
      '<div class="rd-keywords">' + core.keywords.map(function (k) { return '<span>' + k + '</span>'; }).join('') + '</div>' +
      '<p class="rd-lead">' + esc(core.image) + '을 상징합니다.</p>' +
      '<div class="rd-row"><b>성격</b><p>' + esc(core.personality) + '</p></div>' +
      '<div class="rd-row"><b>장점</b><p>' + esc(core.strength) + '</p></div>' +
      '<div class="rd-row"><b>주의</b><p>' + esc(core.caution) + '</p></div>' +
      (core.gyeok ? '<p class="rd-small">월지 십신은 ' + esc(core.monthGod) + ' — ' + esc(core.gyeok) + '으로 봅니다.</p>' : '') +
      '</section>';

    /* ② 오행 균형 */
    html += '<section class="card rd-sec" id="rd-elements"><div class="card-head"><h2>② 오행 균형</h2><span class="head-note">' + el.total + '자 기준</span></div>' +
      '<div class="rd-bars" data-total="' + el.total + '">' + el.bars.map(function (b) {
        return '<div class="rd-bar"><span class="nm ' + b.cls + '">' + b.elem + '<small>' + b.ko + '</small></span>' +
          '<span class="track"><i class="fill ' + b.cls + ' c' + b.count + '"></i></span>' +
          '<span class="cnt">' + b.count + '개</span></div>';
      }).join('') + '</div>' +
      el.paragraphs.map(function (p) {
        return '<p class="rd-para ' + p.tone + '">' + (p.tone === 'strong' ? '<em>강한 기운</em>' : p.tone === 'weak' ? '<em>보완할 기운</em>' : '<em>균형</em>') + esc(p.text) + '</p>';
      }).join('') + '</section>';

    /* ②-b v3.1.1: 정통 용신 — 조후·억부 · 한난조습 · 지장간 세력 · 합국 · 12운성 */
    var rdYs = null;
    try { rdYs = G.buildYongshin(ch, ysYearOpts()); } catch (e) { rdYs = null; }
    if (rdYs) {
      html += '<section class="card rd-sec ys-card" id="rd-yongshin">' +
        '<div class="card-head"><h2>②-b 정통 용신 — 조후·억부</h2><span class="head-note">한난조습 · 지장간 · 합국 · 12운성</span></div>' +
        ysCoreHtml(ch, rdYs) + ysFoldHtml(ch, rdYs) + '</section>';
    }

    /* ③ 십신 성향 */
    html += '<section class="card rd-sec" id="rd-tengods"><div class="card-head"><h2>③ 십신 성향</h2><span class="head-note">일간을 기준으로 본 관계</span></div>' +
      '<div class="rd-dist">' + tg.lines.map(function (l) {
        return '<span class="rd-dist-chip ' + l.tone + '"><b>' + l.group + '</b><i>' + l.count + '</i></span>';
      }).join('') + '</div>' +
      '<p class="rd-apt">' + esc(tg.aptitude) + '</p>' +
      tg.lines.map(function (l) {
        return '<div class="rd-row ' + l.tone + '"><b>' + l.label.split('(')[0] + ' <i>' + l.count + '</i></b><p>' + esc(l.text) + '</p></div>';
      }).join('') + '</section>';

    /* ④ 대운·세운 흐름 */
    var dw = fo.daewoon;
    html += '<section class="card rd-sec" id="rd-fortune"><div class="card-head"><h2>④ 올해 · 대운 흐름</h2><span class="head-note">' + NOW_YEAR + '년 기준</span></div>';
    html += '<div class="rd-period"><div class="rd-period-head"><b>현재 대운</b><span>' +
      (dw.before ? '첫 대운 전 · 대운수 ' + dw.num + '세' : dw.name + ' · ' + dw.startAge + '~' + dw.endAge + '세 (' + dw.startYear + '~' + dw.endYear + ')') +
      '</span></div><p>' + esc(dw.text) + '</p><p class="rd-hint">' + esc(dw.hint) + '</p></div>';
    [fo.thisYear, fo.nextYear].forEach(function (fy, i) {
      html += '<div class="rd-period' + (i === 0 ? ' now' : '') + '"><div class="rd-period-head"><b>' + (i === 0 ? '올해' : '내년') + ' ' + fy.year + ' ' + fy.name + '</b>' +
        '<span>' + fy.stemGod + ' · ' + fy.branchGod + '</span></div>' +
        '<p>' + esc(fy.text) + '</p><p class="rd-hint">' + esc(fy.hint) + '</p></div>';
    });
    html += '</section>';

    /* v2.9.6: 기본 풀이 탭 하단 — 내 사주 평생 개운법 (부족한 오행·용신 기반) */
    html += gaewunLifeHtml(ch);

    /* 하단 안내 + 동선 */
    html += '<section class="card rd-note">' +
      '<p class="rd-disclaimer">' + esc(rd.disclaimer) + '</p>' +
      '<p class="rd-link"><button type="button" class="link-btn" data-go="guide">앱 안내 · PRO 보기 →</button></p>' +
      /* v2.9.2: AI 캐릭터 상담은 독립 화면(#screen-ai) — 하단 AI 연결 버튼으로 깔끔하게 이동 */
      '<button type="button" class="primary rd-ai-cta" data-aicta="cheongdam">✨ 청담 도사에게 이 사주 더 물어보기 →</button>' +
      '<div class="rd-actions">' +
      '<button type="button" class="primary" data-rd="manse">만세력 보기 →</button>' +
      '<button type="button" class="ghost" data-rd="save">저장한 사주에 저장</button>' +
      '<button type="button" class="ghost" data-rd="again">다시 입력</button>' +
      '</div></section>';

    /* v2.9.2: [기본 풀이 | 2027 정미년 | 나의 귀인] 3탭 — 오프라인 자동 해설 전용 (AI 상담은 #screen-ai 독립 화면) */
    /* v3.1.3: 두 번째 탭 라벨·내용이 해마다 자동 전환 (11월부터 다음 해) — data-rtab 키는 'newyear', 옛 state '2027' 호환 */
    var nyInfo = newYearInfo();
    var nyTabLabel = nyInfo.year + ' ' + nyInfo.pillar.nameKo + '년';
    var tabsDef = [['basic', '기본 풀이'], ['newyear', nyTabLabel], ['noble', '나의 귀인']];
    var curTab = (state.rdTab === '2027' || state.rdTab === 'newyear' || state.rdTab === 'noble')
      ? (state.rdTab === '2027' ? 'newyear' : state.rdTab) : 'basic';
    var tabBar = '<div class="tab-bar" id="rd-tabs" role="tablist" aria-label="사주풀이 종류">' +
      tabsDef.map(function (t) {
        var on = curTab === t[0];
        return '<button type="button" class="tab-btn' + (on ? ' active' : '') + '" data-rtab="' + t[0] + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '">' + t[1] + '</button>';
      }).join('') + '</div>';
    var nyHtml = renderNewYearHtml(ch);
    var nobleHtml = renderNobleHtml(ch);
    $('#reading-result').innerHTML = tabBar +
      '<div id="rd-pane-basic"' + (curTab === 'basic' ? '' : ' hidden') + '>' + html + '</div>' +
      '<div id="rd-pane-newyear"' + (curTab === 'newyear' ? '' : ' hidden') + '>' + nyHtml + '</div>' +
      '<div id="rd-pane-noble"' + (curTab === 'noble' ? '' : ' hidden') + '>' + nobleHtml + '</div>';
  }

  function setRdTab(tab) {
    state.rdTab = (tab === '2027' || tab === 'newyear' || tab === 'noble') ? (tab === '2027' ? 'newyear' : tab) : 'basic';
    $$('#rd-tabs .tab-btn').forEach(function (b) {
      var on = b.getAttribute('data-rtab') === state.rdTab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var b1 = $('#rd-pane-basic'), b2 = $('#rd-pane-newyear'), b3 = $('#rd-pane-noble');
    if (b1) b1.hidden = state.rdTab !== 'basic';
    if (b2) b2.hidden = state.rdTab !== 'newyear';
    if (b3) b3.hidden = state.rdTab !== 'noble';
  }

  /* ══════════════════════ v3.1.1 정통 용신(조후·억부·지장간·합국·12운성) 블록 ══════════════════════
     · core/godam.yongshin.js v3.1.1 결과(ys)를 화면에 그대로 펼친다 — ai-chat.js 와 같은 키.
     · mode(조후 우선/억부 우선/조후·억부 결합) · climate(한난조습) · elemDetail(지장간 가중 세력) ·
       relations(삼합·방합·반합·육합·천간합·암합) · unseong(12운성·대운·세운) · absentWarnings(무오행 주의) */
  function ysBucket(pct, steps) { return Math.max(0, Math.min(steps, Math.round(pct / 100 * steps))); }
  function ysModeChip(ys, cls) {
    return '<span class="' + (cls || 'ys-chip') + ' ys-mode ' + ys.mode.key + '">' + esc(ys.mode.label) + '</span>';
  }
  function ysClimateChip(ys, cls) {
    var cl = ys.climate;
    var lv = cl.urgent ? 'urgent' : (cl.needed ? 'needed' : 'stable');
    return '<span class="' + (cls || 'ys-chip') + ' ys-climate ' + lv + '">한난조습 ' + esc(cl.gradeLabel) + '</span>';
  }
  function ysPresenceTag(it) {
    if (it.presence === 'surface') return '<span class="ys-pres surface">겉글자 ' + it.surface + '</span>';
    if (it.presence === 'hidden') {
      /* v3.1.2: 지장간 1곳·정기 아님·합국 없는 '미약 암장'과 실근 있는 '지장간 암장'을 구분 */
      if (it.weakHiddenOnly) return '<span class="ys-pres weak">겉글자 없음 · 미약 암장</span>';
      return '<span class="ys-pres hidden">지장간 암장(실근)</span>';
    }
    return '<span class="ys-pres absent">무(無)오행</span>';
  }
  function ysCoreHtml(ch, ys) {
    var cl = ys.climate;
    var h = '';
    h += '<div class="ys-top">' + ysModeChip(ys) + ysClimateChip(ys) +
      (ys.johu.active ? '<span class="ys-chip ys-johu' + (ys.johu.blocked ? ' blocked' : '') + '">조후 ' + esc(ys.johu.hanja) +
        (ys.johu.blocked ? ' · 원국에 없음' : (cl.level === 'urgent' ? ' · 시급' : ' · 필요')) + '</span>' : '') +
      ((ys.geumbaek && ys.geumbaek.applies) ? '<span class="ys-chip ys-geumbaek">금백수청(金白水淸) · ' + esc(ys.geumbaek.name) + '</span>' : '') +
      (ys.absentWarnings.length ? '<span class="ys-chip ys-abs">무오행 ' + ys.absentWarnings.map(function (w) { return w.hanja; }).join('·') + '</span>' : '') +
      ((ys.weakHiddenWarnings && ys.weakHiddenWarnings.length) ? '<span class="ys-chip ys-weak">미약 암장 ' + ys.weakHiddenWarnings.map(function (w) { return w.hanja; }).join('·') + '</span>' : '') +
      '</div>';
    h += '<div class="ys-yong-row">' +
      '<span class="elchip yong ' + ys.yong.cls + '"><b>' + ys.yong.hanja + '</b>(' + ys.yong.ko + ')<i>용신·' + esc(ys.yong.rel) + '</i></span>' +
      ysPresenceTag(ys.yong) +
      (ys.subYong ? '<span class="nb-badge subyong">함께 쓰는 기운 ' + ys.subYong.hanja + '(' + ys.subYong.ko + '·' + esc(ys.subYong.rel) + ')</span>' : '') +
      '<span class="nb-badge heesin">희신 ' + ys.heesin.hanja + '(' + ys.heesin.ko + '·' + esc(ys.heesin.rel) + ')</span>' +
      '<span class="nb-badge gisin">기신 ' + ys.gisin.hanja + '(' + ys.gisin.ko + '·' + esc(ys.gisin.rel) + ')</span>' +
      '</div>';
    /* v3.1.5: 지지 통근 · 함께 쓰는 기운 · 병합 근거(①~④) · 합국 기신 가드 */
    if (ys.yongRoot) {
      h += '<p class="ys-note ys-root"><b>지지 통근</b> ' + esc(ys.yongRoot.text.replace(/^용신 .*? — /, '')) + '</p>';
    }
    if (ys.subYong && ys.subYong.text) {
      h += '<p class="ys-note ys-subyong"><b>함께 쓰는 기운</b> ' + esc(ys.subYong.text) + '</p>';
    }
    if (ys.blend && ys.blend.text) {
      h += '<p class="ys-note ys-blend"><b>병합 근거</b> ' + esc(ys.blend.text) + '</p>';
    }
    if (ys.guardText) {
      h += '<p class="ys-note caution ys-guard"><b>합국 기신 가드</b> ' + esc(ys.guardText.replace(/^합국 기신 가드 — /, '')) + '</p>';
    }
    /* v3.1.6 금백수청(金白水淸) — 맑은 金·水 기운을 지키고 木·火 유입을 경계하는 한 줄 */
    if (ys.geumbaek && ys.geumbaek.applies && ys.geumbaek.text) {
      h += '<p class="ys-note ys-geumbaek-note"><b>' + esc(ys.geumbaek.label || '금백수청(金白水淸)') + '</b> ' + esc(ys.geumbaek.text.replace(/^금백수청\(金白水淸\)\s*/, '')) + '</p>';
    }
    h += '<p class="ys-reason">' + esc(ys.reasonText) + '</p>';
    h += '<p class="ys-mode-text">' + esc(ys.mode.text) + '</p>';
    if (ys.heesinNote) h += '<p class="ys-note">' + esc(ys.heesinNote) + '</p>';
    if (ys.johu.note) h += '<p class="ys-note' + (ys.johu.blocked || ys.johu.conflict ? ' caution' : '') + '">' + esc(ys.johu.note) + '</p>';
    h += '<p class="ys-strength">생조 <b>' + ys.strength.score + '점</b> · ' + esc(ys.strength.level) +
      ' <small>— 12운성 통근(' + esc(ys.strength.stageText) + ') 반영</small></p>';

    /* 한난조습 지수 */
    h += '<div class="ys-box ys-cl-box">' +
      '<div class="ys-box-head"><b>한난조습</b><span class="ys-grade">' + esc(cl.gradeLabel) + '</span></div>' +
      '<div class="ys-meter"><span class="k">寒暖</span><span class="bar"><i class="dot pos' + ysBucket((cl.temp + 100) / 2, 20) + '"></i></span><span class="v">' + cl.temp + ' · ' + esc(cl.tempWord) + '</span></div>' +
      '<div class="ys-meter"><span class="k">燥濕</span><span class="bar"><i class="dot pos' + ysBucket((cl.dry + 100) / 2, 20) + '"></i></span><span class="v">' + cl.dry + ' · ' + esc(cl.moistWord || '중립') + '</span></div>' +
      '<p class="ys-cl-desc">' + esc(cl.gradeText) + '</p>' +
      '<p class="ys-cl-line">' + esc(ys.johu.line) + '</p>' +
      '</div>';

    /* 지장간 포함 실제 세력 */
    h += '<div class="ys-box ys-el-box">' +
      '<div class="ys-box-head"><b>지장간 포함 실제 세력</b><span class="ys-sub">겉글자와 별개 · 여기 0.2 · 중기 0.3 · 정기 0.5 × 월지 3.0 · 일지 1.2</span></div>' +
      '<div class="ys-bars">' + ys.elemDetail.items.map(function (it) {
        return '<div class="ys-elrow">' +
          '<span class="nm ' + it.cls + '">' + it.hanja + '<small>' + it.ko + '</small></span>' +
          '<span class="track"><i class="fill ' + it.cls + ' w' + ysBucket(it.pct > 0 ? Math.max(5, it.pct) : 0, 20) + '"></i></span>' +
          '<span class="val">' + it.share + '%</span>' +
          ysPresenceTag(it) +
          '</div>';
      }).join('') + '</div>' +
      '<p class="ys-el-note">겉글자 ' + (ch.hourUnknown ? 6 : 8) + '자 — ' + G.ELEM.map(function (e, i) { return e + ' ' + ch.elemCount[i]; }).join(' · ') + '</p>' +
      (ys.jijangganSummary.rootedHidden && ys.jijangganSummary.rootedHidden.length
        ? '<p class="ys-el-note"><b>지장간 암장(실근)</b> ' + esc(ys.jijangganSummary.rootedHiddenText) + '</p>'
        : '') +
      (ys.jijangganSummary.weakHidden && ys.jijangganSummary.weakHidden.length
        ? '<p class="ys-el-note absent"><b>겉글자 없음 · 미약 암장</b> ' + esc(ys.jijangganSummary.weakHiddenText) + '</p>'
        : '') +
      (ys.jijangganSummary.trulyAbsent.length
        ? '<p class="ys-el-note absent"><b>진짜 무오행</b> ' + esc(ys.jijangganSummary.trulyAbsentText) + '</p>'
        : '<p class="ys-el-note"><b>진짜 무오행</b> 없음 — 다섯 오행이 겉글자·지장간 어딘가에 자리합니다.</p>') +
      '</div>';

    /* 무오행 유입 주의 */
    if (ys.absentWarnings.length) {
      h += '<div class="ys-abs-box">' + ys.absentWarnings.map(function (w) {
        return '<div class="ys-abs-item"><b>' + esc(w.title) + '</b><p>' + esc(w.text) + '</p><p class="ys-abs-year">' + esc(w.yearNote) + '</p></div>';
      }).join('') + '</div>';
    }
    /* v3.1.2: 겉글자 없음 · 미약 암장 유입 주의 */
    if (ys.weakHiddenWarnings && ys.weakHiddenWarnings.length) {
      h += '<div class="ys-weak-box">' + ys.weakHiddenWarnings.map(function (w) {
        return '<div class="ys-weak-item"><b>' + esc(w.title) + '</b><p>' + esc(w.text) + '</p><p class="ys-abs-year">' + esc(w.yearNote) + '</p></div>';
      }).join('') + '</div>';
    }
    return h;
  }
  function ysDetailHtml(ch, ys) {
    var h = '';
    /* 합국 */
    h += '<div class="ys-detail-sec"><h3 class="ys-h3">합국 — 삼합 · 방합 · 반합 · 육합 · 천간합 · 암합</h3>';
    if (!ys.relations.length) {
      h += '<p class="ys-none">뚜렷한 합국이 없습니다 — 지지와 지장간이 따로 놀아 각 기운이 제 몫대로 작용합니다.</p>';
    } else {
      h += '<ul class="ys-rels">' + ys.relations.map(function (r) {
        return '<li class="ys-rel"><div class="ys-rel-top"><span class="ys-rel-type ' + r.tone + '">' + esc(r.label) + '</span>' +
          '<b>' + esc(r.chars) + '</b><span class="ys-rel-arrow">→ ' + r.hanja + '(' + r.ko + ')</span>' +
          '<span class="ys-rel-bonus">+' + r.bonus + '</span><span class="ys-rel-where">' + esc(r.pillars) + '</span></div>' +
          '<p class="ys-rel-why">' + esc(r.meaning) + '</p></li>';
      }).join('') + '</ul>';
    }
    h += '</div>';
    /* 12운성 */
    h += '<div class="ys-detail-sec"><h3 class="ys-h3">12운성 — 일간 ' + G.STEMS[ys.dayMaster] + ' 기준 지지의 기운 단계</h3><div class="ys-un-grid">' +
      ys.unseong.items.map(function (u) {
        return '<div class="ys-un ' + u.tone + '"><span class="ys-slot">' + u.slotKo + '</span><b>' + u.branchChar + '</b>' +
          '<span class="ys-stg">' + u.ko + ' <small>' + u.hanja + '</small></span><span class="ys-val">' + esc(u.value) + '</span></div>';
      }).join('') + '</div>' +
      '<p class="ys-un-sum">' + esc(ys.unseong.summary) + '</p>' +
      '<p class="ys-un-desc">' + esc(ys.unseong.text) + '</p></div>';
    /* 대운·세운 */
    h += '<div class="ys-detail-sec"><h3 class="ys-h3">대운 · 세운 흐름 — 12운성과 지장간 작용</h3><ul class="ys-flows">' +
      ys.unseong.flows.map(function (f) {
        return '<li class="ys-flow"><b>' + esc(f.label) + '</b> <span class="ys-flow-stage">' + f.stage.ko + '(' + f.stage.hanja + ')</span>' +
          (f.acts.length ? ' <span class="ys-flow-acts">' + f.acts.map(function (a) { return esc(a.slotKo + ' ' + a.branchChar + ' ' + a.text); }).join(' · ') + '</span>' : '') + '</li>';
      }).join('') + '</ul>' +
      '<p class="ys-flow-note">' + esc(ys.flowNote) + '</p></div>';
    /* v3.1.2: 대운별 오행 판정 — 용신·희신·기신 흐름 */
    if (ys.unseong.daewoonOutlook && ys.unseong.daewoonOutlook.length) {
      h += '<div class="ys-detail-sec"><h3 class="ys-h3">대운별 오행 판정 — 용신·희신·기신 흐름</h3><ul class="ys-dw-list">' +
        ys.unseong.daewoonOutlook.map(function (o) {
          return '<li class="ys-dw-item ' + o.tone + '"><b>' + esc(o.name) + '</b> <small>' + o.startAge + '~' + o.endAge + '세 · ' + o.startYear + '~' + o.endYear + '</small>' +
            '<span class="ys-dw-els">천간 ' + o.stem + '(' + o.stemHanja + ') ' + esc(o.stemJudge.label) + ' · 지지 ' + o.branch + '(' + o.branchHanja + ') ' + esc(o.branchJudge.label) + '</span>' +
            '<p class="ys-dw-memo">' + esc(o.memo) + '</p></li>';
        }).join('') + '</ul></div>';
    }
    return h;
  }
  function ysFoldHtml(ch, ys) {
    return '<details class="ys-fold"><summary>지장간 분포 · 합국(삼합·방합·반합·육합·암합) · 12운성 흐름 펼쳐 보기</summary>' +
      '<div class="ys-fold-body">' + ysDetailHtml(ch, ys) + '</div></details>';
  }
  /* 만세력 결과 — 정통 용신 근거 카드 */
  function renderYongshinCard(c) {
    var host = $('#card-yongshin');
    if (!host) return;
    var ys = null;
    try { ys = G.buildYongshin(c, ysYearOpts()); } catch (e) { ys = null; }
    if (!ys) { host.innerHTML = ''; return; }
    host.innerHTML = '<div class="card-head"><h2>정통 용신 — 조후·억부 종합</h2><span class="head-note">한난조습 · 지장간 · 합국 · 12운성</span></div>' +
      ysCoreHtml(c, ys) + ysFoldHtml(c, ys);
  }

  function renderNobleHtml(ch) {
    var nyInfo = newYearInfo();
    var nb = G.buildNobleGuide(ch, { year: nyInfo.year });
    var ys = nb.yongshin;
    var p = ys.profile;
    var st = ys.strength;
    var html = '';

    html += '<section class="card ny-hero nb-hero" id="nb-hero"><div class="ny-head"><span class="ny-year nb-sym">貴人</span><b class="ny-name">나의 귀인</b>' +
      '<span class="ny-gods">일간 ' + nb.dayMasterHanja + '(' + nb.dayMasterElemKo + ') 기준</span></div>' +
      '<p class="ny-summary">' + esc(nb.summary) + '</p>' +
      '<div class="nb-hero-chips">' +
      '<span class="nb-chip level ' + st.levelKey + '">생조 ' + st.score + '점 · ' + esc(st.level) + '</span>' +
      '<span class="nb-chip yong">용신 ' + ys.yong.hanja + '(' + ys.yong.ko + ')</span>' +
      '<span class="nb-chip heesin">희신 ' + ys.heesin.hanja + '(' + ys.heesin.ko + ')</span>' +
      '<span class="nb-chip gisin">기신 ' + ys.gisin.hanja + '(' + ys.gisin.ko + ')</span>' +
      '<span class="nb-chip ys-mode ' + ys.mode.key + '">' + esc(ys.mode.label) + '</span>' +
      '<span class="nb-chip ys-climate ' + (ys.climate.urgent ? 'urgent' : ys.climate.needed ? 'needed' : 'stable') + '">한난조습 ' + esc(ys.climate.gradeLabel) + '</span>' +
      (ys.johu.active ? '<span class="nb-chip johu">' + esc(ys.johu.text) + '</span>' : '') +
      ((ys.geumbaek && ys.geumbaek.applies) ? '<span class="nb-chip ys-geumbaek">금백수청(金白水淸) · ' + esc(ys.geumbaek.name) + '</span>' : '') +
      (ys.absentWarnings.length ? '<span class="nb-chip ys-abs">무오행 ' + ys.absentWarnings.map(function (w) { return w.hanja; }).join('·') + '</span>' : '') +
      ((ys.weakHiddenWarnings && ys.weakHiddenWarnings.length) ? '<span class="nb-chip ys-weak">미약 암장 ' + ys.weakHiddenWarnings.map(function (w) { return w.hanja; }).join('·') + '</span>' : '') +
      '</div></section>';

    /* ① [메인] 나의 용신 귀인 — 용신·희신·기신 + 용신 오행 귀인 띠/성향/방향/색 */
    html += '<section class="card rd-sec nb-sec nb-yong" id="nb-yongshin">' +
      '<div class="card-head"><h2>① 나의 용신 귀인</h2><span class="head-note">용신(用神) 기준</span></div>' +
      '<div class="nb-yong-top">' +
      '<span class="elchip yong ' + ys.yong.cls + '"><b>' + ys.yong.hanja + '</b>(' + ys.yong.ko + ')<i>용신</i></span>' +
      (ys.subYong ? '<span class="nb-badge subyong">함께 쓰는 기운 ' + ys.subYong.hanja + '(' + ys.subYong.ko + ')</span>' : '') +
      '<span class="nb-badge heesin">희신 ' + ys.heesin.hanja + '(' + ys.heesin.ko + ')</span>' +
      (ys.johu.active ? '<span class="nb-badge johu">' + esc(ys.johu.text) + '</span>' : '') +
      ((ys.geumbaek && ys.geumbaek.applies) ? '<span class="nb-badge geumbaek">금백수청(金白水淸)</span>' : '') +
      '<span class="nb-badge gisin">기신 ' + ys.gisin.hanja + '(' + ys.gisin.ko + ')</span>' +
      '</div>' +
      '<p class="nb-reason">' + esc(ys.reasonText) + '</p>' +
      (ys.heesinNote ? '<p class="nb-note">' + esc(ys.heesinNote) + '</p>' : '') +
      (ys.johu.conflict ? '<p class="nb-note caution">' + esc(ys.johu.note) + '</p>' : '') +
      '<div class="nb-zodiacs nb-yong-zs">' + p.zodiacs.map(function (z) {
        return '<div class="nb-z"><b>' + z.hanja + '</b><span>' + z.name + '</span><small>' + z.years.join(' · ') + '년생</small></div>';
      }).join('') + '</div>' +
      '<div class="nb-el-top"><span class="nb-el-role">' + esc(p.role) + '</span></div>' +
      '<div class="nb-el-grid">' +
      '<div><span class="k">방향</span><b>' + esc(p.direction) + '</b></div>' +
      '<div><span class="k">색</span><b><i class="zd-dot ' + ys.yong.cls + '"></i>' + esc(p.color) + '</b></div>' +
      '<div><span class="k">오행</span><b>' + ys.yong.hanja + ' · ' + esc(ys.yong.rel) + '</b></div>' +
      '</div>' +
      '<p class="nb-line"><b>역할</b> ' + esc(p.roles.join(' · ')) + '</p>' +
      '<p class="nb-line"><b>직업군</b> ' + esc(p.jobs.join(' · ')) + '</p>' +
      '<p class="nb-line"><b>성향</b> ' + esc(p.who) + '</p>' +
      '<p class="nb-env"><b>만남 환경</b> ' + esc(p.env) + '</p>' +
      '<p class="nb-gisin"><b>기신 주의</b> ' + esc(ys.gisinLine.replace(/^기신 /, '')) + '</p></section>';

    /* ①-b · ①-c v3.1.1: 정통 용신 근거(한난조습·지장간 세력·무오행 주의) + 합국·12운성 흐름 카드 */
    html += '<section class="card rd-sec nb-sec ys-card" id="nb-yongshin-v311">' +
      '<div class="card-head"><h2>①-b 정통 용신 근거</h2><span class="head-note">조후·억부 · 한난조습 · 지장간 세력</span></div>' +
      ysCoreHtml(ch, ys) + '</section>';
    html += '<section class="card rd-sec nb-sec ys-card" id="nb-v311-detail">' +
      '<div class="card-head"><h2>①-c 지장간 · 합국 · 12운성 흐름</h2><span class="head-note">암장 · 삼합·방합·반합·육합·암합</span></div>' +
      ysDetailHtml(ch, ys) + '</section>';

    /* ② {기준 연도} {간지}년 용신 귀인 운 — 천간·지지가 용신/희신/기신/평 중 무엇인지 판정 (v3.1.3 자동 전환) */
    var y = nb.yearLuck || nb.year2027;
    html += '<section class="card rd-sec nb-sec" id="nb-year2027" data-target-year="' + y.year + '"><div class="card-head"><h2>② ' + y.year + ' ' + (y.nameKo ? esc(y.nameKo) + '년' : esc(y.pillar) + '년') + ' 용신 귀인 운</h2><span class="head-note">' + esc(y.pillar) + ' · ' + esc(y.branch.zodiac) + '</span></div>' +
      '<div class="cp-rel-tags nb-y27-tags">' +
      '<span class="cp-rel-tag ' + (y.stem.tone === 'good' ? 'good' : y.stem.tone === 'caution' ? 'caution' : '') + '">천간 ' + y.stem.char + '(' + y.stem.hanja + ') — ' + esc(y.stem.label) + '</span>' +
      '<span class="cp-rel-tag ' + (y.branch.tone === 'good' ? 'good' : y.branch.tone === 'caution' ? 'caution' : '') + '">지지 ' + y.branch.char + '(' + y.branch.hanja + ') — ' + esc(y.branch.label) + '</span>' +
      '<span class="cp-rel-tag">' + y.year + ' ' + esc(y.pillar) + '년 · ' + esc(y.branch.zodiac) + '</span>' +
      '</div>' +
      '<p class="cp-rel-title">' + esc(y.headline) + '</p>' +
      '<p class="cp-text">' + esc(y.text) + '</p></section>';

    /* ③ 학문적 참고 — 전통 신살 귀인(천을·문창) — 접이식 보조 카드 */
    var mz = nb.munchang.zodiac;
    html += '<section class="card rd-sec nb-sec nb-trad" id="nb-traditional">' +
      '<div class="card-head"><h2>③ 학문적 참고 — 전통 신살 귀인</h2><span class="head-note">천을귀인 · 문창귀인</span></div>' +
      '<p class="nb-trad-note">' + esc(nb.tradNote) + '</p>' +
      '<details class="nb-details"><summary>천을귀인 · 문창귀인 띠와 원국 보유 여부 펼쳐 보기</summary>' +
      '<div class="nb-trad-body">' +
      '<div class="nb-trad-item"><b class="nb-trad-h">천을귀인 <small>어려운 때 손을 잡아 주는 귀인</small></b>' +
      '<div class="nb-zodiacs">' + nb.cheoneul.zodiacs.map(function (z) {
        return '<div class="nb-z"><b>' + z.hanja + '</b><span>' + z.name + '</span><small>' + z.years.join(' · ') + '년생</small></div>';
      }).join('') + '</div>' +
      '<p class="nb-status ' + (nb.inChart.cheoneul.inChart ? 'in' : 'out') + '">' + esc(nb.inChart.cheoneulText) + '</p>' +
      '<p class="cp-text">' + esc(nb.cheoneul.meaning) + '</p></div>' +
      '<div class="nb-trad-item"><b class="nb-trad-h">문창귀인 <small>' + esc(nb.munchang.field) + '</small></b>' +
      '<div class="nb-zodiacs single"><div class="nb-z"><b>' + mz.hanja + '</b><span>' + mz.name + '</span><small>' + mz.years.join(' · ') + '년생</small></div></div>' +
      '<p class="nb-status ' + (nb.inChart.munchang.inChart ? 'in' : 'out') + '">' + esc(nb.inChart.munchangText) + '</p>' +
      '<p class="cp-text">' + esc(nb.munchang.meaning) + '</p></div>' +
      '</div></details></section>';

    /* 하단: 2인 궁합 동선 + 고지 */
    html += '<section class="card rd-note"><p class="rd-disclaimer">' + esc(nb.disclaimer) + '</p>' +
      '<button type="button" class="primary nb-compat-btn" data-go="compat">주변 분과 2인 궁합 보기 →</button>' +
      '<p class="rd-link"><button type="button" class="link-btn" data-go="guide">앱 안내 · PRO 보기 →</button></p>' +
      /* v2.9.2: 나의 귀인 탭 하단 — 청담 도사 AI 캐릭터 상담(#screen-ai)으로 이동 */
      '<button type="button" class="primary rd-ai-cta" data-aicta="cheongdam">✨ 청담 도사에게 용신·귀인 더 물어보기 →</button>' +
      '<div class="rd-actions">' +
      '<button type="button" class="primary" data-rd="manse">만세력 보기 →</button>' +
      '<button type="button" class="ghost" data-rd="save">저장한 사주에 저장</button>' +
      '<button type="button" class="ghost" data-rd="again">다시 입력</button>' +
      '</div></section>';
    return html;
  }

  function renderNewYearHtml(ch) {
    var info = newYearInfo();
    var yr = info.year, yp = info.pillar;
    var ny = G.buildNewYear(ch, yr);
    var html = '<section class="card ny-hero">' +
      '<div class="ny-head"><span class="ny-year">' + yr + '</span><b class="ny-name">' + esc(yp.nameKo) + '(' + esc(yp.name) + ')년</b>' +
      '<span class="ny-gods">일간 ' + G.STEMS[ch.dayMaster] + ' 기준 ' + G.STEMS[yp.stem] + ' ' + ny.stemGod + ' · ' + G.BRANCHES[yp.branch] + ' ' + ny.branchGod + '</span></div>' +
      '<div class="rd-keywords">' + ny.keywords.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div>' +
      '<p class="ny-summary">' + esc(ny.summary) + '</p></section>';

    html += '<section class="card rd-sec" id="ny-topics"><div class="card-head"><h2>주제별 풀이</h2><span class="head-note">재물 · 일/사업 · 대인/연애 · 건강/생활</span></div>' +
      ny.topics.map(function (t) {
        return '<div class="ny-topic" data-topic="' + t.key + '"><b>' + esc(t.label) + '</b><p>' + esc(t.text) + '</p></div>';
      }).join('') + '</section>';

    html += '<section class="card rd-sec" id="ny-months"><div class="card-head"><h2>' + yr + '년 월별 흐름</h2><span class="head-note">2월 → 다음 해 1월 · 절입 기준</span></div>' +
      '<div class="ny-months">' + ny.months.map(function (m) {
        return '<div class="ny-month ' + m.tagKey + '" data-ny-month="' + m.monthNum + '"><div class="ny-mhead">' +
          '<span class="nm">' + m.monthNum + '월</span>' +
          '<span class="gz"><i class="' + G.ELEM_CLASS[m.stemElem] + '">' + G.STEMS[m.stem] + '</i><i class="' + G.ELEM_CLASS[m.branchElem] + '">' + G.BRANCHES[m.branch] + '</i></span>' +
          '<span class="ny-tag ' + m.tagKey + '">' + m.tag + '</span></div><p>' + esc(m.line) + '</p></div>';
      }).join('') + '</div>' +
      '<p class="ny-msum">' + esc(ny.monthSummary) + '</p></section>';

    /* v2.9.6 → v3.1.3: {연도} 탭 하단 — 올해의 개운법 (세운 오행 × 내 사주 · 기준 연도 자동 전환) */
    html += gaewunYearHtml(ch);

    html += '<section class="card rd-note"><p class="rd-disclaimer">' + esc(ny.disclaimer) + '</p>' +
      '<p class="rd-link"><button type="button" class="link-btn" data-go="guide">앱 안내 · PRO 보기 →</button></p>' +
      /* v2.9.2: {연도} 탭 하단 — 청담 도사 AI 캐릭터 상담(#screen-ai)으로 이동 */
      '<button type="button" class="primary rd-ai-cta" data-aicta="cheongdam">✨ 청담 도사에게 ' + yr + ' ' + esc(yp.nameKo) + '년 운세 더 물어보기 →</button>' +
      '<div class="rd-actions">' +
      '<button type="button" class="primary" data-rd="manse">만세력 보기 →</button>' +
      '<button type="button" class="ghost" data-rd="save">저장한 사주에 저장</button>' +
      '<button type="button" class="ghost" data-rd="again">다시 입력</button>' +
      '</div></section>';
    return html;
  }
  function readingAction(act) {
    var ch = state.rdChart;
    if (!ch) return;
    if (act === 'again' || act === 'change') {
      /* v2.3.5: 결과 화면에서 그 자리(입력 화면)로 — 'change'는 다른 사주용으로 이름·저장 명식 선택을 비운다 */
      state.rdForceInput = true;
      renderRdSavedOptions();
      writeReadingForm(ch.input);
      if (act === 'change') {
        rdName.value = '';
        rdSaved.value = '';
        state.rdRecordId = null; state.rdMemo = ''; state.rdSavedName = '';
        state.aiIntent = false; state.aiPendingChar = null;
      }
      showReadingError('');
      setReadingNote(RD_NOTE_CHANGE);
      showReadingInput();
      if (act === 'change') { try { rdName.focus(); } catch (e) { /* ignore */ } }
      return;
    }
    if (act === 'manse') {
      writeForm(ch.input);
      state.chart = ch;
      state.selectedDw = currentDwIndex(ch);
      state.dwTouched = false;
      state.recordId = state.rdRecordId;
      state.memo = state.rdMemo || '';
      go('manse');
      return;
    }
    if (act === 'save') {
      state.chart = ch;
      state.recordId = state.rdRecordId;
      state.memo = state.rdMemo || '';
      saveCurrent();
      if (state.recordId) state.rdRecordId = state.recordId;
    }
  }

  /* ══════════════════════════════ 사주로 보는 MBTI · 성향 · 진로 탐색 (v2.8.1) ══════════════════════════════
     · 홈 '사주로 보는 MBTI·진로' 카드 → #screen-career
     · 계산·해설은 js/godam-career.js (window.GodamCareer) — 오프라인 · 결정적 · 외부 API 0원
     · 사주가 없으면 입력 안내(+ 저장된 명식 원터치 칩) → 내 사주풀이 입력 → 진로 화면으로 바로 복귀 */
  var CAREER = window.GodamCareer;

  function pctW(p) {
    var b = Math.max(0, Math.min(100, Math.round((+p || 0) / 5) * 5));
    return 'cw' + b;
  }
  function careerCompassSvg() {
    return '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2"/><path d="M12 3.1v1.7M12 19.2v1.7M3.1 12h1.7M19.2 12h1.7"/>' +
      '<path d="M16 8l-2.1 5.9L8 16l2.1-5.9z" class="cr-compass-needle"/><circle cx="12" cy="12" r="1.05" class="cr-compass-dot"/></svg>';
  }
  function buildCareerResult(ch) {
    if (!CAREER || !ch) return null;
    if (state.careerChart === ch && state.careerResult) return state.careerResult;
    var res = CAREER.build(ch, { now: NOW, nowYear: NOW_YEAR });
    state.careerChart = ch; state.careerResult = res;
    return res;
  }
  /* 결과 카드의 「다른 사주」 전환 칩 — 지금 명식과 다른 저장 명식 (내 사주풀이 칩과 같은 모양) */
  function careerQuickHtml(ch) {
    var list = loadPersons();
    if (!list.length) return '';
    var curKey = identityKey({ name: ch.input.name || '', gender: ch.gender, cal: ch.cal, y: ch.input.y, m: ch.input.m, d: ch.input.d,
      hourKey: ch.input.hourKey || 'none', trueSolar: !!ch.input.trueSolar, jaSi: ch.input.jaSi === 'jo' ? 'jo' : 'ya' });
    var others = list.filter(function (r) { return identityKey(r) !== curKey; });
    if (!others.length) return '';
    return '<div class="rd-quick cr-quick" role="group" aria-label="다른 사주 전환"><span class="rd-quick-lab">다른 사주</span>' +
      others.slice(0, 8).map(function (r) {
        return '<button type="button" class="rd-quick-chip" data-crpick="' + esc(r.id) + '" aria-label="' + esc(r.name || '이름 없음') + ' 명식으로 보기">' +
          '<b>' + esc(r.name || '이름 없음') + '</b><small>' + (r.gender === 'F' ? '여' : '남') + ' · ' + esc(r.y) + '년생</small></button>';
      }).join('') + '</div>';
  }
  /* 사주가 없을 때 — 입력 안내 + 저장된 명식 원터치 칩 */
  function careerEmptyHtml() {
    var html = '<section class="card cr-empty">' +
      '<div class="cr-empty-icon" aria-hidden="true">' + careerCompassSvg() + '</div>' +
      '<h3 class="cr-empty-title">사주로 보는 MBTI · 성향 · 진로</h3>' +
      '<p class="cr-empty-desc">생년월일시만 넣으면 오행·십신으로 <b>사주 MBTI 16유형</b>과 <b>잘 맞는 진로·직무</b>, <b>강점·주의 업무 패턴</b>, <b>협업 파트너</b>까지 풀어 드려요.</p>' +
      '<ul class="cr-empty-points">' +
        '<li><b>사주 MBTI 16유형</b> — E↔I · S↔N · T↔F · J↔P 4축 밸런스 게이지와 명리 근거</li>' +
        '<li><b>잘 맞는 진로 · 직무 TOP 5</b> — 적합도 %와 구체적 직군</li>' +
        '<li><b>강점 vs 주의 패턴 · 협업 팁 · 전환 안내</b> — 승진이 코치에게 이어서 질문</li>' +
      '</ul>' +
      '<button type="button" class="primary cr-empty-btn" data-cr="input">사주 입력하러 가기 →</button>' +
      '<p class="cr-disclaimer">※ ' + esc(CAREER ? CAREER.MBTI_DISCLAIMER : '공식 심리검사가 아닌, 사주 오행·십신을 바탕으로 풀이한 재미·탐색용 유형입니다.') + '</p>' +
      '</section>';
    var list = loadPersons();
    if (list.length) {
      html += '<section class="card cr-empty-saved"><div class="card-head"><h2>저장된 명식에서 바로 보기</h2><span class="head-note">한 번 눌러 분석</span></div>' +
        '<div class="cr-saved-list">' + list.slice(0, 10).map(function (r) {
          return '<button type="button" class="cr-saved-btn" data-crpick="' + esc(r.id) + '" aria-label="' + esc(r.name || '이름 없음') + ' 명식으로 사주 MBTI·진로 보기">' +
            '<b>' + esc(r.name || '이름 없음') + '</b><small>' + (r.gender === 'F' ? '여' : '남') + ' · ' + esc(r.y) + '년생</small></button>';
        }).join('') + '</div></section>';
    }
    return html;
  }
  function renderCareerScreen() {
    var host = $('#career-body');
    if (!host) return;
    var tb = $('#cr-top-change'), sp = $('#cr-top-spacer');
    var tab = state.careerTab === 'love' ? 'love' : 'mbti';   /* v2.8.2: 상단 전환 탭 [MBTI · 진로] | [연애 · 이상형] */
    var title = $('#screen-career .tb-title');
    if (title) title.textContent = tab === 'love' ? '연애 · 이상형' : '사주 MBTI · 진로';
    $$('#screen-career .cr-tab').forEach(function (b) {
      var on = b.getAttribute('data-crtab') === tab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (state.rdChart) {
      if (tb) tb.hidden = false;
      if (sp) sp.hidden = true;
      host.innerHTML = tab === 'love' ? renderLove(state.rdChart) : renderCareer(state.rdChart);
    } else {
      if (tb) tb.hidden = true;
      if (sp) sp.hidden = false;
      host.innerHTML = tab === 'love' ? loveEmptyHtml() : careerEmptyHtml();
    }
    window.scrollTo(0, 0);
  }
  function renderCareer(ch) {
    var res = buildCareerResult(ch);
    if (!res) return '';
    var m = res.mbti;
    var nm = ch.input.name || '이름 없음';
    var html = '';

    /* 머리 — 명식 요약 + 다른 사주 전환 칩 */
    html += '<section class="card rd-hero cr-hero">' +
      '<div class="rd-hero-top"><b class="rd-name">' + esc(nm) + '</b>' +
      '<span class="ib-badge">' + (ch.gender === 'M' ? '남' : '여') + '</span>' +
      '<span class="ib-zodiac">' + esc(ch.zodiac) + '</span>' +
      '<button type="button" class="rd-change" data-cr="change" aria-label="다른 사주 입력">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>다른 사주 입력</button></div>' +
      '<p class="rd-birth">' + esc(res.birthLine) + '</p>' +
      '<div class="cr-hero-chips">' + res.heroChips.map(function (t, i) { return '<span class="cr-hchip' + (i === 3 ? ' yong' : '') + '">' + esc(t) + '</span>'; }).join('') + '</div>' +
      careerQuickHtml(ch) + '</section>';

    /* 사주 MBTI 16유형 히어로 */
    html += '<section class="card cr-mbti-hero" id="cr-mbti">' +
      '<div class="cr-mbti-top"><div class="cr-mbti-badge-col">' +
        '<span class="cr-mbti-eyebrow">사주로 보는 MBTI</span>' +
        '<span class="cr-mbti-code" id="cr-mbti-code">' + esc(m.code) + '</span>' +
        '<span class="cr-mbti-nick" id="cr-mbti-nick">' + esc(m.nick) + '</span>' +
      '</div><div class="cr-mbti-kws">' + m.kw.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div></div>' +
      '<p class="cr-mbti-desc" id="cr-mbti-desc">' + esc(m.desc) + '</p>' +
      '<div class="cr-mbti-actions">' +
        '<button type="button" class="primary cr-copy-btn" id="cr-copy" data-cr="copy">내 사주 MBTI 결과 복사</button>' +
        '<span class="cr-copy-hint">카톡·SNS 공유용</span>' +
      '</div>' +
      '<div class="cr-axes" id="cr-axes">' + m.axes.map(function (a) {
        var lOn = a.letter === a.left, rOn = !lOn;
        return '<div class="cr-axis" data-axis="' + a.key + '" data-letter="' + a.letter + '">' +
          '<div class="cr-ax-head">' +
            '<span class="cr-ax-edge l' + (lOn ? ' on' : '') + '">' + a.left + ' <small>' + esc(a.leftKo) + '</small></span>' +
            '<span class="cr-ax-mid">' + a.left + ' ' + a.pctL + '% · ' + a.right + ' ' + a.pctR + '%</span>' +
            '<span class="cr-ax-edge r' + (rOn ? ' on' : '') + '"><small>' + esc(a.rightKo) + '</small> ' + a.right + '</span>' +
          '</div>' +
          '<div class="cr-ax-bar" role="img" aria-label="' + a.left + ' ' + a.pctL + '% 대 ' + a.right + ' ' + a.pctR + '%">' +
            '<i class="cr-ax-fill l ' + pctW(a.pctL) + '"></i><i class="cr-ax-fill r ' + pctW(a.pctR) + '"></i>' +
          '</div>' +
          '<p class="cr-ax-why">' + esc(a.why) + '</p>' +
        '</div>';
      }).join('') + '</div>' +
      '<p class="cr-disclaimer cr-mbti-note">※ ' + esc(m.disclaimer) + '</p>' +
      '</section>';

    /* ① 핵심 기질 & 일하는 스타일 */
    html += '<section class="card rd-sec cr-sec" id="cr-core">' +
      '<div class="card-head"><h2>① 핵심 기질 · 일하는 스타일</h2><span class="head-note">일간 + 월지 + 십신</span></div>' +
      '<div class="rd-keywords cr-keywords">' + res.core.keywords.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div>' +
      '<p class="rd-lead">' + esc(res.core.lead) + '</p>' +
      '<p class="cr-para">' + esc(res.core.style) + '</p>' +
      '<div class="cr-season"><b>' + esc(res.core.monthLine) + '</b><p>' + esc(res.core.seasonLine) + '</p></div>' +
      '<p class="rd-small">' + esc(res.core.small) + '</p></section>';

    /* ② 잘 맞는 진로 · 직무 TOP 5 */
    html += '<section class="card rd-sec cr-sec" id="cr-jobs">' +
      '<div class="card-head"><h2>② 잘 맞는 진로 · 직무 TOP ' + res.jobs.length + '</h2><span class="head-note">십신 · 오행 균형 기준</span></div>' +
      '<ol class="cr-job-list">' + res.jobs.map(function (j) {
        return '<li class="cr-job" data-domain="' + j.id + '">' +
          '<div class="cr-job-head"><span class="cr-rank">' + j.rank + '</span>' +
          '<b class="cr-job-title">' + esc(j.title) + '</b>' +
          '<span class="cr-job-score">적합도 ' + j.score + '%</span></div>' +
          '<div class="cr-job-bar" aria-hidden="true"><i class="cr-job-fill ' + pctW(j.score) + '"></i></div>' +
          '<div class="cr-job-tags">' + j.jobs.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
          '<p class="cr-job-why">' + esc(j.why) + '</p></li>';
      }).join('') + '</ol></section>';

    /* ③ 강점 vs 주의할 업무 패턴 */
    html += '<section class="card rd-sec cr-sec" id="cr-compare">' +
      '<div class="card-head"><h2>③ 강점 vs 주의할 업무 패턴</h2><span class="head-note">오행 · 십신 기준</span></div>' +
      '<div class="cr-compare-grid">' +
        '<div class="cr-cmp good"><div class="cr-cmp-head"><span class="cr-cmp-badge">강점</span><b>이렇게 일하면 힘이 나요</b></div><ul>' +
          res.compare.strengths.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="cr-cmp warn"><div class="cr-cmp-head"><span class="cr-cmp-badge">주의</span><b>이 패턴은 지치기 쉬워요</b></div><ul>' +
          res.compare.watch.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>' +
      '</div></section>';

    /* ④ 잘 맞는 환경 & 협업 팁 (파트너 MBTI 2유형) */
    var ev = res.env;
    html += '<section class="card rd-sec cr-sec" id="cr-env">' +
      '<div class="card-head"><h2>④ 잘 맞는 환경 · 협업 팁</h2><span class="head-note">' + esc(ev.label) + '</span></div>' +
      '<div class="cr-meter-box">' +
        '<div class="cr-meter"><span class="cr-mtr-lab">조직 · 기관</span><span class="cr-mtr-track"><i class="cr-mtr-fill org ' + pctW(ev.org) + '"></i></span><b>' + ev.org + '%</b></div>' +
        '<div class="cr-meter"><span class="cr-mtr-lab">독립 · 자유직</span><span class="cr-mtr-track"><i class="cr-mtr-fill ind ' + pctW(ev.ind) + '"></i></span><b>' + ev.ind + '%</b></div>' +
        '<p class="cr-meter-comment">' + esc(ev.comment) + '</p>' +
      '</div>' +
      '<div class="cr-sub-head"><b>함께 일하면 좋은 파트너 사주 MBTI</b><span>2유형 추천</span></div>' +
      m.partners.map(function (p) {
        return '<div class="cr-partner"><span class="cr-pt-code">' + esc(p.code) + '</span><div class="cr-pt-body">' +
          '<b>' + esc(p.code) + ' · ' + esc(p.nick) + '</b>' +
          '<small>' + esc(p.label) + '</small>' +
          '<p>' + esc(p.why) + '</p></div></div>';
      }).join('') +
      '<div class="cr-tips">' +
        '<p class="cr-tip"><b>잘 맞는 분야</b>' + esc(ev.jobsText) + ' 같은 곳에서 용신 기운을 쓰면 편안해요.</p>' +
        '<p class="cr-tip"><b>사람의 결</b>' + esc(ev.partnerText) + '</p>' +
        '<p class="cr-tip"><b>만나는 자리</b>' + esc(ev.meetText) + '</p>' +
        '<p class="cr-tip"><b>협업 한마디</b>' + esc(ev.collabText) + '</p>' +
        '<p class="cr-tip warn"><b>주의</b>' + esc(ev.gisinText) + '</p>' +
        (ev.zeroNote ? '<p class="cr-tip"><b>보완</b>' + esc(ev.zeroNote) + '</p>' : '') +
      '</div></section>';

    /* ⑤ 연령 · 상황별 전환 안내 */
    html += '<section class="card rd-sec cr-sec" id="cr-stage">' +
      '<div class="card-head"><h2>⑤ 연령 · 상황별 전환 안내</h2><span class="head-note">' + esc(res.stage.ageText) + '</span></div>' +
      '<span class="cr-stage-badge">' + esc(res.stage.title) + '</span>' +
      '<p class="cr-stage-line">' + esc(res.stage.line) + '</p>' +
      (res.stage.yearLine ? '<div class="cr-stage-year"><b>' + res.stage.year + ' 일 · 커리어 한 줄</b><p>' + esc(res.stage.yearLine) + '</p></div>' : '') +
      '</section>';

    /* AI 코치 연결 — 승진이 코치(기본) · 이든 코치 · 새봄 선생 */
    html += '<section class="card cr-ai-cta" id="cr-ai">' +
      '<div class="cr-ai-top"><img class="cr-ai-av" src="./icons/characters/seungjin.jpg" alt="승진이 코치" width="52" height="52">' +
        '<div class="cr-ai-txt"><b>이 결과, 코치와 더 깊이 이야기해 볼까요?</b>' +
        '<p>내 사주를 읽는 승진이 코치가 이직·승진·제2의 인생 시기까지 같이 설계해 드려요.</p></div></div>' +
      '<button type="button" class="primary cr-ai-btn" data-cr="coach" data-coach="seungjin">승진이 코치에게 더 자세히 물어보기 →</button>' +
      '<div class="cr-ai-alt" role="group" aria-label="다른 코치에게 묻기">' +
        '<button type="button" class="cr-coach-chip" data-cr="coach" data-coach="pilseung"><img src="./icons/characters/pilseung.jpg" alt="" width="24" height="24"><span><b>이든 코치</b><small>학업 · 자격증</small></span></button>' +
        '<button type="button" class="cr-coach-chip" data-cr="coach" data-coach="saebom"><img src="./icons/characters/saebom.jpg" alt="" width="24" height="24"><span><b>새봄 선생</b><small>은퇴 · 제2의 인생</small></span></button>' +
      '</div>' +
      '<p class="cr-ai-note">AI 상담은 이름·생년월일·출생시각 없이 사주 계산 결과와 질문만 전달합니다.</p>' +
      '</section>';

    /* 하단 안내 + 동선 */
    html += '<section class="card rd-note">' +
      '<p class="rd-disclaimer">' + esc(res.disclaimer) + '</p>' +
      '<p class="rd-disclaimer">※ ' + esc(m.disclaimer) + '</p>' +
      '<p class="rd-link"><button type="button" class="link-btn" data-go="guide">앱 안내 · PRO 보기 →</button></p>' +
      '<div class="rd-actions cr-actions">' +
        '<button type="button" class="primary" data-cr="reading">내 사주풀이 보기 →</button>' +
        '<button type="button" class="ghost" data-cr="change">다시 입력</button>' +
        '<button type="button" class="ghost" data-cr="manse">만세력 보기</button>' +
      '</div></section>';
    return html;
  }
  function careerCopy() {
    var ch = state.rdChart;
    if (!ch) return;
    var res = buildCareerResult(ch);
    if (!res) return;
    var text = res.copyText;
    copyText(text).then(function (ok) {
      if (ok) toast('사주 MBTI 결과를 복사했습니다. 카톡·SNS에 붙여넣어 공유하세요');
      else openAsk({
        msg: '사주 MBTI 결과 — 글자를 길게 눌러 전체 선택한 뒤 복사하세요',
        text: text,
        hint: '이 화면에서는 자동 복사가 되지 않아 글자를 직접 골라 복사합니다.',
        okLabel: '닫기'
      });
    });
  }
  function careerAction(act, el) {
    var ch = state.rdChart;
    if (act === 'input' || act === 'change') {
      renderRdSavedOptions();
      if (ch) writeReadingForm(ch.input);
      if (act === 'change') {
        rdName.value = ''; rdSaved.value = '';
        state.rdRecordId = null; state.rdMemo = '';
      }
      showReadingError('');
      state.careerIntent = true;
      state.aiIntent = false; state.aiPendingChar = null;
      state.rdForceInput = true;
      go('reading');
      return;
    }
    if (!ch) return;
    if (act === 'copy') { careerCopy(); return; }
    if (act === 'coach') {
      var id = el && el.getAttribute('data-coach');
      if (id) { state.rdForceInput = false; goAiChar(id); }
      return;
    }
    if (act === 'reading') { state.rdForceInput = false; state.rdTab = 'basic'; go('reading'); return; }
    if (act === 'manse') { readingAction('manse'); return; }
  }
  function pickCareer(id) {
    var rec = null;
    loadPersons().forEach(function (x) { if (x.id === id) rec = x; });
    if (!rec) return;
    var ok = computeReading({ name: rec.name || '', gender: rec.gender === 'F' ? 'F' : 'M', cal: rec.cal || 'solar',
      y: rec.y, m: rec.m, d: rec.d, hourKey: rec.hourKey || 'none', trueSolar: !!rec.trueSolar, jaSi: rec.jaSi === 'jo' ? 'jo' : 'ya' });
    if (ok) { renderCareerScreen(); toast('「' + (rec.name || '이름 없음') + '」 명식으로 바꿨습니다'); }
  }

  /* ══════════════════════════ 연애 · 이상형 탭 (v2.8.2) ══════════════════════════
     · 같은 명식(state.rdChart)을 그대로 써서 진로 탭과 오가며 즉시 전환 (재입력 0)
     · 계산·해설은 js/godam-career.js GodamCareer.buildLove — 오프라인 · 결정적 · 외부 API 0원 */
  function buildLoveResult(ch) {
    if (!CAREER || !ch || !CAREER.buildLove) return null;
    if (state.careerLoveChart === ch && state.careerLoveResult) return state.careerLoveResult;
    var res = CAREER.buildLove(ch, { now: NOW, nowYear: NOW_YEAR });
    state.careerLoveChart = ch; state.careerLoveResult = res;
    return res;
  }
  function loveHeartSvg() {
    return '<svg viewBox="0 0 24 24"><path d="M12 20.2c-.3 0-.5-.1-.7-.3C7 16.6 3.9 13.9 3.9 10.3 3.9 7.8 5.9 5.8 8.3 5.8c1.5 0 2.9.7 3.7 1.9.8-1.2 2.2-1.9 3.7-1.9 2.4 0 4.4 2 4.4 4.5 0 3.6-3.1 6.3-7.4 9.6-.2.2-.4.3-.7.3z"/>' +
      '<path d="M18.4 3l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z"/></svg>';
  }
  /* 사주가 없을 때 — 연애·이상형 탭 빈 상태 (입력 안내 + 저장 명식 원터치 칩) */
  function loveEmptyHtml() {
    var disc = CAREER && CAREER.LOVE_DISCLAIMER ? CAREER.LOVE_DISCLAIMER : '공식 심리검사가 아닌, 사주 오행·십신을 바탕으로 풀이한 재미·탐색용 분석입니다.';
    var lvYr = newYearTargetYear(new Date());
    var html = '<section class="card lv-empty" id="lv-empty">' +
      '<div class="lv-empty-icon" aria-hidden="true">' + loveHeartSvg() + '</div>' +
      '<h3 class="lv-empty-title">연애 · 이상형 분석</h3>' +
      '<p class="lv-empty-desc">생년월일시만 넣으면 오행·십신으로 <b>내 연애 스타일</b>과 <b>잘 맞는 이상형</b>, <b>찰떡 궁합 사주 MBTI</b>, <b>연애 강점·주의 갈등 패턴</b>, <b>' + lvYr + ' 연애 흐름</b>까지 풀어 드려요.</p>' +
      '<ul class="lv-empty-points">' +
        '<li><b>내 연애 스타일 10유형</b> — 일간 음양·오행과 십신 비중으로 보는 연애 유형·키워드 3</li>' +
        '<li><b>이상형 첫인상·말투·편안한 기운</b> — 용신·희신 기운과 찰떡 궁합 사주 MBTI 2유형</li>' +
        '<li><b>연애 강점 vs 주의 패턴 · 만남의 자리 · ' + lvYr + ' 흐름</b> — 월하 선생에게 이어서 질문</li>' +
      '</ul>' +
      '<button type="button" class="primary lv-empty-btn" data-cr="input">사주 입력하러 가기 →</button>' +
      '<p class="lv-disclaimer">※ ' + esc(disc) + '</p>' +
      '</section>';
    var list = loadPersons();
    if (list.length) {
      html += '<section class="card cr-empty-saved"><div class="card-head"><h2>저장된 명식에서 바로 보기</h2><span class="head-note">한 번 눌러 분석</span></div>' +
        '<div class="cr-saved-list">' + list.slice(0, 10).map(function (r) {
          return '<button type="button" class="cr-saved-btn" data-crpick="' + esc(r.id) + '" aria-label="' + esc(r.name || '이름 없음') + ' 명식으로 연애·이상형 보기">' +
            '<b>' + esc(r.name || '이름 없음') + '</b><small>' + (r.gender === 'F' ? '여' : '남') + ' · ' + esc(r.y) + '년생</small></button>';
        }).join('') + '</div></section>';
    }
    return html;
  }
  function renderLove(ch) {
    var res = buildLoveResult(ch);
    if (!res) return '';
    var nm = ch.input.name || '이름 없음';
    var t = res.type, id = res.ideal, mt = res.meet;
    var html = '';

    /* 머리 — 명식 요약 + 다른 사주 전환 칩 (진로 탭과 같은 모양·같은 값) */
    html += '<section class="card rd-hero lv-head">' +
      '<div class="rd-hero-top"><b class="rd-name">' + esc(nm) + '</b>' +
      '<span class="ib-badge">' + (ch.gender === 'M' ? '남' : '여') + '</span>' +
      '<span class="ib-zodiac">' + esc(ch.zodiac) + '</span>' +
      '<button type="button" class="rd-change" data-cr="change" aria-label="다른 사주 입력">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>다른 사주 입력</button></div>' +
      '<p class="rd-birth">' + esc(res.birthLine) + '</p>' +
      '<div class="cr-hero-chips">' + res.heroChips.map(function (x, i) { return '<span class="cr-hchip' + (i === 3 ? ' yong' : '') + '">' + esc(x) + '</span>'; }).join('') + '</div>' +
      careerQuickHtml(ch) + '</section>';

    /* 히어로 — 내 연애 스타일 (로즈·플럼 × 샴페인 골드) */
    html += '<section class="card lv-hero" id="lv-hero">' +
      '<div class="lv-hero-top"><div class="lv-badge-col">' +
        '<span class="lv-eyebrow">내 연애 스타일</span>' +
        '<span class="lv-badge" id="lv-type">' + esc(t.badge) + '</span>' +
      '</div><div class="lv-kws">' + t.keywords.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div></div>' +
      '<p class="lv-why" id="lv-why">' + esc(t.why) + '</p>' +
      '<p class="lv-desc" id="lv-desc">' + esc(t.desc) + '</p>' +
      '<div class="lv-actions">' +
        '<button type="button" class="primary lv-copy-btn" id="lv-copy" data-lv="copy">내 연애·이상형 결과 복사</button>' +
        '<span class="lv-copy-hint">카톡·SNS 공유용</span>' +
      '</div>' +
      '<p class="lv-disclaimer lv-hero-note">※ ' + esc(res.disclaimer) + '</p>' +
      '</section>';

    /* ① 잘 맞는 이상형 유형 & 분위기 */
    html += '<section class="card rd-sec lv-sec" id="lv-ideal">' +
      '<div class="card-head"><h2>① 잘 맞는 이상형 유형 & 분위기</h2><span class="head-note">용신 ' + esc(id.elemHanja) + ' · 희신 ' + esc(id.heesinHanja) + ' 기운</span></div>' +
      '<div class="lv-ideal-grid">' +
        '<div class="lv-ideal-item"><b>첫인상 · 분위기</b><p class="lv-look">' + esc(id.look) + '</p></div>' +
        '<div class="lv-ideal-item"><b>성격 · 말투</b><p class="lv-talk">' + esc(id.talk) + '</p></div>' +
        '<div class="lv-ideal-item"><b>함께 있을 때 편안한 기운</b><p class="lv-eco">' + esc(id.eco) + '</p><p class="lv-sub">' + esc(id.heesin) + '</p></div>' +
        '<div class="lv-ideal-item"><b>이런 사람</b><p>' + esc(id.who) + ' — 역할: ' + esc(id.roles.join(' · ')) + '</p><p class="lv-sub lv-zodiac">용신 띠 ' + esc(id.zodiacText) + '</p></div>' +
      '</div>' +
      (id.zeroNote ? '<p class="lv-tip"><b>보완 오행</b>' + esc(id.zeroNote) + '</p>' : '') +
      '<div class="lv-sub-head"><b>찰떡 궁합 사주 MBTI</b><span>2유형 추천</span></div>' +
      res.partners.map(function (p) {
        return '<div class="lv-partner"><span class="lv-pt-code">' + esc(p.code) + '</span><div class="lv-pt-body">' +
          '<b>' + esc(p.code) + ' · ' + esc(p.nick) + '</b>' +
          '<small>' + esc(p.label) + '</small>' +
          '<p>' + esc(p.why) + '</p></div></div>';
      }).join('') +
      '</section>';

    /* ② 연애 강점 vs 주의할 갈등 패턴 */
    html += '<section class="card rd-sec lv-sec" id="lv-compare">' +
      '<div class="card-head"><h2>② 연애 강점 vs 주의할 갈등 패턴</h2><span class="head-note">일간 · 십신 · 오행 기준</span></div>' +
      '<div class="cr-compare-grid">' +
        '<div class="cr-cmp good"><div class="cr-cmp-head"><span class="cr-cmp-badge">강점</span><b>이렇게 사랑하면 빛나요</b></div><ul>' +
          res.compare.strengths.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="cr-cmp warn"><div class="cr-cmp-head"><span class="cr-cmp-badge">주의</span><b>이 패턴은 지치기 쉬워요</b></div><ul>' +
          res.compare.watch.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>' +
      '</div></section>';

    /* ③ 만남의 자리 & {기준 연도} {간지}년 연애 흐름 (v3.1.3 자동 전환) */
    var mtYr = mt.year || newYearTargetYear(new Date());
    html += '<section class="card rd-sec lv-sec" id="lv-meet">' +
      '<div class="card-head"><h2>③ 만남의 자리 · ' + mtYr + ' 연애 흐름</h2><span class="head-note">용신 ' + esc(id.elemHanja) + '(' + esc(id.elemKo) + ') 기운</span></div>' +
      '<div class="lv-meet-box"><b>이런 자리에서 인연을 만나기 좋아요</b><p>' + esc(mt.place) + '</p>' +
        '<div class="lv-meet-chips">' + mt.chips.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>' +
      '</div>' +
      (mt.yearLine ? '<div class="lv-year"><b>' + mtYr + ' ' + esc(mt.name || '') + '년 연애 흐름</b><p>' + esc(mt.yearLine) + '</p></div>' : '') +
      '</section>';

    /* AI 상담 연결 — 월하 선생(wolha) · 다온 언니(daon) · 서연 쌤(yeonmot) */
    html += '<section class="card lv-ai-cta" id="lv-ai">' +
      '<div class="lv-ai-top"><img class="lv-ai-av" src="./icons/characters/wolha.jpg" alt="월하 선생" width="52" height="52">' +
        '<div class="lv-ai-txt"><b>이 결과, 월하 선생과 더 깊이 이야기해 볼까요?</b>' +
        '<p>달빛 아래처럼 몽글하게 연애운을 보는 상담가가 내 사주 인연을 이어서 풀어 드려요.</p></div></div>' +
      '<button type="button" class="primary lv-ai-btn" data-lv="coach" data-coach="wolha">월하 선생에게 더 자세히 물어보기 →</button>' +
      '<div class="lv-ai-alt" role="group" aria-label="다른 상담가에게 묻기">' +
        '<button type="button" class="lv-coach-chip" data-lv="coach" data-coach="daon"><img src="./icons/characters/daon.jpg" alt="" width="24" height="24"><span><b>다온 언니</b><small>연애 · 감정</small></span></button>' +
        '<button type="button" class="lv-coach-chip" data-lv="coach" data-coach="yeonmot"><img src="./icons/characters/yeonmot.jpg" alt="" width="24" height="24"><span><b>서연 쌤</b><small>마음 · 관계</small></span></button>' +
      '</div>' +
      '<p class="lv-ai-note">AI 상담은 이름·생년월일·출생시각 없이 사주 계산 결과와 질문만 전달합니다.</p>' +
      '<p class="lv-disclaimer">※ ' + esc(res.disclaimer) + '</p>' +
      '</section>';

    /* 하단 안내 + 동선 */
    html += '<section class="card rd-note">' +
      '<p class="rd-disclaimer">사주 규칙(일간 음양·오행·십신·용신) 기반 참고 해설입니다 — 인연은 타고난 결일 뿐, 만남과 노력으로 넓어집니다. 더 깊은 이야기는 위 월하 선생에게 이어서 물어보세요.</p>' +
      '<p class="rd-disclaimer">※ ' + esc(res.disclaimer) + '</p>' +
      '<p class="rd-link"><button type="button" class="link-btn" data-go="guide">앱 안내 · PRO 보기 →</button></p>' +
      '<div class="rd-actions lv-actions-row">' +
        '<button type="button" class="primary" data-cr="reading">내 사주풀이 보기 →</button>' +
        '<button type="button" class="ghost" data-cr="change">다시 입력</button>' +
        '<button type="button" class="ghost" data-cr="manse">만세력 보기</button>' +
      '</div></section>';
    return html;
  }
  function loveCopy() {
    var ch = state.rdChart;
    if (!ch) return;
    var res = buildLoveResult(ch);
    if (!res) return;
    var text = res.copyText;
    copyText(text).then(function (ok) {
      if (ok) toast('연애·이상형 결과를 복사했습니다. 카톡·SNS에 붙여넣어 공유하세요');
      else openAsk({
        msg: '연애·이상형 결과 — 글자를 길게 눌러 전체 선택한 뒤 복사하세요',
        text: text,
        hint: '이 화면에서는 자동 복사가 되지 않아 글자를 직접 골라 복사합니다.',
        okLabel: '닫기'
      });
    });
  }
  function loveAction(act, el) {
    if (act === 'copy') { loveCopy(); return; }
    var ch = state.rdChart;
    if (!ch) return;
    if (act === 'coach') {
      var id = el && el.getAttribute('data-coach');
      if (id) { state.rdForceInput = false; goAiChar(id); }
      return;
    }
  }
  function setCareerTab(tab) {
    tab = tab === 'love' ? 'love' : 'mbti';
    if (state.careerTab === tab) return;
    state.careerTab = tab;
    renderCareerScreen();
  }

  /* ══════════════════════════════ AI 상담 (v2.4.0) ══════════════════════════════
     · 캐릭터 14종 갤러리(등급 필터) → 대화 화면(광고 없는 첫인사 + 내 사주 맞춤 한 줄 요약)
     · 실제 AI 질문은 강제 팝업 없이 — 추천 질문 칩·입력 후 대화 안 v3 선택 버튼으로만
       [짧은 광고 보고 1회 질문하기] / [복채 내고 바로 계속 묻기]
     · Phase 1: 실제 외부 호출 0 · 광고 0 · 결제 0 — 미리보기 답변만 표시 (v2.7.0: AI 질문은 실서버 응답)
     · 대화는 사주 키 × 캐릭터별로 localStorage('godam.free.v1.chat.v1')에 저장         */
  var AI = window.GodamAI;

  /* v2.4.1: 초상 이미지 로드 실패 시에만 기존 SVG 뱃지로 폴백 (CSP 가 인라인 onerror 를 막아 위임 리스너로 처리) */
  document.addEventListener('error', function (ev) {
    var img = ev.target;
    if (!img || img.tagName !== 'IMG' || !img.classList || !img.classList.contains('ai-av-img')) return;
    var host = img.parentNode;
    if (!host || !host.getAttribute || host.getAttribute('data-avfb') === '1') return;
    host.setAttribute('data-avfb', '1');
    host.innerHTML = AI.badgeSvg(host.getAttribute('data-av') || '', parseInt(host.getAttribute('data-avsize'), 10) || 84);
  }, true);

  var AI_TAG = { greet: '첫인사 · 무료', summary: '오프라인 맞춤 요약', ai: 'AI 생성', demo: 'AI 생성(미리보기)', offline: '자동 안내(오프라인)', safety: '안전 안내' };
  var AI_GRADE_RIBBON = { free: '무료', unlock: '해금', premium: '프리미엄' };

  function aiCtx() { return AI.buildContext(state.rdChart, new Date()); }
  function aiStore() { return AI.loadChatStore(); }
  function aiTone() { return aiStore().prefs.haruTone === 'jon' ? 'jon' : 'ban'; }
  function aiChartKey() { return AI.chartKey(state.rdChart, state.rdRecordId); }

  function ensureAiSession(store, charId, ctx, tone) {
    var ckey = aiChartKey();
    var s = AI.getSession(store, ckey, charId);
    if (!s) {
      s = { msgs: [], pending: null, updatedAt: Date.now() };
      var t0 = Date.now();
      s.msgs.push({ r: 'a', kind: 'greet', t: AI.greeting(charId, tone, ctx), ts: t0 });
      s.msgs.push({ r: 'a', kind: 'summary', t: AI.summary(charId, tone, ctx), ts: t0 + 1 });
      AI.putSession(store, ckey, charId, s);
    }
    return s;
  }

  function aiScrollTo(sel) {
    var el = $(sel);
    if (!el) return;
    var top = el.getBoundingClientRect().top + (window.pageYOffset || 0) - 62;
    if (window.scrollTo) window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  /* ── 거절리 화면 ── */
  /* v2.9.0: 마지막으로 받은 quota (무료 맛보기 남은 횟수 freeLeft) — 응답 quota 우선, 없으면 토큰 발급 때 보관한 값 */
  function aiLastQuota() { return state.ai.quota || (AI.Adapter && AI.Adapter.lastQuota) || null; }
  /* v3.0.6: AI 상담 히어로 하단 조용한 1줄 멤버십 링크 칩 — 누르면 #membership-modal */
  var membReturnFocus = null;
  function aiMembLinkHtml() {
    return '<button type="button" class="ai-memb-link" id="ai-memb-link" data-memb="open" aria-haspopup="dialog" aria-controls="membership-modal">월 4,900원 멤버십 안내 →</button>';
  }
  function openMembership() {
    var mask = $('#membership-modal');
    if (!mask) return;
    membReturnFocus = document.activeElement;
    mask.hidden = false;
    var body = $('#membership-body');
    if (body) body.scrollTop = 0;
    var x = $('#membership-close-x');
    if (x) { try { x.focus(); } catch (e) { /* ignore */ } }
  }
  function closeMembership() {
    var mask = $('#membership-modal');
    if (mask) mask.hidden = true;
    if (membReturnFocus && membReturnFocus.focus) { try { membReturnFocus.focus(); } catch (e) { /* ignore */ } }
    membReturnFocus = null;
  }
  function aiGalleryHtml(ch) {
    var hasChart = !!ch;   /* v2.9.2: 사주가 없어도 홈 ✨ AI 상담 → 14명 캐릭터 갤러리부터 바로 보여 준다 */
    var ctx = hasChart ? aiCtx() : null;
    var nm = (hasChart && ch.input && ch.input.name) ? ch.input.name : '내 사주';
    var counts = AI.gradeCounts();
    var q0 = aiLastQuota();
    var trialChip = (q0 && typeof q0.freeLeft === 'number')
      ? (q0.freeLeft > 0 ? '첫 2회 무료 맛보기 · 남은 ' + q0.freeLeft + '회' : '첫 2회 무료 맛보기 사용 완료')
      : '첫 2회 무료 맛보기 (광고·복채 없음)';
    var html = '';
    if (!hasChart) {
      /* v2.9.2: 사주 입력 전 — 부드러운 안내 배너(캐릭터 먼저 고르기 → 사주 입력 → 그 캐릭터 대화) */
      html += '<div class="ai-nosaju-note" id="ai-nosaju-note" role="note">' +
        '<span class="ai-nosaju-ico" aria-hidden="true">🌱</span>' +
        '<div><b>캐릭터를 먼저 골라 보세요 — 사주를 넣으면 맞춤 첫인사를 바로 드려요.</b>' +
        '<small>캐릭터를 누르면 사주 입력으로 이어지고, 입력을 마치면 고른 캐릭터와의 대화가 바로 열려요.</small></div></div>';
    }
    html += '<section class="ai-hero" id="ai-hero">' +
      '<div class="ai-hero-badge"><span aria-hidden="true">✨</span>첫 2회 무료 맛보기 · 광고 없음 · 로그인 없음</div>' +
      (hasChart
        ? '<h2 class="ai-hero-title">캐릭터를 고르면 <em>첫인사</em>와 <em>내 사주 맞춤 한 줄 요약</em>을 광고 없이 바로 들려 드려요!</h2>' +
          '<p class="ai-hero-sub">14명 캐릭터를 골라 보세요 — 실제 AI 질문은 <b>첫 2회 무료 맛보기</b>, 그 뒤엔 짧은 광고 1편 또는 복채 패스.</p>' +
          '<div class="ai-hero-chips">' +
          '<span class="ai-hchip who">' + esc(nm) + ' 님</span>' +
          '<span class="ai-hchip">일간 ' + esc(ctx.dmHanja) + '</span>' +
          '<span class="ai-hchip yong">용신 ' + esc(ctx.yh) + '(' + esc(ctx.yko) + ')</span>' +
          '<span class="ai-hchip">' + esc(ctx.year) + ' ' + esc(ctx.yearPillar) + '년</span>' +
          '<span class="ai-hchip trial">🎁 ' + esc(trialChip) + '</span>' + aiCreditChipHtml() +
          '</div>' + aiMembLinkHtml() + '</section>'
        : '<h2 class="ai-hero-title">사주를 넣으면 <em>고른 캐릭터</em>가 <em>맞춤 첫인사</em>와 <em>내 사주 한 줄 요약</em>을 광고 없이 바로 들려 드려요!</h2>' +
          '<p class="ai-hero-sub">14명 캐릭터를 고른 뒤 사주를 넣으면 그 캐릭터와의 대화로 바로 이어집니다 — 실제 AI 질문은 <b>첫 2회 무료 맛보기</b>, 그 뒤엔 짧은 광고 1편 또는 복채 패스.</p>' +
          '<div class="ai-hero-chips">' +
          '<span class="ai-hchip trial">🎁 ' + esc(trialChip) + '</span>' + aiCreditChipHtml() +
          '</div>' + aiMembLinkHtml() + '</section>');

    html += '<div class="ai-filters" role="group" aria-label="캐릭터 등급">' + AI.FILTERS.map(function (f) {
      var n = f.key === 'all' ? counts.all : counts[f.key];
      var on = state.ai.filter === f.key;
      return '<button type="button" class="ai-filter' + (on ? ' active' : '') + '" data-aifilter="' + f.key + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + f.label + ' ' + n + '</button>';
    }).join('') + '</div>';

    html += '<p class="ai-grade-legend" id="ai-grade-legend">' +
      '<span class="lg free"><b>무료 ' + counts.free + '명</b> 첫인사·요약 무료 · 첫 2회 무료 질문</span>' +
      '<span class="lg unlock"><b>해금 ' + counts.unlock + '명</b> 광고 2편 또는 복채로 해금</span>' +
      '<span class="lg premium"><b>프리미엄 ' + counts.premium + '명</b> 복채 패스로 해금</span></p>';

    html += '<div class="ai-grid" id="ai-grid">' + AI.CHARACTERS.filter(function (c) {
      return state.ai.filter === 'all' || c.grade === state.ai.filter;
    }).map(function (c) {
      var locked = c.grade !== 'free';
      var hint = hasChart
        ? (c.grade === 'free' ? '무료 첫인사 · 즉시 요약' : (c.grade === 'unlock' ? '광고·복채로 해금 · 미리보기 무료' : '복채 패스로 해금 · 미리보기 무료'))
        : (c.grade === 'free' ? '사주 넣으면 무료 첫인사' : '사주 넣으면 미리보기 무료');
      return '<button type="button" class="ai-cc grade-' + c.grade + '" data-aichar="' + c.id + '" data-grade="' + c.grade + '" aria-label="' + esc(c.name) + ' — ' + esc(c.tagline) + '">' +
        '<span class="ai-cc-ribbon ' + c.grade + '">' + AI_GRADE_RIBBON[c.grade] + (locked ? ' <i aria-hidden="true">🔒</i>' : '') + '</span>' +
        '<span class="ai-cc-badge">' + AI.avatarHtml(c.id, 84) + '</span>' +
        '<b class="ai-cc-name">' + esc(c.name) + '</b>' +
        '<span class="ai-cc-tag">' + esc(c.tagline) + '</span>' +
        '<span class="ai-cc-fields">' + c.fields.map(function (f) { return '<i>' + esc(f) + '</i>'; }).join('') + '</span>' +
        '<span class="ai-cc-hint">' + hint + '</span>' +
        '</button>';
    }).join('') + '</div>';

    html += '<p class="ai-gallery-note">' + esc(AI.DISCLAIMER_AI) +
      ' 실제 AI 질문은 <b>첫 2회 무료 맛보기</b> 뒤부터 <b>선택형</b>(짧은 광고 1편 또는 복채 패스)으로 열립니다 — 강제 팝업은 없어요. 크레딧이 없거나 서버가 잠시 쉬는 때에는 자동 안내로 답해 드려요.</p>';
    return html;
  }

  /* ── 대화 화면 ── */
  function aiBubbleHtml(c, m, anim) {
    var isU = m.r === 'u';
    var ac = anim ? ' anim' : '';
    if (isU) {
      return '<div class="ai-msg u k-q" data-kind="q">' +
        '<div class="ai-bubble"><p>' + esc(m.t) + '</p></div></div>';
    }
    var isSummary = m.kind === 'summary';
    var tag = AI_TAG[m.kind] || 'AI 생성(미리보기)';
    return '<div class="ai-msg a k-' + m.kind + (isSummary ? ' is-summary' : '') + ac + '" data-kind="' + m.kind + '">' +
      '<span class="ai-msg-av">' + AI.avatarHtml(c.id, 36, { lazy: false }) + '</span>' +
      '<div class="ai-bubble">' +
        '<div class="ai-bubble-head"><b>' + esc(c.name) + '</b>' +
        '<span class="ai-tag t-' + m.kind + '">' + (isSummary ? '✨ ' : '') + esc(tag) + '</span>' +
        '<button type="button" class="ai-read" data-airead="1" aria-pressed="false" aria-label="이 답변 읽어 주기">🔊 읽기</button></div>' +
        (isSummary ? '<div class="ai-sum-label">내 사주 맞춤 한 줄 요약</div>' : '') +
        '<p>' + esc(m.t) + '</p>' +
      '</div></div>';
  }

  function aiPassSheetHtml() {
    var opts = [
      ['복채 10회', '1,900원', '질문 10번'],
      ['복채 50회', '6,900원', '1회당 138원'],
      ['월간 라이트', '4,900원/월', '하루 20회까지']
    ];
    return '<div class="ai-pass-head"><b>복채 패스</b><span>정식 출시 후 Google Play 결제로 열립니다</span></div>' +
      '<div class="ai-pass-opts">' + opts.map(function (o) {
        return '<button type="button" class="ai-pass-opt" data-aipassopt="' + esc(o[0]) + '"><b>' + esc(o[0]) + '</b><span>' + esc(o[1]) + '</span><small>' + esc(o[2]) + '</small></button>';
      }).join('') + '</div>' +
      '<p class="ai-pass-note">지금은 실제 결제가 없습니다 — 버튼을 눌러도 금액이 청구되지 않아요.</p>' +
      '<button type="button" class="ai-pass-close" data-aipassclose="1">닫기</button>';
  }

  function aiChatHtml(ch, charId) {
    var ctx = aiCtx();
    var c = AI.get(charId);
    if (!c) return aiGalleryHtml(ch);
    var tone = aiTone();
    var store = aiStore();
    var session = ensureAiSession(store, charId, ctx, tone);
    var ui = state.ai.ui || {};
    var animate = !!state.ai.animate;
    state.ai.animate = false;

    var bubbles = session.msgs.map(function (m, i) {
      return aiBubbleHtml(c, m, animate && (m.kind === 'greet' || m.kind === 'summary'));
    }).join('');
    /* v2.7.0: 실서버 응답을 기다리는 동안 보여 주는 말풍선 자리 */
    var typingHtml = state.ai.busy
      ? '<div class="ai-typing" id="ai-typing" role="status" aria-live="polite"><span class="ai-typing-dot" aria-hidden="true"></span><span>사주를 읽고 AI가 답을 쓰는 중…</span></div>'
      : '';

    var choiceHtml = '';
    if (session.pending) {
      choiceHtml = '<div class="ai-choice" id="ai-choice">' +
        '<p class="ai-choice-title">무료 맛보기 2회를 다 썼어요</p>' +
        '<p class="ai-choice-sub">짧은 광고 1편으로 1회를 받거나, 복채 패스로 이어서 물어보세요 — 강제 팝업 없이 원할 때만.</p>' +
        '<button type="button" class="ai-choice-btn ad" data-aichoice="ad"><span aria-hidden="true">🎬</span> 짧은 광고 보고 1회 질문하기 (하루 5회)</button>' +
        '<button type="button" class="ai-choice-btn pass" data-aichoice="pass"><span aria-hidden="true">🪙</span> 복채 내고 바로 계속 묻기</button>' +
        (ui.ad ? '<div class="ai-ad-notice" id="ai-ad-notice"><b>정식 출시 후 15초 광고 1편으로 실제 AI 답변 1회가 열립니다. (하루 5회까지)</b>' +
          '<span>지금은 미리보기 모드 — 오프라인 규칙 답변을 바로 볼 수 있어요.</span>' +
          '<button type="button" class="ai-preview-btn" data-aipreview="1">미리보기 답변 보기</button></div>' : '') +
        (ui.sheet ? '<div class="ai-pass-sheet" id="ai-pass-sheet">' + aiPassSheetHtml() + '</div>' : '') +
        '</div>';
    }

    /* v2.9.0: 첫 2회 무료 맛보기 배지 + 남은 횟수(서버 quota.freeLeft) */
    var qNow = aiLastQuota();
    var trialLeft = (qNow && typeof qNow.freeLeft === 'number') ? qNow.freeLeft : null;
    var trialState = trialLeft === null ? '광고·복채 없이 바로 질문'
      : (trialLeft > 0 ? '남은 ' + trialLeft + '회' : '사용 완료 — 광고 1편 또는 복채 패스로 계속');
    var trialHtml = '<div class="ai-trial' + (trialLeft === 0 ? ' done' : '') + '" id="ai-trial">' +
      '<span class="ai-trial-badge">🎁 첫 2회 무료 맛보기</span><span class="ai-trial-txt">' + esc(trialState) + '</span></div>';

    var chipHtml = '<div class="ai-chips" role="group" aria-label="추천 질문">' + AI.chips(charId, ctx).map(function (q) {
      return '<button type="button" class="ai-chip" data-aichip="' + esc(q) + '">' + esc(q) + '</button>';
    }).join('') + '</div>';

    var toneHtml = charId === 'haru'
      ? '<div class="ai-tone" role="group" aria-label="하루 말투">' +
        '<button type="button" class="ai-tone-btn' + (tone === 'ban' ? ' active' : '') + '" data-aitone="ban" aria-pressed="' + (tone === 'ban' ? 'true' : 'false') + '">반말</button>' +
        '<button type="button" class="ai-tone-btn' + (tone === 'jon' ? ' active' : '') + '" data-aitone="jon" aria-pressed="' + (tone === 'jon' ? 'true' : 'false') + '">존댓말</button></div>'
      : '';

    return '<section class="ai-chat" id="ai-chat" data-char="' + charId + '" data-grade="' + c.grade + '">' +
      '<header class="ai-chat-head">' +
        '<button type="button" class="ai-back" data-aiback="1" aria-label="캐릭터 갤러리로">‹ 갤러리</button>' +
        '<span class="ai-chat-who">' + AI.avatarHtml(charId, 42, { lazy: false }) + '<b>' + esc(c.name) + '</b><small>' + esc(c.fields.join(' · ')) + '</small></span>' +
        '<button type="button" class="ai-clear" data-aiclear="1">대화 지우기</button>' +
      '</header>' +
      '<div class="ai-chat-meta"><span class="ai-chat-grade ' + c.grade + '">' + (c.grade === 'free' ? '무료 캐릭터' : (c.grade === 'unlock' ? '해금 캐릭터' : '프리미엄 캐릭터')) + '</span>' + aiCreditChipHtml() + '</div>' +
      trialHtml +
      '<div class="ai-chat-bar"><span class="ai-mode">AI 상담 연결됨 · 첫인사·요약 무료 · 음성 무료</span>' + toneHtml + '</div>' +
      '<p class="ai-privacy">이름·생년월일·출생시각은 AI에 보내지 않고, 사주 계산 결과와 질문만 전달해요.</p>' +
      '<div class="ai-msgs" id="ai-msgs">' + bubbles + typingHtml + choiceHtml + '</div>' +
      chipHtml +
      '<form class="ai-form" id="ai-form" autocomplete="off" novalidate>' +
        '<textarea id="ai-input" rows="1" maxlength="' + AI.MAX_Q + '" placeholder="질문을 입력하세요" aria-label="질문 입력"></textarea>' +
        '<span class="ai-count" id="ai-count">0/' + AI.MAX_Q + '</span>' +
        '<button type="button" class="ai-mic" id="ai-mic" data-aimic="1" aria-label="음성으로 질문하기" aria-pressed="false">🎤</button>' +
        '<button type="submit" class="ai-send" id="ai-send" aria-label="질문 보내기">➤</button>' +
      '</form>' +
      '<p class="ai-voice-status" id="ai-voice-status" role="status" aria-live="polite" hidden></p>' +
      '<p class="ai-legal"><button type="button" class="ai-link" data-aiinfo="guide">AI 상담 안내</button> · ' +
        '<button type="button" class="ai-link" data-aiinfo="report">신고(준비 중)</button><br>' + esc(AI.LEGAL_LINE) + '</p>' +
      '</section>';
  }

  /* v2.9.2: #screen-ai (AI 캐릭터 상담 독립 화면) — 사주가 없으면 갤러리(안내 배너 + 14명)만, 있으면 갤러리 또는 캐릭터 대화 */
  function aiPaneHtml(ch) {
    if (state.ai.view === 'chat' && state.ai.charId && AI.get(state.ai.charId)) {
      if (!ch) { state.ai.view = 'gallery'; state.ai.charId = null; }
      else return aiChatHtml(ch, state.ai.charId);
    }
    return aiGalleryHtml(ch);
  }

  function aiTopChange(action) {
    /* v2.9.2: AI 캐릭터 상담 화면의 상단 「다른 사주」 → 내 사주풀이 입력 → 제출하면 새 사주로 AI 화면(갤러리) 복귀 */
    if (action !== 'change') return;
    renderRdSavedOptions();
    if (state.rdChart) writeReadingForm(state.rdChart.input);
    rdName.value = ''; rdSaved.value = '';
    state.rdRecordId = null; state.rdMemo = '';
    state.aiPendingChar = null;
    state.aiIntent = true;          /* computeReading → 새 사주로 AI 캐릭터 상담 화면(갤러리) */
    state.rdForceInput = true;
    showReadingError('');
    go('reading');
    try { rdName.focus(); } catch (e) { /* ignore */ }
  }

  function syncAiChrome() {
    var tb = $('#ai-top-change'), sp = $('#ai-top-spacer');
    var has = !!state.rdChart;
    if (tb) tb.hidden = !has;
    if (sp) sp.hidden = has;
  }

  function renderAiScreen() {
    syncAiChrome();
    repaintAi();
  }

  function repaintAi() {
    stopAiSpeech(); stopAiMic();
    var host = $('#ai-body');
    if (!host) return;
    host.innerHTML = aiPaneHtml(state.rdChart);
  }

  function openAiChar(id) {
    if (!AI.get(id)) return;
    if (!state.rdChart) {
      /* v2.9.2: 사주가 아직 없으면 — 고른 캐릭터를 기억한 채 내 사주풀이 입력으로 안내 → 넣으면 그 캐릭터 대화로 직행 */
      state.aiPendingChar = id;
      state.aiIntent = false;
      state.ai.view = 'gallery'; state.ai.charId = null; state.ai.ui = {};
      state.rdForceInput = true;
      go('reading');
      return;
    }
    state.ai.charId = id; state.ai.view = 'chat'; state.ai.ui = {}; state.ai.animate = true;
    /* v3.0: 홈 AI 도사 가로 슬라이드에서 탭해도 #screen-ai 해당 캐릭터 대화로 바로 이동 */
    if (state.screen !== 'ai') { go('ai'); return; }
    repaintAi();
    window.scrollTo(0, 0);
  }
  function backToAiGallery() {
    state.ai.view = 'gallery'; state.ai.charId = null; state.ai.ui = {};
    repaintAi();
    window.scrollTo(0, 0);
  }

  /* v2.7.0: 오프라인 자동 해설로 이어 갈 때 쓰는 안내(사용자에게 이유를 짧게 알린다) */
  function aiOfflineNotice(code) {
    if (code === 'PASS_DAILY_CAP') return '오늘은 AI 질문을 다 썼어요 — 자동 안내로 답해 드려요.';
    if (code === 'RATE_LIMITED') return '잠시 후 다시 물어봐 주세요 — 자동 안내로 답해 드려요.';
    if (code === 'BUDGET_CAPPED') return 'AI 상담이 잠시 쉬는 중이에요 — 자동 안내로 답해 드려요.';
    if (code === 'UPSTREAM_ERROR') return 'AI 응답이 잠시 막혔어요 — 자동 안내로 답해 드려요.';
    return '';
  }

  /* v2.7.0: 로컬 규칙 답변을 'offline' 배지로 붙인다 (서버가 막히거나 쉴 때도 앱이 멈추지 않게) */
  function pushAiOffline(s, charId, ctx, text) {
    var ans = AI.demoAnswer(charId, aiTone(), ctx, text);
    s.msgs.push({ r: 'a', kind: ans.kind === 'safety' ? 'safety' : 'offline', t: ans.text, ts: Date.now() });
  }

  function aiScrollLatest() {
    var all = $$('#ai-msgs .ai-msg.a');
    if (!all.length) return;
    var el = all[all.length - 1];
    el.classList.add('fresh');
    try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { aiScrollTo('#ai-msgs'); }
  }

  /* 질문 전송 (v2.7.0): 실서버로 보내고 응답에 따라 말풍선 · v3 선택 버튼 · 오프라인 폴백으로 나눈다 */
  function sendAiQuestion(q) {
    var text = String(q == null ? '' : q).replace(/\s+/g, ' ').trim();
    if (text.length > AI.MAX_Q) text = text.slice(0, AI.MAX_Q);
    if (!text) { toast('질문을 입력해 주세요', true); return; }
    if (!state.rdChart || !state.ai.charId) return;
    if (state.ai.busy) return;                       /* 응답을 기다리는 중에는 다시 보내지 않는다 */
    var store = aiStore();
    var ctx = aiCtx();
    var charId = state.ai.charId;
    var s = ensureAiSession(store, charId, ctx, aiTone());
    var history = AI.historyOf(s.msgs);              /* 최근 6개 (이번 질문 넣기 전) */
    var chartPayload = AI.buildChartPayload(state.rdChart, new Date());
    var ckey = aiChartKey();                         /* 응답이 올 때까지 사주가 바뀌어도 이 세션에만 붙인다 */
    s.msgs.push({ r: 'u', kind: 'q', t: text, ts: Date.now() });
    s.pending = null;
    AI.putSession(store, ckey, charId, s);
    state.ai.ui = {};
    state.ai.busy = true;
    repaintAi();
    aiScrollTo('#ai-typing');

    var payload = {
      characterId: charId,
      tone: charId === 'haru' ? aiTone() : 'jon',
      requestId: 'r-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8),
      chart: chartPayload,
      messages: history,
      question: text
    };

    Promise.resolve(AI.Adapter.request(payload)).then(function (res) {
      state.ai.busy = false;
      var st2 = aiStore();
      var s2 = AI.getSession(st2, ckey, charId);
      if (!s2) { repaintAi(); return; }

      if (res && res.ok) {
        var d = res.data || {};
        var ansTxt = typeof d.answer === 'string' ? d.answer.trim() : '';
        var isSafety = !!d.safety || d.code === 'SAFETY_BLOCK';
        if (isSafety) {
          s2.msgs.push({ r: 'a', kind: 'safety', t: ansTxt || AI.SAFETY_TEXT, ts: Date.now() });
        } else if (ansTxt) {
          s2.msgs.push({ r: 'a', kind: 'ai', t: ansTxt, ts: Date.now() });
          if (d.quota) state.ai.quota = d.quota;
        } else {
          pushAiOffline(s2, charId, ctx, text);    /* 빈 응답 → 오프라인 자동 해설 */
        }
        s2.pending = null;
        AI.putSession(st2, ckey, charId, s2);
        state.ai.ui = {};
        repaintAi();
        aiScrollLatest();
        return;
      }

      var code = res && res.code ? res.code : 'NETWORK_ERROR';
      if (code === 'NEED_CREDITS') {                 /* 402: 기존 v3 선택 버튼 (강제 팝업 없음) */
        if (res.data && res.data.quota) state.ai.quota = res.data.quota;
        s2.pending = { q: text, ts: Date.now(), code: code };
        AI.putSession(st2, ckey, charId, s2);
        state.ai.ui = {};
        repaintAi();
        aiScrollTo('#ai-choice');
        return;
      }
      /* 409 PASS_DAILY_CAP · 429 · 502 · 503 BUDGET_CAPPED · 네트워크 오류 → 오프라인 자동 해설 폴백 */
      var notice = aiOfflineNotice(code);
      if (notice) toast(notice);
      pushAiOffline(s2, charId, ctx, text);
      s2.pending = null;
      AI.putSession(st2, ckey, charId, s2);
      state.ai.ui = {};
      repaintAi();
      aiScrollLatest();
    });
  }

  function runAiPreview() {
    if (!state.rdChart || !state.ai.charId) return;
    var store = aiStore();
    var charId = state.ai.charId;
    var ckey = aiChartKey();
    var s = AI.getSession(store, ckey, charId);
    if (!s || !s.pending) return;
    var ans = AI.demoAnswer(charId, aiTone(), aiCtx(), s.pending.q);
    s.msgs.push({ r: 'a', kind: ans.kind, t: ans.text, ts: Date.now() });
    s.pending = null;
    AI.putSession(store, ckey, charId, s);
    state.ai.ui = {};
    repaintAi();
    aiScrollLatest();
  }

  function setHaruTone(tone) {
    var store = aiStore();
    store.prefs.haruTone = tone === 'jon' ? 'jon' : 'ban';
    AI.saveChatStore(store);
    if (!state.rdChart) { repaintAi(); return; }
    var ckey = aiChartKey();
    var s = AI.getSession(store, ckey, 'haru');
    if (s) {
      var ctx = aiCtx();
      s.msgs.forEach(function (m) {
        if (m.kind === 'greet') m.t = AI.greeting('haru', store.prefs.haruTone, ctx);
        if (m.kind === 'summary') m.t = AI.summary('haru', store.prefs.haruTone, ctx);
      });
      AI.putSession(store, ckey, 'haru', s);
    }
    repaintAi();
  }

  function clearAiChat() {
    if (!state.rdChart || !state.ai.charId) return;
    var charId = state.ai.charId;
    var c = AI.get(charId);
    openAsk({
      msg: '「' + c.name + '」와의 대화를 이 기기에서 지울까요?',
      okLabel: '지우기', cancel: true,
      onOk: function () {
        var store = aiStore();
        AI.dropSession(store, aiChartKey(), charId);
        state.ai.ui = {}; state.ai.animate = true;
        repaintAi();
        toast('대화를 지웠습니다 — 첫인사와 요약을 다시 준비했어요');
      }
    });
  }

  function aiInfo(kind) {
    if (kind === 'report') {
      openAsk({
        msg: '신고 기능은 정식 출시 후 열립니다. 지금은 화면 안 신고 접수를 받지 않아요.',
        okLabel: '닫기', cancel: false
      });
      return;
    }
    openAsk({
      msg: 'AI 캐릭터 상담은 생성형 AI가 사주 계산을 참고해 답하는 참고용 기능입니다 — 의료·법률·투자·생사 판단을 대신하지 않아요.\n\n첫인사·내 사주 한 줄 요약은 광고 없이 무료로 보여 드립니다. 실제 AI 자유 질문은 기기당 최초 2회 무료 맛보기이고, 3번째 질문부터는 짧은 광고 1편(하루 5회까지) 또는 복채 패스(선택)로 열립니다. 크레딧이 없거나 서버가 잠시 쉬는 때·네트워크가 끊긴 때에는 오프라인 자동 안내로 답해 드립니다.\n\n성명·생년월일·출생시각은 AI에 보내지 않고, 사주 계산 결과와 질문만 전달하며 앱에는 API 키를 넣지 않습니다.\n\n음성 기능(🎤 마이크 질문 · 🔊 답변 읽어 주기)은 브라우저의 기본 음성 기능을 쓰는 것이라 비용이 0원이고, 앱이 별도 서버로 보내는 데이터가 없습니다.',
      okLabel: '닫기', cancel: false
    });
  }

  /* ── 음성 기능 (비용 0원 · 기기/브라우저 기본 Web Speech API) ──────────
     · 🎤 마이크 질문: SpeechRecognition(ko-KR · interimResults) — 인식된 말을 입력창에 넣기만
       하고 자동 전송하지 않는다(확인 후 전송). 미지원 화면은 친절한 토스트.
     · 🔊 답변 읽어 주기: speechSynthesis(ko-KR) — 캐릭터별 pitch/rate 미세 조정.
       같은 버튼을 다시 누르거나 다른 말풍선·화면 이탈 시 cancel(). 미지원 화면은 토스트. */
  var aiRec = null;
  var aiRecListening = false;

  function aiSpeechRecCtor() {
    if (typeof window === 'undefined') return null;
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }
  function aiSpeechSynth() {
    if (typeof window === 'undefined') return null;
    if (!window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== 'function') return null;
    return window.speechSynthesis;
  }
  function aiSetListeningUI(on) {
    var btn = $('#ai-mic'), note = $('#ai-voice-status');
    if (btn) {
      btn.classList.toggle('listening', !!on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on ? '음성 입력 중지' : '음성으로 질문하기');
    }
    if (note) {
      note.hidden = !on;
      note.classList.toggle('listening', !!on);
      note.textContent = on ? '🎙 듣고 있어요... 말씀을 마치면 입력창에 채워 드려요.' : '';
    }
  }
  function aiFillInput(text) {
    var inp = $('#ai-input');
    if (!inp) return;
    var v = String(text || '').replace(/\s+/g, ' ').trim();
    if (v.length > AI.MAX_Q) v = v.slice(0, AI.MAX_Q);
    inp.value = v;
    var cnt = $('#ai-count');
    if (cnt) cnt.textContent = v.length + '/' + AI.MAX_Q;
  }
  function stopAiMic() {
    if (aiRec) {
      try { if (typeof aiRec.abort === 'function') aiRec.abort(); else if (typeof aiRec.stop === 'function') aiRec.stop(); } catch (e) { /* 무시 */ }
    }
    aiRec = null; aiRecListening = false;
    aiSetListeningUI(false);
  }
  function toggleAiMic() {
    var SR = aiSpeechRecCtor();
    if (!SR) {
      toast('이 화면에서는 음성 입력을 지원하지 않아요. 크롬/웹에서 열어 보시면 사용할 수 있어요.');
      return;
    }
    if (aiRecListening) {                     /* 다시 누르면 듣기 중지 */
      try { if (aiRec && typeof aiRec.stop === 'function') aiRec.stop(); } catch (e) { /* 무시 */ }
      aiRecListening = false; aiSetListeningUI(false);
      return;
    }
    stopAiSpeech();
    var cur = $('#ai-input');
    var base = cur && cur.value ? cur.value.trim() : '';
    var rec;
    try { rec = new SR(); }
    catch (e) { toast('이 화면에서는 음성 입력을 지원하지 않아요. 크롬/웹에서 열어 보시면 사용할 수 있어요.'); return; }
    aiRec = rec;
    rec.lang = 'ko-KR';
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onstart = function () { aiRecListening = true; aiSetListeningUI(true); };
    rec.onresult = function (ev) {
      var t = '';
      try {
        var res = ev && ev.results ? ev.results : [];
        for (var i = 0; i < res.length; i++) {
          var r = res[i];
          if (r && r[0] && r[0].transcript) t += r[0].transcript;
        }
      } catch (e2) { t = ''; }
      if (!t) return;
      aiFillInput((base ? base + ' ' : '') + t);   /* 자동 전송하지 않는다 — 확인 후 전송 */
    };
    rec.onerror = function (ev) {
      aiRecListening = false; aiSetListeningUI(false);
      var code = ev && ev.error ? ev.error : '';
      if (code === 'not-allowed' || code === 'service-not-allowed') toast('마이크 권한이 필요해요. 브라우저 설정에서 마이크를 허용해 주세요.');
      else if (code === 'no-speech') toast('목소리가 들리지 않았어요. 다시 눌러 말씀해 주세요.');
      else if (code === 'aborted') { /* 사용자가 멈춤 — 안내 없음 */ }
      else toast('음성 입력을 쓸 수 없어요. 크롬/웹에서 열어 보시면 사용할 수 있어요.');
    };
    rec.onend = function () {
      aiRecListening = false; aiRec = null; aiSetListeningUI(false);
    };
    try {
      rec.start();
      aiRecListening = true; aiSetListeningUI(true);
    } catch (e3) {
      aiRecListening = false; aiRec = null; aiSetListeningUI(false);
      toast('이 화면에서는 음성 입력을 지원하지 않아요. 크롬/웹에서 열어 보시면 사용할 수 있어요.');
    }
  }
  function aiReadButtons() { return $$('#ai-msgs .ai-msg.a .ai-read'); }
  function resetAiReadButtons() {
    aiReadButtons().forEach(function (b) {
      b.classList.remove('speaking');
      b.setAttribute('aria-pressed', 'false');
      b.textContent = '🔊 읽기';
    });
  }
  function stopAiSpeech() {
    var sp = aiSpeechSynth();
    if (sp) { try { sp.cancel(); } catch (e) { /* 무시 */ } }
    resetAiReadButtons();
  }
  function toggleAiRead(btn) {
    var sp = aiSpeechSynth();
    if (!sp) {
      toast('이 화면에서는 읽어 주기를 지원하지 않아요. 크롬/웹에서 열어 보시면 사용할 수 있어요.');
      return;
    }
    var wasSpeaking = btn.classList.contains('speaking');
    stopAiSpeech();                          /* 같은 버튼이면 멈춤 · 다른 말풍선이면 이어 읽기 */
    if (wasSpeaking) return;
    var msg = btn.closest('.ai-msg');
    var p = msg ? msg.querySelector('.ai-bubble p') : null;
    var text = p ? String(p.innerText || p.textContent || '').trim() : '';
    if (!text) return;
    var chat = $('#ai-chat');
    var charId = chat ? chat.getAttribute('data-char') : '';
    var vc = AI.voice(charId) || { pitch: 1, rate: 1 };
    var utter;
    try { utter = new window.SpeechSynthesisUtterance(text); }
    catch (e) { toast('이 화면에서는 읽어 주기를 지원하지 않아요. 크롬/웹에서 열어 보시면 사용할 수 있어요.'); return; }
    utter.lang = 'ko-KR';
    utter.pitch = vc.pitch;
    utter.rate = vc.rate;
    try {
      var voices = sp.getVoices ? sp.getVoices() : [];
      for (var i = 0; i < voices.length; i++) {
        if (voices[i] && /^ko([-_]KR)?$/i.test(String(voices[i].lang || ''))) { utter.voice = voices[i]; break; }
      }
    } catch (e2) { /* 목소리 목록은 기기마다 다름 */ }
    var finish = function () {
      btn.classList.remove('speaking');
      btn.setAttribute('aria-pressed', 'false');
      btn.textContent = '🔊 읽기';
    };
    utter.onstart = function () { btn.classList.add('speaking'); btn.setAttribute('aria-pressed', 'true'); btn.textContent = '⏹ 멈춤'; };
    utter.onend = finish;
    utter.onerror = finish;
    btn.classList.add('speaking'); btn.setAttribute('aria-pressed', 'true'); btn.textContent = '⏹ 멈춤';
    try { sp.speak(utter); }
    catch (e3) { finish(); toast('이 화면에서는 읽어 주기를 지원하지 않아요. 크롬/웹에서 열어 보시면 사용할 수 있어요.'); }
  }

  /* ══════════════════════════════ AI 캐릭터 상담 화면 이동 (v2.9.2 · 독립 #screen-ai) ══════════════════════════════
     · 홈 ✨ AI 상담 → 사주 유무와 상관없이 #screen-ai 갤러리부터 (사주가 없으면 안내 배너)
     · 타로 월하 선생 · 진로 승진이 코치 · 연애 월하 선생 · 신년운세 청담 도사 → 사주가 있으면 #screen-ai 해당 캐릭터 대화로 직행,
       사주가 없으면 고른 캐릭터를 기억(aiPendingChar)한 채 내 사주풀이 입력으로 안내 → 사주를 넣으면 그 캐릭터 대화로 직행 */
  function goAi() {
    state.aiIntent = false;
    state.aiPendingChar = null;
    state.ai.view = 'gallery'; state.ai.charId = null; state.ai.ui = {};
    go('ai');
  }

  /* v2.5.0: 고담 타로 → 🌙 월하 선생으로 바로 이동 (사주가 없으면 사주 입력 안내 → 넣으면 월하 선생 대화) */
  function goAiChar(charId) {
    if (!AI.get(charId)) return;
    if (state.rdChart) {
      state.aiIntent = false;
      state.aiPendingChar = null;
      state.ai.view = 'chat'; state.ai.charId = charId; state.ai.ui = {}; state.ai.animate = true;
      go('ai');
      return;
    }
    state.aiIntent = false;
    state.aiPendingChar = charId;
    state.ai.view = 'gallery'; state.ai.charId = null; state.ai.ui = {};
    state.rdForceInput = true;
    go('reading');
  }

  /* ══════════════════════════════ 2인 궁합 맛보기 (v2.2) ══════════════════════════════ */
  function compatLabel(cal) { return cal === 'solar' ? '양력' : (cal === 'lunarLeap' ? '음력 윤달' : '음력'); }
  function initCompatPanes() {
    var host = $('#compat-panes');
    if (!host) return;
    host.innerHTML = ['a', 'b'].map(function (who) {
      var label = who === 'a' ? '나 (A)' : '상대 (B)';
      return '<section class="cp-person who-' + who + '" data-who="' + who + '">' +
        '<div class="cp-head"><span class="cp-badge ' + who + '">' + who.toUpperCase() + '</span><b>' + label + '</b></div>' +
        '<div class="field"><label for="c-' + who + '-saved">저장된 명식에서 불러오기 <em>(선택)</em></label><select id="c-' + who + '-saved"></select></div>' +
        '<div class="row two"><div class="field field-name"><label for="c-' + who + '-name">성명 <em>(필수 · 2글자 이상)</em></label>' +
        '<input id="c-' + who + '-name" type="text" minlength="2" maxlength="20" required placeholder="예: 변승희 (2글자 이상)" inputmode="text" aria-describedby="compat-err"></div>' +
        '<div class="field"><label>성별</label><div class="seg" role="group">' +
        '<button type="button" class="seg-btn' + (who === 'a' ? ' active' : '') + '" data-cgender="' + who + ':M">남</button>' +
        '<button type="button" class="seg-btn' + (who === 'b' ? ' active' : '') + '" data-cgender="' + who + ':F">여</button></div></div></div>' +
        '<div class="field"><label>달력</label><div class="seg" role="group">' +
        '<button type="button" class="seg-btn active" data-ccal="' + who + ':solar">양력</button>' +
        '<button type="button" class="seg-btn" data-ccal="' + who + ':lunar">음력</button>' +
        '<button type="button" class="seg-btn" data-ccal="' + who + ':lunarLeap">음력 윤달</button></div></div>' +
        '<div class="field"><label for="c-' + who + '-year">생년월일 <em id="c-' + who + '-kind">양력</em></label><div class="row three">' +
        '<select id="c-' + who + '-year" aria-label="A/B 출생 연도"></select>' +
        '<select id="c-' + who + '-month" aria-label="A/B 출생 월"></select>' +
        '<select id="c-' + who + '-day" aria-label="A/B 출생 일"></select></div></div>' +
        '<div class="field"><label for="c-' + who + '-hour">출생시간</label><select id="c-' + who + '-hour" aria-label="A/B 출생시간"></select></div>' +
        '<label class="check"><input type="checkbox" id="c-' + who + '-truesolar"><span>진태양시 보정 <em>(-30분)</em></span></label>' +
        '</section>';
    }).join('');
    ['a', 'b'].forEach(function (who) {
      var years = [];
      for (var y = 1900; y <= 2050; y++) years.push({ v: y, t: y + '년' });
      fillSelect($('#c-' + who + '-year'), years, who === 'b' ? 1990 : 1990);
      var months = [];
      for (var m = 1; m <= 12; m++) months.push({ v: m, t: m + '월' });
      fillSelect($('#c-' + who + '-month'), months, 1);
      fillSelect($('#c-' + who + '-hour'), G.HOUR_OPTIONS.map(function (o) { return { v: o.key, t: o.label }; }), 'o');
      refreshCompatDays(who);
      $('#c-' + who + '-year').addEventListener('change', function () { refreshCompatDays(who); });
      $('#c-' + who + '-month').addEventListener('change', function () { refreshCompatDays(who); });
      $('#c-' + who + '-saved').addEventListener('change', function () {
        var id = this.value;
        if (!id) { state.compat[who].savedName = ''; return; }
        var rec = null;
        loadPersons().forEach(function (x) { if (x.id === id) rec = x; });
        if (!rec) return;
        writeCompatForm(who, rec);
        state.compat[who].savedName = normalizePersonName(rec.name || '');   /* v3.0.7: 저장 명식 이름 그대로면 기존 조회로 보고 통과 */
        toast('저장된 명식을 불러왔습니다');
      });
    });
  }
  function refreshCompatDays(who) {
    var y = +$('#c-' + who + '-year').value, m = +$('#c-' + who + '-month').value;
    var cal = state.compat[who].cal, max;
    if (cal === 'solar') max = new Date(y, m, 0).getDate();
    else {
      var leap = cal === 'lunarLeap';
      max = 30;
      try { if (!leap || G.lunarLeapMonth(y) === m) max = G.lunarMonthDays(y, m, leap); } catch (e) { max = 30; }
    }
    var cur = +$('#c-' + who + '-day').value || 1;
    if (cur > max) cur = max;
    var arr = [];
    for (var d = 1; d <= max; d++) arr.push({ v: d, t: d + '일' });
    fillSelect($('#c-' + who + '-day'), arr, cur);
  }
  function renderCompatSavedOptions() {
    var list = loadPersons();
    ['a', 'b'].forEach(function (who) {
      var sel = $('#c-' + who + '-saved');
      if (!sel) return;
      var cur = sel.value || '';
      var opts = [{ v: '', t: list.length ? '— 직접 입력 —' : '— 저장된 명식 없음 (직접 입력) —' }];
      list.forEach(function (r) { opts.push({ v: r.id, t: (r.name || '이름 없음') + ' · ' + recSummary(r) }); });
      fillSelect(sel, opts, cur);
    });
  }
  function readCompatForm(who) {
    return {
      name: $('#c-' + who + '-name').value.trim(), gender: state.compat[who].gender, cal: state.compat[who].cal,
      y: +$('#c-' + who + '-year').value, m: +$('#c-' + who + '-month').value, d: +$('#c-' + who + '-day').value,
      hourKey: $('#c-' + who + '-hour').value, trueSolar: $('#c-' + who + '-truesolar').checked, jaSi: 'ya'
    };
  }
  function writeCompatForm(who, rec) {
    $('#c-' + who + '-name').value = rec.name || '';
    state.compat[who].gender = rec.gender === 'F' ? 'F' : 'M';
    $$('.seg-btn[data-cgender]').forEach(function (b) {
      if (b.getAttribute('data-cgender').indexOf(who + ':') === 0) b.classList.toggle('active', b.getAttribute('data-cgender') === who + ':' + state.compat[who].gender);
    });
    state.compat[who].cal = (rec.cal === 'lunar' || rec.cal === 'lunarLeap') ? rec.cal : 'solar';
    $$('.seg-btn[data-ccal]').forEach(function (b) {
      if (b.getAttribute('data-ccal').indexOf(who + ':') === 0) b.classList.toggle('active', b.getAttribute('data-ccal') === who + ':' + state.compat[who].cal);
    });
    $('#c-' + who + '-kind').textContent = compatLabel(state.compat[who].cal);
    $('#c-' + who + '-year').value = String(rec.y);
    $('#c-' + who + '-month').value = String(rec.m);
    refreshCompatDays(who);
    $('#c-' + who + '-day').value = String(rec.d);
    $('#c-' + who + '-hour').value = rec.hourKey || 'none';
    $('#c-' + who + '-truesolar').checked = !!rec.trueSolar;
  }
  function showCompatError(msg) {
    var e = $('#compat-err');
    if (!msg) { e.hidden = true; e.textContent = ''; return; }
    e.textContent = msg; e.hidden = false;
  }
  function renderCompatScreen() {
    renderCompatSavedOptions();
    if (state.compatResult) {
      $('#compat-input').hidden = true;
      $('#compat-result').hidden = false;
      renderCompatResult();
    } else {
      $('#compat-input').hidden = false;
      $('#compat-result').hidden = true;
    }
  }
  /* v3.0.7: 궁합 성명도 최소 2글자 이상 — 저장 명식에서 불러온 이름 그대로면 기존 조회로 보고 통과 */
  function compatNameCheck(who, inp) {
    var v = validatePersonName(inp ? inp.value : '');
    if (v.ok) return v;
    var picked = state.compat[who] && state.compat[who].savedName ? state.compat[who].savedName : '';
    if (picked && v.name === picked) return { ok: true, name: v.name, code: 'saved', msg: '' };
    return v;
  }
  function submitCompat() {
    var ca, cb;
    var na = $('#c-a-name'), nb = $('#c-b-name');
    var nvA = compatNameCheck('a', na);
    if (!nvA.ok) { showCompatError('A(나): ' + nvA.msg); markNameInvalid(na, true); focusField(na); return; }
    markNameInvalid(na, false); na.value = nvA.name;
    var nvB = compatNameCheck('b', nb);
    if (!nvB.ok) { showCompatError('B(상대): ' + nvB.msg); markNameInvalid(nb, true); focusField(nb); return; }
    markNameInvalid(nb, false); nb.value = nvB.name;
    try { ca = G.computeChart(readCompatForm('a')); }
    catch (err) { showCompatError('A(나): ' + (err && err.message ? err.message : '입력을 확인해 주세요.')); return; }
    try { cb = G.computeChart(readCompatForm('b')); }
    catch (err) { showCompatError('B(상대): ' + (err && err.message ? err.message : '입력을 확인해 주세요.')); return; }
    showCompatError('');
    state.compatCharts = { a: ca, b: cb };
    state.compatResult = G.buildCompat(ca, cb);
    $('#compat-input').hidden = true;
    $('#compat-result').hidden = false;
    renderCompatResult();
    window.scrollTo(0, 0);
  }
  function compatTable(cp) {
    var names = { year: '년주', month: '월주', day: '일주', hour: '시주' };
    /* 만세력 기본 화면과 같은 오른쪽→왼쪽 배열: 가장 왼쪽 시주 · 일주 · 월주 · 년주(가장 오른쪽) */
    var order = ['hour', 'day', 'month', 'year'];
    var head = '<tr><th></th>' + order.map(function (k) {
      return '<th' + (k === 'day' ? ' class="day-col"' : '') + '>' + names[k] + '</th>';
    }).join('') + '</tr>';
    function row(p) {
      var byKey = {};
      p.pillars.forEach(function (pl) { byKey[pl.key] = pl; });
      return '<tr><th><b>' + esc(p.name || '이름 없음') + '</b>' + (p.gender === 'M' ? '남' : '여') + ' · ' + p.dayMasterHanja + p.dayMasterElemKo + '</th>' +
        order.map(function (k) {
          var pl = byKey[k];
          if (!pl || pl.stem < 0) return '<td class="blank"><span class="gz">—</span></td>';
          return '<td' + (k === 'day' ? ' class="day"' : '') + '><span class="gz"><i class="' + G.ELEM_CLASS[pl.stemElem] + '">' + G.STEMS[pl.stem] + '</i>' +
            '<i class="' + G.ELEM_CLASS[pl.branchElem] + '">' + G.BRANCHES[pl.branch] + '</i></span></td>';
        }).join('') + '</tr>';
    }
    return '<div class="wg-box cp-box"><table class="cp-table"><colgroup><col class="cp-lab"><col><col><col><col></colgroup><thead>' + head + '</thead><tbody>' + row(cp.a) + row(cp.b) + '</tbody></table><span class="wg-day-hl" aria-hidden="true"></span></div>';
  }
  function compatBarCol(p, who, el) {
    var rows = el.rows.map(function (r) {
      var cnt = who === 'a' ? r.aCount : r.bCount;
      return '<div class="rd-bar"><span class="nm ' + r.cls + '">' + r.elem + '<small>' + r.ko + '</small></span>' +
        '<span class="track"><i class="fill ' + r.cls + ' c' + cnt + '"></i></span><span class="cnt">' + cnt + '개</span></div>';
    }).join('');
    return '<div class="cp-el-col"><h4><b class="' + who + '">' + who.toUpperCase() + '</b> ' + esc(p.name || '이름 없음') + ' · ' + p.elemTotal + '자</h4>' +
      '<div class="rd-bars" data-total="' + p.elemTotal + '">' + rows + '</div></div>';
  }
  function compatYongBox(y, lbl) {
    return '<div class="cp-comp cp-yong ' + y.tone + '"><span class="lbl">용신 보완 · ' + lbl + '</span>' +
      '<div class="cp-yong-chips">' + y.chips.map(function (c) {
        return '<span class="cp-yong-chip ' + c.key + ' ' + c.tone + '">' + esc(c.label) + ' <b>' + c.count + '개</b></span>';
      }).join('') + '</div>' +
      '<p>' + esc(y.text) + '</p></div>';
  }
  function compatPairRow(label, rel) {
    var tags = (rel.items || []).map(function (it) {
      return '<span class="cp-rel-tag ' + (it.tone === 'good' ? 'good' : it.tone === 'caution' ? 'caution' : '') + '">' + it.label + '</span>';
    }).join('');
    return '<div class="cp-pairrow"><div class="lab">' + esc(label) + '</div><div class="cp-rel-tags">' + (tags || '<span class="cp-rel-tag">충·합 없음</span>') + '</div>' +
      '<p class="cp-rel-title">' + esc(rel.title) + '</p><p class="cp-text">' + esc(rel.text) + '</p></div>';
  }
  function renderCompatResult() {
    var host = $('#compat-result');
    var cp = state.compatResult;
    if (!cp || !host) return;
    var html = '';
    html += '<section class="card cp-hero" id="cp-summary"><div class="card-head"><h2>① 두 사람 사주</h2><span class="head-note">4주 나란히 비교</span></div>' +
      compatTable(cp) +
      '<p class="cp-meta"><b>A</b> ' + esc(cp.a.solarText) + ' · 음력 ' + esc(cp.a.lunarText) + ' · ' + esc(cp.a.hourText) + ' · ' + esc(cp.a.zodiac) + '<br>' +
      '<b>B</b> ' + esc(cp.b.solarText) + ' · 음력 ' + esc(cp.b.lunarText) + ' · ' + esc(cp.b.hourText) + ' · ' + esc(cp.b.zodiac) + '</p></section>';

    var dm = cp.dayMaster;
    html += '<section class="card cp-sec" id="cp-dm"><div class="card-head"><h2>② 일간 조화</h2><span class="head-note">천간 오행 상생·상극·천간합</span></div>' +
      '<div class="cp-rel-tags"><span class="cp-rel-tag ' + (dm.score >= 2 ? 'good' : dm.score < 0 ? 'caution' : '') + '">' + dm.label + '</span>' +
      '<span class="cp-rel-tag">' + cp.a.dayMasterHanja + cp.a.dayMasterElemKo + ' ↔ ' + cp.b.dayMasterHanja + cp.b.dayMasterElemKo + '</span></div>' +
      '<p class="cp-rel-title">' + esc(dm.title) + '</p><p class="cp-text">' + esc(dm.text) + '</p></section>';

    var br = cp.branches;
    html += '<section class="card cp-sec" id="cp-br"><div class="card-head"><h2>③ 일지·년지 관계</h2><span class="head-note">' + esc(br.label) + '</span></div>' +
      compatPairRow('일지 관계', br.day) + compatPairRow('년지 관계', br.year) + '</section>';

    var el = cp.elements;
    html += '<section class="card cp-sec" id="cp-el"><div class="card-head"><h2>④ 오행 상호 보완</h2><span class="head-note">' + esc(el.label) + '</span></div>' +
      '<div class="cp-el-grid">' + compatBarCol(cp.a, 'a', el) + compatBarCol(cp.b, 'b', el) + '</div>' +
      '<div class="cp-comp"><span class="lbl">A ← B</span><p>' + esc(el.aText) + '</p></div>' +
      '<div class="cp-comp"><span class="lbl">B ← A</span><p>' + esc(el.bText) + '</p></div>' +
      '<div class="cp-yong-head"><b>용신·희신 보완</b><span>상대가 내 용신·희신 기운을 얼마나 갖고 있는지</span></div>' +
      compatYongBox(cp.yongshin.toA, 'A ← B') + compatYongBox(cp.yongshin.toB, 'B ← A') +
      '<p class="cp-text">' + esc(el.text) + '</p>' +
      '<ul class="cp-tips">' + cp.tips.map(function (t, i) { return '<li><b>팁 ' + (i + 1) + '</b><span>' + esc(t) + '</span></li>'; }).join('') + '</ul></section>';

    html += '<section class="card cp-sec cp-pro" id="cp-pro"><div class="pro-line"><span class="pb-badge">PRO</span><p>' + esc(cp.proText) + '</p></div>' +
      '<p class="cp-text">' + esc(cp.disclaimer) + '</p>' +
      '<div class="rd-actions"><button type="button" class="ghost" data-cp="again">다시 입력</button>' +
      '<button type="button" class="ghost" data-go="guide">앱 안내 · PRO 보기 →</button></div></section>';
    host.innerHTML = html;
  }

  /* ══════════════════════════════ 꿈해몽 (v2.2 → v2.9.5: 단독 화면 · 명리 용어 탭 제거) ══════════════════════════════ */
  function renderDreamChips() {
    var cats = $('#dream-cats'), hot = $('#dream-hot');
    if (!cats || !hot) return;
    cats.innerHTML = G.DREAM_CATEGORIES.map(function (c) {
      return '<button type="button" class="dr-chip' + (state.dreamCat === c.id ? ' active' : '') + '" data-dcat="' + c.id + '" aria-pressed="' + (state.dreamCat === c.id ? 'true' : 'false') + '">' + c.label + '</button>';
    }).join('');
    hot.innerHTML = G.DREAM_HOT.map(function (k) { return '<button type="button" data-dhot="' + esc(k) + '">' + esc(k) + '</button>'; }).join('');
    $('#dream-total').textContent = G.DREAM_ENTRIES.length;
  }
  function renderDream() {
    if (!$('#dream-cats').childElementCount) renderDreamChips();
    $$('#dream-cats .dr-chip').forEach(function (b) {
      var on = b.getAttribute('data-dcat') === state.dreamCat;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var res = G.dreamSearch(state.dreamQuery, { cat: state.dreamCat });
    var catLabel = '전체';
    G.DREAM_CATEGORIES.forEach(function (c) { if (c.id === state.dreamCat) catLabel = c.label; });
    var q = state.dreamQuery.trim();
    $('#dream-count').innerHTML = q
      ? '‘<b>' + esc(q) + '</b>’ 검색 결과 <span class="dr-badge"><b>' + res.total + '</b>건</span>' + (state.dreamCat !== 'all' ? ' · ' + catLabel : '')
      : catLabel + ' 꿈 <b>' + res.total + '</b>건';
    var host = $('#dream-list');
    if (!res.total) {
      host.innerHTML = '<div class="dr-empty">‘<b>' + esc(q) + '</b>’에 맞는 꿈이 사전에 아직 없습니다.<br>다른 키워드로 찾아보거나 위의 <b>오늘 많이 찾는 꿈</b>을 눌러 보세요.</div>';
      return;
    }
    host.innerHTML = res.items.map(function (e) {
      var gcls = e.grade === '길몽' ? 'good' : e.grade === '주의' ? 'caution' : 'neutral';
      var keys = e.keys.concat(e.aliases.slice(0, 3)).map(function (k) { return '<span>#' + esc(k) + '</span>'; }).join('');
      return '<article class="dr-card ' + gcls + '" data-dream="' + esc(e.id) + '">' +
        '<div class="dr-top"><span class="dr-grade ' + gcls + '">' + e.grade + '</span><b class="dr-title">' + esc(e.title) + '</b></div>' +
        '<div class="dr-keys">' + keys + '</div>' +
        '<p class="dr-text">' + esc(e.text) + '</p>' +
        '<p class="dr-tip"><b>한마디</b>' + esc(e.tip) + '</p></article>';
    }).join('');
  }
  function renderDreamScreen() {
    renderDreamChips();
    renderDream();
  }

  /* v2.3.4: 꿈해몽 검색창의 돋보기(🔍) 버튼·엔터 — 검색 실행 + 키보드 닫기 + 결과 상단으로 스크롤 + 건수 배지 강조 */
  function runDreamSearch() {
    var inp = $('#dream-q');
    if (!inp) return;
    state.dreamQuery = inp.value || '';
    renderDream();
    if (inp.blur) inp.blur();                       /* 모바일 키보드 내리기 */
    var cnt = $('#dream-count');
    if (!cnt) return;
    cnt.classList.remove('flash');
    void cnt.offsetWidth;                           /* 애니메이션 다시 시작 */
    cnt.classList.add('flash');
    window.setTimeout(function () { cnt.classList.remove('flash'); }, 900);
    var top = cnt.getBoundingClientRect().top + (window.pageYOffset || 0) - 54;   /* 상단 바 높이만큼 보정 */
    if (window.scrollTo) window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  /* ══════════════════════════════ 고담 타로 (v2.5.0) ══════════════════════════════
     · 데이터·해설·뽑기·저장은 js/tarot.js (window.GodamTarot) — 여기서는 화면만 그린다.
     · 카드는 CSS 3D(rotateY) — 뒤집기 전에는 뒷면(back.jpg), 뒤집힌 뒤 앞면.
     · 역방향(30%)은 카드 앞면을 180° 돌리고 '역방향' 배지를 보여 준다.            */
  var T_WEEK = ['일', '월', '화', '수', '목', '금', '토'];

  function tarotPending() {
    var p = state.tarot.pendFlip;
    return (p && p.list) ? p.list : [];
  }

  function tarotEnsurePicks() {
    var d = state.tarot.daily;
    if (!d.picks || d.picks.length !== 3) d.picks = TAROT.drawCards(3, state.tarot.deck);
    return d.picks;
  }

  function tarotFaceHtml(id, rev, alt) {
    /* 카드 앞뒤 두 면 — 앞면은 rotateY(180deg) 자리에 두고, 역방향이면 그림을 180° 더 돌린다.
       마이너 카드 img 에는 data-minor="1" · data-tid — 개별 jpg 로드 실패(미니앱) 시 위임 error 리스너가 스프라이트로 바꾼다. */
    var c = TAROT.get(id);
    return '<span class="tface tface-back"><img src="./icons/tarot/back.jpg" alt="카드 뒷면" width="260" height="390"></span>' +
      '<span class="tface tface-front"><img src="' + esc(c.img) + '" alt="' + esc((alt || c.ko) + (rev ? ' 역방향' : '')) + '" width="260" height="390"' +
      (rev ? ' class="revimg"' : '') + ' data-tid="' + esc(id) + '"' + (c.arcana === 'minor' ? ' data-minor="1"' : '') + '></span>';
  }

  /* 덱 선택 칩 — 메이저 22장 | 전체 78장(풀 덱) · 기본값 전체 78장 */
  function tarotDeckHtml() {
    var cur = state.tarot.deck;
    return '<div class="t-decks" id="tarot-decks" role="group" aria-label="타로 덱 선택">' + TAROT.DECKS.map(function (d) {
      var on = cur === d.key;
      return '<button type="button" class="t-deck' + (on ? ' active' : '') + '" data-tdeck="' + d.key + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(d.label) + '</button>';
    }).join('') + '</div>';
  }

  /* v2.6.0: 마이너 카드 개별 jpg 로드 실패 시 슈트별 스프라이트(2열×7행)로 대체 */
  function tarotSpriteFallback(img) {
    var host = img.parentNode;
    if (!host || !host.getAttribute || host.getAttribute('data-sprfb') === '1') return;
    var c = TAROT.get(img.getAttribute('data-tid'));
    if (!c || !c.sprite) return;
    host.setAttribute('data-sprfb', '1');
    var sp = document.createElement('span');
    sp.className = 'tsprite tsp-' + c.id + (img.classList && img.classList.contains('revimg') ? ' revimg' : '');
    sp.setAttribute('role', 'img');
    sp.setAttribute('aria-label', img.getAttribute('alt') || c.ko);
    sp.setAttribute('data-spr', c.sprite.sheet);
    host.replaceChild(sp, img);
  }
  document.addEventListener('error', function (ev) {
    var img = ev.target;
    if (!img || img.tagName !== 'IMG' || !img.getAttribute || img.getAttribute('data-minor') !== '1') return;
    tarotSpriteFallback(img);
  }, true);

  function tarotTabsHtml() {
    var cur = state.tarot.tab;
    var defs = [['daily', '오늘의 타로 1장'], ['three', '3카드 리딩']];
    return '<div class="tab-bar t-tabs" id="tarot-tabs" role="tablist" aria-label="고담 타로 모드">' +
      defs.map(function (d) {
        var on = cur === d[0];
        return '<button type="button" class="tab-btn' + (on ? ' active' : '') + '" data-ttab="' + d[0] + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '">' + d[1] + '</button>';
      }).join('') + '</div>';
  }

  function tarotDateLabel() {
    var dt = new Date();
    return TAROT.todayStr(dt) + ' (' + T_WEEK[dt.getDay()] + ')';
  }

  function tarotDailyHtml() {
    var d = state.tarot.daily;
    var pend = tarotPending();
    var dateLabel = tarotDateLabel();
    if (d.shown) {
      var c = TAROT.get(d.shown.id);
      var rev = !!d.shown.rev;
      var dir = rev ? 'rev' : 'up';
      var kws = rev ? c.keywordsRev : c.keywordsUp;
      var msg = rev ? c.dailyRev : c.dailyUp;
      var tip = rev ? c.tipRev : c.tipUp;
      var flippedNow = pend.indexOf(0) < 0;   /* 방금 뽑은 카드는 뒷면에서 시작해 뒤집힌다 */
      return '<div class="t-hero"><p class="t-kicker">TODAY\'S CARD · ' + esc(dateLabel) + '</p>' +
          '<h3 class="t-title">' + (d.practice ? '연습으로 뽑은 카드' : '오늘의 카드') + '</h3></div>' +
        '<div class="t-stage">' +
          '<div class="tcard tbig' + (flippedNow ? ' flipped' : '') + (rev ? ' rev' : '') + '" data-tidx="0" role="img" aria-label="' +
            esc(c.ko + ' — ' + (rev ? '역방향' : '정방향')) + '"><span class="tcard3d">' + tarotFaceHtml(c.id, rev) + '</span></div>' +
        '</div>' +
        '<section class="card t-result" id="tarot-daily-result">' +
          '<div class="t-res-top"><span class="t-num">' + esc(c.num) + '</span><b class="t-name">' + esc(c.ko) + '</b>' +
            '<span class="t-arc" id="tarot-arc">' + esc(TAROT.arcanaLabel(c)) + '</span>' +
            '<span class="t-en">' + esc(c.en) + '</span>' +
            '<span class="t-dir ' + dir + '" id="tarot-dir">' + (rev ? '역방향' : '정방향') + '</span></div>' +
          '<div class="t-kw" id="tarot-kw">' + kws.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div>' +
          '<p class="t-msg-label">오늘의 메시지</p>' +
          '<p class="t-msg" id="tarot-msg">' + esc(msg) + '</p>' +
          '<p class="t-tip" id="tarot-tip"><b>실천 팁</b>' + esc(tip) + '</p>' +
        '</section>' +
        '<p class="t-daily-note" id="tarot-daily-note">' + (d.practice
          ? '연습 카드예요 — 오늘의 카드는 그대로 보관돼요 · <button type="button" class="t-link" data-tsaved="1">오늘의 카드 보기</button>'
          : '내일 새로운 카드가 열려요 · <button type="button" class="t-link" data-tpractice="1">연습 다시 뽑기</button>') + '</p>';
    }
    var picks = tarotEnsurePicks();
    return '<div class="t-hero"><p class="t-kicker">TODAY\'S CARD · ' + esc(dateLabel) + '</p>' +
        '<h3 class="t-title">오늘의 카드 한 장</h3>' +
        '<p class="t-sub">카드 뒤편 한 장을 눌러 오늘의 메시지를 열어 보세요.<br>하루 한 장 고정 — 내일 새로운 카드가 열려요.</p></div>' +
      '<div class="t-fan" role="group" aria-label="카드 뒷면 세 장 중 한 장 고르기">' +
        picks.map(function (p, i) {
          return '<button type="button" class="tcard tfan tfan-' + i + '" data-tback="' + i + '" aria-label="' + (i + 1) + '번째 카드 고르기">' +
            '<span class="tcard3d">' + tarotFaceHtml(p.id, !!p.rev, '') + '</span></button>';
        }).join('') +
      '</div>' +
      '<p class="t-hint">세 장 중 한 장을 고르면 카드가 부드럽게 뒤집히며 앞면이 열립니다.</p>';
  }

  function tarotThreeHtml() {
    var t = state.tarot;
    var c3 = t.three;
    var topic = TAROT.getTopic(t.topic);
    var pend = tarotPending();
    var html = '<div class="t-topics" role="group" aria-label="리딩 주제">' + TAROT.TOPICS.map(function (tp) {
      var on = tp.key === topic.key;
      return '<button type="button" class="t-topic' + (on ? ' active' : '') + '" data-ttopic="' + tp.key + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + tp.icon + ' ' + esc(tp.label) + '</button>';
    }).join('') + '</div>';

    if (c3.phase === 'idle') {
      html += '<section class="card t-result t-three-intro">' +
        '<div class="t-hero"><p class="t-kicker">3-CARD READING · 과거 · 현재 · 미래</p>' +
          '<h3 class="t-title">' + esc(topic.label) + ' 3카드 리딩</h3>' +
          '<p class="t-sub">' + esc(topic.desc) + '<br>카드를 섞어 <b>과거 · 현재 · 미래</b> 세 자리에 펼칩니다.</p></div>' +
        '<div class="t-ctrl"><button type="button" class="primary" id="tarot-draw" data-tdraw="1">카드 뽑기</button></div>' +
      '</section>' +
      '<p class="t-hint">주제를 바꾸면 새로 뽑습니다 · 카드는 정방향 70% · 역방향 30%</p>';
      return html;
    }

    html += '<div class="t-spread' + (c3.deal ? ' deal' : '') + '" id="tarot-spread">' + c3.cards.map(function (card, i) {
      var pos = TAROT.POSITIONS[i];
      var cc = TAROT.get(card.id);
      var flipNow = card.open && pend.indexOf(i) < 0;
      var inner = '<span class="tcard3d">' + tarotFaceHtml(card.id, !!card.rev) + '</span>';
      var cls = 'tcard tsmall' + (card.open ? ' open' : '') + (flipNow ? ' flipped' : '') + (card.rev ? ' rev' : '');
      var cardEl = card.open
        ? '<div class="' + cls + '" data-tidx="' + i + '" role="img" aria-label="' + esc(pos.label + ' 자리 — ' + cc.ko + (card.rev ? ' 역방향' : ' 정방향')) + '">' + inner + '</div>'
        : '<button type="button" class="' + cls + '" data-tidx="' + i + '" data-tpick="' + i + '" aria-label="' + esc(pos.label + ' 자리 카드 펼치기') + '">' + inner + '</button>';
      return '<div class="tslot"><span class="tslot-lab">' + pos.label + '<small>' + pos.en + '</small></span>' + cardEl +
        (card.open ? '<span class="tslot-cap">' + esc(cc.ko) + (card.rev ? ' · 역' : '') + '</span>' : '') + '</div>';
    }).join('') + '</div>';

    if (c3.phase === 'pick') {
      var left = 0;
      c3.cards.forEach(function (x) { if (!x.open) left++; });
      html += '<div class="t-ctrl">' + (left > 1
          ? '<button type="button" class="ghost wide" id="tarot-flipall" data-tflipall="1">한 번에 펼치기</button>' : '') + '</div>' +
        '<p class="t-hint">' + (left > 1 ? '카드를 하나씩 눌러 펼쳐 보세요 — 또는 위의 <b>한 번에 펼치기</b>.' : '마지막 카드를 눌러 펼치면 종합 조언이 나옵니다.') + '</p>';
    } else {
      html += '<div class="t-ctrl"><button type="button" class="ghost wide" data-tdraw="1">새로 뽑기</button></div>';
    }

    var opened = [];
    c3.cards.forEach(function (card, i) { if (card.open) opened.push({ card: card, i: i }); });
    if (opened.length) {
      html += '<div class="t-readings" id="tarot-readings">' + opened.map(function (o) {
        var pos = TAROT.POSITIONS[o.i];
        var cc = TAROT.get(o.card.id);
        var dir = o.card.rev ? 'rev' : 'up';
        var kws = o.card.rev ? cc.keywordsRev : cc.keywordsUp;
        return '<article class="t-read ' + dir + '" data-tpos="' + pos.key + '" data-arc="' + esc(cc.arcana) + '">' +
          '<div class="t-read-head"><span class="t-pos">' + pos.label + '</span>' +
            '<span class="t-arc">' + esc(TAROT.arcanaLabel(cc)) + '</span>' +
            '<b class="t-read-name">' + esc(cc.arcana === 'minor' ? cc.ko : cc.num + ' · ' + cc.ko) + '</b>' +
            '<span class="t-dir ' + dir + '">' + (o.card.rev ? '역방향' : '정방향') + '</span></div>' +
          '<div class="t-kw">' + kws.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div>' +
          '<p class="t-read-text">' + esc(TAROT.positionText(pos.key, dir, cc, topic.key)) + '</p>' +
        '</article>';
      }).join('') + '</div>';
    }
    if (c3.phase === 'done') {
      html += '<section class="t-advice" id="tarot-advice"><div class="t-advice-head"><span>한 줄 종합 조언</span><b>' +
        esc(topic.icon + ' ' + topic.label) + '</b></div><p>' + esc(TAROT.overallAdvice(topic.key, c3.cards)) + '</p></section>';
    }
    return html;
  }

  /* v2.9.0 수익원 2 자리 — 타로 확장 기능 (광고 1편으로 열기 · 출시 후 연동 · 지금은 안내만) */
  function tarotExtrasHtml() {
    return '<section class="card ad-ext-card" id="tarot-extras" aria-label="고담 타로 확장 기능">' +
      '<div class="ad-ext-head"><h3>더 깊이 보기 <span class="ad-soon">광고 1편으로 열기 (출시 후 연동)</span></h3>' +
      '<p>기본 타로는 지금처럼 무료예요 — 아래 확장 기능은 정식 출시 후 짧은 광고 1편으로 열립니다.</p></div>' +
      '<div class="ad-ext-row"><div class="ad-ext-txt"><b>3카드 정밀 배열</b><span>주제·위치별 심화 해설 + 월별 흐름</span></div>' +
      '<button type="button" class="ghost small ad-ext-btn" data-adext="tarot-precise">광고 1편으로 열기 (출시 후 연동)</button></div>' +
      '<div class="ad-ext-row"><div class="ad-ext-txt"><b>속마음 추가 카드</b><span>상대의 마음을 한 장 더</span></div>' +
      '<button type="button" class="ghost small ad-ext-btn" data-adext="tarot-mind">광고 1편으로 열기 (출시 후 연동)</button></div>' +
      '<p class="ad-ext-note">지금은 광고·결제 연동 전이라 버튼을 눌러도 광고가 나오거나 금액이 청구되지 않아요.</p></section>';
  }
  function tarotWolhaHtml() {
    return '<button type="button" class="t-wolha" id="tarot-wolha" data-twolha="1" aria-label="월하 선생과 타로 결과 더 이야기하기">' +
      '<span class="t-wolha-ico" aria-hidden="true">🌙</span>' +
      '<span class="t-wolha-txt"><b>월하 선생과 타로 결과 더 이야기하기</b><small>AI 상담 탭의 월하 선생에게 이어서 묻기 — 무료</small></span>' +
      '<span class="t-wolha-arrow" aria-hidden="true">›</span></button>';
  }

  function tarotApplyFlip() {
    var pend = state.tarot.pendFlip;
    state.tarot.pendFlip = null;
    if (!pend || !pend.list || !pend.list.length) return;
    var host = $('#tarot-body');
    if (!host) return;
    function run() {
      if (pend.stagger) {
        var sp = host.querySelector('.t-spread');
        if (sp) sp.classList.add('stagger');
      }
      pend.list.forEach(function (idx) {
        var el = host.querySelector('.tcard[data-tidx="' + idx + '"]');
        if (el) el.classList.add('flipped');
      });
    }
    if (window.requestAnimationFrame) {
      window.requestAnimationFrame(function () { window.requestAnimationFrame(run); });
    } else {
      window.setTimeout(run, 30);
    }
  }

  function tarotRepaint() {
    var host = $('#tarot-body');
    if (!host) return;
    var html = tarotTabsHtml() + tarotDeckHtml();
    html += (state.tarot.tab === 'daily') ? tarotDailyHtml() : tarotThreeHtml();
    html += tarotExtrasHtml();
    html += tarotWolhaHtml() + '<p class="t-legal">' + esc(TAROT.LEGAL_LINE) + '</p>';
    host.innerHTML = html;
    state.tarot.three.deal = false;
    tarotApplyFlip();
  }

  function renderTarotScreen() {
    var t = state.tarot;
    t.deck = TAROT.loadDeck();
    var saved = TAROT.getDaily(TAROT.loadStore(), TAROT.todayStr());
    t.daily = {
      saved: saved ? { id: saved.id, rev: !!saved.rev } : null,
      shown: saved ? { id: saved.id, rev: !!saved.rev } : null,
      practice: false,
      picks: null
    };
    t.pendFlip = null;
    tarotRepaint();
  }

  function tarotPickDaily(idx) {
    var d = state.tarot.daily;
    if (d.shown) return;
    var picks = tarotEnsurePicks();
    var p = picks[idx];
    if (!p) return;
    var card = { id: p.id, rev: !!p.rev };
    if (!d.practice) {
      var store = TAROT.loadStore();
      TAROT.setDaily(store, TAROT.todayStr(), card);
      TAROT.saveStore(store);
      d.saved = { id: card.id, rev: card.rev };
    }
    d.shown = card;
    state.tarot.pendFlip = { list: [0], stagger: false };
    tarotRepaint();
  }

  function tarotPracticeStart() {
    var d = state.tarot.daily;
    d.practice = true; d.shown = null; d.picks = null;
    state.tarot.pendFlip = null;
    tarotRepaint();
  }

  function tarotShowSaved() {
    var d = state.tarot.daily;
    d.practice = false;
    d.shown = d.saved ? { id: d.saved.id, rev: !!d.saved.rev } : null;
    d.picks = null;
    state.tarot.pendFlip = null;
    tarotRepaint();
  }

  function tarotRedraw() {
    var t = state.tarot;
    if (t.tab === 'daily') {
      var d = t.daily;
      if (d.practice) {
        d.picks = null; d.shown = null; t.pendFlip = null; tarotRepaint();
        toast('연습 카드를 다시 섞었어요');
        return;
      }
      if (d.saved) {
        tarotPracticeStart();
        toast('연습 다시 뽑기 — 오늘의 카드는 그대로 보관돼요');
        return;
      }
      d.picks = null; d.shown = null; t.pendFlip = null; tarotRepaint();
      toast('카드를 다시 섞었어요');
      return;
    }
    tarotDraw3();
    toast('새 카드 세 장을 섞었어요 — 카드를 눌러 펼치세요');
  }

  function tarotDraw3() {
    var c = state.tarot.three;
    c.phase = 'pick';
    c.cards = TAROT.drawCards(3, state.tarot.deck).map(function (x) { return { id: x.id, rev: !!x.rev, open: false }; });
    c.deal = true;
    state.tarot.pendFlip = null;
    tarotRepaint();
  }

  function tarotPickThree(idx) {
    var c = state.tarot.three;
    if (c.phase !== 'pick') return;
    var card = c.cards[idx];
    if (!card || card.open) return;
    card.open = true;
    if (c.cards.every(function (x) { return x.open; })) c.phase = 'done';
    state.tarot.pendFlip = { list: [idx], stagger: false };
    tarotRepaint();
  }

  function tarotFlipAll() {
    var c = state.tarot.three;
    if (c.phase !== 'pick') return;
    var list = [];
    c.cards.forEach(function (x, i) { if (!x.open) { x.open = true; list.push(i); } });
    if (!list.length) return;
    c.phase = 'done';
    state.tarot.pendFlip = { list: list, stagger: list.length > 1 };
    tarotRepaint();
  }

  function tarotSetTopic(key) {
    if (state.tarot.topic === key) return;
    state.tarot.topic = key;
    state.tarot.three = { phase: 'idle', cards: [], deal: false };
    tarotRepaint();
  }

  function tarotSetTab(tab) {
    if (tab !== 'daily' && tab !== 'three') return;
    if (state.tarot.tab === tab) return;
    state.tarot.tab = tab;
    state.tarot.pendFlip = null;
    tarotRepaint();
  }

  function tarotSetDeck(key) {
    var d = TAROT.getDeck(key);
    if (state.tarot.deck === d.key) return;
    state.tarot.deck = d.key;
    TAROT.saveDeck(d.key);
    state.tarot.three = { phase: 'idle', cards: [], deal: false };
    if (state.tarot.tab === 'daily' && !state.tarot.daily.saved) { state.tarot.daily.picks = null; state.tarot.daily.shown = null; }
    state.tarot.pendFlip = null;
    tarotRepaint();
    toast(d.key === 'major' ? '메이저 22장 덱으로 바꿨어요' : '전체 78장(풀 덱)으로 바꿨어요 — 마이너 56장 포함');
  }


  /* ══════════════════════════════ 이벤트 연결 ══════════════════════════════ */
  function bind() {
    document.addEventListener('click', function (e) {
      var t;
      if (e.target && e.target.id === 'ask') { closeAsk(false); return; }
      if ((t = e.target.closest('#ask-ok'))) { closeAsk(true); return; }
      if ((t = e.target.closest('#ask-cancel'))) { closeAsk(false); return; }
      /* v2.9.6: 개인정보 처리 안내 · 서비스 이용약관 모달 */
      if (e.target && e.target.id === 'legal') { closeLegal(); return; }
      if ((t = e.target.closest('#legal-close')) || (t = e.target.closest('#legal-ok'))) { closeLegal(); return; }
      /* v3.0.6: 사주담 멤버십 상세 모달 (#membership-modal) — 카드·AI 히어로 링크에서 열고 ✕·닫기·배경·Esc 로 닫기 */
      if (e.target && e.target.id === 'membership-modal') { closeMembership(); return; }
      if ((t = e.target.closest('[data-memb]'))) {
        var mbAct = t.getAttribute('data-memb');
        if (mbAct === 'open') openMembership();
        else if (mbAct === 'close') closeMembership();
        return;
      }
      /* v3.0.3: 카카오 1초 로그인 · 가입 기념 3,000 복채 환영 팝업 */
      if (e.target && e.target.id === 'kakao-welcome-modal') { closeWelcomeModal(); return; }
      if ((t = e.target.closest('[data-kc]'))) { kcAction(t.getAttribute('data-kc')); return; }
      /* v3.0.5: 첫 방문 선택형 카카오 로그인 바텀시트 (#kakao-choice-sheet) */
      if (e.target && e.target.id === 'kakao-choice-sheet') { closeKakaoChoice(true); return; }
      if ((t = e.target.closest('[data-kcs]'))) { kcsAction(t.getAttribute('data-kcs')); return; }
      if ((t = e.target.closest('#v3-hero-cta')) && t.getAttribute('data-go') === 'reading' && state.screen === 'home') {
        if (kcsShouldOffer()) { openKakaoChoice(); return; }
        go('reading'); return;
      }
      if ((t = e.target.closest('[data-legal]'))) { openLegal(t.getAttribute('data-legal')); return; }
      if ((t = e.target.closest('[data-go]'))) {
        var g = t.getAttribute('data-go');
        if (g === 'ai') { goAi(); return; }
        go(g); return;
      }
      if ((t = e.target.closest('[data-my]'))) { myAction(t.getAttribute('data-my'), t.getAttribute('data-id')); return; }
      /* v2.9.0: {연도}년 신년운세 · 손없는 날 · 이사·택일 · 광고 1편 자리(수익원 2) */
      if ((t = e.target.closest('[data-ny]'))) { newYearAction(t.getAttribute('data-ny')); return; }
      if ((t = e.target.closest('[data-nypick]'))) { pickNewYear(t.getAttribute('data-nypick')); return; }
      if ((t = e.target.closest('[data-sonm]'))) {
        var sdlt = Number(t.getAttribute('data-sonm')) || 0;
        var snv = G.shiftMonth(state.son.y, state.son.m, sdlt);
        if (!sonMonthRange(snv.y, snv.m)) { toast('더는 이동할 수 없어요'); return; }
        state.son = { y: snv.y, m: snv.m }; renderSonScreen(); return;
      }
      if ((t = e.target.closest('[data-sonnow]'))) { state.son = { y: NOW_YEAR, m: NOW_MONTH }; renderSonScreen(); return; }
      if ((t = e.target.closest('[data-tkm]'))) {
        var tkp = (t.getAttribute('data-tkm') || '').split('-');
        var tky = Number(tkp[0]), tkm = Number(tkp[1]);
        if (taekilMonthAllowed(tky, tkm)) { state.taekil.y = tky; state.taekil.m = tkm; renderTaekilScreen(); }
        return;
      }
      if ((t = e.target.closest('[data-tkcat]'))) { state.taekil.cat = t.getAttribute('data-tkcat') || 'move'; renderTaekilScreen(); return; }
      if ((t = e.target.closest('[data-adext]'))) { adExtNotice(t.getAttribute('data-adext')); return; }
      if ((t = e.target.closest('[data-aifilter]'))) { state.ai.filter = t.getAttribute('data-aifilter') || 'all'; repaintAi(); return; }
      if ((t = e.target.closest('[data-aichar]'))) { openAiChar(t.getAttribute('data-aichar')); return; }
      if ((t = e.target.closest('[data-aiback]'))) { backToAiGallery(); return; }
      if ((t = e.target.closest('[data-aichip]'))) { sendAiQuestion(t.getAttribute('data-aichip')); return; }
      if ((t = e.target.closest('[data-aichoice]'))) {
        var ch0 = t.getAttribute('data-aichoice');
        state.ai.ui = { ad: ch0 === 'ad', sheet: ch0 === 'pass' };
        repaintAi();
        aiScrollTo(ch0 === 'ad' ? '#ai-ad-notice' : '#ai-pass-sheet');
        return;
      }
      if ((t = e.target.closest('[data-aipreview]'))) { runAiPreview(); return; }
      if ((t = e.target.closest('[data-aipassclose]'))) { state.ai.ui = {}; repaintAi(); aiScrollTo('#ai-choice'); return; }
      if ((t = e.target.closest('[data-aipassopt]'))) {
        toast('정식 출시 후 Google Play 결제로 열립니다 — 지금은 실제 결제가 없어요.');
        return;
      }
      if ((t = e.target.closest('[data-aitone]'))) { setHaruTone(t.getAttribute('data-aitone')); return; }
      if ((t = e.target.closest('[data-aiclear]'))) { clearAiChat(); return; }
      if ((t = e.target.closest('[data-aiinfo]'))) { aiInfo(t.getAttribute('data-aiinfo')); return; }
      if ((t = e.target.closest('[data-aimic]'))) { toggleAiMic(); return; }
      if ((t = e.target.closest('[data-airead]'))) { toggleAiRead(t); return; }
      if ((t = e.target.closest('[data-ext]'))) { openExternal(t.getAttribute('data-ext')); return; }
      if ((t = e.target.closest('[data-zodiac]'))) { pickZodiac(Number(t.getAttribute('data-zodiac'))); return; }
      if ((t = e.target.closest('[data-ai]'))) { aiTopChange(t.getAttribute('data-ai')); return; }
      if ((t = e.target.closest('[data-aicta]'))) { state.rdForceInput = false; goAiChar(t.getAttribute('data-aicta') || 'cheongdam'); return; }
      if ((t = e.target.closest('[data-rd]'))) { readingAction(t.getAttribute('data-rd')); return; }
      if ((t = e.target.closest('[data-rdpick]'))) { pickReading(t.getAttribute('data-rdpick')); return; }
      if ((t = e.target.closest('[data-crtab]'))) { setCareerTab(t.getAttribute('data-crtab')); return; }
      if ((t = e.target.closest('[data-lv]'))) { loveAction(t.getAttribute('data-lv'), t); return; }
      if ((t = e.target.closest('[data-crpick]'))) { pickCareer(t.getAttribute('data-crpick')); return; }
      if ((t = e.target.closest('[data-cr]'))) { careerAction(t.getAttribute('data-cr'), t); return; }
      if ((t = e.target.closest('[data-rtab]'))) { setRdTab(t.getAttribute('data-rtab')); return; }
      /* 고담 타로 (v2.5.0 · v2.6.0 풀 덱 78장) */
      if ((t = e.target.closest('[data-ttab]'))) { tarotSetTab(t.getAttribute('data-ttab')); return; }
      if ((t = e.target.closest('[data-tdeck]'))) { tarotSetDeck(t.getAttribute('data-tdeck')); return; }
      if ((t = e.target.closest('#tarot-redraw'))) { tarotRedraw(); return; }
      if ((t = e.target.closest('[data-tback]'))) { tarotPickDaily(+t.getAttribute('data-tback')); return; }
      if ((t = e.target.closest('[data-tpractice]'))) { tarotPracticeStart(); toast('연습 다시 뽑기 — 오늘의 카드는 그대로 보관돼요'); return; }
      if ((t = e.target.closest('[data-tsaved]'))) { tarotShowSaved(); return; }
      if ((t = e.target.closest('[data-ttopic]'))) { tarotSetTopic(t.getAttribute('data-ttopic')); return; }
      if ((t = e.target.closest('[data-tdraw]'))) { tarotDraw3(); return; }
      if ((t = e.target.closest('[data-tpick]'))) { tarotPickThree(+t.getAttribute('data-tpick')); return; }
      if ((t = e.target.closest('[data-tflipall]'))) { tarotFlipAll(); return; }
      if ((t = e.target.closest('[data-twolha]'))) { goAiChar('wolha'); return; }
      if ((t = e.target.closest('[data-cp]'))) { compatAction(t.getAttribute('data-cp')); return; }
      if ((t = e.target.closest('[data-cgender]'))) { compatSegClick(t, 'gender'); return; }
      if ((t = e.target.closest('[data-ccal]'))) { compatSegClick(t, 'cal'); return; }
      if ((t = e.target.closest('[data-dpoff]'))) {
        var dpoff = Number(t.getAttribute('data-dpoff')) || 0;
        var dpd = calShiftDay({ y: NOW_YEAR, m: NOW_MONTH, d: NOW_DAY }, dpoff);
        setCalSel(dpd.y, dpd.m, dpd.d); return;
      }
      if ((t = e.target.closest('[data-dcat]'))) { state.dreamCat = t.getAttribute('data-dcat') || 'all'; renderDream(); return; }
      if ((t = e.target.closest('[data-dhot]'))) { state.dreamQuery = t.getAttribute('data-dhot') || ''; state.dreamCat = 'all'; $('#dream-q').value = state.dreamQuery; renderDream(); return; }
      if ((t = e.target.closest('#action-bar [data-act]'))) { doAction(t.getAttribute('data-act')); return; }
      if ((t = e.target.closest('#banner-dots [data-dot]'))) { bannerGo(Number(t.getAttribute('data-dot'))); updateBannerTimer(); return; }
      if ((t = e.target.closest('#banner-toggle'))) { toggleBanner(); return; }
    });

    /* 폼 */
    $$('.seg-btn[data-gender]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.gender = b.getAttribute('data-gender');
        $$('.seg-btn[data-gender]').forEach(function (x) { x.classList.toggle('active', x === b); });
      });
    });
    $$('.seg-btn[data-cal]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.cal = b.getAttribute('data-cal');
        $$('.seg-btn[data-cal]').forEach(function (x) { x.classList.toggle('active', x === b); });
        $('#lb-birth-kind').textContent = calLabel(state.cal);
        refreshDays();
      });
    });
    $$('.seg-btn[data-jasi]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.jaSi = b.getAttribute('data-jasi');
        $$('.seg-btn[data-jasi]').forEach(function (x) { x.classList.toggle('active', x === b); });
      });
    });
    elYear.addEventListener('change', refreshDays);
    elMonth.addEventListener('change', refreshDays);
    elHour.addEventListener('change', function () { $('#ja-choice').hidden = elHour.value !== 'ja1'; });

    /* v3.0.7: 성명은 최소 2글자 이상 — 1글자·공백·자음/모음 낱자는 인라인 안내 후 input 포커스 */
    bindNameLiveCheck(elName, showFormError);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nv = validatePersonName(elName.value);
      if (!nv.ok) { showFormError(nv.msg); markNameInvalid(elName, true); focusField(elName); return; }
      markNameInvalid(elName, false);
      showFormError('');
      elName.value = nv.name;
      if (!consentCheck('#f-consent')) return;   /* v2.9.6: 최초 1회 동의 전에는 사주 보기를 막고 입력은 그대로 */
      var name = nv.name;
      if (viewCurrent()) {
        toast((name ? name + ' 님의 ' : '') + '사주를 보았습니다');
      }
    });
    var fConsent = $('#f-consent');
    if (fConsent) fConsent.addEventListener('change', function () { consentToggle(fConsent); });
    var rConsent = $('#r-consent');
    if (rConsent) rConsent.addEventListener('change', function () { consentToggle(rConsent); });

    /* 내 사주풀이 폼 */
    $$('.seg-btn[data-rgender]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.rd.gender = b.getAttribute('data-rgender');
        $$('.seg-btn[data-rgender]').forEach(function (x) { x.classList.toggle('active', x === b); });
      });
    });
    $$('.seg-btn[data-rcal]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.rd.cal = b.getAttribute('data-rcal');
        $$('.seg-btn[data-rcal]').forEach(function (x) { x.classList.toggle('active', x === b); });
        $('#lb-r-birth-kind').textContent = calLabel2(state.rd.cal);
        refreshReadingDays();
      });
    });
    $$('.seg-btn[data-rjasi]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.rd.jaSi = b.getAttribute('data-rjasi');
        $$('.seg-btn[data-rjasi]').forEach(function (x) { x.classList.toggle('active', x === b); });
      });
    });
    rdYear.addEventListener('change', refreshReadingDays);
    rdMonth.addEventListener('change', refreshReadingDays);
    rdHour.addEventListener('change', function () { $('#r-ja-choice').hidden = rdHour.value !== 'ja1'; });
    rdSaved.addEventListener('change', function () {
      var id = rdSaved.value;
      if (!id) { state.rdRecordId = null; state.rdMemo = ''; state.rdSavedName = ''; return; }
      var rec = null;
      loadPersons().forEach(function (x) { if (x.id === id) rec = x; });
      if (!rec) return;
      writeReadingForm(rec);
      state.rdRecordId = rec.id;
      state.rdMemo = rec.memo || '';
      state.rdSavedName = normalizePersonName(rec.name || '');   /* v3.0.7: 저장 명식 이름 그대로면 기존 조회로 보고 통과 */
      toast('저장된 명식을 불러왔습니다 — 「사주풀이 보기」를 누르세요');
    });
    /* v3.0.7: 성명은 최소 2글자 이상 — 1글자·공백·자음/모음 낱자는 인라인 안내 후 input 포커스 */
    bindNameLiveCheck(rdName, showReadingError);
    rdForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nv = validateReadingName(rdName.value);
      if (!nv.ok) { showReadingError(nv.msg); markNameInvalid(rdName, true); focusField(rdName); return; }
      markNameInvalid(rdName, false);
      showReadingError('');
      rdName.value = nv.name;
      if (!consentCheck('#r-consent')) return;   /* v2.9.6: 최초 1회 동의 전에는 사주풀이 보기를 막고 입력은 그대로 */
      submitReading();
    });

    $('#tb-db').addEventListener('click', function () { go('saved'); });
    $('#tb-input').addEventListener('click', reinput);
    $('#memo-input').addEventListener('input', function (e) { state.memo = e.target.value || ''; });

    $('#saved-search').addEventListener('input', function (e) { state.query = e.target.value || ''; renderSaved(); });
    $('#btn-export').addEventListener('click', exportJson);
    $('#btn-import').addEventListener('click', function () { $('#file-import').click(); });
    $('#file-import').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      importJson(f);
      e.target.value = '';
    });

    $('#cal-prev').addEventListener('click', function () {
      state.calView = G.shiftMonth(state.calView.y, state.calView.m, -1); renderCalendar();
    });
    $('#cal-next').addEventListener('click', function () {
      state.calView = G.shiftMonth(state.calView.y, state.calView.m, 1); renderCalendar();
    });
    $('#cal-today').addEventListener('click', function () {
      state.calView = { y: NOW_YEAR, m: NOW_MONTH };
      state.calSel = { y: NOW_YEAR, m: NOW_MONTH, d: NOW_DAY };
      renderCalendar();
    });
    /* v2.9.5: 지정일 운세 — 날짜 입력칸 · 이전 날/다음 날 · 오늘로 */
    var dpInp = $('#dp-date');
    if (dpInp) dpInp.addEventListener('change', function () {
      var p = String(dpInp.value || '').split('-');
      if (p.length !== 3) return;
      if (!setCalSel(Number(p[0]), Number(p[1]), Number(p[2]))) { syncDatePicker(); }
    });
    var dpPrev = $('#dp-prev');
    if (dpPrev) dpPrev.addEventListener('click', function () { var n = calShiftDay(state.calSel, -1); if (n.y >= 1900) setCalSel(n.y, n.m, n.d); });
    var dpNext = $('#dp-next');
    if (dpNext) dpNext.addEventListener('click', function () { var n = calShiftDay(state.calSel, 1); if (n.y <= 2050) setCalSel(n.y, n.m, n.d); });
    var dpToday = $('#dp-today');
    if (dpToday) dpToday.addEventListener('click', function () { setCalSel(NOW_YEAR, NOW_MONTH, NOW_DAY); });

    /* 배너 스와이프 */
    var touchX = null;
    var vp = $('.banner-viewport');
    if (vp) {
      vp.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
      vp.addEventListener('touchend', function (e) {
        if (touchX == null) return;
        var dx = e.changedTouches[0].clientX - touchX;
        touchX = null;
        if (Math.abs(dx) >= 36) { bannerGo(banner.idx + (dx < 0 ? 1 : -1)); updateBannerTimer(); }
      }, { passive: true });
    }

    var cbtn = $('#compat-btn');
    if (cbtn) cbtn.addEventListener('click', submitCompat);
    var dq = $('#dream-q');
    if (dq) dq.addEventListener('input', function (e) { state.dreamQuery = e.target.value || ''; renderDream(); });
    var dform = $('#dream-form');
    if (dform) dform.addEventListener('submit', function (e) { e.preventDefault(); runDreamSearch(); });   /* 돋보기 버튼·엔터 공통 */

    /* AI 상담 — 질문 입력칸(동적 생성)은 문서 위임으로 받는다 */
    document.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'ai-input') {
        var v = e.target.value || '';
        if (v.length > AI.MAX_Q) { v = v.slice(0, AI.MAX_Q); e.target.value = v; }
        var cnt = $('#ai-count');
        if (cnt) cnt.textContent = v.length + '/' + AI.MAX_Q;
      }
    });
    document.addEventListener('submit', function (e) {
      if (e.target && e.target.id === 'ai-form') {
        e.preventDefault();
        var inp = $('#ai-input');
        if (!inp) return;
        var q = inp.value || '';
        if (!q.trim()) { toast('질문을 입력해 주세요', true); return; }
        sendAiQuestion(q);
        return;
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && $('#membership-modal') && !$('#membership-modal').hidden) { closeMembership(); return; }   /* v3.0.6: 멤버십 모달 닫기 */
      if (e.key === 'Escape' && $('#kakao-choice-sheet') && !$('#kakao-choice-sheet').hidden) { closeKakaoChoice(true); return; }   /* v3.0.5: 선택형 로그인 시트 닫기 */
      if (e.key === 'Escape' && $('#legal') && !$('#legal').hidden) { closeLegal(); return; }   /* v2.9.6: 약관 모달 닫기 */
      if (e.key === 'Escape' && $('#kakao-welcome-modal') && !$('#kakao-welcome-modal').hidden) { closeWelcomeModal(); return; }   /* v3.0.3: 환영 팝업 닫기 */
      if (e.target && e.target.id === 'ai-input' && e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        var inp = $('#ai-input');
        if (!inp) return;
        var q = inp.value || '';
        if (!q.trim()) { toast('질문을 입력해 주세요', true); return; }
        sendAiQuestion(q);
      }
    });

    window.addEventListener('popstate', function () { showScreen(hashScreen()); });
  }

  function compatSegClick(btn, field) {
    var parts = (btn.getAttribute(field === 'gender' ? 'data-cgender' : 'data-ccal') || '').split(':');
    var who = parts[0], val = parts[1];
    if (who !== 'a' && who !== 'b') return;
    state.compat[who][field] = val;
    $$('.seg-btn[' + (field === 'gender' ? 'data-cgender' : 'data-ccal') + ']').forEach(function (b) {
      if (b.getAttribute(field === 'gender' ? 'data-cgender' : 'data-ccal').indexOf(who + ':') === 0) b.classList.toggle('active', b === btn);
    });
    if (field === 'cal') {
      $('#c-' + who + '-kind').textContent = compatLabel(state.compat[who].cal);
      refreshCompatDays(who);
    }
  }
  function compatAction(act) {
    if (act === 'again') {
      state.compatResult = null;
      $('#compat-input').hidden = false;
      $('#compat-result').hidden = true;
      renderCompatSavedOptions();
      window.scrollTo(0, 0);
    }
  }

  /* ── 시작 ─────────────────────────────────────────────────────────── */
  function init() {
    initSelects();
    initReadingSelects();
    initCompatPanes();
    renderDreamChips();
    renderBanner();
    syncConsentUI();   /* v2.9.6: 이미 동의한 기기는 체크 상태·'동의 완료' 표기 유지 */
    /* v3.0.3: 카카오 로그인 모듈 초기화 — 돌아온 ?code=... 가 있으면 교환 후 환영 팝업 */
    if (KAKAO && KAKAO.init) {
      var kcb = KAKAO.init({ onChange: onMemberChange });
      if (kcb && kcb.then) kcb.then(function (res) { if (res && res.ok) openWelcomeModal(res.member); });
    }
    bind();
    showScreen(hashScreen());
    if ('serviceWorker' in navigator) {
      try { navigator.serviceWorker.register('./sw.js').catch(function () { /* file:// 등에서 미지원 — 무시 */ }); }
      catch (e) { /* ignore */ }
    }
  }

  /* v2.9.0: 점검·테스트용 최소 공개 API (동작에 영향 없음) */
  window.GodamApp = {
    version: APP_VERSION,
    newYearTargetYear: newYearTargetYear,
    newYearInfo: newYearInfo
  };

  init();
})();
