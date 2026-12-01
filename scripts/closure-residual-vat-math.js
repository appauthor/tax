(function (root) {
    'use strict';

    const percentPerPeriod = { building: 5, equipment: 25 };
    const currentLawYears = [2026, 2027];
    const vatPercent = 10;

    function dateParts(value, label) {
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
        if (match) {
            const [, year, month, day] = match.map(Number);
            const date = new Date(Date.UTC(year, month - 1, day));
            if (date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day) {
                return { year, period: year * 2 + Number(month >= 7) };
            }
        }
        throw new RangeError(`${label}을(를) 정확히 입력하세요.`);
    }

    function amount(value, label) {
        if (!Number.isSafeInteger(value) || value < 0 || value > 1_000_000_000_000) {
            throw new RangeError(`${label}은(는) 0원부터 1조 원까지 원 단위로 입력하세요.`);
        }
        return value;
    }

    function calculate(input) {
        const dates = [input.firstDate];
        if (input.secondDate) dates.push(input.secondDate);
        const periods = dates.map(value => {
            const { year, period } = dateParts(value, '폐업일');
            if (!currentLawYears.includes(year)) throw new RangeError('폐업일은 2026년 또는 2027년으로 입력하세요.');
            return period;
        });
        if (input.items.length === 0 || input.items.length > 30) {
            throw new RangeError('남은 품목을 1개 이상 30개까지 입력하세요.');
        }

        const rows = input.items.map((item, index) => {
            const label = `품목 ${index + 1}`;
            const name = item.name.trim() || label;
            if (item.status === 'outside' || item.status === 'unknown') {
                return { name, type: item.type, status: item.status };
            }
            if (item.status !== 'included') throw new RangeError(`${label}의 과세대상 여부를 선택하세요.`);
            if (item.type === 'inventory') {
                return {
                    name, type: item.type, status: item.status,
                    scenarios: dates.map((_, i) => ({
                        baseHundredths: amount(item.marketValues[i], `${label}의 ${i + 1}안 시가`) * 100
                    }))
                };
            }

            if (!Object.hasOwn(percentPerPeriod, item.type)) throw new RangeError(`${label}의 자산 종류를 선택하세요.`);
            const rate = percentPerPeriod[item.type];
            const acquisition = dateParts(item.acquiredOn, `${label}의 취득일`);
            if (acquisition.year < 1900 || dates.some(date => item.acquiredOn > date)) {
                throw new RangeError(`${label}의 취득일은 1900년 이후이며 모든 비교 폐업일과 같거나 빨라야 합니다.`);
            }
            const purchase = amount(item.purchase, `${label}의 취득가액`);
            return {
                name, type: item.type, status: item.status,
                scenarios: periods.map(period => {
                    const elapsed = period - acquisition.period;
                    const remainingPercent = Math.max(0, 100 - elapsed * rate);
                    return { elapsed, remainingPercent, baseHundredths: purchase * remainingPercent };
                })
            };
        });

        const bases = dates.map((_, index) =>
            rows.reduce((sum, row) => sum + (row.scenarios?.[index].baseHundredths ?? 0), 0));
        const totals = dates.map((date, index) => ({
            date, base: bases[index] / 100, vat: vatFromBase(bases[index])
        }));
        return {
            rows, totals,
            calculated: rows.filter(row => row.status === 'included').length,
            unresolved: rows.filter(row => row.status === 'unknown').length,
            vatDifference: dates.length === 2 ? vatFromBase(bases[1] - bases[0]) : null
        };
    }

    function vatFromBase(baseHundredths) {
        return baseHundredths / (10_000 / vatPercent);
    }

    const api = { calculate, vatFromBase };
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.ClosureResidualVatMath = api;
})(typeof globalThis === 'object' ? globalThis : this);
