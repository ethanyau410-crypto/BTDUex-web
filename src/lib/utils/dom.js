import Vue from 'vue';

const isServer = Vue.prototype.$isServer;
const ieVersion = isServer ? 0 : Number(document.documentMode);
/* istanbul ignore next */
const trim = function (string) {
  return (string || '').replace(/^[\s\uFEFF]+|[\s\uFEFF]+$/g, '');
};

const SPECIAL_CHARS_REGEXP = /([:\-_]+(.))/g;
const MOZ_HACK_REGEXP = /^moz([A-Z])/;

/* istanbul ignore next */
const camelCase = function (name) {
  return name
    .replace(SPECIAL_CHARS_REGEXP, function (_, separator, letter, offset) {
      return offset ? letter.toUpperCase() : letter;
    })
    .replace(MOZ_HACK_REGEXP, 'Moz$1');
};

/**
 * 获取DOM元素宽度
 * @param {*} dom 元素
 * return number
 */
export const getDOMWidth = (dom) => {
  if (!dom) return 0;
  return (
    dom.getBoundingClientRect().width || window.getComputedStyle(dom, null).width.replace('px', '')
  );
};

/**
 * 获取DOM元素高度
 * @param {*} dom 元素
 * return number
 */
export const getDOMHeight = (dom) => {
  if (!dom) return 0;
  return (
    dom.getBoundingClientRect().height ||
    window.getComputedStyle(dom, null).height.replace('px', '')
  );
};

export function getClass(el) {
  if (!el) return '';
  if (el.classList) return el.classList.value;
  else return el.className;
}
/* istanbul ignore next */
export function hasClass(el, cls) {
  if (!el || !cls) return false;
  if (cls.indexOf(' ') !== -1) throw new Error('className should not contain space.');
  if (el.classList) return el.classList.contains(cls);
  else return (' ' + el.className + ' ').indexOf(' ' + cls + ' ') > -1;
}

/* istanbul ignore next */
export function addClass(el, cls) {
  if (!el) return;
  var curClass = el.className;
  var classes = (cls || '').split(' ');

  for (var i = 0, j = classes.length; i < j; i++) {
    var clsName = classes[i];
    if (!clsName) continue;

    if (el.classList) el.classList.add(clsName);
    else if (!hasClass(el, clsName)) curClass += ' ' + clsName;
  }
  if (!el.classList) el.className = curClass;
}

/* istanbul ignore next */
export function removeClass(el, cls) {
  if (!el || !cls) return;
  var classes = cls.split(' ');
  var curClass = ' ' + el.className + ' ';

  for (var i = 0, j = classes.length; i < j; i++) {
    var clsName = classes[i];
    if (!clsName) continue;

    if (el.classList) el.classList.remove(clsName);
    else if (hasClass(el, clsName)) curClass = curClass.replace(' ' + clsName + ' ', ' ');
  }
  if (!el.classList) el.className = trim(curClass);
}

/* istanbul ignore next */
export function setStyle(element, styleName, value) {
  if (!element || !styleName) return;

  if (typeof styleName === 'object')
    for (var prop in styleName) setStyle(element, prop, styleName[prop]);
  else {
    styleName = camelCase(styleName);
    if (styleName === 'opacity' && ieVersion < 9)
      element.style.filter = isNaN(value) ? '' : 'alpha(opacity=' + value * 100 + ')';
    else element.style[styleName] = value;
  }
}

/* istanbul ignore next */
export const on = (function () {
  if (!isServer && document.addEventListener) {
    return function (element, event, handler) {
      if (element && event && handler) element.addEventListener(event, handler, false);
    };
  } else {
    return function (element, event, handler) {
      if (element && event && handler) element.attachEvent('on' + event, handler);
    };
  }
})();

/* istanbul ignore next */
export const off = (function () {
  if (!isServer && document.removeEventListener) {
    return function (element, event, handler) {
      if (element && event) element.removeEventListener(event, handler, false);
    };
  } else {
    return function (element, event, handler) {
      if (element && event) element.detachEvent('on' + event, handler);
    };
  }
})();

/* istanbul ignore next */
export const once = function (el, event, fn) {
  var listener = function () {
    if (fn) fn.apply(this, arguments);

    off(el, event, listener);
  };
  on(el, event, listener);
};

/**
 * DOM元素是否在容器内
 */
export const isInContainer = (el, container) => {
  if (isServer || !el || !container) return false;

  const elRect = el.getBoundingClientRect();
  let containerRect;

  if ([window, document, document.documentElement, null, undefined].includes(container)) {
    containerRect = {
      top: 0,
      right: window.innerWidth,
      bottom: window.innerHeight,
      left: 0,
    };
  } else containerRect = container.getBoundingClientRect();

  return (
    elRect.top < containerRect.bottom &&
    elRect.bottom > containerRect.top &&
    elRect.right > containerRect.left &&
    elRect.left < containerRect.right
  );
};

/**
 * DOM元素滑动到顶部
 */
export const scrollTop = (el, from = 0, to, duration = 500, endCallback) => {
  if (!window.requestAnimationFrame) {
    window.requestAnimationFrame =
      window.webkitRequestAnimationFrame ||
      window.mozRequestAnimationFrame ||
      window.msRequestAnimationFrame ||
      function (callback) {
        return window.setTimeout(callback, 1000 / 60);
      };
  }
  const difference = Math.abs(from - to);
  const step = Math.ceil((difference / duration) * 50);

  const scroll = (start, end, step) => {
    if (start === end) {
      endCallback && endCallback();
      return;
    }

    let d = start + step > end ? end : start + step;
    if (start > end) d = start - step < end ? end : start - step;

    if (el === window) window.scrollTo(d, d);
    else el.scrollTop = d;

    window.requestAnimationFrame(() => scroll(d, end, step));
  };
  scroll(from, to, step);
};

// 通过路由信息获取路由标题
export const getRouterTitleWithRoute = (route) => {
  const router = { ...route };
  const meta = { ...route.meta };
  let title = '';
  if (meta.title) {
    if (typeof meta.title === 'function') {
      meta.__titleIsFunction__ = true;
      title = meta.title(router);
    } else title = meta.title;
  }
  meta.title = title;
  router.meta = meta;
  return router;
};

/**
 * @description 根据当前跳转的路由设置显示在浏览器标签的title
 * @param {Object} routeItem 路由对象
 * @param {Object} vm Vue实例 用作国际化
 */
export const setTitle = (routeItem) => {
  window.document.title = getRouterTitleWithRoute(routeItem).meta.title;
};
