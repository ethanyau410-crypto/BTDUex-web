import { BigNumber } from 'bignumber.js'
// 配置BigNumber，避免科学计数法
BigNumber.config({
    EXPONENTIAL_AT: [-20, 20], // 设置科学计数法的阈值
    DECIMAL_PLACES: 20, // 设置默认小数位数
    ROUNDING_MODE: BigNumber.ROUND_HALF_UP // 设置舍入模式
})
//判断obj是否为一个整数
function isInteger(obj) {
    return Math.floor(obj) === obj
}

/*
 * 将一个浮点数转成整数，返回整数和倍数。如 3.14 >> 314，倍数是 100
 * @param floatNum {number} 小数
 * @return {object}
 *   {times:100, num: 314}
 */
function toInteger(floatNum) {
    var ret = { times: 1, num: 0 }
    if (isInteger(floatNum)) {
        ret.num = floatNum
        return ret
    }
    var strfi = floatNum + ''
    var dotPos = strfi.indexOf('.')
    var len = strfi.substr(dotPos + 1).length
    var times = Math.pow(10, len)
    var intNum = parseInt(floatNum * times + 0.5, 10)
    ret.times = times
    ret.num = intNum
    return ret
}

/*
 *@param a {number} 运算数1
 *@param b {number} 运算数2
 *@param digits {number} 精度，保留的小数点数，比如 2, 即保留为两位小数
 *@param op {string} 运算类型，有加减乘除（add/subtract/multiply/divide）
*/
function operation(a, b, digits, op) {
    var o1 = toInteger(a)
    var o2 = toInteger(b)
    var n1 = o1.num
    var n2 = o2.num
    var t1 = o1.times
    var t2 = o2.times
    var max = t1 > t2 ? t1 : t2
    var result = null
    switch (op) {
        case 'add':
            if (t1 === t2) { // 两个小数位数相同
                result = n1 + n2
            } else if (t1 > t2) { // o1 小数位 大于 o2
                result = n1 + n2 * (t1 / t2)
            } else { // o1 小数位 小于 o2
                result = n1 * (t2 / t1) + n2
            }
            return result / max
        case 'subtract':
            if (t1 === t2) {
                result = n1 - n2
            } else if (t1 > t2) {
                result = n1 - n2 * (t1 / t2)
            } else {
                result = n1 * (t2 / t1) - n2
            }
            return result / max
        case 'multiply':
            result = (n1 * n2) / (t1 * t2);
            if(digits){
                return computeFloatNum.toFixed(result,digits)
            }else{
                return result
            }
        case 'divide':
            result = (n1 / n2) * (t2 / t1)
            if(digits){
                return computeFloatNum.toFixed(result,digits)
            }else{
                return result
            }
        case 'multiplyFloor':
            result = (n1 * n2) / (t1 * t2);
            if(digits){
                return computeFloatNum.toFloor(result,digits)
            }else{
                return result
            }
        case 'divideFloor':
            result = (n1 / n2) * (t2 / t1)
            if(digits){
                return computeFloatNum.toFloor(result,digits)
            }else{
                return result
            }
    }
}

const computeFloatNum = {

    // 浮点数加减乘除的四个接口
    add(a, b, digits) {
        return operation(a, b, digits, 'add')
    },
    subtract(a, b, digits) {
        return operation(a, b, digits, 'subtract')
    },
    // // 乘法
    // multiply(a, b, digits) {
    //     return operation(a, b, digits, 'multiply')
    // },
    // 乘法
    multiply(a, b, digits) {
        const bn1 = new BigNumber(a || 0)
        const bn2 = new BigNumber(b || 0)
        const result = bn1.times(bn2)
        
        if(digits !== undefined && digits !== null){
            return result.toFixed(digits)
        }else{
            return result.toString()
        }
    },
    // 除法
    divide(a, b, digits) {
        return operation(a, b, digits, 'divide')
    },
    // 乘法 - 向下取整版本（用于mount计算）
    multiplyFloor(a, b, digits) {
        return operation(a, b, digits, 'multiplyFloor')
    },
    // 除法 - 向下取整版本（用于mount计算）
    divideFloor(a, b, digits) {
        return operation(a, b, digits, 'divideFloor')
    },
    // toFixed 修复四舍五入准确问题

    // 修复前
    //1.0450.toFixed(2)  => 1.04
    //1.0451.toFixed(2)  => 1.05
    // 修复后
    //1.0450.toFixed(2)  => 1.05
    //1.0451.toFixed(2)  => 1.05

    toFixed(num, s) {
        var times = Math.pow(10, s)
        var des = num * times + 0.5
        des = parseInt(des, 10) / times
        return des + ''
    },

    // 向下取整方法（用于mount计算）
    toFloor(num, s) {
        var times = Math.pow(10, s)
        var des = Math.floor(num * times) / times
        return des
    }

}
export default computeFloatNum