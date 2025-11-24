/**
 * [setCookie 设置cookie]
 * [key value t 键 值 时间(秒)]
 */
export const setCookie = function (key, value, t) {
  var d = new Date();
  d.setTime(d.getTime() + t * 1000);
  var expires = 'expires=' + d.toUTCString();
  document.cookie = key + '=' + value + '; ' + expires;
};

/**
 * [getCookie 获取cookie]
 */
export const getCookie = function (key) {
  var arr1 = document.cookie.split('; '); // 由于cookie是通过一个分号+空格的形式串联起来的，所以这里需要先按分号空格截断,变成[name=Jack,pwd=123456,age=22]数组类型；
  for (var i = 0; i < arr1.length; i++) {
    var arr2 = arr1[i].split('='); // 通过=截断，把name=Jack截断成[name,Jack]数组；
    if (arr2[0] === key)
      return decodeURI(arr2[1]);
  }
};

/**
 * [removeCookie 移除cookie]
 */
export const removeCookie = function (key) {
  setCookie(key, '', -1); // 把cookie设置为过期
};

const localStorage = window.localStorage;
const sessionStorage = window.sessionStorage;
/**
 * localStorage 保存值
 * @param {*} key
 * @param {*} value
 */
export const lsSetItem = function (key, value) {
  if (localStorage) localStorage.setItem(key, value);
};

/**
 * localStorage 获取
 * @param {*} key
 * @param {*} value
 * return string
 */
export const lsGetItem = function (key) {
  if (localStorage) return localStorage.getItem(key);
  return '';
};

/**
 * localStorage 移除
 * @param {*} key
 * @param {*} value
 */
export const lsRemoveItem = function (key) {
  if (localStorage) return localStorage.removeItem(key, value);
};

/**
 * localStorage 清除
 */
export const lsClear = function () {
  if (localStorage)localStorage.clear();
};

/**
 * sessionStorage 保存值
 * @param {*} key
 * @param {*} value
 */
export const ssSetItem = function (key, value) {
  if (sessionStorage)sessionStorage.setItem(key, value);
};

/**
 * sessionStorage 获取
 * @param {*} key
 * @param {*} value
 * return string
 */
export const ssGetItem = function (key) {
  if (sessionStorage) return sessionStorage.getItem(key);
  return '';
};

/**
 * sessionStorage 移除
 * @param {*} key
 * @param {*} value
 */
export const ssRemoveItem = function (key) {
  if (sessionStorage) return sessionStorage.removeItem(key, value);
};

/**
 * sessionStorage 清除
 */
export const ssClear = function () {
  if (sessionStorage)sessionStorage.clear();
};
