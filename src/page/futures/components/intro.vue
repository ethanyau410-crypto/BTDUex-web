<template>
  <div class="trade-intro">
    <div class="title">
      <h1 @click="openList">
        <div class="names">
          <img :src="coinInfo.icon ? coinInfo.icon : ''" /><span>{{
            symbol
          }}</span
          ><i class="el-icon-caret-bottom"></i>
        </div>
        <p>{{ $t("future.永续") }}</p>
      </h1>
      <div :class="tickerRes.range >= 0 ? 'price up' : 'price down'">
        {{ depthPrice.markPrice | padDecimal(coinInfo.priceDecimals)
        }}<span>{{ tickerRes.range ? tickerRes.range : "--" }}%</span>
      </div>
    </div>
    <div
      :class="listIsopen ? 'coin-list active' : 'coin-list'"
      v-on:mouseleave="listIsopen = false"
    >
      <div class="coin-list-tabs">
        <span
          :class="tabIndex == 0 ? 'active' : ''"
          @click="handleChangeTabs('0')"
          >{{ $t("future.favorites") }}</span
        >
        <span
          :class="tabIndex == 1 ? 'active' : ''"
          @click="handleChangeTabs('1')"
          >USDT{{ $t("future.永续") }}</span
        >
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
      <CoinList
        :tableData="filteredCoinListData"
        :dataType="dataType"
        @handleChangeMark="symbolChange"
      />
    </div>
    <div class="scrollInner" ref="scrollInner" style="position: relative;">
      <ul>
        <VueHorizontal :displacement="0.5" :button-between="false">
          <template v-slot:btn-prev>
            <i class="el-icon-arrow-left"></i>
          </template>

          <template v-slot:btn-next>
            <i class="el-icon-arrow-right"></i>
          </template>
          <li>
            {{ $t("future.指数价") }}
            <p>{{ depthPrice.index | padDecimal(coinInfo.priceDecimals) }}</p>
          </li>
          <li>
            {{ $t("future.24hHigh") }}
            <p>{{ tickerRes.high24h | padDecimal(coinInfo.priceDecimals) }}</p>
          </li>
          <li>
            {{ $t("future.24hLow") }}
            <p>{{ tickerRes.low24h | padDecimal(coinInfo.priceDecimals) }}</p>
          </li>
          <li>
            {{ $t("future.成交额") }}(USDT)
            <p>{{ tickerRes.vol24h | formatFiatNumber }}</p>
          </li>
          <li>
            {{ $t("future.FundingRate") }} / {{ $t("future.倒计时") }}
            <p>
              <span :class="rateData.fundingRate > 0 ? 'up' : 'down'"
                >{{ rateData.fundingRate ? rateData.fundingRate : "--" }}%</span
              >
              / {{ rateData.countdown | timeFormat }}
            </p>
          </li>
        </VueHorizontal>
      </ul>
    </div>
  </div>
</template>

<script>
import VueHorizontal from "vue-horizontal";
import myUtils from "@/lib/utils/myutils.js";
// 时间格式化
import { getTime } from "@/lib/utils/date";
import CoinList from "./coinList";
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from "vue-awesome-swiper";
// Import Swiper styles
// import "swiper/css/swiper.css";
export default {
  name: "trade-intro",
  props: {
    tickerRes: {
      type: Object,
      default: () => ({})
    },
    depthPrice: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      swiperOptions: {
        initialSlide: 1,
        slidesPerView: "auto",
        slidesPerGroup: 4,
        slidesPerViewFit: true,
        loop: false,
        autoplay: false, // 是否自动播放
        resizeReInit: true,
        slidesPerViewFit: true
      },
      dataType: "1",
      clientWidth: null,
      coinListData: [],
      originalCoinListData: [], // 原始数据，用于搜索
      filteredCoinListData: [], // 过滤后的数据
      searchKeyword: '', // 搜索关键词
      dataList: [],
      scrollW: 0,
      scrollVal: 20,
      coinInfo: {
        symbol: null,
        range: null,
        markPrice: null,
        price: null,
        high24h: null,
        low24h: null,
        vol24h: null
      },
      tabIndex: 1,
      symbol: "BTC/USDT",
      ispost: false,
      listIsopen: false,
      rateData: {}, //资金费率
      timer: null, //定时器
      symbolListTimer: null, //合约列表定时器
      symbolList: []
    };
  },
  components: {
    CoinList,
    // Swiper,
    // SwiperSlide,
    VueHorizontal
  },
  created() {
    this.getCoinList();
    let isHasCoinInfo = localStorage.getItem("coinInfo");
    if (isHasCoinInfo) {
      this.coinInfo = JSON.parse(isHasCoinInfo);
    }
    let symbol = this.$route.params.symbol || "BTCUSDT";
    this.symbol = symbol.replace(/USDT/g, "/USDT").toUpperCase();
    this.getCoinInfo(this.symbol);
  },
  beforeDestroy() {
    clearInterval(this.symbolListTimer);
  },
  mounted() {
    // this.swiper.slideTo(0, 0, false);
    let _that = this;
    document.addEventListener("visibilitychange", function() {
      if (document.visibilityState === "hidden") {
        console.log("hidden页面不可见");
      }
      if (document.visibilityState === "visible") {
        console.log("页面可见-重新请求数据、ws等");
        let symbol = _that.$route.params.symbol || "BTCUSDT";
        symbol = symbol.replace(/USDT/g, "/USDT").toUpperCase();
        _that.getCoinInfo(symbol);
      }
    });
    // this.clientWidth = document.body.clientWidth

    // window.addEventListener('resize', () => {
    //   let screenWidth = document.body.clientWidth
    //   let dWidth = this.$refs.scrollInner.clientWidth
    //   this.scrollW = (580-dWidth)>0?(580-dWidth):0;
    //       _that.clientWidth = screenWidth
    //       if(screenWidth>1400){
    //         _that.scrollVal = 20
    //       }

    // })
  },
  methods: {
    scrollChange(type) {
      if (type == "left") {
        this.scrollVal = 20;
      } else {
        this.scrollVal = ~this.scrollW;
      }
    },
    debounceClick: myUtils.debounce(function(data) {
      this.addList(data);
    }, 1000),
    openList() {
      this.listIsopen = !this.listIsopen;
    },
    closeList() {
      this.listIsopen = false;
    },
    handleChangeTabs(val) {
      this.tabIndex = val;
      this.dataType = val;
      this.searchKeyword = '';
      if (val == "1") {
        this.getCoinList();
      } else {
        this.getCoinListSelf();
      }
    },
    symbolTimeFn() {
      let _that = this;
      _that.symbolListTimer = setInterval(() => {
        // 倒计时结束后需要执行的操作
        _that.getTickerLists();
      }, 1000);
    },
    timeFn() {
      this.timer = setInterval(() => {
        if (this.rateData.countdown > 0) {
          this.rateData.countdown--;
        } else {
          clearInterval(this.timer);
          // 倒计时结束后需要执行的操作
          this.fundingRate(this.symbol);
        }
      }, 1000);
    },
    async fundingRate(symbol) {
      // 资金费率
      let { data } = await this.$Server.get("/uswap/api/fundingRate", {
        symbol: symbol
      });
      this.rateData = data.data;
      this.timeFn();
    },
    symbolChange(data, type) {
      if (type == 1) {
        this.debounceClick(data);
      } else {
        let symbol = data.symbol;

        this.getCoinInfo(data.symbol);
        this.$router.push({
          name: "futures",
          params: { symbol: symbol.replace(/\//g, '') }
        });
        this.listIsopen = false;
      }
    },
    async getCoinInfo(symbol) {
      let { data } = await this.$Server.get("/uswap/api/contractInfo", {
        symbols: symbol
      });
      if (data.code == 200) {
        if(data.data.isShow&&data.data.isShow == 0){
          this.$route.push({params:{ symbol:'BTCUSDT'}})
        }
        this.coinInfo = data.data;
        //持久化存储
        localStorage.setItem("coinInfo", JSON.stringify(data.data));
        this.$store.commit("user/saveCoinInfo", data.data);
        this.$emit("setSymbolData", data.data);
        this.fundingRate(symbol);
        clearInterval(this.timer); //倒计时重置
      } else {
        this.getCoinList("load");
      }
    },
    checkSymbol(symbollist) {
      let symbol = this.$route.params.symbol || "BTCUSDT";
      symbol = symbol.replace(/USDT/g, "/USDT").toUpperCase();
      let isSymbol = symbollist.includes(symbol);
      if (isSymbol) {
        console.log("symbol", symbol);
        this.getCoinInfo(symbol);
        this.symbol = symbol;
      } else {
        this.getCoinInfo("BTC/USDT");
        this.$router.push({
          params: { symbol: "BTCUSDT" }
        });
      }
    },
    getCoinList(type) {
      let that = this;
      that.$Server.get("/uswap/api/contractList").then(res => {
        if (res.data.code == 200) {
          that.coinListData = res.data.data;
          that.originalCoinListData = [...res.data.data]; // 保存原始数据
          that.filteredCoinListData = [...res.data.data]; // 初始化过滤数据
          let symbolList = [];
          that.coinListData.map(item => {
            symbolList.push(item.symbol);
            item.indexPrice = parseFloat(item.indexPrice); //转换数字类型
            item.upRate = parseFloat(item.upRate); //转换数字类型
          });
          that.symbolList = symbolList;
          that.$store.commit("user/saveCoinList", symbolList);
          if (type) {
            that.checkSymbol(symbolList);
          }
        }
      });
    },
    // /uswap​/market​/ticketLists
    objInit(oData, nData) {
      let newData = [];
      oData.map(itemO => {
        nData.map(itemN => {
          if (itemO.symbol == itemN.symbol) {
            itemO.indexPrice = parseFloat(itemN.last);
            itemO.upRate = Number(itemN.change);
            itemN.vol = parseFloat(itemN.vol);
            newData.push(Object.assign({}, itemO, itemN));
          }
        });
      });
      return newData;
    },
    getTickerLists() {
      this.$Server.get("/uswap/market/ticketLists").then(res => {
        if (res.data.code == 200) {
          let symbolList = res.data.data.tickers;
          this.coinListData = this.objInit(this.coinListData, symbolList);
          this.originalCoinListData = [...this.coinListData]; // 始终更新原始数据以保持实时性
          // 只有在没有搜索时才更新过滤数据，避免覆盖搜索结果
          if (!this.searchKeyword.trim()) {
            this.filteredCoinListData = [...this.coinListData];
          } else {
            // 如果正在搜索，重新执行搜索以应用最新数据
            this.filterCoinList();
          }
        }
      });
    },
    getCoinListSelf() {
      let that = this;
      that.$Server.get("/uswap/api/selfSwap").then(res => {
        that.coinListData = res.data.data;
        that.originalCoinListData = [...res.data.data]; // 保存原始数据
        that.filteredCoinListData = [...res.data.data]; // 初始化过滤数据
      });
    },
    async addList(coindata) {
      let params = {
        swapId: coindata.swapId
      };
      if (coindata.isSelf == true) {
        const { data } = await this.$Server.post(
          "/uswap/api/cancelSelfSwap",
          params
        );
        if (data.code == 200) {
          this.$notify({
            title: this.$t("future.取消成功"),
            type: "success",
            position: "top-left"
          });
          if (this.tabIndex == 0) {
            this.getCoinListSelf();
          } else {
            this.getCoinList();
          }
        }
      } else {
        const { data } = await this.$Server.post(
          "/uswap/api/setSelfSwap",
          params
        );
        if (data.code == 200) {
          this.$notify({
            title: this.$t("future.添加成功"),
            type: "success",
            position: "top-left"
          });
          if (this.tabIndex == 0) {
            this.getCoinListSelf();
          } else {
            this.getCoinList();
          }
        }
      }
    },
    filterCoinList() {
      if (!this.searchKeyword.trim()) {
        this.filteredCoinListData = [...this.originalCoinListData];
        return;
      }
      
      const keyword = this.searchKeyword.toLowerCase().trim();
      this.filteredCoinListData = this.originalCoinListData.filter(item => {
        const symbol = (item.symbol || '').toLowerCase();
        return symbol.includes(keyword);
      });
    }
  },
  watch: {
    tickerRes: {
      deep: true,
      handler: function(n, o) {
        if (n) {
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
    // depthPrice: {
    //   deep:true,
    //   handler: function(n,o){
    //     if(n){
    //       this.coinInfo.markPrice = n.data.markPrice;
    //       this.coinInfo.price = n.data.index;
    //     }
    //   }
    // },
    listIsopen: {
      handler: function(n) {
        if (n == true) {
          this.symbolTimeFn();
        } else {
          clearInterval(this.symbolListTimer);
        }
      }
    }
  },
  filters: {
    timeFormat(value) {
      if (value) {
        let newtime = getTime(value);
        return newtime;
      } else {
        return "--";
      }
    },
    dataFormat(val) {
      if (val) {
        return val;
      } else {
        return "--";
      }
    }
  },
  computed: {
    swiper() {
      // return this.$refs.mySwiper.$swiper;
    }
  }
};
</script>
<style>
.swiper-wrapper {
  display: flex;
  width: 530px;
  align-items: center;
}
.slide {
  padding-right: 25px;
  padding-top: 5px;
}
</style>
<style lang="less" scoped>
.scrollInner {
  position: relative;
  overflow: hidden;
  height: 36px;
  flex: 1;
  margin-left: 20px;
  // max-width: 680px;
  &:hover {
    .scrollBtn {
      display: block;
    }
  }
  .scrollBtn {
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
  .scrollBtn.leftBtn {
    left: 0px;
  }
  .scrollBtn.rightBtn {
    right: 0;
  }
  ul {
    // position: absolute;
    // left: 0;
    // top: 0;
    // max-width: 580px;
    transition: transform 0.5s ease 0.5s;
    li {
      display: inline-block;
      margin-right: 36px;
      line-height: 18px;
      color: var(--font-default-color);
      white-space: nowrap;
      &:last-child {
        margin-right: 0;
      }
      p {
        color: var(--font-dark-black);
      }
    }
  }
}

.trade-intro {
  position: relative;
  z-index: 100;
  display: inline-flex;
  justify-content: left;
  align-items: center;
  padding: 0 16px;
  color: var(--font-dark-black);
  h1 {
    font-size: 20px;
    font-weight: 500;
    cursor: pointer;
    .names {
      display: flex;
      justify-content: space-between;
      align-items: center;
      line-height: 24px;
    }
    span {
      display: inline-block;
      position: relative;
      top: 1px;
    }
    p {
      font-size: 12px;
      padding-left: 32px;
    }
  }
  .title {
    display: inline-flex;
    align-items: center;
    position: relative;
    // min-width: 300px;
    img {
      width: 24px;
      height: 24px;
      margin-right: 8px;
    }
    .price {
      margin-left: 20px;
      font-size: 20px;
      line-height: 26px;
      span {
        display: block;
        font-size: 12px;
        line-height: 15px;
      }
    }
    &:hover {
      .coin-list {
        display: block;
      }
    }
  }
}
.up {
  color: var(--up-color);
}
.down {
  color: var(--down-color);
}
.coin-list-tabs {
  padding: 12px 16px;

  span {
    margin-right: 20px;
    font-size: 14px;
    line-height: 20px;
    color: var(--font-default-color);
    font-weight: 500;
    cursor: pointer;
    &.active {
      color: var(--font-dark-black);
    }
  }
}
.coin-list {
  position: absolute;
  z-index: 2;
  left: 16px;
  top: 46px;
  width: 484px;
  overflow: hidden;
  border-radius: 6px;
  background: var(--modal-background);
  box-shadow: var(--box-shadow-light);
  display: none;
  padding-bottom: 20px;
  &.active {
    display: block;
    border-radius: 12px;
    border: none !important;
  }
}
.fa-style {
  .coin-list {
    right: 16px;
    left: auto;
  }
  .scrollInner {
    margin-left: 0;
  }
  .scrollInner ul {
    width: auto;
    margin-right: 20px;
  }
  .coin-list-tabs span {
    margin-right: 0;
    margin-left: 20px;
  }
  .trade-intro .title img {
    margin-left: 8px;
    margin-right: 0;
  }
  .trade-intro .title .price {
    margin-left: 0;
    margin-right: 20px;
  }
  .trade-intro .title .price span {
    direction: ltr;
    text-align: right;
  }
  .scrollInner ul li {
    margin-right: 36px;
    margin-left: 0;
    &:first-child {
      margin-right: 0;
    }
  }
  .v-hl-responsive > * {
    margin-right: 0px !important;
    margin-left: 36px !important;
  }
  .trade-intro {
    justify-content: right;
  }
  .scrollInner {
    max-width: none;
  }
  .trade-intro h1 p {
    padding-left: 0;
    padding-right: 32px;
  }
}
.v-hl-responsive > * {
  margin-right: 0px !important;
}

.btn-left,
.btn-right {
  padding: 6px;
  height: 100%;
}

.btn-left {
  background: linear-gradient(to left, transparent 0, var(--background-color) 50%, var(--background-color));
}

.btn-right {
  background: linear-gradient(to right, transparent 0, var(--background-color) 50%, var(--background-color));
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
@media (max-width: 1700px) {
  .scrollInner {
    max-width: 720px;
  }
}
@media (max-width: 1600px) {
  .scrollInner {
    max-width: 640px;
  }
}
@media (max-width: 1500px) {
  .scrollInner {
    max-width: 560px;
  }
}
</style>
