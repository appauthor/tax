(function (global) {
    'use strict';

    const INDUSTRY_GROUPS = Object.freeze({
        group1: Object.freeze({
            label: '농림어업·광업·도소매업·부동산매매업·그 밖의 업종',
            sincereThreshold: 1500000000,
            simpleExpenseThreshold: 60000000,
            bookkeepingThreshold: 300000000
        }),
        group2: Object.freeze({
            label: '제조업·숙박음식점업·건설업·운수업·정보통신업 등',
            sincereThreshold: 750000000,
            simpleExpenseThreshold: 36000000,
            bookkeepingThreshold: 150000000
        }),
        group3: Object.freeze({
            label: '부동산임대업·전문서비스업·교육·보건·개인서비스업 등',
            sincereThreshold: 500000000,
            simpleExpenseThreshold: 24000000,
            bookkeepingThreshold: 75000000
        })
    });

    const DEEMED_CREDIT_TYPES = Object.freeze({
        restaurantIndividual: Object.freeze({ label: '일반 음식점 · 개인사업자', numerator: 8, denominator: 108, entity: 'individual', limitGroup: 'restaurant', temporaryRate: true }),
        restaurantCorporate: Object.freeze({ label: '일반 음식점 · 법인사업자', numerator: 6, denominator: 106, entity: 'corporate', limitGroup: 'restaurant' }),
        entertainmentIndividual: Object.freeze({ label: '과세유흥장소 · 개인사업자', numerator: 2, denominator: 102, entity: 'individual', limitGroup: 'restaurant' }),
        entertainmentCorporate: Object.freeze({ label: '과세유흥장소 · 법인사업자', numerator: 2, denominator: 102, entity: 'corporate', limitGroup: 'restaurant' }),
        specialManufacturingIndividual: Object.freeze({ label: '과자점·도정·제분·떡방앗간 · 개인', numerator: 6, denominator: 106, entity: 'individual', limitGroup: 'other' }),
        eligibleManufacturingIndividual: Object.freeze({ label: '그 밖의 제조업 · 개인사업자', numerator: 4, denominator: 104, entity: 'individual', limitGroup: 'other' }),
        eligibleManufacturingCorporate: Object.freeze({ label: '그 밖의 제조업 · 중소기업 법인', numerator: 4, denominator: 104, entity: 'corporate', limitGroup: 'other' }),
        otherManufacturingCorporate: Object.freeze({ label: '그 밖의 제조업 · 비중소 법인', numerator: 2, denominator: 102, entity: 'corporate', limitGroup: 'other' }),
        otherIndividual: Object.freeze({ label: '음식점·제조업 외 대상 업종 · 개인', numerator: 2, denominator: 102, entity: 'individual', limitGroup: 'other' }),
        otherCorporate: Object.freeze({ label: '음식점·제조업 외 대상 업종 · 법인', numerator: 2, denominator: 102, entity: 'corporate', limitGroup: 'other' })
    });

    function requireNonNegative(value, name) {
        const number = Number(value);
        if (!Number.isFinite(number) || number < 0) throw new Error(`${name} must be non-negative`);
        return number;
    }

    function requireIndustryGroup(group) {
        const rule = INDUSTRY_GROUPS[group];
        if (!rule) throw new Error('unsupported industry group');
        return rule;
    }

    function determineSincereFilingEligibility({ industryGroup, revenue }) {
        const rule = requireIndustryGroup(industryGroup);
        const currentRevenue = requireNonNegative(revenue, 'revenue');
        const eligible = currentRevenue >= rule.sincereThreshold;
        return {
            industryGroup,
            industryLabel: rule.label,
            revenue: currentRevenue,
            threshold: rule.sincereThreshold,
            eligible,
            difference: Math.abs(currentRevenue - rule.sincereThreshold)
        };
    }

    function determineExpenseRate({ industryGroup, isNewBusiness, priorRevenue = 0, currentRevenue, isProfessional = false }) {
        const rule = requireIndustryGroup(industryGroup);
        const prior = requireNonNegative(priorRevenue, 'prior revenue');
        const current = requireNonNegative(currentRevenue, 'current revenue');
        const newBusiness = Boolean(isNewBusiness);
        const professional = Boolean(isProfessional);
        let rateType = 'simple';
        let reason = newBusiness ? '신규사업자이며 해당 과세기간 수입금액이 복식부기의무 기준 미만입니다.' : '직전 과세기간 수입금액과 해당 과세기간 수입금액이 모두 기준 미만입니다.';

        if (professional) {
            rateType = 'standard';
            reason = '전문직사업자는 수입금액과 관계없이 단순경비율 적용에서 제외됩니다.';
        } else if (current >= rule.bookkeepingThreshold) {
            rateType = 'standard';
            reason = '해당 과세기간 수입금액이 업종별 복식부기의무 기준 이상입니다.';
        } else if (!newBusiness && prior >= rule.simpleExpenseThreshold) {
            rateType = 'standard';
            reason = '직전 과세기간 수입금액이 업종별 단순경비율 기준 이상입니다.';
        }

        return {
            industryGroup,
            industryLabel: rule.label,
            isNewBusiness: newBusiness,
            isProfessional: professional,
            priorRevenue: prior,
            currentRevenue: current,
            simpleExpenseThreshold: rule.simpleExpenseThreshold,
            bookkeepingThreshold: rule.bookkeepingThreshold,
            rateType,
            reason
        };
    }

    function getLimitRate(type, taxableBase) {
        if (type.entity === 'corporate') return 0.5;
        if (type.limitGroup === 'restaurant') {
            if (taxableBase <= 100000000) return 0.75;
            if (taxableBase <= 200000000) return 0.7;
            return 0.6;
        }
        return taxableBase <= 200000000 ? 0.65 : 0.55;
    }

    function calculateDeemedInputTaxCredit({ creditType, taxableBase, exemptPurchaseAmount }) {
        const baseType = DEEMED_CREDIT_TYPES[creditType];
        if (!baseType) throw new Error('unsupported deemed credit type');
        const salesBase = requireNonNegative(taxableBase, 'taxable base');
        const purchases = requireNonNegative(exemptPurchaseAmount, 'purchase amount');
        const type = { ...baseType };
        if (creditType === 'restaurantIndividual' && salesBase <= 200000000) {
            type.numerator = 9;
            type.denominator = 109;
        }
        const rate = type.numerator / type.denominator;
        const limitRate = getLimitRate(type, salesBase);
        const purchaseLimit = salesBase * limitRate;
        const recognizedPurchaseAmount = Math.min(purchases, purchaseLimit);
        const uncappedCredit = purchases * rate;
        const creditLimit = purchaseLimit * rate;
        const credit = recognizedPurchaseAmount * rate;
        return {
            creditType,
            typeLabel: type.label,
            taxableBase: salesBase,
            exemptPurchaseAmount: purchases,
            numerator: type.numerator,
            denominator: type.denominator,
            rate,
            limitRate,
            purchaseLimit,
            recognizedPurchaseAmount,
            uncappedCredit,
            creditLimit,
            credit,
            limited: purchases > purchaseLimit
        };
    }

    const INVOICE_CREDIT = Object.freeze({ perInvoice: 200, annualLimit: 1000000, priorSupplyLimit: 300000000 });

    function calculateInvoiceCredit({ businessStage, priorSupply, invoiceCount, alreadyClaimed, payable }) {
        const { perInvoice, annualLimit, priorSupplyLimit } = INVOICE_CREDIT;
        if (!['new', 'continuing'].includes(businessStage)) throw new Error('개업 구분을 확인하세요.');
        if (businessStage === 'continuing' && (!Number.isSafeInteger(priorSupply) || priorSupply < 0)) {
            throw new Error('직전 연도 공급가액을 0원 이상의 정수로 입력하세요.');
        }
        if (!Number.isSafeInteger(invoiceCount) || invoiceCount < 0 || !Number.isSafeInteger(invoiceCount * perInvoice)) {
            throw new Error('기한 내 전송한 발급 건수를 0 이상의 정수로 확인하세요.');
        }
        if (!Number.isSafeInteger(alreadyClaimed) || alreadyClaimed < 0 || alreadyClaimed > annualLimit) {
            throw new Error('올해 이미 받은 발급세액공제액을 0원부터 100만 원 사이로 입력하세요.');
        }
        if (payable !== null && !Number.isSafeInteger(payable)) throw new Error('공제 직전 세액을 원 단위 정수로 입력하세요.');

        const eligible = businessStage === 'new' || priorSupply < priorSupplyLimit;
        const gross = eligible ? invoiceCount * perInvoice : 0;
        const available = annualLimit - alreadyClaimed;
        const beforeTaxLimit = Math.min(gross, available);
        // A zero upper bound is conclusive even if the VAT return is still incomplete.
        let applied = null;
        if (beforeTaxLimit === 0) applied = 0;
        else if (payable !== null) applied = Math.min(beforeTaxLimit, Math.max(0, payable));
        return { eligible, gross, available, beforeTaxLimit, applied };
    }

    const BOOKKEEPING_EXEMPT_REVENUE = 48000000;
    const BOOKKEEPING_PENALTY_PERCENT = 20n;
    const NONFILING_REVENUE_PER_TEN_THOUSAND = 7n;

    function bookkeepingExemption(filingCase, priorRevenue) {
        if (filingCase === 'simple-new') return '2026년 신규 개업 간편장부대상자';
        if (filingCase === 'year-end-only') return '법 제73조 제1항 제4호 적용 대상';
        if (filingCase === 'simple' && Number.isSafeInteger(priorRevenue)
            && priorRevenue >= 0 && priorRevenue < BOOKKEEPING_EXEMPT_REVENUE) {
            return '2025년 사업 수입금액이 4,800만 원 미만';
        }
        return '';
    }

    function calculateBookkeepingPenalty({ filingCase, priorRevenue, assessedTax, totalIncome, unrecordedIncome,
        nonfilingTax, currentRevenue }) {
        if (!['simple', 'simple-new', 'year-end-only', 'standard', 'double-compare'].includes(filingCase)) {
            throw new RangeError('신고·기장 구분을 선택하세요.');
        }
        function checkWon(value, label) {
            if (!Number.isSafeInteger(value) || value < 0) {
                throw new RangeError(`${label}을(를) 0원 이상의 원 단위 정수로 확인하세요.`);
            }
        }
        if (filingCase === 'simple') checkWon(priorRevenue, '2025년 사업 수입금액');
        const exemption = bookkeepingExemption(filingCase, priorRevenue);
        if (exemption) return { exemption, applied: 0 };

        checkWon(assessedTax, '종합소득산출세액');
        checkWon(totalIncome, '종합소득금액');
        checkWon(unrecordedIncome, '미기장·미달기장 소득금액');
        if (!totalIncome && assessedTax) {
            throw new RangeError('종합소득금액이 0원이면 산출세액도 0원인지 확인하세요.');
        }

        const recognizedIncome = Math.min(unrecordedIncome, totalIncome);
        // Compare exact fractions first. Truncate only the displayed won amounts.
        const ratioDenominator = BigInt(totalIncome || 1);
        const perTenThousand = 10000n;
        const penaltyRateUnits = BOOKKEEPING_PENALTY_PERCENT * 100n;
        const bookkeepingUnits = BigInt(assessedTax) * BigInt(recognizedIncome) * penaltyRateUnits;
        const bookkeeping = Number(bookkeepingUnits / (ratioDenominator * perTenThousand));
        const result = {
            exemption, bookkeeping, applied: bookkeeping,
            share: totalIncome ? recognizedIncome / totalIncome : null, limited: unrecordedIncome > totalIncome
        };
        if (filingCase !== 'double-compare') return result;

        checkWon(nonfilingTax, '무신고납부세액');
        checkWon(currentRevenue, '2026년 사업 총수입금액');
        const taxUnits = BigInt(nonfilingTax) * penaltyRateUnits;
        const revenueUnits = BigInt(currentRevenue) * NONFILING_REVENUE_PER_TEN_THOUSAND;
        const nonfilingUnits = taxUnits > revenueUnits ? taxUnits : revenueUnits;
        const nonfiling = Number(nonfilingUnits / perTenThousand);
        const appliesNonfiling = nonfilingUnits * ratioDenominator >= bookkeepingUnits;
        return {
            ...result, nonfiling, appliesNonfiling,
            taxComponent: Number(taxUnits / perTenThousand),
            revenueComponent: Number(revenueUnits / perTenThousand),
            applied: appliesNonfiling ? nonfiling : bookkeeping
        };
    }

    global.BusinessComplianceMath = Object.freeze({
        bookkeepingExemption,
        calculateBookkeepingPenalty,
        calculateInvoiceCredit,
        INDUSTRY_GROUPS,
        DEEMED_CREDIT_TYPES,
        determineSincereFilingEligibility,
        determineExpenseRate,
        calculateDeemedInputTaxCredit
    });
})(typeof window !== 'undefined' ? window : globalThis);
