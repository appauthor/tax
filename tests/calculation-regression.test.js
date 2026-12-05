const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const projectRoot = path.resolve(__dirname, '..');

function loadScript(relativePath, globals = {}) {
    const context = vm.createContext({
        console,
        Math,
        Number,
        String,
        Array,
        Object,
        Date,
        Infinity,
        URL,
        URLSearchParams,
        ...globals
    });
    const source = fs.readFileSync(path.join(projectRoot, relativePath), 'utf8');
    vm.runInContext(source, context, { filename: relativePath });
    return context;
}

function assertNear(actual, expected, tolerance, label) {
    assert.ok(
        Math.abs(actual - expected) <= tolerance,
        `${label}: expected ${expected}, received ${actual}`
    );
}

const loanWindow = {};
loadScript('scripts/loan-math.js', { window: loanWindow });
const LoanMath = loanWindow.LoanMath;

const investmentWindow = {};
loadScript('scripts/investment-tax-math.js', { window: investmentWindow });
const InvestmentTaxMath = investmentWindow.InvestmentTaxMath;

const businessVehicleWindow = {};
loadScript('scripts/business-vehicle-tax-math.js', { window: businessVehicleWindow });
const BusinessVehicleTaxMath = businessVehicleWindow.BusinessVehicleTaxMath;
const livingFinanceWindow = {};
loadScript('scripts/earned-income-credit-table.js', { window: livingFinanceWindow });
loadScript('scripts/salary-income-tax-table.js', { window: livingFinanceWindow });
loadScript('scripts/living-finance-math.js', { window: livingFinanceWindow });
const LivingFinanceMath = livingFinanceWindow.LivingFinanceMath;
const salaryTaxBands = livingFinanceWindow.SalaryIncomeTaxTable.bands;
assert.equal(salaryTaxBands.length, 646);
assert.equal(salaryTaxBands[0][0], 770);
assert.equal(salaryTaxBands.at(-1)[1], 10000);
assert.ok(salaryTaxBands.every((band, index) => band.length === 13 && (index === 0 || salaryTaxBands[index - 1][1] === band[0])));

const childCreditWindow = {};
loadScript('scripts/child-tax-credit-math.js', { window: childCreditWindow });
const ChildTaxCreditMath = childCreditWindow.ChildTaxCreditMath;

const apartmentRegionWindow = {};
loadScript('scripts/apartment-transaction-region-data.js', { window: apartmentRegionWindow });
loadScript('scripts/apartment-transaction-region-rank-math.js', { window: apartmentRegionWindow });
const ApartmentTransactionRegionRankMath = apartmentRegionWindow.ApartmentTransactionRegionRankMath;

const propertyTaxWindow = {};
loadScript('scripts/property-tax-math.js', { window: propertyTaxWindow });
const PropertyTaxMath = propertyTaxWindow.PropertyTaxMath;
const realEstateWindow = {};
loadScript('scripts/real-estate-tax-math.js', { window: realEstateWindow });
const RealEstateTaxMath = realEstateWindow.RealEstateTaxMath;

const netWorthRankWindow = {};
loadScript('scripts/net-worth-rank-math.js', { window: netWorthRankWindow });
const NetWorthRankMath = netWorthRankWindow.NetWorthRankMath;

const salaryRankWindow = {};
loadScript('scripts/salary-rank-table.js', { window: salaryRankWindow });
loadScript('scripts/salary-region-table.js', { window: salaryRankWindow });
loadScript('scripts/salary-rank-math.js', { window: salaryRankWindow });
const SalaryRankMath = salaryRankWindow.SalaryRankMath;

const comprehensiveIncomeTaxWindow = {};
loadScript('scripts/comprehensive-income-tax-math.js', { window: comprehensiveIncomeTaxWindow });
const ComprehensiveIncomeTaxMath = comprehensiveIncomeTaxWindow.ComprehensiveIncomeTaxMath;

const medianIncomeWindow = {};
loadScript('scripts/median-income-math.js', { window: medianIncomeWindow });
const MedianIncomeMath = medianIncomeWindow.MedianIncomeMath;

const businessComplianceWindow = {};
loadScript('scripts/business-compliance-math.js', { window: businessComplianceWindow });
const BusinessComplianceMath = businessComplianceWindow.BusinessComplianceMath;

const familyLoanGiftWindow = {};
loadScript('scripts/family-loan-gift-math.js', { window: familyLoanGiftWindow });
const FamilyLoanGiftMath = familyLoanGiftWindow.FamilyLoanGiftMath;

const housingDeemedRentWindow = {};
loadScript('scripts/housing-deemed-rent-math.js', { window: housingDeemedRentWindow });
const HousingDeemedRentMath = housingDeemedRentWindow.HousingDeemedRentMath;

const lifestyleBusinessWindow = {};
loadScript('scripts/lifestyle-business-data.js', { window: lifestyleBusinessWindow });
loadScript('scripts/lifestyle-business-rank-math.js', { window: lifestyleBusinessWindow });
const LifestyleBusinessRankMath = lifestyleBusinessWindow.LifestyleBusinessRankMath;

const nicheMarketWindow = {};
loadScript('scripts/niche-market-data.js', { window: nicheMarketWindow });
loadScript('scripts/niche-market-math.js', { window: nicheMarketWindow });
const NicheMarketMath = nicheMarketWindow.NicheMarketMath;

const childCreditBase = { application: 'regular', ownPay: 20000000, spousePay: 0, hasSpouse: false,
    children: 1, otherIncome: 0, assets: 100000000, childTaxCredit: 0, otherEligible: true };
assert.equal(ChildTaxCreditMath.calculate(childCreditBase).decision, 1000000);
assert.equal(ChildTaxCreditMath.calculate({ ...childCreditBase, ownPay: 21500000 }).perChild, 995000);
assert.equal(ChildTaxCreditMath.calculate({ ...childCreditBase, ownPay: 30000000, children: 2, assets: 180000000, application: 'late' }).decision, 863550);
assert.equal(ChildTaxCreditMath.calculate({ ...childCreditBase, ownPay: 13000000, spousePay: 13000000, hasSpouse: true }).perChild, 989000);
assert.equal(ChildTaxCreditMath.calculate({ ...childCreditBase, ownPay: 69999999 }).perChild, 506000);
assert.equal(ChildTaxCreditMath.calculate({ ...childCreditBase, ownPay: 70000000 }).decision, 0);
assert.equal(ChildTaxCreditMath.calculate({ ...childCreditBase, otherIncome: 50000000 }).decision, 0);
assert.equal(ChildTaxCreditMath.calculate({ ...childCreditBase, assets: 240000000 }).decision, 0);
assert.equal(ChildTaxCreditMath.calculate({ ...childCreditBase, children: 0 }).decision, 0);
assert.equal(ChildTaxCreditMath.calculate({ ...childCreditBase, ownPay: 39999 }).decision, 0);
assert.equal(ChildTaxCreditMath.calculate({ ...childCreditBase, childTaxCredit: 980000 }).decision, 30000);
assert.equal(ChildTaxCreditMath.calculate({ ...childCreditBase, childTaxCredit: 1000000 }).decision, 0);
assert.throws(() => ChildTaxCreditMath.calculate({ ...childCreditBase, children: -1 }), /자녀 수/);
assert.throws(() => ChildTaxCreditMath.calculate({ ...childCreditBase, ownPay: -1 }), /본인 총급여액/);

const apartmentData = apartmentRegionWindow.ApartmentTransactionRegionData;
const apartmentComparison = ApartmentTransactionRegionRankMath.compare(apartmentData, { region: '서울', price: 500000000, area: 84 });
assert.equal(apartmentData.referenceMonth, '2026-08');
assert.equal(apartmentComparison.rows.length, 17);
assert.deepEqual(Array.from(apartmentComparison.rows.slice(0, 5), row => row.name), ['서울', '세종', '경기', '인천', '부산']);
assert.equal(apartmentComparison.rows[0].medianPerSqm, 1280.1);
assert.equal(apartmentComparison.rows.at(-1).medianPerSqm, 239.4);
assert.equal(apartmentComparison.selected.rank, 1);
assertNear(apartmentComparison.personal.perSqm, 500000000 / 84 / 10000, 1e-9, '아파트 거래 ㎡당 가격');
assert.equal(ApartmentTransactionRegionRankMath.compare(apartmentData, { region: '전남', price: '', area: '' }).selected.medianPerSqm, 241.3);
assert.throws(() => ApartmentTransactionRegionRankMath.compare(apartmentData, { region: '서울', price: 500000000, area: '' }), /함께/);
assert.throws(() => ApartmentTransactionRegionRankMath.compare(apartmentData, { region: '서울', price: 0, area: 84 }), /거래가격/);
assert.throws(() => ApartmentTransactionRegionRankMath.compare(apartmentData, { region: '없는지역', price: '', area: '' }), /시도/);

const familyPropertyGift = NicheMarketMath.calculateFamilyPropertyTransferGift({
    transactionType: 'lowPurchase',
    marketValue: 1000000000,
    transactionPrice: 600000000,
    related: true,
    beneficiaryRelation: 'adultChild'
});
assert.equal(familyPropertyGift.economicBenefit, 400000000);
assert.equal(familyPropertyGift.threshold, 300000000);
assert.equal(familyPropertyGift.currentGiftValue, 100000000);
assert.equal(familyPropertyGift.aggregateTaxBase, 50000000);
assert.equal(familyPropertyGift.currentEstimatedTax, 5000000);
assert.equal(NicheMarketMath.calculateFamilyPropertyTransferGift({
    transactionType: 'lowPurchase', marketValue: 1000000000, transactionPrice: 700000000,
    related: true, beneficiaryRelation: 'adultChild'
}).currentGiftValue, 0);
assert.equal(NicheMarketMath.calculateFamilyPropertyTransferGift({
    transactionType: 'highSale', marketValue: 1000000000, transactionPrice: 1400000000,
    related: true, beneficiaryRelation: 'spouse', priorGiftAmount: 500000000
}).currentGiftValue, 100000000);
assert.equal(NicheMarketMath.calculateFamilyPropertyTransferGift({
    transactionType: 'lowPurchase', marketValue: 2000000000, transactionPrice: 1000000000,
    related: false, noJustifiableReason: true, beneficiaryRelation: 'none'
}).currentGiftValue, 700000000);
assert.equal(NicheMarketMath.calculateFamilyPropertyTransferGift({
    transactionType: 'lowPurchase', marketValue: 2000000000, transactionPrice: 1000000000,
    related: false, noJustifiableReason: false, beneficiaryRelation: 'none'
}).currentGiftValue, 0);
assert.throws(() => NicheMarketMath.calculateFamilyPropertyTransferGift({
    transactionType: 'lowPurchase', marketValue: 0, transactionPrice: 0
}), /positive/);

const commercialPremium = NicheMarketMath.calculateCommercialPremiumTax({
    amount: 100000000,
    amountMode: 'vatExtra',
    vatApplicable: true
});
assert.equal(commercialPremium.supplyValue, 100000000);
assert.equal(commercialPremium.vat, 10000000);
assert.equal(commercialPremium.otherIncome, 40000000);
assert.equal(commercialPremium.incomeTaxWithholding, 8000000);
assert.equal(commercialPremium.localIncomeTaxWithholding, 800000);
assert.equal(commercialPremium.sellerCashReceipt, 101200000);
assertNear(NicheMarketMath.calculateCommercialPremiumTax({
    amount: 110000000, amountMode: 'vatIncluded', vatApplicable: true
}).supplyValue, 100000000, 0.001, 'VAT included commercial premium supply value');
assert.equal(NicheMarketMath.calculateCommercialPremiumTax({
    amount: 100000000, amountMode: 'vatExtra', vatApplicable: false, actualExpense: 80000000
}).otherIncome, 20000000);
assert.equal(NicheMarketMath.calculateCommercialPremiumTax({
    amount: 125000, amountMode: 'vatExtra', vatApplicable: false
}).totalWithholding, 0);
assert.throws(() => NicheMarketMath.calculateCommercialPremiumTax({
    amount: 1000000, actualExpense: 1000001
}), /cannot exceed/);

const millionWonPension = NicheMarketMath.calculateNationalPensionBenefitRank({ monthlyBenefit: 1000000, region: '서울' });
assert.equal(millionWonPension.band.label, '100만원 이상');
assert.equal(millionWonPension.totalRecipients, 6638604);
assert.equal(millionWonPension.topRangeStart, 0);
assertNear(millionWonPension.topRangeEnd, 17.3395, 0.001, 'one million won pension top range');
assert.equal(millionWonPension.region.rank, 3);
const eightHundredThousandPension = NicheMarketMath.calculateNationalPensionBenefitRank({ monthlyBenefit: 800000, region: '전북' });
assert.equal(eightHundredThousandPension.band.label, '80만원 이상 100만원 미만');
assertNear(eightHundredThousandPension.topRangeStart, 17.3395, 0.001, '800k pension top range start');
assert.throws(() => NicheMarketMath.calculateNationalPensionBenefitRank({ monthlyBenefit: 0, region: '서울' }), /positive/);

const seoulHealthRank = NicheMarketMath.calculateRegionalHealthInsuranceRank({ monthlyPremium: 100000, region: '서울' });
assert.equal(seoulHealthRank.selected.rank, 1);
assert.equal(seoulHealthRank.inputPosition, 2);
assert.equal(seoulHealthRank.source.nationalAverage, 88868);
assert.equal(NicheMarketMath.calculateRegionalHealthInsuranceRank({ monthlyPremium: 0, region: '대구' }).selected.rank, 7);
assert.equal(NicheMarketMath.calculateRegionalHealthInsuranceRank({ monthlyPremium: 0, region: '부산' }).selected.rank, 7);
assert.throws(() => NicheMarketMath.calculateRegionalHealthInsuranceRank({ monthlyPremium: 1, region: '없는지역' }), /unsupported/);

const sincereRetailBelow = BusinessComplianceMath.determineSincereFilingEligibility({ industryGroup: 'group1', revenue: 1499999999 });
assert.equal(sincereRetailBelow.eligible, false);
assert.equal(sincereRetailBelow.difference, 1);
assert.equal(BusinessComplianceMath.determineSincereFilingEligibility({ industryGroup: 'group1', revenue: 1500000000 }).eligible, true);
assert.equal(BusinessComplianceMath.determineSincereFilingEligibility({ industryGroup: 'group2', revenue: 750000000 }).eligible, true);
assert.equal(BusinessComplianceMath.determineSincereFilingEligibility({ industryGroup: 'group3', revenue: 499999999 }).eligible, false);
assert.throws(() => BusinessComplianceMath.determineSincereFilingEligibility({ industryGroup: 'other', revenue: 1 }), /industry group/);

const simpleExpense = BusinessComplianceMath.determineExpenseRate({ industryGroup: 'group2', isNewBusiness: false, priorRevenue: 35999999, currentRevenue: 149999999 });
assert.equal(simpleExpense.rateType, 'simple');
assert.equal(BusinessComplianceMath.determineExpenseRate({ industryGroup: 'group2', isNewBusiness: false, priorRevenue: 36000000, currentRevenue: 100000000 }).rateType, 'standard');
assert.equal(BusinessComplianceMath.determineExpenseRate({ industryGroup: 'group2', isNewBusiness: true, currentRevenue: 150000000 }).rateType, 'standard');
assert.equal(BusinessComplianceMath.determineExpenseRate({ industryGroup: 'group1', isNewBusiness: true, currentRevenue: 1, isProfessional: true }).rateType, 'standard');
assert.throws(() => BusinessComplianceMath.determineExpenseRate({ industryGroup: 'group1', currentRevenue: -1 }), /non-negative/);

const bookkeepingExample = {
    filingCase: 'simple', priorRevenue: 48000000, assessedTax: 2000000, totalIncome: 40000000,
    unrecordedIncome: 10000000, nonfilingTax: 300000, currentRevenue: 200000000
};
const bookkeepingPenalty = changes => BusinessComplianceMath.calculateBookkeepingPenalty({ ...bookkeepingExample, ...changes });
assert.equal(bookkeepingPenalty({}).applied, 100000);
assert.equal(bookkeepingPenalty({ priorRevenue: 47999999, assessedTax: NaN }).applied, 0);
assert.ok(bookkeepingPenalty({ filingCase: 'simple-new', priorRevenue: NaN }).exemption);
assert.ok(bookkeepingPenalty({ filingCase: 'year-end-only' }).exemption);
assert.equal(bookkeepingPenalty({ unrecordedIncome: 50000000 }).applied, 400000);
assert.equal(bookkeepingPenalty({ unrecordedIncome: 0 }).applied, 0);
assert.equal(bookkeepingPenalty({ totalIncome: 0, assessedTax: 0 }).applied, 0);
assert.equal(bookkeepingPenalty({ filingCase: 'standard', assessedTax: 3 }).applied, 0);
const compared = bookkeepingPenalty({ filingCase: 'double-compare' });
assert.deepEqual([compared.taxComponent, compared.revenueComponent, compared.applied], [60000, 140000, 140000]);
assert.equal(bookkeepingPenalty({ filingCase: 'double-compare', currentRevenue: 0 }).appliesNonfiling, false);
assert.equal(bookkeepingPenalty({ filingCase: 'double-compare', currentRevenue: 0, nonfilingTax: 500000 }).appliesNonfiling, true);
assert.equal(bookkeepingPenalty({ filingCase: 'double-compare', currentRevenue: 0, assessedTax: 2000001, nonfilingTax: 500000 }).appliesNonfiling, false);
assert.equal(bookkeepingPenalty({ filingCase: 'double-compare', assessedTax: 0, nonfilingTax: 0 }).applied, 140000);
assert.throws(() => bookkeepingPenalty({ totalIncome: 0 }), /산출세액/);
assert.throws(() => bookkeepingPenalty({ priorRevenue: NaN }), /수입금액/);
assert.throws(() => bookkeepingPenalty({ unrecordedIncome: -1 }), /미달기장/);
assert.throws(() => bookkeepingPenalty({ filingCase: 'double-compare', nonfilingTax: 0.5 }), /무신고납부세액/);

const invoiceExample = { businessStage: 'continuing', priorSupply: 299999999, invoiceCount: 120, alreadyClaimed: 0, payable: 50000 };
const invoiceCredit = changes => BusinessComplianceMath.calculateInvoiceCredit({ ...invoiceExample, ...changes });
assert.equal(invoiceCredit({}).applied, 24000);
assert.equal(invoiceCredit({ priorSupply: 300000000 }).applied, 0);
assert.equal(invoiceCredit({ businessStage: 'new', priorSupply: null }).applied, 24000);
assert.equal(invoiceCredit({ alreadyClaimed: 990000 }).applied, 10000);
assert.equal(invoiceCredit({ payable: 15000 }).applied, 15000);
assert.equal(invoiceCredit({ payable: -300 }).applied, 0);
assert.equal(invoiceCredit({ payable: 0 }).applied, 0);
assert.equal(invoiceCredit({ payable: null }).applied, null);
assert.equal(invoiceCredit({ payable: null }).beforeTaxLimit, 24000);
assert.equal(invoiceCredit({ payable: null, invoiceCount: 0 }).applied, 0);
assert.equal(invoiceCredit({ payable: null, alreadyClaimed: 1000000 }).applied, 0);
assert.equal(invoiceCredit({ invoiceCount: 5000, payable: 2000000 }).applied, 1000000);
assert.equal(invoiceCredit({ invoiceCount: 5001, payable: 2000000 }).applied, 1000000);
for (const invalid of [{ priorSupply: null }, { invoiceCount: -1 }, { invoiceCount: 1.5 }, { invoiceCount: NaN },
    { invoiceCount: Number.MAX_SAFE_INTEGER }, { alreadyClaimed: 1000001 }, { alreadyClaimed: -1 }, { payable: 0.5 }]) {
    assert.throws(() => invoiceCredit(invalid));
}

const restaurantCredit = BusinessComplianceMath.calculateDeemedInputTaxCredit({ creditType: 'restaurantIndividual', taxableBase: 100000000, exemptPurchaseAmount: 60000000 });
assert.equal(restaurantCredit.numerator, 9);
assert.equal(restaurantCredit.denominator, 109);
assert.equal(restaurantCredit.limitRate, 0.75);
assert.equal(restaurantCredit.limited, false);
assertNear(restaurantCredit.credit, 60000000 * 9 / 109, 0.001, 'restaurant deemed input tax credit');
const cappedRestaurantCredit = BusinessComplianceMath.calculateDeemedInputTaxCredit({ creditType: 'restaurantIndividual', taxableBase: 100000000, exemptPurchaseAmount: 100000000 });
assert.equal(cappedRestaurantCredit.recognizedPurchaseAmount, 75000000);
assert.equal(cappedRestaurantCredit.limited, true);
const largeRestaurantCredit = BusinessComplianceMath.calculateDeemedInputTaxCredit({ creditType: 'restaurantIndividual', taxableBase: 200000001, exemptPurchaseAmount: 1 });
assert.equal(largeRestaurantCredit.numerator, 8);
assert.equal(largeRestaurantCredit.denominator, 108);
assert.equal(largeRestaurantCredit.limitRate, 0.6);
assert.throws(() => BusinessComplianceMath.calculateDeemedInputTaxCredit({ creditType: 'unknown', taxableBase: 1, exemptPurchaseAmount: 1 }), /unsupported/);

const familyLoanBelowThreshold = FamilyLoanGiftMath.calculateFamilyLoanGiftBenefit({ principal: 200000000, actualAnnualRate: 0, months: 12 });
assert.equal(familyLoanBelowThreshold.appropriateInterest, 9200000);
assert.equal(familyLoanBelowThreshold.taxableGiftBenefit, 0);
const familyLoanTaxable = FamilyLoanGiftMath.calculateFamilyLoanGiftBenefit({ principal: 300000000, actualAnnualRate: 0, months: 24 });
assert.equal(familyLoanTaxable.totalBenefit, 27600000);
assert.equal(familyLoanTaxable.taxableGiftBenefit, 27600000);
assert.equal(familyLoanTaxable.taxableEventCount, 2);
assert.equal(FamilyLoanGiftMath.calculateFamilyLoanGiftBenefit({ principal: 1000000000, actualAnnualRate: 2, months: 12 }).taxableGiftBenefit, 26000000);
assert.throws(() => FamilyLoanGiftMath.calculateFamilyLoanGiftBenefit({ principal: 1, months: 0 }), /months/);

const coffeeGrowthRanking = LifestyleBusinessRankMath.calculateIndustryRanking({ industry: '커피음료점', metric: 'growth' });
assert.equal(coffeeGrowthRanking.rows.length, 16);
assert.equal(coffeeGrowthRanking.source.industries.length, 100);
assert.equal(coffeeGrowthRanking.source.asOf, '2026-08-31');
assert.equal(coffeeGrowthRanking.source.sourceFile, '국세청_사업자현황_100대 생활업종_20260831.csv');
assert.ok(coffeeGrowthRanking.nationalCurrent > 0);
assert.ok(coffeeGrowthRanking.rows[0].growthRate >= coffeeGrowthRanking.rows[1].growthRate);
assert.equal(LifestyleBusinessRankMath.calculateIndustryRanking({ industry: '편의점', metric: 'density' }).rows.length, 16);
assert.throws(() => LifestyleBusinessRankMath.calculateIndustryRanking({ industry: '없는업종', metric: 'growth' }), /unsupported/);

// Report/export labels must follow the loaded snapshot, including a later year.
for (const [asOf, current, previous] of [['2026-08-31', '2026년 8월', '2025년 8월'], ['2027-01-31', '2027년 1월', '2026년 1월']]) {
    const elements = {};
    let submit;
    let shown = false;
    const element = id => elements[id] ||= { value: id === 'lifestyleIndustry' ? '커피음료점' : 'growth', appendChild() {}, addEventListener(type, handler) { submit = handler; } };
    loadScript('scripts/lifestyle-business-ranking.js', {
        document: { getElementById: element, createElement: () => ({}), addEventListener(type, handler) { handler(); } },
        LifestyleBusinessData: coffeeGrowthRanking.source,
        LifestyleBusinessRankMath: { calculateIndustryRanking: () => ({ ...coffeeGrowthRanking, source: { ...coffeeGrowthRanking.source, asOf } }) },
        updateReportHeaders() {}, icon: () => '', showResult() { shown = true; },
        alert(message) { assert.fail(message); }
    });
    submit();
    assert.ok(shown);
    assert.ok(elements.resultTableBody.innerHTML.includes(`${current} 말`));
    assert.ok(elements.formulaContent.innerHTML.includes(`${current} 사업자 수 − ${previous} 사업자 수`));
}

const hundredMillionSalary = SalaryRankMath.estimateSalaryRank(100000000);
assert.equal(hundredMillionSalary.estimatedTopPercent, 7.9);
assert.equal(hundredMillionSalary.lowerPercent, 7);
assert.equal(hundredMillionSalary.upperPercent, 8);
assert.equal(hundredMillionSalary.totalWorkers, 21078535);
assert.equal(SalaryRankMath.estimateSalaryRank(91169675).estimatedTopPercent, 10);
assert.throws(() => SalaryRankMath.estimateSalaryRank(0), /positive/);
const seoulSalaryComparison = SalaryRankMath.compareRegionalSalary({ annualSalary: 50000000, region: '서울' });
assert.equal(seoulSalaryComparison.source.incomeYear, 2024);
assert.equal(seoulSalaryComparison.selected.rank, 1);
assert.equal(seoulSalaryComparison.gapFromRegion, -2530000);
assert.equal(seoulSalaryComparison.nationalAverage, 44870000);
assertNear(seoulSalaryComparison.ratioToRegion, 50000000 / 52530000, 0.000001, 'Seoul salary ratio');
assert.equal(SalaryRankMath.compareRegionalSalary({ annualSalary: 50000000, region: '울산' }).selected.rank, 2);
assert.throws(() => SalaryRankMath.compareRegionalSalary({ annualSalary: 50000000, region: '없는지역' }), /unsupported/);

assert.equal(ComprehensiveIncomeTaxMath.calculateProgressiveTax(
    14000000,
    ComprehensiveIncomeTaxMath.NATIONAL_TAX_BRACKETS
).tax, 840000);
assert.equal(ComprehensiveIncomeTaxMath.calculateProgressiveTax(
    50000000,
    ComprehensiveIncomeTaxMath.NATIONAL_TAX_BRACKETS
).tax, 6240000);
assert.equal(ComprehensiveIncomeTaxMath.calculateProgressiveTax(
    88000000,
    ComprehensiveIncomeTaxMath.NATIONAL_TAX_BRACKETS
).tax, 15360000);
assert.equal(ComprehensiveIncomeTaxMath.calculateProgressiveTax(
    1000000000,
    ComprehensiveIncomeTaxMath.NATIONAL_TAX_BRACKETS
).tax, 384060000);
const comprehensiveIncomeTaxExample = ComprehensiveIncomeTaxMath.calculateComprehensiveIncomeTax({
    businessIncome: 30000000,
    incomeDeduction: 1500000,
    nationalTaxCredits: 70000,
    prepaidNationalTax: 990000,
    prepaidLocalTax: 99000
});
assert.equal(comprehensiveIncomeTaxExample.taxableBase, 28500000);
assert.equal(comprehensiveIncomeTaxExample.nationalCalculatedTax, 3015000);
assert.equal(comprehensiveIncomeTaxExample.determinedNationalTax, 2945000);
assert.equal(comprehensiveIncomeTaxExample.determinedLocalTax, 294500);
assert.equal(comprehensiveIncomeTaxExample.totalBalance, 2150500);
const comprehensiveIncomeTaxRefund = ComprehensiveIncomeTaxMath.calculateComprehensiveIncomeTax({
    businessIncome: 10000000,
    incomeDeduction: 1500000,
    nationalTaxCredits: 70000,
    prepaidNationalTax: 1000000,
    prepaidLocalTax: 100000
});
assert.ok(comprehensiveIncomeTaxRefund.totalBalance < 0);
const limitedIncomeDeduction = ComprehensiveIncomeTaxMath.calculateComprehensiveIncomeTax({
    businessIncome: 1000000,
    incomeDeduction: 2000000
});
assert.equal(limitedIncomeDeduction.recognizedIncomeDeduction, 1000000);
assert.equal(limitedIncomeDeduction.taxableBase, 0);
assert.equal(limitedIncomeDeduction.deductionLimited, true);
assert.throws(() => ComprehensiveIncomeTaxMath.calculateComprehensiveIncomeTax({ businessIncome: -1 }), /non-negative/);

const fourPersonMedianIncome = MedianIncomeMath.calculateMedianIncomeComparison({
    householdSize: 4,
    monthlyIncome: 5000000,
    targetPercent: 120
});
assert.equal(fourPersonMedianIncome.baseAmount, 6494738);
assert.equal(fourPersonMedianIncome.targetAmount, 7793686);
assert.equal(fourPersonMedianIncome.incomePercent, 77);
assert.equal(fourPersonMedianIncome.withinTarget, true);
assert.equal(fourPersonMedianIncome.difference, 2793686);
assert.equal(MedianIncomeMath.calculateMedianIncomeComparison({ householdSize: 1, monthlyIncome: 1923179, targetPercent: 75 }).targetAmount, 1923179);
const nextYearMedianIncome = MedianIncomeMath.calculateMedianIncomeComparison({ year: 2027, householdSize: 4, monthlyIncome: 5000000, targetPercent: 100 });
assert.equal(nextYearMedianIncome.baseAmount, 6929885);
assert.equal(nextYearMedianIncome.source.year, 2027);
assert.throws(() => MedianIncomeMath.calculateMedianIncomeComparison({ year: 2028, householdSize: 4, monthlyIncome: 0, targetPercent: 100 }), /standard year/);
assert.throws(() => MedianIncomeMath.calculateMedianIncomeComparison({ householdSize: 8, monthlyIncome: 0, targetPercent: 100 }), /household size/);

const typicalNetWorth = NetWorthRankMath.calculateNetWorthRank({
    assets: { home: 350000000, savings: 150000000 },
    debts: { mortgage: 100000000 }
});
assert.equal(typicalNetWorth.totalAssets, 500000000);
assert.equal(typicalNetWorth.totalDebts, 100000000);
assert.equal(typicalNetWorth.netWorth, 400000000);
assert.equal(typicalNetWorth.bracketLabel, '4억원 이상 5억원 미만');
assert.equal(typicalNetWorth.topRangeStart, 27.9);
assert.equal(typicalNetWorth.topRangeEnd, 34.1);
assert.equal(typicalNetWorth.debtRatio, 20);

const oneBillionNetWorth = NetWorthRankMath.calculateNetWorthRank({ assets: { total: 1000000000 } });
assert.equal(oneBillionNetWorth.bracketLabel, '10억원 이상');
assert.equal(oneBillionNetWorth.topRangeStart, 0);
assert.equal(oneBillionNetWorth.topRangeEnd, 11.8);

const zeroNetWorth = NetWorthRankMath.calculateNetWorthRank();
assert.equal(zeroNetWorth.netWorth, 0);
assert.equal(zeroNetWorth.bracketLabel, '0원 이상 1억원 미만');
assert.equal(zeroNetWorth.debtRatio, null);

const negativeNetWorth = NetWorthRankMath.calculateNetWorthRank({ assets: { cash: 50000000 }, debts: { loans: 100000000 } });
assert.equal(negativeNetWorth.netWorth, -50000000);
assert.equal(negativeNetWorth.bracketLabel, '-1억원 이상 0원 미만');
assert.throws(() => NetWorthRankMath.calculateNetWorthRank({ assets: { cash: -1 } }), /non-negative/);

const oneHomePropertyTax = PropertyTaxMath.calculateApartmentPropertyTax({
    publicPrice: 600000000,
    oneHouseholdOneHome: true,
    urbanArea: true
});
assert.equal(oneHomePropertyTax.fairMarketRatio, 0.44);
assert.equal(oneHomePropertyTax.taxBase, 264000000);
assert.equal(oneHomePropertyTax.propertyTax, 348000);
assert.equal(oneHomePropertyTax.localEducationTax, 69600);
assert.equal(oneHomePropertyTax.urbanAreaTax, 369600);
assert.equal(oneHomePropertyTax.total, 787200);

const fiveHundredMillionPropertyTax = PropertyTaxMath.calculateApartmentPropertyTax({
    publicPrice: 500000000,
    oneHouseholdOneHome: true,
    urbanArea: true
});
assert.equal(fiveHundredMillionPropertyTax.taxBase, 220000000);
assert.equal(fiveHundredMillionPropertyTax.propertyTax, 260000);
assert.equal(fiveHundredMillionPropertyTax.total, 620000);

const threeBillionPropertyTax = PropertyTaxMath.calculateApartmentPropertyTax({
    publicPrice: 3000000000,
    oneHouseholdOneHome: true,
    urbanArea: true
});
assert.equal(threeBillionPropertyTax.specialRateApplied, false);
assert.equal(threeBillionPropertyTax.taxBase, 1350000000);
assert.equal(threeBillionPropertyTax.propertyTax, 4770000);
assert.equal(threeBillionPropertyTax.total, 7614000);

const generalPropertyTax = PropertyTaxMath.calculateApartmentPropertyTax({
    publicPrice: 600000000,
    oneHouseholdOneHome: false,
    urbanArea: true
});
assert.equal(generalPropertyTax.taxBase, 360000000);
assert.equal(generalPropertyTax.propertyTax, 810000);
assert.equal(generalPropertyTax.total, 1476000);
assert.equal(PropertyTaxMath.calculateApartmentPropertyTax({ publicPrice: 0 }).total, 0);
assert.throws(() => PropertyTaxMath.calculateApartmentPropertyTax({ publicPrice: -1 }), /non-negative/);

const cappedPropertyTax = PropertyTaxMath.calculateApartmentPropertyTax({
    publicPrice: 600000000,
    oneHouseholdOneHome: true,
    urbanArea: false,
    previousTaxBase: 200000000
});
assert.equal(cappedPropertyTax.taxBase, 213200000);
assert.equal(cappedPropertyTax.taxBaseLimitApplied, true);
assert.equal(cappedPropertyTax.propertyTax, 246400);

const generalComprehensiveTax = PropertyTaxMath.calculateComprehensiveHousingTax({
    publicPrice: 1500000000,
    homeCount: 1
});
assert.equal(generalComprehensiveTax.deduction, 900000000);
assert.equal(generalComprehensiveTax.taxBase, 360000000);
assert.equal(generalComprehensiveTax.comprehensiveTax, 1920000);
assert.equal(generalComprehensiveTax.ruralSpecialTax, 384000);
assert.equal(generalComprehensiveTax.total, 2304000);

const oneHomeComprehensiveTax = PropertyTaxMath.calculateComprehensiveHousingTax({
    publicPrice: 1500000000,
    homeCount: 1,
    oneHouseholdOneHome: true,
    age: 65,
    holdingYears: 10
});
assert.equal(oneHomeComprehensiveTax.deduction, 1200000000);
assert.equal(oneHomeComprehensiveTax.combinedCreditRate, 0.7);
assert.equal(oneHomeComprehensiveTax.oneHomeCredit, 630000);
assert.equal(oneHomeComprehensiveTax.comprehensiveTax, 270000);
assert.equal(oneHomeComprehensiveTax.total, 324000);

[
    [2000000000, 480000000, 2760000],
    [3000000000, 1080000000, 8400000],
    [4000000000, 1680000000, 15840000],
    [5000000000, 2280000000, 23640000]
].forEach(([publicPrice, expectedBase, expectedTax]) => {
    const example = PropertyTaxMath.calculateComprehensiveHousingTax({
        publicPrice,
        homeCount: 1,
        oneHouseholdOneHome: true
    });
    assert.equal(example.taxBase, expectedBase);
    assert.equal(example.taxBeforePropertyCredit, expectedTax);
});

const threeHomeComprehensiveTax = PropertyTaxMath.calculateComprehensiveHousingTax({
    publicPrice: 4000000000,
    homeCount: 3
});
assert.equal(threeHomeComprehensiveTax.rateGroup, 'threeOrMore');
assert.equal(threeHomeComprehensiveTax.comprehensiveTax, 22800000);
assert.equal(PropertyTaxMath.calculateComprehensiveHousingTax({ publicPrice: 900000000 }).total, 0);

const burdenCappedComprehensiveTax = PropertyTaxMath.calculateComprehensiveHousingTax({
    publicPrice: 1500000000,
    homeCount: 1,
    currentPropertyTax: 1000000,
    confirmedPropertyTaxCredit: 0,
    previousPropertyTax: 500000,
    previousComprehensiveTax: 500000
});
assert.equal(burdenCappedComprehensiveTax.burdenCap, 1500000);
assert.equal(burdenCappedComprehensiveTax.burdenCapCredit, 1420000);
assert.equal(burdenCappedComprehensiveTax.comprehensiveTax, 500000);

const vatFromSupply = BusinessVehicleTaxMath.calculateVat({ mode: 'supply', amount: 1000000, rounding: 'floor' });
assert.equal(vatFromSupply.vat, 100000);
assert.equal(vatFromSupply.total, 1100000);

const vatFromTotal = BusinessVehicleTaxMath.calculateVat({ mode: 'total', amount: 10000, rounding: 'floor' });
assert.equal(vatFromTotal.supply, 9090);
assert.equal(vatFromTotal.vat, 910);
assert.equal(vatFromTotal.total, 10000);
assert.equal(BusinessVehicleTaxMath.calculateVat({ mode: 'supply', amount: 1, rounding: 'round' }).vat, 0);
assert.equal(BusinessVehicleTaxMath.calculateVat({ mode: 'supply', amount: 1, rounding: 'ceil' }).vat, 1);
assert.equal(BusinessVehicleTaxMath.calculateVat({ mode: 'supply', amount: 0, rounding: 'floor' }).total, 0);
assert.throws(() => BusinessVehicleTaxMath.calculateVat({ mode: 'total', amount: -1 }), /non-negative/);

const businessWithholding = BusinessVehicleTaxMath.calculateBusinessIncomeWithholding(3000000);
assert.equal(businessWithholding.incomeTax, 90000);
assert.equal(businessWithholding.localIncomeTax, 9000);
assert.equal(businessWithholding.totalWithholding, 99000);
assert.equal(businessWithholding.netPayment, 2901000);

const vatExtraBusinessComparison = BusinessVehicleTaxMath.calculateFreelancerBusinessTaxComparison({
    contractAmount: 3000000,
    pricingMode: 'vat-extra',
    expenseSupply: 500000,
    deductibleInputVat: 50000
});
assert.equal(vatExtraBusinessComparison.freelancer.cashAfterExpenses, 2351000);
assert.equal(vatExtraBusinessComparison.business.supply, 3000000);
assert.equal(vatExtraBusinessComparison.business.outputVat, 300000);
assert.equal(vatExtraBusinessComparison.business.invoiceTotal, 3300000);
assert.equal(vatExtraBusinessComparison.business.vatPayable, 250000);
assert.equal(vatExtraBusinessComparison.business.vatRefund, 0);
assert.equal(vatExtraBusinessComparison.business.cashAfterExpenses, 2500000);
assert.equal(vatExtraBusinessComparison.cashDifference, 149000);

const fixedBudgetBusinessComparison = BusinessVehicleTaxMath.calculateFreelancerBusinessTaxComparison({
    contractAmount: 3000000,
    pricingMode: 'fixed-total',
    expenseSupply: 500000,
    deductibleInputVat: 50000
});
assert.equal(fixedBudgetBusinessComparison.business.supply, 2727272);
assert.equal(fixedBudgetBusinessComparison.business.outputVat, 272728);
assert.equal(fixedBudgetBusinessComparison.business.invoiceTotal, 3000000);
assert.equal(fixedBudgetBusinessComparison.business.vatPayable, 222728);
assert.equal(fixedBudgetBusinessComparison.business.cashAfterExpenses, 2227272);
assert.equal(fixedBudgetBusinessComparison.cashDifference, -123728);

const inputVatRefundComparison = BusinessVehicleTaxMath.calculateFreelancerBusinessTaxComparison({
    contractAmount: 1000000,
    pricingMode: 'vat-extra',
    expenseSupply: 2000000,
    deductibleInputVat: 200000
});
assert.equal(inputVatRefundComparison.business.vatPayable, 0);
assert.equal(inputVatRefundComparison.business.vatRefund, 100000);
assert.equal(inputVatRefundComparison.business.cashAfterExpenses, -1000000);

const oneWonBusinessComparison = BusinessVehicleTaxMath.calculateFreelancerBusinessTaxComparison({
    contractAmount: 1,
    pricingMode: 'vat-extra'
});
assert.equal(oneWonBusinessComparison.freelancer.totalWithholding, 0);
assert.equal(oneWonBusinessComparison.business.outputVat, 0);
assert.equal(oneWonBusinessComparison.cashDifference, 0);
assert.throws(() => BusinessVehicleTaxMath.calculateFreelancerBusinessTaxComparison({ contractAmount: 0 }), /greater than zero/);
assert.throws(() => BusinessVehicleTaxMath.calculateFreelancerBusinessTaxComparison({ contractAmount: 1, pricingMode: 'unknown' }), /pricing mode/);
assert.throws(() => BusinessVehicleTaxMath.calculateFreelancerBusinessTaxComparison({ contractAmount: 1, expenseSupply: -1 }), /non-negative/);

const vatTypeComparison = BusinessVehicleTaxMath.calculateSimplifiedGeneralVatComparison({
    annualSalesConsideration: 60000000,
    priorYearSalesConsideration: 60000000,
    industryRate: 0.15,
    eligiblePurchaseConsideration: 22000000,
    generalDeductibleInputVat: 2000000
});
assert.equal(vatTypeComparison.basicEligibility, true);
assert.equal(vatTypeComparison.eligibilityThreshold, 104000000);
assert.equal(vatTypeComparison.general.supply, 54545454);
assert.equal(vatTypeComparison.general.outputVat, 5454546);
assert.equal(vatTypeComparison.general.vatPayable, 3454546);
assert.equal(vatTypeComparison.simplified.baseTax, 900000);
assert.equal(vatTypeComparison.simplified.purchaseCredit, 110000);
assert.equal(vatTypeComparison.simplified.vatPayable, 790000);
assert.equal(vatTypeComparison.cashDifference, 2664546);

const belowPaymentExemption = BusinessVehicleTaxMath.calculateSimplifiedGeneralVatComparison({
    annualSalesConsideration: 47999999,
    priorYearSalesConsideration: 103999999,
    industryRate: 0.3
});
assert.equal(belowPaymentExemption.simplified.paymentExemptionApplies, true);
assert.equal(belowPaymentExemption.simplified.vatPayable, 0);
assert.equal(belowPaymentExemption.basicEligibility, true);

const atPaymentExemptionBoundary = BusinessVehicleTaxMath.calculateSimplifiedGeneralVatComparison({
    annualSalesConsideration: 48000000,
    priorYearSalesConsideration: 104000000,
    industryRate: 0.15
});
assert.equal(atPaymentExemptionBoundary.simplified.paymentExemptionApplies, false);
assert.equal(atPaymentExemptionBoundary.simplified.vatPayable, 720000);

const healthInsuranceComparison = BusinessVehicleTaxMath.calculateSoleProprietorHealthInsuranceComparison({
    annualRegionalAssessedIncome: 36000000,
    regionalPropertyAmount: 200000000,
    ownerMonthlyRemuneration: 3000000,
    employeeMonthlySalary: 2500000
});
assert.equal(healthInsuranceComparison.regional.adjustedPropertyAmount, 100000000);
assert.equal(healthInsuranceComparison.regional.propertyPoints, 439);
assert.equal(healthInsuranceComparison.regional.healthPremium, 308548);
assert.equal(healthInsuranceComparison.regional.longTermCarePremium, 40544);
assert.equal(healthInsuranceComparison.regional.totalPremium, 349092);
assert.equal(healthInsuranceComparison.ownerWorkplace.totalPremium, 244044);
assert.equal(healthInsuranceComparison.employee.withholding, 101685);
assert.equal(healthInsuranceComparison.employee.employerContribution, 101685);
assert.equal(healthInsuranceComparison.businessMonthlyOutflow, 345729);
assert.equal(healthInsuranceComparison.householdMonthlyDifference, -105048);

const healthInsuranceMinimum = BusinessVehicleTaxMath.calculateSoleProprietorHealthInsuranceComparison({
    annualRegionalAssessedIncome: 0,
    regionalPropertyAmount: 100000000,
    ownerMonthlyRemuneration: 0,
    ownerAnnualOtherAssessedIncome: 20000000,
    employeeMonthlySalary: 1000000
});
assert.equal(healthInsuranceMinimum.regional.adjustedPropertyAmount, 0);
assert.equal(healthInsuranceMinimum.regional.propertyPoints, 0);
assert.equal(healthInsuranceMinimum.regional.healthPremium, 20160);
assert.equal(healthInsuranceMinimum.ownerWorkplace.appliedMonthlyRemuneration, 1000000);
assert.equal(healthInsuranceMinimum.ownerWorkplace.employeeSalaryFloorApplied, true);
assert.equal(healthInsuranceMinimum.ownerWorkplace.otherIncomeHealthPremium, 0);
assert.equal(BusinessVehicleTaxMath.getRegionalPropertyPoints(0), 0);
assert.equal(BusinessVehicleTaxMath.getRegionalPropertyPoints(4500000), 22);
assert.equal(BusinessVehicleTaxMath.getRegionalPropertyPoints(4500001), 44);

const healthInsuranceMaximum = BusinessVehicleTaxMath.calculateSoleProprietorHealthInsuranceComparison({
    annualRegionalAssessedIncome: 10000000000,
    regionalPropertyAmount: 10000000000,
    ownerMonthlyRemuneration: 1000000000,
    ownerAnnualOtherAssessedIncome: 1000000000,
    employeeMonthlySalary: 1000000000,
    remainingFamilyRegionalPremium: 150000
});
assert.equal(healthInsuranceMaximum.regional.healthPremium, 4591740);
assert.equal(healthInsuranceMaximum.ownerWorkplace.salaryHealthPremium, 9183480);
assert.equal(healthInsuranceMaximum.ownerWorkplace.otherIncomeHealthPremium, 4591740);
assert.equal(healthInsuranceMaximum.remainingFamilyRegionalPremium, 150000);
assert.throws(() => BusinessVehicleTaxMath.calculateSoleProprietorHealthInsuranceComparison({
    annualRegionalAssessedIncome: 0,
    ownerMonthlyRemuneration: 0,
    employeeMonthlySalary: 0
}), /greater than zero/);
assert.throws(() => BusinessVehicleTaxMath.calculateSoleProprietorHealthInsuranceComparison({
    annualRegionalAssessedIncome: -1,
    ownerMonthlyRemuneration: 0,
    employeeMonthlySalary: 1000000
}), /non-negative/);

assert.equal(
    BusinessVehicleTaxMath.calculateProgressiveTax(20000000, BusinessVehicleTaxMath.SOLE_CORPORATION_RULES_2026.personalIncomeTaxBrackets),
    1740000
);
assert.equal(BusinessVehicleTaxMath.calculateEarnedIncomeDeduction(5000000), 3500000);
assert.equal(BusinessVehicleTaxMath.calculateEarnedIncomeDeduction(60000000), 12750000);
assert.equal(BusinessVehicleTaxMath.calculateEarnedIncomeDeduction(500000000), 20000000);

const soleCorporationComparison = BusinessVehicleTaxMath.calculateSoleProprietorCorporationComparison({
    annualRevenue: 200000000,
    businessExpenses: 80000000,
    otherComprehensiveIncome: 0,
    personalDeductions: 15000000,
    soleProprietorInsurance: 8000000,
    representativeSalary: 60000000,
    corporationAdminCost: 5000000,
    employerSocialInsurance: 6000000,
    employeeSocialInsurance: 6000000
});
assert.equal(soleCorporationComparison.businessProfit, 120000000);
assert.equal(soleCorporationComparison.sole.taxBase, 97000000);
assert.equal(soleCorporationComparison.sole.incomeTax, 18510000);
assert.equal(soleCorporationComparison.sole.localIncomeTax, 1851000);
assert.equal(soleCorporationComparison.sole.availableCash, 91639000);
assert.equal(soleCorporationComparison.corporation.taxBase, 49000000);
assert.equal(soleCorporationComparison.corporation.incomeTax, 4900000);
assert.equal(soleCorporationComparison.corporation.localIncomeTax, 490000);
assert.equal(soleCorporationComparison.owner.earnedIncomeDeduction, 12750000);
assert.equal(soleCorporationComparison.owner.taxBase, 26250000);
assert.equal(soleCorporationComparison.owner.incomeTax, 2677500);
assert.equal(soleCorporationComparison.owner.localIncomeTax, 267750);
assert.equal(soleCorporationComparison.corporation.retainedEarnings, 43610000);
assert.equal(soleCorporationComparison.corporateEconomicValue, 94664750);
assert.equal(soleCorporationComparison.economicValueDifference, 3025750);
assert.equal(soleCorporationComparison.comparisonFinal, true);
assert.ok(soleCorporationComparison.breakEvenBusinessProfit !== null);

const confirmedDividendComparison = BusinessVehicleTaxMath.calculateSoleProprietorCorporationComparison({
    annualRevenue: 200000000,
    businessExpenses: 80000000,
    personalDeductions: 15000000,
    soleProprietorInsurance: 8000000,
    representativeSalary: 60000000,
    corporationAdminCost: 5000000,
    employerSocialInsurance: 6000000,
    employeeSocialInsurance: 6000000,
    plannedDividend: 10000000,
    dividendFinalTaxConfirmed: true
});
assert.equal(confirmedDividendComparison.owner.dividendIncomeTax, 1400000);
assert.equal(confirmedDividendComparison.owner.dividendLocalIncomeTax, 140000);
assert.equal(confirmedDividendComparison.corporation.retainedEarnings, 33610000);
assert.equal(confirmedDividendComparison.comparisonFinal, true);

const provisionalDividendComparison = BusinessVehicleTaxMath.calculateSoleProprietorCorporationComparison({
    annualRevenue: 100000000,
    businessExpenses: 20000000,
    representativeSalary: 30000000,
    plannedDividend: 10000000
});
assert.equal(provisionalDividendComparison.comparisonFinal, false);
assert.throws(() => BusinessVehicleTaxMath.calculateSoleProprietorCorporationComparison({
    annualRevenue: 200000000,
    businessExpenses: 0,
    plannedDividend: 20000001,
    dividendFinalTaxConfirmed: true
}), /financial income threshold/);
assert.throws(() => BusinessVehicleTaxMath.calculateSoleProprietorCorporationComparison({
    annualRevenue: 10000000,
    businessExpenses: 0,
    representativeSalary: 10000000,
    plannedDividend: 1
}), /plannedDividend/);
const zeroSoleCorporationComparison = BusinessVehicleTaxMath.calculateSoleProprietorCorporationComparison({
    annualRevenue: 0,
    businessExpenses: 0
});
assert.equal(zeroSoleCorporationComparison.sole.totalTax, 0);
assert.equal(zeroSoleCorporationComparison.corporateEconomicValue, 0);
const corporateLossComparison = BusinessVehicleTaxMath.calculateSoleProprietorCorporationComparison({
    annualRevenue: 10000000,
    businessExpenses: 0,
    representativeSalary: 20000000
});
assert.equal(corporateLossComparison.corporation.taxBase, 0);
assert.equal(corporateLossComparison.corporation.retainedEarnings, -10000000);
assert.equal(corporateLossComparison.corporateEconomicValue, 9224500);
assert.throws(() => BusinessVehicleTaxMath.calculateSoleProprietorCorporationComparison({
    annualRevenue: 1000000,
    businessExpenses: 1000001
}), /cannot exceed/);
assert.equal(atPaymentExemptionBoundary.basicEligibility, false);

const specialBusinessThreshold = BusinessVehicleTaxMath.calculateSimplifiedGeneralVatComparison({
    annualSalesConsideration: 50000000,
    priorYearSalesConsideration: 48000000,
    industryRate: 0.4,
    specialEligibilityBusiness: true
});
assert.equal(specialBusinessThreshold.eligibilityThreshold, 48000000);
assert.equal(specialBusinessThreshold.basicEligibility, false);

const generalRefundComparison = BusinessVehicleTaxMath.calculateSimplifiedGeneralVatComparison({
    annualSalesConsideration: 11000000,
    priorYearSalesConsideration: 0,
    industryRate: 0.2,
    eligiblePurchaseConsideration: 22000000,
    generalDeductibleInputVat: 2000000
});
assert.equal(generalRefundComparison.general.vatRefund, 1000000);
assert.equal(generalRefundComparison.simplified.vatRefund, 0);
assert.equal(generalRefundComparison.simplified.vatPayable, 0);

const zeroVatTypeComparison = BusinessVehicleTaxMath.calculateSimplifiedGeneralVatComparison({
    annualSalesConsideration: 0,
    priorYearSalesConsideration: 0,
    industryRate: 0.15
});
assert.equal(zeroVatTypeComparison.general.vatPayable, 0);
assert.equal(zeroVatTypeComparison.simplified.vatPayable, 0);
assert.throws(() => BusinessVehicleTaxMath.calculateSimplifiedGeneralVatComparison({ annualSalesConsideration: -1, priorYearSalesConsideration: 0, industryRate: 0.15 }), /non-negative/);
assert.throws(() => BusinessVehicleTaxMath.calculateSimplifiedGeneralVatComparison({ annualSalesConsideration: 1, priorYearSalesConsideration: 0, industryRate: 0.1 }), /industry rate/);
assert.throws(() => BusinessVehicleTaxMath.calculateSimplifiedGeneralVatComparison({ annualSalesConsideration: 1, priorYearSalesConsideration: 0, industryRate: 0.15, eligiblePurchaseConsideration: 10, generalDeductibleInputVat: 11 }), /cannot exceed/);

const vehicleAcquisition = BusinessVehicleTaxMath.calculateVehicleAcquisition({
    purchasePrice: 30000000,
    taxBase: 30000000,
    vehicleType: 'non-business-passenger',
    registrationCosts: 50000,
    otherCosts: 150000
});
assert.equal(vehicleAcquisition.acquisitionTax, 2100000);
assert.equal(vehicleAcquisition.userEnteredCosts, 200000);
assert.equal(vehicleAcquisition.estimatedPurchaseTotal, 32300000);
assert.equal(BusinessVehicleTaxMath.calculateVehicleAcquisition({ purchasePrice: 1, taxBase: 1, vehicleType: 'light-vehicle' }).acquisitionTax, 0);
assert.equal(BusinessVehicleTaxMath.calculateVehicleAcquisition({ purchasePrice: 1000000, taxBase: 1000000, vehicleType: 'light-vehicle' }).acquisitionTax, 40000);
assert.equal(BusinessVehicleTaxMath.calculateVehicleAcquisition({ purchasePrice: 1000000, taxBase: 1000000, vehicleType: 'other-non-business' }).acquisitionTax, 50000);
assert.equal(BusinessVehicleTaxMath.calculateVehicleAcquisition({ purchasePrice: 1000000, taxBase: 1000000, vehicleType: 'business' }).acquisitionTax, 40000);
assert.equal(BusinessVehicleTaxMath.calculateVehicleAcquisition({ purchasePrice: 1000000, taxBase: 1000000, vehicleType: 'small-motorcycle' }).acquisitionTax, 20000);
assert.equal(BusinessVehicleTaxMath.calculateVehicleAcquisition({ purchasePrice: 1000000, taxBase: 1000000, vehicleType: 'other-vehicle' }).acquisitionTax, 20000);
assert.equal(BusinessVehicleTaxMath.truncateLocalTax(12349), 12340);

const twoChildCappedPassenger = BusinessVehicleTaxMath.calculateVehicleAcquisition({
    purchasePrice: 30000000,
    taxBase: 30000000,
    vehicleType: 'non-business-passenger',
    under18ChildCount: 2,
    multiChildVehicleCategory: 'other-passenger',
    multiChildEligibilityConfirmed: true
});
assert.equal(twoChildCappedPassenger.acquisitionTax, 2100000);
assert.equal(twoChildCappedPassenger.multiChildReduction, 700000);
assert.equal(twoChildCappedPassenger.payableAcquisitionTax, 1400000);
assert.equal(twoChildCappedPassenger.estimatedPurchaseTotal, 31400000);
assert.equal(twoChildCappedPassenger.multiChild.rule, 'two-children-700000-cap');

const twoChildHalfReduction = BusinessVehicleTaxMath.calculateMultiChildVehicleReduction({
    acquisitionTax: 2100000,
    under18ChildCount: 2,
    vehicleCategory: 'passenger-7-10',
    eligibilityConfirmed: true
});
assert.equal(twoChildHalfReduction.reduction, 1050000);
assert.equal(twoChildHalfReduction.payableAcquisitionTax, 1050000);

const twoChildRoundingBoundary = BusinessVehicleTaxMath.calculateMultiChildVehicleReduction({
    acquisitionTax: 40010,
    under18ChildCount: 2,
    vehicleCategory: 'van-up-to-15',
    eligibilityConfirmed: true
});
assert.equal(twoChildRoundingBoundary.payableAcquisitionTax, 20000);
assert.equal(twoChildRoundingBoundary.reduction, 20010);

const threeChildCappedPassenger = BusinessVehicleTaxMath.calculateMultiChildVehicleReduction({
    acquisitionTax: 2100000,
    under18ChildCount: 3,
    vehicleCategory: 'other-passenger',
    eligibilityConfirmed: true
});
assert.equal(threeChildCappedPassenger.reduction, 1400000);
assert.equal(threeChildCappedPassenger.payableAcquisitionTax, 700000);

const threeChildExempt = BusinessVehicleTaxMath.calculateMultiChildVehicleReduction({
    acquisitionTax: 2000000,
    under18ChildCount: 3,
    vehicleCategory: 'truck-up-to-1-ton',
    eligibilityConfirmed: true
});
assert.equal(threeChildExempt.reduction, 2000000);
assert.equal(threeChildExempt.payableAcquisitionTax, 0);

const threeChildMinimumTax = BusinessVehicleTaxMath.calculateMultiChildVehicleReduction({
    acquisitionTax: 2100000,
    under18ChildCount: 3,
    vehicleCategory: 'passenger-7-10',
    eligibilityConfirmed: true
});
assert.equal(threeChildMinimumTax.reduction, 1785000);
assert.equal(threeChildMinimumTax.payableAcquisitionTax, 315000);
assert.equal(threeChildMinimumTax.rule, 'three-plus-85-percent-minimum-tax');

const unconfirmedMultiChild = BusinessVehicleTaxMath.calculateMultiChildVehicleReduction({
    acquisitionTax: 2100000,
    under18ChildCount: 3,
    vehicleCategory: 'passenger-7-10',
    eligibilityConfirmed: false
});
assert.equal(unconfirmedMultiChild.reduction, 0);
assert.equal(unconfirmedMultiChild.payableAcquisitionTax, 2100000);

const ineligibleMultiChildVehicle = BusinessVehicleTaxMath.calculateMultiChildVehicleReduction({
    acquisitionTax: 2100000,
    under18ChildCount: 3,
    vehicleCategory: 'ineligible',
    eligibilityConfirmed: true
});
assert.equal(ineligibleMultiChildVehicle.reduction, 0);
assert.throws(() => BusinessVehicleTaxMath.calculateMultiChildVehicleReduction({
    acquisitionTax: 1,
    under18ChildCount: -1
}), /non-negative integer/);

let acquisitionSubmitHandler;
let focusedAcquisitionControl = null;
function acquisitionControl(id, properties) {
    return {
        ...properties,
        attributes: {},
        listeners: {},
        setAttribute(name, value) { this.attributes[name] = value; },
        removeAttribute(name) { delete this.attributes[name]; },
        addEventListener(event, handler) { this.listeners[event] = handler; },
        focus() { focusedAcquisitionControl = id; }
    };
}
const acquisitionUiElements = {
    vehicleAcquisitionCalculatorForm: { addEventListener: (_event, handler) => { acquisitionSubmitHandler = handler; } },
    vehiclePurchasePrice: acquisitionControl('vehiclePurchasePrice', { value: '30,000,000' }),
    vehicleTaxBase: acquisitionControl('vehicleTaxBase', { value: '30,000,000', disabled: false }),
    vehicleTaxBaseSame: acquisitionControl('vehicleTaxBaseSame', { checked: true }),
    vehicleAcquisitionType: acquisitionControl('vehicleAcquisitionType', { value: 'non-business-passenger', selectedOptions: [{ textContent: '비영업용 승용자동차 (7%)' }] }),
    under18ChildCount: acquisitionControl('under18ChildCount', { value: '2', selectedOptions: [{ textContent: '2명' }] }),
    multiChildVehicleCategory: acquisitionControl('multiChildVehicleCategory', { value: 'other-passenger' }),
    multiChildEligibility: acquisitionControl('multiChildEligibility', { value: 'confirmed' }),
    vehicleRegistrationCosts: { value: '0' },
    vehicleOtherCosts: { value: '0' },
    resultTableBody: { innerHTML: '' },
    formulaContent: { innerHTML: '' },
    multiChildValidationMessage: { textContent: '', hidden: true }
};
const acquisitionDocument = {
    getElementById: id => acquisitionUiElements[id] || null,
    addEventListener: (event, handler) => { if (event === 'DOMContentLoaded') handler(); }
};
loadScript('scripts/business-vehicle-tax-calculators.js', {
    window: { BusinessVehicleTaxMath },
    document: acquisitionDocument,
    getMoneyValue: id => Number(acquisitionUiElements[id].value.replaceAll(',', '')),
    formatMoneyValue: value => Number(String(value).replaceAll(',', '')).toLocaleString(),
    icon: () => '',
    showResult: () => {},
    updateReportHeaders: () => {},
    alert: message => { throw new Error(message); }
});
assert.equal(typeof acquisitionSubmitHandler, 'function');
acquisitionSubmitHandler({ preventDefault: () => {} });
assert.match(acquisitionUiElements.resultTableBody.innerHTML, /다자녀 감면 \(2명\)/);
assert.match(acquisitionUiElements.resultTableBody.innerHTML, /\(-\) 700,000 원/);
assert.match(acquisitionUiElements.resultTableBody.innerHTML, /1,400,000 원/);
assert.match(acquisitionUiElements.formulaContent.innerHTML, /2자녀 일반 승용차 최대 70만원 공제/);
assert.equal(acquisitionUiElements.vehicleTaxBase.disabled, true);
assert.equal(acquisitionUiElements.vehicleTaxBase.attributes['aria-disabled'], 'true');

acquisitionUiElements.vehiclePurchasePrice.value = '32,000,000';
acquisitionUiElements.vehiclePurchasePrice.listeners.input();
assert.equal(acquisitionUiElements.vehicleTaxBase.value, '32,000,000');

acquisitionUiElements.vehicleTaxBaseSame.checked = false;
acquisitionUiElements.vehicleTaxBaseSame.listeners.change();
assert.equal(acquisitionUiElements.vehicleTaxBase.disabled, false);
assert.equal(focusedAcquisitionControl, 'vehicleTaxBase');
acquisitionUiElements.vehicleTaxBase.value = '31,000,000';
acquisitionUiElements.vehiclePurchasePrice.value = '33,000,000';
acquisitionUiElements.vehiclePurchasePrice.listeners.input();
assert.equal(acquisitionUiElements.vehicleTaxBase.value, '31,000,000');

acquisitionUiElements.vehiclePurchasePrice.value = '30,000,000';
acquisitionUiElements.vehicleTaxBaseSame.checked = true;
acquisitionUiElements.vehicleTaxBaseSame.listeners.change();
assert.equal(acquisitionUiElements.vehicleTaxBase.value, '30,000,000');
assert.equal(acquisitionUiElements.vehicleTaxBase.disabled, true);

acquisitionUiElements.resultTableBody.innerHTML = '';
acquisitionUiElements.multiChildVehicleCategory.value = 'ineligible';
acquisitionSubmitHandler({ preventDefault: () => {} });
assert.equal(acquisitionUiElements.resultTableBody.innerHTML, '');
assert.equal(acquisitionUiElements.multiChildValidationMessage.hidden, false);
assert.match(acquisitionUiElements.multiChildValidationMessage.textContent, /대상 차량을 확인해 차량 구분을 선택/);
assert.equal(acquisitionUiElements.multiChildVehicleCategory.attributes['aria-invalid'], 'true');
assert.equal(focusedAcquisitionControl, 'multiChildVehicleCategory');

acquisitionUiElements.multiChildVehicleCategory.value = 'other-passenger';
acquisitionUiElements.under18ChildCount.value = '1';
acquisitionSubmitHandler({ preventDefault: () => {} });
assert.match(acquisitionUiElements.multiChildValidationMessage.textContent, /자녀 수를 2명 이상/);
assert.equal(focusedAcquisitionControl, 'under18ChildCount');

let comparisonSubmitHandler;
let focusedComparisonControl = null;
function comparisonControl(id, properties) {
    return {
        ...properties,
        attributes: {},
        listeners: {},
        setAttribute(name, value) { this.attributes[name] = value; },
        removeAttribute(name) { delete this.attributes[name]; },
        addEventListener(event, handler) { this.listeners[event] = handler; },
        focus() { focusedComparisonControl = id; }
    };
}
const comparisonUiElements = {
    freelancerBusinessComparisonForm: { addEventListener: (_event, handler) => { comparisonSubmitHandler = handler; } },
    comparisonContractAmount: comparisonControl('comparisonContractAmount', { value: '3,000,000' }),
    comparisonPricingMode: comparisonControl('comparisonPricingMode', { value: 'vat-extra', selectedOptions: [{ textContent: '같은 용역대가·부가세 별도' }] }),
    comparisonExpenseSupply: comparisonControl('comparisonExpenseSupply', { value: '500,000' }),
    comparisonInputVat: comparisonControl('comparisonInputVat', { value: '50,000' }),
    comparisonWithholdingType: comparisonControl('comparisonWithholdingType', { value: 'unknown' }),
    comparisonVatType: comparisonControl('comparisonVatType', { value: 'unknown' }),
    comparisonValidationMessage: { textContent: '', hidden: true },
    comparisonPricingHelp: { textContent: '' },
    resultTableBody: { innerHTML: '' },
    formulaContent: { innerHTML: '' }
};
const comparisonDocument = {
    getElementById: id => comparisonUiElements[id] || null,
    addEventListener: (event, handler) => { if (event === 'DOMContentLoaded') handler(); }
};
loadScript('scripts/business-vehicle-tax-calculators.js', {
    window: { BusinessVehicleTaxMath },
    document: comparisonDocument,
    getMoneyValue: id => Number(comparisonUiElements[id].value.replaceAll(',', '')),
    icon: () => '',
    showResult: () => {},
    updateReportHeaders: () => {},
    alert: message => { throw new Error(message); }
});
assert.equal(typeof comparisonSubmitHandler, 'function');
assert.match(comparisonUiElements.comparisonPricingHelp.textContent, /부가세 10%를 거래처 지급액에 더합니다/);
comparisonSubmitHandler({ preventDefault: () => {} });
assert.equal(comparisonUiElements.resultTableBody.innerHTML, '');
assert.equal(focusedComparisonControl, 'comparisonWithholdingType');
assert.match(comparisonUiElements.comparisonValidationMessage.textContent, /3.3% 원천징수 대상/);

comparisonUiElements.comparisonWithholdingType.value = 'confirmed';
comparisonUiElements.comparisonVatType.value = 'confirmed';
comparisonSubmitHandler({ preventDefault: () => {} });
assert.match(comparisonUiElements.resultTableBody.innerHTML, /2,351,000 원/);
assert.match(comparisonUiElements.resultTableBody.innerHTML, /2,500,000 원/);
assert.match(comparisonUiElements.resultTableBody.innerHTML, /149,000 원/);
assert.match(comparisonUiElements.formulaContent.innerHTML, /최종 절세액이 아니라 종합소득세 정산 전 현금흐름 차이/);

comparisonUiElements.comparisonPricingMode.value = 'fixed-total';
comparisonUiElements.comparisonPricingMode.selectedOptions = [{ textContent: '거래처 총예산 고정·부가세 포함' }];
comparisonUiElements.comparisonPricingMode.listeners.change();
assert.match(comparisonUiElements.comparisonPricingHelp.textContent, /110분의 100/);
comparisonSubmitHandler({ preventDefault: () => {} });
assert.match(comparisonUiElements.resultTableBody.innerHTML, /2,227,272 원/);
assert.match(comparisonUiElements.resultTableBody.innerHTML, /123,728 원/);

let vatTypeComparisonSubmitHandler;
let focusedVatTypeControl = null;
const vatTypeAlerts = [];
function vatTypeControl(id, properties) {
    return {
        ...properties,
        attributes: {},
        listeners: {},
        setAttribute(name, value) { this.attributes[name] = value; },
        removeAttribute(name) { delete this.attributes[name]; },
        addEventListener(event, handler) { this.listeners[event] = handler; },
        focus() { focusedVatTypeControl = id; }
    };
}
const vatTypeUiElements = {
    simplifiedGeneralVatForm: { addEventListener: (_event, handler) => { vatTypeComparisonSubmitHandler = handler; } },
    vatComparisonAnnualSales: vatTypeControl('vatComparisonAnnualSales', { value: '60,000,000' }),
    vatComparisonPriorYearSales: vatTypeControl('vatComparisonPriorYearSales', { value: '60,000,000' }),
    vatComparisonIndustryRate: vatTypeControl('vatComparisonIndustryRate', { value: '0.15', selectedOptions: [{ textContent: '음식점업 (15%)' }] }),
    vatComparisonPurchases: vatTypeControl('vatComparisonPurchases', { value: '22,000,000' }),
    vatComparisonInputVat: vatTypeControl('vatComparisonInputVat', { value: '2,000,000' }),
    vatComparisonSpecialBusiness: vatTypeControl('vatComparisonSpecialBusiness', { value: 'no' }),
    vatComparisonExclusionCheck: vatTypeControl('vatComparisonExclusionCheck', { value: 'unknown' }),
    vatComparisonCustomerType: vatTypeControl('vatComparisonCustomerType', { value: 'b2c' }),
    vatComparisonCurrentType: vatTypeControl('vatComparisonCurrentType', { value: 'simplified', selectedOptions: [{ textContent: '간이과세자' }] }),
    vatComparisonValidationMessage: { textContent: '', hidden: true },
    resultTableBody: { innerHTML: '' },
    formulaContent: { innerHTML: '' }
};
const vatTypeDocument = {
    getElementById: id => vatTypeUiElements[id] || null,
    addEventListener: (event, handler) => { if (event === 'DOMContentLoaded') handler(); }
};
loadScript('scripts/business-vehicle-tax-calculators.js', {
    window: { BusinessVehicleTaxMath },
    document: vatTypeDocument,
    getMoneyValue: id => Number(vatTypeUiElements[id].value.replaceAll(',', '')),
    icon: () => '',
    showResult: () => {},
    updateReportHeaders: () => {},
    alert: message => { vatTypeAlerts.push(message); }
});
assert.equal(typeof vatTypeComparisonSubmitHandler, 'function');
vatTypeComparisonSubmitHandler({ preventDefault: () => {} });
assert.equal(vatTypeUiElements.resultTableBody.innerHTML, '');
assert.equal(focusedVatTypeControl, 'vatComparisonExclusionCheck');
assert.match(vatTypeUiElements.vatComparisonValidationMessage.textContent, /적용 배제 업종·사업장/);

vatTypeUiElements.vatComparisonExclusionCheck.value = 'confirmed';
vatTypeComparisonSubmitHandler({ preventDefault: () => {} });
assert.match(vatTypeUiElements.resultTableBody.innerHTML, /3,454,546 원/);
assert.match(vatTypeUiElements.resultTableBody.innerHTML, /790,000 원/);
assert.match(vatTypeUiElements.resultTableBody.innerHTML, /2,664,546 원/);
assert.match(vatTypeUiElements.formulaContent.innerHTML, /종합소득세/);

vatTypeUiElements.vatComparisonAnnualSales.value = '47,999,999';
vatTypeComparisonSubmitHandler({ preventDefault: () => {} });
assert.match(vatTypeUiElements.resultTableBody.innerHTML, /납부의무 면제/);
vatTypeUiElements.vatComparisonAnnualSales.value = '0';
vatTypeComparisonSubmitHandler({ preventDefault: () => {} });
assert.match(vatTypeAlerts.at(-1), /연간 공급대가/);

assert.equal(BusinessVehicleTaxMath.calculateVehicleAge(2026, 2024, 'first', 'first'), 3);
assert.equal(BusinessVehicleTaxMath.calculateVehicleAge(2026, 2024, 'second', 'first'), 2);
assert.equal(BusinessVehicleTaxMath.calculateVehicleAge(2026, 2024, 'second', 'second'), 3);
assert.equal(BusinessVehicleTaxMath.getAgeReductionRate(3), 0.05);
assert.equal(BusinessVehicleTaxMath.getAgeReductionRate(20), 0.5);
assert.equal(BusinessVehicleTaxMath.getPassengerRatePerCc('non-business', 1000), 80);
assert.equal(BusinessVehicleTaxMath.getPassengerRatePerCc('non-business', 1001), 140);
assert.equal(BusinessVehicleTaxMath.getPassengerRatePerCc('non-business', 1600), 140);
assert.equal(BusinessVehicleTaxMath.getPassengerRatePerCc('non-business', 1601), 200);
assert.equal(BusinessVehicleTaxMath.getPassengerRatePerCc('business', 1600), 18);
assert.equal(BusinessVehicleTaxMath.getPassengerRatePerCc('business', 1601), 19);
assert.equal(BusinessVehicleTaxMath.getPassengerRatePerCc('business', 2500), 19);
assert.equal(BusinessVehicleTaxMath.getPassengerRatePerCc('business', 2501), 24);

const annualVehicleTax = BusinessVehicleTaxMath.calculateVehicleAnnualTax({
    taxYear: 2026,
    vehicleKind: 'engine',
    usage: 'non-business',
    displacement: 1998,
    baseYear: 2026,
    baseHalf: 'first',
    prepaymentTiming: 'none'
});
assert.equal(annualVehicleTax.annualVehicleTax, 399600);
assert.equal(annualVehicleTax.localEducationTax, 119880);
assert.equal(annualVehicleTax.totalTax, 519480);

const agedVehicleTax = BusinessVehicleTaxMath.calculateVehicleAnnualTax({
    taxYear: 2026,
    vehicleKind: 'engine',
    usage: 'non-business',
    displacement: 1600,
    baseYear: 2024,
    baseHalf: 'second',
    prepaymentTiming: 'none'
});
assert.equal(agedVehicleTax.firstHalfReductionRate, 0);
assert.equal(agedVehicleTax.secondHalfReductionRate, 0.05);
assert.equal(agedVehicleTax.annualVehicleTax, 218400);

const januaryPrepayment = BusinessVehicleTaxMath.calculateVehicleAnnualTax({
    taxYear: 2026,
    vehicleKind: 'other',
    usage: 'non-business',
    displacement: 0,
    baseYear: 2026,
    baseHalf: 'first',
    prepaymentTiming: 'january'
});
assert.equal(januaryPrepayment.prepaymentDiscount, 4570);
assert.equal(januaryPrepayment.vehicleTaxAfterDiscount, 95430);
assert.equal(januaryPrepayment.localEducationTax, 28620);

const businessPassenger = BusinessVehicleTaxMath.calculateVehicleAnnualTax({
    taxYear: 2026,
    vehicleKind: 'engine',
    usage: 'business',
    displacement: 2501,
    baseYear: 2010,
    baseHalf: 'first',
    prepaymentTiming: 'none'
});
assert.equal(businessPassenger.annualVehicleTax, 60020);
assert.equal(businessPassenger.localEducationTax, 0);
assert.throws(() => BusinessVehicleTaxMath.calculateVehicleAnnualTax({ taxYear: 2027 }), /2026/);

assert.equal(InvestmentTaxMath.progressiveIncomeTax(100000000), 19560000);

const overseasStock = InvestmentTaxMath.calculateOverseasStockTax({
    proceeds: 80000000,
    acquisitionCost: 60000000,
    expenses: 1000000,
    otherStockIncome: -2000000,
    deductionAlreadyUsed: 0
});
assert.equal(overseasStock.netGain, 17000000);
assert.equal(overseasStock.taxableBase, 14500000);
assert.equal(overseasStock.totalTax, 3190000);

const securitiesTax = InvestmentTaxMath.calculateSecuritiesTransactionTax({
    saleAmount: 50000000,
    market: 'kospi',
    fees: 10000
});
assert.equal(securitiesTax.transactionTax, 25000);
assert.equal(securitiesTax.agricultureTax, 75000);
assert.equal(securitiesTax.totalTax, 100000);

const financialIncomeTax = InvestmentTaxMath.calculateFinancialIncomeTax({
    interest: 15000000,
    eligibleDividend: 10000000,
    otherDividend: 0,
    privateLoanInterest: 0,
    otherComprehensiveIncome: 50000000,
    deductions: 10000000,
    prepaidNationalTax: 3500000
});
assert.equal(financialIncomeTax.exceedsThreshold, true);
assert.equal(financialIncomeTax.grossUp, 500000);
assert.equal(financialIncomeTax.comparisonTaxA, 8365000);
assert.equal(financialIncomeTax.comparisonTaxB, 8240000);
assert.equal(financialIncomeTax.dividendTaxCredit, 125000);
assert.equal(financialIncomeTax.nationalTax, 8240000);

const retirementIncomeTax = InvestmentTaxMath.calculateRetirementIncomeTax({
    retirementPay: 100000000,
    nonTaxableIncome: 0,
    serviceYears: 20,
    prepaidNationalTax: 0
});
assert.equal(retirementIncomeTax.serviceYearsDeduction, 40000000);
assert.equal(retirementIncomeTax.convertedSalary, 36000000);
assert.equal(retirementIncomeTax.convertedSalaryDeduction, 24800000);
assert.equal(retirementIncomeTax.taxBase, 11200000);
assertNear(retirementIncomeTax.totalTax, 1232000, 0.01, '퇴직소득세 합계');

const privatePensionTax = InvestmentTaxMath.calculatePensionIncomeTax({
    mode: 'private-pension',
    amount: 12000000,
    age: 65,
    lifetime: false
});
assert.equal(privatePensionTax.nationalTax, 600000);
assert.equal(privatePensionTax.totalTax, 660000);

const deferredPensionTax = InvestmentTaxMath.calculatePensionIncomeTax({
    mode: 'deferred-retirement',
    amount: 10000000,
    lumpSumEquivalentTax: 1000000,
    pensionYear: 21
});
assert.equal(deferredPensionTax.reductionFactor, 0.5);
assert.equal(deferredPensionTax.totalTax, 550000);

const averageCost = InvestmentTaxMath.calculateAverageCost({
    lots: [
        { price: 50000, quantity: 10, fee: 0 },
        { price: 45000, quantity: 20, fee: 0 }
    ],
    currentPrice: 50000
});
assert.equal(averageCost.totalQuantity, 30);
assert.equal(averageCost.totalAcquisitionCost, 1400000);
assertNear(averageCost.averagePrice, 46666.6666667, 0.0001, '주식 가중 평균단가');
assert.equal(averageCost.profitLoss, 100000);
assertNear(averageCost.returnRate, 1 / 14, 0.000001, '주식 평단가 수익률');

const coinAverageCost = InvestmentTaxMath.calculateAverageCost({
    lots: [
        { price: 50000.5, quantity: 0.125, fee: 10.25 },
        { price: 45000.25, quantity: 0.375, fee: 20.75 }
    ]
});
assertNear(coinAverageCost.totalQuantity, 0.5, 0.00000001, '코인 소수 수량');
assertNear(coinAverageCost.averagePrice, 46312.3125, 0.000001, '코인 수수료 포함 평단가');
assert.equal(coinAverageCost.evaluationAmount, null);

const additionalPurchase = InvestmentTaxMath.calculateAdditionalPurchase({
    currentAveragePrice: 60000,
    currentQuantity: 100,
    additionalPrice: 45000,
    mode: 'quantity',
    additionalQuantity: 50,
    additionalFee: 0
});
assert.equal(additionalPurchase.totalQuantity, 150);
assert.equal(additionalPurchase.newAveragePrice, 55000);
assert.equal(additionalPurchase.additionalPurchaseAmount, 2250000);

const targetAverage = InvestmentTaxMath.calculateAdditionalPurchase({
    currentAveragePrice: 60000,
    currentQuantity: 100,
    additionalPrice: 45000,
    mode: 'target',
    targetAveragePrice: 55000,
    additionalFee: 0
});
assert.equal(targetAverage.additionalQuantity, 50);
assert.equal(targetAverage.newAveragePrice, 55000);
assert.throws(() => InvestmentTaxMath.calculateAverageCost({ lots: [] }), /at least one/);
assert.throws(() => InvestmentTaxMath.calculateAverageCost({ lots: [{ price: 0, quantity: 1 }] }), /greater than zero/);
assert.throws(() => InvestmentTaxMath.calculateAverageCost({ lots: [{ price: 1, quantity: -1 }] }), /non-negative/);
assert.throws(() => InvestmentTaxMath.calculateAdditionalPurchase({ currentAveragePrice: 60000, currentQuantity: 100, additionalPrice: 45000, mode: 'target', targetAveragePrice: 40000 }), /strictly between/);
assert.throws(() => InvestmentTaxMath.calculateAdditionalPurchase({ currentAveragePrice: 60000, currentQuantity: 0, additionalPrice: 45000, additionalQuantity: 1 }), /greater than zero/);

const annualCompoundExample = InvestmentTaxMath.calculateCompoundGrowth({
    initialPrincipal: 100,
    periodicRate: 0.05,
    durationValue: 2,
    compoundingFrequency: 1
});
assertNear(annualCompoundExample.selected.finalAmount, 110.25, 0.000001, '연 5% 2년 공식 복리 예시');
assert.equal(annualCompoundExample.selected.contributedPrincipal, 100);
assert.equal(annualCompoundExample.selected.schedule.length, 2);

const dailyOnePercent = InvestmentTaxMath.calculateCompoundGrowth({
    initialPrincipal: 1000000,
    periodicRate: 0.01,
    durationValue: 365,
    compoundingFrequency: 365
});
assertNear(dailyOnePercent.selected.finalAmount, 1000000 * (1.01 ** 365), 0.0001, '일 1% 365일 복리');
assertNear(dailyOnePercent.selected.effectiveAnnualRate, (1.01 ** 365) - 1, 0.0000001, '일 1% 유효 연 수익률');

const monthlyCompound = InvestmentTaxMath.calculateCompoundGrowth({
    initialPrincipal: 1000000,
    periodicRate: 0.01,
    durationValue: 12,
    compoundingFrequency: 12
});
assertNear(monthlyCompound.selected.finalAmount, 1000000 * (1.01 ** 12), 0.000001, '월복리 최종금액');

const recurringZeroRate = InvestmentTaxMath.calculateCompoundGrowth({
    initialPrincipal: 0,
    regularContribution: 100000,
    periodicRate: 0,
    durationValue: 12,
    compoundingFrequency: 12,
    contributionFrequency: 12,
    contributionTiming: 'end'
});
assert.equal(recurringZeroRate.selected.contributionCount, 12);
assert.equal(recurringZeroRate.selected.contributedPrincipal, 1200000);
assert.equal(recurringZeroRate.selected.finalAmount, 1200000);
assert.equal(recurringZeroRate.selected.compoundEarnings, 0);

const recurringBeginning = InvestmentTaxMath.calculateCompoundGrowth({
    initialPrincipal: 0,
    regularContribution: 100000,
    periodicRate: 0.005,
    durationValue: 12,
    compoundingFrequency: 12,
    contributionFrequency: 12,
    contributionTiming: 'beginning'
});
const recurringEnd = InvestmentTaxMath.calculateCompoundGrowth({
    initialPrincipal: 0,
    regularContribution: 100000,
    periodicRate: 0.005,
    durationValue: 12,
    compoundingFrequency: 12,
    contributionFrequency: 12,
    contributionTiming: 'end'
});
assert.ok(recurringBeginning.selected.finalAmount > recurringEnd.selected.finalAmount);

const compoundWithCosts = InvestmentTaxMath.calculateCompoundGrowth({
    initialPrincipal: 1000000,
    periodicRate: 0.10,
    durationValue: 1,
    compoundingFrequency: 1,
    annualFeeRate: 0.01,
    inflationRate: 0.02
});
assertNear(compoundWithCosts.selected.grossFinalAmount, 1100000, 0.000001, '비용 전 연복리');
assertNear(compoundWithCosts.selected.finalAmount, 1089000, 0.000001, '연간 비용 반영 복리');
assertNear(compoundWithCosts.selected.feeImpact, 11000, 0.000001, '연간 비용 누적 영향');
assertNear(compoundWithCosts.selected.inflationAdjustedAmount, 1089000 / 1.02, 0.000001, '물가 반영 현재가치');

const annualRecurring = InvestmentTaxMath.calculateCompoundGrowth({
    initialPrincipal: 0,
    regularContribution: 1200000,
    periodicRate: 0.05,
    durationValue: 2,
    compoundingFrequency: 1,
    contributionFrequency: 1,
    contributionTiming: 'beginning'
});
assert.equal(annualRecurring.selected.contributionCount, 2);
assert.equal(annualRecurring.selected.contributedPrincipal, 2400000);
const partialYearDailyRecurring = InvestmentTaxMath.calculateCompoundGrowth({
    initialPrincipal: 0,
    regularContribution: 100000,
    periodicRate: 0,
    durationValue: 252,
    compoundingFrequency: 365,
    contributionFrequency: 12,
    contributionTiming: 'end'
});
assert.equal(partialYearDailyRecurring.selected.contributionCount, 8);
assert.throws(() => InvestmentTaxMath.calculateCompoundGrowth({ initialPrincipal: 0, regularContribution: 0, durationValue: 12 }), /greater than zero/);
assert.throws(() => InvestmentTaxMath.calculateCompoundGrowth({ initialPrincipal: 1, durationValue: 0 }), /durationValue/);
assert.throws(() => InvestmentTaxMath.calculateCompoundGrowth({ initialPrincipal: 1, durationValue: 1.5 }), /durationValue/);
assert.throws(() => InvestmentTaxMath.calculateCompoundGrowth({ initialPrincipal: 1, durationValue: 36501, compoundingFrequency: 365 }), /durationValue/);
assert.throws(() => InvestmentTaxMath.calculateCompoundGrowth({ initialPrincipal: 1, durationValue: 12, compoundingFrequency: 4 }), /1, 12, or 365/);
assert.throws(() => InvestmentTaxMath.calculateCompoundGrowth({ initialPrincipal: 1, durationValue: 12, periodicRate: -1 }), /supported range/);
assert.throws(() => InvestmentTaxMath.calculateCompoundGrowth({ initialPrincipal: 1, durationValue: 12, annualFeeRate: 1 }), /supported range/);
assert.throws(() => InvestmentTaxMath.calculateCompoundGrowth({ initialPrincipal: 1, durationValue: 12, annualFeeRate: -0.01 }), /non-negative/);
assert.throws(() => InvestmentTaxMath.calculateCompoundGrowth({ initialPrincipal: Number.MAX_VALUE, durationValue: 100, compoundingFrequency: 1, periodicRate: 10 }), /exceeds supported range/);

const equalPayment = LoanMath.createSchedule({
    principal: 100000000,
    annualRate: 4,
    months: 360,
    method: 'equal-payment'
});
assert.equal(equalPayment.rows.length, 360);
assertNear(equalPayment.rows.at(-1).balance, 0, 0.01, '원리금균등 최종 잔액');
assertNear(equalPayment.totalPayment - equalPayment.totalInterest, 100000000, 0.01, '원리금균등 원금 합계');

const equalPrincipal = LoanMath.createSchedule({
    principal: 12000000,
    annualRate: 6,
    months: 12,
    method: 'equal-principal'
});
assert.ok(equalPrincipal.firstPayment > equalPrincipal.lastPayment);
assertNear(equalPrincipal.totalPayment - equalPrincipal.totalInterest, 12000000, 0.01, '원금균등 원금 합계');

const bullet = LoanMath.createSchedule({
    principal: 12000000,
    annualRate: 6,
    months: 12,
    method: 'bullet'
});
assertNear(bullet.firstPayment, 60000, 0.01, '만기일시상환 월 이자');
assertNear(bullet.lastPayment, 12060000, 0.01, '만기일시상환 마지막 납입액');

const loanFromOwnFunds = LoanMath.calculateFundingCounterpart({
    homePrice: 800000000,
    knownAmount: 300000000
});
assert.equal(loanFromOwnFunds.amount, 500000000);
assert.equal(loanFromOwnFunds.exceedsHomePrice, false);
const zeroFundingBalance = LoanMath.calculateFundingCounterpart({ homePrice: 800000000, knownAmount: 800000000 });
assert.equal(zeroFundingBalance.amount, 0);
assert.equal(zeroFundingBalance.exceedsHomePrice, false);
const excessiveFundingSource = LoanMath.calculateFundingCounterpart({ homePrice: 800000000, knownAmount: 900000000 });
assert.equal(excessiveFundingSource.amount, 0);
assert.equal(excessiveFundingSource.exceedsHomePrice, true);
assert.throws(() => LoanMath.calculateFundingCounterpart({ homePrice: -1, knownAmount: 0 }), /non-negative/);

const ltv = LoanMath.calculateLtv({
    collateralValue: 1000000000,
    existingSecuredDebt: 200000000,
    priorityDeductions: 50000000,
    requestedLoan: 500000000,
    limitRatio: 70
});
assert.equal(ltv.grossLimit, 700000000);
assert.equal(ltv.availableAdditionalLoan, 450000000);
assert.equal(ltv.shortfall, 50000000);
assertNear(ltv.adjustedRequestedLtv, 75, 0.0001, '선순위 차감 반영 LTV');

const dtiInputs = {
    annualIncome: 70000000,
    existingMortgagePrincipal: 10000000,
    existingMortgageInterest: 4000000,
    otherLoanInterest: 1000000,
    limitRatio: 40,
    principal: 300000000,
    annualRate: 4,
    months: 360,
    method: 'equal-payment'
};
const newDti = LoanMath.calculateDti({ ...dtiInputs, mode: 'new-dti' });
const legacyDti = LoanMath.calculateDti({ ...dtiInputs, mode: 'legacy' });
assert.equal(newDti.existingBurden, 15000000);
assert.equal(legacyDti.existingBurden, 5000000);
assert.ok(newDti.totalDti > legacyDti.totalDti);

const overdraft = LoanMath.calculateSimpleInterest({
    balance: 10000000,
    annualRate: 6,
    days: 10,
    dayBasis: 365
});
assertNear(overdraft.periodInterest, 16438.356164, 0.01, '마이너스통장 기간 이자');

const autoInstallment = LoanMath.createBalloonSchedule({
    principal: 30000000,
    annualRate: 5.5,
    months: 60,
    balloon: 10000000
});
assertNear(autoInstallment.totalPayment - autoInstallment.totalInterest, 30000000, 0.01, '자동차 할부 원금 합계');
assertNear(autoInstallment.rows.at(-1).balance, 0, 0.01, '자동차 할부 최종 잔액');
assert.ok(autoInstallment.finalPayment > autoInstallment.regularPayment);

const common = loadScript('scripts/common.js', {
    window: {},
    document: {},
    alert() {}
});
assert.equal(common.getProgressiveTax(100000000), 10000000);
assert.equal(common.getProgressiveTax(500000000), 90000000);
assert.equal(common.getProgressiveTax(1000000000), 240000000);

let reportHeading = '해외주식 양도소득세 계산기';
const exportReport = loadScript('scripts/export-report.js', {
    window: { navigator: {} },
    document: {
        querySelector(selector) {
            return selector === 'h1' ? { textContent: reportHeading } : null;
        },
        getElementById() {
            return null;
        }
    },
    URL: { createObjectURL() {}, revokeObjectURL() {} },
    setTimeout() {}
});
assert.equal(
    exportReport.getCalculatorReportFileName('png'),
    '해외주식_양도소득세_계산기_계산_결과.png'
);
reportHeading = 'LTV·DSR 계산기';
assert.equal(
    exportReport.getCalculatorReportFileName('pdf'),
    'LTV_DSR_계산기_계산_결과.pdf'
);

assertNear(RealEstateTaxMath.standardAcquisitionRate(600000000), 0.01, 0.000001, '6억 원 취득세율');
assertNear(RealEstateTaxMath.standardAcquisitionRate(900000000), 0.03, 0.000001, '9억 원 취득세율');
assert.equal(RealEstateTaxMath.acquisitionRate(500000000, 'second'), 0.08);
assert.equal(RealEstateTaxMath.acquisitionRate(500000000, 'third'), 0.12);
assert.equal(RealEstateTaxMath.progressiveTax(14000000), 840000);
assertNear(RealEstateTaxMath.longTermDeductionRate('oneHome', 10, 10), 0.8, 0.000001, '1주택 장기보유 공제율');
assertNear(RealEstateTaxMath.longTermDeductionRate('general', 20, 0), 0.3, 0.000001, '일반주택 장기보유 공제율 상한');
assert.equal(RealEstateTaxMath.transferIncomeTax(10000000, 0.5), 7000000);

// 2026 enacted apartment rules. Sources and supported scope: real-estate-calculation-notes.md.
assert.equal(RealEstateTaxMath.standardAcquisitionRate(800000000), 0.0233);
assert.equal(RealEstateTaxMath.standardAcquisitionRate(600000001), 0.01);
assert.equal(RealEstateTaxMath.standardAcquisitionRate(600749999), 0.01);
assert.equal(RealEstateTaxMath.standardAcquisitionRate(600750000), 0.0101);
assert.equal(RealEstateTaxMath.standardAcquisitionRate(900000001), 0.03);
assert.equal(RealEstateTaxMath.calculateAcquisition({ price: 800000000, type: 'standard' }).total, 20504000);
for (const [type, over, tax, education, rural] of [
    ['standard', false, 30000000, 3000000, 0], ['standard', true, 30000000, 3000000, 2000000],
    ['second', false, 80000000, 4000000, 0], ['second', true, 80000000, 4000000, 6000000],
    ['third', false, 120000000, 4000000, 0], ['third', true, 120000000, 4000000, 10000000]
]) {
    const r = RealEstateTaxMath.calculateAcquisition({ price: 1000000000, type, overNationalHousingSize: over });
    assert.deepEqual([r.acquisitionTax, r.localEducationTax, r.specialRuralTax, r.total], [tax, education, rural, tax + education + rural]);
}
assert.throws(() => RealEstateTaxMath.calculateAcquisition({ price: 0, type: 'standard' }), /취득가액/);
assert.throws(() => RealEstateTaxMath.calculateAcquisition({ price: 1000000000, type: '' }), /세율 구분/);
const apartmentSale = { salePrice: 2000000000, purchasePrice: 1000000000, expenses: 0,
    holdYears: 15, residenceYears: 0, houseType: 'general', transferDate: '2026-11-11', basicDeduction: 2500000 };
// National Tax Service worked example: 20억 sale / 10억 cost / 15 years / no expenses.
assert.equal(RealEstateTaxMath.calculateTransfer(apartmentSale).incomeTax, 257010000);
for (const [houseType, tax] of [['multi2', 582510000], ['multi3', 682260000]]) {
    const r = RealEstateTaxMath.calculateTransfer({ ...apartmentSale, houseType });
    assert.equal(r.incomeTax, tax);
    assert.equal(r.longTermDeductionRate, 0);
    assert.equal(RealEstateTaxMath.calculateTransfer({ ...apartmentSale, houseType, transferDate: '2026-05-09' }).incomeTax, 257010000);
    assert.equal(RealEstateTaxMath.calculateTransfer({ ...apartmentSale, houseType, transferDate: '2026-05-10' }).incomeTax, tax);
    assert.equal(RealEstateTaxMath.calculateTransfer({ ...apartmentSale, houseType, surchargeExcluded: true }).incomeTax, 257010000);
}
assert.equal(RealEstateTaxMath.calculateTransfer({ ...apartmentSale, basicDeduction: 0 }).taxBase, 700000000);
assert.equal(RealEstateTaxMath.calculateTransfer({ ...apartmentSale, basicDeduction: 0 }).incomeTax, 258060000);
assert.equal(RealEstateTaxMath.longTermDeductionRate('oneHome', 10, 0), 0.2);
assertNear(RealEstateTaxMath.longTermDeductionRate('oneHome', 3, 2), 0.2, 1e-12, '3년 보유·2년 거주 공제');
assert.equal(RealEstateTaxMath.longTermDeductionRate('oneHome', 2.99, 2), 0);
assert.equal(RealEstateTaxMath.longTermDeductionRate('oneHome', 10, 10), 0.8);
const oneHomeSale = { ...apartmentSale, houseType: 'oneHome', oneHomeConfirmed: true, holdYears: 10 };
assert.equal(RealEstateTaxMath.calculateTransfer(oneHomeSale).longTermDeductionRate, 0.2);
assert.equal(RealEstateTaxMath.calculateTransfer({ ...oneHomeSale, salePrice: 1200000000 }).total, 0);
assert.ok(RealEstateTaxMath.calculateTransfer({ ...oneHomeSale, salePrice: 1200001000, basicDeduction: 0 }).total > 0);
assert.throws(() => RealEstateTaxMath.calculateTransfer({ ...oneHomeSale, oneHomeConfirmed: false }), /요건 확인/);
assert.throws(() => RealEstateTaxMath.calculateTransfer({ ...oneHomeSale, holdYears: 1.99 }), /2년 이상/);
for (const [holdYears, rate] of [[0.99, 0.7], [1, 0.6], [1.99, 0.6]]) {
    const r = RealEstateTaxMath.calculateTransfer({ ...apartmentSale, houseType: 'general', holdYears });
    assert.equal(r.incomeTax, r.taxBase * rate);
}
const shortMulti = RealEstateTaxMath.calculateTransfer({ ...apartmentSale, houseType: 'multi3', holdYears: 0.5, transferDate: '2026-05-09' });
assert.equal(shortMulti.surchargeRate, 0.3, '2년 미만 주택은 한시 중과 배제 대상 아님');
assert.equal(shortMulti.incomeTax, shortMulti.taxBase * 0.7);
const highShortMulti = RealEstateTaxMath.calculateTransfer({ ...apartmentSale, salePrice: 4000000000, houseType: 'multi3', holdYears: 0.5 });
assert.ok(highShortMulti.incomeTax > highShortMulti.taxBase * 0.7, '높은 과세표준은 중과 누진세액이 70% 단기세액보다 큼');
assert.equal(RealEstateTaxMath.calculateTransfer({ ...apartmentSale, salePrice: 900000000 }).total, 0);
for (const update of [{ holdYears: '' }, { residenceYears: 16 }, { expenses: -1 }, { salePrice: Infinity },
    { transferDate: '2027-01-01' }, { transferDate: '2026-02-30' }, { basicDeduction: 999 }, { houseType: '' }]) {
    assert.throws(() => RealEstateTaxMath.calculateTransfer({ ...apartmentSale, ...update }));
}
const credit45 = PropertyTaxMath.calculateComprehensiveHousingTax({ publicPrice: 1500000000, homeCount: 1,
    oneHouseholdOneHome: true, currentPropertyTax: 2070000 });
assert.equal(credit45.propertyFairMarketRatio, 0.45);
assert.equal(credit45.propertyTaxOnTaxBase, 324000);
assert.equal(credit45.totalStandardPropertyTax, 2070000);
assert.equal(credit45.propertyTaxCredit, 324000);
assert.equal(PropertyTaxMath.calculateComprehensiveHousingTax({ publicPrice: 1500000000, homeCount: 1,
    currentPropertyTax: 2970000 }).propertyTaxCredit, 864000);
assert.equal(PropertyTaxMath.calculateComprehensiveHousingTax({ publicPrice: 1500000000, homeCount: 1,
    oneHouseholdOneHome: true, currentPropertyTax: 2070000, confirmedPropertyTaxCredit: 100000 }).propertyTaxCredit, 100000);
for (const [publicPrice, ratio, special] of [[300000000, 0.43, true], [300000001, 0.44, true],
    [600000000, 0.44, true], [600000001, 0.45, true], [900000000, 0.45, true], [900000001, 0.45, false]]) {
    const r = PropertyTaxMath.calculateApartmentPropertyTax({ publicPrice, oneHouseholdOneHome: true });
    assert.equal(r.fairMarketRatio, ratio);
    assert.equal(r.specialRateApplied, special);
}
assert.equal(PropertyTaxMath.calculateComprehensiveHousingTax({ publicPrice: 1500000000, homeCount: 1,
    oneHouseholdOneHome: true, age: 70, holdingYears: 15 }).combinedCreditRate, 0.8);

const pensionTaxCredit = InvestmentTaxMath.calculatePensionTaxCredit({
    incomeType: 'salary',
    incomeAmount: 50000000,
    pensionSavingsContribution: 6000000,
    irpContribution: 3000000
});
assert.equal(pensionTaxCredit.eligibleContribution, 9000000);
assert.equal(pensionTaxCredit.creditRate, 0.15);
assert.equal(pensionTaxCredit.statutoryIncomeTaxCredit, 1350000);
assert.equal(pensionTaxCredit.estimatedTotalTaxReduction, 1485000);
const cappedPensionTaxCredit = InvestmentTaxMath.calculatePensionTaxCredit({
    incomeType: 'salary',
    incomeAmount: 55000001,
    pensionSavingsContribution: 9000000,
    irpContribution: 1000000,
    isaTransferAmount: 30000000,
    availableIncomeTax: 1000000
});
assert.equal(cappedPensionTaxCredit.pensionSavingsEligible, 6000000);
assert.equal(cappedPensionTaxCredit.isaAdditionalLimit, 3000000);
assert.equal(cappedPensionTaxCredit.combinedLimit, 12000000);
assert.equal(cappedPensionTaxCredit.eligibleContribution, 12000000);
assert.equal(cappedPensionTaxCredit.creditRate, 0.12);
assert.equal(cappedPensionTaxCredit.usableIncomeTaxCredit, 1000000);
assert.throws(() => InvestmentTaxMath.calculatePensionTaxCredit({}), /contribution/);
assertNear(InvestmentTaxMath.calculatePensionTaxCredit({
    incomeType: 'salary', incomeAmount: 0, pensionSavingsContribution: 1
}).statutoryIncomeTaxCredit, 0.15, 0.000001, '연금 세액공제 원 미만 계산값');

const isaGeneral = InvestmentTaxMath.calculateIsaTaxSavings({
    accountType: 'general',
    taxableIncome: 5000000,
    recognizedLoss: 1000000
});
assert.equal(isaGeneral.netIncome, 4000000);
assert.equal(isaGeneral.exemptIncome, 2000000);
assert.equal(isaGeneral.isaTaxableIncome, 2000000);
assert.equal(isaGeneral.isaNationalTax, 180000);
assert.equal(isaGeneral.isaLocalIncomeTax, 18000);
assert.equal(isaGeneral.estimatedTaxSavings, 572000);
assert.equal(InvestmentTaxMath.calculateIsaTaxSavings({
    accountType: 'supported', taxableIncome: 5000000, recognizedLoss: 1000000
}).isaTotalTax, 0);
assert.equal(InvestmentTaxMath.calculateIsaTaxSavings({
    accountType: 'general', taxableIncome: 0, recognizedLoss: 1000000
}).netIncome, 0);
assertNear(InvestmentTaxMath.calculateIsaTaxSavings({
    accountType: 'general', taxableIncome: 2000001
}).isaTotalTax, 0.099, 0.000001, 'ISA 원 미만 세액 계산값');

const stockReturn = InvestmentTaxMath.calculateStockReturn({
    purchasePrice: 50000,
    quantity: 100,
    currentPrice: 60000,
    holdingDays: 365
});
assert.equal(stockReturn.acquisitionCost, 5000000);
assert.equal(stockReturn.profitLoss, 1000000);
assert.equal(stockReturn.returnRate, 0.2);
assert.equal(stockReturn.breakEvenPrice, 50000);
assertNear(stockReturn.annualizedReturnRate, 0.2, 0.000001, '주식 CAGR');
const costAdjustedStockReturn = InvestmentTaxMath.calculateStockReturn({
    purchasePrice: 1000,
    quantity: 10,
    currentPrice: 1200,
    purchaseFee: 100,
    saleFeeRate: 0.01,
    transactionTaxRate: 0.02,
    otherSaleCosts: 40
});
assert.equal(costAdjustedStockReturn.netSaleAmount, 11600);
assert.equal(costAdjustedStockReturn.profitLoss, 1500);
assertNear(costAdjustedStockReturn.breakEvenPrice, 1045.3608247, 0.0001, '주식 손익분기 가격');
assert.throws(() => InvestmentTaxMath.calculateStockReturn({ purchasePrice: 0, quantity: 1, currentPrice: 1 }), /greater than zero/);

const dividend = InvestmentTaxMath.calculateDividend({
    quantity: 100,
    dividendPerShare: 1000,
    paymentsPerYear: 4,
    currentPrice: 50000,
    averagePurchasePrice: 40000,
    withholdingTaxRate: 0.154,
    targetMonthlyNetDividend: 500000
});
assert.equal(dividend.annualGrossDividend, 400000);
assert.equal(dividend.annualTax, 61600);
assert.equal(dividend.annualNetDividend, 338400);
assert.equal(dividend.monthlyNetDividend, 28200);
assertNear(dividend.netDividendYield, 0.06768, 0.000001, '세후 배당수익률');
assert.equal(dividend.targetQuantity, 1774);
assert.equal(dividend.targetInvestment, 88700000);
assertNear(InvestmentTaxMath.calculateDividend({
    quantity: 1, dividendPerShare: 1, paymentsPerYear: 1, withholdingTaxRate: 0.154
}).annualTax, 0.154, 0.000001, '배당 원 미만 세액 계산값');
assert.throws(() => InvestmentTaxMath.calculateDividend({ quantity: 0, dividendPerShare: 1000 }), /greater than zero/);

const depositInterest = InvestmentTaxMath.calculateSavingsInterest({
    productType: 'deposit',
    amount: 10000000,
    annualRate: 0.035,
    months: 12,
    interestMethod: 'simple',
    taxRate: 0.154
});
assertNear(depositInterest.grossInterest, 350000, 0.0001, '예금 세전 이자');
assertNear(depositInterest.tax, 53900, 0.0001, '예금 이자소득세');
assertNear(depositInterest.maturityAmount, 10296100, 0.0001, '예금 만기 수령액');
const installmentInterest = InvestmentTaxMath.calculateSavingsInterest({
    productType: 'installment',
    amount: 1000000,
    annualRate: 0.035,
    months: 12,
    contributionTiming: 'beginning',
    interestMethod: 'simple',
    taxRate: 0.154
});
assert.equal(installmentInterest.principal, 12000000);
assertNear(installmentInterest.grossInterest, 227500, 0.0001, '적금 세전 이자');
assertNear(installmentInterest.netInterest, 192465, 0.0001, '적금 세후 이자');
assert.throws(() => InvestmentTaxMath.calculateSavingsInterest({ amount: 0, annualRate: 0.03, months: 12 }), /greater than zero/);
assert.throws(() => InvestmentTaxMath.calculateSavingsInterest({ amount: 1, annualRate: 0.03, months: 0 }), /positive integer/);

const rentConversion = LivingFinanceMath.calculateRentConversion({
    mode: 'jeonse-to-rent', deposit: 300000000, comparisonDeposit: 100000000,
    annualRate: 0.045, periodMonths: 24, jeonseLoan: 150000000,
    loanRate: 0.04, opportunityRate: 0.02
});
assert.equal(rentConversion.convertedMonthlyRent, 750000);
assert.equal(rentConversion.jeonseCost, 18000000);
assert.equal(rentConversion.rentCost, 22000000);
assert.throws(() => LivingFinanceMath.calculateRentConversion({ mode: 'jeonse-to-rent', deposit: 1, comparisonDeposit: 2, annualRate: 0.04 }), /exceeds/);

const subscriptionScore = LivingFinanceMath.calculateSubscriptionScore({ homelessYears: 10, dependents: 2, subscriptionMonths: 120, spouseMonths: 60 });
assert.equal(subscriptionScore.homelessScore, 22);
assert.equal(subscriptionScore.dependentScore, 15);
assert.equal(subscriptionScore.accountScore, 12);
assert.equal(subscriptionScore.spouseAdditionalScore, 3);
assert.equal(subscriptionScore.totalScore, 52);
assert.equal(LivingFinanceMath.calculateSubscriptionScore({ homelessYears: 15, dependents: 6, subscriptionMonths: 180, spouseMonths: 180 }).totalScore, 84);
const subscriptionDates = LivingFinanceMath.calculateSubscriptionPeriods({ announcementDate: '2026-01-01', birthDate: '1990-01-01', ownJoinDate: '2016-01-01', spouseJoinDate: '2024-01-01' });
assert.equal(subscriptionDates.homelessStartDate, '2020-01-01');
assert.equal(subscriptionDates.homelessYears, 6);
assert.equal(subscriptionDates.subscriptionMonths, 120);
assert.equal(subscriptionDates.spouseMonths, 24);
assert.equal(LivingFinanceMath.calculateSubscriptionScore({ ...subscriptionDates, dependents: 2 }).totalScore, 44);
assert.equal(LivingFinanceMath.calculateSubscriptionScore({ homelessYears: 0, dependents: 0, subscriptionMonths: 0, spouseMonths: 24 }).spouseAdditionalScore, 3);
assert.equal(LivingFinanceMath.calculateSubscriptionScore({ homelessYears: 0, hasNoHomeStart: false, dependents: 0, subscriptionMonths: 0 }).homelessScore, 0);
const earlyMarriage = LivingFinanceMath.calculateSubscriptionPeriods({ announcementDate: '2026-01-01', birthDate: '2000-01-01', marriageDate: '2024-01-01', ownJoinDate: '2024-01-01' });
assert.equal(earlyMarriage.homelessYears, 2);
assert.equal(LivingFinanceMath.calculateSubscriptionPeriods({ announcementDate: '2026-01-01', birthDate: '2000-01-01', ownJoinDate: '2024-01-01' }).hasNoHomeStart, false);
assert.throws(() => LivingFinanceMath.calculateSubscriptionPeriods({ announcementDate: '2026-01-01', birthDate: '1990-01-01', ownJoinDate: '2026-02-01' }), /공고일 이전/);

const brokerageSale = LivingFinanceMath.calculateBrokerageFee({ propertyType: 'housing', transactionType: 'sale', price: 600000000, agreedRate: 0, vatRate: 0.1 });
assert.equal(brokerageSale.maximumRate, 0.004);
assert.equal(brokerageSale.feeBeforeVat, 2400000);
assertNear(brokerageSale.total, 2640000, 0.001, '주택 매매 중개보수');
const brokerageMonthly = LivingFinanceMath.calculateBrokerageFee({ propertyType: 'housing', transactionType: 'monthly', deposit: 10000000, monthlyRent: 300000, vatRate: 0 });
assert.equal(brokerageMonthly.transactionAmount, 31000000);
assert.equal(brokerageMonthly.feeBeforeVat, 155000);

const severance = LivingFinanceMath.calculateSeverance({ serviceDays: 1825, averagePeriodDays: 92, threeMonthWages: 9000000, annualBonus: 4000000, annualLeavePay: 400000, ordinaryDailyWage: 100000, weeklyHoursEligible: true });
assertNear(severance.averageDailyWage, 109782.608695, 0.001, '1일 평균임금');
assertNear(severance.severance, severance.appliedDailyWage * 150, 0.001, '법정 퇴직금');
assert.equal(LivingFinanceMath.calculateSeverance({ serviceDays: 364, averagePeriodDays: 90, threeMonthWages: 9000000, weeklyHoursEligible: true }).severance, 0);
const severanceDates = LivingFinanceMath.calculateSeverancePeriods({ hireDate: '2025-01-01', separationDate: '2026-01-01' });
assert.equal(severanceDates.serviceDays, 365);
assert.equal(severanceDates.averagePeriodDays, 92);
assert.equal(severanceDates.periodStart, '2025-10-01');
assert.equal(LivingFinanceMath.calculateSeverance({ ...severanceDates, threeMonthWages: 9200000, weeklyHoursEligible: true }).severance, 3000000);
assert.throws(() => LivingFinanceMath.calculateSeverancePeriods({ hireDate: '2026-01-01', separationDate: '2025-12-31' }), /입사일 이후/);

const salary = LivingFinanceMath.calculateNetSalary({ grossMonthly: 4000000, nonTaxableMonthly: 200000, incomeTax: 150000, otherDeduction: 0 });
assert.equal(salary.pension, 180500);
assertNear(salary.health, 136610, 0.001, '건강보험료');
assertNear(salary.employment, 34200, 0.001, '고용보험료');
assert.ok(salary.netMonthly > 3000000 && salary.netMonthly < 4000000);
assert.equal(LivingFinanceMath.calculateSalaryIncomeTax({ taxableMonthly: 3800000, dependents: 1, eligibleChildren: 0, withholdingRate: 1 }).incomeTax, 169260);
assert.equal(LivingFinanceMath.calculateSalaryIncomeTax({ taxableMonthly: 3800000, dependents: 3, eligibleChildren: 2, withholdingRate: 1 }).incomeTax, 41850);
assert.equal(LivingFinanceMath.calculateSalaryIncomeTax({ taxableMonthly: 10000000, dependents: 1, eligibleChildren: 0, withholdingRate: 1 }).incomeTax, 1507400);
assert.equal(LivingFinanceMath.calculateSalaryIncomeTax({ taxableMonthly: 10000001, dependents: 1, eligibleChildren: 0, withholdingRate: 1 }).incomeTax, 1532400);
assert.equal(LivingFinanceMath.calculateSalaryIncomeTax({ taxableMonthly: 760000, dependents: 1, eligibleChildren: 0, withholdingRate: .8 }).incomeTax, 0);
assert.throws(() => LivingFinanceMath.calculateSalaryIncomeTax({ taxableMonthly: 3800000, dependents: 1, eligibleChildren: 1, withholdingRate: 1 }), /자녀 수/);
assert.equal(LivingFinanceMath.calculateNetSalary({ grossMonthly: 4000000, nonTaxableMonthly: 200000, incomeTaxMode: 'table', dependents: 1, eligibleChildren: 0, withholdingRate: 1 }).incomeTax, 169260);
assert.equal(LivingFinanceMath.calculateNetSalary({ grossMonthly: 0, nonTaxableMonthly: 0, incomeTaxMode: 'table', dependents: 1, eligibleChildren: 0, withholdingRate: 1 }).totalDeduction, 0);
assert.throws(() => LivingFinanceMath.calculateNetSalary({ grossMonthly: 1000000, nonTaxableMonthly: 1200000, incomeTax: 0 }), /비과세 급여/);

const rentCredit = LivingFinanceMath.calculateRentTaxCredit({ grossSalary: 50000000, comprehensiveIncome: 0, paidRent: 12000000, noHome: true, addressMatched: true, qualifiedHousing: true, contractQualified: true });
assert.equal(rentCredit.rate, 0.17);
assert.equal(rentCredit.recognizedRent, 10000000);
assertNear(rentCredit.calculatedCredit, 1700000, 0.001, '월세 세액공제 부동소수점 정밀도');
assert.equal(LivingFinanceMath.calculateRentTaxCredit({ grossSalary: 81000000, paidRent: 10000000, noHome: true, addressMatched: true, qualifiedHousing: true, contractQualified: true }).calculatedCredit, 0);

const laborBenefitsChecks = require('./labor-benefits.test.js')(LivingFinanceMath, livingFinanceWindow.EarnedIncomeCreditTable);
console.log(`LABOR_BENEFITS_VALID checks=${laborBenefitsChecks}`);

const fullYearDeposit = deposit => [{ start: '2026-01-01', end: '2026-12-31', deposit }];
const rentHouse = (publicPrice, areaSqm, deposit) => ({ publicPrice, areaSqm, periods: fullYearDeposit(deposit) });
const highTwoRent = HousingDeemedRentMath.calculateHousingDeemedRent({ houses: [
    rentHouse(1300000000, 84, 700000000), rentHouse(1500000000, 84, 600000000)
] });
assert.equal(highTwoRent.rule, 'high-value-two');
assert.equal(highTwoRent.deemedRent, 18600000);
assert.equal(HousingDeemedRentMath.calculateHousingDeemedRent({ houses: [
    rentHouse(1300000000, 84, 600000000), rentHouse(1500000000, 84, 600000000)
] }).deemedRent, 0);
assert.equal(HousingDeemedRentMath.calculateHousingDeemedRent({ houses: [
    rentHouse(1200000000, 84, 700000000), rentHouse(1500000000, 84, 600000000)
] }).rule, 'not-eligible');
const threeHomeRent = HousingDeemedRentMath.calculateHousingDeemedRent({ houses: [
    rentHouse(500000000, 84, 200000000), rentHouse(500000000, 84, 200000000), rentHouse(500000000, 84, 100000000)
] });
assert.equal(threeHomeRent.rule, 'three-or-more');
assert.equal(threeHomeRent.deemedRent, 3720000);
assert.equal(HousingDeemedRentMath.calculateHousingDeemedRent({ houses: [
    rentHouse(500000000, 84, 200000000), rentHouse(500000000, 84, 200000000), rentHouse(200000000, 40, 100000000)
] }).rule, 'not-eligible');
assert.equal(HousingDeemedRentMath.calculateHousingDeemedRent({ houses: [
    rentHouse(500000000, 84, 200000000), rentHouse(500000000, 84, 100000000), rentHouse(500000000, 84, 0)
] }).deemedRent, 0);
assert.equal(HousingDeemedRentMath.calculateHousingDeemedRent({ houses: [
    rentHouse(1300000000, 84, 700000000), rentHouse(1500000000, 84, 600000000)
], filingMethod: 'books', financialIncome: 2000000 }).deemedRent, 16600000);
const changedDepositRent = HousingDeemedRentMath.calculateHousingDeemedRent({ houses: [
    { publicPrice: 1300000000, areaSqm: 84, periods: [
        { start: '2026-01-01', end: '2026-06-30', deposit: 700000000 },
        { start: '2026-07-01', end: '2026-12-31', deposit: 800000000 }
    ] }, rentHouse(1500000000, 84, 600000000)
] });
assert.equal(changedDepositRent.segments.length, 2);
assert.equal(changedDepositRent.segments[0].days, 181);
assert.equal(changedDepositRent.segments[1].days, 184);
assert.equal(changedDepositRent.deemedRent, Math.floor(1000000000 * .6 * .031 * 181 / 365) + Math.floor(1100000000 * .6 * .031 * 184 / 365));
assert.throws(() => HousingDeemedRentMath.calculateHousingDeemedRent({ houses: [
    { publicPrice: 1300000000, areaSqm: 84, periods: [
        { start: '2026-01-01', end: '2026-06-30', deposit: 700000000 },
        { start: '2026-06-30', end: '2026-12-31', deposit: 700000000 }
    ] }
] }), /겹칩니다/);

console.log('CALCULATION_REGRESSION_VALID');

require("./planning-calculators.test.js");
require("./housing-rental-mortgage.test.js");
require("./xirr.test.js");
require("./personal-finance-math.test.js");
require("./practical-finance-math.test.js");

require('./parent-deduction.test.js');
require('./deduction-eligibility.test.js');
require('./contribution-comparison.test.js');
require('./static-finance-and-published-ranks.test.js');

async function testReportLibraryLoading() {
    const scripts = [];
    const browser = { navigator: {} };
    const report = { querySelectorAll: () => [] };
    const canvas = {};
    const exporter = loadScript('scripts/export-report.js', {
        window: browser,
        document: {
            documentElement: { scrollWidth: 800, scrollHeight: 600 },
            getElementById: () => report,
            createElement(tagName) {
                assert.equal(tagName, 'script');
                return {
                    events: {},
                    addEventListener(type, callback) { this.events[type] = callback; },
                    remove() { this.removed = true; }
                };
            },
            head: { appendChild: script => scripts.push(script) }
        }
    });
    assert.equal(scripts.length, 0, 'opening a calculator does not load the export libraries');
    exporter.warmReportSharing();
    assert.equal(scripts.length, 0, 'browsers without native sharing do not warm the capture library');

    browser.navigator = { share() {}, canShare() {} };
    exporter.warmReportSharing();
    const capture = exporter.captureReport();
    assert.equal(scripts.length, 1, 'sharing warm-up and PNG capture reuse the same request');
    assert.match(scripts[0].src, /html2canvas\.min\.js$/);
    scripts[0].events.error();
    await assert.rejects(capture, /html2canvas/);
    assert.equal(scripts[0].removed, true);

    const retry = exporter.captureReport();
    assert.equal(scripts.length, 2, 'a temporary network failure can be retried');
    browser.html2canvas = (element, options) => {
        assert.equal(element, report);
        assert.equal(options.scale, 4);
        return canvas;
    };
    scripts[1].events.load();
    assert.equal(await retry, canvas);
    assert.equal(await exporter.captureReport(), canvas);
    assert.equal(scripts.length, 2, 'PNG capture never requests the PDF library');
}

testReportLibraryLoading().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
