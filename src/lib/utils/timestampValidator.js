/**
 * 时间戳验证工具
 * 根据业务需求判断时间戳是否有效
 */

/**
 * 方法1: 只接受13位毫秒级时间戳为有效
 * @param {number|string} timestamp - 时间戳
 * @returns {boolean} - 是否为有效时间戳
 */
function isValidTimestamp(timestamp) {
  // 转换为字符串以检查位数
  const timestampStr = String(timestamp);
  
  // 只接受13位数字的毫秒级时间戳
  if (timestampStr.length !== 13) {
    return false;
  }
  
  // 检查是否为纯数字
  if (!/^\d+$/.test(timestampStr)) {
    return false;
  }
  
  // 转换为数字
  const timestampNum = Number(timestamp);
  
  // 检查是否在合理的时间范围内
  // 1970-01-01 到 2099-12-31 之间
  const minTimestamp = 0; // 1970-01-01
  const maxTimestamp = 4102444800000; // 2099-12-31
  
  return timestampNum >= minTimestamp && timestampNum <= maxTimestamp;
}

/**
 * 方法2: 更灵活的时间戳验证（支持秒级和毫秒级，但有不同的判断标准）
 * @param {number|string} timestamp - 时间戳
 * @returns {object} - 验证结果对象
 */
function validateTimestamp(timestamp) {
  const timestampStr = String(timestamp);
  const timestampNum = Number(timestamp);
  
  // 基本格式检查
  if (!/^\d+$/.test(timestampStr) || isNaN(timestampNum)) {
    return {
      isValid: false,
      type: null,
      reason: '不是有效的数字格式'
    };
  }
  
  // 10位数字 - 秒级时间戳
  if (timestampStr.length === 10) {
    const date = new Date(timestampNum * 1000);
    return {
      isValid: false, // 根据你的需求，10位时间戳为无效
      type: 'seconds',
      reason: '秒级时间戳不被接受',
      date: date.toISOString()
    };
  }
  
  // 13位数字 - 毫秒级时间戳
  if (timestampStr.length === 13) {
    const date = new Date(timestampNum);
    
    // 检查日期是否有效
    if (isNaN(date.getTime())) {
      return {
        isValid: false,
        type: 'milliseconds',
        reason: '时间戳对应的日期无效'
      };
    }
    
    // 检查是否在合理范围内
    const currentTime = Date.now();
    const oneYearFromNow = currentTime + (365 * 24 * 60 * 60 * 1000);
    
    if (timestampNum < 0 || timestampNum > oneYearFromNow) {
      return {
        isValid: false,
        type: 'milliseconds',
        reason: '时间戳超出合理范围',
        date: date.toISOString()
      };
    }
    
    return {
      isValid: true,
      type: 'milliseconds',
      reason: '有效的毫秒级时间戳',
      date: date.toISOString()
    };
  }
  
  // 其他位数
  return {
    isValid: false,
    type: null,
    reason: `不支持的时间戳位数: ${timestampStr.length}位`
  };
}

/**
 * 方法3: 简单粗暴的判断方式（按照你的示例）
 * @param {number|string} timestamp - 时间戳
 * @returns {boolean} - 是否为有效时间戳
 */
function isValidTimestampSimple(timestamp) {
  const timestampStr = String(timestamp);
  
  // 你的示例规律：13位有效，10位无效
  return timestampStr.length === 13 && /^\d+$/.test(timestampStr);
}

// 测试你的示例
console.log('=== 测试结果 ===');
console.log('1754724481 (10位):', isValidTimestamp(1754724481)); // false
console.log('1754724479498 (13位):', isValidTimestamp(1754724479498)); // true

console.log('\n=== 详细验证结果 ===');
console.log('1754724481:', validateTimestamp(1754724481));
console.log('1754724479498:', validateTimestamp(1754724479498));

// 导出方法
export {
  isValidTimestamp,
  validateTimestamp,
  isValidTimestampSimple
};

// 如果是在Node.js环境中使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    isValidTimestamp,
    validateTimestamp,
    isValidTimestampSimple
  };
}
