import { BigNumber } from 'bignumber.js'

// 配置BigNumber，避免科学计数法
BigNumber.config({
    EXPONENTIAL_AT: [-20, 20], // 设置科学计数法的阈值
    DECIMAL_PLACES: 20, // 设置默认小数位数
    ROUNDING_MODE: BigNumber.ROUND_HALF_UP // 设置舍入模式
})

const computeFloatNum = {

    // 浮点数加减乘除的四个接口
    add(a, b, digits) {
        const bn1 = new BigNumber(a || 0)
        const bn2 = new BigNumber(b || 0)
        const result = bn1.plus(bn2)
        
        if(digits !== undefined && digits !== null){
            return result.toFixed(digits)
        }else{
            return result.toString()
        }
    },
    
    subtract(a, b, digits) {
        const bn1 = new BigNumber(a || 0)
        const bn2 = new BigNumber(b || 0)
        const result = bn1.minus(bn2)
        
        if(digits !== undefined && digits !== null){
            return result.toFixed(digits)
        }else{
            return result.toString()
        }
    },
    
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
        const bn1 = new BigNumber(a || 0)
        const bn2 = new BigNumber(b || 0)
        
        if(bn2.isZero()){
            throw new Error('除数不能为零')
        }
        
        const result = bn1.dividedBy(bn2)
        
        if(digits !== undefined && digits !== null){
            return result.toFixed(digits)
        }else{
            return result.toString()
        }
    },
    
    // 乘法 - 向下取整版本（用于mount计算）
    multiplyFloor(a, b, digits) {
        const bn1 = new BigNumber(a || 0)
        const bn2 = new BigNumber(b || 0)
        const result = bn1.times(bn2)
        
        if(digits !== undefined && digits !== null){
            return result.toFixed(digits, BigNumber.ROUND_DOWN)
        }else{
            return result.toString()
        }
    },
    
    // 除法 - 向下取整版本（用于mount计算）
    divideFloor(a, b, digits) {
        const bn1 = new BigNumber(a || 0)
        const bn2 = new BigNumber(b || 0)
        
        if(bn2.isZero()){
            throw new Error('除数不能为零')
        }
        
        const result = bn1.dividedBy(bn2)
        
        if(digits !== undefined && digits !== null){
            return result.toFixed(digits, BigNumber.ROUND_DOWN)
        }else{
            return result.toString()
        }
    },

    // 使用BigNumber的toFixed方法，确保精度准确
    toFixed(num, s) {
        const bn = new BigNumber(num || 0)
        return bn.toFixed(s)
    },

    // 向下取整方法（用于mount计算）
    toFloor(num, s) {
        const bn = new BigNumber(num || 0)
        return bn.toFixed(s, BigNumber.ROUND_DOWN)
    }

}

export default computeFloatNum