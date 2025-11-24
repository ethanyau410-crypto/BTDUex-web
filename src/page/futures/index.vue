<template>
  <div :class="!$device.mobile ? 'trade' : 'mobile-trade'">
    <GlobalHeader v-if="!isFullScreen" />
    <div
      :class="!isFullScreen ? 'trade-layout' : 'trade-layout trade-layout-full'"
      v-if="!$device.mobile"
    >

      <div class="trade-item-top">
        <div class="trade-item-left" style="position: relative;">
          <Intro
            class="trade-item-left-top"
            :tickerRes="tickerRes"
            :depthPrice="depthPrice"
            @setSymbolData="getSymbolData"
          />
          <BTDUexCharts
            class="trade-item-left-bottom"
            :klineData="klineRes"
            :depthPrice="depthPrice"
            :symbol="symbol"
            @isFullChange="setFullChange"
            :symbolData="symbolData"
            @timeChange="timeChange"
            :chartReset="chartReset"
            v-on:getKlineState="getKlineState"
          />
        </div>
        <div class="trade-item-right" v-if="!isFullScreen">
          <div class="tabs-head">
            <span
              :class="tabIndex == 0 ? 'active' : ''"
              @click="handleChangeTabs(0)"
              >{{ $t("future.深度") }}</span
            >
            <span
              :class="tabIndex == 1 ? 'active' : ''"
              @click="handleChangeTabs(1)"
              >{{ $t("future.最新成交") }}</span
            >
          </div>
          <Depth
            v-show="tabIndex == 0"
            :depthRes="depthRes"
            :klineData="klineRes"
            @changePrice="setPriceTo"
            :symbolData="symbolData"
          />
          <Latest v-show="tabIndex == 1" :latestRes="latestRes" />
        </div>
        <div class="trade-item-right" v-if="!isFullScreen">
          <Account
            :symbolData="symbolData"
            :newPrice="newPrice"
            :positionData="positionData"
            @submitCallback="callbackSumbit"
            @placeTypeChange="handlePlaceTypeChange"
          />
        </div>
      </div>
      <div class="trade-item-bottom" v-if="!isFullScreen">
        <div class="trade-item-left">
          <Order
            :symbolData="symbolData"
            @assetsSubmitCallback="callbackSumbit"
            @positionDataChange="handlePositionDataChange"
            :isPostDone="isPostDone"
            :socketTableData="tableData"
            :currentPlaceType="currentPlaceType"
          />
        </div>
        <div class="trade-item-right"><Assets /></div>
      </div>
      <vue-element-loading
        :active="loading"
        spinner="bar-fade-scale"
        color="#07F0FF"
        size="64"
        :is-full-screen="true"
      />
    </div>
    <MobileLayout
      v-else
      :klineData="klineRes"
      :tickerRes="tickerRes"
      :depthPrice="depthPrice"
      :symbol="symbol"
      :symbolData="symbolData"
      @timeChange="timeChange"
      :chartReset="chartReset"
    ></MobileLayout>

    <DialogF v-model="isBindOpen" v-if="isBindOpen" :width="360">
      <!-- management card -->
      <template slot="header">
        <div>{{ $t("future.开通合约账户") }}</div>
      </template>
      <template slot="content">
        <div class="asset-info">
          {{ $t("future.open.t1") }}
          <p>{{ $t("future.open.t2") }}</p>
          <p>
            {{ $t("future.open.t3") }}
            <a href="http://" target="_blank" rel="noopener noreferrer">{{
              $t("future.open.t4")
            }}</a
            ><a href="http://" target="_blank" rel="noopener noreferrer">{{
              $t("future.open.t5")
            }}</a
            >{{ $t("future.open.t9")
            }}<a href="http://" target="_blank" rel="noopener noreferrer">{{
              $t("future.open.t6")
            }}</a
            >{{ $t("future.open.t7") }}
          </p>
        </div>
      </template>
      <template slot="footer">
        <!--  v-if="count != 0" -->
        <el-button type="info" class="large" plain disabled v-if="count != 0" 
          >{{ $t("future.open.t8") }}（{{ count }}s）</el-button
        >
        <!-- v-else -->
        <el-button type="primary" class="large" @click="openBind" v-else>{{
          $t("future.open.t8")
        }}</el-button>
      </template>
    </DialogF>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
// 弹窗
import DialogF from "@/components/dialog/futures";
import VueElementLoading from "vue-element-loading";
import { GlobalHeader } from "@/components"; //头部
import Intro from "./components/intro"; //简介
import Account from "./components/account"; //委托面板
import Depth from "./components/depth"; //深度
import BTDUexCharts from "./components/BTDUexCharts"; //图表容器
import Latest from "./components/latest"; //最新成交
import Order from "./components/order"; //最新成交
import Assets from "./components/assets"; //资产
import MobileLayout from "./mobile"; //资产
import { getMarketWebSocketUrl } from '@/lib/utils/wsHelper'
export default {
  name: "futures",
  inject: ["reload"],
  components: {
    GlobalHeader,
    Intro,
    Account,
    Depth,
    BTDUexCharts,
    Latest,
    Order,
    Assets,
    VueElementLoading,
    DialogF,
    MobileLayout
  },
  computed: {
    ...mapGetters([
      "userInfo",
      "hasLogin",
      "orderLenOther",
      "orderLenLeader",
      "coinInfo"
    ])
  },
  data() {
    return {
      isFullScreen: false, //是否全屏
      lockReconnect: false,
      newPrice: 0, //设置价格
      isBindOpen: false,
      tabIndex: 0,
      symbol: "BTC/USDT",
      timeKey: localStorage.getItem("timeKey") || "15min",
      symbolData: {},
      depthRes: {},
      latestRes: {},
      tickerRes: {},
      klineRes: {},
      depthPrice: {
        index: null,
        markPrice: null
      },
      loading: true,
      timer: null,
      assetsData: {},
      count: 5,
      isPostDone: false,
      socketSymbol: null,
      tableData: {},
      chartReset: false,
      oldTimeKey: null,
      oldSymbol: null,
      isUnSubscribe: false,
      currentPlaceType: {
        placeType: 1,
        label: "合约价值",
        mount: 0
      },
      // 逻辑 - 从Order组件接收的持仓数据
      positionData: {
        count: 0,
        hasPositions: false,
        positionList: [],
        error: null
      } //当前选择的下单类型和可开仓数量
    };
  },
  created() {
    // 获取用户资产
    if (this.hasLogin) {
      this.getAssetInfo();
      this.getAssetInfoData();
      let orderLen = localStorage.getItem("orderLen");
      let delegationLen = localStorage.getItem("delegationLen");
      let orderLenOther = localStorage.getItem("orderLenOther");
      let orderLenLeader = localStorage.getItem("orderLenLeader");
      if (orderLen) {
        this.$store.commit("user/setOrderLen", orderLen);
      }
      if (orderLenOther) {
        this.$store.commit("user/setOrderLenOther", orderLenOther);
      }
      if (orderLenLeader) {
        this.$store.commit("user/setOrderLenleader", orderLenLeader);
      }
      if (delegationLen) {
        this.$store.commit("user/setDelegationLen", delegationLen);
      }
    }
    let symbol = this.$route.params.symbol || "BTCUSDT";
    this.symbol = symbol.replace(/USDT/g, "/USDT").toUpperCase();

    let userOption = JSON.parse(localStorage.getItem("userOption"));
    if (userOption && userOption.merge) {
      this.$store.commit("user/setUserOption", { merge: userOption.merge });
    }
    if (userOption && userOption.tradeType) {
      this.$store.commit("user/setUserOption", {
        tradeType: userOption.tradeType
      });
    }
    if (userOption && userOption.mul) {
      this.$store.commit("user/setUserOption", { mul: userOption.mul });
    }
    let oldTimeKey = localStorage.getItem("timeKey");
    this.oldTimeKey = oldTimeKey ? oldTimeKey : "15min";
    window.addEventListener("popstate", this.onPopState); //创建前进后退监听
  },
  beforeDestroy() {
    // 页面销毁时关闭ws。因为有可能ws连接接收数据尚未完成，用户就跳转了页面
    // 在需要主动关闭ws的地方都可以调用该方法
    this.close();
    window.removeEventListener("popstate", this.onPopState);
  },
  methods: {
    onPopState(event) {
      //浏览器前进后退监听
      this.reload();
    },
    setFullChange(val) {
      this.isFullScreen = val;
    },
    callbackSumbit(obj) {
      console.log("仓位变化，更新资产");
      this.getAssetInfoData();
      this.getAssetInfo();
      // if(obj&&obj.sellType == 1){
      //   this.isPostDone = true;
      //   this.$nextTick(() => {
      //     this.isPostDone = false;
      //   })
      // }
      // if(obj&&obj.dealWay == 'LIMIT'){
      //   this.isPostDone = false;
      //   this.$nextTick(() => {
      //     this.isPostDone = true;
      //   })
      // }else{
      //   this.isPostDone = true;
      //   this.$nextTick(() => {
      //     this.isPostDone = false;
      //   })
      // }
    },
    handlePlaceTypeChange(placeTypeInfo) {
      // 处理来自Account组件的下单类型变化
      this.currentPlaceType = placeTypeInfo;
    },
    // 逻辑 - 处理来自Order组件的持仓数据变化
    handlePositionDataChange(positionData) {
      // 更新本地持仓数据，传递给Account组件
      this.positionData = positionData;
    },
    setPriceTo(price) {
      //点击深度列表价格填充到下单form
      this.newPrice = Number(price);
    },
    timeFn() {
      this.timer = setInterval(() => {
        // 创建定时器
        if (this.count === 0) {
          // 关闭定时器
          clearInterval(this.timer);
          this.timer = null;
        } else {
          this.count--;
        }
      }, 1000);
    },
    async openBind() {
      let { data } = await this.$Server.post("/uswap/bind/open", {
        showErr: true
      });
      if (data.code == 200) {
        // this.$message.success("开通成功");
        this.isBindOpen = false;
      }
    },
    async getAssetInfo() {
      // /uswap/api/assets
      let { data } = await this.$Server.post("/uswap/api/assets");
      this.$store.commit("user/saveAssetsAll", data.data);
      if (data.data.isOpenSwap == false) {
        this.isBindOpen = true;
        this.timeFn();
      }
    },
    async getAssetInfoData() {
      // ​/uswap​/api​/
      let { data } = await this.$Server.post("/uswap/api/swapAvailableAsset");
      this.assetsData = data.data;
      this.$store.commit("user/saveAssets", data.data);
    },
    getSymbolData(data) {
      this.symbolData = data;
      this.symbol = data.symbol;
      this.requstWs(data.symbol, this.timeKey);
    },
    getKlineState(val) {
      let obj = {};
      obj = {
        op: "subscribe",
        args: [
          {
            channel: "k_line",
            instId: val.symbol,
            period: val.timeKey
          }
        ]
      };
      this.websocketsend(obj);
    },
    handleChangeTabs(val) {
      this.tabIndex = val;
    },
    // ws连接失败，组件要执行的代码
    unWebsockt(key, timeKey) {
      console.log("取消订阅", key, timeKey);
      let obj = {
        op: "unSubscribe",
        args: [
          {
            channel: "depth",
            instId: key
          },
          {
            channel: "auto_trade",
            instId: key,
            pageSize: "31"
          },
          {
            channel: "ticker",
            instId: key
          },
          {
            channel: "k_line",
            instId: key,
            period: timeKey
          }
        ]
      };
      this.websocketsend(obj);
    },
    requstWs(key, timeKey) {
      // this.loading = true;
      // 传送的数据
      let oldTimeKey = localStorage.getItem("timeKey");
      let oldSymbol = localStorage.getItem("oldSymbol");
      if (oldSymbol && oldTimeKey) {
        //先取消订阅
        this.isUnSubscribe = false;
        this.unWebsockt(oldSymbol, oldTimeKey);
      }
      localStorage.setItem("timeKey", timeKey);
      localStorage.setItem("oldSymbol", key);
      this.oldTimeKey = timeKey;
      this.oldSymbol = key;
      let obj = {};
      obj = {
        op: "subscribe",
        args: [
          {
            channel: "depth",
            instId: key
          },
          {
            channel: "auto_trade",
            instId: key,
            pageSize: "31"
          },
          {
            channel: "ticker",
            instId: key
          }
        ]
      };
      this.websocketsend(obj);
      // 发起ws请求
    },
    sendWs(key, timeKey) {
      let obj = {};
      localStorage.setItem("timeKey", timeKey);
      localStorage.setItem("oldSymbol", key);
      this.oldTimeKey = timeKey;
      this.oldSymbol = key;
      obj = {
        op: "subscribe",
        args: [
          {
            channel: "depth",
            instId: key
          },
          {
            channel: "auto_trade",
            instId: key,
            pageSize: "31"
          },
          {
            channel: "ticker",
            instId: key
          }
        ]
      };
      this.websocketsend(obj);
    },
    orderSocket(type, channel) {
      let obj = {
        op: type,
        token: this.userInfo.token,
        args: [
          {
            channel: channel
          }
        ]
      };
      this.websocketsend(obj);
    },
    timeChange(val) {
      this.timeKey = val;
      this.requstWs(this.symbol, val);
    },
    //连接websocket
    sleepSocket() {
      if ("WebSocket" in window) {
        // var ws = 'wss://api.BTDUex.com/market/ws/info'
        // let urlHost = window.location.host;
        // let apiUrl = apiUrl = process.env.VUE_APP_WEBSOCKET_API;
        // if (
        //   process.env.NODE_ENV == "development" ||
        //   process.env.NODE_ENV == "testing" ||
        //   process.env.NODE_ENV == "usertest"
        // ) {
        //   apiUrl = process.env.VUE_APP_WEBSOCKET_API;
        // }
        // let apiUrl = "wss://api.BTDUex200.com/market/ws/info";
        let apiUrl = getMarketWebSocketUrl();

        this.websock = new WebSocket(apiUrl);
        this.websock.onopen = this.websocketonopen; //连接成功后执行的send发送数据的方法
        this.websock.onerror = this.websocketonerror; //连接失败执行方法
        this.websock.onmessage = this.websocketonmessage; //接收到服务器发送的数据
        this.websock.onclose = this.websocketclose; //关闭socket连接
        // this.websocketonopen();
      } else {
        // 浏览器不支持 WebSocketoldTimeKey
        console.log("您的浏览器不支持 WebSocket!");
      }
    },
    //  连接建立之后执行send方法发送数据
    websocketonopen() {
      console.log(" 连接建立之后执行send方法发送数据", this.oldTimeKey);
      this.requstWs(this.symbol, this.oldTimeKey);
      if (this.hasLogin) {
        this.orderSocket("subscribe", "position");
        this.orderSocket("subscribe", "delegation");
      }
    },
    //数据接收
    websocketonmessage(data) {
      data = JSON.parse(data.data);
      this.loading = false;
      if (data.channel == "market_depth") {
        this.depthRes = data;
        this.socketSymbol = data.symbol;
        if (data.data) {
          this.depthPrice = {
            index: data.data.index,
            markPrice: data.data.markPrice
          };
        }
      }
      if (data.channel == "market_auto_trade") {
        this.latestRes = data.data;
      }
      if (data.channel == "market_ticker") {
        this.tickerRes = data.data;
        localStorage.setItem("ticker", JSON.stringify(data.data));
        // this.$store.commit("user/saveTicker", data.data);
      }
      if (data.channel == "market_kline") {
        this.klineRes = data.data;
        window.g_k_ticker = data.data.ticker;
      }
      if (data.channel == "delegation") {
        console.log("socket-data-delegation--", data);
        this.tableData = data;
        let len = data.data.length ? data.data.length : 0;
        this.$store.commit("user/setDelegationLen", len);
        this.callbackSumbit();
      }
      if (data.channel == "position") {
        console.log("socket-data-position--", data);
        this.tableData = data;
        this.dataLenInit(data.data);
        this.callbackSumbit();
      }
      if (data.result) {
        this.isUnSubscribe = true;
      }
      if (data.channel && data.data && data.data.channel) {
        let isNewTimeKey = data.data.channel.includes(this.symbol);
        // console.log('是否单一数据',isNewTimeKey,data.data.channel,this.symbol)
        if (isNewTimeKey != true) {
          this.close();
        }
      }
    },
    dataLenInit(data) {
      let lev1 = [];
      let lev2 = [];
      let lev3 = [];
      data.map(item => {
        if (item.type == 0) {
          lev1.push(item);
        }
        if (item.type == 1) {
          lev2.push(item);
        }
        if (item.type == 2) {
          lev3.push(item);
        }
      });
      let lev1len = lev1.length;
      let lev2len = lev2.length;
      let lev3len = lev3.length;
      this.$store.commit("user/setOrderLen", lev1len);
      this.$store.commit("user/setOrderLenOther", lev2len);
      this.$store.commit("user/setOrderLenLeader", lev3len);
    },
    //数据发送
    websocketsend(Data) {
      let _that = this;
      setTimeout(() => {
        // 添加状态判断，当为OPEN时，发送消息
        if (_that.websock.readyState === 1) {
          // websock.OPEN = 1
          // 发给后端的数据需要字符串化
          _that.websock.send(JSON.stringify(Data));
        }
        if (_that.websock.readyState === 3) {
          // websock.CLOSED = 3
          // console.log('ws连接异常，请稍候重试')
          _that.websocketonerror();
        }
        _that.chartReset = false;
      }, 500);
    },
    //连接失败重新连接
    websocketonerror() {
      console.log("连接失败重新连接");
      this.reconnectOne();
    },
    reconnectOne() {
      //重新连接
      console.log("开始尝试重新连接");
      var that = this;
      //data中定义lockReconnect为false;
      if (that.lockReconnect) {
        return;
      }
      that.lockReconnect = true;
      //没连接上会一直重连，设置延迟避免请求过多
      that.timeoutnum && clearTimeout(that.timeoutnum);
      that.timeoutnum = setTimeout(function() {
        //新连接
        that.sleepSocket();
        that.lockReconnect = false;
        console.log("正在重新连接");
      }, 1000);
    },
    //关闭连接
    websocketclose(e) {
      //在这里也可以重新连接
      console.log("断开连接", e);
      this.reconnectOne();
    },
    close() {
      this.websock.close(); //关闭websocket
      this.websock.onclose = function(e) {
        console.log("已经关闭", e); //监听关闭事件
      };
    },
    socketClose() {
      this.websock.close(); //关闭websocket
      let _that = this;
      this.websock.onclose = function(e) {
        console.log("已经关闭", e); //监听关闭事件
        // _that.websocketclose()
      };
    }
  },
  mounted() {
    this.sleepSocket();
  },
  watch: {
    orderLenOther: {
      //监听跟单列表变化
      handler: function(n, o) {
        if (n != o) {
          this.callbackSumbit();
        }
      }
    },
    orderLenLeader: {
      //监听带单列表变化
      handler: function(n, o) {
        if (n != o) {
          this.callbackSumbit();
        }
      }
    },
    isUnSubscribe: {
      handler: function(n, o) {
        if (n == true) {
          let _that = this;
          setTimeout(() => {
            _that.chartReset = true;
          }, 500);
        }
      }
    }
    // coinInfo:{
    //   handler:function(n,o){
    //     // this.getSymbolData(n)
    //     //优化传参方式
    //   },
    //   deep:true
    // }
  }
};
</script>

<style lang="less" scoped>
.trade-layout-full {
  height: 100vh !important;
  .trade-item-top {
    height: 100% !important;
  }
}

.asset-info {
  font-size: 14px;
  color: var(--font-dark-black);
  line-height: 20px;
  p {
    margin-bottom: 16px;
  }
  a {
    color: var(--font-primary-color);
  }
}
.trade {
  background: var(--background-section);
  height: calc(100vh - 10px);
  width: 100%;
  min-width: 1440px;
}

.trade-layout {
  // height: 1020px;
  height: 100%;
  border-top: 1px solid var(--border-grey);
  min-width: 1440px;
  display: flex;
  flex-direction: column;
  .trade-item-right {
    // height: 650px;
    border-left: 1px solid var(--border-grey);
  }
 
  .trade-item-left-bottom,
  .trade-item-bottom,
  .trade-item.small {
    background: var(--background-dark);
  }
  .trade-item-left-top {
    border-bottom: 1px solid var(--border-grey);
    background-color: var(--background-dark);
  }
  .trade-item-right{
     background-color: var(--background-secondary);
     &:last-child {
       background-color: var(--background-dark);
     }
  }

  .trade-item-bottom {
    // border-top: 1px solid var(--border-color);
    background-color: var(--background-secondary);
    // height: 370px;
    flex: 1;
    display: flex;
    -webkit-overflow-scrolling: touch;
    .trade-item-left {
      float: left;
      flex: 1;
      border-left: 0;
      position: relative;
    }
    .trade-item-right {
      width: 320px;
      float: right;
      background-color: var(--background-secondary);
    }
  }
  .trade-item {
    &.large {
      flex: 1;
    }
    &.small {
      width: 320px;
      display: flex;
      flex-direction: column;
      border-left: 1px solid var(--border-color);
    }
  }
  .trade-item-top {
    display: flex;
    justify-content: space-between;
    min-height: 650px;
    overflow: hidden;
    flex: 1;

    .trade-item-left {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .trade-item-right {
      width: 320px;
    }
    .trade-item-left-top {
      height: 55px;
    }
    .trade-item-left-bottom {
      flex: auto;
    }
  }
  .small .trade-item-top {
    height: 650px;
  }
  @media screen and (max-width: 1600px) {
    .trade-item-top .trade-item-right,
    .trade-item-bottom .trade-item-right {
      width: 280px;
    }
  }
}

.fa-style {
  .trade-layout {
    direction: ltr;
    .trade-item-left,
    .trade-item-bottom,
    .trade-item-right {
      direction: rtl;
    }
  }
  .tabs-head span {
    margin-left: 20px;
    margin-right: 0;
  }
  .trade-intro .title .price span{
    direction: ltr;
    text-align: right;
  }
}
</style>
<style lang="less">
.trade-title {
  height: 39px;
  line-height: 39px;
  padding: 0 16px;
  margin-bottom: 8px;
  font-weight: 500;
  font-size: 14px;
  color: var(--font-white);
}
.tabs-head {
  padding: 12px 16px;
  margin-bottom: 4px;
  span {
    cursor: pointer;
    margin-right: 20px;
    color: var(--font-default-color);
    font-size: 14px;
    line-height: 20px;
    font-weight: 500;
    display: inline-block;
    &.active {
      color: var(--font-dark-black);
    }
  }
}
</style>
