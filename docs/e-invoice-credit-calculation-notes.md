# 전자세금계산서 발급세액공제

2026년 12월 3일 기준. 2026년 단일 사업장을 운영하는 개인 일반과세자의 부가세 발급세액공제를 다룬다.

- 계속사업자는 직전 연도 사업장별 과세·면세 공급가액 합계가 3억 원 미만이어야 하고, 해당 연도 신규 개업자는 직전 연도 공급가액 판정을 생략한다. 법정 기한까지 전송한 대상 발급 건수에 200원을 곱한다. 수정·취소 건의 적격성은 이용자가 신고 자료에서 확인한다. [시행령 제89조](https://law.go.kr/LSW/lumLsLinkPop.do?chrClsCd=010202&lspttninfSeq=112662) · [국세청 발급·전송 안내](https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7790)
- 연간 한도 100만 원에서 기공제세액을 차감해 신고서 ⑩의 상한을 구하고, 제47조 제2항의 공제 직전 납부세액을 적용한다. 빈칸은 미확정, 환급·0원은 공제액 0원으로 처리한다. 현행 규정은 2027년 말까지 발급분에 적용된다. 간이과세자 합산 공제, 소득세의 면세 전자계산서 공제, 복수 사업장 및 최종 신고서 작성은 지원 범위에서 제외했다. [법 제47조](https://law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1022595457) · [별지 제20호서식](https://www.law.go.kr/LSW/flDownload.do?flSeq=162624801) · [법 제63조](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1018105951)

## 검색 의도와 구현

같은 날 ‘전자세금계산서 발급세액공제 계산기’, ‘전자세금계산서 세액공제 한도 계산기’ 검색 표본에서는 법령, 국세청 설명과 공식 신고서가 주로 보였다. 장기수선충당금 반환, 상품권 잔액 환불에서는 직접 입력하는 경쟁 도구가 여러 개 보였다. 검색량, 전체 경쟁 페이지 수, 네이버·구글 개별 순위는 측정하지 않았다.

기존 발급 가이드와 양방향으로 연결하고, 이번 신고에서 쓸 수 있는 금액을 새 계산기의 독립적인 검색 목적으로 삼았다. 적용 대상, 건당 금액, 기공제세액, 납부세액 제한, 신고서 항목과 예시를 정적 HTML에 실었다. 고유 제목·설명·대표 URL, 일치하는 이동경로와 WebApplication, 전용 OG, 사이트맵과 RSS를 반영했다. 배포 후 실제 색인, 실사용 성능, 클릭·노출 순위는 운영 데이터에서 확인할 항목이다. [네이버 콘텐츠 마크업](https://searchadvisor.naver.com/guide/markup-content) · [네이버 선호 URL](https://searchadvisor.naver.com/guide/markup-structure) · [구글 사용자 중심 콘텐츠](https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=ko) · [구글 수집 가능한 링크](https://developers.google.com/search/docs/crawling-indexing/links-crawlable?hl=ko)

## 기존 데이터 점검

12월 3일 기존 데이터 목록과 공식 공표 경로를 다시 조회했다. 기존 갱신 후보는 [12월 1일 점검표](data-update-policy.md)에 기록되어 있다. 순자산 순위의 2026년 가계금융복지조사는 12월 3일 정오 발표 일정이 잡혀 있다. 분포표와 기준시점의 확인은 별도 갱신 검토 대상으로 남겼다. 금융감독원 비교공시 등 동적 원표의 최신 수치까지 확인할 수 없었던 페이지가 포함된다. [국가데이터처 12월 보도계획](https://mods.go.kr/newsPln.es?mid=a10305000000&oa_mm=12)
