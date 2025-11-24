// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from "vue";

import ElementUI from "element-ui";
import "element-ui/lib/theme-chalk/index.css";
import Sticky from 'vue-sticky-directive'

Vue.use(ElementUI);
Vue.use(Sticky)
// import Vant from 'vant';
// import 'vant/lib/index.css';

// Vue.use(Vant);
import App from "./App";
// import "@/lib/styles/common.less";
import "@/lib/styles/normalize.css";
import "@/lib/styles/iconfont/iconfont.css";
import "@/lib/styles/font/iconfont.css";
import "@/lib/styles/iconfont_new/iconfont.css";

import "@/lib/styles/base.css";

import urlConfig from "@/urlConfig.js";
window.$urlConfig = urlConfig;

import { router } from "./router";
import store from "./store/index";
window.$store = store;



import { message } from "./lib/utils/msg";
Vue.prototype.$message = message;

import { notify } from "./lib/utils/notify";
Vue.prototype.$notify = notify;

//rem 转换
import "lib-flexible/flexible.js";

// 懒加载
import VueLazyLoad from "vue-lazyload";
Vue.use(VueLazyLoad, {
  preLoad: 1,
  error: require("./assets/imgs/chart-up.png"),
  loading: require("./assets/imgs/chart-up.png"),
  attempt: 2
});

import listNone from "@/components/base/listnone.vue";
Vue.component("listNone", listNone);

import Server from "./tool/server";

import vueSwiper from "vue-awesome-swiper";

import Base64 from "js-base64";
Vue.prototype.$Base64 = Base64;

// vue-cookies配置
import cookies from 'vue-cookies';

// vue2中的设置方式
Vue.prototype.$cookies = cookies;

// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";

//设备检测
import VueDeviceDetector from "vue-device-detector";
Vue.use(VueDeviceDetector);

// import {
//   get,
//   post
// } from '@/util/axios'
// import "./mock";

Vue.use(vueSwiper);

Vue.locale = () => { };

import i18n from "./locales/index";
Vue.prototype._i18n = i18n;

import ElTableInfiniteScroll from "el-table-infinite-scroll";
import { langWhiteList, formatLang } from "@/lib/utils/lang.js";
import BigNumber from "bignumber.js";
// 懒加载
Vue.directive("el-table-infinite-scroll", ElTableInfiniteScroll);

/** 封装请求*/
Vue.prototype.$Server = Server;
window.$Server = Server;

Vue.config.productionTip = false;

// 初始化语言和路由重定向
(function () {
  const path = window.location.pathname;
  const pathLang = path.split('/')[1];

  if (!langWhiteList.includes(pathLang)) {
    const uaLanguage = formatLang(navigator.language) || 'en-gb';
    const oldLanguage = localStorage.getItem("language");
    const lang = oldLanguage || uaLanguage;
    const newPath = `/${lang}${path === '/' ? '' : path}`;

    // 使用 replace 跳转，避免产生无用的历史记录
    window.location.replace(newPath);
  }
})();

// Vue.prototype.$get = get // 定义全局点击函数
// Vue.prototype.$post = post // 定义全局点击函数
/* eslint-disable no-new */
//设置浏览器标识

Vue.mixin({
  filters: {
    filName(value) {
      if (!value) {
        return "--";
      } else if (Number(value)) {
        return value.slice(0, 3) + "****" + value.slice(-4);
      } else if (value.indexOf("@") != -1) {
        var index = value.indexOf("@");
        if (index < 3) {
          return value.slice(0, index) + "****" + value.slice(index);
        } else {
          return value.slice(0, 3) + "****" + value.slice(index);
        }
      } else {
        if (value.length >= 3) {
          return value.slice(0, 1) + "****" + value.slice(-1);
        } else {
          return value;
        }
      }
    },
    filEmail(value) {
      if (!value) {
        return "--";
      } else {
        var index = value.indexOf("@");
        if (index < 3) {
          return value.slice(0, index) + "****" + value.slice(index);
        } else {
          return value.slice(0, 3) + "****" + value.slice(index);
        }
      }
    },
    filPhone(value) {
      if (!value) {
        return "--";
      } else if (value.length < 7) {
        return value.slice(0, 3) + "****" + value.slice(-2);
      } else {
        return value.slice(0, 3) + "****" + value.slice(-4);
      }
    },
    //数字补0
    // padDecimal(num, digits) {
    //   num = Number(num)
    //   if(num){
    //     const factor = Math.pow(10, digits);
    //     const paddedNum = (num * factor).toFixed(digits);
    //     return parseFloat(paddedNum);
    //   }else{
    //     return '--'
    //   }
    // },

    //数字补0
    // padDecimal (value, dto) {
    //   if (value && dto) {
    //     var numValue = Number(value);
    //     // 向下保留两位
    //     var filNUmber =
    //       Math.floor(numValue * Math.pow(10, dto + 2)) / Math.pow(10, dto + 2);
    //     //解决小数计算 78.1 *100 =7809的问题
    //     // var filNUmber =
    //     //   Math.floor(computeFloatNum.multiply(numValue, 100)) / 100;
    //     // var filNUmber = Math.floor(computeFloatNum.multiply(numValue, Math.pow(10,v))) / Math.pow(10,dto)
    //     let zeros = "0".repeat(dto);
    //     // Math.floor后结果为整数
    //     if (filNUmber.toString().indexOf(".") == -1) {
    //       return filNUmber + "." + zeros;
    //     } else {
    //       // Math.floor后有小数 小数位不足2位
    //       var leng = checkDecimalPlaces(value);
    //       if (leng < dto) {
    //         return filNUmber + "0".repeat(dto - leng)
    //       } else {
    //         // Math.floor后有小数 小数位满足2位
    //         return value;
    //       }

    //     }
    //   } else {
    //     return "--";
    //   }
    // },
    // 数字补0 - 使用BigNumber避免精度丢失
    padDecimal(value, decimalPlaces) {
      // 参数验证
      // if (!value && value !== 0) return "--";
      // if (!decimalPlaces && decimalPlaces !== 0) return "--";
      if (value && decimalPlaces) {
        try {
          // 使用BigNumber处理数值，避免精度丢失
          const bigValue = new BigNumber(value);

          // 如果是无效数字，返回默认值
          if (!bigValue.isFinite()) return "--";

          // 向下取整到指定小数位数
          const factor = new BigNumber(10).pow(decimalPlaces);
          const truncated = bigValue
            .multipliedBy(factor)
            .integerValue(BigNumber.ROUND_DOWN)
            .dividedBy(factor);

          // 格式化为固定小数位数的字符串
          return truncated.toFixed(decimalPlaces);
        } catch (error) {
          console.warn(
            "padDecimal error:",
            error,
            "value:",
            value,
            "decimalPlaces:",
            decimalPlaces
          );
          return "--";
        }
      } else {
      }
    },

    //数字过滤器小于2位补0例如0显示0:00，最多显示8位
    formatNumber(value, hideZeroDecimals = false) {
      if (value && Number(value) !== 0) {
        var result = value;
        if (typeof value != "string") {
          result = value.toString();
        }

        // 小数
        if (result.indexOf(".") != -1) {
          var leng = result.split(".")[1].length;

          if (leng > 8) {
            // result = Math.floor(result * 100000000) / 100000000;
            // 解决浮点数精度丢失
            result =
              Math.floor(computeFloatNum.multiply(result, 100000000)) /
              100000000;
          } else if (leng < 2) {
            var rs = result.indexOf(".");

            while (result.length <= rs + 2) {
              result += "0";
            }
          }

          return result;
        } else {
          // 整数 - 根据参数决定是否添加 .00
          return hideZeroDecimals ? result : result + ".00";
        }
      } else {
        return hideZeroDecimals ? "0" : "0.00";
      }
    },
    // 数量单位转换
    filMount(num, dto) {
      num = Number(num);
      if (num) {
        if (num <= 1000) {
          return num.toFixed(dto || 2);
        } else if (num <= 1000000) {
          return computeFloatNum.divide(num, 1000, 2) + "K";
        } else {
          return computeFloatNum.divide(num, 1000000, 3) + "M";
        }
      } else {
        return "--";
      }
    },
    // 法币保留2位小数,不四舍五入
    formatFiatNumber(value) {
      if (value && Number(value) != 0) {
        var numValue = Number(value);
        // 向下保留两位
        // var filNUmber = Math.floor(numValue * 100) / 100
        //解决小数计算 78.1 *100 =7809的问题

        var filNUmber =
          Math.floor(computeFloatNum.multiply(numValue, 100)) / 100;
        // var filNUmber = Math.floor(computeFloatNum.multiply(numValue, Math.pow(10,floatLength))) / Math.pow(10,floatLength)

        // Math.floor后结果为整数
        if (filNUmber.toString().indexOf(".") == -1) {
          return filNUmber + ".00";
        } else {
          // Math.floor后有小数 小数位不足2位
          var leng = filNUmber.toString().split(".")[1].length;

          if (leng == 1) {
            return filNUmber + "0";
          }
          // Math.floor后有小数 小数位满足2位
          return filNUmber;
        }
      } else {
        return "0.00";
      }
    },

    globalFiltime(value) {
      function add0(m) {
        return m < 10 ? "0" + m : m;
      }
      var time = new Date(value);
      var y = time.getFullYear();
      var m = time.getMonth() + 1;
      var d = time.getDate();
      var h = time.getHours();
      var mm = time.getMinutes();
      var s = time.getSeconds();
      var temp =
        y +
        "/" +
        add0(m) +
        "/" +
        add0(d) +
        " " +
        add0(h) +
        ":" +
        add0(mm) +
        ":" +
        add0(s);
      return temp;
    },
    globalFiltimeDay(value) {
      function add0(m) {
        return m < 10 ? "0" + m : m;
      }

      var time = new Date(value);
      var y = time.getFullYear();
      var m = time.getMonth() + 1;
      var d = time.getDate();
      var h = time.getHours();
      var mm = time.getMinutes();
      var s = time.getSeconds();
      var temp = y + "/" + add0(m) + "/" + add0(d);
      return temp;
    },
    globalFiltimeS(value) {
      function add0(m) {
        return m < 10 ? "0" + m : m;
      }

      var time = new Date(value);
      var y = time.getFullYear();
      var m = time.getMonth() + 1;
      var d = time.getDate();
      var h = time.getHours();
      var mm = time.getMinutes();
      var s = time.getSeconds();
      var temp = add0(h) + ":" + add0(mm) + ":" + add0(s);
      return temp;
    },
    filMoney(val) {
      if (!val) return "--";
      if (Number(val) <= 1) return val;
      val = val.toString().replace(/[$,]/g, "");
      if (isNaN(val)) {
        val = "0";
      }
      let sign = val == (val = Math.abs(val));
      val = Math.floor(val * 100 + 0.50000000001);
      let cents = val % 100;
      val = Math.floor(val / 100).toString();
      if (cents < 10) {
        cents = "0" + cents;
      }
      for (let i = 0; i < Math.floor((val.length - (1 + i)) / 3); i++) {
        val =
          val.substring(0, val.length - (4 * i + 3)) +
          "," +
          val.substring(val.length - (4 * i + 3));
      }
      return (sign ? "" : "-") + val + "." + cents;
    },
    // 判断数据精度
    numberdigits(loanRate) {
      let x = String(loanRate).indexOf(".") + 1; //小数点的位置
      let y = String(loanRate).length - x; //小数的位数
      return y;
    }
  },

  computed: {
    themeColor: {
      get() {
        return store.getters.themeColor;
      },
      set(val) {
        store.state.themeColor = val;
      }
    },
    // 账户信息
    gloablUserInfo() {
      return store.getters.userInfo;
    },
    //当前法币单位
    gloablCurShowFiat() {
      return store.getters.curShowFiat;
    },
    // 聊天记录
    gloablMsgList() {
      return store.getters.curMsgList;
    },
    // im连接状态
    globalWsStatus() {
      return store.getters.imSocketStatus;
    },
    getUadata() {
      return store.getters.getUadata;
    }
  }
});
function checkDecimalPlaces(str) {
  // 使用正则表达式匹配小数点
  str = str.toString();
  const match = str.match(/(\.\d+)/);
  if (match) {
    // 提取小数点后的数字，并转换为整数
    const decimalPlaces = match[1].length - 1;
    return decimalPlaces;
  } else {
    return 0; // 如果没有小数点，返回0
  }
}
let myvue = new Vue({
  el: "#app",
  router: router,
  store,
  i18n,
  components: {
    App
  },
  template: "<App/>"
});
store.watch(
  state => state.language,
  language => {
    i18n.locale = language;
  }
);
export default myvue;
