(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('closureResidualForm');
        if (!form) return;

        const fields = document.getElementById('closureItems');
        const template = document.getElementById('closureItemTemplate');
        const reportTemplate = document.getElementById('closureDetailTemplate');
        const addButton = document.getElementById('closureAddItem');
        const error = document.getElementById('closureError');
        const { firstDate, secondDate } = form.elements;
        const typeLabels = { inventory: '재고', equipment: '기계·집기 등', building: '건물·구축물' };
        const won = value => `${value.toLocaleString('ko-KR', { maximumFractionDigits: 3 })}원`;
        const signedWon = value => value > 0 ? `+${won(value)}` : won(value);
        const parseAmount = node => /^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(node.value)
            ? Number(node.value.replace(/,/g, '')) : NaN;
        let nextId = 0;

        function clearError() {
            error.hidden = true;
            error.textContent = '';
        }

        function updateItems() {
            const rows = [...fields.children];
            rows.forEach((row, index) => {
                const legend = `품목 ${index + 1}`;
                row.querySelector('legend').textContent = legend;
                const remove = row.querySelector('.btn-remove');
                remove.disabled = rows.length === 1;
                remove.setAttribute('aria-label', `${legend} 삭제`);

                const included = row.querySelector('[data-field="status"]').value === 'included';
                const inventory = row.querySelector('[data-field="type"]').value === 'inventory';
                const groups = [
                    ['inventory', included && inventory],
                    ['compareInventory', included && inventory && secondDate.value !== ''],
                    ['depreciable', included && !inventory]
                ];
                for (const [key, relevant] of groups) {
                    const group = row.querySelector(`[data-kind="${key}"]`);
                    group.hidden = !relevant;
                    for (const input of group.querySelectorAll('input')) {
                        input.disabled = !relevant;
                        input.required = relevant;
                    }
                }
            });
            addButton.disabled = rows.length >= 30;
        }

        function addItem(values = {}, focus = false) {
            const row = template.content.firstElementChild.cloneNode(true);
            nextId += 1;
            for (const label of row.querySelectorAll('label')) {
                const key = label.dataset.label;
                const input = row.querySelector(`[data-field="${key}"]`);
                input.id = `closureItem${nextId}-${key}`;
                label.htmlFor = input.id;
                if (Object.hasOwn(values, key)) input.value = values[key];
            }
            fields.append(row);
            updateItems();
            if (focus) row.querySelector('[data-field="name"]').focus();
        }

        addItem({ name: '업소용 냉장고', type: 'equipment', status: 'included', acquiredOn: '2025-07-10', purchase: '4,000,000' });
        addItem({ name: '남은 판매용 재고', type: 'inventory', status: 'included', marketFirst: '500,000', marketSecond: '500,000' });
        addButton.addEventListener('click', () => {
            addItem({}, true);
            fields.dispatchEvent(new Event('change', { bubbles: true }));
        });
        fields.addEventListener('click', event => {
            const button = event.target.closest('.btn-remove');
            if (!button) return;
            const row = button.closest('fieldset');
            const neighbor = row.nextElementSibling || row.previousElementSibling;
            row.remove();
            updateItems();
            fields.dispatchEvent(new Event('change', { bubbles: true }));
            (neighbor?.querySelector('[data-field="name"]') || addButton).focus();
        });
        const refresh = () => {
            clearError();
            updateItems();
        };
        form.addEventListener('input', refresh);
        form.addEventListener('change', refresh);

        form.addEventListener('submit', event => {
            event.preventDefault();
            clearError();
            try {
                const items = [...fields.children].map(row => {
                    const get = key => row.querySelector(`[data-field="${key}"]`);
                    return {
                        name: get('name').value,
                        type: get('type').value,
                        status: get('status').value,
                        acquiredOn: get('acquiredOn').value,
                        purchase: parseAmount(get('purchase')),
                        marketValues: [parseAmount(get('marketFirst')), parseAmount(get('marketSecond'))]
                    };
                });
                const result = ClosureResidualVatMath.calculate({ firstDate: firstDate.value, secondDate: secondDate.value, items });
                const body = document.getElementById('resultTableBody');
                body.replaceChildren();
                const summary = result.totals.flatMap(({ date, base, vat }, index) => [
                    [`${index + 1}안 · ${date} 과세표준 소계`, result.calculated ? won(base) : '계산한 품목 없음'],
                    [`${index + 1}안 · 잔존재화 예상 부가세 소계`, result.calculated ? won(vat) : '계산한 품목 없음', 'total-row']
                ]);
                if (result.vatDifference !== null && result.calculated) {
                    summary.push(['예상 부가세 차이 (2안 − 1안)', signedWon(result.vatDifference), 'highlight-row']);
                }
                summary.push(['계산 품목 / 확인 필요', `${result.calculated}개 / ${result.unresolved}개`]);
                for (const [label, value, className = ''] of summary) {
                    const row = body.insertRow();
                    row.className = className;
                    row.insertCell().textContent = label;
                    const cell = row.insertCell();
                    cell.className = 'text-right';
                    cell.textContent = value;
                }

                const wrap = reportTemplate.content.cloneNode(true);
                const detailBody = wrap.querySelector('tbody');
                for (const item of result.rows) {
                    const scenarios = item.scenarios || [null];
                    scenarios.forEach((scenario, index) => {
                        const basis = scenario
                            ? (item.type === 'inventory' ? '해당 폐업일 시가' : `${scenario.elapsed}기 경과 · ${scenario.remainingPercent}% 반영`)
                            : (item.status === 'unknown' ? '과세대상 확인 필요 · 소계에서 보류' : '사용자가 계산 대상에서 제외');
                        const row = detailBody.insertRow();
                        const name = document.createElement('th');
                        name.scope = 'row';
                        name.textContent = item.name;
                        row.append(name);
                        for (const value of [
                            typeLabels[item.type], scenario ? `${index + 1}안` : '—', basis,
                            scenario ? won(scenario.baseHundredths / 100) : '—',
                            scenario ? won(ClosureResidualVatMath.vatFromBase(scenario.baseHundredths)) : '—'
                        ]) row.insertCell().textContent = value;
                    });
                }
                document.getElementById('formulaContent').replaceChildren(wrap);
                document.getElementById('resultNotice').textContent =
                    '일반과세자 잔존재화 중 확인된 품목만 반영한 예상치입니다. 폐업일까지의 다른 거래, 미확인 품목, 의제매입세액 조정은 포함하지 않습니다. 2026-12-01 확인 법령을 2027년 비교에도 같은 기준으로 적용합니다.';
                updateReportHeaders('TAXYOU REPORT', '폐업 잔존재화 부가세 계산 결과');
                showResult();
            } catch (cause) {
                document.getElementById('resultBox').style.display = 'none';
                error.textContent = cause.message;
                error.hidden = false;
                error.focus();
            }
        });
    });
})();
