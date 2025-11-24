import BasicLayout from "@/layouts/BasicLayout.vue";
import UserLayout from "@/layouts/UserLayout.vue";
import NativeLayout from "@/layouts/NativeLayout.vue";

export const Base = [
  // 错误页
  // {
  //   path: "/error",
  //   title: "404",
  //   name: "notfound",
  //   meta: {
  //     title: "404"
  //   },
  //   component: () => import("@/page/error/error.vue")
  // },

  {
    path: "/:lang/h5-register",
    title: "注册",
    name: "h5-register",
    meta: {
      title: "注册",
      hideFooter: true
    },
    component: () => import("@/page/h5-register/index.vue")
  },
  {
    path: "/:lang/h5-register-success",
    title: "注册",
    name: "h5-register-success",
    meta: {
      title: "注册",
      hideFooter: true
    },
    component: () => import("@/page/h5-register/success.vue")
  },
  {
    path: "/:lang/notice",
    title: "公告",
    name: "notice",
    meta: {
      title: "公告"
    },
    component: () => import("@/page/error/error.vue")
  },
  {
    path: "/:lang/download",
    title: "App下载",
    name: "download",
    meta: {
      title: "App下载"
    },
    component: () => import("@/page/download/index.vue")
  },
  {
    path: "/:lang/futures/:symbol",
    title: "合约交易",
    name: "futures",
    component: () => import("@/page/futures/index.vue"),
    // component: () => import("@/page/futures/layout.vue"),
    meta: {
      title: "合约交易"
    },
  },
  {

    path: "/:lang/transaction-records",
    title: "交易记录",
    name: "transaction-records",
    component: () => import("@/page/futures/mobile/components/history"),
    meta: {
      title: "交易记录"
    },
  },
  {

    path: "/:lang/records-details",
    title: "成交明细",
    name: "records-details",
    component: () => import("@/page/futures/mobile/components/records-details"),
    meta: {
      title: "成交明细"
    },
  },
  {
    path: "/:lang/spots/:symbol",
    title: "现货交易",
    name: "spots",
    component: () => import("@/page/spot/index.vue"),
    meta: {
      title: "现货交易",
      keepAlive: false
    },
  },
  {
    path: "/:lang/test/tradingView",
    title: "tradingView",
    name: "tradingView",
    component: () => import("@/page/futures/components/tradingView.vue"),
    // component: () => import("@/page/futures/layout.vue"),
    meta: {
      title: "tradingView"
    }
  },
  {
    path: "/:lang/",
    name: "basic",
    // redirect: "/webotc",

    meta: {
      title: "首页"
    },
    component: BasicLayout,
    children: [
      {
        path: "login",
        title: "登录",
        name: "login",
        meta: {
          title: "登录"
        },
        component: () => import("@/page/user/login/login.vue")
      },
      {
        path: "register",
        title: "注册",
        name: "register",
        meta: {
          title: "注册",
          hideFooter: true
        },
        component: () => import("@/page/user/register/register.vue")
      },
      {
        path: "invite-register",
        title: "注册",
        name: "invite-register",
        meta: {
          title: "注册",
          hideFooter: true
        },
        component: () => import("@/page/user/register/register.vue")
      },
      {
        path: "forgetpassword",
        title: "忘记密码",
        name: "forgetpassword",
        meta: {
          title: "忘记密码"
        },
        component: () => import("@/components/forgetPass/ResetInput.vue")
      },
      {
        path: "msgList",
        title: "消息列表",
        name: "msglist",
        meta: {
          title: "消息列表"
        },
        component: () => import("@/page/msgList/index.vue")
      },
      {
        // path: "webotc",
        path: "/:lang/",
        title: "首页",
        name: "Home",
        meta: {
          title: "首页"
        },
        component: () => import("@/page/home/index.vue")
      },
      {
        path: "tradingView",
        title: "tradingView",
        name: "tradingView",
        meta: {
          title: "tradingView"
        },
        component: () => import("@/page/other/tradingView.vue")
      },
      // {
      //   path: "news",
      //   title: "媒体中心",
      //   name: "news",
      //   meta: {
      //     title: "媒体中心"
      //   },
      //   component: () => import("@/page/news/index.vue")
      // },
      {
        path: "security",
        title: "安全中心",
        name: "security",
        meta: {
          title: "安全中心"
        },
        component: () => import("@/page/security/index.vue")
      },
      {
        path: "trading-rules",
        title: "交易规则",
        name: "tradingRules",
        component: () => import("@/page/space/tradingRules.vue")
      },
      {
        path: "warehouse-stalls",
        title: "仓位档位",
        name: "warehouseStalls",
        component: () => import("@/page/space/warehouseStalls.vue")
      },
      {
        path: "currency",
        title: "法币交易",
        name: "currency",
        meta: {
          title: "法币交易"
        },
        component: () => import("@/page/currency/index.vue"),
        children: [
          {
            path: "/currency/quicktrade",
            title: "快捷交易",
            name: "quicktrade",
            meta: {
              title: "快捷交易"
            },
            component: () => import("@/page/currency/quicktrade.vue")
          },
          {
            path: "/currency/freetrade",
            title: "自选交易",
            name: "freetrade",
            meta: {
              title: "自选交易"
            },
            component: () => import("@/page/currency/freetrade.vue")
          }
        ]
      },
      {
        path: "cardbuycoins",
        title: "信用卡买币",
        name: "cardbuycoins",
        meta: {
          title: "信用卡买币"
        },
        component: () => import("@/page/cardBuyCoins/index.vue"),
        children: [
          {
            path: "buyCoins",
            title: "信用卡买币",
            name: "buyCoins",
            meta: {
              title: "信用卡买币"
            },
            component: () => import("@/page/cardBuyCoins/buyCoins.vue")
          },
          {
            path: "coinsOrder",
            title: "信用卡买币订单",
            name: "coinsOrder",
            meta: {
              title: "信用卡买币订单"
            },
            component: () => import("@/page/cardBuyCoins/coinsOrder.vue")
          },
          {
            path: "cardform",
            title: "信用卡表单",
            name: "cardform",
            meta: {
              title: "信用卡表单"
            },
            component: () => import("@/page/cardBuyCoins/cardform.vue")
          },

          {
            path: "orderStatus",
            title: "信用卡买币",
            name: "orderStatus",
            meta: {
              title: "信用卡买币"
            },
            component: () => import("@/page/cardBuyCoins/orderStatus.vue")
          }
        ]
      },
      {
        path: "businessmanage",
        title: "商家后台",
        name: "business",
        meta: {
          title: "商家后台"
        },
        component: () => import("@/page/business/index.vue")
      },
      {
        path: "admanage",
        title: "广告管理",
        name: "admanage",
        meta: {
          title: "广告管理"
        },
        component: () => import("@/page/admanage/index.vue")
      },
      {
        path: "userasset",
        title: "资产管理",
        name: "userasset",
        meta: {
          title: "资产管理"
        },
        component: () => import("@/page/userasset/index.vue")
      },
      {
        path: "charge",
        title: "充币",
        name: "charge",
        meta: {
          title: "充币"
        },
        component: () => import("@/page/userasset/charge.vue")
      },
      {
        path: "withdrawal",
        title: "提币",
        name: "withdrawal",
        meta: {
          title: "提币"
        },
        component: () => import("@/page/userasset/withdrawal.vue")
      },
      {
        path: "exchange",
        title: "兑换",
        name: "exchange",
        meta: {
          title: "兑换"
        },
        component: () => import("@/page/userasset/exchange.vue")
      },
      {
        path: "addrmanage",
        title: "提币地址管理",
        name: "addrmanage",
        meta: {
          title: "提币地址管理"
        },
        component: () => import("@/page/userasset/addrmanage.vue")
      },
      {
        path: "finance",
        title: "财务记录",
        name: "finance",
        meta: {
          title: "财务记录"
        },
        component: () => import("@/page/finance/index.vue")
      },
      {
        path: "advertising",
        title: "发布广告",
        name: "advertising",
        meta: {
          title: "发布广告"
        },
        component: () => import("@/page/advertising/index.vue")
      },
      {
        path: "upAdvertising",
        title: "修改广告",
        name: "advertising",
        meta: {
          title: "修改广告"
        },
        component: () => import("@/page/advertising/upAdvertising.vue")
      },
      {
        path: "setting",
        title: "设置",
        name: "setting",
        meta: {
          title: "设置"
        },
        component: () => import("@/page/setting/index.vue")
      },
      {
        path: "businessofclient",
        title: "商户中心",
        name: "businessofclient",
        component: () => import("@/page/setting/businessofclient.vue"),
        meta: {
          title: "商户中心"
        }
      },
      {
        path: "applybusiness",
        title: "商户申请",
        name: "applybusiness",
        component: () => import("@/page/business/applybusiness.vue"),
        meta: {
          title: "商户申请"
        }
      },
      {
        path: "applyformdata",
        title: "商户申请",
        name: "applyformdata",
        component: () => import("@/page/business/applyformdata.vue"),
        meta: {
          title: "商户申请"
        }
      },
      {
        path: "bankTransfer",
        title: "卡买币",
        name: "bankTransfer",
        component: () => import("@/page/bankTransfer/transfer.vue"),
        meta: {
          title: "卡买币"
        }
      },
      {
        path: "bankTransfer/authentication",
        title: "卡买币",
        name: "authentication",
        component: () => import("@/page/bankTransfer/authentication.vue"),
        meta: {
          title: "KYC信息输入"
        }
      },
      {
        path: "bankTransfer/upload",
        title: "卡买币",
        name: "authentication-upload",
        component: () => import("@/page/bankTransfer/upload.vue"),
        meta: {
          title: "KYC信息输入"
        }
      },
      {
        path: "bankTransfer/result",
        title: "卡买币",
        name: "authentication-result",
        component: () => import("@/page/bankTransfer/result.vue"),
        meta: {
          title: "KYC信息输入"
        }
      },
      {
        path: "bankTransfer/orderDetail/:id",
        title: "卡买币",
        name: "authentication-orderDetail",
        component: () => import("@/page/bankTransfer/orderDetail.vue"),
        meta: {
          title: "确认订单"
        }
      },
      {
        path: "bankTransfer/orders",
        title: "卡买币",
        name: "authentication-orders",
        component: () => import("@/page/bankTransfer/orders.vue"),
        meta: {
          title: "flat订单"
        }
      },
      {
        path: "officialVerification",
        title: "官方验证",
        name: "officialVerification",
        component: () => import("@/page/officialVerification/index.vue"),
        meta: {
          title: "官方验证"
        }
      },
      {
        path: "officialVerificationUn",
        title: "官方验证",
        name: "officialVerificationUn",
        component: () => import("@/page/officialVerification/index.vue"),
        meta: {
          title: "官方验证"
        }
      },
      {
        path: "buyOther",
        title: "三方买币",
        name: "buyOther",
        component: () => import("@/page/buyOther/index.vue"),
        meta: {
          title: "三方买币"
        }
      },
      {
        path: "PaymentGateway",
        title: "三方买币",
        name: "PaymentGateway",
        component: () => import("@/page/buyOther/PaymentGateway.vue"),
        meta: {
          title: "三方买币"
        }
      },
      {
        path: "wynPayDemo",
        title: "三方买币",
        name: "wynPayDemo",
        component: () => import("@/page/buyOther/wynPayDemo.vue"),
        meta: {
          title: "三方买币"
        }
      },
      {
        path: "quickBuy",
        title: "官方验证",
        name: "quickBuy",
        component: () => import("@/page/quickBuy/index.vue"),
        meta: {
          title: "官方验证"
        }
      },
    ]
  }
];

export const CopyTrading = [
  {
    path: "/:lang",
    name: "basic",
    meta: {
      title: "跟单交易"
    },
    component: BasicLayout,
    children: [
      {
        path: "copy-trading",
        title: "跟单交易",
        name: "copy-trading",
        component: () => import("@/page/copy-trading/followerIndex.vue"),
        meta: {
          title: "跟单交易"
        }
      },
      {
        path: "trader-index",
        title: "交易达人主页",
        name: "trader-index",
        component: () => import("@/page/copy-trading/traderIndex.vue"),
        meta: {
          title: "交易达人主页"
        }
      },
      {
        path: "my-order-tracking",
        title: "我的跟单",
        name: "my-order-tracking",
        component: () => import("@/page/copy-trading/my-order-tracking.vue"),
        meta: {
          title: "我的跟单"
        }
      },
    ]
  }
]

export const Finance = [
  {
    path: "/:lang",
    name: "basic",
    meta: {
      title: "理财"
    },
    component: BasicLayout,
    children: [
      {
        path: "financial-management",
        title: "理财",
        name: "financialManagement",
        component: () => import("@/page/financialManagement/index.vue"),
        meta: {
          title: "理财"
        }
      },
    ]
  }
]


export const TradingCompetitionH5 = [
  {
    path: "/:lang",
    name: "basic",
    meta: {
      title: "全球交易挑战赛"
    },
    component: NativeLayout,
    children: [
      {
        path: "trading-competition-h5",
        title: "理财",
        name: "TradingCompetitionH5",
        component: () => import("@/page/TradingCompetition/h5.vue"),
        meta: {
          title: "理财"
        }
      }
    ]
  }
]

export const TradingCompetition = [
  ...TradingCompetitionH5,
  {
    path: "/:lang",
    name: "basic",
    meta: {
      title: "全球交易挑战赛"
    },
    component: BasicLayout,
    children: [
      {
        path: "trading-competition",
        title: "理财",
        name: "TradingCompetition",
        component: () => import("@/page/TradingCompetition/index.vue"),
        meta: {
          title: "理财"
        }
      }
    ]
  }
]

export const AiQuantH5 = [
  {
    path: "/:lang/:theme",
    name: "basic",
    meta: {
      title: "AI量化"
    },
    component: NativeLayout,
    children: [
      {
        path: "ai-quant-h5",
        title: "AI量化",
        name: "AiQuantH5",
        component: () => import("@/page/aiQuant/H5/index.vue"),
        meta: {
          title: "理财"
        }
      },
      {
        path: "ai-quant-rules",
        title: "规则说明",
        name: "AiQuantRules",
        component: () => import("@/page/aiQuant/H5/rules.vue"),
      },
      {
        path: "ai-quant-income",
        title: "我的AI量化跟单收益",
        name: "AiQuantQuantIncome",
        component: () => import("@/page/aiQuant/H5/quant-income.vue"),
      }
    ]
  }
]

export const AiQuant = [
  {
    path: "/:lang",
    name: "basic",
    meta: {
      title: "AI量化"
    },
    component: BasicLayout,
    children: [
      {
        path: "ai-quant",
        title: "AI量化",
        name: "AiQuant",
        component: () => import("@/page/aiQuant/index.vue"),
        meta: {
          title: "AI量化"
        }
      }
    ]
  }
]

export const currey = [
  {
    path: "/:lang",
    name: "basic",
    redirect: "/currency",
    meta: {
      title: "快捷交易"
    },
    component: BasicLayout,
    children: [
      {
        path: "currency",
        title: "法币交易",
        name: "currency",
        component: () => import("@/page/currency/index.vue"),
        meta: {
          title: "法币交易"
        },
        children: [
          {
            path: "quicktrade",
            name: "quicktrade",
            component: () => import("@/page/currency/quicktrade.vue"),
            meta: { title: "快捷交易", keepAlive: true }
          },
          {
            path: "freetrade",
            name: "freetrade",
            component: () => import("@/page/currency/freetrade.vue"),
            meta: { title: "自选交易", keepAlive: true }
          },
          {
            path: "blocktrade",
            name: "blocktrade",
            component: () => import("@/page/currency/blocktrade.vue"),
            meta: { title: "大宗交易", keepAlive: true }
          }
        ]
      }
    ]
  }
];

export const Account = [
  {
    path: "/:lang/",
    name: "basic",
    meta: {
      title: "个人中心"
    },
    component: BasicLayout,
    children: [
      // {
      //   path: "account/index",
      //   title: "个人中心",
      //   name: "account",
      //   component: () => import("@/page/user/account/index.vue"),
      //   meta: {
      //     title: "个人中心"
      //   }
      // },
      {
        path: "account/center",
        title: "个人认证",
        name: "accountCenter",
        component: () => import("@/page/user/account/center.vue"),
        meta: {
          title: "个人认证"
        }
      },
      {
        path: "account/information",
        title: "身份认证",
        name: "accountInformation",
        component: () => import("@/page/user/account/information.vue"),
        meta: {
          title: "身份认证"
        }
      },
      {
        path: "account/kyc",
        title: "KYC认证",
        name: "accountKyc",
        component: () => import("@/page/user/account/kyc.vue"),
        meta: {
          title: "KYC认证"
        }
      },

      {
        path: "account/setting",
        title: "偏好设置",
        name: "accountSetting",
        component: () => import("@/page/user/account/setting.vue"),
        meta: {
          title: "身份认证"
        }
      },
      {
        path: "account/apiKey",
        title: "API管理",
        name: "apiKey",
        component: () => import("@/page/user/account/apiKey.vue"),
        meta: {
          title: "API管理"
        }
      },
      {
        path: "account/invite",
        title: "邀请好友",
        name: "accountInvite",
        component: () => import("@/page/user/account/invite.vue"),
        meta: {
          title: "邀请好友"
        }
      }
    ]
  }
];

export const Order = [
  {
    path: "/:lang",
    name: "basic",
    meta: {
      title: "个人中心"
    },
    component: BasicLayout,
    children: [
      {
        path: "order/index",
        title: "订单管理",
        name: "order",
        component: () => import("@/page/order/index.vue"),
        meta: {
          title: "订单管理"
        }
      },
      {
        path: "order/businessOrder",
        title: "订单管理",
        name: "businessOrder",
        component: () => import("@/page/order/businessOrder.vue"),
        meta: {
          title: "订单管理"
        }
      },
      {
        path: "order/detail",
        title: "订单详情",
        name: "orderDetail",
        component: () => import("@/page/order/orderDetail.vue"),
        meta: {
          title: "订单详情"
        }
      }
    ]
  }
];

export const UserAsset = [
  {
    path: "/:lang",
    name: "basic",
    meta: {
      title: "个人中心"
    },
    component: BasicLayout,
    children: [
      {
        path: "userasset/v2",
        title: "资产管理",
        name: "userassetV2",
        meta: {
          title: "资产管理",
          hideFooter: true,
          hideBottomFooter: true
        },
        component: () => import("@/page/userasset/v2/index.vue")
      },
      {
        path: "userasset/v2/assets",
        title: "资产管理",
        name: "assets2",
        meta: {
          title: "钱包账户",
          hideFooter: true,
          hideBottomFooter: true
        },
        component: () => import("@/page/userasset/v2/assets.vue")
      },
      {
        path: "charge2",
        title: "充币",
        name: "charge2",
        meta: {
          title: "充币"
        },
        component: () => import("@/page/userasset/v2/components/charge.vue")
      },
      {
        path: "withdrawal2",
        title: "提币",
        name: "withdrawal2",
        meta: {
          title: "提币"
        },
        component: () => import("@/page/userasset/v2/components/withdrawal.vue")
      },
      {
        path: "market",
        title: "行情",
        name: "market",
        meta: {
          title: "行情"
        },
        component: () => import("@/page/userasset/market/index.vue")
      },
    ]
  }
];
export const routers = [
  ...Base,
  ...CopyTrading,
  ...Finance,
  ...Account,
  ...currey,
  ...Order,
  ...UserAsset,
  ...TradingCompetition,
  ...AiQuant,
  ...AiQuantH5,
];
