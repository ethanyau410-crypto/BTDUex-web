<template>
  <div class="trade-intro">
   <div class="title">
    <div class="title-hover-area">
      <h1 class="title-icon">
        <span @mouseenter="handleMouseEnter" @mouseleave="handleMouseLeave">
          {{ $route.params.symbol.replace(/USDT/g,"/USDT") }}
          <transition name="el-zoom-in-top">
              <div ref="targetArea" v-show="modalShow" class="title-detail-modal" v-loading="modalLoading">
              <div class="modal-title">{{detailInfo ? detailInfo.coinName : ''}}</div>
              <div class="modal-row">
                <div class="modal-lable">{{ $t('introduction.t1') }}</div>
                <div class="modal-value">{{ detailInfo ? momentFn(detailInfo.issuingDate) : '' }}</div>
              </div>
              <div class="modal-row">
                <div class="modal-lable">{{ $t('introduction.t2') }}</div>
                <div class="modal-value">{{ detailInfo ? detailInfo.totalIssuance : '' }}</div>
              </div>
              <div class="modal-row">
                <div class="modal-lable">{{ $t('introduction.t3') }}</div>
                <div class="modal-value">{{ detailInfo ? detailInfo.totalCirculation : '' }}</div>
              </div>
              <div class="modal-row">
                <div class="modal-lable">{{ $t('introduction.t4') }}</div>
              </div>
              <div class="modal-row">
                <div class="modal-lable">{{ $t('pageContent.spot.blockQuery') }}</div>
                <div class="modal-value modal-value-primary">{{ detailInfo ? detailInfo.officialWebsite : '' }}</div>
              </div>
              <!-- <div class="modal-row">
                <div class="modal-lable">{{ $t('introduction.t5') }}</div>
                <div class="modal-value modal-link" @click="toblockQuery(detailInfo)">{{ detailInfo ? detailInfo.blockQuery : '' }}</div>
              </div> -->
              <div class="modal-title">{{ $t('introduction.t6') }}</div>
              <div class="modal-text">{{detailInfo ? detailInfo.introduction : ''}}</div>
            </div>
          </transition>
        </span>
        <i @click="openList" class="el-icon-caret-bottom"></i></h1>
    </div>
    <!-- <div :class="tickerRes.range>=0?'price up':'price down'">{{tickerRes.price|padDecimal(coinInfo.pricePrecision)}}<span>{{tickerRes.range?tickerRes.range:'--'}}%</span></div> -->
    <div :class="tickerRes.range>=0?'price up':'price down'">{{ currentKlinePrice }}<span>{{tickerRes.range?tickerRes.range:'--'}}%</span></div>
  </div>
   <div :class="listIsopen?'coin-list active':'coin-list'" v-on:mouseleave="listIsopen = false">
      <div class="coin-list-tabs">
        <span :class="tabIndex==0?'active':''" @click="handleChangeTabs('0')">{{ $t('spot.自选') }}</span>
        <span :class="tabIndex==1?'active':''" @click="handleChangeTabs('1')">{{ $t('spot.现货') }}</span>
      </div>
      <div class="search-container">
        <i class="el-icon-search search-icon"></i>
        <input 
          type="text" 
          v-model="searchKeyword"
          @input="filterCoinList"
          class="search-input"
        />
      </div>
      <CoinList :tableData="filteredCoinListData" :dataType="dataType" @handleChangeMark="symbolChange"/>
    </div>
    <div class="scrollInner" ref="scrollInner" style="position: relative;">
      <ul v-bind:style="{ transform: 'translateX(' + scrollVal + 'px)' }">
        
        <li>
          {{ $t('spot.24hHigh') }}
          <p>{{ tickerRes.high24h|padDecimal(coinInfo.pricePrecision)}}</p>
        </li>
        <li>
          {{ $t('spot.24hLow') }}
          <p>{{ tickerRes.low24h|padDecimal(coinInfo.pricePrecision)}}</p>
        </li>
        <li>
          {{ $t('spot.成交量') }}({{coinInfo.coinName}})
          <p>{{ tickerRes.vol24h|padDecimal(coinInfo.pricePrecision)}}</p>
        </li>
        <li>
          {{ $t('spot.成交额') }}({{coinInfo.payCoinName}})
          <p>{{ tickerRes.volume|formatFiatNumber}}</p>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import myUtils from "@/lib/utils/myutils.js";
// 时间格式化
import {getTime} from '@/lib/utils/date'
import CoinList from './coinList'
import { Swiper, SwiperSlide } from "vue-awesome-swiper";
import moment from "moment";
import {isValidTimestamp} from "@/lib/utils/timestampValidator";
export default {
  name:'trade-intro',
  props: {
    tickerRes:{
      type:Object,
      default: () => ({})
    },
    coinListRes:{
      default: () => ([])
    },
    klineData:{
      type:Object
    }
  },
  data() {
    return {
      swiperOptions:{
        initialSlide:1,
        slidesPerView: "auto",
        slidesPerGroup : 4,
        slidesPerViewFit:true,
        loop: false,
        autoplay: false, // 是否自动播放
        resizeReInit : true,
        slidesPerViewFit:true,

      },
      dataType:'1',
      clientWidth:null,
      coinListData:[],
      originalCoinListData:[], // 原始数据，用于搜索
      filteredCoinListData:[], // 过滤后的数据
      searchKeyword:'', // 搜索关键词
      dataList:[],
      scrollW:0,
      scrollVal:20,
      coinInfo:{
        symbol:null,
        range:null,
        markPrice:null,
        price:null,
        high24h:null,
        low24h:null,
        vol24h:null
      },
      tabIndex:1,
      symbol:'BTC/USDT',
      ispost:false,
      listIsopen: false,
      symbolList:[],
      modalShow: false,
      detailInfo: null,
      modalLoading: false,
      timer: null,
      currentKlinePrice: null
    }
  },
  components: {
    CoinList,
    Swiper,
    SwiperSlide
  },
  created () {
    this.getCoinList();
    let isHasCoinInfo = localStorage.getItem("coinInfo");
    if (isHasCoinInfo) {
      this.coinInfo = JSON.parse(isHasCoinInfo);
    }
    let symbol = this.$route.params.symbol||'BTCUSDT';
    symbol = symbol.replace(/USDT/g,"/USDT").toUpperCase();
    this.getCoinInfo(symbol);
    
  },
  beforeDestroy() {
    // 清理定时器
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  },
  mounted () {
    // this.swiper.slideTo(0, 0, false);
    let _that = this;
    document.addEventListener('visibilitychange',function(){
      if(document.visibilityState==='hidden'){
        console.log("hidden页面不可见");
      }
      if(document.visibilityState==='visible'){
        console.log("页面可见-重新请求数据、ws等");
        let symbol = _that.$route.params.symbol||'BTCUSDT';
          symbol = symbol.replace(/USDT/g,"/USDT").toUpperCase();
          _that.getCoinInfo(symbol)
      }
    })
  },
  methods: {
    scrollChange(type){
      if(type == 'left'){
        this.scrollVal = 20
      }else{
        this.scrollVal = ~this.scrollW
      }
    },
    debounceClick:myUtils.debounce(function(data) {
      this.addList(data)
    },1000),
    openList(){
      this.listIsopen = !this.listIsopen;
    },
    closeList(){
      this.listIsopen = false;
    },
    handleChangeTabs(val){
      this.tabIndex = val;
      this.dataType = val;
      this.searchKeyword = '';
      if(val == '1'){
        this.getCoinList();
      }else{
        this.getCoinListSelf();
      }
    },
    symbolChange(data,type){
      if(type == 1){
        this.debounceClick(data)
      }else{
        let symbol = data.tradeName||data.symbolName;
        this.getCoinInfo(symbol);
        localStorage.setItem("historySpotCoinInfo", symbol.replace(/\//g, ''));
        this.$router.push({
          name: 'spots',
          params: { symbol: symbol.replace(/\//g, '') },
        })
        this.listIsopen = false;
      }
    },
    async getCoinInfo(symbol){
     let {data} = await this.$Server.get("/spot/coinTradeInfo/detail",{symbol:symbol})
     if(data.code == 200){
      this.coinInfo = data.data;
      if(data.data.isShow&&data.data.isShow == 0){
        this.$route.push({params:{ symbol:'BTCUSDT'}})
      }
      //持久化存储  
      localStorage.setItem("coinInfo", JSON.stringify(data.data));
      this.$store.commit("user/saveCoinInfo", data.data);
      this.$emit("setSymbolData",data.data);
     }else{ 
      // this.getCoinList('load')
     }
    
    },
    checkSymbol(symbollist){
      let symbol = this.$route.params.symbol||'BTCUSDT';
      symbol = symbol.replace(/USDT/g,"/USDT").toUpperCase()
      let isSymbol = symbollist.includes(symbol);
      if(isSymbol){
        this.getCoinInfo(symbol)
        this.symbol = symbol
      }else{
        this.getCoinInfo('BTC/USDT');
        this.$router.push({
          params: { symbol:'BTCUSDT'},
        })
      }
    },
    getCoinList(type){
      let that = this;
      that.$Server.get("/spot/coinTradeInfo/list").then(res => {
        console.log('现货列表',res.data)
        if(res.data.code == 200){
          that.coinListData = res.data.data;
          that.originalCoinListData = [...res.data.data]; // 保存原始数据
          that.filteredCoinListData = [...res.data.data]; // 初始化过滤数据
          localStorage.setItem("coinList", JSON.stringify(res.data.data));

          let symbolList = []
          that.coinListData.map(item=>{
            symbolList.push(item.tradeName)
          })
          that.symbolList = symbolList;
          that.$store.commit('user/saveCoinList',symbolList)
          if(type&&res.data.data.length){
            that.checkSymbol(symbolList)
          }
        }
      });
    },
    // /uswap​/market​/ticketLists
    objInit(oData,nData){
      let newData = [];
      oData.map(itemO=>{
        nData.map(itemN=>{
          if(itemO.symbol == itemN.symbol){
            itemO.indexPrice = parseFloat(itemN.last)
            itemO.upRate = Number(itemN.change)
            itemN.vol = parseFloat(itemN.vol)
            newData.push(Object.assign({},itemO,itemN))
          }
        })
      })
      return newData;
    },
    // getTickerLists(){
    //   this.$Server.get("/uswap/market/ticketLists").then(res => {
    //     if(res.data.code == 200){
    //       let symbolList = res.data.data.tickers;
    //       this.coinListData = this.objInit(this.coinListData,symbolList);
    //     }
    //   });
    // },
    getCoinListSelf(){
      let that = this;
      that.$Server.get("/spot/trade/selfSwap").then(res => {
        localStorage.setItem("coinList", JSON.stringify(res.data.data));
        that.coinListData = res.data.data;
        that.originalCoinListData = [...res.data.data]; // 保存原始数据
        that.filteredCoinListData = [...res.data.data]; // 初始化过滤数据
      });
    },
    async addList(coindata){
      console.log("swapId----",coindata)
      let params = {
          "swapId":coindata.id
        }
      if(coindata.isSelf == true){
        const { data } = await this.$Server.post('/spot/trade/cancelSelfSwap', params);
        if(data.code == 200){
          this.$notify({
            title: this.$t('spot.取消成功'),
            type: 'success',
            position: 'top-left'
          });
          if(this.tabIndex == 0){
            this.getCoinListSelf();
          }else{
            this.getCoinList();
          }
        }
      }else{
        const { data } = await this.$Server.post('/spot/trade/setSelfSwap', params);
        if(data.code == 200){
          this.$notify({
            title: this.$t('spot.添加成功'),
            type: 'success',
            position: 'top-left'
          });
          if(this.tabIndex == 0){
            this.getCoinListSelf();
          }else{
            this.getCoinList();
          }
        }

      }
     
      
    },
    handleMouseEnter() {
      this.modalShow = true
      this.modalLoading = true
      // 清除计时器
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      this.$Server.get("/ucenter/api/coin/introduction/detail", { coinName: this.coinInfo.coinName}).then(res => {
        console.log(res,'详情把')
        this.detailInfo = res.data.data
      }).finally(() => {
        this.modalLoading = false
      })
    },
    handleMouseLeave() {
      // 延迟200ms隐藏弹窗，给用户足够时间移动到弹窗上
      this.timer = setTimeout(() => {
        this.modalShow = false
        this.timer = null
      }, 200)
    },
    momentFn(val) {
      if (val) {
        return moment(val).format("yyyy-MM-DD");
      } else {
        return "";
      }
    },
    toblockQuery(row) {
      window.location.href = row.blockQuery
    },
    
    // 过滤币种列表
    filterCoinList() {
      if (!this.searchKeyword.trim()) {
        this.filteredCoinListData = [...this.originalCoinListData];
        return;
      }
      
      const keyword = this.searchKeyword.toLowerCase().trim();
      this.filteredCoinListData = this.originalCoinListData.filter(item => {
        const coinName = (item.coinName || '').toLowerCase();
        const tradeName = (item.tradeName || '').toLowerCase();
        return coinName.includes(keyword) || tradeName.includes(keyword);
      });
    },
  },
  watch: {
    tickerRes: {
      deep:true,
      handler: function(n,o){
        if(n){
          // this.coinInfo.symbol = n.symbol;
          this.coinInfo.range = n.range;
          this.coinInfo.markPrice = n.markPrice;
          this.coinInfo.price = n.price;
          this.coinInfo.high24h = n.high24h;
          this.coinInfo.low24h = n.low24h;
          this.coinInfo.vol24h = n.vol24h;
        }
      }
    },
    klineData:{
      deep:true,
      handler: function(n,o){
        if(!isValidTimestamp(n.date)) return false;
        let tickerBar = n.ticker
        if(!tickerBar.time) return false;
        if(n.ticker && n.ticker.close){
          this.currentKlinePrice = n.ticker.close
        }
      }
    },
    coinListRes: {
      deep:true,
      handler: function(n,o){
        let coinOld = localStorage.getItem("coinList");
        if(coinOld){
          coinOld = JSON.parse(coinOld)
          coinOld.map((itemA)=>{
            n.map(itemB=>{
              if(itemA.coinId == itemB.coinId){
                itemA.range = Number(itemB.range)
                itemA.price = Number(itemB.price)
                itemA.volume = Number(itemB.volume)
              }              
            })
          })
                  this.coinListData = coinOld
         this.originalCoinListData = [...coinOld] // 始终更新原始数据以保持实时性
         // 只有在没有搜索时才更新过滤数据，避免覆盖搜索结果
         if (!this.searchKeyword.trim()) {
           this.filteredCoinListData = [...coinOld]
         } else {
           // 如果正在搜索，重新执行搜索以应用最新数据
           this.filterCoinList()
         }
        }
      }
    }
  },
  filters: {
    timeFormat(value){
      if(value){
        let newtime = getTime(value)
        return newtime
      }else{
        return '--'
      }
    },
    dataFormat(val){
      if(val){
        return val
      }else{
        return '--'
      }
    }
  },
  computed: {
    swiper() {
      // return this.$refs.mySwiper.$swiper;
    }
  }
}

</script>
<style> 
.swiper-wrapper{
  display: flex;
  width: 530px;
  align-items: center;
}
.slide{
  padding-right: 25px;
  padding-top: 5px;
}
</style>
<style lang="less" scoped>
.scrollInner{
  position: relative;
  overflow: hidden;
  height: 36px;
  flex: 1;
  // width: 485px;
  // margin-left: 20px;
  &:hover{
    .scrollBtn{
      display: block;
    }
  }
  .scrollBtn{
    height: 36px;
    line-height: 36px;
    width: 20px;
    position: absolute;
    top: 50%;
    z-index: 2;
    transform: translateY(-50%);
    background: var(--background-hover-light);
    cursor: pointer;
    text-align: center;
  }
  .scrollBtn.leftBtn{
    left: 0px;
  }
  .scrollBtn.rightBtn{
    right: 0;
  
  }
  ul{
    position: absolute;
    left: 0;
    top: 0;
    width: 580px;
    transition: transform .5s ease .5s;
    li{
      display: inline-block;
      margin-right:36px;
      line-height: 18px;
      color: var(--font-default-color);
      white-space: nowrap; 
      p{color: var(--font-dark-black);}
    }
  }
}

.trade-intro{
  position:relative;
  z-index: 100;
  display: inline-flex;
  justify-content:left;
  align-items: center;
  padding:0 16px;
  color: var(--font-dark-black);
  h1{
    font-size: 20px;
    font-weight: 500;
    cursor: pointer;
    display: flex;
    justify-content:space-between;
    
  }
  .title{
    display: inline-flex;
    align-items: center;
    position:relative;
    // min-width: 300px;
    .title-hover-area {
      position: relative;
      display: inline-flex;
      align-items: center;
      .title-icon {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .title-detail-modal {
        width: 375px;
        height: 451px;
        font-size: 12px;
        color: var(--font-subtitle);
        position: absolute;
        top: 45px;
        left: 0;
        background-color: var(--background-secondary);
        box-shadow: var(--box-shadow-light);
        border-radius: 6px;
        box-sizing: border-box;
        padding: 22px 15px;
        z-index: 999;
      }
      .modal-title {
        font-size: 20px;
        color: var(--font-title);
        margin-bottom: 16px;
      }
      .modal-row {
        display: flex;
        height: 14px;
        line-height: 14px;
        justify-content: space-between;
        margin-bottom: 24px;
      }
      .modal-value {
        color: var(--font-title);
      }
      .modal-value-primary {
        color: var(--background-primary-color);
      }
      .modal-link {
        text-align: right;
        cursor: pointer;
        color: var(--primary-color);
        width: 220px;
        white-space: nowrap;      /* 禁止文本换行 */
        overflow: hidden;         /* 超出部分隐藏 */
        text-overflow: ellipsis;  /* 显示省略号 */
      }
      .modal-text {
        display: -webkit-box;      /* 必须 */
        -webkit-box-orient: vertical;  /* 必须 */
        line-clamp: 10;     /* 限制显示5行 */
        overflow: hidden;          /* 必须 */
        text-overflow: ellipsis;   /* 超出显示省略号 */
        // line-height: 1.5;          /* 根据实际行高调整 */
        max-height: 138px; 
      }
    }
    .price{
      margin-left: 20px;
      font-size: 20px;
      line-height: 26px;
      span{
        display: block;
        font-size:12px;
        line-height: 15px;
      }
    }
    img{
      width: 24px;
      height: 24px;
      margin-right:8px;
    }
    &:hover{
      .coin-list{
        display: block;
      }
    }
  }
  
}
.up{
  color:var(--up-color)
}
.down{
  color:var(--down-color)
}
.coin-list-tabs{
  padding:12px 16px;

  span{
    margin-right:20px;
    font-size:14px;
    line-height: 20px;
    color: var(--font-default-color);
    font-weight: 500;
    cursor: pointer;
    &.active{
      color: var(--font-dark-black);
    }
  }
}
.coin-list{
  position:absolute;
  z-index: 2;
  left:16px;
  top:46px;
  width: 484px;
  overflow: hidden;
  border-radius: 16px;
  background: var(--modal-background);
  box-shadow: var(--box-shadow-light);
  border: none !important;
  display: none;
  padding-bottom: 20px;
  &.active{
    display: block;
  }
}
.fa-style{
  .coin-list{
    right: 16px;
    left: auto;
  }
  .scrollInner{
    margin-left: 0;
  }
  .scrollInner ul{
    width: auto;
  }
  .coin-list-tabs span{
    margin-right: 0;
    margin-left: 20px;
  }
  .trade-intro .title img{
    margin-left: 8px;
    margin-right: 0;
  }
  .trade-intro .title .price{
    margin-left: 0;
    margin-right: 20px;
  }

  .scrollInner ul{
    left: auto;
    right: 40px;
  }
  .scrollInner ul li{
    margin-left: 36px;
    margin-right: 0;
    &:last-child{
      margin-left: 0;
    }
  }
}

// 搜索框样式
.search-container {
  width: 90%;
  padding: 0 16px 12px 16px;
  position: relative;
  
  
  .search-icon {
    position: absolute;
    left: 24px;
    top: 38%;
    transform: translateY(-50%);
    color: var(--font-subtitle);
    font-size: 14px;
    z-index: 1;
  }
  
  .search-input {
    width: 80%;
    height: 32px;
    padding: 0 12px 0 32px;
    border: 1px solid var(--background-input);
    border-radius: 4px;
    font-size: 12px;
    color: var(--font-dark-black);
    background-color: var(--background-input);
    transition: border-color 0.2s;
    border-radius: 20px;
    
    &:focus {
      outline: none;
      border-color: var(--primary-color);
      background-color: var(--background-color);
    }
    
    &::placeholder {
      color: var(--font-subtitle);
    }
  }
}
</style>