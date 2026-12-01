require 'json'
require 'open3'
require 'rexml/document'
require 'time'
require 'uri'
require_relative '../tools/project-map'
require_relative '../tools/site-builder'

ROOT = File.expand_path('..', __dir__)
HTML_FILES = Dir[File.join(ROOT, '*.html')].sort.freeze
SITE_ORIGIN = 'https://www.taxyou.co.kr'.freeze
STYLESHEET_VERSION = '20260817-ui-consistency'.freeze

NAV_LINKS = [
  ['세금·금융 계산기', './#calculatorMenu'],
  ['순위·비교', 'ranking.html'],
  ['신고·신청 가이드', 'filing-guides.html'],
  ['이용 안내', 'about.html'],
  ['세금 가이드', 'guide.html'],
  ['절세 노하우', 'blog.html']
].freeze

FOOTER_LINKS = [
  ['운영자 소개', 'author.html'],
  ['계산 기준', 'methodology.html'],
  ['자주 묻는 질문', 'faq.html'],
  ['편집 정책', 'editorial-policy.html'],
  ['책임 고지', './#calculationStandards'],
  ['개인정보 처리방침', 'privacy.html'],
  ['문의', './#contactInfo']
].freeze

NEW_FINANCIAL_CALCULATORS = {
  'stock-average-price-calculator.html' => '주식 평단가 계산기',
  'overseas-stock-capital-gains-tax.html' => '해외주식 양도소득세 계산기',
  'securities-transaction-tax.html' => '증권거래세 계산기',
  'financial-income-comprehensive-tax.html' => '금융소득 종합과세 계산기',
  'retirement-income-tax.html' => '퇴직소득세 계산기',
  'pension-income-tax.html' => '연금소득세 계산기'
}.freeze

SAVING_INVESTMENT_CALCULATORS = {
  'stock-average-price-calculator.html' => '주식 평단가 계산기',
  'compound-interest-calculator.html' => '복리 계산기'
}.freeze

NEW_2026_08_20_CALCULATORS = {
  'pension-savings-irp-tax-credit-calculator.html' => '연금저축·IRP 세액공제 계산기',
  'isa-tax-savings-calculator.html' => 'ISA 절세 계산기',
  'stock-return-calculator.html' => '주식 수익률 계산기',
  'dividend-calculator.html' => '배당금 계산기',
  'savings-interest-calculator.html' => '예금·적금 이자 계산기'
}.freeze

NEW_2026_09_02_CALCULATORS = {
  'rent-conversion-calculator.html' => '전월세 전환율 계산기',
  'subscription-score-calculator.html' => '청약가점 계산기',
  'brokerage-fee-calculator.html' => '부동산 중개보수 계산기',
  'severance-pay-calculator.html' => '퇴직금 계산기',
  'net-salary-calculator.html' => '연봉 실수령액 계산기',
  'rent-tax-credit-calculator.html' => '월세 세액공제 계산기'
}.freeze
SEO_REFRESH_2026_10_06 = %w[
  subscription-score-calculator.html brokerage-fee-calculator.html
  severance-pay-calculator.html net-salary-calculator.html
].freeze

NEW_2026_09_13_PAGES = {
  'year-end-tax-calculator.html' => {
    keyword: '연말정산 환급액 계산기',
    form: 'yearEndForm',
    source_domain: 'nts.go.kr',
    scripts: %w[scripts/investment-tax-math.js scripts/year-end-tax-math.js scripts/planning-calculators.js]
  },
  'national-pension-calculator.html' => {
    keyword: '국민연금 수령액',
    form: 'nationalPensionForm',
    source_domain: 'nps.or.kr',
    scripts: %w[scripts/national-pension-math.js scripts/planning-calculators.js]
  },
  'savings-rate-rank.html' => {
    keyword: '예금·적금 금리 순위',
    form: 'savingsRankForm',
    source_domain: 'finlife.fss.or.kr',
    scripts: %w[scripts/investment-tax-math.js scripts/savings-rank-data.js scripts/savings-rank-math.js scripts/planning-calculators.js]
  }
}.freeze

NEW_2026_09_18_PAGES = {
  'sincere-filing-verification-calculator.html' => {
    keyword: '성실신고확인대상자 판정 계산기', form: 'sincereFilingForm', source: '소득세법시행령/제133조',
    scripts: %w[scripts/business-compliance-math.js scripts/business-compliance-calculators.js]
  },
  'family-loan-interest-gift-calculator.html' => {
    keyword: '가족 간 차용 적정이자·증여이익 계산기', form: 'familyLoanGiftForm', source: '상속세및증여세법/제41조의4',
    scripts: %w[scripts/family-loan-gift-math.js scripts/family-loan-gift-calculator.js]
  },
  'simple-standard-expense-rate-calculator.html' => {
    keyword: '단순·기준경비율 판정 계산기', form: 'expenseRateForm', source: '소득세법시행령/제143조',
    scripts: %w[scripts/business-compliance-math.js scripts/business-compliance-calculators.js]
  },
  'deemed-input-tax-credit-calculator.html' => {
    keyword: '의제매입세액공제 계산기', form: 'deemedInputTaxForm', source: '부가가치세법/제42조',
    scripts: %w[scripts/business-compliance-math.js scripts/business-compliance-calculators.js]
  },
  'lifestyle-business-ranking.html' => {
    keyword: '100대 생활업종 증가율·밀도 순위', form: 'lifestyleBusinessRankForm', source: 'data.go.kr/data/15061118',
    scripts: %w[scripts/lifestyle-business-data.js scripts/lifestyle-business-rank-math.js scripts/lifestyle-business-ranking.js]
  }
}.freeze

NEW_2026_09_21_PAGES = {
  'family-property-bargain-sale-gift-tax-calculator.html' => {
    keyword: '가족 간 저가양수', form: 'familyPropertyTransferGiftForm', source: '상속세및증여세법/제35조',
    scripts: %w[scripts/niche-market-math.js scripts/niche-market-calculators.js]
  },
  'commercial-lease-premium-tax-calculator.html' => {
    keyword: '상가 권리금 세금 계산기', form: 'commercialLeasePremiumTaxForm', source: 'ems.nts.go.kr',
    scripts: %w[scripts/niche-market-math.js scripts/niche-market-calculators.js]
  },
  'national-pension-benefit-rank.html' => {
    keyword: '국민연금 수령액 순위', form: 'nationalPensionBenefitRankForm', source: 'nps.or.kr',
    scripts: %w[scripts/niche-market-data.js scripts/niche-market-math.js scripts/niche-market-calculators.js]
  },
  'regional-health-insurance-premium-ranking.html' => {
    keyword: '지역가입자 건강보험료 지역 순위', form: 'regionalHealthInsuranceRankForm', source: 'nhis.or.kr',
    scripts: %w[scripts/niche-market-data.js scripts/niche-market-math.js scripts/niche-market-calculators.js]
  }
}.freeze

NEW_2026_09_28_PAGES = {
  'comprehensive-income-tax-calculator.html' => {
    keyword: '종합소득세 계산기', form: 'comprehensiveIncomeTaxForm', source: 'nts.go.kr/nts/cm/cntnts',
    scripts: %w[scripts/comprehensive-income-tax-math.js scripts/comprehensive-income-tax-calculator.js]
  }
}.freeze

NEW_BUSINESS_VEHICLE_CALCULATORS = {
  'vat-calculator.html' => '부가세 계산기',
  'freelancer-business-tax-calculator.html' => '프리랜서',
  'simplified-vs-general-vat-calculator.html' => '간이과세 일반과세 비교 계산기',
  'sole-proprietor-vs-corporation-tax-calculator.html' => '개인사업자 법인전환',
  'sole-proprietor-health-insurance-calculator.html' => '개인사업자 건강보험료',
  'vehicle-acquisition-tax-calculator.html' => '자동차 취등록세 계산기',
  'vehicle-tax-prepayment-calculator.html' => '자동차세·연납 계산기'
}.freeze

BUSINESS_CALCULATOR_REVIEW_DATES = {
  'vat-calculator.html' => '2026-08-18',
  'freelancer-business-tax-calculator.html' => '2026-08-18',
  'simplified-vs-general-vat-calculator.html' => '2026-08-18',
  'sole-proprietor-vs-corporation-tax-calculator.html' => '2026-08-18',
  'sole-proprietor-health-insurance-calculator.html' => '2026-08-18',
  'vehicle-acquisition-tax-calculator.html' => '2026-08-13',
  'vehicle-tax-prepayment-calculator.html' => '2026-08-13'
}.freeze

SHARED_REPORT_ACTION_PAGES = %w[
  year-end-tax-calculator.html
  national-pension-calculator.html
  savings-rate-rank.html
  weekly-holiday-pay-calculator.html
  unemployment-benefit-calculator.html
  annual-leave-calculator.html
  parental-leave-benefit-calculator.html
  earned-income-credit-calculator.html
  loan-calculator.html
  mortgage-loan-calculator.html
  ltv-calculator.html
  dti-calculator.html
  dsr-calculator.html
  overdraft-interest-calculator.html
  credit-loan-calculator.html
  jeonse-loan-calculator.html
  auto-installment-calculator.html
  early-repayment-fee-calculator.html
  overseas-stock-capital-gains-tax.html
  securities-transaction-tax.html
  financial-income-comprehensive-tax.html
  retirement-income-tax.html
  pension-income-tax.html
  stock-average-price-calculator.html
  compound-interest-calculator.html
  pension-savings-irp-tax-credit-calculator.html
  isa-tax-savings-calculator.html
  stock-return-calculator.html
  dividend-calculator.html
  savings-interest-calculator.html
  vat-calculator.html
  freelancer-business-tax-calculator.html
  simplified-vs-general-vat-calculator.html
  sole-proprietor-vs-corporation-tax-calculator.html
  sole-proprietor-health-insurance-calculator.html
  vehicle-acquisition-tax-calculator.html
  vehicle-tax-prepayment-calculator.html
  holding-tax.html
  comprehensive-real-estate-tax-calculator.html
  rent-conversion-calculator.html
  subscription-score-calculator.html
  brokerage-fee-calculator.html
  severance-pay-calculator.html
  net-salary-calculator.html
  rent-tax-credit-calculator.html
  net-worth-rank.html
  salary-rank.html
  median-income-calculator.html
  sincere-filing-verification-calculator.html
  family-loan-interest-gift-calculator.html
  simple-standard-expense-rate-calculator.html
  deemed-input-tax-credit-calculator.html
  lifestyle-business-ranking.html
  family-property-bargain-sale-gift-tax-calculator.html
  commercial-lease-premium-tax-calculator.html
  national-pension-benefit-rank.html
  regional-health-insurance-premium-ranking.html
  comprehensive-income-tax-calculator.html
].freeze

def links_from(content)
  return [] unless content

  content.scan(/<a\s+href="([^"]+)"[^>]*>(.*?)<\/a>/m).map do |href, text|
    [text.gsub(/<[^>]+>/, '').strip, href]
  end
end

errors = []
begin
  TaxYouSiteBuilder.check(ROOT)
rescue TaxYouSiteBuilder::Error => error
  errors << error.message
end
titles = Hash.new { |hash, key| hash[key] = [] }
descriptions = Hash.new { |hash, key| hash[key] = [] }
canonicals = Hash.new { |hash, key| hash[key] = [] }
ids_by_file = {}

registry = JSON.parse(File.read(File.join(ROOT, 'calculator-registry.json')))
package = JSON.parse(File.read(File.join(ROOT, 'package.json')))
scripts = package.fetch('scripts')
errors << 'package.json: missing generated documentation sync command' unless scripts['docs:sync'] == 'ruby tools/taxyou-context.rb --write-map'
errors << 'package.json: npm test must validate project context first' unless scripts.fetch('test', '').start_with?('npm run test:context &&')
errors << 'package.json: missing deterministic site build commands' unless scripts['build'] == 'ruby tools/build-site.rb --write' && scripts['build:check'] == 'ruby tools/build-site.rb --check'
errors << 'package.json: missing public contract test' unless scripts['test:contract'] == 'ruby tests/public-contract.test.rb' && scripts.fetch('test', '').include?('npm run test:contract')
errors << 'package.json: missing SEO contract test' unless scripts['test:seo'] == 'ruby tests/seo-contract.test.rb' && scripts.fetch('test', '').include?('npm run test:seo')
errors << 'package.json: missing savings snapshot integrity test' unless scripts['test:data'] == 'python3 tests/savings-data.test.py' && scripts.fetch('test', '').include?('npm run test:data')
project_map_path = File.join(ROOT, 'docs/project-map.md')
expected_project_map = TaxYouProjectMap.render(ROOT, registry)
actual_project_map = File.file?(project_map_path) ? File.read(project_map_path) : nil
errors << 'docs/project-map.md is stale; run npm run docs:sync' unless actual_project_map == expected_project_map
registered_calculators = registry.fetch('categories').flat_map { |category| category.fetch('calculators') }
errors << 'calculator registry has duplicate files' unless registered_calculators.map { |calculator| calculator.fetch('file') }.uniq.length == registered_calculators.length
errors << 'calculator registry uses a different site origin' unless registry.fetch('siteOrigin') == SITE_ORIGIN

ranking_source = File.read(File.join(ROOT, 'ranking.html'))
ranking_categories = registry.fetch('rankingCategories')
registered_rankings = ranking_categories.flat_map { |category| category.fetch('pages') }
errors << 'ranking registry has duplicate files' unless registered_rankings.map { |page| page.fetch('file') }.uniq.length == registered_rankings.length
errors << 'ranking.html: title intent mismatch' unless ranking_source.include?('<title>순위·비교 | 연봉·순자산·예금 금리 - TaxYou</title>')
errors << 'ranking.html: H1 intent mismatch' unless ranking_source.match?(%r{<h1[^>]*>.*순위·비교</h1>})
errors << 'ranking.html: missing self-referencing canonical' unless ranking_source.include?('<link rel="canonical" href="https://www.taxyou.co.kr/ranking.html">')
errors << 'ranking.html: unnecessary ranking category menu remains' if ranking_source.include?('class="calculator-menu-group"')
errors << 'ranking.html: ranking category heading mismatch' unless ranking_source.include?('<h2>경제 순위·비교</h2>')
ranking_categories.each do |category|
  id = category.fetch('id')
  output, stderr, status = Open3.capture3(RbConfig.ruby, File.join(ROOT, 'tools/taxyou-context.rb'), '--category', id)
  if status.success?
    context = JSON.parse(output)
    expected_sources = category.fetch('pages').map { |page| "src/pages/#{page.fetch('file')}.erb" }
    unless context.fetch('categories') == [category] && context.dig('relevantFiles', 'pageSources') == expected_sources
      errors << "taxyou-context: wrong category or page sources for #{id}"
    end
  else
    errors << "taxyou-context: #{stderr.strip}"
  end

  section = ranking_source[/<section id="#{Regexp.escape(category.fetch('id'))}" class="info-section calculator-category">(.*?)<\/section>/m, 1]
  unless section
    errors << "ranking.html: missing category #{category.fetch('id')}"
    next
  end
  visible = section.scan(/class="calculator-card-link" href="([^"]+)".*?<h3>.*?<\/i>(.*?)<\/h3>/m).map do |file, name|
    { 'file' => file, 'name' => name.gsub(/<[^>]+>/, '').strip }
  end
  expected = category.fetch('pages').map { |page| page.slice('file', 'name') }
  errors << "ranking.html: registry order mismatch for #{category.fetch('id')}" unless visible == expected
end

NEW_2026_09_02_CALCULATORS.each do |file, primary_keyword|
  source = File.read(File.join(ROOT, file))
  title = source[/<title>(.*?)<\/title>/m, 1]&.strip
  h1 = source[/<h1\b[^>]*>(.*?)<\/h1>/m, 1]&.gsub(/<[^>]+>/, '')&.strip
  canonical = source[/<link rel="canonical" href="([^"]+)"/, 1]
  errors << "#{file}: primary keyword missing from title" unless title&.include?(primary_keyword)
  errors << "#{file}: primary keyword missing from H1" unless h1&.include?(primary_keyword)
  errors << "#{file}: canonical is not self-referencing" unless canonical == "#{SITE_ORIGIN}/#{file}"
  review_date = SEO_REFRESH_2026_10_06.include?(file) ? '2026-10-06' : '2026-09-02'
  errors << "#{file}: missing review date" unless source.include?("최근 검토: #{review_date}")
  errors << "#{file}: missing shared calculation engine" unless source.include?('scripts/living-finance-math.js')
  errors << "#{file}: missing shared UI controller" unless source.include?('scripts/living-finance-calculators.js')
  errors << "#{file}: missing FAQ section" unless source.include?('<div class="faq-list">')
end

stock_average_source = File.read(File.join(ROOT, 'stock-average-price-calculator.html'))
errors << 'stock-average-price-calculator.html: title intent mismatch' unless stock_average_source.include?('<title>주식 평단가 계산기 | 물타기·평균단가 계산 - TaxYou</title>')
errors << 'stock-average-price-calculator.html: missing asset selector' unless stock_average_source.include?('id="averageAssetType"')
errors << 'stock-average-price-calculator.html: missing transaction and simulation modes' unless %w[transactions simulation].all? { |mode| stock_average_source.include?(%(<option value="#{mode}")) }
errors << 'stock-average-price-calculator.html: additional purchase mode is not default' unless stock_average_source.include?('<option value="simulation" selected>추가매수·목표 평단가 계산</option>')
errors << 'stock-average-price-calculator.html: additional purchase mode is not first' unless stock_average_source.match?(%r{<select id="averageCalculationMode"><option value="simulation" selected>})
errors << 'stock-average-price-calculator.html: missing target average reverse calculation' unless stock_average_source.include?('id="averageTargetPrice"')
errors << 'stock-average-price-calculator.html: missing finance breadcrumb hierarchy' unless stock_average_source.include?('./#financeCalculators">금융 계산기</a>') && stock_average_source.include?('./#savingInvestmentCalculators">저축·투자</a>')
errors << 'stock-average-price-calculator.html: missing four-level breadcrumb JSON-LD' unless stock_average_source.include?('"position":3,"name":"저축·투자","item":"https://www.taxyou.co.kr/#savingInvestmentCalculators"')
%w[주식\ 물타기\ 계산기 평균단가\ 계산기 코인\ 평단가\ 계산기].each do |keyword|
  errors << "stock-average-price-calculator.html: missing related intent #{keyword}" unless stock_average_source.include?(keyword)
end

compound_source = File.read(File.join(ROOT, 'compound-interest-calculator.html'))
errors << 'compound-interest-calculator.html: title intent mismatch' unless compound_source.include?('<title>복리 계산기 | 주식·적립식 수익 계산 - TaxYou</title>')
errors << 'compound-interest-calculator.html: H1 intent mismatch' unless compound_source.match?(%r{<h1[^>]*>.*복리 계산기</h1>})
%w[compoundPlanType compoundInitialPrincipal compoundRegularContribution compoundPeriodicRate compoundDuration compoundFrequency compoundContributionFrequency compoundContributionTiming compoundApplyFee compoundAnnualFeeRate compoundApplyInflation compoundInflationRate].each do |control_id|
  errors << "compound-interest-calculator.html: missing compound control #{control_id}" unless compound_source.include?(%(id="#{control_id}"))
end
%w[주식·적립식 일복리 월복리 연복리].each do |keyword|
  errors << "compound-interest-calculator.html: missing compound intent #{keyword}" unless compound_source.include?(keyword)
end
errors << 'compound-interest-calculator.html: missing official compound reference' unless compound_source.include?('investor.gov/financial-tools-calculators/calculators/compound-interest-calculator')
errors << 'compound-interest-calculator.html: missing daily compound option' unless compound_source.include?('<option value="365">일복리</option>')
errors << 'compound-interest-calculator.html: inflation default is not zero' unless compound_source.include?('id="compoundInflationRate" min="-99" max="1000" step="0.01" value="0"')
errors << 'compound-interest-calculator.html: missing daily duration presets' unless %w[30 90 252 365].all? { |days| compound_source.include?(%(data-compound-days="#{days}")) }
errors << 'compound-interest-calculator.html: missing finance breadcrumb hierarchy' unless compound_source.include?('./#financeCalculators">금융 계산기</a>') && compound_source.include?('./#savingInvestmentCalculators">저축·투자</a>')
investment_controller = File.read(File.join(ROOT, 'scripts/investment-tax-calculators.js'))
errors << 'investment-tax-calculators.js: compound plan fields do not use shared hidden state' unless investment_controller.include?("element.classList.toggle('is-hidden', !recurring)")
errors << 'investment-tax-calculators.js: compound frequency does not update input units' unless investment_controller.include?('function updateCompoundFrequency()') && investment_controller.include?('compoundDurationLabel')
%w[일복리와\ 월복리\ 차이 월복리와\ 연복리\ 차이].each do |removed_result|
  errors << "investment-tax-calculators.js: obsolete compound comparison remains: #{removed_result}" if investment_controller.include?(removed_result)
end

CONTENT_HUB_CALCULATORS = %w[
  vat-calculator.html
  freelancer-business-tax-calculator.html
  simplified-vs-general-vat-calculator.html
  sole-proprietor-vs-corporation-tax-calculator.html
  sole-proprietor-health-insurance-calculator.html
  vehicle-acquisition-tax-calculator.html
  vehicle-tax-prepayment-calculator.html
  stock-average-price-calculator.html
  compound-interest-calculator.html
  pension-savings-irp-tax-credit-calculator.html
  isa-tax-savings-calculator.html
  stock-return-calculator.html
  dividend-calculator.html
  savings-interest-calculator.html
].freeze

%w[about.html guide.html blog.html].each do |hub_file|
  hub_source = File.read(File.join(ROOT, hub_file))
  CONTENT_HUB_CALCULATORS.each do |calculator_file|
    errors << "#{hub_file}: missing calculator connection #{calculator_file}" unless hub_source.include?(%(href="#{calculator_file}"))
  end
end

(registered_calculators.map { |calculator| calculator.fetch('file') } + registered_rankings.map { |page| page.fetch('file') }).each do |connected_file|
  errors << "about.html: missing current tool connection #{connected_file}" unless File.read(File.join(ROOT, 'about.html')).include?(%(href="#{connected_file}"))
end

guide_source = File.read(File.join(ROOT, 'guide.html'))
%w[guideBusiness guideVehicle guideYearEnd guideInvestmentTax].each do |section_id|
  errors << "guide.html: missing updated guide section #{section_id}" unless guide_source.include?(%(id="#{section_id}"))
end
blog_source = File.read(File.join(ROOT, 'blog.html'))
%w[practicalChecklists decisionCalculators].each do |section_id|
  errors << "blog.html: missing section #{section_id}" unless blog_source.include?(%(id="#{section_id}"))
end
content_hub_updates = {
  'about.html' => ['2026-12-01', '2026년 12월 1일'],
  'guide.html' => ['2026-11-19', '2026년 11월 19일'],
  'blog.html' => ['2026-11-19', '2026년 11월 19일']
}
content_hub_updates.each do |hub_file, (content_hub_updated_on, visible_date)|
  hub_source = File.read(File.join(ROOT, hub_file))
  schemas = hub_source.scan(%r{<script type="application/ld\+json">(.*?)</script>}m).flatten.map { |text| JSON.parse(text) }
  errors << "#{hub_file}: stale structured-data modification date" unless schemas.any? { |schema| schema['dateModified'] == content_hub_updated_on }
  errors << "#{hub_file}: stale visible modification date" unless hub_source.include?("내용 업데이트 #{visible_date}")
end

NEW_2026_09_13_PAGES.each do |file, contract|
  source = File.read(File.join(ROOT, file))
  title = source[/<title>(.*?)<\/title>/m, 1]&.strip
  errors << "#{file}: missing keyboard skip link target" unless source.include?('href="#pageContent">본문 바로가기</a>') && source.include?('id="pageContent" tabindex="-1"')
  errors << "#{file}: inconsistent site brand" unless source.include?('<meta property="og:site_name" content="TaxYou">')
  if source.include?('<nav class="breadcrumb"')
    errors << "#{file}: missing structured breadcrumb" unless source.match?(/"@type"\s*:\s*"BreadcrumbList"/)
  end
  h1 = source[/<h1\b[^>]*>(.*?)<\/h1>/m, 1]&.gsub(/<[^>]+>/, '')&.strip
  errors << "#{file}: primary keyword missing from title" unless title&.include?(contract.fetch(:keyword))
  errors << "#{file}: primary keyword missing from H1" unless h1&.include?(contract.fetch(:keyword))
  expected_review = file == 'savings-rate-rank.html' ? '2026-10-29' : '2026-09-13'
  errors << "#{file}: missing #{expected_review} review date" unless source.include?("최근 검토: #{expected_review}")
  errors << "#{file}: missing form #{contract.fetch(:form)}" unless source.include?(%(id="#{contract.fetch(:form)}"))
  errors << "#{file}: missing official source #{contract.fetch(:source_domain)}" unless source.include?(contract.fetch(:source_domain))

  script_positions = contract.fetch(:scripts).map { |dependency| source.index(dependency) }
  errors << "#{file}: missing or misordered script dependencies" unless script_positions.none?(&:nil?) && script_positions == script_positions.sort

  schemas = source.scan(%r{<script type="application/ld\+json">(.*?)</script>}m).flatten.map { |text| JSON.parse(text) }
  faq = schemas.find { |schema| schema['@type'] == 'FAQPage' }
  visible_faq = source.scan(%r{<details><summary>(.*?)</summary><p>(.*?)</p></details>}m)
  schema_faq = faq && faq.fetch('mainEntity').map { |question| [question.fetch('name'), question.fetch('acceptedAnswer').fetch('text')] }
  errors << "#{file}: FAQ schema differs from visible content" unless visible_faq.length >= 4 && visible_faq == schema_faq
end

NEW_2026_09_18_PAGES.each do |file, contract|
  source = File.read(File.join(ROOT, file))
  title = source[/<title>(.*?)<\/title>/m, 1]&.strip
  h1 = source[/<h1\b[^>]*>(.*?)<\/h1>/m, 1]&.gsub(/<[^>]+>/, '')&.strip
  errors << "#{file}: primary keyword missing from title" unless title&.include?(contract.fetch(:keyword))
  errors << "#{file}: primary keyword missing from H1" unless h1&.include?(contract.fetch(:keyword))
  expected_review = file == 'lifestyle-business-ranking.html' ? '2026-10-29' : '2026-09-18'
  errors << "#{file}: missing #{expected_review} review date" unless source.include?("최근 검토: #{expected_review}")
  errors << "#{file}: missing form #{contract.fetch(:form)}" unless source.include?(%(id="#{contract.fetch(:form)}"))
  errors << "#{file}: missing official source #{contract.fetch(:source)}" unless source.include?(contract.fetch(:source))
  script_positions = contract.fetch(:scripts).map { |dependency| source.index(dependency) }
  errors << "#{file}: missing or misordered script dependencies" unless script_positions.none?(&:nil?) && script_positions == script_positions.sort
  schemas = source.scan(%r{<script type="application/ld\+json">(.*?)</script>}m).flatten.map { |text| JSON.parse(text) }
  faq = schemas.find { |schema| schema['@type'] == 'FAQPage' }
  visible_faq = source.scan(%r{<details><summary>(.*?)</summary><p>(.*?)</p></details>}m)
  schema_faq = faq && faq.fetch('mainEntity').map { |question| [question.fetch('name'), question.fetch('acceptedAnswer').fetch('text')] }
  errors << "#{file}: FAQ schema differs from visible content" unless visible_faq.length >= 2 && visible_faq == schema_faq
end

NEW_2026_09_21_PAGES.each do |file, contract|
  source = File.read(File.join(ROOT, file))
  title = source[/<title>(.*?)<\/title>/m, 1]&.strip
  h1 = source[/<h1\b[^>]*>(.*?)<\/h1>/m, 1]&.gsub(/<[^>]+>/, '')&.strip
  errors << "#{file}: primary keyword missing from title" unless title&.include?(contract.fetch(:keyword))
  errors << "#{file}: primary keyword missing from H1" unless h1&.include?(contract.fetch(:keyword))
  expected_review = { 'national-pension-benefit-rank.html' => '2026-10-29', 'regional-health-insurance-premium-ranking.html' => '2026-10-01' }.fetch(file, '2026-09-21')
  errors << "#{file}: missing #{expected_review} review date" unless source.include?("최근 검토: #{expected_review}")
  errors << "#{file}: missing form #{contract.fetch(:form)}" unless source.include?(%(id="#{contract.fetch(:form)}"))
  errors << "#{file}: missing official source #{contract.fetch(:source)}" unless source.include?(contract.fetch(:source))
  script_positions = contract.fetch(:scripts).map { |dependency| source.index(dependency) }
  errors << "#{file}: missing or misordered script dependencies" unless script_positions.none?(&:nil?) && script_positions == script_positions.sort
  schemas = source.scan(%r{<script type="application/ld\+json">(.*?)</script>}m).flatten.map { |text| JSON.parse(text) }
  faq = schemas.find { |schema| schema['@type'] == 'FAQPage' }
  visible_faq = source.scan(%r{<details><summary>(.*?)</summary><p>(.*?)</p></details>}m)
  schema_faq = faq && faq.fetch('mainEntity').map { |question| [question.fetch('name'), question.fetch('acceptedAnswer').fetch('text')] }
  errors << "#{file}: FAQ schema differs from visible content" unless visible_faq.length >= 3 && visible_faq == schema_faq
end

NEW_2026_09_28_PAGES.each do |file, contract|
  source = File.read(File.join(ROOT, file))
  title = source[/<title>(.*?)<\/title>/m, 1]&.strip
  h1 = source[/<h1\b[^>]*>(.*?)<\/h1>/m, 1]&.gsub(/<[^>]+>/, '')&.strip
  errors << "#{file}: primary keyword missing from title" unless title&.include?(contract.fetch(:keyword))
  errors << "#{file}: primary keyword missing from H1" unless h1&.include?(contract.fetch(:keyword))
  errors << "#{file}: missing 2026-09-28 review date" unless source.include?('최근 검토: 2026-09-28')
  errors << "#{file}: missing form #{contract.fetch(:form)}" unless source.include?(%(id="#{contract.fetch(:form)}"))
  errors << "#{file}: missing official source #{contract.fetch(:source)}" unless source.include?(contract.fetch(:source))
  script_positions = contract.fetch(:scripts).map { |dependency| source.index(dependency) }
  errors << "#{file}: missing or misordered script dependencies" unless script_positions.none?(&:nil?) && script_positions == script_positions.sort
  schemas = source.scan(%r{<script type="application/ld\+json">(.*?)</script>}m).flatten.map { |text| JSON.parse(text) }
  faq = schemas.find { |schema| schema['@type'] == 'FAQPage' }
  visible_faq = source.scan(%r{<details><summary>(.*?)</summary><p>(.*?)</p></details>}m)
  schema_faq = faq && faq.fetch('mainEntity').map { |question| [question.fetch('name'), question.fetch('acceptedAnswer').fetch('text')] }
  errors << "#{file}: FAQ schema differs from visible content" unless visible_faq.length >= 4 && visible_faq == schema_faq
end

xirr_source = File.read(File.join(ROOT, 'xirr-calculator.html'))
xirr_schemas = xirr_source.scan(%r{<script type="application/ld\+json">(.*?)</script>}m).flatten.map { |text| JSON.parse(text) }
xirr_faq = xirr_schemas.find { |schema| schema['@type'] == 'FAQPage' }
xirr_faq_section = xirr_source[/<div class="faq-list">(.*?)<\/div>/m, 1].to_s
xirr_visible_faq = xirr_faq_section.scan(%r{<details><summary>(.*?)</summary><p>(.*?)</p></details>}m)
errors << 'xirr: visible/schema FAQ mismatch' unless xirr_faq && xirr_visible_faq.length == 6 && xirr_faq.fetch('mainEntity').map { |question| [question.fetch('name'), question.fetch('acceptedAnswer').fetch('text')] } == xirr_visible_faq
errors << 'xirr: missing official calculation references' unless %w[/xirr-function /xnpv-function].all? { |url| xirr_source.include?(url) }
errors << 'xirr: missing independent math/controller/export dependencies' unless %w[scripts/xirr-math.js scripts/xirr-calculator.js scripts/export-report.js scripts/calculator-page.js].all? { |asset| xirr_source.include?(asset) }
errors << 'xirr: missing incoming investment link' unless File.read(File.join(ROOT, 'stock-return-calculator.html')).include?('href="xirr-calculator.html"')

lifestyle_data_source = File.read(File.join(ROOT, 'scripts/lifestyle-business-data.js'))
errors << 'lifestyle business data: wrong official snapshot' unless lifestyle_data_source.include?('"asOf":"2026-08-31"')
errors << 'lifestyle business data: missing 100 industries' unless JSON.parse(lifestyle_data_source[/Object\.freeze\((\{.*\})\);/m, 1]).fetch('industries').length == 100

NEW_2026_08_20_CALCULATORS.each do |file, primary_keyword|
  source = File.read(File.join(ROOT, file))
  title = source[/<title>(.*?)<\/title>/m, 1]&.strip
  h1 = source[/<h1\b[^>]*>(.*?)<\/h1>/m, 1]&.gsub(/<[^>]+>/, '')&.strip
  errors << "#{file}: primary keyword missing from title" unless title&.include?(primary_keyword)
  errors << "#{file}: primary keyword missing from H1" unless h1&.include?(primary_keyword)
  review_date = file == 'stock-return-calculator.html' ? '2026-10-29' : '2026-08-20'
  errors << "#{file}: missing #{review_date} review date" unless source.include?("최근 검토: #{review_date}")
  errors << "#{file}: missing shared calculation engine" unless source.include?('scripts/investment-tax-math.js')
  errors << "#{file}: missing shared UI controller" unless source.include?('scripts/investment-tax-calculators.js')
  errors << "#{file}: missing FAQ section" unless source.include?('<div class="faq-list">')
end

pension_credit_source = File.read(File.join(ROOT, 'pension-savings-irp-tax-credit-calculator.html'))
%w[pensionCreditIncomeType pensionCreditIncomeAmount pensionCreditSavings pensionCreditIrp pensionCreditIsaTransfer pensionCreditApplyTaxCap pensionCreditAvailableTax].each do |control_id|
  errors << "pension-savings-irp-tax-credit-calculator.html: missing control #{control_id}" unless pension_credit_source.include?(%(id="#{control_id}"))
end
errors << 'pension tax credit: missing official law source' unless pension_credit_source.include?('lsJoLnkSeq=1032884269')

isa_source = File.read(File.join(ROOT, 'isa-tax-savings-calculator.html'))
%w[isaAccountType isaTaxableIncome isaRecognizedLoss isaGeneralTaxRate].each do |control_id|
  errors << "isa-tax-savings-calculator.html: missing control #{control_id}" unless isa_source.include?(%(id="#{control_id}"))
end
errors << 'ISA calculator: missing current law source' unless isa_source.include?('lsJoLnkSeq=1033258307') && isa_source.include?('lsJoLnkSeq=1018255825')
errors << 'ISA calculator: missing planned-law exclusion' unless isa_source.include?('2027년 이후 예정 제도')

stock_return_source = File.read(File.join(ROOT, 'stock-return-calculator.html'))
%w[stockReturnPurchasePrice stockReturnQuantity stockReturnCurrentPrice stockReturnPurchaseFee stockReturnSaleFeeRate stockReturnTransactionTaxRate stockReturnOtherCosts stockReturnHoldingDays].each do |control_id|
  errors << "stock-return-calculator.html: missing control #{control_id}" unless stock_return_source.include?(%(id="#{control_id}"))
end

dividend_source = File.read(File.join(ROOT, 'dividend-calculator.html'))
%w[dividendQuantity dividendPerShare dividendPaymentsPerYear dividendTaxRate dividendCurrentPrice dividendAveragePrice dividendTargetMonthly].each do |control_id|
  errors << "dividend-calculator.html: missing control #{control_id}" unless dividend_source.include?(%(id="#{control_id}"))
end

savings_source = File.read(File.join(ROOT, 'savings-interest-calculator.html'))
%w[savingsProductType savingsAmount savingsAnnualRate savingsMonths savingsInterestMethod savingsContributionTiming savingsTaxMode savingsTaxRate].each do |control_id|
  errors << "savings-interest-calculator.html: missing control #{control_id}" unless savings_source.include?(%(id="#{control_id}"))
end
errors << 'savings interest: missing official withholding source' unless savings_source.include?('lsJoLnkSeq=1017632265')

SAVING_INVESTMENT_CALCULATORS.each do |file, primary_keyword|
  source = File.read(File.join(ROOT, file))
  errors << "#{file}: saving/investment keyword missing from title" unless source[/<title>(.*?)<\/title>/m, 1]&.include?(primary_keyword)
  SAVING_INVESTMENT_CALCULATORS.each_key do |related_file|
    errors << "#{file}: missing related saving/investment calculator #{related_file}" unless source.include?(%(href="#{related_file}"))
  end
end

NEW_FINANCIAL_CALCULATORS.each do |file, primary_keyword|
  source = File.read(File.join(ROOT, file))
  title = source[/<title>(.*?)<\/title>/m, 1]&.strip
  h1 = source[/<h1\b[^>]*>(.*?)<\/h1>/m, 1]&.gsub(/<[^>]+>/, '')&.strip
  errors << "#{file}: primary keyword missing from title" unless title&.include?(primary_keyword)
  errors << "#{file}: primary keyword missing from H1" unless h1&.include?(primary_keyword)
  expected_breadcrumb = file == 'stock-average-price-calculator.html' ? '저축·투자</a>' : '금융·투자·연금 세금 계산기</a>'
  errors << "#{file}: missing financial category breadcrumb" unless source.include?(expected_breadcrumb)
  errors << "#{file}: missing shared calculation engine" unless source.include?('scripts/investment-tax-math.js')
  errors << "#{file}: missing shared UI controller" unless source.include?('scripts/investment-tax-calculators.js')
  NEW_FINANCIAL_CALCULATORS.each_key do |related_file|
    errors << "#{file}: missing related calculator #{related_file}" unless source.include?(%(href="#{related_file}"))
  end
end

NEW_BUSINESS_VEHICLE_CALCULATORS.each do |file, primary_keyword|
  source = File.read(File.join(ROOT, file))
  title = source[/<title>(.*?)<\/title>/m, 1]&.strip
  h1 = source[/<h1\b[^>]*>(.*?)<\/h1>/m, 1]&.gsub(/<[^>]+>/, '')&.strip
  canonical = source[/<link rel="canonical" href="([^"]+)"/, 1]
  errors << "#{file}: primary keyword missing from title" unless title&.include?(primary_keyword)
  errors << "#{file}: primary keyword missing from H1" unless h1&.include?(primary_keyword)
  errors << "#{file}: missing shared calculation engine" unless source.include?('scripts/business-vehicle-tax-math.js')
  errors << "#{file}: missing shared UI controller" unless source.include?('scripts/business-vehicle-tax-calculators.js')
  errors << "#{file}: canonical is not self-referencing" unless canonical == "#{SITE_ORIGIN}/#{file}"
  errors << "#{file}: missing verified source review date" unless source.include?(BUSINESS_CALCULATOR_REVIEW_DATES.fetch(file))
end

freelancer_business_source = File.read(File.join(ROOT, 'freelancer-business-tax-calculator.html'))
errors << 'freelancer-business-tax-calculator.html: title intent mismatch' unless freelancer_business_source.include?('<title>프리랜서 개인사업자 차이 | 3.3%·부가세 비교 계산기 - TaxYou</title>')
errors << 'freelancer-business-tax-calculator.html: H1 intent mismatch' unless freelancer_business_source.match?(%r{<h1[^>]*>.*프리랜서와 개인사업자 세금 차이 비교 계산기</h1>})
errors << 'freelancer-business-tax-calculator.html: missing page display name' unless freelancer_business_source.include?('프리랜서·개인사업자 세금 비교 계산기')
errors << 'freelancer-business-tax-calculator.html: missing contract classification confirmation' unless %w[comparisonWithholdingType comparisonVatType].all? { |id| freelancer_business_source.include?(%(id="#{id}")) }
errors << 'freelancer-business-tax-calculator.html: missing scope warning' unless freelancer_business_source.include?('최종 소득세 제외')

vat_type_comparison_source = File.read(File.join(ROOT, 'simplified-vs-general-vat-calculator.html'))
errors << 'simplified-vs-general-vat-calculator.html: title intent mismatch' unless vat_type_comparison_source.include?('<title>간이과세 일반과세 비교 계산기 | 기준·부가세 차이 - TaxYou</title>')
errors << 'simplified-vs-general-vat-calculator.html: H1 intent mismatch' unless vat_type_comparison_source.match?(%r{<h1[^>]*>.*간이과세 일반과세 비교 계산기</h1>})
%w[vatComparisonAnnualSales vatComparisonPriorYearSales vatComparisonIndustryRate vatComparisonPurchases vatComparisonInputVat vatComparisonSpecialBusiness vatComparisonExclusionCheck].each do |control_id|
  errors << "simplified-vs-general-vat-calculator.html: missing comparison control #{control_id}" unless vat_type_comparison_source.include?(%(id="#{control_id}"))
end
errors << 'simplified-vs-general-vat-calculator.html: missing official NTS VAT flow source' unless vat_type_comparison_source.include?('cntntsId=7695')
errors << 'simplified-vs-general-vat-calculator.html: missing official industry rate source' unless vat_type_comparison_source.include?('cntntsId=7696')
errors << 'simplified-vs-general-vat-calculator.html: missing threshold law source' unless vat_type_comparison_source.include?('부가가치세법시행령/제109조')
errors << 'simplified-vs-general-vat-calculator.html: missing scope limitation' unless vat_type_comparison_source.include?('사업 전체 유불리 아님')

sole_corporation_source = File.read(File.join(ROOT, 'sole-proprietor-vs-corporation-tax-calculator.html'))
errors << 'sole-proprietor-vs-corporation-tax-calculator.html: title intent mismatch' unless sole_corporation_source.include?('<title>개인사업자 법인전환 계산기 | 세금 차이·절세 분기점 - TaxYou</title>')
errors << 'sole-proprietor-vs-corporation-tax-calculator.html: H1 intent mismatch' unless sole_corporation_source.match?(%r{<h1[^>]*>.*개인사업자 법인전환 세금 비교 계산기</h1>})
errors << 'sole-proprietor-vs-corporation-tax-calculator.html: missing display name' unless sole_corporation_source.include?('개인사업자·법인 절세 분기점 계산기')
%w[soleCorpAnnualRevenue soleCorpBusinessExpenses soleCorpOtherIncome soleCorpPersonalDeductions soleCorpRepresentativeSalary soleCorpDividend soleCorpAdminCost soleCorpEmployerInsurance soleCorpEmployeeInsurance soleCorpCorporationType soleCorpSalaryConfirmation].each do |control_id|
  errors << "sole-proprietor-vs-corporation-tax-calculator.html: missing comparison control #{control_id}" unless sole_corporation_source.include?(%(id="#{control_id}"))
end
errors << 'sole-proprietor-vs-corporation-tax-calculator.html: missing 2026 corporate tax source' unless sole_corporation_source.include?('cntntsId=7746')
errors << 'sole-proprietor-vs-corporation-tax-calculator.html: missing conversion tax law source' unless sole_corporation_source.include?('조세특례제한법/제32조')
errors << 'sole-proprietor-vs-corporation-tax-calculator.html: missing retained earnings warning' unless sole_corporation_source.include?('법인 유보이익은 대표자 개인 돈이 아닙니다')
errors << 'sole-proprietor-vs-corporation-tax-calculator.html: missing transition tax exclusion' unless sole_corporation_source.include?('전환 자체의 세금 제외')
%w[개인사업자\ 법인전환 개인사업자\ 법인사업자\ 차이 개인사업자\ 법인\ 차이 개인사업자\ 법인전환\ 조건 개인사업자\ 법인전환\ 매출\ 기준 개인사업자\ 법인전환\ 시기 개인사업자\ 법인전환\ 세금].each do |phrase|
  errors << "sole-proprietor-vs-corporation-tax-calculator.html: missing related intent #{phrase}" unless sole_corporation_source.include?(phrase)
end

health_insurance_source = File.read(File.join(ROOT, 'sole-proprietor-health-insurance-calculator.html'))
errors << 'sole-proprietor-health-insurance-calculator.html: title intent mismatch' unless health_insurance_source.include?('<title>개인사업자 건강보험료 계산기 | 지역가입자·직원 채용 비교 - TaxYou</title>')
errors << 'sole-proprietor-health-insurance-calculator.html: H1 intent mismatch' unless health_insurance_source.match?(%r{<h1[^>]*>.*개인사업자 건강보험료 계산기: 지역가입자·직원 채용 비교</h1>})
errors << 'sole-proprietor-health-insurance-calculator.html: missing display name' unless health_insurance_source.include?('개인사업자 건강보험료 비교 계산기')
%w[healthRegionalAnnualIncome healthRegionalPropertyAmount healthQualifiedHousingDebt healthEmployeePeriod healthEmployeeMonthlyHours healthEmployeeMonthlySalary healthOwnerMonthlyRemuneration healthOwnerOtherAnnualIncome healthDependentStatus healthRemainingFamilyPremium].each do |control_id|
  errors << "sole-proprietor-health-insurance-calculator.html: missing comparison control #{control_id}" unless health_insurance_source.include?(%(id="#{control_id}"))
end
%w[①\ 현재\ 지역보험료 ②\ 대표자\ 직장보험료 ③\ 직원\ 급여\ 공제액 ④\ 사업주\ 추가\ 부담].each do |result_label|
  errors << "sole-proprietor-health-insurance-calculator.html: missing separated result #{result_label}" unless health_insurance_source.include?(result_label)
end
%w[개인사업자\ 건강보험료\ 계산 개인사업자\ 건강보험료\ 기준 개인사업자\ 건강보험료는\ 얼마 개인사업자\ 건강보험료\ 상한액 개인사업자\ 건강보험료\ 피부양자].each do |phrase|
  errors << "sole-proprietor-health-insurance-calculator.html: missing related intent #{phrase}" unless health_insurance_source.include?(phrase)
end
errors << 'sole-proprietor-health-insurance-calculator.html: missing 2026 NHIS rate source' unless health_insurance_source.include?('20251204_pop01longdesc')
errors << 'sole-proprietor-health-insurance-calculator.html: missing workplace eligibility source' unless health_insurance_source.include?('국민건강보험법시행령/제9조')
errors << 'sole-proprietor-health-insurance-calculator.html: missing owner remuneration source' unless health_insurance_source.include?('국민건강보험법시행령/제38조')
errors << 'sole-proprietor-health-insurance-calculator.html: missing dependent limitation' unless health_insurance_source.include?('계산기가 자격을 자동 판정하지 않습니다')
errors << 'sole-proprietor-health-insurance-calculator.html: missing employee eligibility confirmation' unless health_insurance_source.include?('1개월 이상 계속 근무 예정') && health_insurance_source.include?('월 60시간 이상')

mortgage_source = File.read(File.join(ROOT, 'mortgage-loan-calculator.html'))
%w[mortgageFundingMode mortgageHomePrice mortgageOwnFunds mortgageLoanAmount mortgageFundingStatus].each do |id|
  errors << "mortgage-loan-calculator.html: missing funding input #{id}" unless mortgage_source.include?(%(id="#{id}"))
end
errors << 'mortgage-loan-calculator.html: missing automatic funding calculation engine' unless mortgage_source.include?('scripts/loan-math.js?v=20260817-funding-sync')
errors << 'mortgage-loan-calculator.html: missing purchase-cost scope notice' unless mortgage_source.include?('취득세·중개보수 등 부대비용은 별도로 준비하세요')
holding_tax_source = File.read(File.join(ROOT, 'holding-tax.html'))
errors << 'holding-tax.html: title intent mismatch' unless holding_tax_source.include?('<title>아파트 재산세 계산기 |')
errors << 'holding-tax.html: H1 intent mismatch' unless holding_tax_source.match?(%r{<h1[^>]*>.*아파트 재산세 계산기</h1>})
errors << 'holding-tax.html: combined calculator intent remains' if holding_tax_source.include?('재산세·종부세 계산하기')
errors << 'holding-tax.html: missing shared property tax engine' unless holding_tax_source.include?('scripts/property-tax-math.js')
errors << 'holding-tax.html: missing 2026 review date' unless holding_tax_source.include?('최근 검토: 2026-11-11')
%w[5억\ 아파트\ 재산세 6억\ 아파트\ 재산세 30억\ 아파트\ 재산세 아파트\ 재산세율 아파트\ 재산세는\ 어디에서\ 조회하나요].each do |phrase|
  errors << "holding-tax.html: missing related intent #{phrase}" unless holding_tax_source.include?(phrase)
end
errors << 'holding-tax.html: missing property price preset handler' unless holding_tax_source.include?('applyPropertyTaxPreset(')

comprehensive_tax_source = File.read(File.join(ROOT, 'comprehensive-real-estate-tax-calculator.html'))
errors << 'comprehensive-real-estate-tax-calculator.html: title intent mismatch' unless comprehensive_tax_source.include?('<title>종부세 계산기 |')
errors << 'comprehensive-real-estate-tax-calculator.html: H1 intent mismatch' unless comprehensive_tax_source.match?(%r{<h1[^>]*>.*종부세 계산기</h1>})
errors << 'comprehensive-real-estate-tax-calculator.html: missing apartment and housing title support' unless comprehensive_tax_source.include?('2026 아파트·주택 종합부동산세 계산')
errors << 'comprehensive-real-estate-tax-calculator.html: missing apartment scope introduction' unless comprehensive_tax_source.include?('아파트를 포함한 개인 보유 주택')
errors << 'comprehensive-real-estate-tax-calculator.html: missing shared property tax engine' unless comprehensive_tax_source.include?('scripts/property-tax-math.js')
%w[comprehensivePublicPrice comprehensiveHomeCount confirmedPropertyTaxCredit previousPropertyTaxEquivalent previousComprehensiveTaxEquivalent].each do |control_id|
  errors << "comprehensive-real-estate-tax-calculator.html: missing control #{control_id}" unless comprehensive_tax_source.include?(%(id="#{control_id}"))
end
errors << 'comprehensive-real-estate-tax-calculator.html: missing official 2026 scope' unless comprehensive_tax_source.include?('2026년 6월 1일 기준')
%w[20억\ 아파트\ 종부세 30억\ 아파트\ 종부세 40억\ 아파트\ 종부세 50억\ 아파트\ 종부세 2026년\ 아파트\ 종부세\ 기준].each do |phrase|
  errors << "comprehensive-real-estate-tax-calculator.html: missing related intent #{phrase}" unless comprehensive_tax_source.include?(phrase)
end
errors << 'comprehensive-real-estate-tax-calculator.html: missing comprehensive price preset handler' unless comprehensive_tax_source.include?('applyComprehensiveTaxPreset(')

calculator_pages = HTML_FILES.select do |absolute_path|
  File.read(absolute_path).include?('class="calculator-section')
end
calculator_pages.each do |absolute_path|
  file = File.basename(absolute_path)
  source = File.read(absolute_path)
  faq_heading_count = source.scan(/<h2[^>]*>자주 묻는 질문<\/h2>/).length
  errors << "#{file}: FAQ section count #{faq_heading_count}" unless faq_heading_count == 1
  errors << "#{file}: article lead count mismatch" unless source.scan(/class="article-lead"/).length == 1

  faq_content = source[/<section class="info-section">\s*<h2>자주 묻는 질문<\/h2>\s*<div class="faq-list">(.*?)<\/div>\s*<\/section>/m, 1]
  unless faq_content
    errors << "#{file}: FAQ does not use the shared collapsible structure"
    next
  end

  detail_count = faq_content.scan(/<details>/).length
  complete_item_count = faq_content.scan(/<details><summary>.+?<\/summary><p>.+?<\/p><\/details>/m).length
  errors << "#{file}: FAQ needs at least two questions" if detail_count < 2
  errors << "#{file}: malformed FAQ item" unless complete_item_count == detail_count
end

stylesheet = File.read(File.join(ROOT, 'style.css'))
review_note_rule = stylesheet[/\.review-note\s*\{(.*?)\}/m, 1]
errors << 'style.css: review-note missing shared top spacing' unless review_note_rule&.match?(/margin-top:\s*1rem;/)
errors << 'style.css: missing info-section example text line-height' unless stylesheet.match?(/\.info-section\s+\.example-box\s*\{[^}]*line-height:\s*1\.8;/m)
errors << 'style.css: missing shared tax form helper spacing' unless stylesheet.match?(/\.tax-form-card\.form-grid\s*>\s*\.helper-box\.form-span-full,\s*\.nested-form-grid\s*>\s*\.helper-box\.form-span-full,\s*\.holding-options-grid,\s*\.nested-form-grid\s*\{[^}]*margin-bottom:\s*1rem;/m)
errors << 'style.css: missing shared example preset layout' unless stylesheet.match?(/\.example-preset-group\s*\{[^}]*flex-wrap:\s*wrap;/m)
faq_summary_rule = stylesheet[/\.faq-list summary\s*\{(.*?)\}/m, 1]
faq_answer_rule = stylesheet[/\.faq-list details p\s*\{(.*?)\}/m, 1]
errors << 'style.css: missing FAQ question style' unless faq_summary_rule
errors << 'style.css: missing FAQ answer style' unless faq_answer_rule
if faq_summary_rule && faq_answer_rule
  question_size = faq_summary_rule[/font-size:\s*([^;]+);/, 1]
  answer_size = faq_answer_rule[/font-size:\s*([^;]+);/, 1]
  errors << 'style.css: FAQ question is not bold' unless faq_summary_rule.match?(/font-weight:\s*(?:[7-9]00|bold);/)
  errors << 'style.css: FAQ question and answer font sizes differ' unless question_size && question_size == answer_size
  errors << 'style.css: FAQ text size is not 0.9rem' unless question_size == '0.9rem'
  errors << 'style.css: FAQ question-answer spacing is not doubled' unless faq_answer_rule.match?(/margin-top:\s*1rem;/)
end
calculator_active_rule = stylesheet[/\.calculator-section\.active\s*\{(.*?)\}/m, 1]
calculator_bottom_spacing = calculator_active_rule&.match(/margin:\s*0 auto ([\d.]+)rem;/)&.captures&.first&.to_f
errors << 'style.css: missing calculator bottom spacing' unless calculator_bottom_spacing && calculator_bottom_spacing >= 2
result_box_rule = stylesheet[/\.result-box\s*\{(.*?)\}/m, 1]
errors << 'style.css: result actions/article lead spacing mismatch' unless result_box_rule&.match?(/margin-bottom:\s*2rem;/)
mobile_rule = stylesheet[/@media \(max-width: 640px\)\s*\{(.*)\}\s*@media \(max-width: 380px\)/m, 1]
errors << 'style.css: missing mobile article lead size' unless mobile_rule&.match?(/\.article-lead\s*\{[^}]*font-size:\s*0\.92rem;/m)

vehicle_acquisition_source = File.read(File.join(ROOT, 'vehicle-acquisition-tax-calculator.html'))
%w[vehicleTaxBaseSame under18ChildCount multiChildVehicleCategory multiChildEligibility].each do |control_id|
  errors << "vehicle-acquisition-tax-calculator.html: missing multi-child control #{control_id}" unless vehicle_acquisition_source.include?(%(id="#{control_id}"))
end
errors << 'vehicle-acquisition-tax-calculator.html: missing multi-child official law source' unless vehicle_acquisition_source.include?('지방세특례제한법/제22조의2')
errors << 'vehicle-acquisition-tax-calculator.html: missing minimum-tax official law source' unless vehicle_acquisition_source.include?('지방세특례제한법/제177조의2')
errors << 'vehicle-acquisition-tax-calculator.html: missing 2027 reduction deadline' unless vehicle_acquisition_source.include?('2027년 12월 31일')

SHARED_REPORT_ACTION_PAGES.each do |file|
  source = File.read(File.join(ROOT, file))
  %w[scripts/export-report.js scripts/calculator-page.js].each do |dependency|
    errors << "#{file}: missing report dependency #{dependency}" unless source.include?(dependency)
  end
  if source.match?(%r{<script\b[^>]*src="https://cdnjs\.cloudflare\.com/ajax/libs/(?:html2canvas|jspdf)/}i)
    errors << "#{file}: report libraries must load through the shared export script"
  end
end

calculator_page_script = File.read(File.join(ROOT, 'scripts/calculator-page.js'))
errors << 'calculator-page.js: missing updated PDF button label' unless calculator_page_script.include?('계산 결과 pdf 저장')
errors << 'calculator-page.js: shared result notice is missing its controller target' unless calculator_page_script.include?('class="report-notice" id="resultNotice"')
%w[repBadge repTitle repCurrentDate resultTableBody resultNotice formulaContent].each do |result_id|
  errors << "calculator-page.js: shared result target missing #{result_id}" unless calculator_page_script.include?(%(id="#{result_id}"))
end
living_finance_controller = File.read(File.join(ROOT, 'scripts/living-finance-calculators.js'))
errors << 'living-finance-calculators.js: subscription submit handler is missing' unless living_finance_controller.include?("'subscription-score': ['subscriptionScoreForm', subscription]")
errors << 'calculator-page.js: legacy PDF button label remains' if calculator_page_script.include?('세무 리포트 PDF 저장')
tax_rank_source = File.read(File.join(ROOT, 'tax-rank.html'))
errors << 'tax-rank.html: missing ranking hub breadcrumb' unless tax_rank_source.include?('<a href="ranking.html">순위·비교</a>')
errors << 'tax-rank.html: missing ranking hub structured breadcrumb' unless tax_rank_source.include?('"position":2,"name":"순위·비교","item":"https://www.taxyou.co.kr/ranking.html"')
['이미지(PNG) 명세서 저장', '계산 결과 pdf 저장', '결과 공유하기'].each do |label|
  errors << "tax-rank.html: report action label mismatch #{label}" unless tax_rank_source.include?(label)
end

net_worth_rank_source = File.read(File.join(ROOT, 'net-worth-rank.html'))
errors << 'net-worth-rank.html: title intent mismatch' unless net_worth_rank_source.include?('<title>순자산 순위 계산기 | 내 자산은 상위 몇 %? - TaxYou</title>')
errors << 'net-worth-rank.html: H1 intent mismatch' unless net_worth_rank_source.match?(%r{<h1[^>]*>.*순자산 순위 계산기</h1>})
errors << 'net-worth-rank.html: missing ranking breadcrumb' unless net_worth_rank_source.include?('<a href="ranking.html">순위·비교</a>')
errors << 'net-worth-rank.html: missing official 2025 survey source' unless net_worth_rank_source.include?('list_no=439535') && net_worth_rank_source.include?('2025년 3월 말 기준')
errors << 'net-worth-rank.html: exact percentile limitation is unclear' unless net_worth_rank_source.include?('구간 내부의 정확한 백분위는 추정하지 않습니다')
%w[순자산\ 계산기 순자산\ 상위\ 몇\ 프로 가구\ 순자산 순자산\ 평균 순자산\ 중앙값].each do |related_intent|
  errors << "net-worth-rank.html: missing related intent #{related_intent}" unless net_worth_rank_source.include?(related_intent)
end
%w[netWorthInputMode netWorthQuickAssets netWorthQuickDebts netWorthRealEstate netWorthLeaseDeposit netWorthCashSavings netWorthInvestments netWorthOtherAssets netWorthFinancialDebt netWorthRentalDepositDebt netWorthOtherDebt].each do |control_id|
  errors << "net-worth-rank.html: missing control #{control_id}" unless net_worth_rank_source.include?(%(id="#{control_id}"))
end
%w[scripts/net-worth-rank-math.js scripts/net-worth-rank.js scripts/export-report.js scripts/calculator-page.js].each do |dependency|
  errors << "net-worth-rank.html: missing dependency #{dependency}" unless net_worth_rank_source.include?(dependency)
end

salary_rank_source = File.read(File.join(ROOT, 'salary-rank.html'))
errors << 'salary-rank.html: title intent mismatch' unless salary_rank_source.include?('<title>연봉 순위 계산기 | 상위 몇 %·지역별 평균급여 비교 - TaxYou</title>')
errors << 'salary-rank.html: official dataset missing' unless salary_rank_source.include?('15082063') && salary_rank_source.include?('2024년 근로소득')
errors << 'salary-rank.html: source limitation missing' unless salary_rank_source.include?('개인별 공식 순위가 아닙니다')
errors << 'salary-rank.html: regional dataset missing' unless salary_rank_source.include?('tasis.nts.go.kr') && salary_rank_source.include?('17개 시도') && salary_rank_source.include?('주소지 기준')
errors << 'salary-rank.html: preset layout hook missing' unless salary_rank_source.include?('example-preset-group salary-preset-group form-span-full')
errors << 'salary-rank.html: shared table style missing' unless salary_rank_source.include?('<table class="content-table">')
['연봉 상위 몇 퍼센트', '연봉 1억', '연봉 상위 10%', '연봉 상위 1%'].each do |intent|
  errors << "salary-rank.html: missing related intent #{intent}" unless salary_rank_source.include?(intent)
end
%w[scripts/salary-rank-table.js scripts/salary-region-table.js scripts/salary-rank-math.js scripts/salary-rank.js scripts/export-report.js scripts/calculator-page.js].each do |dependency|
  errors << "salary-rank.html: missing dependency #{dependency}" unless salary_rank_source.include?(dependency)
end

median_income_source = File.read(File.join(ROOT, 'median-income-calculator.html'))
errors << 'median-income-calculator.html: title intent mismatch' unless median_income_source.include?('<title>2026·2027 기준 중위소득 계산기 | 50%·100%·120%·150% - TaxYou</title>')
errors << 'median-income-calculator.html: official source missing' unless median_income_source.include?('mohw.go.kr/menu.es?mid=a10708010900')
errors << 'median-income-calculator.html: income recognition limitation missing' unless median_income_source.include?('실제 복지사업의 소득인정액')
errors << 'median-income-calculator.html: preset layout hook missing' unless median_income_source.include?('example-preset-group median-preset-group form-span-full')
errors << 'median-income-calculator.html: benchmark spacing hook missing' unless median_income_source.include?('info-section median-income-benchmarks')
['기준 중위소득 계산기', '중위소득 몇 퍼센트', '기준 중위소득 50%', '기준 중위소득 120%', '기준 중위소득 150%'].each do |intent|
  errors << "median-income-calculator.html: missing related intent #{intent}" unless median_income_source.include?(intent)
end
%w[scripts/median-income-math.js scripts/median-income.js scripts/export-report.js scripts/calculator-page.js].each do |dependency|
  errors << "median-income-calculator.html: missing dependency #{dependency}" unless median_income_source.include?(dependency)
end
{
  'salary-rank.html' => salary_rank_source,
  'median-income-calculator.html' => median_income_source
}.each do |file, source|
  schemas = source.scan(%r{<script type="application/ld\+json">(.*?)</script>}m).flatten.map { |text| JSON.parse(text) }
  faq = schemas.find { |schema| schema['@type'] == 'FAQPage' }
  visible_faq = source.scan(%r{<details><summary>(.*?)</summary><p>(.*?)</p></details>}m)
  schema_faq = faq && faq.fetch('mainEntity').map { |question| [question.fetch('name'), question.fetch('acceptedAnswer').fetch('text')] }
  errors << "#{file}: FAQ schema differs from visible content" unless visible_faq.length >= 4 && visible_faq == schema_faq
end
errors << 'salary-rank.html: official table must load before math' unless salary_rank_source.index('scripts/salary-rank-table.js').to_i < salary_rank_source.index('scripts/salary-rank-math.js').to_i
errors << 'salary-rank.html: regional table must load before math' unless salary_rank_source.index('scripts/salary-region-table.js').to_i < salary_rank_source.index('scripts/salary-rank-math.js').to_i

index_source = File.read(File.join(ROOT, 'index.html'))
style_source = File.read(File.join(ROOT, 'style.css'))
errors << 'style.css: salary preset equal-width grid is missing' unless style_source.include?('.example-preset-group.salary-preset-group {') && style_source.include?('grid-template-columns: repeat(5, minmax(0, 1fr));')
errors << 'style.css: median preset equal-width grid is missing' unless style_source.include?('.example-preset-group.median-preset-group {') && style_source.include?('grid-template-columns: repeat(6, minmax(0, 1fr));')
errors << 'style.css: ranking benchmark spacing is missing' unless style_source.include?('.salary-rank-benchmarks > p,') && style_source.include?('.median-income-benchmarks > .loan-table-wrap {')
errors << 'ranking tables: unstyled loan-table class remains' if [salary_rank_source, median_income_source, net_worth_rank_source].any? { |source| source.include?('<table class="loan-table">') }
errors << 'style.css: calculator menu desktop columns are not aligned' unless style_source.include?('.calculator-menu-grid {') && style_source.include?('grid-template-columns: repeat(2, minmax(0, 1fr));')
errors << 'style.css: finance category menu is not a two-column desktop grid' unless style_source.match?(%r{\.finance-calculator-menu \.guide-jump-nav \{\s*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);\s*\}})
errors << 'style.css: calculator menu tablet fallback is missing' unless style_source.include?('@media (min-width: 641px) and (max-width: 820px)')
shared_inputs = %w[input[type="text"] input:not([type]) input[type="number"] input[type="date"] input[type="time"] input[type="search"] select textarea]
normalized_styles = style_source.gsub(/\s+/, ' ')
errors << 'style.css: common controls are missing shared base or mobile styling' unless normalized_styles.scan("#{shared_inputs.join(', ')} {").size >= 2
errors << 'style.css: common controls are missing shared focus styling' unless normalized_styles.include?("#{shared_inputs.map { |input| "#{input}:focus" }.join(', ')} {")
errors << 'style.css: shared checkbox row style is missing' unless style_source.include?('.checkbox-row {') && style_source.include?('.checkbox-row input[type="checkbox"]')
errors << 'index.html: tax menu repeats the tax suffix' if index_source.match?(%r{href="#(?:realEstate|financial)TaxCalculators"[^>]*>.*?</i>[^<]*세금</a>})
%w[부동산 금융·투자·연금].each do |menu_name|
  errors << "index.html: missing concise tax menu #{menu_name}" unless index_source.match?(%r{href="#[^"]+TaxCalculators"[^>]*>.*?</i>#{Regexp.escape(menu_name)}</a>})
end
errors << 'index.html: comprehensive tax display name mismatch' unless index_source.match?(%r{href="comprehensive-real-estate-tax-calculator\.html"><h3>.*아파트 종부세 계산기</h3>})
%w[세금\ 계산기 금융\ 계산기 대출·부채].each do |category_name|
  errors << "index.html: missing calculator category #{category_name}" unless index_source.include?(category_name)
end

category_positions = %w[
  realEstateTaxCalculators
  financialTaxCalculators
  familyTaxCalculators
  savingInvestmentCalculators
  loanCalculators
].map { |id| [id, index_source.index(%(id="#{id}"))] }.to_h
category_positions.each do |id, position|
  errors << "index.html: missing category section #{id}" unless position
end
if category_positions.values.all?
  errors << 'index.html: tax and finance category order mismatch' unless category_positions.values == category_positions.values.sort
end

item_list_script = index_source.scan(/<script type="application\/ld\+json">(.*?)<\/script>/m)
  .map { |match| JSON.parse(match.first) }
  .find { |data| data['@type'] == 'ItemList' }
if item_list_script
  positions = item_list_script.fetch('itemListElement').map { |item| item.fetch('position') }
  errors << 'index.html: ItemList positions are not sequential' unless positions == (1..positions.length).to_a
  item_urls = item_list_script.fetch('itemListElement').map { |item| File.basename(URI(item.fetch('url')).path) }
  visible_urls = index_source.scan(/class="calculator-card-link" href="([^"]+)"/).flatten
  errors << 'index.html: ItemList order does not match visible calculator order' unless item_urls == visible_urls
  registry_urls = registry.fetch('categories').flat_map { |category| category.fetch('calculators').map { |calculator| calculator.fetch('file') } }
  errors << 'calculator-registry.json: order does not match visible calculator order' unless registry_urls == visible_urls
else
  errors << 'index.html: missing calculator ItemList JSON-LD'
end

%w[
  AGENTS.md
  README.md
  docs/project-map.md
  docs/taxyou-architecture.md
  docs/calculator-implementation-guide.md
  docs/calculator-completion-checklist.md
  templates/calculator-page.html
  tools/taxyou-context.rb
  tools/project-map.rb
  tools/scaffold-calculator.rb
  tools/site-builder.rb
  tools/build-site.rb
  tools/public-contract.rb
  tools/capture-public-contract.rb
  tools/seo-contract.rb
  tools/capture-seo-contract.rb
].each do |workflow_file|
  errors << "missing TaxYou workflow file #{workflow_file}" unless File.file?(File.join(ROOT, workflow_file))
end

HTML_FILES.each do |absolute_path|
  file = File.basename(absolute_path)
  source = File.read(absolute_path)
  stylesheet_version = if file == 'xirr-calculator.html'
                         '20261029-xirr-form'
                       elsif file == 'salary-rank.html'
                         '20260928-salary-region'
                       elsif file == 'comprehensive-income-tax-calculator.html'
                         '20260928-comprehensive-income-tax'
                       elsif file == 'median-income-calculator.html'
                         '20260910-median-income-layout'
                       elsif file == 'compound-interest-calculator.html'
                         '20260818-compound-periods'
                       elsif SAVING_INVESTMENT_CALCULATORS.key?(file)
                         '20260818-stock-average'
                       else
                         STYLESHEET_VERSION
                       end
  expected_stylesheet = %(href="style.css?v=#{stylesheet_version}")
  errors << "#{file}: stylesheet version mismatch" unless source.include?(expected_stylesheet)
  ids = source.scan(/\bid="([^"]+)"/).flatten
  ids_by_file[file] = ids

  duplicate_ids = ids.group_by(&:itself).select { |_id, matches| matches.length > 1 }
  duplicate_ids.each_key { |id| errors << "#{file}: duplicate id #{id}" }

  %w[html head body main header nav section article footer form table select].each do |tag|
    opening_count = source.scan(/<#{tag}\b/i).length
    closing_count = source.scan(/<\/#{tag}>/i).length
    errors << "#{file}: unbalanced #{tag} tags" unless opening_count == closing_count
  end

  nav = source[/<nav class="site-links"[^>]*>(.*?)<\/nav>/m, 1]
  footer = source[/<nav class="footer-links"[^>]*>(.*?)<\/nav>/m, 1]
  errors << "#{file}: nav mismatch" unless links_from(nav) == NAV_LINKS
  errors << "#{file}: footer mismatch" unless links_from(footer) == FOOTER_LINKS

  if source.match?(/"@type"\s*:\s*"WebApplication"/)
    breadcrumb = source[/<nav class="breadcrumb"[^>]*>(.*?)<\/nav>/m, 1]
    errors << "#{file}: missing calculator breadcrumb" unless breadcrumb
    if breadcrumb
      current_page_count = breadcrumb.scan(/aria-current="page"/).length
      errors << "#{file}: breadcrumb current page count #{current_page_count}" unless current_page_count == 1
    end
  end

  title = source[/<title>(.*?)<\/title>/m, 1]&.strip
  description = source[/<meta name="description" content="([^"]+)"/, 1]
  canonical = source[/<link rel="canonical" href="([^"]+)"/, 1]
  robots = source[/<meta name="robots" content="([^"]+)"/, 1]
  h1_count = source.scan(/<h1\b/i).length
  expected_canonical = file == 'index.html' ? "#{SITE_ORIGIN}/" : "#{SITE_ORIGIN}/#{file}"

  errors << "#{file}: missing title" unless title
  errors << "#{file}: missing description" unless description
  errors << "#{file}: canonical mismatch" unless canonical == expected_canonical
  errors << "#{file}: robots is not index, follow" unless robots == 'index, follow'
  errors << "#{file}: H1 count #{h1_count}" unless h1_count == 1

  titles[title] << file
  descriptions[description] << file
  canonicals[canonical] << file

  source.scan(/<script type="application\/ld\+json">(.*?)<\/script>/m).each do |match|
    JSON.parse(match.first)
  rescue JSON::ParserError => error
    errors << "#{file}: invalid JSON-LD #{error.message}"
  end

  controls = source.scan(/<(?:input|select|textarea)\b[^>]*\bid="([^"]+)"[^>]*>/i).flatten
  labels = source.scan(/<label\b[^>]*\bfor="([^"]+)"/i).flatten
  controls.each do |id|
    tag = source[/<(?:input|select|textarea)\b[^>]*\bid="#{Regexp.escape(id)}"[^>]*>/i]
    wrapped_choice = tag&.match?(/type="(?:radio|checkbox)"/i) &&
      source.match?(/<label[^>]*>.*?id="#{Regexp.escape(id)}".*?<\/label>/mi)
    errors << "#{file}: unlabeled control #{id}" unless labels.include?(id) || wrapped_choice
  end

  source.scan(/<button\b(.*?)>/mi).each do |attributes|
    errors << "#{file}: button without type" unless attributes.first.match?(/\btype=/i)
  end
end

[titles, descriptions, canonicals].each do |collection|
  collection.each do |value, files|
    errors << "duplicate or missing metadata: #{files.join(', ')}" if value.nil? || files.length > 1
  end
end

HTML_FILES.each do |absolute_path|
  file = File.basename(absolute_path)
  File.read(absolute_path).scan(/href="([^"]+)"/).flatten.each do |href|
    next if href.empty? || href.start_with?('http://', 'https://', 'mailto:', '#')

    path, fragment = href.split('#', 2)
    errors << "#{file}: internal link uses the homepage alias #{href}" if URI.join("#{SITE_ORIGIN}/#{file}", href).path == '/index.html'
    target = path == './' ? 'index.html' : path
    target = file if target.empty?
    next unless target.end_with?('.html')

    target_path = File.join(ROOT, target)
    errors << "#{file}: missing link target #{href}" unless File.file?(target_path)
    if File.file?(target_path) && fragment && !ids_by_file.fetch(target, []).include?(fragment)
      errors << "#{file}: missing fragment #{href}"
    end
  end
end

incoming_links = Hash.new(0)
HTML_FILES.each do |absolute_path|
  source_file = File.basename(absolute_path)
  File.read(absolute_path).scan(/href="([^"]+)"/).flatten.each do |href|
    next if href.empty? || href.start_with?('http://', 'https://', 'mailto:', '#')

    path = href.split('#', 2).first
    target = path.empty? ? source_file : path
    incoming_links[target] += 1 if ids_by_file.key?(target)
  end
end

orphan_pages = ids_by_file.keys.reject do |file|
  file == 'index.html' || incoming_links[file].positive?
end
errors << "orphan pages: #{orphan_pages.join(', ')}" unless orphan_pages.empty?

sitemap = REXML::Document.new(File.read(File.join(ROOT, 'sitemap.xml')))
sitemap_urls = []
REXML::XPath.each(sitemap, '//*[local-name()="loc"]') { |node| sitemap_urls << node.text }
sitemap_files = sitemap_urls.map do |url|
  path = URI(url).path.sub(%r{^/}, '')
  path.empty? ? 'index.html' : path
end.select { |path| path.end_with?('.html') }.sort
html_names = HTML_FILES.map { |path| File.basename(path) }.sort

errors << 'sitemap has duplicate URLs' unless sitemap_urls.uniq.length == sitemap_urls.length
errors << 'sitemap contains malformed or off-origin URLs' unless sitemap_urls.all? do |url|
  uri = URI(url)
  uri.scheme == 'https' && uri.host == 'www.taxyou.co.kr' && uri.query.nil? && uri.fragment.nil?
rescue URI::InvalidURIError
  false
end
errors << "sitemap coverage mismatch: missing=#{html_names - sitemap_files}, extra=#{sitemap_files - html_names}" unless sitemap_files == html_names
{
  'ranking.html' => '2026-12-01',
  'year-end-tax-calculator.html' => '2026-11-18',
  'national-pension-calculator.html' => '2026-09-13',
  'savings-rate-rank.html' => '2026-10-29',
  'salary-rank.html' => '2026-10-01',
  'median-income-calculator.html' => '2026-10-01',
  'tax-rank.html' => '2026-09-03',
  'net-worth-rank.html' => '2026-09-03'
}.each do |file, expected_lastmod|
  expected_url = "#{SITE_ORIGIN}/#{file}"
  sitemap_entry = REXML::XPath.first(sitemap, "//*[local-name()='url'][*[local-name()='loc']='#{expected_url}']")
  lastmod = sitemap_entry && REXML::XPath.first(sitemap_entry, "*[local-name()='lastmod']")&.text
  errors << "sitemap lastmod mismatch for #{file}" unless lastmod == expected_lastmod
end
content_hub_updates.each do |hub_file, (content_hub_updated_on, _visible_date)|
  expected_url = "#{SITE_ORIGIN}/#{hub_file}"
  sitemap_entry = REXML::XPath.first(sitemap, "//*[local-name()='url'][*[local-name()='loc']='#{expected_url}']")
  lastmod = sitemap_entry && REXML::XPath.first(sitemap_entry, "*[local-name()='lastmod']")&.text
  errors << "sitemap lastmod mismatch for #{hub_file}" unless lastmod == content_hub_updated_on
end
NEW_2026_08_20_CALCULATORS.each_key do |file|
  expected_url = "#{SITE_ORIGIN}/#{file}"
  sitemap_entry = REXML::XPath.first(sitemap, "//*[local-name()='url'][*[local-name()='loc']='#{expected_url}']")
  lastmod = sitemap_entry && REXML::XPath.first(sitemap_entry, "*[local-name()='lastmod']")&.text
  expected_lastmod = file == 'stock-return-calculator.html' ? '2026-10-29' : '2026-08-20'
  errors << "sitemap lastmod mismatch for #{file}" unless lastmod == expected_lastmod
end
NEW_2026_09_02_CALCULATORS.each_key do |file|
  expected_url = "#{SITE_ORIGIN}/#{file}"
  sitemap_entry = REXML::XPath.first(sitemap, "//*[local-name()='url'][*[local-name()='loc']='#{expected_url}']")
  lastmod = sitemap_entry && REXML::XPath.first(sitemap_entry, "*[local-name()='lastmod']")&.text
  expected_lastmod = if SEO_REFRESH_2026_10_06.include?(file)
                       '2026-10-06'
                     elsif %w[severance-pay-calculator.html net-salary-calculator.html].include?(file)
                       '2026-09-09'
                     else
                       '2026-09-02'
                     end
  errors << "sitemap lastmod mismatch for #{file}" unless lastmod == expected_lastmod
end
NEW_2026_09_18_PAGES.each_key do |file|
  expected_url = "#{SITE_ORIGIN}/#{file}"
  sitemap_entry = REXML::XPath.first(sitemap, "//*[local-name()='url'][*[local-name()='loc']='#{expected_url}']")
  lastmod = sitemap_entry && REXML::XPath.first(sitemap_entry, "*[local-name()='lastmod']")&.text
  expected_lastmod = file == 'lifestyle-business-ranking.html' ? '2026-10-29' : '2026-09-18'
  errors << "sitemap lastmod mismatch for #{file}" unless lastmod == expected_lastmod
end
NEW_2026_09_21_PAGES.each_key do |file|
  expected_url = "#{SITE_ORIGIN}/#{file}"
  sitemap_entry = REXML::XPath.first(sitemap, "//*[local-name()='url'][*[local-name()='loc']='#{expected_url}']")
  lastmod = sitemap_entry && REXML::XPath.first(sitemap_entry, "*[local-name()='lastmod']")&.text
  expected_lastmod = { 'national-pension-benefit-rank.html' => '2026-10-29', 'regional-health-insurance-premium-ranking.html' => '2026-10-01' }.fetch(file, '2026-09-21')
  errors << "sitemap lastmod mismatch for #{file}" unless lastmod == expected_lastmod
end
NEW_2026_09_28_PAGES.each_key do |file|
  expected_url = "#{SITE_ORIGIN}/#{file}"
  sitemap_entry = REXML::XPath.first(sitemap, "//*[local-name()='url'][*[local-name()='loc']='#{expected_url}']")
  lastmod = sitemap_entry && REXML::XPath.first(sitemap_entry, "*[local-name()='lastmod']")&.text
  errors << "sitemap lastmod mismatch for #{file}" unless lastmod == '2026-09-28'
end
sitemap_urls.each do |url|
  file = URI(url).path.sub(%r{^/}, '')
  file = 'index.html' if file.empty?
  next unless file.end_with?('.html') && File.file?(File.join(ROOT, file))

  source = File.read(File.join(ROOT, file))
  canonical = source[/<link rel="canonical" href="([^"]+)"/, 1]
  errors << "sitemap/canonical mismatch for #{file}" unless canonical == url
end

rss = REXML::Document.new(File.read(File.join(ROOT, 'rss.xml')))
rss_links = []
rss_guids = []
rss_dates = []
REXML::XPath.each(rss, '//*[local-name()="item"]/*[local-name()="link"]') { |node| rss_links << node.text }
REXML::XPath.each(rss, '//*[local-name()="item"]/*[local-name()="guid"]') { |node| rss_guids << node.text }
REXML::XPath.each(rss, '//*[local-name()="item"]/*[local-name()="pubDate"]') do |node|
  begin
    rss_dates << Time.rfc2822(node.text)
  rescue ArgumentError
    errors << "rss invalid pubDate #{node.text}"
  end
end
errors << 'rss has duplicate item URLs' unless rss_links.uniq.length == rss_links.length
errors << 'rss has duplicate GUIDs' unless rss_guids.uniq.length == rss_guids.length
errors << 'rss item link/GUID mismatch' unless rss_links == rss_guids
errors << 'rss item/pubDate count mismatch' unless rss_links.length == rss_dates.length
errors << 'rss should not publish the ranking directory hub' if rss_links.include?('https://www.taxyou.co.kr/ranking.html')
rss_links.each do |url|
  path = URI(url).path.sub(%r{^/}, '')
  next unless path.end_with?('.html') && File.file?(File.join(ROOT, path))

  canonical = File.read(File.join(ROOT, path))[/<link rel="canonical" href="([^"]+)"/, 1]
  errors << "rss/canonical mismatch for #{path}" unless canonical == url
end
NEW_BUSINESS_VEHICLE_CALCULATORS.each_key do |file|
  expected_url = "#{SITE_ORIGIN}/#{file}"
  errors << "rss missing new calculator #{expected_url}" unless rss_links.include?(expected_url)
end
NEW_2026_08_20_CALCULATORS.each_key do |file|
  expected_url = "#{SITE_ORIGIN}/#{file}"
  errors << "rss missing new calculator #{expected_url}" unless rss_links.include?(expected_url)
end
NEW_2026_09_02_CALCULATORS.each_key do |file|
  expected_url = "#{SITE_ORIGIN}/#{file}"
  errors << "rss missing new calculator #{expected_url}" unless rss_links.include?(expected_url)
end
begin
  build_date = Time.rfc2822(REXML::XPath.first(rss, '//*[local-name()="lastBuildDate"]')&.text.to_s)
  errors << 'rss lastBuildDate precedes newest release' if rss_dates.any? && build_date < rss_dates.max
rescue ArgumentError
  errors << 'rss lastBuildDate is invalid'
end
NEW_2026_09_13_PAGES.each_key do |file|
  url = "#{SITE_ORIGIN}/#{file}"
  errors << "#{file}: must appear once in RSS" unless rss_links.count(url) == 1
end
NEW_2026_09_18_PAGES.each_key do |file|
  url = "#{SITE_ORIGIN}/#{file}"
  errors << "#{file}: must appear once in RSS" unless rss_links.count(url) == 1
end
NEW_2026_09_21_PAGES.each_key do |file|
  url = "#{SITE_ORIGIN}/#{file}"
  errors << "#{file}: must appear once in RSS" unless rss_links.count(url) == 1
end
NEW_2026_09_28_PAGES.each_key do |file|
  url = "#{SITE_ORIGIN}/#{file}"
  errors << "#{file}: must appear once in RSS" unless rss_links.count(url) == 1
end
{
  'salary-rank.html' => 'Thu, 10 Sep 2026 10:00:00 +0900',
  'median-income-calculator.html' => 'Thu, 10 Sep 2026 09:00:00 +0900'
}.each do |file, publication_date|
  item = REXML::XPath.first(rss, "//*[local-name()='item'][*[local-name()='link']='#{SITE_ORIGIN}/#{file}']")
  actual_date = item && REXML::XPath.first(item, '*[local-name()="pubDate"]')&.text
  errors << "rss missing new ranking page #{file}" unless actual_date == publication_date
end
net_worth_rss_item = REXML::XPath.first(rss, '//*[local-name()="item"][*[local-name()="link"]="https://www.taxyou.co.kr/net-worth-rank.html"]')
errors << 'rss missing net worth rank publication date' unless net_worth_rss_item && REXML::XPath.first(net_worth_rss_item, '*[local-name()="pubDate"]')&.text == 'Thu, 03 Sep 2026 18:00:00 +0900'
new_rss_item = REXML::XPath.first(rss, '//*[local-name()="item"][*[local-name()="link"]="https://www.taxyou.co.kr/freelancer-business-tax-calculator.html"]')
errors << 'rss missing freelancer comparison publication date' unless new_rss_item && REXML::XPath.first(new_rss_item, '*[local-name()="pubDate"]')&.text == 'Mon, 17 Aug 2026 18:00:00 +0900'
vat_type_rss_item = REXML::XPath.first(rss, '//*[local-name()="item"][*[local-name()="link"]="https://www.taxyou.co.kr/simplified-vs-general-vat-calculator.html"]')
errors << 'rss missing VAT type comparison publication date' unless vat_type_rss_item && REXML::XPath.first(vat_type_rss_item, '*[local-name()="pubDate"]')&.text == 'Tue, 18 Aug 2026 18:00:00 +0900'
sole_corporation_rss_item = REXML::XPath.first(rss, '//*[local-name()="item"][*[local-name()="link"]="https://www.taxyou.co.kr/sole-proprietor-vs-corporation-tax-calculator.html"]')
errors << 'rss missing sole corporation comparison publication date' unless sole_corporation_rss_item && REXML::XPath.first(sole_corporation_rss_item, '*[local-name()="pubDate"]')&.text == 'Tue, 18 Aug 2026 19:00:00 +0900'
health_insurance_rss_item = REXML::XPath.first(rss, '//*[local-name()="item"][*[local-name()="link"]="https://www.taxyou.co.kr/sole-proprietor-health-insurance-calculator.html"]')
errors << 'rss missing health insurance comparison publication date' unless health_insurance_rss_item && REXML::XPath.first(health_insurance_rss_item, '*[local-name()="pubDate"]')&.text == 'Tue, 18 Aug 2026 20:00:00 +0900'
stock_average_rss_item = REXML::XPath.first(rss, '//*[local-name()="item"][*[local-name()="link"]="https://www.taxyou.co.kr/stock-average-price-calculator.html"]')
errors << 'rss missing stock average publication date' unless stock_average_rss_item && REXML::XPath.first(stock_average_rss_item, '*[local-name()="pubDate"]')&.text == 'Tue, 18 Aug 2026 21:00:00 +0900'
compound_rss_item = REXML::XPath.first(rss, '//*[local-name()="item"][*[local-name()="link"]="https://www.taxyou.co.kr/compound-interest-calculator.html"]')
errors << 'rss missing compound publication date' unless compound_rss_item && REXML::XPath.first(compound_rss_item, '*[local-name()="pubDate"]')&.text == 'Tue, 18 Aug 2026 22:00:00 +0900'

%w[holding-tax.html comprehensive-real-estate-tax-calculator.html].each do |file|
  expected_url = "#{SITE_ORIGIN}/#{file}"
  errors << "rss missing property tax calculator #{expected_url}" unless rss_links.include?(expected_url)
  sitemap_entry = REXML::XPath.first(sitemap, "//*[local-name()='url'][*[local-name()='loc']='#{expected_url}']")
  lastmod = sitemap_entry && REXML::XPath.first(sitemap_entry, "*[local-name()='lastmod']")&.text
  expected_lastmod = '2026-11-11'
  errors << "sitemap lastmod mismatch for #{file}" unless lastmod == expected_lastmod
end

labor_benefit_pages = {
  'weekly-holiday-pay' => ['weeklyHolidayPayForm', 'laborFinanceCalculators', '주휴수당'],
  'unemployment-benefit' => ['unemploymentBenefitForm', 'laborFinanceCalculators', '실업급여'],
  'annual-leave' => ['annualLeaveForm', 'laborFinanceCalculators', '연차'],
  'parental-leave-benefit' => ['parentalLeaveBenefitForm', 'laborFinanceCalculators', '육아휴직 급여'],
  'earned-income-credit' => ['earnedIncomeCreditForm', 'benefitTaxCalculators', '근로장려금']
}
labor_benefit_pages.each do |key, (form_id, category_id, keyword)|
  file = "#{key}-calculator.html"
  source = File.read(File.join(ROOT, file))
  errors << "#{file}: missing form/controller binding" unless source.include?(%(id="#{form_id}")) && living_finance_controller.include?("'#{key}': ['#{form_id}',")
  errors << "#{file}: incorrect category breadcrumb" unless source.include?(%(href="./##{category_id}"))
  errors << "#{file}: missing current review date" unless source.include?('최근 검토: 2026-09-09')
  errors << "#{file}: title intent mismatch" unless source[/<title>(.*?)<\/title>/m, 1]&.include?(keyword)
  errors << "#{file}: H1 intent mismatch" unless source[/<h1\b[^>]*>(.*?)<\/h1>/m, 1]&.include?(keyword)
  errors << "#{file}: missing official rule source" unless source.match?(%r{href="https://(?:www\.)?(?:moel|law|nts)\.go\.kr/})
  %w[scripts/living-finance-math.js scripts/living-finance-calculators.js].each do |dependency|
    errors << "#{file}: missing #{dependency}" unless source.include?(dependency)
  end
  schemas = source.scan(%r{<script type="application/ld\+json">(.*?)</script>}m).flatten.map { |text| JSON.parse(text) }
  faq = schemas.find { |schema| schema['@type'] == 'FAQPage' }
  visible_faq = source.scan(%r{<details><summary>(.*?)</summary><p>(.*?)</p></details>}m)
  schema_faq = faq && faq.fetch('mainEntity').map { |question| [question.fetch('name'), question.fetch('acceptedAnswer').fetch('text')] }
  errors << "#{file}: FAQ schema differs from visible content" unless visible_faq.length >= 4 && visible_faq == schema_faq
  url = "#{SITE_ORIGIN}/#{file}"
  errors << "#{file}: must appear once in RSS" unless rss_links.count(url) == 1
  entry = REXML::XPath.first(sitemap, "//*[local-name()='url'][*[local-name()='loc']='#{url}']")
  errors << "#{file}: sitemap review date mismatch" unless entry && REXML::XPath.first(entry, "*[local-name()='lastmod']")&.text == '2026-09-09'
end

{
  'child-tax-credit-calculator.html' => {
    title: '자녀장려금 계산기', form: 'childTaxCreditForm', category: 'benefitTaxCalculators',
    source: 'flSeq=147791563', scripts: %w[scripts/child-tax-credit-math.js scripts/child-tax-credit-calculator.js]
  },
  'regional-apartment-transaction-price-rank.html' => {
    title: '지역별 아파트 실거래가 순위', form: 'apartmentRegionRankForm', category: 'ranking.html',
    source: 'A_2024_00189.do', scripts: %w[scripts/apartment-transaction-region-data.js scripts/apartment-transaction-region-rank-math.js scripts/apartment-transaction-region-rank.js]
  }
}.each do |file, expected|
  source = File.read(File.join(ROOT, file))
  errors << "#{file}: title mismatch" unless source[/<title>(.*?)<\/title>/m, 1]&.include?(expected[:title])
  errors << "#{file}: H1 mismatch" unless source[/<h1\b[^>]*>(.*?)<\/h1>/m, 1]&.include?(expected[:title])
  errors << "#{file}: form missing" unless source.include?(%(id="#{expected[:form]}"))
  errors << "#{file}: category breadcrumb missing" unless source.include?(%(href="./##{expected[:category]}")) || source.include?(%(href="#{expected[:category]}"))
  errors << "#{file}: official source missing" unless source.include?(expected[:source])
  expected_date = file == 'regional-apartment-transaction-price-rank.html' ? '2026-10-29' : '2026-10-02'
  errors << "#{file}: review date missing" unless source.include?("최근 검토: #{expected_date}")
  (expected[:scripts] + %w[scripts/export-report.js scripts/calculator-page.js]).each do |script|
    errors << "#{file}: missing #{script}" unless source.include?(script)
  end
  schemas = source.scan(%r{<script type="application/ld\+json">(.*?)</script>}m).flatten.map { |text| JSON.parse(text) }
  faq = schemas.find { |schema| schema['@type'] == 'FAQPage' }
  visible_faq = source.scan(%r{<details><summary>(.*?)</summary><p>(.*?)</p></details>}m)
  schema_faq = faq && faq.fetch('mainEntity').map { |question| [question.fetch('name'), question.fetch('acceptedAnswer').fetch('text')] }
  errors << "#{file}: visible/schema FAQ mismatch" unless visible_faq.length >= 4 && visible_faq == schema_faq
  errors << "#{file}: RSS entry missing" unless rss_links.count("#{SITE_ORIGIN}/#{file}") == 1
  entry = REXML::XPath.first(sitemap, "//*[local-name()='url'][*[local-name()='loc']='#{SITE_ORIGIN}/#{file}']")
  errors << "#{file}: sitemap date mismatch" unless entry && REXML::XPath.first(entry, '*[local-name()="lastmod"]')&.text == expected_date
end
housing_rent_file = 'housing-deemed-rent-calculator.html'
housing_rent_source = File.read(File.join(ROOT, housing_rent_file))
housing_rent_url = "#{SITE_ORIGIN}/#{housing_rent_file}"
errors << 'housing deemed rent: missing indexable self-canonical' unless housing_rent_source.include?(%(rel="canonical" href="#{housing_rent_url}")) && housing_rent_source.include?('name="robots" content="index, follow"')
errors << 'housing deemed rent: missing calculator form or result shell' unless housing_rent_source.include?('id="housingDeemedRentForm"') && housing_rent_source.include?('scripts/calculator-page.js') && housing_rent_source.include?('scripts/export-report.js')
errors << 'housing deemed rent: missing math/controller dependencies' unless housing_rent_source.include?('scripts/housing-deemed-rent-math.js') && housing_rent_source.include?('scripts/housing-deemed-rent-calculator.js')
housing_rent_schemas = housing_rent_source.scan(%r{<script type="application/ld\+json">(.*?)</script>}m).flatten.map { |text| JSON.parse(text) }
housing_rent_faq = housing_rent_schemas.find { |schema| schema['@type'] == 'FAQPage' }
housing_rent_visible_faq = housing_rent_source.scan(%r{<details><summary>(.*?)</summary><p>(.*?)</p></details>}m)
housing_rent_schema_faq = housing_rent_faq && housing_rent_faq.fetch('mainEntity').map { |question| [question.fetch('name'), question.fetch('acceptedAnswer').fetch('text')] }
errors << 'housing deemed rent: FAQ schema differs from visible content' unless housing_rent_visible_faq.length == 4 && housing_rent_visible_faq == housing_rent_schema_faq
errors << 'housing deemed rent: missing one RSS release' unless rss_links.count(housing_rent_url) == 1
housing_rent_sitemap = REXML::XPath.first(sitemap, "//*[local-name()='url'][*[local-name()='loc']='#{housing_rent_url}']")
errors << 'housing deemed rent: sitemap review date mismatch' unless housing_rent_sitemap && REXML::XPath.first(housing_rent_sitemap, "*[local-name()='lastmod']")&.text == '2026-09-22'
parental_source = File.read(File.join(ROOT, 'parental-leave-benefit-calculator.html'))
errors << 'parental leave: related search intent missing from title' unless parental_source[/<title>(.*?)<\/title>/m, 1]&.include?('육아휴직 급여 금액')
errors << 'parental leave: missing amount explanation heading' unless parental_source.match?(%r{<h2>[^<]*육아휴직 급여 금액})
credit_source = File.read(File.join(ROOT, 'earned-income-credit-calculator.html'))
errors << 'earned income credit: official table must load before math' unless credit_source.index('scripts/earned-income-credit-table.js').to_i < credit_source.index('scripts/living-finance-math.js').to_i && credit_source.include?('scripts/earned-income-credit-table.js')

# Procedure guides must stay distinct, discoverable, and connected to their tool.
guide_hub = File.read(File.join(ROOT, 'filing-guides.html'))
guide_pages = registry.fetch('guideCategories').flat_map { |category| category.fetch('pages') }
errors << 'guide registry contains duplicates' unless guide_pages.map { |g| g.fetch('file') }.uniq.length == guide_pages.length
guide_pages.each do |guide|
  file = guide.fetch('file')
  source = File.read(File.join(ROOT, file))
  errors << "#{file}: missing hub card" unless guide_hub.include?(%(href="#{file}"))
  %w[scope documents procedure complete sources].each do |id|
    errors << "#{file}: missing useful procedure section #{id}" unless source.include?(%(id="#{id}"))
  end
  schemas = source.scan(%r{<script type="application/ld\+json">(.*?)</script>}m).flatten.map { |raw| JSON.parse(raw) }
  errors << "#{file}: guide needs Article markup" unless schemas.any? { |item| item['@type'] == 'Article' }
  errors << "#{file}: informational guide marked as an application" if schemas.any? { |item| item['@type'] == 'WebApplication' }
  calculators = links_from(source).map(&:last).select { |href| registered_calculators.any? { |c| c['file'] == href } }.uniq
  errors << "#{file}: no related calculator" if calculators.empty?
  calculators.each do |calculator|
    errors << "#{file}: calculator does not link back" unless links_from(File.read(File.join(ROOT, calculator))).any? { |_, href| href.split('#').first == file }
  end
  errors << "#{file}: missing release or duplicate release" unless rss_links.count("#{SITE_ORIGIN}/#{file}") == 1
end

if errors.empty?
  puts "STATIC_SITE_VALID pages=#{HTML_FILES.length} sitemap_urls=#{sitemap_urls.length}"
else
  warn errors.join("\n")
  exit 1
end
