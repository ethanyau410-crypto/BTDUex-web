<template>
  <div class="trade">
    <GlobalHeader v-if="!isFullScreen" />
    <div
      :class="!isFullScreen ? 'trade-layout' : 'trade-layout trade-layout-full'"
    >
      <div class="trade-item-top">
        <div class="trade-item-left" style="position: relative;">
          <!-- <Intro class="trade-item-left-top" :tickerRes="tickerRes" @setSymbolData="getSymbolData" :coinListRes="coinListData"/> -->
          <Intro class="trade-item-left-top" :tickerRes="tickerRes" :klineData="klineRes" @setSymbolData="getSymbolData" :coinListRes="coinListData"/>
          <BTDUexCharts class="trade-item-left-bottom" :klineData="klineRes" :depthPrice="depthPrice" :symbol="symbol" @isFullChange="setFullChange" :symbolData="symbolData" @timeChange="timeChange" :chartReset="chartReset" v-on:getKlineState="getKlineState"/>
        </div>
        <div class="trade-item-right" v-if="!isFullScreen">
          <div class="tabs-head">
            <span
              :class="tabIndex == 0 ? 'active' : ''"
              @click="handleChangeTabs(0)"
              >{{ $t("spot.深度") }}</span
            >
            <span
              :class="tabIndex == 1 ? 'active' : ''"
              @click="handleChangeTabs(1)"
              >{{ $t("spot.最新成交") }}</span
            >
          </div>
          <Depth
            v-show="tabIndex == 0"
            :depthRes="depthRes"
            @changePrice="setPriceTo"
            :symbolData="symbolData"
            :klineData="klineRes"
          />
          <Latest
            v-show="tabIndex == 1"
            :latestRes="latestRes"
            :symbolData="symbolData"
          />
        </div>
        <div class="trade-item-right" v-if="!isFullScreen"><Account :symbolData="symbolData" :tickerRes="tickerRes" :newPrice="newPrice" @submitCallback="callbackSumbit"/></div>
        </div>
      <div class="trade-item-bottom" v-if="!isFullScreen">
        <Order
          :symbolData="symbolData"
          @assetsSubmitCallback="callbackSumbit"
          :isPostDone="isPostDone"
          :socketTableData="tableData"
        />
      </div>
      <vue-element-loading
        :active="loading"
        spinner="bar-fade-scale"
        color="#07F0FF"
        size="64"
        :is-full-screen="true"
      />
      <!-- <trading-contest v-model="tradingContestVisible" type="spot"/> -->
    </div>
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
import { getSpotWebSocketUrl } from '@/lib/utils/wsHelper'
export default {
  name:"spots",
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
  },
  computed: {
    ...mapGetters(["userInfo", "hasLogin", "orderLenOther"])
  },
  data() {
    return {
      isFullScreen: false, //是否全屏
      lockReconnect: false,
      newPrice: 0, //设置价格
      tabIndex: 0,
      symbol: "BTC/USDT",
      symbolData: {},
      depthRes: {},
      latestRes: {},
      tickerRes: {},
      klineRes: {},
      depthPrice: {
        index: null,
        markPrice: null
      },
      loading:false,
      timer:null,
      assetsData:{},
      count:5,
      isPostDone:false,
      socketSymbol:null,
      tableData:{},
      chartReset:false,
      oldTimeKey:null,
      oldSymbol:null,
      isUnSubscribe:false,
      socketKey:[],//记录已经订阅
      coinListData:[],
    }
  },
  created() {
    // 获取用户资产
    if (this.hasLogin) {
      this.getAssetInfo();
    }
    let symbol = this.$route.params.symbol||'BTCUSDT';
    this.symbol = symbol.replace(/USDT/g,"/USDT").toUpperCase();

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
  },
  beforeDestroy() {
    // 页面销毁时关闭ws。因为有可能ws连接接收数据尚未完成，用户就跳转了页面
    // 在需要主动关闭ws的地方都可以调用该方法
    this.close();
  },
  methods: {
    setFullChange(val) {
      this.isFullScreen = val;
    },
    callbackSumbit(obj) {
      this.getAssetInfo();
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
    async getAssetInfo() {
      // /uswap/api/assets
     let {data} = await this.$Server.post("/ucenter/asset/getSpotAsset",{symbol:this.symbol});
     this.$store.commit("user/assetsList", data.data);
    },
    getSymbolData(data){
      console.log('getSymbolData 切换交易对:', 'getSymbolData 切换交易对:', data)
      if(this.symbolData.coinId){
        console.log('取消旧交易对订阅:', this.symbolData);
        this.sendWs(false,this.symbolData,'detail') //当前交易对详情
        this.sendWs(false,this.symbolData,'depth') //当前交易对深度信息
        this.sendWs(false,this.symbolData,'trade.detail') //当前交易对最新成交
        this.sendWs(false,this.symbolData,'kline') //当前交易对Kline

      }
      let _that = this;
      setTimeout(() => {
        _that.symbolData = data;
        _that.symbol = data.tradeName;
        _that.sendWs(true,data,'detail') //当前交易对详情
        _that.sendWs(true,data,'depth') //当前交易对深度信息
        _that.sendWs(true,data,'trade.detail') //当前交易对最新成交
        _that.sendWs(true,data,'kline') //当前交易对Kline
      }, 200);
    },
    getKlineState(val) {
      console.log('getKlineState',val)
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
    sendWs(isAdd, objInfo, type) {
      objInfo.timeKey = objInfo.timeKey?objInfo.timeKey:this.oldTimeKey
      let obj = {
        event: isAdd ? "addChannel" : "removeChannel",
        channel: null
      };
      let channel =
        "market." + objInfo.coinId + "/" + objInfo.payCoinId + "." + type;
      if (type == "kline") {
        channel =
          "market." +
          objInfo.coinId +
          "/" +
          objInfo.payCoinId +
          "." +
          type +
          "." +
          objInfo.timeKey;
      }
      if (type == "orders") {
        channel = "market." + type;
        obj.token = this.userInfo.token;
      }
      if (type == "tradeInfos") {
        channel = "market.0.0." + type;
      }
      obj.channel = channel;

      if (type == "kline" && !objInfo.coinId) {
        console.warn('kline订阅被阻挡: 缺少coinId', objInfo);
        return false;
      } else if (type == "depth" && !objInfo.coinId) {
        console.warn('depth订阅被阻挡: 缺少coinId', objInfo);
        return false;
      } else if (type == "detail" && !objInfo.coinId) {
        console.warn('detail订阅被阻挡: 缺少coinId', objInfo);
        return false;
      } else {
        console.log('发送订阅:', type, '操作:', isAdd ? '订阅' : '取消订阅', '数据:', obj);
        this.websocketsend(obj);
      }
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
    timeChange(val){
      let param = {
        ...this.symbolData,
        timeKey: this.oldTimeKey,
      };
      if (this.symbolData.coinId && this.oldTimeKey) {
        this.sendWs(false, param, "kline"); //当前交易对详情
      }
      let _that = this;
      setTimeout(() => {
        _that.oldTimeKey = val;
        localStorage.setItem('timeKey',val)
        param = {
          ...this.symbolData,
          timeKey: val,
        };
        _that.sendWs(true, param, "kline"); //当前交易对详情
      }, 200);
    },
    //连接websocket
    sleepSocket() {
      if ("WebSocket" in window) {
        // let apiUrl = process.env.SPOT_WEBSOCKET_API;
        let apiUrl = getSpotWebSocketUrl();
        this.websock = new WebSocket(apiUrl);
        this.websock.onopen = this.websocketonopen; //连接成功后执行的send发送数据的方法
        this.websock.onerror = this.websocketonerror; //连接失败执行方法
        this.websock.onmessage = this.websocketonmessage; //接收到服务器发送的数据
        this.websock.onclose = this.websocketclose; //关闭socket连接
        this.websocketonopen();
      } else {
        // 浏览器不支持 WebSocketoldTimeKey
        console.log("您的浏览器不支持 WebSocket!");
      }
    },
    //  连接建立之后执行send方法发送数据
    websocketonopen() {
      console.log(' 连接建立之后执行send方法发送数据',this.oldTimeKey)
      this.sendWs(true,this.symbolData,'tradeInfos') //当前交易区下所有交易对信息
      this.sendWs(true,this.symbolData,'detail') //当前交易对详情
      this.sendWs(true,this.symbolData,'depth') //当前交易对深度信息
      this.sendWs(true,this.symbolData,'trade.detail') //当前交易对最新成交
      this.sendWs(true,this.symbolData,'kline') //当前交易对Kline - 添加自动订阅
      if(this.hasLogin){
       this.sendWs(true,this.symbolData,'orders')
      }
    },
    //数据接收
    websocketonmessage(data) {
      data = JSON.parse(data.data) || {};
      this.loading = false;
      if(data.channel&&data.channel.includes('depth')){
        this.depthRes = data;
      }
      if(data.channel&&data.channel.includes('trade.detail')){
        let newdata = data.data || data.ticker||[]
        this.latestRes = newdata;
      }
      if(data.channel&&data.channel.includes(this.symbolData.coinId+'/'+this.symbolData.payCoinId+'.detail')){
        let res = {}
        let ticker = data.ticker||{};
        if(!ticker)return false
        res ={
          price:ticker.price||0,
          high24h:ticker.high24h||0,
          low24h:ticker.low24h||0,
          vol24h:ticker.vol24h||0,
          volume:ticker.volume||0,
          range:ticker.range||0,
        }
        this.tickerRes = res
      }
      if (data.channel && data.channel.includes("tradeInfos")) {
        if(data.ticker){
          this.coinListData = data.ticker.reverse()
        }
      }
      if (data.channel && data.channel.includes("kline")) {
        if(data.ticker){
          this.klineRes = data||{};
        }
      }
      if (data.channel && data.channel.includes("orders")) {
        let _that = this;
          this.tableData = data.data || data.ticker || [];
          this.$store.commit("user/setSpotLen", this.tableData.length);
      }

      if(data.result){
        this.isUnSubscribe = true;
      }
    },
    //数据发送
    websocketsend(Data) {
      let _that = this;
      setTimeout(() => {
        // 添加状态判断，当为OPEN时，发送消息
        if (_that.websock.readyState === 1) {
          // websock.OPEN = 1
          // 发给后端的数据需要字符串化
          console.log('WebSocket发送数据:', Data);
          _that.websock.send(JSON.stringify(Data));
        } else if (_that.websock.readyState === 0) {
          // websock.CONNECTING = 0
          console.warn('WebSocket正在连接中，稍后重试发送:', Data);
          // 连接中，延迟重试
          setTimeout(() => {
            _that.websocketsend(Data);
          }, 1000);
        } else if (_that.websock.readyState === 3) {
          // websock.CLOSED = 3
          console.error('WebSocket连接已关闭，尝试重连:', Data);
          _that.websocketonerror();
        } else {
          console.warn('WebSocket状态异常:', _that.websock.readyState, Data);
        }
        _that.chartReset = false;
      }, 100); // 减少延迟到100ms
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
      }, 2000);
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
        console.log(e); //监听关闭事件
      };
    },
  },
  mounted() {
    this.sleepSocket();
  },
  watch: {
    isUnSubscribe: {
      handler: function(n, o) {
        if (n == true) {
          let _that = this;
          setTimeout(() => {
            _that.chartReset = true;
          }, 500);
        }
      }
    },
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
    color: var(--background-primary-color);
  }
}
.trade {
  background: var(--background-secondary);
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
    background-color: var(--background-secondary);
  }
  
  .trade-item-left-top,
  .trade-item-left-bottom,
  
  .trade-item-bottom,
  .trade-item.small {
    background: var(--background-secondary);
  }
  .trade-item-right {
    background-color: var(--background-secondary);
  }
  .trade-item-left-top {
    border-bottom: 1px solid var(--border-grey);
  }

  .trade-item-bottom {
    border-top: 1px solid var(--border-grey);
    // height: 370px;
    flex: 1;
    -webkit-overflow-scrolling: touch;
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
    .trade-item-right:first-of-type {
      background-color: var(--background-secondary);
    }
    .trade-item-right:last-of-type {
      background: var(--background-dark);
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
</style>
<style lang="less">
.trade-title {
  height: 39px;
  line-height: 39px;
  padding: 0 16px;
  margin-bottom: 8px;
  font-weight: 500;
  font-size: 14px;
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
.fa-style{
  .trade-layout{
    direction: ltr;
    .trade-item-left,
    .trade-item-bottom,
    .trade-item-right{
      direction: rtl;
    }
  }
  .tabs-head span{
    margin-left: 20px;
    margin-right: 0;
  }

  .trade-intro .title .price span{
    direction: ltr;
    text-align: right;
  }
}
</style>
