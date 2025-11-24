/**
 * WebSocket协议处理工具
 * 根据当前页面协议自动调整WebSocket协议
 */

// 硬编码的WebSocket路径
let MARKET_WS_PATH = "/market/ws/info"
let SPOT_WS_PATH = "/spot-gateway/websocket/api"
if(process.env.NODE_ENV === 'production'){
    MARKET_WS_PATH = "/cryptocurrency-market/ws/info"
    SPOT_WS_PATH = "/cash-trading-gateway/websocket/api"
}
/**
 * 获取WebSocket主机地址
 * @returns {string} WebSocket主机地址
 */
function getWebSocketHost() {
    // 开发环境使用固定域名
    if (process.env.NODE_ENV === 'development') {
        return 'api.btduex.net'
    }
    
    // 生产环境使用当前域名，去除www前缀
    const host = window.location.host.replace(/^www\./, '')
    return `api.${host}`
    // return `${host}`
}

/**
 * 获取WebSocket协议
 * @returns {string} WebSocket协议 (ws 或 wss)
 */
function getWebSocketProtocol() {
    // 开发环境固定使用 wss
    if (process.env.NODE_ENV === 'development') {
        return 'wss'
    }
    
    // 生产环境根据当前页面协议选择
    return window.location.protocol === 'https:' ? 'wss' : 'ws'
}

/**
 * 构建WebSocket URL
 * @param {string} path - WebSocket路径
 * @returns {string} 完整的WebSocket URL
 */
export function buildWebSocketUrl(path) {
    console.log(process.env.NODE_ENV,'=====process.env.NODE_ENV===');
    
    const protocol = getWebSocketProtocol()
    const host = getWebSocketHost()
    
    console.log(`${protocol}://${host}${path}`, 'buildWebSocketUrl');
    
    return `${protocol}://${host}${path}`
}

/**
 * 获取市场数据WebSocket URL（自动调整协议）
 */
export function getMarketWebSocketUrl() {
    return buildWebSocketUrl(MARKET_WS_PATH)
}

/**
 * 获取现货交易WebSocket URL（自动调整协议）
 */
export function getSpotWebSocketUrl() {
    return buildWebSocketUrl(SPOT_WS_PATH)
} 