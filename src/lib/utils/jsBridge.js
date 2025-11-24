const userAgent = (navigator.userAgent || navigator.vendor || window.opera);
const browser = {
  isAndroid() {
    return !!userAgent.match(/Android/i);
  },
  isMobileQQ() {
    return /(iPad|iPhone|iPod).*? (IPad)?QQ\/([\d\\.]+)/.test(userAgent) || /\bV1_AND_SQI?_([\d\\.]+)(.*? QQ\/([\d\\.]+))?/.test(userAgent);
  },
  isIOS() {
    return !!userAgent.match(/iPhone|iPad|iPod/i);
  },
  isWx() {
    return !!userAgent.match(/micromessenger/i);
  },
  isChrome() {
    return !!((userAgent.match(/Chrome\/([\d.]+)/) || userAgent.match(/CriOS\/([\d.]+)/)));
  },
  isBaidu() {
    return !!userAgent.match(/baidubrowser/i);
  },
  isUC() {
    return !!userAgent.match(/UCBrowser/i);
  },
  isSafari() {
    return !!userAgent.match(/safari/i);
  },
  isQQBrowser() {
    return !!userAgent.match(/MQQBrowser/i);
  },
  isWeibo() {
    return !!userAgent.match(/weibo/i);
  },
  isAlipay() {
    return !!userAgent.match(/Alipay/i);
  },
  isPPCNative() {
    return !!userAgent.match(/Bitu/i);
  },
};

const isIOSClient = browser.isIOS();
export const isNativeApp = browser.isPPCNative();
let _jsBridge = null;
let handleNativeCallBack = null;

function _setupWebViewJavascriptBridge(callback) {
  if (window.webContext) return callback(window.webContext);
  if (window.WebViewJavascriptBridge) return callback(WebViewJavascriptBridge);
  if (window.WVJBCallbacks) return window.WVJBCallbacks.push(callback);
  window.WVJBCallbacks = [callback];
  let WVJBIframe = document.createElement('iframe');
  WVJBIframe.style.display = 'none';
  WVJBIframe.src = 'wvjbscheme://__BRIDGE_LOADED__';
  document.documentElement.appendChild(WVJBIframe);
  setTimeout(function () {
    document.documentElement.removeChild(WVJBIframe);
    WVJBIframe = null;
  }, 0);
}

export function initalizeJSBridge() {
  return new Promise((resolve, reject) => {
    if (!isNativeApp) return resolve({});
    if (_jsBridge) return resolve(_jsBridge);
    _setupWebViewJavascriptBridge(bridge => {
      _jsBridge = bridge;
      resolve(_jsBridge);
    });
  });
}

export function jsCallNative(action, data) {
  initalizeJSBridge().then(bridge => {
    try {
      // 调用IOS方法
      if (isIOSClient) {
        bridge.callHandler('excuteNativeMethod', {
          action: action,
          params: data,
        }, handleNativeCallBack);
      } else
      if (bridge.excuteNativeMethod)bridge.excuteNativeMethod(action, JSON.stringify(data));// 调用Android原生方法
    } catch (err) {
    }
  });
}

export function regNativeHandler(hooksCallBack) {
  return initalizeJSBridge().then(bridge => {
    const oldCallBacks = [];
    if (handleNativeCallBack)oldCallBacks.push(handleNativeCallBack);
    if (window.handleNativeCallback && window.handleNativeCallback !== oldCallBacks[0])oldCallBacks.push(window.handleNativeCallback);
    const _handleNativeCallBack = function (res, nativeCallBack) {
      oldCallBacks.forEach(callback => {
        callback(res, nativeCallBack);
      });
      return hooksCallBack(res, nativeCallBack);
    };
    window.handleNativeCallback = handleNativeCallBack = _handleNativeCallBack;
    if (isIOSClient)bridge.registerHandler('handleNativeCallback', handleNativeCallBack);
  });
}

export const jsBridge = () => _jsBridge;
