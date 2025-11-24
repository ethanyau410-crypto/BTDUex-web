<template>
  <div class="userasset_but">
    <div class="li" @click.stop="toTransfer()">
      <slot />
      {{ $t("ofclient.t39") }}
    </div>

    <!-- 订单确认框 划转 -->
    <transferDialog :visible="transferVisible" :current="curTradeCoinItem" @close="transferVisible = false" append-to-body />
  </div>
</template>

<script>
import myUtils from "@/lib/utils/myutils.js";
import VueElementLoading from "vue-element-loading";

import withdrawalPop from "@/components/dialog/withdrawal.vue";
import chargePop from "@/components/dialog/charge.vue";
import exchange from "@/components/dialog/exchange.vue";
import transferDialog from "@/components/dialog/transfer";

export default {
  components: {
    VueElementLoading,
    withdrawalPop,
    chargePop,
    exchange,
    transferDialog
  },
  data() {
    return {
      loading: false,
      acount1: [
        {
          id: 0,
          value: "fb",
          label: this.$t("userasset.t22"),
          active: false
        },
        {
          id: 1,
          value: "bb",
          label: this.$t("userasset.t21"),
          active: false
        },
        {
          id: 2,
          value: "ub",
          label: this.$t("userasset.t35"),
          active: true
        },
        {
          id: 3,
          value: "wb",
          label: this.$t("pageContent.aiCopyAccount"),
          active: true
        }
      ],
      acount2: [
        {
          id: 0,
          value: "fb",
          label: this.$t("userasset.t22"),
          active: false
        },
        {
          id: 1,
          value: "bb",
          label: this.$t("userasset.t21"),
          active: true
        },
        {
          id: 2,
          value: "ub",
          label: this.$t("userasset.t35"),
          active: false
        },
        {
          id: 3,
          value: "wb",
          label: this.$t("pageContent.aiCopyAccount"),
          active: false
        }
      ],
      acount1Active: "bb",
      acount2Active: "ub",
      recordsType: 0,
      // 划转资金余额
      //1.切换币种查询，
      // 2.切换划转方向查询
      tradeBalance: "",
      isFirstTrade: true,
      isShowOptionPop: false,
      transferVisible: false,
      isShowConvertPop: false,
      globalCanConvert: true,
      popTitle: this.$t("userasset.t28"),
      curCoin: 0, //tab栏当前币种
      allFiatBalance: [], //法币列表余额
      allCoinBalance: [], //币币列表余额
      coinList: [
        { id: 0, name: this.$t("userasset.t21") },
        { id: 1, name: this.$t("userasset.t22") },
        { id: 2, name: this.$t("userasset.t31") },
        { id: 3, name: this.$t("userasset.t5") },
        { id: 4, name: this.$t("userasset.t35") }
      ],
      coinId: 0,
      assetsData: {},
      assetsDataFutures: {},
      curTabAssets: {},
      curShowList: [], //币种资产列表
      keywords: "", //搜索框
      isHiddenAsset: false, //是否隐藏资产
      // currentPage: 5, //分页
      //划转参数
      params: {
        coin: "",
        direction: "bb_ub",
        num: ""
      },

      curTradeCoinItem: null, //当前划转币种
      checkForm: false
    };
  },
  computed: {
    isCoinDisabled() {
      return this.acount2Active == "ub" || this.acount1Active == "ub";
    },
    
    // 获取理财账户显示状态
    financeAccountVisible() {
      return this.$store.getters.financeAccountVisible;
    },
    
    // 过滤后的账户1选项
    filteredAcount1() {
      return this.acount1.filter(item => {
        // 如果是理财账户(wb)且理财账户不可见，则过滤掉
        if (item.value === 'wb' && !this.financeAccountVisible) {
          return false;
        }
        return true;
      });
    },
    
    // 过滤后的账户2选项
    filteredAcount2() {
      return this.acount2.filter(item => {
        // 如果是理财账户(wb)且理财账户不可见，则过滤掉
        if (item.value === 'wb' && !this.financeAccountVisible) {
          return false;
        }
        return true;
      });
    }
  },
  created() {
    if (this.$route.query.type && this.$route.query.type == 2) {
      this.curCoin = 1;
      this.params.direction = "fb_bb";
      this.coinId = this.$route.query.type;
    } else if (this.$route.query.type) {
      this.coinId = this.$route.query.type;
      this.curCoin = this.$route.query.type;
    }

    // 初始化时，如果目标账户是 ub，设置币种为 USDT
    if (this.acount2Active === 'ub') {
      this.params.coin = 'USDT';
    }

    // 获取理财账户显示配置
    this.getFinanceAccountConfig();

    // 获取头部兑换按钮状态
    // 查询兑换列表,根据每项的禁用状态,判断是否置灰顶部兑换按钮
    // 只有在兑换相关页面才调用此接口，避免理财账户等页面报错
    // if (!this.$route.query.menu || this.$route.query.menu == 2) {
    //   this.getExchangeList("first");
    // }

    // 头部总资产
    this.getAssets();
    //币币总资产
    this.getAssetList();
    //获取币币资产
    this.getTabAssets("coin");
    //获取法币资产，// 法币余额列表，划转弹窗内部数据使用
    this.getFiatList();
  },
  watch: {
    acount2Active(value){
      if(value == 'ub'){
        this.params.coin = 'USDT'
      }
    },
    isShowOptionPop(value) {
      if (!value) {
        this.checkForm = false;
        this.params.num = "";
      }
    },
    // 监听理财账户显示状态变化
    financeAccountVisible(newVal) {
      if (!newVal) {
        // 如果理财账户被隐藏，检查当前选中的账户
        this.handleFinanceAccountHidden();
      }
    }
  },
  mounted() {
    this.$nextTick(() => {
      let currentQueryParams = this.$route.query;
      console.log(currentQueryParams, "currentQueryParams");
      if (currentQueryParams.isTransfer) {
        window.history.replaceState(null, null, "/userasset");
        this.isShowOptionPop = true;
        
        // 如果目标账户是 ub，确保币种设置为 USDT
        if (this.acount2Active === 'ub') {
          this.params.coin = 'USDT';
        }
      }
    });
  },
  methods: {
    // 获取理财账户显示配置
    async getFinanceAccountConfig() {
      try {
        await this.$store.dispatch('app/getFinanceAccountControl');
      } catch (error) {
        console.error('获取理财账户配置失败:', error);
        // 接口调用失败时不影响正常功能，使用默认配置
      }
    },
    
    // 处理理财账户被隐藏的情况
    handleFinanceAccountHidden() {
      // 检查当前选中的账户1是否是理财账户
      if (this.acount1Active === 'wb') {
        // 切换到第一个可用的非理财账户
        const availableAccount = this.filteredAcount1.find(item => item.value !== 'wb');
        if (availableAccount) {
          this.acount1Active = availableAccount.value;
          this.acount1Change(availableAccount.value);
        }
      }
      
      // 检查当前选中的账户2是否是理财账户
      if (this.acount2Active === 'wb') {
        // 切换到第一个可用的非理财账户
        const availableAccount = this.filteredAcount2.find(item => item.value !== 'wb');
        if (availableAccount) {
          this.acount2Active = availableAccount.value;
          this.acount2Change(availableAccount.value);
        }
      }
    },
    
    acount1Change(value) {
      this.acount1Active = value;
      let activeId = 0;
      this.acount2.map(item => {
        if (item.value == value) {
          item.active = true;
          activeId = item.id;
        } else {
          item.active = false;
        }
      });
      this.acount2Active = value;
      if (this.acount2Active == value) {
        // 找到下一个可用的账户，考虑理财账户的可见性
        const availableAccounts = this.filteredAcount2.filter(item => item.value !== value);
        if (availableAccounts.length > 0) {
          this.acount2Active = availableAccounts[0].value;
        } else {
          // 如果没有可用账户，使用原逻辑作为后备
          this.acount2Active =
            activeId >= 2
              ? this.acount2[activeId - 1].value
              : this.acount2[activeId + 1].value;
        }
      }
      this.params.direction = value + "_" + this.acount2Active;
      
      // 如果目标账户是 ub，设置币种为 USDT
      if (this.acount2Active === 'ub') {
        this.params.coin = 'USDT';
      }
      
      console.log("222:", this.params.direction);
      this.queryTradeBalance();
    },
    acount2Change(value) {
      this.acount2Active = value;
      // 当选择 ub 时，自动设置币种为 USDT
      if(this.acount2Active == 'ub'){
        this.allCoinBalance.forEach(ele => {
          if (ele.coinName == "USDT") {
            this.curTradeCoinItem = ele;
            this.params.coin = 'USDT';
          }
        });
      }
      let activeId = 0;
      this.acount1.map(item => {
        if (item.value == value) {
          item.active = true;
        } else {
          item.active = false;
        }
      });
      if (this.acount1Active == value) {
        // 找到下一个可用的账户，考虑理财账户的可见性
        const availableAccounts = this.filteredAcount1.filter(item => item.value !== value);
        if (availableAccounts.length > 0) {
          this.acount1Active = availableAccounts[0].value;
        } else {
          // 如果没有可用账户，使用原逻辑作为后备
          this.acount1Active =
            activeId >= 2
              ? this.acount1[activeId - 1].value
              : this.acount1[activeId + 1].value;
        }
      }
      this.params.direction = this.acount1Active + "_" + value;
      console.log("555:", this.params.direction);
      this.queryTradeBalance();
    },
    // 查询划转余额
    queryTradeBalance() {
      var that = this;
      console.log(this.params.direction);
      var sendParams = {};
      if (
        this.params.direction == "fb_bb" ||
        this.params.direction == "fb_ub" ||
        this.params.direction == "fb_wb"
      ) {
        //法币
        sendParams.type = 1;
      } else if (
        this.params.direction == "ub_bb" ||
        this.params.direction == "ub_fb" ||
        this.params.direction == "ub_wb"
      ) {
        sendParams.type = 2;
      } else if (
        this.params.direction == "wb_fb" ||
        this.params.direction == "wb_bb" ||
        this.params.direction == "wb_ub"
      ) {
        sendParams.type = 3;
      } else {
        sendParams.type = 0;
      }

      sendParams.coin = this.params.coin;
      sendParams.fiat = this.gloablCurShowFiat.name.toLowerCase();
      if (this.acount1Active == "ub") {
        this.getAssetInfoData();
      } else {
        that.loading = true;
        that.$Server
          .post("/ucenter/web/asset/balance", sendParams)
          .then(res => {
            that.loading = false;
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : {};
              console.log("resData123", resData);
              that.tradeBalance = resData.balance;
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            that.loading = false;
          });
      }
    },

    async getAssetInfo() {
      let { data } = await this.$Server.post("/uswap/api/assets");
      this.$store.commit("user/saveAssetsAll", data.data);
      console.log("777", data.data, "币种列表");
      this.curShowList = data.data.wallets;
      this.allFiatBalance = data.data.wallets;
      this.assetsDataFutures = data.data;
    },
    async getAssetInfoData() {
      this.loading = true;

      let { data } = await this.$Server.post("/uswap/api/swapAvailableAsset");
      this.tradeBalance = data.data.balance;
      this.params.coin = data.data.balanceUnit;
      //  this.curTradeCoinItem.coinName = data.data.balanceUnit
      this.$store.commit("user/saveAssets", data.data);
      this.loading = false;
    },
    //兑换资产列表
    getExchangeList(type) {
      var that = this;
      var sendParams = {};
      if (this.keywords) {
        sendParams.keywords = this.keywords;
      }
      sendParams.hideSmall = this.isHiddenAsset ? 1 : 0;
      console.log("666", sendParams);
      that.$Server
        .post("/ucenter/web/convert/convertAssetList", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            console.log("兑换资产列表resData-----------", resData);
            if (!type) {
              that.allCoinBalance = resData;
              that.curShowList = resData;
              // 如果目标账户是 ub，强制设置币种为 USDT
              if (that.acount2Active === 'ub') {
                that.params.coin = 'USDT';
                // 从币种列表中找到 USDT 并设置为当前币种
                that.curShowList.forEach(ele => {
                  if (ele.coinName === 'USDT') {
                    that.curTradeCoinItem = ele;
                  }
                });
              } else {
                that.params.coin = that.curShowList[0].coinName;
                that.curTradeCoinItem = that.curShowList[0];
              }
            }
            if (type == "first") {
              var hasOpen = resData.some(ele => {
                return ele.canConvert == true;
              });
              this.globalCanConvert = hasOpen;
            }
          } else {
            that.$message.error(res.data.message);
          }
        });
    },
    // 划转方式切换
    tabTradeTypeNew() {
      this.params.num = null;
      if (this.acount1Active == "ub") {
        this.allFiatBalance.forEach(ele => {
          if (ele.coinName == "USDT") {
            this.curTradeCoinItem = ele;
          }
        });
      } else if(this.acount2Active == 'ub'){
        this.allCoinBalance.forEach(ele => {
          if (ele.coinName == "USDT") {
            this.curTradeCoinItem = ele;
            this.params.coin = 'USDT';
          }
        });
      }
      
      // 检查切换后的账户是否可见
      const canSwitchToAccount1 = this.financeAccountVisible || this.acount2Active !== 'wb';
      const canSwitchToAccount2 = this.financeAccountVisible || this.acount1Active !== 'wb';
      
      if (!canSwitchToAccount1 || !canSwitchToAccount2) {
        // 如果理财账户不可见且涉及理财账户的切换，则不执行切换
        this.$message.warning('理财账户当前不可用');
        return;
      }
      
      let getA = this.acount1Active;
      let getB = this.acount2Active;
      let getAData = this.acount1;
      let getBData = this.acount2;
      this.acount1Active = getB;
      this.acount1 = getBData;
      this.acount2Active = getA;
      this.acount2 = getAData;
      this.params.direction = this.acount1Active + "_" + this.acount2Active;
      
      // 如果切换后目标账户是 ub，设置币种为 USDT
      if (this.acount2Active === 'ub') {
        this.params.coin = 'USDT';
      }
      
      this.queryTradeBalance();
      if (this.acount1Active != "ub") {
        this.getFiatList();
      }
    },
    // 划转输入
    inputTradeNum() {
      var reg = /^(\.*)(\d+)(\.?)(\d{0,8}).*$/g;
      if (reg.test(this.params.num)) {
        //正则匹配通过，提取有效文本
        this.params.num = this.params.num.replace(reg, "$2$3$4");
      } else {
        //正则匹配不通过，直接清空
        this.params.num = "";
      }
      if (Number(this.params.num) > Number(this.tradeBalance)) {
        this.params.num = this.tradeBalance;
      }
      return this.params.num; //返回符合要求的文本（为数字且最多有带2位小数）
    },

    //全部划转
    allTrade() {
      this.params.num = this.tradeBalance;
    },
    // 切换划转币种
    tabTradeCoin(val) {
      // 如果目标账户是 ub，不允许切换币种，强制保持 USDT
      if (this.acount2Active === 'ub') {
        this.params.coin = 'USDT';
        return;
      }
      
      this.allFiatBalance.forEach(ele => {
        if (ele.coinName == val) {
          this.curTradeCoinItem = ele;
        }
      });
      this.params.num = "";
      this.queryTradeBalance();
    },

    // 划转按钮
    toTransfer(item) {
      this.curTradeCoinItem = item || {};
      this.transferVisible = true
      return
      // 列表划转
      if (item) {
        this.curTradeCoinItem = item;
        this.params.coin = item.coinName;
        this.isShowOptionPop = true;
      } else {
        // 头部划转
        if (this.curCoin) {
          if (this.allFiatBalance && this.allFiatBalance[0]) {
            this.curTradeCoinItem = this.allFiatBalance[0];
            this.params.coin = this.allFiatBalance[0].coinName;
          }
        } else {
          if (this.allCoinBalance && this.allCoinBalance[0]) {
            this.curTradeCoinItem = this.allCoinBalance[0];
            this.params.coin = this.allCoinBalance[0].coinName;
          }
        }
        this.isShowOptionPop = true;
      }

      // 如果目标账户是 ub，强制设置币种为 USDT
      if (this.acount2Active === 'ub') {
        this.params.coin = 'USDT';
        // 从币种列表中找到 USDT 并设置为当前币种
        this.allCoinBalance.forEach(ele => {
          if (ele.coinName === 'USDT') {
            this.curTradeCoinItem = ele;
          }
        });
      }

      //查询划转余额
      this.queryTradeBalance();
    },

    // 暴露给父组件调用的方法
    triggerTransfer() {
      this.toTransfer();
    },

    // 获取总资产
    getAssets() {
      var that = this;
      var sendParams = {};

      // sendParams.fiat = this.gloablCurShowFiat.name.toLowerCase();
      sendParams.fiat = this.gloablCurShowFiat.name.toUpperCase();
      sendParams.coin = "USDT";
      console.log("333---- sendParams", sendParams);
      that.$Server
        .post("/ucenter/web/asset/balance", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            this.assetsData = resData;
            console.log("333----  this.assetsData", resData);
            // }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 获取比比资产或法币资产
    getTabAssets(value) {
      var that = this;
      var sendParams = {};

      if (value == "coin") {
        sendParams.type = 0;
        sendParams.coin = "USDT";
      } else if (value == "fiat") {
        sendParams.coin = "USDT";
        sendParams.type = 1;
      } else if (value == "futures") {
        sendParams.coin = "USDT";
        sendParams.type = 4;
      } else {
        sendParams.coin = "USDT";
        sendParams.type = 2;
      }
      sendParams.fiat = this.gloablCurShowFiat.name.toUpperCase();

      that.$Server
        .post("/ucenter/web/asset/convert", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            console.log("resData-------------", resData);
            this.curTabAssets = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 所有资产列表
    getAssetList() {
      // 兑换-划转，-无需调此接口
      if (this.curCoin == 2 || this.curCoin == 3) {
        return;
      }
      var that = this;
      var sendParams = {};
      if (this.keywords) {
        sendParams.keywords = this.keywords;
      }

      sendParams.type = this.curCoin;
      sendParams.hideSmall = this.isHiddenAsset ? 1 : 0;
      // console.log("所有资产列表-sendParams", sendParams);

      that.$Server.post("/ucenter/web/asset/query", sendParams).then(res => {
        if (res.data.code == 0) {
          var resData = res && res.data && res.data.data ? res.data.data : [];
          console.log("resData333", resData);
          if (sendParams.type == 1) {
            that.allFiatBalance = resData;
          } else {
            that.allCoinBalance = resData;
          }
          that.curShowList = resData;
          // console.log(that.curShowList, "币种列表");

          if (!sendParams.keywords) {
            // 如果目标账户是 ub，强制设置币种为 USDT
            if (that.acount2Active === 'ub') {
              that.params.coin = 'USDT';
              // 从币种列表中找到 USDT 并设置为当前币种
              that.curShowList.forEach(ele => {
                if (ele.coinName === 'USDT') {
                  that.curTradeCoinItem = ele;
                }
              });
            } else {
              that.params.coin = that.curShowList[0].coinName;
              that.curTradeCoinItem = that.curShowList[0];
            }
          }
        } else {
          that.$message.error(res.data.message);
        }
      });
    },

    // 法币资产列表
    getFiatList() {
      var that = this;
      var sendParams = {};
      sendParams.type = 1;
      sendParams.hideSmall = 0;

      // console.log("法币资产列表-sendParams", sendParams);
      that.$Server.post("/ucenter/web/asset/query", sendParams).then(res => {
        if (res.data.code == 0) {
          var resData = res && res.data && res.data.data ? res.data.data : [];

          that.allFiatBalance = resData;

          if (
            this.isFirstTrade &&
            this.$route.query.isTrade &&
            this.$route.query.isTrade == "fb_bb"
          ) {
            this.curCoin = 1;
            this.params.direction = "fb_bb";
            this.toTransfer();
            this.isFirstTrade = false;
          }

          // 如果目标账户是 ub，确保币种设置为 USDT
          if (that.acount2Active === 'ub') {
            that.params.coin = 'USDT';
          }

          // 自选交易-出售-划转
          // if (that.$route.query.type && that.$route.query.type == "trade") {
          //   setTimeout(() => {
          //     that.toTransfer();
          //   }, 3000);
          // }
        } else {
          that.$message.error(res.data.message);
        }
      });
    },

    // 划转接口
    transferFunc: myUtils.throttle(async function () {
      if (this.acount1Active != "bb") {
        this.transferFace();
        return;
      }
      let { data } = await this.$Server.get(
        "/ucenter/web/tradingContest/participateSpotTradingCompetition"
      );
      if (data.code === 0 && data.data.spotCompete) {
        // 判断是否在交易大赛比赛期间
        this.$confirm(
          data.data.tradingContestTips,
          this.$t("charge.t37"),
          {
            confirmButtonText: this.$t("TradingCompetitionDialog.t26"),
            cancelButtonText: this.$t("express.t19"),
            center: true,
            showClose: false
          }
        )
        .then(() => {
            this.$Server.post("/ucenter/web/tradingContest/asset/spotRemoval").then(res => {
              if (res.data.code == 0) {
                this.transferFace();
              } else{
                this.$message.error(res.data.message);
              }
            });
          })
          .catch(() => { });
      } else {
        this.transferFace();
      }
    }),
    transferFace() {
      var that = this;
      that.loading = true;
      console.log("this.params", this.params);
      if (!this.params.coin) {
        this.$message.error(this.$t("userasset.t345"));
      }
      if (!Number(this.params.num)) {
        this.checkForm = true;
        return;
      }
      this.params.num = Number(this.params.num);
      that.$Server
        .post("/ucenter/web/asset/transfer", this.params)
        .then(res => {
          that.loading = false;
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.$message.success(this.$t("userasset.t37"));
            that.isShowOptionPop = false;

            if (that.curCoin == 0) {
              this.getTabAssets("coin");
            } else if (that.curCoin == 1) {
              this.getTabAssets("fiat");
            }
            if (this.curCoin == 4) {
              this.getAssetInfo();
            } else {
              that.getAssets();
              //底部货币列表
              that.getAssetList();
              // 法币余额列表，划转弹窗内部数据
              this.getFiatList();
            }
            // 告诉父组件划转成功,刷新资产
            this.$emit("transferSuccess");
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          that.loading = false;
        });
    }
  }
};
</script>
<style lang="less" scoped>
/deep/ .el-checkbox__inner {
  border-radius: 50% !important;
}

/deep/ .el-checkbox__inner::after {
  width: 5px;
  height: 5px;
  border-radius: 100%;
  background-color: var(--font-white);
  content: "";
  position: absolute;
  top: 23%;
  left: 23%;
  transform: translate(-50%, -50%) scale(0);
  transition: transform 0.15s ease-in;
}
/deep/ .el-checkbox__label {
  color: var(--font-title) !important;
}
/deep/ .option_mask_card {
  border-radius: 12px;
  background-color: var(--background-secondary) !important;
  .el-dialog__header {
    padding: 22px 24px;
    padding-bottom: 0;
    text-align: left;
    .el-dialog__title {
      font-size: 20px;
      font-weight: 500;
      color: var(--font-title);
      line-height: 28px;
    }
    .el-dialog__headerbtn {
      top: 26px;
      .el-dialog__close {
        font-weight: bold;
        color: var(--font-subtitle);
      }
    }
  }
  .el-dialog__body {
    padding: 24px;
    .asset_card_block {
      width: 100%;
      .first_row {
        font-size: 14px;
        font-weight: 400;
        color: var(--font-title);
        line-height: 17px;
        &.margin {
          margin: 48px 0 82px;
          font-size: 14px;
          text-align: center;
        }
      }

      .second_row {
        margin: 24px 0 24px;
        border-radius: 8px;
        .left_section {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding-right: 40px;
          .text {
            font-size: 12px;
            font-weight: normal;
            color: var(--font-content);
            line-height: 18px;
            width: 100%;
          }
          i {
            color: var(--font-subtitle);
            margin: 8px 0;
          }
        }
        .right_section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          .select_item {
            width: 42%;
            .text {
              font-size: 14px;
              font-weight: 500;
              color: var(--font-content);
              line-height: 20px;
              width: 100%;
              margin-bottom: 8px;
            }
          }
          .el-input__inner {
            border: none;    
            background-color: var(--background-input-gray) !important;
            border: 1px solid var(--border-tag-gray);
            border-radius: 20px;
            color: var(--font-white);
          }
          .select_item + .select_item {
            .border_input {
              padding-top: 15px;
              padding-bottom: 0;
              border-top: 1px solid var(--border-color);
            }
          }
        }
        .rightTab {
          width: 20px;
          .text {
            height: 20px;
            margin-bottom: 8px;
          }
          img {
            width: 16px;
            height: 16px;
            cursor: pointer;
          }
          i {
            font-size: 16px;
            color: var(--text-primary-color);
            transform: rotate(90deg);
            display: block;
            cursor: pointer;
          }
        }
      }
      .three_row_inputs {
        flex: 1;
        .select_item {
          margin-top: 16px;
          &:first-child {
            margin-top: 0;
          }
          .first {
            margin-bottom: 8px;
            font-size: 14px;
            font-weight: 500;
            color: var(--font-content);
            line-height: 20px;
            &.flex {
              display: flex;
              align-items: center;
              justify-content: space-between;
              .right {
                font-size: 14px;
                font-weight: 400;
                color: var(--font-title);
                line-height: 17px;
              }
            }
          }
          .second {
            width: 100%;
            height: 40px;
            background: var(--background-color);
            .border_input {
              display: flex;
              align-items: center;
              width: 100%;
              height: 40px;
              border-radius: 4px;
              box-sizing: border-box;    
              background-color: var(--background-input-gray);
              border: 1px solid var(--border-tag-gray);
              border-radius: 20px;
              color: var(--font-white);
              &.red {
                border-color: var(--status-error);
              }

              input {
                box-sizing: border-box;
                flex: 1;
                padding-left: 12px;
                line-height: 30px;
                height: 100%;
                outline: none;
                border: none;
                font-size: 14px;
                border-radius: 4px;
                font-weight: 500;
                background-color: var(--background-input-gray);
                color: var(--font-white);
                border-radius: 20px;
              }
              .all_btn {
                cursor: pointer;
                margin: 0 16px;
                box-sizing: border-box;
                font-size: 14px;
                font-weight: 500;
                font-weight: normal;
                color: var(--font-primary-color);
                line-height: 18px;
              }
            }
            .el-select {
              width: 100%;
              height: 40px;
              .el-input {
                width: 100%;
                height: 40px;
                input {
                  padding-left: 12px;
                  box-sizing: border-box;
                  width: 100%;
                  height: 40px;
                  outline: none;
                  border-radius: 4px;
                  border: none;
                  background-color: var(--background-input-gray) !important;
                  border: 1px solid var(--border-tag-gray);
                  font-size: 16px;
                  font-weight: 400;
                  color: var(--font-title);
                  line-height: 24px;
                  border-radius: 20px;
                }
                .el-select__caret {
                  line-height: 32px;
                  // color: var(--font-primary-color);
                }
              }
            }
          }
        }
      }
      .isblance .first {
        display: flex;
        justify-content: space-between;
        color: var(--font-subtitle) !important;
        font-weight: 400;
        b {
          color: var(--font-content);
        }
      }
      .bottom {
        margin-top: 14px;
        padding-top: 10px;
        display: flex;
        justify-content: flex-end;
      }
      .three_btn {
        width: 100%;
        height: 40px;
        background: var(--background-primary-color);
        border-radius: 4px;
        text-align: center;
        font-size: 14px;
        font-weight: 400;
        color: var(--font-black);
        line-height: 40px;
        cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 20px;
        &.desible {
          background: var(--background-input-gray);
          cursor: default;
          color: var(--font-default-color);
        }
        &.convert {
          width: 342px;
        }
      }
    }
  }
}
</style>
