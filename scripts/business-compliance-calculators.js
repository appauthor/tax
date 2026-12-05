(function () {
    'use strict';

    function formatWon(value) {
        return `${Math.round(value).toLocaleString()} 원`;
    }

    function formatRate(value) {
        return `${(value * 100).toFixed(2).replace(/\.00$/, '')}%`;
    }

    function hideResult() {
        const resultBox = document.getElementById('resultBox');
        if (resultBox) resultBox.style.display = 'none';
    }

    function calculateSincereFiling(event) {
        event.preventDefault();
        try {
            const result = BusinessComplianceMath.determineSincereFilingEligibility({
                industryGroup: document.getElementById('sincereIndustryGroup').value,
                revenue: getMoneyValue('sincereRevenue')
            });
            updateReportHeaders('FILING CHECK', '성실신고확인대상자 판정 리포트');
            document.getElementById('resultTableBody').innerHTML = `
                <tr><td>${icon('store')}선택한 업종군</td><td class="text-right">${result.industryLabel}</td></tr>
                <tr><td>${icon('wallet-cards')}해당 과세기간 수입금액</td><td class="text-right">${formatWon(result.revenue)}</td></tr>
                <tr><td>${icon('landmark')}업종별 판정 기준</td><td class="text-right">${formatWon(result.threshold)} 이상</td></tr>
                <tr class="total-row"><td>${icon(result.eligible ? 'badge-check' : 'circle-check-big')}판정 결과</td><td class="text-right">${result.eligible ? '성실신고확인대상 해당' : '기준 미달'}</td></tr>
                <tr class="highlight-row"><td>${icon('scale')}기준금액과의 차이</td><td class="text-right">${formatWon(result.difference)} ${result.eligible ? '초과·도달' : '부족'}</td></tr>`;
            document.getElementById('resultNotice').textContent = '※ 개인사업자 단일 업종의 기본 판정입니다. 공동사업장, 둘 이상의 업종·사업장, 현금영수증 의무발행 전문직, 사업용 유형자산 양도수입 등은 별도 검토가 필요합니다.';
            document.getElementById('formulaContent').innerHTML = `• 판정: 해당 과세기간 수입금액 ${result.revenue >= result.threshold ? '≥' : '<'} 업종별 기준금액<br>• 선택 업종 기준금액: ${formatWon(result.threshold)}<br>• 근거: 소득세법 시행령 제133조(2026년 9월 18일 확인)`;
            showResult();
        } catch {
            hideResult();
            alert('업종과 0원 이상의 해당 과세기간 수입금액을 입력해 주세요.');
        }
    }

    function updateExpenseNewBusinessState() {
        const isNew = document.getElementById('expenseIsNewBusiness').checked;
        const input = document.getElementById('expensePriorRevenue');
        input.disabled = isNew;
        input.closest('.form-group').classList.toggle('is-disabled', isNew);
    }

    function calculateExpenseRate(event) {
        event.preventDefault();
        try {
            const isNewBusiness = document.getElementById('expenseIsNewBusiness').checked;
            const result = BusinessComplianceMath.determineExpenseRate({
                industryGroup: document.getElementById('expenseIndustryGroup').value,
                isNewBusiness,
                priorRevenue: isNewBusiness ? 0 : getMoneyValue('expensePriorRevenue'),
                currentRevenue: getMoneyValue('expenseCurrentRevenue'),
                isProfessional: document.getElementById('expenseProfessional').checked
            });
            const simple = result.rateType === 'simple';
            updateReportHeaders('EXPENSE RATE', '단순·기준경비율 판정 리포트');
            document.getElementById('resultTableBody').innerHTML = `
                <tr><td>${icon('store')}선택한 업종군</td><td class="text-right">${result.industryLabel}</td></tr>
                <tr><td>${icon('calendar-minus')}사업자 구분</td><td class="text-right">${result.isNewBusiness ? '해당 과세기간 신규사업자' : '계속사업자'}</td></tr>
                ${result.isNewBusiness ? '' : `<tr><td>${icon('history')}직전 과세기간 수입금액</td><td class="text-right">${formatWon(result.priorRevenue)}</td></tr>`}
                <tr><td>${icon('wallet-cards')}해당 과세기간 수입금액</td><td class="text-right">${formatWon(result.currentRevenue)}</td></tr>
                <tr><td>${icon('list-checks')}단순경비율 기준</td><td class="text-right">직전 수입 ${formatWon(result.simpleExpenseThreshold)} 미만</td></tr>
                <tr><td>${icon('book-open-check')}복식부기의무 기준</td><td class="text-right">해당 수입 ${formatWon(result.bookkeepingThreshold)} 이상</td></tr>
                <tr class="total-row"><td>${icon(simple ? 'badge-check' : 'book-copy')}추계신고 적용 경비율</td><td class="text-right">${simple ? '단순경비율 적용대상' : '기준경비율 적용대상'}</td></tr>`;
            document.getElementById('resultNotice').textContent = `※ ${result.reason} 실제 신고에서는 업종코드별 경비율 수치, 겸업 환산, 장부 기장의무와 예외를 추가로 확인하세요.`;
            document.getElementById('formulaContent').innerHTML = '• 계속사업자: 직전 과세기간 수입금액이 단순경비율 기준 미만이고 해당 과세기간 수입금액이 복식부기의무 기준 미만인지 확인<br>• 신규사업자: 해당 과세기간 수입금액이 복식부기의무 기준 미만인지 확인<br>• 전문직사업자: 단순경비율 적용 제외';
            showResult();
        } catch {
            hideResult();
            alert('사업자 구분, 업종과 0원 이상의 수입금액을 확인해 주세요.');
        }
    }

    function calculateDeemedInputTax(event) {
        event.preventDefault();
        try {
            const result = BusinessComplianceMath.calculateDeemedInputTaxCredit({
                creditType: document.getElementById('deemedCreditType').value,
                taxableBase: getMoneyValue('deemedTaxableBase'),
                exemptPurchaseAmount: getMoneyValue('deemedPurchaseAmount')
            });
            updateReportHeaders('DEEMED INPUT VAT', '의제매입세액공제 예상 리포트');
            document.getElementById('resultTableBody').innerHTML = `
                <tr><td>${icon('store')}업종·사업자 유형</td><td class="text-right">${result.typeLabel}</td></tr>
                <tr><td>${icon('badge-percent')}적용 공제율</td><td class="text-right">${result.numerator}/${result.denominator} (${formatRate(result.rate)})</td></tr>
                <tr><td>${icon('receipt-text')}해당 과세기간 과세표준</td><td class="text-right">${formatWon(result.taxableBase)}</td></tr>
                <tr><td>${icon('wheat')}면세농산물 등 매입액</td><td class="text-right">${formatWon(result.exemptPurchaseAmount)}</td></tr>
                <tr><td>${icon('gauge')}매입가액 한도 (${formatRate(result.limitRate)})</td><td class="text-right">${formatWon(result.purchaseLimit)}</td></tr>
                <tr class="highlight-row"><td>${icon('circle-dollar-sign')}한도 적용 인정 매입액</td><td class="text-right">${formatWon(result.recognizedPurchaseAmount)}</td></tr>
                <tr class="total-row"><td>${icon('badge-check')}예상 의제매입세액공제</td><td class="text-right">${formatWon(result.credit)}</td></tr>`;
            document.getElementById('resultNotice').textContent = `※ ${result.limited ? '입력 매입액이 공제한도를 넘어 한도까지만 반영했습니다.' : '입력 매입액 전액을 한도 안에서 반영했습니다.'} 2026년 일반과세자 반기 기준의 단순 계산이며 적격 증빙, 실제 원재료 사용, 겸영 안분과 연간 정산은 포함하지 않습니다.`;
            document.getElementById('formulaContent').innerHTML = `• 매입가액 한도 = 과세표준 × ${formatRate(result.limitRate)}<br>• 인정 매입액 = 면세농산물 등 매입액과 매입가액 한도 중 작은 금액<br>• 예상 공제액 = 인정 매입액 × ${result.numerator}/${result.denominator}<br>• 9/109 특례와 확대 공제한도는 각각 법정 적용기한을 전제로 합니다.`;
            showResult();
        } catch {
            hideResult();
            alert('업종·사업자 유형과 0원 이상의 과세표준·매입액을 입력해 주세요.');
        }
    }

    function bindInvoiceCredit(form) {
        const stage = document.getElementById('businessStage');
        const supply = document.getElementById('priorSupply');
        const error = document.getElementById('invoiceError');
        function syncForm() {
            supply.disabled = stage.value === 'new';
            supply.closest('.form-group').classList.toggle('is-hidden', supply.disabled);
            error.hidden = true;
            error.textContent = '';
        }
        syncForm();
        form.addEventListener('input', syncForm);
        form.addEventListener('change', syncForm);
        form.addEventListener('submit', event => {
            event.preventDefault();
            const count = document.getElementById('invoiceCount').valueAsNumber;
            const taxInput = document.getElementById('invoicePayable');
            const payable = taxInput.value === '' ? null : taxInput.valueAsNumber;
            const claimed = getMoneyValue('invoiceClaimed');
            try {
                const r = BusinessComplianceMath.calculateInvoiceCredit({
                    businessStage: stage.value, priorSupply: getMoneyValue('priorSupply'),
                    invoiceCount: count, alreadyClaimed: claimed, payable
                });
                const rows = [
                    ['공급가액 요건', stage.value === 'new' ? '2026년 신규 개업' : formatWon(getMoneyValue('priorSupply')) + (r.eligible ? ' · 충족' : ' · 3억 원 이상')],
                    ['기한 내 전송 건수', count.toLocaleString('ko-KR') + '건'],
                    ['발급 건수에 따른 공제가능 세액', formatWon(r.gross)],
                    ['올해 기공제세액', formatWon(claimed)],
                    ['이번 신고 전 남은 연간 한도', formatWon(r.available)],
                    ['연간 한도 적용 후 공제 상한', formatWon(r.beforeTaxLimit)],
                    ['공제 직전 납부할 세액 한도', payable === null ? '미입력' : formatWon(Math.max(0, payable))]
                ];
                updateReportHeaders('INVOICE VAT CREDIT', '2026년 전자세금계산서 발급세액공제');
                document.getElementById('captureArea').dataset.pdfCompression = 'FAST';
                document.getElementById('resultTableBody').innerHTML = rows.map(([label, value]) =>
                    `<tr><td>${label}</td><td class="text-right">${value}</td></tr>`).join('') +
                    `<tr class="total-row"><td>이번 신고 예상 공제액</td><td class="text-right">${r.applied === null ? '납부할 세액 확인 필요' : formatWon(r.applied)}</td></tr>`;
                let notice = '부가세 신고 시 전자세금계산서 발급세액공제신고서의 기공제세액과 건수를 대조하세요.';
                if (!r.eligible) notice = '계속사업자의 직전 연도 사업장별 공급가액이 3억 원 이상이므로 이번 공제액은 0원입니다.';
                else if (r.applied === null) notice = '공제 직전 세액을 입력하면 위 상한 안에서 이번 신고의 예상 공제액을 확인할 수 있습니다.';
                else if (r.applied < r.beforeTaxLimit) notice = '공제 직전 납부할 세액이 더 적어 그 금액까지만 적용했습니다. 초과분으로 환급액이 늘어나지 않습니다.';
                else if (r.beforeTaxLimit < r.gross) notice = '올해 이미 받은 공제액을 제외한 연간 잔여 한도까지만 적용했습니다.';
                document.getElementById('resultNotice').textContent = notice;
                document.getElementById('formulaContent').textContent = '대상자의 공제 상한은 발급 건수 × 200원과 연간 100만 원에서 기공제세액을 뺀 금액 중 작은 값입니다. 이번 신고 공제액은 공제 직전 납부할 세액까지입니다.';
                showResult();
            } catch (failure) {
                hideResult();
                error.textContent = failure.message;
                error.hidden = false;
                error.focus();
            }
        });
    }

    function bindBookkeepingPenalty(form) {
        const filing = form.elements.namedItem('bookkeepingFiling');
        const error = document.getElementById('bookkeepingError');
        const readWon = id => form.elements.namedItem(id).value === '' ? NaN : getMoneyValue(id);
        const groups = [...form.querySelectorAll('[data-bookkeeping-field]')];

        function syncForm() {
            const exemption = BusinessComplianceMath.bookkeepingExemption(filing.value, readWon('bookkeepingPriorRevenue'));
            const visible = { prior: filing.value === 'simple', base: !exemption, compare: filing.value === 'double-compare' };
            for (const group of groups) {
                const show = visible[group.dataset.bookkeepingField];
                group.classList.toggle('is-hidden', !show);
                group.querySelector('input').disabled = !show;
            }
            error.hidden = true;
            error.textContent = '';
        }

        syncForm();
        form.addEventListener('input', syncForm);
        form.addEventListener('change', syncForm);
        form.addEventListener('submit', event => {
            event.preventDefault();
            const priorRevenue = readWon('bookkeepingPriorRevenue');
            const assessedTax = readWon('bookkeepingAssessedTax');
            const totalIncome = readWon('bookkeepingTotalIncome');
            const unrecordedIncome = readWon('bookkeepingUnrecordedIncome');
            const nonfilingTax = readWon('bookkeepingNonfilingTax');
            const currentRevenue = readWon('bookkeepingCurrentRevenue');
            let result;
            try {
                result = BusinessComplianceMath.calculateBookkeepingPenalty({
                    filingCase: filing.value, priorRevenue, assessedTax, totalIncome, unrecordedIncome,
                    nonfilingTax, currentRevenue
                });
            } catch (failure) {
                hideResult();
                error.textContent = failure.message;
                error.hidden = false;
                error.focus();
                return;
            }
            updateReportHeaders('INCOME TAX', '2026년 귀속 무기장가산세');
            document.getElementById('captureArea').dataset.pdfCompression = 'FAST';
            const rows = [];
            if (filing.value === 'simple') rows.push(['2025년 사업 수입금액', formatWon(priorRevenue)]);
            if (result.exemption) {
                rows.push(['무기장가산세 제외 사유', result.exemption]);
            } else {
                rows.push(['종합소득산출세액', formatWon(assessedTax)],
                    ['종합소득금액', formatWon(totalIncome)],
                    ['미기장·미달기장 소득금액', formatWon(unrecordedIncome)],
                    ['적용 소득 비율', result.share === null ? '해당 없음' : formatRate(result.share)],
                    ['무기장가산세', formatWon(result.bookkeeping)]);
            }
            if (result.nonfiling !== undefined) {
                rows.push(['무신고납부세액 × 20%', formatWon(result.taxComponent)],
                    ['총수입금액 × 0.07%', formatWon(result.revenueComponent)],
                    ['일반 무신고가산세', formatWon(result.nonfiling)],
                    ['적용 유형', result.appliesNonfiling ? '일반 무신고가산세' : '무기장가산세']);
            }
            document.getElementById('resultTableBody').innerHTML = rows.map(([label, value]) =>
                `<tr><td>${label}</td><td class="text-right">${value}</td></tr>`).join('') +
                `<tr class="total-row"><td>예상 가산세</td><td class="text-right">${formatWon(result.applied)}</td></tr>`;
            const cap = result.limited && result.share === 1 ? '미기장 소득 비율은 최대 100%를 적용했습니다. ' : '';
            document.getElementById('resultNotice').textContent = `${cap}국세 기준입니다. 과소신고, 납부지연, 부정 무신고, 가산세 감면과 지방소득세는 별도로 확인하세요.`;
            document.getElementById('formulaContent').textContent = result.exemption
                ? '소득세법 시행령 제147조 및 제132조 제4항의 소규모사업자 제외 기준을 적용했습니다.'
                : '종합소득산출세액 × 미기장·미달기장 소득 비율 × 20%. 복식부기 무신고 비교에서는 두 가산세 중 큰 금액을 적용하며, 같으면 일반 무신고가산세를 적용합니다.';
            showResult();
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        const bookkeepingForm = document.getElementById('bookkeepingPenaltyForm');
        if (bookkeepingForm) bindBookkeepingPenalty(bookkeepingForm);
        const invoiceForm = document.getElementById('invoiceCreditForm');
        if (invoiceForm) bindInvoiceCredit(invoiceForm);
        const sincereForm = document.getElementById('sincereFilingForm');
        if (sincereForm) sincereForm.addEventListener('submit', calculateSincereFiling);
        const expenseForm = document.getElementById('expenseRateForm');
        if (expenseForm) {
            expenseForm.addEventListener('submit', calculateExpenseRate);
            document.getElementById('expenseIsNewBusiness').addEventListener('change', updateExpenseNewBusinessState);
            updateExpenseNewBusinessState();
        }
        const deemedForm = document.getElementById('deemedInputTaxForm');
        if (deemedForm) deemedForm.addEventListener('submit', calculateDeemedInputTax);
    });
})();
