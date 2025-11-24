/**
 * @param {Number} timeStamp 判断时间戳格式是否是毫秒
 * @returns {Boolean}
 */
const isMillisecond = timeStamp => {
  const timeStr = String(timeStamp);
  return timeStr.length > 10;
};

/**
 * @param {Number} num 数值
 * @returns {String} 处理后的字符串
 * @description 如果传入的数值小于10，即位数只有1位，则在前面补充0
 */
const getHandledValue = num => {
  return num < 10 ? '0' + num : num;
};

// 计算表头时间+1天
export function getNextDay (d) {
  d = new Date(d);
  d = +d + 1000 * 60 * 60 * 24;
  d = new Date(d);
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}

// 计算表头时间-1天
export function getPreDay (d) {
  d = new Date(d);
  d = +d - 1000 * 60 * 60 * 24;
  d = new Date(d);
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}
/**
* 获取下上个月
* @date 格式为yyyy-mm-dd的日期，如：2014-01-25
*/
export function getPreMonth (date) {
  var arr = date.split('-');
  var year = arr[0]; // 获取当前日期的年份
  var month = arr[1]; // 获取当前日期的月份
  var day = arr[2]; // 获取当前日期的日
  var year2 = year;
  var month2 = parseInt(month) - 1;
  if (month2 === 0) {
    year2 = parseInt(year2) - 1;
    month2 = 12;
  }
  var day2 = day;
  var days2 = new Date(year2, month2, 0);
  days2 = days2.getDate();
  if (day2 > days2)
    day2 = days2;

  if (month2 < 10)
    month2 = '0' + month2;

  var t2 = year2 + '-' + month2 + '-' + day2;
  return t2;
};

/**
* 获取下一个月
* @date 格式为yyyy-mm-dd的日期，如：2014-01-25
*/
export function getNextMonth (date) {
  var arr = date.split('-');
  var year = arr[0]; // 获取当前日期的年份
  var month = arr[1];// 获取当前日期的月份
  var day = arr[2]; // 获取当前日期的日
  var year2 = year;
  var month2 = parseInt(month) + 1;
  if (month2 === 13) {
    year2 = parseInt(year2) + 1;
    month2 = 1;
  }
  var day2 = day;
  var days2 = new Date(year2, month2, 0);
  days2 = days2.getDate();
  if (day2 > days2)
    day2 = days2;

  if (month2 < 10)
    month2 = '0' + month2;


  var t2 = year2 + '-' + month2 + '-' + day2;
  return t2;
}

/**
 * 时间戳转格式化时间
 * new Date(timestamp * 1000)   时间戳为10位需*1000，时间戳为13位的话不需乘1000
 */
export const timestampToTimeByFormat = (timestamp, format = 'yyyy-MM-dd hh:mm:ss') => {
  if ((timestamp + '').length === 10) timestamp *= 1000;
  const date = new Date(timestamp);
  var o = {
    'M+': date.getMonth() + 1, // month
    'd+': date.getDate(), // day
    'H+': date.getHours(), // hour
    'h+': date.getHours(), // hour
    'm+': date.getMinutes(), // minute
    's+': date.getSeconds(), // second
    'q+': Math.floor((date.getMonth() + 3) / 3), // quarter
    S: date.getMilliseconds(), // 毫秒
    w: date.getDay(), // 周几
  };

  if (/(y+)/.test(format))
    format = format.replace(RegExp.$1, (date.getFullYear() + '').substr(4 - RegExp.$1.length));


  for (var k in o) {
    if (new RegExp('(' + k + ')').test(format)) {
      format = format.replace(RegExp.$1, RegExp.$1.length === 1
        ? o[k]
        : ('00' + o[k]).substr(('' + o[k]).length));
    }
  }
  return format;
};

/**
 * 时间戳转格式化时间
 * new Date(timestamp * 1000)   时间戳为10位需*1000，时间戳为13位的话不需乘1000
 */
export const timestampToTime = (timestamp) => {
  var date = new Date(timestamp * 1000);
  var Y = date.getFullYear() + '/';
  var M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '/';
  var D = (date.getDate() < 10 ? '0' + date.getDate() : date.getDate()) + ' ';
  var h = (date.getHours() < 10 ? '0' + date.getHours() : date.getHours()) + ':';
  var m = (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ':';
  var s = (date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds());
  return Y + M + D + h + m + s;
};
export const getTime = (timestamp) => {
  // 转换为式分秒
  let h = parseInt(timestamp / 60 / 60 % 24)
  h = h < 10 ? '0' + h : h
  let m = parseInt(timestamp / 60 % 60)
  m = m < 10 ? '0' + m : m
  let s = parseInt(timestamp % 60)
  s = s < 10 ? '0' + s : s
  // 作为返回值返回
  return h + ':' + m + ':' + s;
};


/**
 * @param {Number} timeStamp 传入的时间戳
 * @param {Number} startType 要返回的时间字符串的格式类型，传入'year'则返回年开头的完整时间
 */
export const getDate = (timeStamp, startType) => {
  const d = new Date(timeStamp * 1000);
  const year = d.getFullYear();
  const month = getHandledValue(d.getMonth() + 1);
  const date = getHandledValue(d.getDate());
  const hours = getHandledValue(d.getHours());
  const minutes = getHandledValue(d.getMinutes());
  const second = getHandledValue(d.getSeconds());
  let resStr = '';
  if (startType === 'year') resStr = year + '-' + month + '-' + date + ' ' + hours + ':' + minutes + ':' + second;
  else resStr = month + '-' + date + ' ' + hours + ':' + minutes;
  return resStr;
};

/**
 * @param {String|Number} timeStamp 时间戳
 * @returns {String} 相对时间字符串
 */
export const getRelativeTime = timeStamp => {
  // 判断当前传入的时间戳是秒格式还是毫秒
  const IS_MILLISECOND = isMillisecond(timeStamp);
  // 如果是毫秒格式则转为秒格式
  if (IS_MILLISECOND) Math.floor(timeStamp /= 1000);
  // 传入的时间戳可以是数值或字符串类型，这里统一转为数值类型
  timeStamp = Number(timeStamp);
  // 获取当前时间时间戳
  const currentTime = Math.floor(Date.parse(new Date()) / 1000);
  // 判断传入时间戳是否早于当前时间戳
  const IS_EARLY = isEarly(timeStamp, currentTime);
  // 获取两个时间戳差值
  let diff = currentTime - timeStamp;
  // 如果IS_EARLY为false则差值取反
  if (!IS_EARLY) diff = -diff;
  let resStr = '';
  const dirStr = IS_EARLY ? '' : '后开始';
  // 少于等于59秒
  if (diff <= 59) resStr = diff + '秒' + dirStr;
  // 多于59秒，少于等于59分钟59秒
  else if (diff > 59 && diff <= 3599) resStr = Math.floor(diff / 60) + '分钟' + dirStr;
  // 多于59分钟59秒，少于等于23小时59分钟59秒
  else if (diff > 3599 && diff <= 86399) resStr = Math.floor(diff / 3600) + '小时' + dirStr;
  // 多于23小时59分钟59秒，少于等于29天59分钟59秒
  else if (diff > 86399 && diff <= 2623859) resStr = Math.floor(diff / 86400) + '天' + dirStr;
  // 多于29天59分钟59秒，少于364天23小时59分钟59秒，且传入的时间戳早于当前
  else if (diff > 2623859 && diff <= 31567859 && IS_EARLY) resStr = getDate(timeStamp);
  else resStr = getDate(timeStamp, 'year');
  return resStr;
};

/**
 * 获取用户当前时区
 * @returns {String} 时区字符串，如 "Asia/Shanghai"
 * @description 使用 Intl.DateTimeFormat 获取用户的本地时区
 */
export const getUserTimezone = () => {
  try {
    // 使用 Intl.DateTimeFormat().resolvedOptions().timeZone 获取当前时区
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return timeZone;
  } catch (error) {
    // 如果获取失败，返回默认时区
    console.warn('获取用户时区失败，使用默认时区 Asia/Shanghai:', error);
    return 'Asia/Shanghai';
  }
};

/**
 * 将用户时区映射到TradingView支持的时区
 * @param {String} userTimezone 用户的实际时区
 * @returns {String} TradingView支持的时区
 */
export const mapToTradingViewTimezone = (userTimezone) => {
  // TradingView支持的时区映射表
  const timezoneMapping = {
    // 澳大利亚时区映射
    'Australia/Melbourne': 'Australia/Sydney',
    'Australia/Perth': 'Australia/Sydney',
    'Australia/Darwin': 'Australia/Sydney',
    'Australia/Canberra': 'Australia/ACT',
    
    // 美国时区映射
    'America/Denver': 'America/Phoenix',
    'America/Detroit': 'America/New_York',
    'America/Indianapolis': 'America/Chicago',
    'America/Anchorage': 'America/Juneau',
    'America/Louisville': 'America/New_York',
    'America/Kentucky/Louisville': 'America/New_York',
    'America/Kentucky/Monticello': 'America/New_York',
    'America/Indiana/Indianapolis': 'America/Chicago',
    'America/North_Dakota/Center': 'America/Chicago',
    'America/North_Dakota/New_Salem': 'America/Chicago',
    'America/North_Dakota/Beulah': 'America/Chicago',
    
    // 欧洲时区映射
    'Europe/Dublin': 'Europe/London',
    'Europe/Oslo': 'Europe/Berlin',
    'Europe/Vienna': 'Europe/Berlin',
    'Europe/Prague': 'Europe/Berlin',
    'Europe/Budapest': 'Europe/Berlin',
    'Europe/Amsterdam': 'Europe/Berlin',
    'Europe/Brussels': 'Europe/Berlin',
    'Europe/Zurich': 'Europe/Berlin',
    
    // 亚洲时区映射
    'Asia/Manila': 'Asia/Shanghai',
    'Asia/Kuala_Lumpur': 'Asia/Singapore',
    'Asia/Dhaka': 'Asia/Kolkata',
    'Asia/Karachi': 'Asia/Dubai',
    'Asia/Tashkent': 'Asia/Dubai',
    'Asia/Yekaterinburg': 'Asia/Dubai',
    'Asia/Ulaanbaatar': 'Asia/Shanghai',
    'Asia/Macau': 'Asia/Hong_Kong',
    'Asia/Phnom_Penh': 'Asia/Bangkok',
    'Asia/Vientiane': 'Asia/Bangkok',
    'Asia/Yangon': 'Asia/Bangkok',
    
    // 太平洋时区映射
    'Pacific/Fiji': 'Pacific/Auckland',
    'Pacific/Guam': 'Asia/Tokyo',
    'Pacific/Saipan': 'Asia/Tokyo',
    'Pacific/Port_Moresby': 'Australia/Brisbane',
    
    // 非洲时区映射
    'Africa/Casablanca': 'Africa/Lagos',
    'Africa/Nairobi': 'Africa/Cairo',
    'Africa/Addis_Ababa': 'Africa/Cairo',
    'Africa/Tunis': 'Africa/Cairo',
    'Africa/Algiers': 'Africa/Lagos',
    
    // 印度洋时区映射
    'Indian/Maldives': 'Asia/Dubai',
    'Indian/Mauritius': 'Asia/Dubai',
    'Indian/Reunion': 'Asia/Dubai',
    
    // 加拿大时区映射
    'America/Edmonton': 'America/Vancouver',
    'America/Calgary': 'America/Vancouver',
    'America/Regina': 'America/Chicago',
    'America/Winnipeg': 'America/Chicago',
    'America/Thunder_Bay': 'America/Toronto',
    'America/Nipigon': 'America/Toronto',
    'America/Rainy_River': 'America/Toronto',
    'America/Atikokan': 'America/Toronto',
    'America/Rankin_Inlet': 'America/Chicago',
    'America/Cambridge_Bay': 'America/Vancouver',
    'America/Yellowknife': 'America/Vancouver',
    'America/Inuvik': 'America/Vancouver',
    'America/Whitehorse': 'America/Vancouver',
    'America/Dawson': 'America/Vancouver',
    'America/Halifax': 'America/Toronto',
    'America/Moncton': 'America/Toronto',
    'America/Goose_Bay': 'America/Toronto',
    'America/Blanc-Sablon': 'America/Toronto',
    'America/St_Johns': 'America/Toronto',
    
    // 南美时区映射
    'America/Montevideo': 'America/Argentina/Buenos_Aires',
    'America/Asuncion': 'America/Sao_Paulo',
    'America/La_Paz': 'America/Lima',
    'America/Guyana': 'America/Caracas',
    'America/Paramaribo': 'America/Caracas',
    'America/Cayenne': 'America/Sao_Paulo',
    'America/Fortaleza': 'America/Sao_Paulo',
    'America/Recife': 'America/Sao_Paulo',
    'America/Araguaina': 'America/Sao_Paulo',
    'America/Maceio': 'America/Sao_Paulo',
    'America/Bahia': 'America/Sao_Paulo',
    'America/Santarem': 'America/Sao_Paulo',
    'America/Campo_Grande': 'America/Sao_Paulo',
    'America/Cuiaba': 'America/Sao_Paulo',
    'America/Porto_Velho': 'America/Sao_Paulo',
    'America/Boa_Vista': 'America/Caracas',
    'America/Manaus': 'America/Lima',
    'America/Eirunepe': 'America/Lima',
    'America/Rio_Branco': 'America/Lima',
  };
  
  // 如果有映射，返回映射的时区
  if (timezoneMapping[userTimezone]) {
    return timezoneMapping[userTimezone];
  }
  
  // 如果用户时区已经在TradingView支持列表中，直接返回
  const supportedTimezones = [
    'Etc/UTC',
    'Africa/Cairo',
    'Africa/Johannesburg',
    'Africa/Lagos',
    'America/Argentina/Buenos_Aires',
    'America/Bogota',
    'America/Caracas',
    'America/Chicago',
    'America/El_Salvador',
    'America/Juneau',
    'America/Lima',
    'America/Los_Angeles',
    'America/Mexico_City',
    'America/New_York',
    'America/Phoenix',
    'America/Santiago',
    'America/Sao_Paulo',
    'America/Toronto',
    'America/Vancouver',
    'Asia/Almaty',
    'Asia/Ashkhabad',
    'Asia/Bahrain',
    'Asia/Bangkok',
    'Asia/Chongqing',
    'Asia/Dubai',
    'Asia/Ho_Chi_Minh',
    'Asia/Hong_Kong',
    'Asia/Jakarta',
    'Asia/Jerusalem',
    'Asia/Kathmandu',
    'Asia/Kolkata',
    'Asia/Kuwait',
    'Asia/Muscat',
    'Asia/Qatar',
    'Asia/Riyadh',
    'Asia/Seoul',
    'Asia/Shanghai',
    'Asia/Singapore',
    'Asia/Taipei',
    'Asia/Tehran',
    'Asia/Tokyo',
    'Atlantic/Reykjavik',
    'Australia/ACT',
    'Australia/Adelaide',
    'Australia/Brisbane',
    'Australia/Sydney',
    'Europe/Athens',
    'Europe/Belgrade',
    'Europe/Berlin',
    'Europe/Copenhagen',
    'Europe/Helsinki',
    'Europe/Istanbul',
    'Europe/London',
    'Europe/Luxembourg',
    'Europe/Madrid',
    'Europe/Moscow',
    'Europe/Paris',
    'Europe/Riga',
    'Europe/Rome',
    'Europe/Stockholm',
    'Europe/Tallinn',
    'Europe/Vilnius',
    'Europe/Warsaw',
    'Europe/Zurich',
    'Pacific/Auckland',
    'Pacific/Chatham',
    'Pacific/Fakaofo',
    'Pacific/Honolulu',
    'Pacific/Norfolk',
    'US/Mountain'
  ];
  
  if (supportedTimezones.includes(userTimezone)) {
    return userTimezone;
  }
  
  // 如果都不匹配，返回默认时区
  console.warn(`用户时区 ${userTimezone} 不被TradingView支持，使用默认时区 Asia/Shanghai`);
  return 'Asia/Shanghai';
};

/**
 * 获取TradingView兼容的用户时区
 * @returns {String} TradingView支持的时区字符串
 */
export const getTradingViewTimezone = () => {
  try {
    const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return mapToTradingViewTimezone(userTimezone);
  } catch (error) {
    console.warn('获取用户时区失败，使用默认时区 Asia/Shanghai:', error);
    return 'Asia/Shanghai';
  }
};

/**
 * 获取指定时区的时间偏移量(分钟)
 * @param {String} timezone 时区标识符，如 'Asia/Shanghai', 'America/New_York'
 * @param {Number} timestamp 可选的时间戳，用于处理夏令时等情况
 * @returns {Number} 相对于UTC的偏移分钟数
 */
export const getTimezoneOffset = (timezone, timestamp = Date.now()) => {
  try {
    // 创建指定时区的日期格式器
    const formatter = new Intl.DateTimeFormat('en', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZoneName: 'longOffset'
    });
    
    // 格式化时间并解析偏移量
    const parts = formatter.formatToParts(new Date(timestamp));
    const timeZoneNamePart = parts.find(part => part.type === 'timeZoneName');
    const timeZoneName = timeZoneNamePart ? timeZoneNamePart.value : null;
    
    if (timeZoneName) {
      // 解析如 'GMT+08:00' 格式的偏移量
      const match = timeZoneName.match(/GMT([+-])(\d{2}):(\d{2})/);
      if (match) {
        const sign = match[1] === '+' ? 1 : -1;
        const hours = parseInt(match[2]);
        const minutes = parseInt(match[3]);
        return sign * (hours * 60 + minutes);
      }
    }
    
    // 备用方法：通过日期差异计算
    const utcDate = new Date(timestamp);
    const localDate = new Date(utcDate.toLocaleString('en-US', { timeZone: timezone }));
    return (localDate.getTime() - utcDate.getTime()) / (1000 * 60);
    
  } catch (error) {
    console.warn(`获取时区 ${timezone} 偏移量失败:`, error);
    return 0; // 默认返回UTC偏移量0
  }
};

/**
 * 将时间戳转换为指定时区的时间
 * @param {String|Number} timestamp 时间戳 (10位或13位)
 * @param {String} timezone 目标时区，如 'Asia/Shanghai', 'America/New_York'
 * @param {String} format 时间格式，默认 'yyyy-MM-dd HH:mm:ss'
 * @returns {String} 格式化后的时间字符串
 * @description 支持将13位毫秒时间戳转换为任意时区的本地时间
 */
export const formatTimestampWithTimezone = (timestamp, timezone = null, format = 'yyyy-MM-dd HH:mm:ss') => {
  if (!timestamp) return '--';
  
  try {
    // 处理时间戳格式
    const ts = (timestamp + '').length === 10 ? timestamp * 1000 : timestamp;
    
    // 如果没有指定时区，使用用户本地时区
    const targetTimezone = timezone || getUserTimezone();
    
    // 使用 Intl.DateTimeFormat 进行时区转换
    const date = new Date(ts);
    
    // 创建时区格式化器
    const formatter = new Intl.DateTimeFormat('sv-SE', {
      timeZone: targetTimezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
    
    // 获取各个时间部分
    const parts = formatter.formatToParts(date);
    const yearPart = parts.find(p => p.type === 'year');
    const monthPart = parts.find(p => p.type === 'month');
    const dayPart = parts.find(p => p.type === 'day');
    const hourPart = parts.find(p => p.type === 'hour');
    const minutePart = parts.find(p => p.type === 'minute');
    const secondPart = parts.find(p => p.type === 'second');
    
    const year = yearPart ? yearPart.value : '1970';
    const month = monthPart ? monthPart.value : '01';
    const day = dayPart ? dayPart.value : '01';
    const hour = hourPart ? hourPart.value : '00';
    const minute = minutePart ? minutePart.value : '00';
    const second = secondPart ? secondPart.value : '00';
    
    // 构建时间对象进行格式化
    const timeObj = {
      'y+': year,
      'M+': month,
      'd+': day,
      'H+': hour,
      'h+': hour,
      'm+': minute,
      's+': second,
      'q+': Math.floor((parseInt(month) - 1 + 3) / 3), // 季度
      S: Math.floor(ts % 1000), // 毫秒
    };
    
    let resultFormat = format;
    
    // 处理年份
    if (/(y+)/.test(resultFormat)) {
      resultFormat = resultFormat.replace(RegExp.$1, year.substr(4 - RegExp.$1.length));
    }
    
    // 处理其他格式
    for (const k in timeObj) {
      if (new RegExp('(' + k + ')').test(resultFormat)) {
        resultFormat = resultFormat.replace(RegExp.$1, RegExp.$1.length === 1 
          ? timeObj[k] 
          : ('00' + timeObj[k]).substr(('' + timeObj[k]).length));
      }
    }
    
    return resultFormat;
    
  } catch (error) {
    console.warn('时区转换失败:', error);
    return '--';
  }
};

/**
 * 获取当前时间在不同时区的显示
 * @param {Array<String>} timezones 时区数组
 * @param {String} format 时间格式
 * @returns {Object} 包含各时区时间的对象
 */
export const getMultiTimezoneTime = (timezones = [], format = 'yyyy-MM-dd HH:mm:ss') => {
  const currentTimestamp = Date.now();
  const result = {};
  
  timezones.forEach(timezone => {
    try {
      result[timezone] = formatTimestampWithTimezone(currentTimestamp, timezone, format);
    } catch (error) {
      result[timezone] = '--';
    }
  });
  
  return result;
};

/**
 * 格式化时间戳为标准格式 (YYYY-MM-DD HH:mm:ss)，支持时区转换
 * @param {String|Number} timestamp 时间戳 (10位或13位)
 * @param {String} timezone 可选的时区参数，如 'Asia/Shanghai', 'America/New_York'
 * @returns {String} 格式化后的时间字符串，如果时间戳无效则返回 '--'
 * @description 扩展版本的formatTimestamp，支持时区转换
 */
export const formatTimestamp = (timestamp, timezone = null) => {
  if (!timestamp) return '--';
  try {
    if (timezone) {
      return formatTimestampWithTimezone(timestamp, timezone, 'yyyy-MM-dd HH:mm:ss');
    }
    return timestampToTimeByFormat(timestamp, 'yyyy-MM-dd HH:mm:ss');
  } catch (error) {
    return '--';
  }
};

/**
 * 常用时区列表 (扩展版本，覆盖项目支持的所有地区)
 */
export const COMMON_TIMEZONES = {
  // 亚洲主要时区
  'Asia/Shanghai': '中国标准时间 (CST)',
  'Asia/Hong_Kong': '香港时间 (HKT)', 
  'Asia/Tokyo': '日本标准时间 (JST)',
  'Asia/Seoul': '韩国标准时间 (KST)',
  'Asia/Singapore': '新加坡标准时间 (SGT)',
  'Asia/Dubai': '海湾标准时间 (GST)',
  'Asia/Kolkata': '印度标准时间 (IST)',
  'Asia/Tehran': '伊朗标准时间 (IRST)',
  
  // 欧洲主要时区
  'Europe/London': '格林尼治标准时间 (GMT)',
  'Europe/Berlin': '中欧时间 (CET)',
  'Europe/Paris': '中欧时间 (CET)',
  'Europe/Rome': '中欧时间 (CET)',
  'Europe/Madrid': '中欧时间 (CET)',
  'Europe/Lisbon': '西欧时间 (WET)',
  'Europe/Moscow': '莫斯科标准时间 (MSK)',
  
  // 美洲主要时区
  'America/New_York': '东部标准时间 (EST)',
  'America/Chicago': '中部标准时间 (CST)',
  'America/Los_Angeles': '太平洋标准时间 (PST)',
  'America/Mexico_City': '中部标准时间 (CST)',
  'America/Sao_Paulo': '巴西利亚时间 (BRT)',
  
  // 大洋洲
  'Australia/Sydney': '澳大利亚东部标准时间 (AEST)',
  'Pacific/Auckland': '新西兰标准时间 (NZST)',
  
  // UTC
  'UTC': '协调世界时 (UTC)'
};

