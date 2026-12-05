# Calculator Open Graph images

New pages — 2026-11-18. Five direct-input calculators and three published-data rankings each have a unique 512×512 PNG. [Asset names and generation prompts](../../docs/static-finance-og-prompts.md).

Full coverage — 2026-11-17: generated 49 additional individual images for calculators, rankings, guides and information pages. All 97 non-homepage pages now use unique 512×512 PNGs; the homepage retains `og-image.png`. Eight older images had residual EXIF removed with their compressed pixel streams unchanged. [Asset paths and built-in generation prompts](../../docs/og-completion-2026-11-17.md). `tests/og-images.test.rb` verifies coverage, unique URLs, dimensions, alt/social metadata and PNG chunks through `npm test`.

New pages — 2026-11-17: `hometown-donation-tax-credit-calculator.png`, `national-pension-buyback-calculator.png`, `irp-fee-rank.png`, `regional-unsold-housing-rank.png`. Each final asset is 512×512; Korean headlines, PNG CRCs and metadata removal were checked. Built-in image generation prompts are recorded separately in [contribution-rank-og-prompts.md](../../docs/contribution-rank-og-prompts.md).

New calculator assets — 2026-11-13: `mortgage-interest-deduction-calculator.png`, `medical-tax-credit-calculator.png`, `health-insurance-dependent-calculator.png`.

Created: 2026-10-30 (Asia/Seoul). Generated using the built-in `image_gen` tool; final PNGs are resized to 512×512 with macOS `sips`.

Each calculator has a distinct illustration and its own absolute OG / social image URL in `src/page-metadata.json`. The shared homepage image remains `og-image.png`. Images are metadata assets, so they do not add a new section to the calculator forms.

## Image preparation convention

For new calculator OG assets, use the established navy / ivory / amber editorial illustration style, with a distinct subject and composition for each calculation. Deliver a 512×512 PNG and inspect the Korean headline at the final size. Do not bake changing tax rates, thresholds, benefit caps or years into the art.

After resizing, remove non-rendering file metadata (including EXIF, textual descriptions, software/tool names, prompts, timestamps and provenance containers). Retain only PNG pixel, transparency and color-rendering chunks. Validate the chunk CRCs and confirm that metadata removal leaves the compressed pixel stream unchanged. This checks file metadata only; it does not claim that an image cannot be recognized as generated, or that metadata removal changes search rankings.

Source generations and prompt records are retained separately; generation records do not belong inside deployed image files. The 19 additional images below contain only `IHDR`, `sRGB`, `IDAT` and `IEND` chunks after preparation.

## 2026-12-01 신규 OG 이미지

두 파일 모두 전용 이미지로 생성한 뒤 512×512 PNG로 축소했다. 최종 한글과 여백을 확인했고 PNG CRC와 비표시 메타데이터 제거 전후 압축 픽셀 데이터의 일치를 검증했다.

### closure-residual-vat-calculator

```text
Square 1:1 Open Graph thumbnail for TaxYou, final 512×512. Premium editorial tactile ceramic and folded-paper 3D still life. Deep ink navy, warm ivory and restrained amber, soft studio lighting. The upper third has a large, very clearly typeset Korean sans serif headline exactly two lines: '폐업 잔존재화' then '부가세 계산기'. In the lower two thirds, a closed small shop counter, two ivory inventory boxes, a tiny amber receipt and two offset calendar leaves with blank faces suggest comparing two closing dates. Deep navy background, wide safe margins, readable at thumbnail size. No other text, logos, watermark, years, tax rates or invented numbers.
```

### regional-housing-affordability-rank

```text
Square 1:1 Open Graph thumbnail for TaxYou, final 512×512. Premium editorial tactile ceramic and folded-paper 3D still life. Deep ink navy, warm ivory and restrained amber, soft studio lighting. The upper third has a large, very clearly typeset Korean sans serif headline exactly two lines: '주택구입부담지수' then '시도별 순위'. Lower two thirds show three ivory apartment buildings on graduated navy steps with an amber point and a small abstract repayment gauge; distinct silhouettes. Deep navy background, wide safe margins, readable at thumbnail size. No other text, logos, watermark, years, numbers or invented statistics.
```

## Keyword mapping

| Search keyword | Existing page | Image |
| --- | --- | --- |
| 중고차 취득세 계산기 | [vehicle-acquisition-tax-calculator.html](../../vehicle-acquisition-tax-calculator.html) | [vehicle-acquisition-tax-calculator.png](vehicle-acquisition-tax-calculator.png) |
| 마이너스통장 이자계산기 | [overdraft-interest-calculator.html](../../overdraft-interest-calculator.html) | [overdraft-interest-calculator.png](overdraft-interest-calculator.png) |
| 공급가액 부가세 계산기 | [vat-calculator.html](../../vat-calculator.html) | [vat-calculator.png](vat-calculator.png) |
| 퇴직연금 세금 소득세 계산기 | [pension-income-tax.html](../../pension-income-tax.html) | [pension-income-tax.png](pension-income-tax.png) |
| 종부세 계산기 | [comprehensive-real-estate-tax-calculator.html](../../comprehensive-real-estate-tax-calculator.html) | [comprehensive-real-estate-tax-calculator.png](comprehensive-real-estate-tax-calculator.png) |
| ltv dsr 계산기 — LTV | [ltv-calculator.html](../../ltv-calculator.html) | [ltv-calculator.png](ltv-calculator.png) |
| ltv dsr 계산기 — DSR | [dsr-calculator.html](../../dsr-calculator.html) | [dsr-calculator.png](dsr-calculator.png) |
| 전세자금대출 금리 계산기 | [jeonse-loan-calculator.html](../../jeonse-loan-calculator.html) | [jeonse-loan-calculator.png](jeonse-loan-calculator.png) |

The retirement-pension query maps to `pension-income-tax.html`, which handles IRP and deferred retirement income. LTV and DSR have separate calculator pages and separate images. No rates or regulatory thresholds are depicted in the illustrations.

## Final generation prompts

The following prompts were passed individually to the built-in image tool. Source generations are retained under the tool's generated-images directory; only the final resized PNGs belong to this site.

### vehicle-acquisition-tax-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Subject: a beautiful graphite compact used sedan in three-quarter view on a warm ivory circular platform. Beside the front wheel a folded vehicle ownership transfer certificate with a raised amber percentage seal, and a simple car key in foreground. Subtle second-hand transfer cue using two clean curved arrows around the key, not wear or damage. Background navy fading into muted blue, delicate ground shadow. Composition: car occupies lower two thirds, short large Korean title at top in warm white. Text verbatim, exactly two lines: "중고차" then "취득세". No other writing. Visually distinguish the car acquisition tax from annual vehicle tax or vehicle financing.
```

### overdraft-interest-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Subject: an open navy bank passbook with a large debossed minus symbol, its ivory pages flowing into a sculptural desk calendar with a few amber date squares, and a small neat stack of coins. Create an elegant diagonal still life showing that interest depends on amount used and days used. No credit card, no house, no invented numbers or dates. Deep navy background, pale porcelain calendar, amber accents. Large readable Korean title at top, exactly two lines: "마이너스통장" then "이자 계산". Use clean contemporary Korean sans serif, modest generous letter spacing. Objects fill lower two thirds, strong distinct silhouette.
```

### vat-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Subject: an artfully folded ivory sales receipt splitting into two wide paper ribbons, one navy for the supply value and one amber for VAT, which visually come together at a simple plus symbol over a compact calculator. A refined overhead paper sculpture still life, unlike a dashboard. A few blank embossed receipt lines, no figures or tax rate. Warm ivory background with navy and amber sculptural forms. Large dark navy Korean headline at top, exactly two lines: "공급가액" then "부가세". Clearly explain an invoice total being separated into base amount and tax without relying on small writing.
```

### pension-income-tax

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Subject: a refined ivory pension envelope with a small navy seal clearly reading "IRP", beside a curved path of three softly glowing amber coin stacks that mark recurring pension payments, an understated blank calendar leaf and subtle silver percentage token. Distinct flowing horizontal composition, visually suggesting retirement income paid over time and tax deducted, never a get-rich growth chart. Deep navy-blue background, soft tactile ceramic and folded paper. Large Korean headline at top, exactly two lines: "퇴직연금" then "수령 세금". No age, rate, year, invented bank logo or numerical example.
```

### comprehensive-real-estate-tax-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Subject: three beautiful miniature Korean apartment buildings of varied height, arranged as a single property portfolio on three interlocking ivory plot tiles. An elegant navy property assessment folder stands behind, a small amber percentage seal in front and two restrained coin stacks. Low three-quarter architectural view with a premium editorial model-making feeling. Background warm ivory with soft blue architectural shadows. Large dark navy Korean headline across top, exactly two lines: "종합부동산세" then "계산". No real prices, tax rates, tax brackets, years or invented emblems. Emphasize combined residential property value and tax, rather than a house purchase or mortgage.
```

### ltv-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Subject: a single sculptural ivory house sitting at the center of a thick horizontal circular ring. The ring is a carefully designed navy whole with a restrained amber segment, suggesting a loan as part of total home value without stating any numeric ratio. A small folded property valuation card beneath the house and subtle coin edge. Eye-level architectural still life, striking simple silhouette. Background deep ink navy fading to slate. Large ivory title "LTV" at top, and directly beneath in Korean "담보대출 한도". No numeric percentage, no gauge needle, no bank logo, no other writing. Strong visual focus on HOME VALUE, not salary or loan repayment.
```

### dsr-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Subject: a premium sculptural semicircular ivory gauge with an amber needle, set on a navy plinth. Beneath it, one folded salary envelope fans into three clearly separated paper strips leading into small restrained coin stacks, visually showing multiple debt repayments drawn from income. A small embossed won symbol on the envelope only. Warm ivory background with very soft shadows, navy and amber objects. Bold dark navy title "DSR" at top with Korean subtitle "소득 대비 상환액". No numerical ratios, no threshold colors implying approval, no house model, no document clutter. Emphasize income and repayment burden. Clear proportions at small thumbnail size.
```

### jeonse-loan-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Subject: a small beautifully crafted ivory apartment doorway with a navy open door and one oversized amber house key leaning across a folded blank rental lease. A single navy desk calendar page with embossed percent symbol, a short orderly row of amber coins evokes monthly rent-deposit loan interest. Intimate close-up still life distinct from an LTV mortgage house or apartment property portfolio. Deep navy and slightly teal background, warm ivory lighting, refined ceramic and paper. Large Korean headline at top, exactly two lines: "전세자금대출" then "월 이자". No actual interest rate, amounts, dates, bank names or promotional slogans.
```


## Additional 19 pages — 2026-10-30

Priority is an editorial implementation order based on broad everyday use, a distinct calculation purpose and coverage across salary, tax, housing, loans, benefits and savings. It is not a measured search-volume or CTR ranking. Previously assigned unique OG images were excluded.

| Priority | Calculator | Page | Image | Selection reason |
| --- | --- | --- | --- | --- |
| 1 | 연봉 실수령액 | [net-salary-calculator.html](../../net-salary-calculator.html) | [net-salary-calculator.png](net-salary-calculator.png) | 급여의 공제와 실제 입금액을 구분하는 대표 계산기 |
| 2 | 퇴직금 | [severance-pay-calculator.html](../../severance-pay-calculator.html) | [severance-pay-calculator.png](severance-pay-calculator.png) | 퇴직 시 정산과 재직기간 확인 |
| 3 | 주휴수당 | [weekly-holiday-pay-calculator.html](../../weekly-holiday-pay-calculator.html) | [weekly-holiday-pay-calculator.png](weekly-holiday-pay-calculator.png) | 시급·근무시간 기반 임금 확인 |
| 4 | 실업급여 | [unemployment-benefit-calculator.html](../../unemployment-benefit-calculator.html) | [unemployment-benefit-calculator.png](unemployment-benefit-calculator.png) | 퇴직 후 급여·수급기간 계획 |
| 5 | 연차·연차수당 | [annual-leave-calculator.html](../../annual-leave-calculator.html) | [annual-leave-calculator.png](annual-leave-calculator.png) | 연차 발생·잔여일수와 정산 |
| 6 | 육아휴직 급여 | [parental-leave-benefit-calculator.html](../../parental-leave-benefit-calculator.html) | [parental-leave-benefit-calculator.png](parental-leave-benefit-calculator.png) | 가계의 육아휴직 기간 소득 계획 |
| 7 | 연말정산 환급액 | [year-end-tax-calculator.html](../../year-end-tax-calculator.html) | [year-end-tax-calculator.png](year-end-tax-calculator.png) | 연말정산 시기와 환급·추가 납부 확인 |
| 8 | 월세 세액공제 | [rent-tax-credit-calculator.html](../../rent-tax-credit-calculator.html) | [rent-tax-credit-calculator.png](rent-tax-credit-calculator.png) | 임차인의 주거비 세액공제 확인 |
| 9 | 종합소득세 | [comprehensive-income-tax-calculator.html](../../comprehensive-income-tax-calculator.html) | [comprehensive-income-tax-calculator.png](comprehensive-income-tax-calculator.png) | 소득 종류를 합산하는 대표 세금 계산 |
| 10 | 아파트 취득세 | [acquisition-tax.html](../../acquisition-tax.html) | [acquisition-tax.png](acquisition-tax.png) | 주택 구매 전 초기 세금 예산 |
| 11 | 아파트 재산세 | [holding-tax.html](../../holding-tax.html) | [holding-tax.png](holding-tax.png) | 주택 보유 중 정기 세금 확인 |
| 12 | 아파트 양도세 | [transfer-tax.html](../../transfer-tax.html) | [transfer-tax.png](transfer-tax.png) | 주택 매도 전 예상 세금 확인 |
| 13 | 증여세 | [gift-tax.html](../../gift-tax.html) | [gift-tax.png](gift-tax.png) | 가족 간 재산 이전 세금 계획 |
| 14 | 상속세 | [inheritance-tax.html](../../inheritance-tax.html) | [inheritance-tax.png](inheritance-tax.png) | 상속재산·공제와 세금 확인 |
| 15 | 대출 이자 | [loan-calculator.html](../../loan-calculator.html) | [loan-calculator.png](loan-calculator.png) | 상환방식별 월 납입액·총이자 비교 |
| 16 | 주택담보대출 | [mortgage-loan-calculator.html](../../mortgage-loan-calculator.html) | [mortgage-loan-calculator.png](mortgage-loan-calculator.png) | 주택 구입자금·한도·상환 부담 통합 확인 |
| 17 | 근로장려금 | [earned-income-credit-calculator.html](../../earned-income-credit-calculator.html) | [earned-income-credit-calculator.png](earned-income-credit-calculator.png) | 가구·소득·재산에 따른 지원금 확인 |
| 18 | 복리 | [compound-interest-calculator.html](../../compound-interest-calculator.html) | [compound-interest-calculator.png](compound-interest-calculator.png) | 저축·투자의 장기 적립 시나리오 |
| 19 | 예금·적금 이자 | [savings-interest-calculator.html](../../savings-interest-calculator.html) | [savings-interest-calculator.png](savings-interest-calculator.png) | 저축 방식별 세후 이자·만기액 비교 |

### Generation prompts for the additional images

Each prompt below was used in a separate built-in `image_gen` call. The final 512×512 PNGs were prepared using `sips`, then non-rendering PNG metadata was removed without changing the compressed pixel data.

#### net-salary-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: a sculptural folded ivory monthly payslip transforming into two distinct neat groups: a large navy wallet with amber coins representing take-home pay, and two small paper tabs set aside representing deductions. A small amber minus symbol between the payslip and the tabs. Refined top-down still life with crisp generous breathing room, warm ivory background. Headline at top, two lines exactly: "연봉" and "실수령액". No tax percentages, no fake payslip numbers, no currency bills. Main visual is salary after deductions, not investment gains.
```

#### severance-pay-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: an elegant closed navy work briefcase resting on an ivory timeline of three interlocking calendar leaves, ending at a single amber payout envelope with a subtle won-symbol seal. A silver desk clock leaned beside the calendar suggests length of service. Three-quarter studio still life, deep blue background, warm ivory paper. Headline two lines at top exactly: "퇴직금" and "계산". No IRP lettering, no recurring pension coin path, no age or dates. Convey a payout based on employment duration and wages.
```

#### weekly-holiday-pay-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: a sculptural miniature workweek made of five upright navy calendar tiles leading to a single warm amber rest-day tile with a sun relief; in front a simple elegant ivory clock and small open pay envelope with a few coins. Clean lateral sequence showing paid weekly rest after work, not annual leave. Warm ivory background, subtle slate cast shadows. Two-line navy Korean headline exactly: "주휴수당" and "계산". No weekday letters, numbers, hours, minimum wage or rates.
```

#### unemployment-benefit-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: an open navy job portfolio on a broad ivory calendar platform; a flowing folded paper bridge connects a small previous-work briefcase on one side to a new blank application folder on the other. One amber support-payment envelope at center, restrained coin stack and a hopeful softly lit doorway behind. Quiet supportive editorial still life about income support during a job transition, not effortless money. Deep navy backdrop. Large warm white Korean title exactly two lines: "실업급여" and "계산". No application approval seals, no fixed amount or duration.
```

#### annual-leave-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: a beautifully crafted ivory desk calendar with removable square date tiles: a few navy checked tiles on the left, a small fan of unused amber tiles on the right. A minimal navy travel bag sits behind while a tiny elegant coin dish in foreground suggests unused-leave allowance. Overhead angled paper-and-ceramic arrangement, warm ivory background. Two-line Korean headline in navy exactly: "연차" and "연차수당". No years, dates, entitlement counts or promises. Clear distinction from weekly holiday wages.
```

#### parental-leave-benefit-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: a soft ivory miniature baby bassinet with a folded navy blanket under a graceful amber arch; alongside it a small navy calendar accordion with three blank payment-envelope pockets, symbolizing monthly parental-leave income. Tasteful warm intimate family planning still life, restrained amber details, deep blue backdrop and gentle studio light. No people, no baby face, no cartoon character. Two-line ivory Korean headline at top exactly: "육아휴직" and "급여 계산". No 6+6 numbers, rates or benefit caps.
```

#### year-end-tax-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: an ivory tax settlement folder opened into two large sheets: one navy sheet for tax already paid and one ivory sheet for the final calculation. An elegant amber double-headed comparison arrow links them, with a modest refund tray holding coins in the foreground. Three-quarter editorial paper sculpture, deep navy background, thoughtful clean composition. Headline two lines exactly: "연말정산" and "환급액 계산". No refund guarantees, no real amounts or December dates, no official seals.
```

#### rent-tax-credit-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: a charming ivory apartment room cross section with one navy window, beside a folded monthly rent receipt and a simple lease envelope. A small amber percentage token is gently inset into the receipt and an amber curved subtraction notch suggests a tax credit. A single house key rests flat, secondary to the receipt. Warm ivory background with deep navy props. Headline at top exactly two lines: "월세" and "세액공제". No mortgage gauge, no interest rate, no refund amount, no tax-credit percentage.
```

#### comprehensive-income-tax-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: three distinct elegant folded income streams—an ivory salary envelope, a navy small-business ledger, and an amber investment statement—converging into one broad ivory tax declaration folder. An understated navy calculator with blank display sits at the junction. Top-down structured paper sculpture with three streams clearly visible and no fine text, warm ivory background with navy and amber details. Headline exactly two lines: "종합소득세" and "계산". No tax brackets, dates, rates, specific deduction or invented emblem.
```

#### acquisition-tax

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: a pristine sculptural ivory Korean apartment model standing on a newly transferred title deed, with a single oversized amber apartment key and an elegant navy tax receipt folded at the base. A restrained raised percent symbol embossed into the receipt. Close architectural editorial still life emphasizing a new property purchase and initial acquisition tax, not annual property tax. Deep navy backdrop, warm ivory highlights, soft shadow. Large Korean headline two lines exactly: "아파트" and "취득세". No car, prices, tax rates, apartment brand logo or year.
```

#### holding-tax

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: a pair of tasteful miniature ivory apartment towers on one navy plot tile, with an elegantly folded yearly property assessment notice wrapping the base like a paper calendar band. An amber circular calendar motif with a small percent seal suggests a recurring property tax, alongside a restrained coin dish. Architectural still life, warm ivory background and navy folded paper, soft daylight. Headline two lines exactly: "아파트" and "재산세". No date numerals, no tax amounts, no keys or transfer arrows. Distinguish recurring holding tax from a home purchase.
```

#### transfer-tax

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: an ivory apartment model in the center of an editorial paper-sculpture composition: two large upright blank sale documents on either side, navy on the left and amber on the right, linked by a horizontal arrow with a small visible gap representing gain after costs. A discreet slim calculator and folded expense slip in foreground. Deep navy backdrop with warm ivory architecture, clear simple forms. Headline two lines exactly: "아파트" and "양도세". No market price examples, no tax rates, no celebratory gold piles. Focus on sale proceeds versus acquisition cost.
```

#### gift-tax

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: a beautifully crafted ivory gift box with a deep navy ribbon, its lid slightly lifted to reveal a small sculptural house and a modest stack of amber coins; an elegant folded transfer document lies beneath with a small embossed percent seal. Close-up studio still life, warm ivory backdrop, thoughtful family asset transfer theme rather than holiday shopping. Large navy Korean headline exactly two lines: "증여세" and "계산". No people, no retail labels, no allowance threshold, no amounts or dates.
```

#### inheritance-tax

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: an archival navy family asset folder opened into a dignified ivory family-tree paper relief, with a small ivory house and two restrained coin stacks arranged on separate paper estate tiles. An amber dividing line connects the shared folder to the tiles and a subtle percentage seal sits on the folder. Calm respectful editorial still life, deep navy backdrop with soft warm light. No mourning symbols, graves, portraits or people. Large ivory Korean headline exactly two lines: "상속세" and "계산". No values, deduction thresholds, rates or specific inheritance shares.
```

#### loan-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: three refined ivory payment-plan strips unfolding forward from a navy loan envelope, each strip with a different arrangement of navy and amber blocks: evenly spaced level blocks, gently descending blocks, and a small end-of-term grouped block. The strips represent alternative repayment schedules, not promises. One small navy calculator with blank display sits beside them. Warm ivory backdrop, clean diagonal perspective. Two-line navy headline exactly: "대출 이자" and "상환 비교". No numerical examples, no rate, no house or bank branding.
```

#### mortgage-loan-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: a beautiful ivory apartment model supported by two interlocking sculptural components: a navy savings wallet and an amber loan-plan ledger. In front a single long folded monthly repayment strip extends toward a tasteful blank calculator. Architectural planning still life, deep navy background, warm ivory and restrained amber. Show home purchase funding plus monthly repayment, with no circular LTV ring and no DSR gauge, visually distinct from those individual ratio calculators. Large Korean title exactly two lines: "주택담보대출" and "계산". No numeric limits, loan approvals, prices, interest rates or slogans.
```

#### earned-income-credit-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: three small abstract ivory household silhouettes without faces stand on a navy household-card folder; beside them a warm amber support-payment envelope rests on a neatly folded income statement. A navy checklist frame with three unlabelled tiles suggests household, income and assets reviewed together. Tactile editorial paper sculpture, warm ivory background, restrained few coins. Clear supportive social-benefit planning theme. Two-line navy Korean headline exactly: "근로장려금" and "계산". No official insignia, approval checkmark, fixed subsidy amount, guaranteed payout or dates.
```

#### compound-interest-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: a graceful sculptural spiral staircase made of ivory savings blocks, each step holding a modest navy-and-amber coin cluster that grows gradually; an amber loop arrow subtly returns the top of one coin cluster into the next, suggesting reinvestment rather than guaranteed riches. A small navy seed pot at the center has one delicate ivory leaf. Deep navy backdrop, refined conceptual editorial 3D, lots of space and no jagged stock chart. Large ivory Korean headline exactly two lines: "복리" and "계산". No promised returns, percentages, huge gold piles, digits or years.
```

#### savings-interest-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, designed to be delivered at 512x512. Create a polished editorial 3D illustration, refined tactile ceramic and paper materials, crisp forms, soft studio light, deep ink navy with warm ivory and restrained amber details suited to a financial calculation website. Large central storytelling subject, exceptionally clear at small thumbnail size, generous margins. This must feel like a thoughtful illustration of this calculator, not an advertising banner. No brand names or logos, no watermark, no tax rates, no fabricated numerical examples, no fine print. Use only the exact short headline specified, beautifully typeset in legible bold Korean, and no other text unless explicitly allowed. Subject: two premium transparent fluted savings vessels on ivory pedestals: the left holds one tidy initial deposit cluster and a single navy deposit envelope, the right is approached by a sequence of smaller amber monthly deposit tiles. A simple folded blank maturity statement bridges the two at the front and a subtle tiny percent motif suggests interest. Warm ivory background with deep navy details, restrained coins and strong clear silhouette. Two-line navy Korean headline exactly: "예금·적금" and "이자 계산". No bank logo, advertised rate, tax percentage, deposit guarantee badge or amounts.
```


## Additional 10 pages — 2026-11-11

Selected from pages still using the shared image, for distinct everyday calculation and comparison purposes. This is an editorial selection, not a measured search-volume or CTR ranking. Existing unique images are preserved. Built-in `image_gen` was used for each individual image; final deployment files follow the 512×512 PNG and non-rendering metadata removal convention above. Calculation rules, ranking data and their review dates are unchanged.

| Page | Headline | Image |
| --- | --- | --- |
| [retirement-income-tax.html](../../retirement-income-tax.html) | 퇴직소득세 / 퇴직금 실수령액 | [retirement-income-tax.png](retirement-income-tax.png) |
| [overseas-stock-capital-gains-tax.html](../../overseas-stock-capital-gains-tax.html) | 해외주식 / 양도소득세 | [overseas-stock-capital-gains-tax.png](overseas-stock-capital-gains-tax.png) |
| [brokerage-fee-calculator.html](../../brokerage-fee-calculator.html) | 부동산 / 중개보수 | [brokerage-fee-calculator.png](brokerage-fee-calculator.png) |
| [subscription-score-calculator.html](../../subscription-score-calculator.html) | 청약가점 / 계산 | [subscription-score-calculator.png](subscription-score-calculator.png) |
| [vehicle-tax-prepayment-calculator.html](../../vehicle-tax-prepayment-calculator.html) | 자동차세 / 연납 계산 | [vehicle-tax-prepayment-calculator.png](vehicle-tax-prepayment-calculator.png) |
| [national-pension-calculator.html](../../national-pension-calculator.html) | 국민연금 / 수령 시기 비교 | [national-pension-calculator.png](national-pension-calculator.png) |
| [pension-savings-irp-tax-credit-calculator.html](../../pension-savings-irp-tax-credit-calculator.html) | 연금저축·IRP / 세액공제 | [pension-savings-irp-tax-credit-calculator.png](pension-savings-irp-tax-credit-calculator.png) |
| [stock-average-price-calculator.html](../../stock-average-price-calculator.html) | 주식 평단가 / 계산 | [stock-average-price-calculator.png](stock-average-price-calculator.png) |
| [salary-rank.html](../../salary-rank.html) | 연봉 순위 / 내 위치 비교 | [salary-rank.png](salary-rank.png) |
| [net-worth-rank.html](../../net-worth-rank.html) | 순자산 순위 / 내 위치 비교 | [net-worth-rank.png](net-worth-rank.png) |

### Final generation prompts for these 10 pages

#### retirement-income-tax

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, final delivery 512x512. Create a polished editorial 3D illustration with refined tactile ceramic, leather and folded-paper materials, crisp forms and soft studio lighting. Established palette: deep ink navy, warm ivory, restrained amber accents. Large central storytelling subject, clear at small thumbnail size, generous safe margins. Reserve the upper third for a large beautifully legible bold contemporary Korean sans-serif headline; objects fill the lower two thirds. Original thoughtful financial illustration. No brands or logos, watermarks, fine print, changing rates, thresholds, years, real bank details, invented amounts or numerical examples. Use only the exact headline specified and any explicitly allowed short object label. Subject: A substantial ivory retirement settlement envelope with a navy briefcase behind it. Two broad folded paper paths separate in front: a small amber tax seal on one, a navy wallet with restrained coins on the other. Clearly distinguish lump-sum retirement income tax from recurring pension payments. Warm ivory backdrop. Headline exactly two lines: "퇴직소득세" then "퇴직금 실수령액". No other writing except an explicitly allowed object label.
```

#### overseas-stock-capital-gains-tax

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, final delivery 512x512. Create a polished editorial 3D illustration with refined tactile ceramic, leather and folded-paper materials, crisp forms and soft studio lighting. Established palette: deep ink navy, warm ivory, restrained amber accents. Large central storytelling subject, clear at small thumbnail size, generous safe margins. Reserve the upper third for a large beautifully legible bold contemporary Korean sans-serif headline; objects fill the lower two thirds. Original thoughtful financial illustration. No brands or logos, watermarks, fine print, changing rates, thresholds, years, real bank details, invented amounts or numerical examples. Use only the exact headline specified and any explicitly allowed short object label. Subject: A beautiful ivory globe with clean abstract continental shapes, crossed by a curved navy trade ribbon. At its base two folded blank equity trade slips, one with an amber plus and one with a navy minus, merge into a single settlement folder. A small percent seal, no numeric chart. Deep navy backdrop. Headline exactly two lines: "해외주식" then "양도소득세". No other writing except an explicitly allowed object label.
```

#### brokerage-fee-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, final delivery 512x512. Create a polished editorial 3D illustration with refined tactile ceramic, leather and folded-paper materials, crisp forms and soft studio lighting. Established palette: deep ink navy, warm ivory, restrained amber accents. Large central storytelling subject, clear at small thumbnail size, generous safe margins. Reserve the upper third for a large beautifully legible bold contemporary Korean sans-serif headline; objects fill the lower two thirds. Original thoughtful financial illustration. No brands or logos, watermarks, fine print, changing rates, thresholds, years, real bank details, invented amounts or numerical examples. Use only the exact headline specified and any explicitly allowed short object label. Subject: An elegant miniature ivory apartment doorway, a large amber house key and a navy pen resting across a folded ivory property contract. One restrained small ceramic percentage token represents the brokerage fee. Intimate overhead three-quarter still life, warm ivory backdrop. This is a brokerage agreement, not mortgage approval. Headline exactly two lines: "부동산" then "중개보수". No other writing except an explicitly allowed object label.
```

#### subscription-score-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, final delivery 512x512. Create a polished editorial 3D illustration with refined tactile ceramic, leather and folded-paper materials, crisp forms and soft studio lighting. Established palette: deep ink navy, warm ivory, restrained amber accents. Large central storytelling subject, clear at small thumbnail size, generous safe margins. Reserve the upper third for a large beautifully legible bold contemporary Korean sans-serif headline; objects fill the lower two thirds. Original thoughtful financial illustration. No brands or logos, watermarks, fine print, changing rates, thresholds, years, real bank details, invented amounts or numerical examples. Use only the exact headline specified and any explicitly allowed short object label. Subject: A sculptural ivory apartment model behind three distinct tactile tiles arranged as a gentle arc: a simple house outline, a small family silhouette, and an open bank passbook beside a blank calendar. A single amber checkmark token in foreground. Deep navy backdrop. Suggest the three components of housing subscription points without inventing scores. Headline exactly two lines: "청약가점" then "계산". No other writing except an explicitly allowed object label.
```

#### vehicle-tax-prepayment-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, final delivery 512x512. Create a polished editorial 3D illustration with refined tactile ceramic, leather and folded-paper materials, crisp forms and soft studio lighting. Established palette: deep ink navy, warm ivory, restrained amber accents. Large central storytelling subject, clear at small thumbnail size, generous safe margins. Reserve the upper third for a large beautifully legible bold contemporary Korean sans-serif headline; objects fill the lower two thirds. Original thoughtful financial illustration. No brands or logos, watermarks, fine print, changing rates, thresholds, years, real bank details, invented amounts or numerical examples. Use only the exact headline specified and any explicitly allowed short object label. Subject: A handsome deep-navy compact car seen side-on on an ivory plinth, with a large freestanding ivory desk calendar behind it and one amber circular checkmark on a calendar square. A neat folded annual vehicle bill with a small car emblem. Warm ivory backdrop. Clearly annual vehicle ownership tax and early payment, not a car transfer certificate or financing. Headline exactly two lines: "자동차세" then "연납 계산". No other writing except an explicitly allowed object label.
```

#### national-pension-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, final delivery 512x512. Create a polished editorial 3D illustration with refined tactile ceramic, leather and folded-paper materials, crisp forms and soft studio lighting. Established palette: deep ink navy, warm ivory, restrained amber accents. Large central storytelling subject, clear at small thumbnail size, generous safe margins. Reserve the upper third for a large beautifully legible bold contemporary Korean sans-serif headline; objects fill the lower two thirds. Original thoughtful financial illustration. No brands or logos, watermarks, fine print, changing rates, thresholds, years, real bank details, invented amounts or numerical examples. Use only the exact headline specified and any explicitly allowed short object label. Subject: Three gracefully staggered ivory calendar panels along a curved navy timeline, each paired with a different modest stack of amber payment tiles and a single pension envelope. Composition conveys early, regular and deferred pension starting times without promising one is best. No upward profit arrow. Deep navy backdrop. Headline exactly two lines: "국민연금" then "수령 시기 비교". No other writing except an explicitly allowed object label.
```

#### pension-savings-irp-tax-credit-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, final delivery 512x512. Create a polished editorial 3D illustration with refined tactile ceramic, leather and folded-paper materials, crisp forms and soft studio lighting. Established palette: deep ink navy, warm ivory, restrained amber accents. Large central storytelling subject, clear at small thumbnail size, generous safe margins. Reserve the upper third for a large beautifully legible bold contemporary Korean sans-serif headline; objects fill the lower two thirds. Original thoughtful financial illustration. No brands or logos, watermarks, fine print, changing rates, thresholds, years, real bank details, invented amounts or numerical examples. Use only the exact headline specified and any explicitly allowed short object label. Subject: Two premium upright navy savings folders, one subtly marked IRP and the other with a simple ceramic nest emblem, receiving restrained amber deposit tokens. A folded ivory tax statement in front has a sculptural minus sign and a small percent seal. Warm ivory backdrop. Depict pension contributions reducing tax rather than retirement payout or guaranteed profit. The only extra text allowed is IRP on its folder. Headline exactly two lines: "연금저축·IRP" then "세액공제". No other writing except an explicitly allowed object label.
```

#### stock-average-price-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, final delivery 512x512. Create a polished editorial 3D illustration with refined tactile ceramic, leather and folded-paper materials, crisp forms and soft studio lighting. Established palette: deep ink navy, warm ivory, restrained amber accents. Large central storytelling subject, clear at small thumbnail size, generous safe margins. Reserve the upper third for a large beautifully legible bold contemporary Korean sans-serif headline; objects fill the lower two thirds. Original thoughtful financial illustration. No brands or logos, watermarks, fine print, changing rates, thresholds, years, real bank details, invented amounts or numerical examples. Use only the exact headline specified and any explicitly allowed short object label. Subject: Three ivory purchase tiles at visibly different heights feed along curved navy ribbons into one central amber balance bar, with a single neat stack of equity tokens below. A refined sculptural weighted-average metaphor, with no real chart or numeric quotes, no advice to buy. Deep navy backdrop. Strong clean silhouette, mathematically calm rather than promotional. Headline exactly two lines: "주식 평단가" then "계산". No other writing except an explicitly allowed object label.
```

#### salary-rank

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, final delivery 512x512. Create a polished editorial 3D illustration with refined tactile ceramic, leather and folded-paper materials, crisp forms and soft studio lighting. Established palette: deep ink navy, warm ivory, restrained amber accents. Large central storytelling subject, clear at small thumbnail size, generous safe margins. Reserve the upper third for a large beautifully legible bold contemporary Korean sans-serif headline; objects fill the lower two thirds. Original thoughtful financial illustration. No brands or logos, watermarks, fine print, changing rates, thresholds, years, real bank details, invented amounts or numerical examples. Use only the exact headline specified and any explicitly allowed short object label. Subject: A beautiful navy salary envelope with an ivory payslip stands in front of a low sculptural ivory distribution ridge made of many thin vertical bars, broad middle and tapered ends. One restrained amber marker highlights a position near the middle, without numeric percentile, winner podium or trophy. Warm ivory backdrop. Depict salary distribution comparison, not take-home pay. Headline exactly two lines: "연봉 순위" then "내 위치 비교". No other writing except an explicitly allowed object label.
```

#### net-worth-rank

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1, final delivery 512x512. Create a polished editorial 3D illustration with refined tactile ceramic, leather and folded-paper materials, crisp forms and soft studio lighting. Established palette: deep ink navy, warm ivory, restrained amber accents. Large central storytelling subject, clear at small thumbnail size, generous safe margins. Reserve the upper third for a large beautifully legible bold contemporary Korean sans-serif headline; objects fill the lower two thirds. Original thoughtful financial illustration. No brands or logos, watermarks, fine print, changing rates, thresholds, years, real bank details, invented amounts or numerical examples. Use only the exact headline specified and any explicitly allowed short object label. Subject: A carefully balanced still life: one ivory property block and a navy savings vessel grouped as assets, a small folded debt slip separated by a sculptural minus sign, and an amber net-worth tile in foreground. Behind, a subtle low ivory distribution ridge with one navy position marker. Deep navy backdrop. No podium, trophy, lavish wealth, invented amounts or percentiles. Headline exactly two lines: "순자산 순위" then "내 위치 비교". No other writing except an explicitly allowed object label.
```

### Retirement image revision

The first retirement image added an unrequested pension-payment label. A targeted built-in edit removed both lower ribbon labels so the art represents lump-sum retirement tax accurately. Final edit prompt:

```text
Use case: precise-object-edit. This is the existing TaxYou retirement-income tax thumbnail, not a pension payout image. Change ONLY the two bottom paper ribbons: remove ALL text from both ribbons, including 퇴직소득세 on the left and 연금 지급 on the right, leaving elegant blank ivory paper. Preserve the exact two-line top headline 퇴직소득세 / 퇴직금 실수령액, navy briefcase, central envelope, amber tax stamp, wallet, coins, composition, palette, 3D materials and square framing. Add no new text, labels, logos or objects. Keep the paper ribbon on the wallet side completely blank.
```

The final 10 PNGs contain only `IHDR`, `sRGB`, `IDAT` and `IEND` chunks. Every chunk CRC and the 512×512 dimensions were checked; metadata removal preserved the compressed image stream.


## New financial tools — 2026-11-11

Three new pages use individual built-in image_gen generations, resized to 512×512 PNG. Non-rendering metadata was removed with CRC and unchanged compressed pixel-stream checks. Final images were inspected at delivery size. Source generations are retained separately.

| Page | Image |
| --- | --- |
| [currency-exchange-calculator.html](../../currency-exchange-calculator.html) | [currency-exchange-calculator.png](currency-exchange-calculator.png) |
| [retirement-fund-calculator.html](../../retirement-fund-calculator.html) | [retirement-fund-calculator.png](retirement-fund-calculator.png) |
| [portfolio-rebalancing-calculator.html](../../portfolio-rebalancing-calculator.html) | [portfolio-rebalancing-calculator.png](portfolio-rebalancing-calculator.png) |

### currency-exchange-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou Korean financial calculator Open Graph image, square 1:1 to deliver at 512x512. A premium editorial 3D illustration with tactile ivory ceramic, folded paper and deep navy leather, restrained amber accents, soft studio lighting, crisp simple forms, generous safe margins, clear at thumbnail size. Upper third reserved for large perfectly legible bold Korean sans-serif title in exactly two lines. One original explanatory still life in the lower two thirds. No bank logos, brands, watermark, fine print, years, advertised rates, percentages or invented amounts. No text other than the exact two-line headline. Warm ivory background. Subject: two elegant folded exchange paper paths arc in opposite directions between one deep navy travel wallet containing ivory currency tokens and one amber-edged coin tray. A small freestanding amber percent-shaped token rests separately to represent a fee discount, not a currency exchange-rate prediction. A single clean sculptural comparison balance links the two paths. Distinct from an investment growth chart. Text exactly: "환전 수수료" then "환율우대 비교".
```

### retirement-fund-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou Korean financial calculator Open Graph image, square 1:1 to deliver at 512x512. A premium editorial 3D illustration with tactile ivory ceramic, folded paper and deep navy leather, restrained amber accents, soft studio lighting, crisp simple forms, generous safe margins, clear at thumbnail size. Upper third reserved for large perfectly legible bold Korean sans-serif title in exactly two lines. One original explanatory still life in the lower two thirds. No bank logos, brands, watermark, fine print, years, advertised rates, percentages or invented amounts. No text other than the exact two-line headline. Deep ink navy background. Subject: a beautifully crafted ivory savings vessel releases a measured row of amber monthly payment tiles along a gently curving timeline beside three blank folded calendar leaves. The vessel visibly retains a modest reserve; the timeline has a clear horizon, no rising profit arrows. A small ivory house silhouette in the background suggests everyday retirement living. Calm practical planning rather than wealth fantasy or guaranteed lifelong pension. Text exactly: "은퇴자금" then "인출 기간".
```

### portfolio-rebalancing-calculator

```text
Use case: stylized-concept. Asset type: unique TaxYou Korean financial calculator Open Graph image, square 1:1 to deliver at 512x512. A premium editorial 3D illustration with tactile ivory ceramic, folded paper and deep navy leather, restrained amber accents, soft studio lighting, crisp simple forms, generous safe margins, clear at thumbnail size. Upper third reserved for large perfectly legible bold Korean sans-serif title in exactly two lines. One original explanatory still life in the lower two thirds. No bank logos, brands, watermark, fine print, years, advertised rates, percentages or invented amounts. No text other than the exact two-line headline. Warm ivory background. Subject: three distinct sculptural asset bundles represented by navy folded investment cards, ivory ceramic blocks and restrained amber tokens arranged around an elegant central balance. Curved ivory rails with small amber transfer tiles move between the bundles, conveying reallocation to chosen weights. No pie chart with arbitrary numerical allocations, no market graph, no trophy. Balanced asymmetric composition, refined precise craft. Text exactly: "포트폴리오" then "리밸런싱".
```


### Parents deduction image — 2026-11-12

New page: `parent-deduction-calculator.html`. Asset: `parent-deduction-calculator.png`. Generated with built-in image_gen; resized with sips to 512×512. Korean headline inspected at final size. Non-rendering metadata removed with CRC validation and identical IDAT bytes before/after stripping. Source generation remains separately under the tool's generated-images directory.

Final generation prompt:

```text
Use case: stylized-concept. Asset type: unique TaxYou calculator Open Graph thumbnail, square 1:1 for final 512x512 PNG. Polished premium editorial 3D illustration using tactile ivory ceramic, deep navy folded paper and restrained amber accents, soft studio light, crisp silhouettes and generous safe margins. Upper third has large perfectly legible Korean sans-serif headline in exactly two lines: "부모님" then "인적공제". Lower two thirds shows a warm dignified elderly Korean couple as elegant miniature sculptural figures side by side behind a folded ivory pension statement, with one amber checkmark tile and a small navy calculator in foreground. Clear visual story of checking parents pension income eligibility, not a pension payout advertisement. Deep ink navy background with warm ivory headline and forms. No other text, no numerals, years, rates, thresholds, brand logos or watermarks.
```

### mortgage-interest-deduction-calculator — 2026-11-13

Built-in image_gen generation; delivered as 512×512 PNG. Korean headline inspected, non-rendering metadata removed, every CRC and unchanged IDAT bytes verified. Original generation retained separately.

```text
Use case: stylized-concept. Asset type: unique TaxYou Korean financial calculator OG thumbnail, square 1:1 for final 512x512. Premium editorial 3D illustration, tactile warm ivory ceramic and folded paper, deep ink navy and restrained amber, soft studio light, crisp silhouettes, generous safe margins, exceptionally clear at thumbnail size. Upper third has large perfectly legible Korean sans-serif headline exactly as specified in two lines. Objects arranged lower two thirds. No other text, numerals, years, rates, brands, logos, watermark, fine print or official certification. Text exactly: "주담대 이자" then "소득공제". Subject: an elegant ivory miniature apartment on a navy platform, a folded annual interest certificate passing beneath an amber magnifying ring, with a navy key and a simple ivory calculator. Express checking home loan interest tax deduction eligibility, not borrowing a new loan. Ivory backdrop.
```


### medical-tax-credit-calculator — 2026-11-13

Built-in image_gen generation; delivered as 512×512 PNG. Korean headline inspected, non-rendering metadata removed, every CRC and unchanged IDAT bytes verified. Original generation retained separately.

```text
Use case: stylized-concept. Asset type: unique TaxYou Korean financial calculator OG thumbnail, square 1:1 for final 512x512. Premium editorial 3D illustration, tactile warm ivory ceramic and folded paper, deep ink navy and restrained amber, soft studio light, crisp silhouettes, generous safe margins, exceptionally clear at thumbnail size. Upper third has large perfectly legible Korean sans-serif headline exactly as specified in two lines. Objects arranged lower two thirds. No other text, numerals, years, rates, brands, logos, watermark, fine print or official certification. Text exactly: "의료비" then "세액공제". Subject: folded ivory medical receipts arranged in two distinct paper layers with one amber reimbursement slip being separated, alongside simple navy eyeglasses and a small ivory medicine container. A restrained amber calculator in foreground. Express checking actual out-of-pocket medical expense after reimbursements, no hospital logo or red cross. Deep navy backdrop.
```


### health-insurance-dependent-calculator — 2026-11-13

Built-in image_gen generation; delivered as 512×512 PNG. Korean headline inspected, non-rendering metadata removed, every CRC and unchanged IDAT bytes verified. Original generation retained separately.

```text
Use case: stylized-concept. Asset type: unique TaxYou Korean financial calculator OG thumbnail, square 1:1 for final 512x512. Premium editorial 3D illustration, tactile warm ivory ceramic and folded paper, deep ink navy and restrained amber, soft studio light, crisp silhouettes, generous safe margins, exceptionally clear at thumbnail size. Upper third has large perfectly legible Korean sans-serif headline exactly as specified in two lines. Objects arranged lower two thirds. No other text, numerals, years, rates, brands, logos, watermark, fine print or official certification. Text exactly: "건강보험" then "피부양자". Subject: an elegant ivory family-tree sculpture with two parent silhouettes, a protective navy shield behind it, and two small folded income and property documents on an amber balance beam, plus an ivory calculator. Depict checking family dependent eligibility against income and property, no official approval stamp. Deep navy backdrop.
```

### e-invoice-tax-credit-calculator — 2026-12-03

TaxYou 전용 512×512 PNG. 생성 프롬프트:

```text
Square TaxYou Open Graph artwork. Deep ink navy background, ivory and amber tactile editorial still life. Upper third: bold legible Korean headline exactly two lines, ‘전자세금계산서’ then ‘발급세액공제’. Lower two thirds: an ivory folded invoice emerging from a navy computer screen beside a small amber checkmark and an ivory calculation keypad. Generous margins. No other text, numbers, logos or watermark.
```

### bookkeeping-penalty-calculator — 2026-12-05

TaxYou 전용 512×512 PNG 생성 프롬프트.

```text
Square TaxYou Open Graph artwork, deep ink navy background, warm ivory and restrained amber editorial colors, premium tactile 3D still life. Upper third has a large readable Korean headline in exactly two lines: ‘무기장가산세’ then ‘계산기’. In the lower two thirds, an open ivory bookkeeping ledger has an empty row indicated by an amber outlined rectangle, with a small navy calculator and folded accounting slip beside it. Large safe margins. No other text, numbers, year, rates, logos or watermark.
```
