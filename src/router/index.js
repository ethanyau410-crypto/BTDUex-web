import Vue from "vue";
import vueRouter from "vue-router";
import store from "@/store";
import myUtil from "../lib/utils/myutils.js";
import i18n from "@/locales/index";
import { langWhiteList } from "@/lib/utils/lang.js";

import { routers } from "./router";
const RouterConfig = {
  mode: "history",
  // routes: routers,
  scrollBehavior: () => ({
    //页面跳转定位y轴
    y: 0
  }),
  base: process.env.BASE_URL,
  routes: [
    ...routers,
    {
      path: "*",
      // 初始重定向现由 main.js 处理，此处可以指向一个默认或错误页面
      redirect: "/en-gb/"
    },
    {
      path: "/:lang/futures",
      redirect: "/:lang/futures/BTCUSDT"
    },
    {
      path: "/:lang/spots",
      redirect: "/:lang/spots/BTCUSDT"
    }
  ]
};

Vue.use(vueRouter);

function setLang(lang) {
  localStorage.setItem("language", lang);
  store.dispatch("app/setLanguage", lang);
  store.dispatch('user/getRegisterConfig');
  console.log("设置语言");
  i18n.locale = lang;
}

export const router = new vueRouter(RouterConfig);
const nameBlackList = [
  // 'applybusiness', //开通商户
  // 'businessmanage', //商户后台
  // 'currency',
  // 'quicktrade',
  // 'freetrade',
  // 'setting'
];
// const nameWhiteList = ['webotc','login','register','download','forgetpassword','quicktrade','freetrade','futures','spot','copy-trading','copy-trading-detail','security','news','tradingView','warehouseStalls','tradingRules']
const nameWhiteList = [
  "Home",
  "login",
  "h5-register",
  "h5-register-success",
  "register",
  "invite-register",
  "download",
  "forgetpassword",
  "quicktrade",
  "freetrade",
  "futures",
  "spots",
  "copy-trading",
  "trader-index",
  "security",
  "news",
  "market",
  "msglist",
  "tradingView",
  "warehouseStalls",
  "tradingRules",
  "officialVerification",
  "officialVerificationUn",
  "PaymentGateway",
  'TradingCompetition',
  'TradingCompetitionH5',
  'orderDetail',
  'AiQuantH5',
  'AiQuantRules',
  'AiQuantQuantIncome'
];
const loginWhiteList = ['login', 'register', 'forgetpassword', 'h5-register', 'h5-register-success']
router.beforeEach((to, from, next) => {
  store.dispatch("app/getUadata");
  var myUserInfo = localStorage.getItem("userInfo") || "{}";
  myUserInfo = JSON.parse(myUserInfo);
  const paramsLang = to.params.lang;

  // 仅当 URL 中的 lang 参数有效时，才设置语言
  if (langWhiteList.includes(paramsLang)) {
    setLang(paramsLang);
  }

  // 如果已登录且访问登录页，则重定向到首页
  if ((myUserInfo && myUserInfo.token) && loginWhiteList.includes(to.name)) {
    next({
      name: "Home",
      params: {
        lang: store.getters.language || paramsLang
      }
    });
    return;
  }

  // 权限检查
  if (nameWhiteList.includes(to.name)) {
    next();
  } else if (myUserInfo && myUserInfo.token) {
    next();
  } else {
    next({
      name: "login",
      params: {
        // 使用当前 store 中的语言或 paramsLang 作为备用
        lang: store.getters.language || paramsLang
      },
      query: { redirect: to.fullPath }
    });
  }

  window.scrollTo(0, 0);
});
