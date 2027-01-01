/* 분석 목록. 새 분석을 추가할 때는 이 배열 맨 위에 항목 하나를 넣으면 됩니다.
   id      주소(#id)와 항목 구분에 쓰는 값. 보통 종목코드
   name    종목명 (검색 대상)
   en      영문명 (검색 대상)
   code    종목코드 (검색 대상)
   market  KOSPI 또는 KOSDAQ
   date    분석 기준일 YYYY-MM-DD
   close   기준일 종가(원)
   change  기준일 등락률(%)
   summary 한 줄 요약
   tags    검색과 표시에 쓰는 태그
   file    분석 페이지 경로 */
window.ANALYSES = [
  { id:"229640", name:"LS에코에너지", en:"LS Eco Energy", code:"229640", market:"KOSPI", date:"2026-12-30", close:58500, change:2.27, summary:"베트남 전력케이블 업체이자 비중국 희토류 금속 후보. 미국 방산용 자석의 중국산 제한 확대와 1월 사마륨 시험 생산 기대로 5거래일 만에 48% 상승. 올해 수정 PER 25.5배, 희토류 매출은 아직 없음.", tags:["희토류", "사마륨", "전선", "버스덕트", "울트라커패시터", "AI 데이터센터", "베트남", "세력주"], file:"analysis/2026-12-31-ls-eco-energy.html" },
  { id:"086040", name:"바이오톡스텍", en:"Biotoxtech", code:"086040", market:"KOSDAQ", date:"2026-12-30", close:6000, change:29.87, summary:"국내 비임상시험 대행(CRO) 선두. 4년 만의 분기 흑자와 JP모건 콘퍼런스 기대로 7거래일 만에 2.6배. 투자경고 중이며 1/4 종가 6,470원 이상이면 1/5 거래정지. 3분기 이익을 1년으로 늘려도 수정 PER 51.6배.", tags:["바이오", "CRO", "비임상", "영장류 시험", "흑자전환", "소형주", "투자경고"], file:"analysis/2026-12-31-biotoxtech.html" },
  { id:"058970", name:"엠로", en:"Emro", code:"058970", market:"KOSDAQ", date:"2026-12-30", close:20650, change:23.65, summary:"국내 1위 구매·공급망관리(SRM) 소프트웨어, 삼성SDS 자회사. AI 에이전트 기대와 소프트웨어주 동반 급등으로 6개월 박스 돌파. 올해는 적자, 4분기 흑자전환 예상. 역대 최대 이익을 되찾아도 수정 PER 37배이고 외국인·기관은 순매도.", tags:["AI에이전트","소프트웨어","공급망관리","삼성SDS","흑자전환","소형주"], file:"analysis/2026-12-31-emro.html" },
  { id:"009830", name:"한화솔루션", en:"Hanwha Solutions", code:"009830", market:"KOSPI", date:"2026-12-30", close:27200, change:0, summary:"미국 주택용 태양광 모듈 1위. 중국 생산능력 구조조정 기대로 전날 +19.8%, 기관 사흘째 순매수. 영업이익은 올해 흑자전환했지만 미국 보조금을 빼면 아직 적자. 수정 PER 13.2배, 이자까지 내면 28.9배.", tags:["태양광","석유화학","흑자전환","AMPC","세력주"], file:"analysis/2026-12-31-hanwha-solutions.html" },
  { id:"263860", name:"지니언스", en:"Genians", code:"263860", market:"KOSDAQ", date:"2026-12-30", close:94300, change:21.68, summary:"국내 NAC·공공 EDR 1위. 구글 해킹 소식과 투자경고 해제가 겹친 날 상장 이후 최대 거래대금으로 최고가. 올해 컨센서스 수정 PER 87.7배로, 가장 좋은 확신 시나리오로도 현재 시총의 절반 수준.", tags:["정보보안","EDR","NAC","양자내성암호","세력주","투자경고 해제"], file:"analysis/2026-12-31-genians.html" },
  { id:"136540", name:"윈스테크넷", en:"WINS Technet", code:"136540", market:"KOSDAQ", date:"2026-12-30", close:22250, change:1.6, summary:"국내 IPS 1위. 12/21 고점에서 26% 밀려 2만원 지지 시험 중, 투자경고 첫 해제 판단은 1/12. 최근 1년 수정 PER 17.3배로 보안주 중 가장 싸지만 과거 5년 평균 9배보다는 비싸다.", tags:["정보보안", "IPS", "네트워크보안", "소형주", "투자경고"], file:"analysis/2026-12-31-winstechnet.html" },
  { id:"0091L0", name:"엔키화이트햇", en:"NKWhitehat", code:"0091L0", market:"KOSDAQ", date:"2026-12-30", close:115400, change:5.39, summary:"모의해킹 전문 신규 상장주. 13거래일 만에 공모가의 7배, 1/11 보호예수 해제가 변곡점. 올해 회사 추정 수정 PER 271배이고 2029년 추정 이익으로도 64배라 모든 시나리오가 지금보다 낮다.", tags:["정보보안", "신규상장", "모의해킹", "세력주", "투자경고 예고"], file:"analysis/2026-12-31-nkwhitehat.html" },
  { id:"053800", name:"안랩", en:"AhnLab", code:"053800", market:"KOSDAQ", date:"2026-12-30", close:383000, change:0.92, summary:"국내 보안주 시총 1위. 12/29 사상 최고가 뒤 외국인·기관이 1,104억원을 팔았고 투자경고 첫 해제 판단은 1/12. 올해 컨센서스 수정 PER 125배, 내년으로도 91배. 미국 보안주 배수까지 받아야 지금보다 14% 높다.", tags:["정보보안", "양자내성암호", "로봇보안", "세력주", "투자경고"], file:"analysis/2026-12-31-ahnlab.html" },
  { id:"450080", name:"에코프로머티", en:"Ecopro Materials", code:"450080", market:"KOSPI", date:"2026-12-30", close:39850, change:18.42, summary:"중국 배터리 감산 기대로 이틀간 34% 올라 두 달 박스 돌파. 3분기 영업손실 290억원으로 적자가 커졌고 흑자전환 시점은 미정. 역대 최고 이익 390억원을 되찾아도 수정 PER 90배.", tags:["2차전지", "전구체", "ESS", "흑자전환", "세력주"], file:"analysis/2026-12-30-ecopro-materials.html" },
  { id:"466100", name:"클로봇", en:"Clobot", code:"466100", market:"KOSDAQ", date:"2026-12-30", close:28800, change:0.35, summary:"로봇 통합관제 소프트웨어와 물류 자동화(DLS). 삼성SDS의 CES 로봇 플랫폼 공개 소식에 한 달 박스 돌파. 아직 영업적자이고 매출 2천억원에 이익률 5%를 내도 수정 PER 112배.", tags:["로봇", "물류자동화", "DLS", "CES 2027", "흑자전환", "세력주"], file:"analysis/2026-12-29-clobot.html" },
  { id:"178320", name:"서진시스템", en:"Seojin System", code:"178320", market:"KOSDAQ", date:"2026-12-30", close:37950, change:7.97, summary:"ESS·반도체 장비·연료전지 부품 위탁생산. SK증권 전망 상향으로 이틀간 40% 상승. 올해 수정 PER 50.8배지만 2027년 증권사 중간값으로는 10.9배. 3분기 순손실과 순차입금 1.26조원이 부담.", tags:["ESS", "반도체 장비", "연료전지", "흑자전환", "세력주"], file:"analysis/2026-12-29-seojin-system.html" },
  { id:"060720", name:"KH바텍", en:"KH Vatec", code:"060720", market:"KOSDAQ", date:"2026-12-30", close:20950, change:0.96, summary:"폴더블폰 힌지 업체. 1/6 CES 삼성 휴머노이드 기대로 사흘간 29% 상승, 공급 계약은 없고 주가는 모든 증권사 목표가 위. 올해 수정 PER 36.3배, 내년 중간값 19.6배로 과거 평균 15배보다 비싸다.", tags:["로봇", "폴더블 힌지", "AI서버", "CES 2027", "소형주"], file:"analysis/2026-12-29-kh-vatech.html" }
];
