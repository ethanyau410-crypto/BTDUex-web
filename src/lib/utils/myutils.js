//引入aes/rsa加密配置文件
import Utils from "./encrypt/utils.js";
//获取浏览器唯一标识
import FingerprintJS from '@fingerprintjs/fingerprintjs'

const myutils = {
  // 防抖
  debounce(func, wait=2000) {
    let timeout;
    return function () {
      let context = this;
      let args = arguments;

      if (timeout) clearTimeout(timeout);

      let callNow = !timeout;
      timeout = setTimeout(() => {
        timeout = null;
      }, wait);

      if (callNow) func.apply(context, args);
    };
  },
  throttle(fn, time = 2000) {
    let canRun = true; // 通过闭包保存一个标记
    return function () {
      // 在函数开头判断标记是否为true，不为true则return
      if (!canRun) return;
      // 立即设置为false
      canRun = false;
      // 将外部传入的函数的执行放在setTimeout中
      fn.apply(this, arguments);
      setTimeout(() => {
        // 最后在setTimeout执行完毕后再把标记设置为true(关键)表示可以执行下一次循环了。
        // 当定时器没有执行的时候标记永远是false，在开头被return掉

        canRun = true;
      }, time);
    };
  },
  // 复制
  async h5Copy(content) {
    try {
      // 优先使用现代 Clipboard API
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(content);
        return "1";
      } else {
        // 降级到传统方法
        let textarea = document.createElement("textarea");
        textarea.value = content;
        textarea.readOnly = "readOnly";
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        textarea.style.top = "-9999px";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        textarea.setSelectionRange(0, content.length);
        let result = document.execCommand("Copy");
        textarea.remove();
        return result ? "1" : "0";
      }
    } catch (error) {
      console.error('复制失败:', error);
      return "0";
    }
  },
  // 格式化时间戳
  formatDate: (value) => {
    var date = new Date(value);//时间戳为10位需*1000，时间戳为13位的话不需乘1000
    var Y = date.getFullYear() + '-';
    var M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '-';
    var D = (date.getDate() < 10 ? '0' + date.getDate() : date.getDate()) + ' ';
    var h = (date.getHours() < 10 ? '0' + date.getHours() : date.getHours()) + ':';
    var m = (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ':';
    var s = (date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds());
    return Y + M + D + h + m + s;
  },
  //获取浏览器设备信息
  getBrowserInfo: function () {
    var browser = {
      msie: false,
      firefox: false,
      opera: false,
      safari: false,
      chrome: false,
      netscape: false,
      appname: 'unknown',
      version: 0
    },
      ua = window.navigator.userAgent.toLowerCase();
    if (/(msie|firefox|opera|chrome|netscape)\D+(\d[\d.]*)/.test(ua)) {
      browser[RegExp.$1] = true;
      browser.appname = RegExp.$1;
      browser.version = RegExp.$2;
    } else if (/version\D+(\d[\d.]*).*safari/.test(ua)) {
      // safari
      browser.safari = true;
      browser.appname = 'safari';
      browser.version = RegExp.$2;
    }
    return browser.appname + ' ' + browser.version;
  },
  //获取浏览器唯一标识
  getFingerPrintID: async function (){
    const fpPromise = await FingerprintJS.load();
    const result =  await fpPromise.get();
    store.commit("app/setUadata", result.visitorId);
    return result.visitorId;
  },
  // 秒格式化 00:00 格式
  formatTime(second) {
    var sec = second % 60;
    var min = Math.floor(second / 60);
    if (min.toString().length < 2) {
      min = '0' + min;
    }
    if (sec.toString().length < 2) {
      sec = '0' + sec;
    }
    return min + ':' + sec
  },
  //随机生成字符串
  // randomWord(false,16)
  randomWord(randomFlag, min, max) {
    var str = "",
      range = min,
      arr = [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "a",
        "b",
        "c",
        "d",
        "e",
        "f",
        "g",
        "h",
        "i",
        "j",
        "k",
        "l",
        "m",
        "n",
        "o",
        "p",
        "q",
        "r",
        "s",
        "t",
        "u",
        "v",
        "w",
        "x",
        "y",
        "z",
        "A",
        "B",
        "C",
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L",
        "M",
        "N",
        "O",
        "P",
        "Q",
        "R",
        "S",
        "T",
        "U",
        "V",
        "W",
        "X",
        "Y",
        "Z",
      ];

    // 随机产生
    if (randomFlag) {
      range = Math.round(Math.random() * (max - min)) + min;
    }
    for (var i = 0; i < range; i++) {
      var pos = Math.round(Math.random() * (arr.length - 1));
      str += arr[pos];
    }
    return str;
  },
  // 参数非空过滤,排序,拼接
  ruleParams(paramList) {
    //获取非空参数
    var fliterDta = {}
    for (var i in paramList) {
      if (paramList[i] || paramList[i] === 0 || paramList[i] === false) {
        fliterDta[i] = paramList[i]
      }
    }

    // var notNullData=fliterDta

    // 参数key进行排序
    var arr = [];
    for (var key in fliterDta) {
      arr.push(key)
    }
    arr = arr.sort()

    // 创建新对象,排序后的key,依次添加,以及赋上对应的值
    var newmodel = {}//保存排序后的参数对象
    for (var i in arr) {
      var itemKey = arr[i]
      newmodel[itemKey] = fliterDta[itemKey]
    }

    var str = '';
    //------new-----
    var newPar = {}
    var newStr = ''
    newPar.randow = newmodel.randow
    newPar.times = newmodel.times
    newPar.uuid = newmodel.uuid

    for (var keye in newPar) {
      newStr = newStr + keye + '=' + newPar[keye] + '&'
    }
    newStr = newStr.slice(0, -1).toLocaleLowerCase();

    //  32位固定拼接key
    var mdkey = "ggGKmqus1ZfQOPMrYW_OYXNlj_IiS2lx"

    newStr = newStr + "&key=" + mdkey
    //------end-----
    // for (var keye in newmodel) {
    // 	str = str + keye + '=' + newmodel[keye] + '&'
    // }
    // //参数排序拼接后的字符串
    // str = str.slice(0, -1).toLocaleLowerCase();

    // //  32位固定拼接key
    // var mdkey = "ggGKmqus1ZfQOPMrYW_OYXNlj_IiS2lx"

    // str = str + "&key=" + mdkey


    var backData = {
      fliterDta,
      // str,
      newStr
    }

    return backData

  },
  //全屏 
 fullScreen(element) {
    element = element || document.body;
    if (element.requestFullscreen) {
        element.requestFullscreen();
    } else if (element.mozRequestFullScreen) {
        element.mozRequestFullScreen();
    } else if (element.webkitRequestFullscreen) {
        element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
        element.msRequestFullscreen();
    }
  },
  // 退出全屏 
  exitFullscreen () {
    if (document.exitFullscreen) {
        document.exitFullscreen();
    } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
    } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
    }
  },

  // // 上传接口解密

  uploadFaceDecrypt(res) {

    if (res.responseData && res.sign) {


      // 1.res解出aes秘钥
      var aesKey = Utils.JSDecryptCommon(res.sign)
      //  2.aes解出返回数据
      var parseData = Utils.decrypt(res.responseData, aesKey)
      parseData = JSON.parse(parseData)
      var myres = parseData

      return myres

    }
  },

  // 搜索防抖
  searchDebounce(func, wait = 2000) {
    let timeout;
    return function() {
      let context = this;
      let args = arguments;

      clearTimeout(timeout);
      timeout = setTimeout(() => {
        func.apply(context, args);
      }, wait);
    };
  },

};

export default myutils;
