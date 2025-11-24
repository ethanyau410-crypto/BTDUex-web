import axios from "axios";
import { router } from "../router";
import store from "../store";
import ElementUI from "element-ui";
//排序等封装方法
import myUtil from "../lib/utils/myutils.js";

//引入rsa私钥
import rsakey from "../lib/utils/encrypt/rsakey.js";
//引入aes/rsa加密配置文件
import Utils from "../lib/utils/encrypt/utils.js";
// import Base64 from "../lib/utils/encrypt/base64.js"
let httpUrl = "";
/** 请求等待时间*/
axios.defaults.timeout = 10 * 1000;
/** 默认地址*/
axios.defaults.baseURL = process.env.API;
// console.log('process.env.API',process,'地址')
// axios.defaults.baseURL = "";
/**
 * 跳转登录页
 * 携带当前页面路由，以期在登录页面完成登录后返回当前页面
 */
const toLogin = () => {
  store.commit("user/setUserInfo", {});
  localStorage.removeItem("userInfo");
  setTimeout(() => {
    router.replace({
      name: "login",
      query: {
        edirect: router.currentRoute.fullPath
      }
    });
  }, 1500);
};
const tip = msg => {
  ElementUI({
    message: msg
  });
};

/**
 * 请求失败后的错误统一处理
 * @param {Number} status 请求失败的状态码
 */
const errorHandle = (status, other) => {
  // 状态码判断
  switch (status) {
    // 401: 未登录状态，跳转登录页
    case 401:
      toLogin();
      break;
    // 403 token过期
    case 403:
      // ElementUI.Message.error("登录过期，请重新登录");
      toLogin();
      break;
    // 404请求不存在
    case 404:
      // ElementUI.Message.error("请求的资源不存在");
      break;
    default:
      console.log(other);
  }
};

// 请求成功处理函数
const httpSuccessFn = function (resolve, res) {
  switch (res.code) {
    case 200:
      resolve(res.data);
      break;
    case 0:
      resolve(res.data);
      break;
    case 500:
      resolve(res);
      break;
    case 99:
      resolve(res);
      break;
    case -9994:
      resolve(res);
      break;
    case -9995:
      resolve(res);
      break;
    case -9997:
      resolve(res);
      break;
    case 401:
      resolve(res);
      setTimeout(() => {
        router.replace({
          path: "/login"
        });
      }, 300);
      break;
    default:
      resolve(res);
      break;
  }
};

function initLang(language) {
  if (language == "zh-cn") {
    return "zh_CN";
  }
  if (language == "zh-tw") {
    return "zh_HK";
  }
  if (language == "en-gb") {
    return "en_US";
  }
  if (language == "fa") {
    return "fa_IR";
  }
}

/** 请求拦截*/
axios.interceptors.request.use(
  config => {
    var lang = localStorage.getItem("language");
    var fiat = localStorage.getItem("curFiatItem");
    fiat = fiat ? JSON.parse(fiat) : "";
    // config.url = config.url.replace('/uswap/web/', '/uswap/api/')
    // URL 路径映射配置
    if (process.env.NODE_ENV === 'production') {
      const urlMappings = {
        "/pass/": "/otc/",
        "/uc/": "/user-center/",
        "/ucenter/": "/user-center-api/",
        "/otc/": "/otc-trading/",
        "/uswap/": "/universal-swap-api/",
        "/spot/": "/cash-trading/",
        "/web/": "/web-service/"
      };

      // 批量替换 URL 路径
      if (config.url) {
        for (const [oldPath, newPath] of Object.entries(urlMappings)) {
          if (config.url.includes(oldPath)) {
            config.url = config.url.replace(oldPath, newPath);
            break; // 只替换第一个匹配项，避免重复替换
          }
        }
      }
    } else {
      config.url = config.url.replace("/pass/", "/otc/");
    }
    config.headers["api-version"] = "v1";
    config.headers["timestamp"] = new Date().getTime();
    config.headers["terminal-type"] = "WEB";
    config.headers["platform"] = "WEB";
    config.headers["terminal-version"] = myUtil.getBrowserInfo();
    config.headers["terminalt-imei"] = store.state.app.uaData
      ? store.state.app.uaData
      : "";

    config.headers["access-auth-token"] = store.state.user.userInfo.token
      ? store.state.user.userInfo.token
      : "";
    config.headers.lan = lang == "fa" ? "fa-ir" : lang;
    config.headers["language"] = lang == "fa" ? "fa-ir" : lang;
    // config.headers["language"] = initLang(lang);
    config.headers.fiat = fiat ? fiat.name : "CNY";
    if (config.method == "post" && config.url.indexOf("rest_post") == -1) {
      if (config.url.indexOf("/ucenter/web/comm/upload") != -1) {
        config.headers["Content-Type"] = "multipart/form-data"; //上传
      }

      //-----------start-----------
      if (config.data) {
        if (config.url.indexOf("uswap") > -1 || config.url.indexOf("universal-swap-api") > -1) {
          return config;
        }

        if (config.url.indexOf("spot") > -1 || config.url.indexOf("cash-trading") > -1) {
          return config;
        }

        // 参数非空过滤,排序,拼接成字符串
        var backData = myUtil.ruleParams(config.data);
        config.data = backData.fliterDta;
        // AES密钥(aesKey)随机生成字符串
        var myAesKey = myUtil.randomWord(false, 32); //32位
        //  aesParams  使用AES加密请求参数
        var aesParams = Utils.encrypt(JSON.stringify(config.data), myAesKey); //

        config.data = {};
        config.data["requestData"] = aesParams;

        //AES加密后的AES密钥(aesKey),使用rsa私钥加密aes密钥
        let rsaAesKey = Utils.JSEncryptCommon(rsakey.rsakey, myAesKey);

        //Vue.$encryptedData(rsakey.rsakey, myAesKey); //myAesKey解密前使用base64转字符串//   ----- ok

        var baseRsaAesKey = rsaAesKey; // 编码
        config.data["sign"] = baseRsaAesKey;

        return config;
      } else {
        return config;
      }
    }
    return config;
  },
  error => {
    return Promise.error(error);
  }
);

function regexbig(input) {
  const re1 = input.replace(/:s*([0-9]{15,})s*(,?)/g, ': "$1" $2');
  console.log(re1);
  return JSON.parse(input);
}
/** 响应拦截*/
axios.interceptors.response.use(
  // 请求成功
  res => {
    if (res.status == 200) {
      // 解密
      if (res.data.responseData && res.data.sign) {
        // 1.res解出aes秘钥
        var aesKey = Utils.JSDecryptCommon(res.data.sign);
        //  2.aes解出返回数据
        var parseData = Utils.decrypt(res.data.responseData, aesKey);

        parseData = JSON.parse(parseData);

        var myres = {
          data: parseData
        };
        console.log('response: ', res.config.method, res.config.url, parseData)

        if (myres.data.code == 4000) {
          toLogin();
          return Promise.reject(myres);
        } else if (myres.data.code == 2001) {
          // 触发全局弹窗显示，并传递比赛数据
          store.dispatch('app/triggerGlobalDialog', myres.data.data);
        } else {
          return Promise.resolve(myres);
        }
      } else {
        // 不需解密
        if (res.data.code == 4000) {
          toLogin();
          return Promise.reject(res);
        } else if (res.data.code == 10401) {
          toLogin();
          return Promise.reject(res);
        } else {
          return Promise.resolve(res);
        }
      }
    } else {
      return Promise.reject(res);
    }
  },
  //res => res.status === 200 ? Promise.resolve(res) : Promise.reject(res),
  // 请求失败
  error => {
    const { response } = error;
    if (response) {
      // 请求已发出，但是不在2xx的范围
      errorHandle(response.status, response.data.message);
      return Promise.reject(response);
    } else {
      // 处理断网的情况
      // eg:请求超时或断网时，更新state的network状态
      // network状态在app.vue中控制着一个全局的断网提示组件的显示隐藏
      // 关于断网组件中的刷新重新获取数据，会在断网组件中说明
      //store.commit('changeNetwork', false);
    }
  }
);

export default {
  /**
   * get方法，对应get请求
   * @param {String} url [请求的url地址]
   * @param {Object} params [请求时携带的参数]
   * @param {showErr?: boolean} options [额外的参数]
   */
  get(url, params, options = {}) {
    httpUrl = url;
    // console.log(url + "GET请求信息：", params);
    return new Promise((resolve, reject) => {
      axios
        .get(url, {
          params: params
        })
        .then(res => {
          httpSuccessFn(data => {
            if (options.showErr && data.data.code !== 0) {
              ElementUI.Message.error(data.data.message);
              return reject(data);
            }
            resolve(data);
          }, res);
        })
        .catch(err => {
          resolve(err);
        });
    });
  },

  /**
   * post方法，对应post请求
   * @param {String} url [请求的url地址]
   * @param {Object} data [请求时携带的参数]
   * @param {showErr?: boolean} options [额外的参数]
   */
  post(url, data, options = {}) {
    httpUrl = url;
    // console.log(url + "POST请求信息：", data);
    return new Promise((resolve, reject) => {
      axios
        .post(url, data)
        .then(res => {
          httpSuccessFn(data => {
            if (options.showErr && data.data.code !== 0) {
              ElementUI.Message.error(data.data.message);
              return reject(data);
            }
            resolve(data);
          }, res);
        })
        .catch(err => {
          resolve(err);
          console.log("posterr:", err);
        });
    });
  },
  decrypt(res) {
    if (res && res.responseData && res.sign) {
      const aesKey = Utils.JSDecryptCommon(res.sign);
      const decrypted = Utils.decrypt(res.responseData, aesKey);
      return JSON.parse(decrypted);
    } else {
      return res.data || {};
    }
  }
};
