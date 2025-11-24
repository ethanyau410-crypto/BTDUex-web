export function formatTextByLocale(str) {
    if (typeof str !== 'string') return str;

    // 从缓存中读取语言（例如 localStorage）
    const language = localStorage.getItem('language');

    if (language === 'zh-tw') {
        // 繁体中文环境
        if (!/[《》]/.test(str)) {
            // 如果没有《或》，则在字符串前后加上《》
            return `《${str}》`;
        }
        // 如果已经有《或》，保持原样
        return str;
    } else {
        // 非繁体中文环境，删除所有《和》
        return str.replace(/[《》]/g, '');
    }
}
// utils/precision.js
export function preciseMultiply(a, b, multiple = 1) {
    // 如果没传 a 或 b，就默认 1
    const num1 = a === undefined || a === null || a === '' ? 1 : Number(a);
    const num2 = b === undefined || b === null || b === '' ? 1 : Number(b);

    if (isNaN(num1) || isNaN(num2)) {
        console.warn("❌ preciseMultiply 参数必须是数字或数字字符串");
        return 0;
    }

    // 统计小数位数
    const decimal1 = (num1.toString().split('.')[1] || '').length;
    const decimal2 = (num2.toString().split('.')[1] || '').length;

    // 转成整数
    const int1 = Number(num1.toString().replace('.', ''));
    const int2 = Number(num2.toString().replace('.', ''));

    // 精确相乘
    const result = (int1 * int2) / Math.pow(10, decimal1 + decimal2);

    // 倍数也要保证是数字
    const mul = Number(multiple) || 1;

    // 最终结果
    const final = result * mul;

    return Number(final.toFixed(18));
}



