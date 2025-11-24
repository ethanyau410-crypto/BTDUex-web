
// declare global {
// //   • faceErr: f ()
// // finishView: f ()
// // getToken: f ()
// // openUrl: f ()
// // showToast: f ()
// // submitFromWeb: f ()
// // toBack：才f）
// // • toBrower: f ()
//   // • toLogin: f ()
//   // getAppConfig
//   interface Window {
//     android?: {
//       toBack: () => void;
//       finishView: () => void;
//       getToken: () => string;
//       openUrl: () => void;
//       showToast: () => void;
//       submitFromWeb: () => void;
//       toBrower: () => void;
//       toLogin: () => void;
//       getAppConfig: () => void;
//     };
//     webkit?: {
//       messageHandlers?: {
//         callIOS?: { postMessage: (value: any) => void };
//       };
//     };
//   }
// }

export const isAndroid = () => /Android/i.test(navigator.userAgent);
export const isIOS = () => /iPhone|iPad|iPod/i.test(navigator.userAgent);

// getAppConfig
export const getAppConfig = () => {
  try {
    if (isAndroid() && window.android && window.android.getAppConfig) {
      window.android.getAppConfig();
    } else if (isIOS() && window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.callIOS) {
      window.webkit.messageHandlers.callIOS.postMessage("getAppConfig");
    }
  } catch (error) {
  }
}

// toBack 返回APP
export const backToHome = () => {
  try {
    if (isAndroid() && window.android && window.android.backToHome) {
      window.android.backToHome();
    } else if (isIOS() && window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.callIOS) {
      window.webkit.messageHandlers.callIOS.postMessage("backToHome");
    }
  } catch (error) {
  }
}

//toLogin
export const toLogin = () => {
  try {
    if (isAndroid() && window.android && window.android.toLogin) {
      window.android.toLogin();
    } else if (isIOS() && window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.callIOS) {
      window.webkit.messageHandlers.callIOS.postMessage("toLogin");
    }
  } catch (error) {
  }
}

// openUrl
export const openUrl = (url, params) => {
  const paramsStr = JSON.stringify(params);
  try {
    if (isAndroid() && window.android && window.android.openUrl) {
      window.android.openUrl(url, paramsStr);
    } else if (isIOS() && window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.callIOS) {
      window.webkit.messageHandlers.callIOS.postMessage("openUrl", url, paramsStr);
    }
  } catch (error) {
  }
}

// goToAiPurchase
export const goToAiPurchase = (id) => {
  try {
    if (isAndroid() && window.android && window.android.goToAiPurchase) {
      window.android.goToAiPurchase(id);
    } else if (isIOS() && window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.callIOS) {
      window.webkit.messageHandlers.goToAiPurchase.postMessage(id);
    }
  } catch (error) {
  }
}

// hideAppTitle
export const hideAppTitle = () => {
  try {
    if (isAndroid() && window.android && window.android.hideAppTitle) {
      window.android.hideAppTitle();
    }else if (isIOS() && window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.callIOS) {
      window.webkit.messageHandlers.callIOS.postMessage("hideAppTitle");
    }
  } catch (error) {
  }
}