import { lsSetItem, lsGetItem } from "@/lib/utils/storage";
import Server from "@/tool/server";

const USER_STORE_KEY = "userInfo";
const LANG_STORE_KEY = "userLang"; // 添加语言存储key
const lsUserInfo = () => {
  try {
    return JSON.parse(lsGetItem(USER_STORE_KEY) || "{}");
  } catch (error) { }
  return {};
};

// 获取本地存储的语言设置
const lsUserLang = () => {
  try {
    // return lsGetItem(LANG_STORE_KEY) || "zh-cn";
    return lsGetItem(LANG_STORE_KEY) || "zh-tw";
  } catch (error) { }
  // return "zh-cn";
  return "zh-tw";
};

const localFiatItem = () => {
  try {
    return JSON.parse(lsGetItem("curFiatItem") || "{}");
  } catch (error) { }
  return {};
};

const userStore = {
  namespaced: true,
  state: {
    // imadd: "http://192.168.2.131:5000",
    imadd: "",
    isConsole: false, //是否打印im日志
    userInfo: lsUserInfo(),
    lang: lsUserLang(), // 用户语言设置
    curShowFiat: localFiatItem(), //当前显示币种单位
    newOrderStatus: false, //新订单更新,只监听变化,值无意义
    curMsg: "", //im当前输入框消息
    msgList: {},
    coninInfo: {},//保存的合约信息
    imStatus: {}, //推送的订单状态
    imSocketStatus: false, //im -socket状态 im页 网络标示状态
    myRBChatRestHelperStatus: false, //RBChatRestHelperStatus 是否初始化完成
    myRBChatUtilsStatus: false, //RBChatUtils 是否初始化完成
    homeMarket: "", //首页行情推送
    willLoginImId: "", //BTDUex登录后，要执行im登录的userId
    msgStatus: "",
    // loading效果
    count: 0, //应用初始化的数据
    vueElementLoading: false,
    imgLoading: false, // 用于控制图片加载动画
    assets: {
      balance: 0
    }, //保存资产信息
    assetsAll: {
      totalAsset: 0,
    },
    ticker: {},
    orderLen: 0,
    delegationLen: 0,
    orderLenOther: 0,
    orderLenLeader: 0,
    spotLen: 0,
    geetestInfo: {
      challenge: null,
      get: null,
      newCaptcha: null,
      success: null,
      open: null
    },
    coinList: [],
    userOption: {
      symbol: null, //币对默认值 
      tradeType: null, //全仓，逐仓 
      merge: null, //分仓，合仓
      mul: null, //杠杆倍数
      nodata: false
    },
    assetsData: [],
    coinInfo: {},
    captchaData: {},

    // 注册奖励配置
    registerConfig: {
      newUserRegisterWindowsContent: '',
      newUserRegisterWindowsBalance: '',
      newUserRegisterWindowsUrl: ''
    }
  },

  mutations: {
    setUserOption(state, option) {
      if (option.merge) {
        state.userOption.merge = option.merge
        localStorage.setItem("userOption", JSON.stringify(state.userOption));
      }
      if (option.tradeType) {
        state.userOption.tradeType = option.tradeType
        localStorage.setItem("userOption", JSON.stringify(state.userOption));

      }
      if (option.mul) {
        state.userOption.mul = option.mul
        localStorage.setItem("userOption", JSON.stringify(state.userOption));
      }
      if (option.symbol) {
        state.userOption.symbol = option.symbol
        localStorage.setItem("userOption", JSON.stringify(state.userOption));
      }
      if (option.nodata == true) {
        state.userOption = {}
        console.log()
      }
    },
    setCaptchaData(state, data) {
      state.captchaData = data;
    },
    assetsList(state, data) {
      state.assetsData = data
    },
    setGeetest(state, data) {
      state.geetestInfo = data
    },
    setSpotLen(state, data) {
      state.spotLen = data
      localStorage.setItem("spotLen", data);
    },
    setOrderLen(state, data) {
      state.orderLen = data
      localStorage.setItem("orderLen", data);
    },
    setOrderLenOther(state, data) {
      state.orderLenOther = data
      localStorage.setItem("orderLenOther", data);
    },
    setOrderLenLeader(state, data) {
      state.orderLenLeader = data
      localStorage.setItem("orderLenLeader", data);
    },
    setDelegationLen(state, data) {
      state.delegationLen = data
      localStorage.setItem("delegationLen", data);
    },
    saveTicker(state, data) {
      state.ticker = data;
    },
    saveAssetsAll(state, data) {
      state.assetsAll = data;
    },
    saveAssets(state, data) {
      state.assets = data;
    },
    updateCount(state, num) {
      state.count = num;
    },
    // loading效果    
    updateLoading(state, num) {
      // if (!num) {
      //   setTimeout(() => {
      //     state.vueElementLoading = num
      //   }, 500);
      //   return
      // }
      state.vueElementLoading = num;
    },
    updateImgLoading(state, num) {
      state.imgLoading = num;
    },
    // loading效果------end----

    // 保存要登录的im账号id,app.vue中监听有存入id,则执行im登录http接口操作，以及登录im
    saveWillLoginImId(state, newImStatus) {
      state.willLoginImId = newImStatus;
    },
    // im 请求依赖文件是否加载1
    upRBChatRestHelperStatus(state, newStatus) {
      state.myRBChatRestHelperStatus = newStatus;
    },
    // im 请求依赖文件是否加载2
    upRBChatUtilsStatus(state, newStatus) {
      state.myRBChatUtilsStatus = newStatus;
    },
    // 首页行情数据
    saveMarket(state, newMarket) {
      state.homeMarket = newMarket;
    },
    // 合约信息
    saveCoinInfo(state, coinInfo) {
      state.coinInfo = coinInfo;
    },
    // 币对信息
    saveCoinList(state, list) {
      state.coinList = list
    },
    // 保存im页 网络标示状态
    saveImSocketStatus(state, newImStatus) {
      state.imSocketStatus = newImStatus;
    },

    saveImStatus(state, newImStatus) {
      state.imStatus = newImStatus;
    },
    saveCurMsg(state, newMsg) {
      state.curMsg = newMsg;
    },
    //保存历史聊天记录
    saveMsgList(state, newMsgList) {
      state.msgList = newMsgList;
    },
    upNewOrder(state) {
      state.newOrderStatus = !state.newOrderStatus;
    },
    setUserInfo(state, userInfo = {}) {
      state.userInfo = userInfo;
      try {
        lsSetItem(USER_STORE_KEY, JSON.stringify(userInfo));
      } catch (error) { }
    },
    setShowFiat(state, newShowFiat) {
      state.curShowFiat = newShowFiat;
    },
    // 站内信已读状态更新
    msgChange(state, newStatus) {
      state.msgStatus = newStatus;
    },
    // 设置用户语言
    setLang(state, lang) {
      state.lang = lang;
      try {
        lsSetItem(LANG_STORE_KEY, lang);
      } catch (error) { }
    },
    // 设置首页注册奖励广告信息
    setRegisterConfig(state, config) {
      state.registerConfig = config;
    },
  },
  actions: {
    // 获取注册奖励配置
    async getRegisterConfig({ commit }) {
      Server.get("/ucenter/newUserRegisterWindowsSwitch").then(res => {
        console.log('注册奖励配置：', res)
        if (res && res.data && res.data.code === 0) {
          const data = res.data.data || {};
          if (!data.newUserRegisterWindowsBalance) {
            data.newUserRegisterWindowsBalance = '1000 USDT';
          }
          commit('setRegisterConfig', data);
        }
      })
    },
  }
};

export default userStore;
