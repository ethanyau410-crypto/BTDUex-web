
<template>
  <div class="trade">
    <GlobalHeader />
    <el-row class="trade-layout">
      <el-col :span="24">
        <el-row style="border-bottom: 1px solid #e7e7e7; border-top: 1px solid #e7e7e7;">
          <el-col :span="16" style=" display: flex;
        flex-direction: column; height: 650px;">
            <el-row style="height: 56px;">
              <Intro style="z-index: 999" :tickerRes="tickerRes" @setSymbolData="getSymbolData"/>
            </el-row>
            <el-row style="flex:1">
              <BTDUexCharts :klineData="klineRes" :symbol="symbol" :symbolData="symbolData" @timeChange="timeChange" />
            </el-row>
          </el-col>
          <el-col :span="4" style="border-left: 1px solid #e7e7e7; height: 650px;">
            <el-row>
              <div class="tabs-head">
                <span :class="tabIndex == 0?'active':''" @click="handleChangeTabs(0)">深度</span>
                <span :class="tabIndex == 1?'active':''" @click="handleChangeTabs(1)">最新成交</span>
              </div>
              <Depth v-show="tabIndex == 0" :depthRes="depthRes" @changePrice="setPriceTo" :symbolData="symbolData" />
              <Latest v-show="tabIndex == 1" :latestRes="latestRes"/>
            </el-row>
          </el-col>
          <el-col :span="4" style="border-left: 1px solid #e7e7e7; height: 650px;">
            <Account :assetsData="assetsData" :symbolData="symbolData" :newPrice="newPrice" @submitCallback="callbackSumbit" @placeTypeChange="handlePlaceTypeChange"/>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="20" style="height: 400px;">
            <Order :symbolData="symbolData" @assetsSubmitCallback="callbackSumbit" :isPostDone="isPostDone" :currentPlaceType="currentPlaceType"/>
          </el-col>
          <el-col :span="4" style="border-left: 1px solid #e7e7e7; height: 400px;">
            <Assets/>
          </el-col>
        </el-row>
      </el-col>
    </el-row>
    <vue-element-loading
        :active="loading"
        spinner="bar-fade-scale"
        color="#07F0FF"
        size="64"
        :is-full-screen="false"
      />
    <DialogF v-model="isBindOpen" v-if="isBindOpen" :width="360">
      <!-- management card -->
      <template slot="header">
        <div>{{ $t('future.开通合约账户') }}</div>
      </template>
      <template slot="content">
        <div class="asset-info">
          {{ $t('future.open.t1') }}
          <p> {{ $t('future.open.t2') }}</p>
          <p>{{ $t('future.open.t3') }} <a href="http://" target="_blank" rel="noopener noreferrer">{{ $t('future.open.t4') }}</a><a href="http://" target="_blank" rel="noopener noreferrer">{{ $t('future.open.t5') }}</a>{{ $t('future.open.t9') }}<a href="http://" target="_blank" rel="noopener noreferrer">{{ $t('future.open.t6') }}</a>{{ $t('future.open.t7') }} </p>
        </div>
      </template>
      <template slot="footer">
        <el-button type="info" class="large" plain disabled v-if="count!=0" >{{ $t('future.open.t8') }}（{{count}}s）</el-button>
        <el-button type="primary" class="large" @click="openBind" v-else>{{ $t('future.open.t8') }}</el-button>
      </template>
    </DialogF>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
// 弹窗
import DialogF from '@/components/dialog/futures';
import VueElementLoading from "vue-element-loading";
import {sendWebsocket, closeWebsocket,initSocket} from "@/lib/utils/socketInit.js";//找到封装的socket.js文件
import { GlobalHeader } from "@/components"; //头部
import Intro from './components/intro'; //简介
import Account from './components/account';//委托面板
import Depth from './components/depth';//深度
import BTDUexCharts from './components/BTDUexCharts';//图表
import Latest from './components/latest';//最新成交
import Order from './components/order';//最新成交
import Assets from './components/assets';//资产
export default {
  name:"futures",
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
  computed:{
    ...mapGetters(["userInfo", "hasLogin"])
  },
  data() {
    return {
      newPrice:0,//设置价格
      isBindOpen:false,
      tabIndex:0,
      symbol:'BTC/USDT',
      symbolData:{},
      depthRes:{},
      latestRes:{},
      tickerRes:{},
      klineRes:{},
      loading:false,
      timer:null,
      assetsData:{},
      count:5,
      isPostDone:false,
      socketSymbol:false,
      timeKey:'15min',
      currentPlaceType: {
        placeType: 1,
        label: "合约价值",
        mount: 0
      } //当前选择的下单类型和可开仓数量
    }
  },
  created () {
    // 获取用户资产
    if(this.hasLogin){
      this.getAssetInfo();
      this.getAssetInfoData();
    }
    let symbol = this.$route.params.symbol||'BTCUSDT';
    this.symbol = symbol.replace(/USDT/g,"/USDT").toUpperCase();
    // this.requstWs(this.symbol)
    this.timeKey = localStorage.getItem('timeKey')||'15min'
  },
  beforeDestroy() {
    // 页面销毁时关闭ws。因为有可能ws连接接收数据尚未完成，用户就跳转了页面
    // 在需要主动关闭ws的地方都可以调用该方法
    closeWebsocket()
  },
  methods: {
    onEditorFocus(i){
      console.log(i)
      this.activeItem = i
    },
    moveEvent(){},
    movedEvent(){},
    layoutUpdatedEvent(){

    },
    callbackSumbit(){
      this.getAssetInfoData();
      this.getAssetInfo();
      this.isPostDone = true;
      this.$nextTick(() => {
        this.isPostDone = false;
      })
      console.log('下单触发事件')
    },
    handlePlaceTypeChange(placeTypeInfo) {
      // 处理来自Account组件的下单类型变化
      this.currentPlaceType = placeTypeInfo;
    },
    setPriceTo(price){
      //点击深度列表价格填充到下单form
      this.newPrice = Number(price);
    },
    timeFn() {
      this.timer=setInterval(()=>{
          // 创建定时器
          if(this.count===0){
              // 关闭定时器
              clearInterval(this.timer)
              this.timer=null

          }else{
              this.count--
          }
      },1000)
    },
    async openBind(){
      let {data} = await this.$Server.post("/uswap/bind/open", { showErr: true });
      if(data.code == 200){
        this.$message.success("开通成功");
        this.isBindOpen =false;
      }
    },
    async getAssetInfo(){
      // /uswap/api/assets
     let {data} = await this.$Server.post("/uswap/api/assets");
     if(data.code == 200){
      this.$store.commit("user/saveAssetsAll", data.data);
      if(data.data.isOpenSwap == false){
        this.isBindOpen = true;
        this.timeFn();
      }
     }
    },
    async getAssetInfoData(){
      // ​/uswap​/api​/
     let {data} = await this.$Server.post("/uswap/api/swapAvailableAsset");
     if(data.code == 200){
      this.assetsData = data.data;
      this.$store.commit("user/saveAssets", data.data);
     }
    
    },
    getSymbolData(data){
      this.symbolData = data;
      this.symbol = data.symbol;
      this.requstWs(data.symbol)
    },
    handleChangeTabs(val){
      this.tabIndex = val
    },
    wsMessage(data) {
      this.loading = false;
      if(data.channel == 'market_depth'){
        this.depthRes = data;
      }
      if(data.channel == 'market_auto_trade'){
        this.latestRes = data.data;
      }
      if(data.channel == 'market_ticker'){
        this.tickerRes = data.data;
        localStorage.setItem("ticker", JSON.stringify(data.data));
        this.$store.commit("user/saveTicker", data.data);
        this.socketSymbol = data.data.symbol
      }
      if(data.channel == 'market_kline'){
        this.klineRes = data.data;
      }
    },
    // ws连接失败，组件要执行的代码
    wsError() {
      // 比如取消页面的loading
      this.loading = false;
    },
    unWebsockt(key,timeKey){
      let obj = {
          "op": "unSubscribe",
          "args": [
            {
              "channel": "depth",
              "instId": key
            },
            {
              "channel": "auto_trade",
              "instId": key,
              "pageSize":"31"
            },
            {
              "channel": "ticker",
              "instId": key
            },
            {
              "channel": "k_line",
              "instId": key,
              "period": timeKey?timeKey:this.timeKey
            }]
      }
      setTimeout(() => {
        sendWebsocket(obj);
      }, 0);
    },
    requstWs(key,timeKey) {
      this.loading = true;
      let obj = {};
      // 防止用户多次连续点击发起请求，所以要先关闭上次的ws请求。
      // 跟后端协商，需要什么参数数据给后台
      // 传送的数据
      if(this.socketSymbol){
        //先取消订阅
       this.unWebsockt(this.socketSymbol,timeKey)
      }
      let _that =this;
      obj = {
        "op": "subscribe",
        "args": [
          {
            "channel": "depth",
            "instId": key
          },
          {
            "channel": "auto_trade",
            "instId": key,
            "pageSize":"31"
          },
          {
            "channel": "ticker",
            "instId": key
          },
          {
            "channel": "k_line",
            "instId": key,
            "period": timeKey?timeKey:this.timeKey
          }]
      }
      setTimeout(() => {
        sendWebsocket(obj, _that.wsMessage, _that.wsError);
      }, 100);
      
      // 发起ws请求

    },
    timeChange(val){
      this.requstWs(this.symbol,val)
    }
  },
  mounted () {
    // initSocket('ws://39.108.4.249:8088/market/ws/info')
  },
  watch: {
  }
}
</script>

<style lang="less" scoped>
.asset-info{
  font-size:14px;
  color:#1C1C1E;
  line-height: 20px;
  p{
    margin-bottom:16px;
  }
  a{
    color:var(--font-primary-color);
  }
}
.trade{
  background: #f4f6f8;
  height: calc(100vh - 10px);
  width: 100%;
}

  .trade-layout{
    background: #fff;
   min-height: 1040px;
  }
</style>
<style lang="less">
.vue-grid-item{
  background: #fff;
  overflow: visible;
}
.trade-title{
  height: 39px;
  line-height: 39px;
  padding: 0 16px;
  margin-bottom: 8px;
  font-weight: 500;
  font-size:14px;
}
.tabs-head{
  padding:12px 16px;
  margin-bottom:4px;
  span{
    cursor: pointer;
    margin-right:20px;
    color: #5E697B;
    font-size:14px;
    line-height: 20px;
    font-weight: 500;
    display: inline-block;
    &.active{
      color: #1c1c1c;
    }
  }
}
</style>