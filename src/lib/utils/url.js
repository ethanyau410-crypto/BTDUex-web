/**
 * URL 相关工具函数
 */

/**
 * 将 URL 中的域名替换为当前域名
 * @param url 原始 URL 字符串
 * @returns 替换域名后的 URL 字符串
 * 
 * @example
 * // 假设当前域名是 https://example.com
 * replaceDomainWithCurrent('https://h5.btduex.net/zh-tw/invite-register?inviteCode=CRTKEH')
 * // 返回: 'https://example.com/zh-tw/invite-register?inviteCode=CRTKEH'
 */
export function replaceDomainWithCurrent(url) {
  if (!url || typeof url !== 'string') {
    return url
  }

  try {
    // 解析原始 URL
    const urlObj = new URL(url)
    
    // 获取当前域名（包含协议）
    const currentOrigin = window.location.origin
    
    // 替换域名，保留路径和查询参数
    urlObj.host = new URL(currentOrigin).host
    urlObj.protocol = new URL(currentOrigin).protocol
    
    return urlObj.toString()
  } catch (error) {
    // 如果 URL 解析失败，尝试简单的字符串替换
    console.warn('URL parsing failed, using string replacement:', error)
    
    // 使用正则表达式匹配并替换域名
    // 匹配 http:// 或 https:// 开头的域名
    const urlPattern = /^(https?:\/\/)([^\/]+)(.*)$/
    const match = url.match(urlPattern)
    
    if (match) {
      const protocol = match[1]
      const rest = match[3] // 路径和查询参数
      const currentHost = window.location.host
      return `${protocol}${currentHost}${rest}`
    }
    
    // 如果都不匹配，返回原始 URL
    return url
  }
}

