/* ============================================================
   여기만 고치면 소개 페이지의 빈칸이 채워집니다.
   비워 두면 화면에 "입력 예정"으로 나옵니다.
   이 사이트는 누구나 볼 수 있으니, 이름은 본인 동의를 받고 넣어 주세요.
   ============================================================ */
window.CERI_CONTENT={
  /* 예: {name:'홍길동', nameEn:'Gildong Hong', role:'지수 설계', roleEn:'Index design', field:'경제 데이터 분석', fieldEn:'Economic data analysis'} */
  team:[],
  /* 계산식. 탐구보고서 3장, 4장의 식을 옮긴 것. \n은 줄바꿈, 이름 뒤에 En을 붙인 것은 영어 화면용 */
  formula:{
    gpr:'z = (이번 달 지수 − 직전 24개월 평균) ÷ 직전 24개월 표준편차',
    gprEn:'z = (this month − mean of prior 24 months) ÷ standard deviation of prior 24 months',
    ceri1:'CERI = 기둥별 z점수의 합 ÷ √k (k = 값이 있는 기둥 수, 1~2)\n주가 충격 = −(그 나라 변화율 − 다른 나라들의 중앙값)\n환율 충격 = 그 나라 변화율 − 다른 나라들의 중앙값\nz점수는 직전 24개월을 기준으로 하고 이번 달은 뺀다',
    ceri1En:'CERI = sum of pillar z-scores ÷ √k (k = pillars with data, 1 to 2)\nStock shock = −(own change − median of other countries)\nFX shock = own change − median of other countries\nz-scores use the prior 24 months, excluding the current month',
    ceri2:'CERI = 기둥별 z점수의 합 ÷ √k (k = 1~4)\n국채금리 = 지난달 대비 차이(%p), 오르면 위험\n원자재 = 가격 변화 × 나라별 교역 비중\n나머지 규칙은 CERI 1.0과 같다',
    ceri2En:'CERI = sum of pillar z-scores ÷ √k (k = 1 to 4)\nYields = change from last month (%p), a rise means risk\nCommodities = price change × country trade share\nOther rules follow CERI 1.0'
  },
  /* 자료 출처. 탐구보고서 표 2 */
  source:{
    gpr:'Caldara와 Iacoviello 공개 자료의 국가별 지수(44개국)',gprEn:'Country indices published by Caldara and Iacoviello (44 countries)',
    stock:'FRED(OECD), SPASTT01…',stockEn:'FRED (OECD), SPASTT01…',
    fx:'FRED(OECD), CCUSMA02…, 일부는 연방준비제도 H.10',fxEn:'FRED (OECD), CCUSMA02…, some from Federal Reserve H.10',
    rate:'FRED(OECD), IRLTLT01…, 인도는 INDIRLTLT01STM',rateEn:'FRED (OECD), IRLTLT01…, India INDIRLTLT01STM',
    commodity:'가격은 FRED(IMF)의 에너지·금속·식품·농산 원료 지수, 교역 비중은 세계은행 WDI',commodityEn:'Prices: FRED (IMF) energy, metals, food and raw materials indices. Trade shares: World Bank WDI'
  }
};
