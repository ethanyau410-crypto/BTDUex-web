import store from "./index";
const getters = {
  userInfo: state => state.user.userInfo,
  tickerInfo: state => state.user.ticker,
  coinInfo: state => state.user.coinInfo,
  assetsInfo: state => state.user.assets,
  assetsInfoAll: state => state.user.assetsAll,
  orderLen: state => state.user.orderLen,
  delegationLen: state => state.user.delegationLen,
  spotLen: state => state.user.spotLen,
  orderLenOther: state => state.user.orderLenOther,
  orderLenLeader: state => state.user.orderLenLeader,
  hasLogin: state => {
    const userInfo = state.user.userInfo;
    return userInfo && userInfo.token;
  },
  source: state => state.app.source,
  captchaData: state => state.user.captchaData,
  curShowFiat: state => state.user.curShowFiat,
  curMsgList: status => state.user.msgList,
  imSocketStatus: status => state.user.imSocketStatus,
  assetsData: state => state.user.assetsData,
  registerConfig: state => state.user.registerConfig,
  androidUrl: state => {
    if (!state.app.downloadUrl.BTDUex) {
      store.dispatch("app/getDownloadUrl", "BTDUex");
    }
    return state.app.downloadUrl.BTDUex;
  },
  iosUrl: state => {
    if (!state.app.downloadUrl.usstore) {
      store.dispatch("app/getDownloadUrl", "usstore");
    }
    return state.app.downloadUrl.usstore;
  },
  testFlightUrl: state => {
    if (!state.app.downloadUrl.jcw) {
      store.dispatch("app/getDownloadUrl", "jcw");
    }
    return state.app.downloadUrl.jcw;
  },
  googlePlayUrl: state => {
    if (!state.app.downloadUrl.google) {
      store.dispatch("app/getDownloadUrl", "google");
    }
    return state.app.downloadUrl.google;
  },
  qyUrl: state => {
    if (!state.app.downloadUrl.qy) {
      store.dispatch("app/getDownloadUrl", "qy");
    }
    return state.app.downloadUrl.qy;
  },
  language: state => state.app.language,
  deviceWidth: state => state.app.deviceWidth,
  theme: state => state.app.theme,

  // 理财账户控制相关getters
  financeAccountVisible: state => state.app.financeAccountControl.isVisible,
  financeAccountLoading: state => state.app.financeAccountControl.isLoading,
  financeAccountControl: state => state.app.financeAccountControl,

};
export default getters;
