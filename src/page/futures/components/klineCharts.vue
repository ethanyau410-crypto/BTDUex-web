<template>
  <div class="kline-box-details">
    <div id="kline" ref="kline" class="chart-box" :style="
    !isfullpage?'height:520px':''
    "
    ></div>

    <div class="k-line-chart-menu-container indicator">
      <span>{{ $t('future.主图') }}</span>
      <button v-for="item in mainIndicators" :key="item" @click="setMainIndicator(item)" :class="dicatorsIndexM==item?'active':''">
        {{ item }}
      </button>
      <span>|</span>
      <span>{{ $t('future.副图') }}</span>
      <button
        v-for="item in subIndicators"
        :key="item"
        @click="setSubIndicator(item)"
        :class="dicatorsIndexS==item?'active':''"
      >
        {{ item }}
      </button>
    </div>
    <vue-element-loading
        :active="firstLoading"
        spinner="bar-fade-scale"
        color="#07F0FF"
        size="32"
        :is-full-screen="false"
        zIndex="99"
      />
  </div>

</template>

<script>
import VueElementLoading from "vue-element-loading";
import myUtils from "@/lib/utils/myutils.js";
import {config} from '@/lib/utils/klineConfig'
import { init,registerIndicator,registerOverlay} from 'klinecharts'
function getTooltipOptions(candleShowType, candleShowRule, indicatorShowRule) {
  return {
    candle: {
      tooltip: {
        showType: candleShowType,
        showRule: candleShowRule,
        custom: (data) => {
          const { prev, current } = data;
          const prevClose = prev.close?prev.close:current.open;
          const change = ((current.close - prevClose) / prevClose) * 100;
          return [
            { title: "open", value: current.open.toFixed(2) },
            { title: "close", value: current.close.toFixed(2) },
            {
              title: "Change: ",
              value: {
                text: `${change.toFixed(2)}%`,
                color: change < 0 ? "#EF5350" : "#26A69A",
              },
            },
          ];
        },
      },
    },
    indicator: {
      tooltip: {
        showRule: indicatorShowRule,
      },
    },
  };
}
const fruits = [
  "🍏",
  "🍎",
  "🍐",
  "🍊",
  "🍋",
  "🍌",
  "🍉",
  "🍇",
  "🍓",
  "🍈",
  "🍒",
  "🍑",
  "🍍",
  "🥥",
  "🥝",
  "🥭",
  "🥑",
  "🍏",
];

registerIndicator({
  name: "EMOJI",
  figures: [{ key: "emoji" }],
  calc: (kLineDataList) => {
    return kLineDataList.map((kLineData) => ({
      emoji: kLineData.close,
      text: fruits[Math.floor(Math.random() * 17)],
    }));
  },
  draw: ({ ctx, barSpace, visibleRange, indicator, xAxis, yAxis }) => {
    const { from, to } = visibleRange;
    ctx.font = `${barSpace.gapBar}px Helvetica Neue`;
    ctx.textAlign = "center";
    const result = indicator.result;
    for (let i = from; i < to; i++) {
      const data = result[i];
      const x = xAxis.convertToPixel(i);
      const y = yAxis.convertToPixel(data.emoji);
      ctx.fillText(data.text, x, y);
    }
    return false;
  },
});

registerOverlay({
  name: "circle",
  needDefaultPointFigure: true,
  needDefaultXAxisFigure: true,
  needDefaultYAxisFigure: true,
  totalStep: 3,
  createPointFigures: function ({ coordinates }) {
    if (coordinates.length === 2) {
      const xDis = Math.abs(coordinates[0].x - coordinates[1].x);
      const yDis = Math.abs(coordinates[0].y - coordinates[1].y);
      const radius = Math.sqrt(xDis * xDis + yDis * yDis);
      return {
        key: "circle",
        type: "circle",
        attrs: {
          ...coordinates[0],
          r: radius,
        },
        styles: {
          style: "stroke_fill",
        },
      };
    }
    return [];
  },
});

// 深度
export default {
  name:"klineCharts",
  props: {
    klineData:{
      type:Object,
      default: () => ({})
    },
    depthPriceData:{
      type:Object,
      default: () => ({})
    },
    symbolData:{
      type:Object,
      default: () => ({})
    },
    symbol:{
      type:String,
      default:"BTC/USDT"
    },
    timeKey:{
      type:String,
      default:"15min"
    },
    isfullpage:{
      type:Boolean,
      default: false
    },
    chartTypeIndex:{
      type:Object,
      default: () => ({})
    }
  },
  components: {
    VueElementLoading
  },
  data() {
    return {
      coninfo:{},
      oldData:[],
      newMsg:{
        amount:null,
        timestamp:null,
        open:null,
        high:null,
        low:null,
        volume:null,
        close:null,
      },
      loading:false,
      firstLoading:false,
      loadTimeFun:null,
      infoData:{},
      tablewidth:null,
      datalist:[],
      dataTabs:[{
        // label:this.$t('future.time.1分钟'),
        label:'1m',
        name:'1min'
      },{
        // label:this.$t('future.time.3分钟'),
        label:'3m',
        name:'3min'
      },{
        // label:this.$t('future.time.5分钟'),
        label:'5m',
        name:'5min'
      },{
        // label:this.$t('future.time.15分钟'),
        label:'15m',
        name:'15min'
      },{
        // label:this.$t('future.time.30分钟'),
        label:'30m',
        name:'30min'
      },{
        // label:this.$t('future.time.1小时'),
        label:'1h',
        name:'1h'
      },{
        // label:this.$t('future.time.4小时'),
        label:'4h',
        name:'4h'
      },{
        // label:this.$t('future.time.6小时'),
        label:'6h',
        name:'6h'
      },{
        // label:this.$t('future.time.8小时'),
        label:'8h',
        name:'8h'
      },{
        // label:this.$t('future.time.12小时'),
        label:'12h',
        name:'12h'
      },{
        // label:this.$t('future.time.1天'),
        label:'1D',
        name:'1day'
      },{
        // label:this.$t('future.time.3天'),
        label:'3D',
        name:'3day'
      },{
        // label:this.$t('future.time.1周'),
        label:'1W',
        name:'1week'
      },{
        // label:this.$t('future.time.1个月'),
        label:'1M',
        name:'1mon'
      }],
      theme:'light',
      rules: [
        { key: "always", text: "总是显示" },
        { key: "follow_cross", text: "跟随十字光标" },
        { key: "none", text: "不显示" },
      ],
      candleShowType: "standard",
      candleShowRule: "always",
      indicatorShowRule: "always",
      mainIndicators: ["MA", "EMA", "SAR","BOLL","BBI","SMA"],
      subIndicators: ["VOL", "MACD", "KDJ","RSI","VR","WR"],
      dicatorsIndexM:'',
      dicatorsIndexS:'',
      overlays: [
        { key: "priceLine", text: "内置价格线" },
        { key: "circle", text: "自定义圆" },
      ],
      lastData:{}
    }
  },
  created () {

  },
  methods: {
    selectType(data){
      console.log(data)
    },
    setOverlayType: function (name) {
      this.klineCharts.createOverlay(name);
    },
    createAnnotation: function () {
      const dataList = this.klineCharts.getDataList();
      const data = dataList[dataList.length - 20];
      this.klineCharts.createOverlay({
        name: "simpleAnnotation",
        extendData: "注解注解注解",
        points: [
          {
            timestamp: data.timestamp,
            value: data.high
          },
        ],
      });
    },
    createTag: function () {
      const dataList = this.klineCharts.getDataList();
      const data = dataList[dataList.length - 10];
      this.klineCharts.createOverlay({
        name: "simpleTag",
        extendData: "标签标签",
        points: [{ value: data.high }],
      });
    },
    removeAllOverlay() {
      this.klineCharts.removeOverlay();
    },
    setMainIndicator: function (name) {
      this.klineCharts.createIndicator(name, false, { id: "candle_pane" });
      this.dicatorsIndexM = name;
    },
    setSubIndicator: function (name) {
      this.klineCharts.createIndicator(name, false, { id: this.paneId });
      this.dicatorsIndexS = name;
    },
    setCandleShowType: function (type) {
      this.candleShowType = type;
      this.klineCharts.setStyles(
        getTooltipOptions(type, this.candleShowRule, this.indicatorShowRule)
      );
    },
    setCandleShowRule: function (rule) {
      this.candleShowRule = rule;
      this.klineCharts.setStyles(
        getTooltipOptions(this.candleShowType, rule, this.indicatorShowRule)
      );
    },
    setIndicatorShowRule: function (rule) {
      this.indicatorShowRule = rule;
      this.klineCharts.setStyles(
        getTooltipOptions(this.candleShowType, this.candleShowRule, rule)
      );
    },
    setTheme: function (theme) {
      this.theme = theme;
      this.klineCharts.setStyles(theme);
    },
    // 判断数据精度
    numberdigits(loanRate){
      let x = String(loanRate).indexOf('.') + 1; //小数点的位置
      let y = String(loanRate).length - x; //小数的位数
      return y
    },
    initChart(){
      this.klineCharts = init("kline");
      this.paneId = this.klineCharts.createIndicator("VOL",false, { height: 140 });
      // this.klineCharts.createIndicator("KDJ", false, { height: 80 });
      // this.klineCharts.addTechnicalIndicatorTemplate({name:'VOL'});
      // type:"onCandleBarClick",

      this.klineCharts.setStyles(config)
      let _that = this;
      this.klineCharts.loadMore((timestamp) => {
        this.loadTimeFun = setTimeout(() => {
          _that.getCoinList(_that.timeKey,timestamp)
        }, 500);
      });
      let curLang = localStorage.getItem("language");
      if(curLang == 'en-gb'){
        this.klineCharts.setLocale("en-");
      }else{
        this.klineCharts.setLocale("zh-CN");
      }
    },
    updateKline(newMsg){
      let _that = this;
      setTimeout(() => {
        _that.klineCharts.updateData(newMsg)
      }, 0);
    },
    getCoinList(timeKey,startTime,loadingBol){
      if(this.loading == true) return false;
      this.loading = true;
      this.timeKey = timeKey;
      let params ={
        symbol:this.symbol,
        period:timeKey,
        start:0,
        end:0
      }
      if(startTime){
       params ={
          symbol:this.symbol,
          period:timeKey,
          start:0,
          end:startTime
        }
      }
      this.$Server.get("/uswap/market/kline",params).then(res => {
        // debugger
        this.loading = false;
        this.firstLoading = false;
        if(res.data.code != 200) return false;
        let datalist = res.data.data;
        if(datalist.length<=1){
          // kline 数据<=1，清除加载kline数据
          clearInterval(this.loadTimeFun)
          return false
        }
        datalist.map((item,index)=>{
          item.timestamp = item.start
          item.amount = Number(item.amount)
          item.close = Number(item.close)
          item.open = Number(item.open)
          item.high = Number(item.high)
          item.low = Number(item.low)
          item.volume = Number(item.volume)

        })
        this.datalist = datalist;
        datalist = this.initKlineData(datalist)
        // datalist = this.uniqueBy(datalist, 'timestamp');
        if(!startTime){
          let _that = this;
          setTimeout(() => {
            _that.klineCharts.applyNewData(datalist)
          }, 500);
          this.lastData = datalist[datalist.length-1] //最后一条数据
        }else{
          if(datalist.length<=100){
            // kline 数据<=1，清除加载kline数据
            clearInterval(this.loadTimeFun)
            return false
          }
          this.klineCharts.applyMoreData(datalist)
        }
      });
    },
    initKlineData(data){
      //修复kline 数据
        for(let i = 0;i<data.length;i++){
          let adOpen = data[i+1];
          let adClose = data[i];
          if(adOpen){
            if(adOpen.open!=adClose.close) {
              data[i+1].open=adClose.close
            }
            if(adClose.high<adClose.open){
              data[i].high = adClose.open
            }
            if(adClose.low>adClose.open){
              data[i].low = adClose.open
            }
          }
        }
        return data;
    },
    uniqueBy(arr, key) {
      const seen = new Set();
      return arr.filter((item) => {
        const seenItem = seen.has(item[key]);
        seen.add(item[key]);
        return !seenItem;
      });
    }
  },
  mounted () {
    this.initChart();
    this.$nextTick(() => {
        document.title = "BTDUex " + this.$t("pageContent.home.title");
      });
    this.tablewidth = document.body.clientWidth-640
    let _that = this;
    window.onresize = () => {
      return (() => {
        _that.klineCharts.resize()

        })()
    }

  },
  watch: {
    klineData:{
      handler(n,o){
        let newMsg = n.ticker;
        let chartData = this.klineCharts.getDataList();
        if(n){
          this.newMsg.amount =newMsg.amount;
          this.newMsg.timestamp =newMsg.time;
          this.newMsg.open = newMsg.open;
          this.newMsg.high =newMsg.high;
          this.newMsg.low =newMsg.low;
          this.newMsg.volume =newMsg.volume;
          if(this.newMsg.close=="null"){
            this.newMsg.close = this.newMsg.open
          }
          if(this.newMsg.high<this.newMsg.open){
            this.newMsg.high = this.newMsg.open
          }
          if(this.newMsg.low>this.newMsg.open){
            this.newMsg.low = this.newMsg.open
          }
          if(newMsg.time>o.ticker.time){
            let oldMsg = o.ticker
            let oldData = {
              timestamp:oldMsg.time,
              low:oldMsg.low,
              high:oldMsg.high,
              open:oldMsg.open,
              close:oldMsg.close,
              volume:oldMsg.volume
            }
            if(oldData.high<oldData.open){
              oldData.high = oldData.open
            }
            if(oldData.low>oldData.open){
              oldData.low = oldData.open
            }

            this.lastData = oldData;
            chartData.push(oldData)
            chartData = this.uniqueBy(chartData, 'timestamp');
            chartData.sort(function(a, b) {
              return a.timestamp - b.timestamp;
            });
            // console.log('时间变化',this.datalist,oldData.time)
            this.klineCharts.applyMoreData([],{more:false})
            this.klineCharts.clearData();
            this.klineCharts.applyMoreData(chartData,{more:true})
          }else{
            this.klineCharts.updateData(this.newMsg)
          }
        }

      },
      deep:true
    },
    depthPriceData:{
      handler(n,o){
        if(n){
          this.newMsg.close = Number(n.markPrice);
          this.klineCharts.updateData(this.newMsg)
        }
      },
      deep:true
    },
    symbolData:{
      handler(n,o){
        if(n){
          this.infoData = n;
          this.lastData = {};
          this.coninfo = n;
          this.klineCharts.setPriceVolumePrecision(n.priceDecimals,n.priceDecimals);  //精度设置
          this.datalist = []
          this.getCoinList(this.timeKey,false);
        }
      },
      deep:true,
    },
    timeKey:{
      handler(n,o){
        this.datalist = [];
        this.lastData = {};
        this.getCoinList(n)
        this.klineCharts.setPriceVolumePrecision(this.coninfo.priceDecimals,this.coninfo.priceDecimals);
        this.firstLoading = true;
      }
    },
    isfullpage:{
      handler(n,o){
        this.klineCharts.resize()
        this.$nextTick(() => {
          this.klineCharts.resize()
        });
      }
    },
    chartTypeIndex:{
      handler(n,o){
        let type = n.key;
        this.klineCharts.setStyles({
          candle: {
            type
          }
        });
      },
      deep:true
    },
    lastData:{
      handler(n,o){
       console.log('lastData',n.close)
      },
      deep:true
    },
  }
}
</script>

<style lang="less" scoped>

.velmld-overlay{
  z-index: 99 !important;
}
.fullscreenBtn{
  position: absolute;
  right: 15px;
  cursor: pointer;
  &:hover{
    color: var(--font-primary-color);
  }
}
.kline-box-details{
  height: 100%;
  display: flex;
  flex-flow: column;
  position: relative;
}
.kline-tools{
  display:inline-flex;
  justify-content: left;
  align-items: center;
 border-bottom:1px solid #E7E9F2;
  height: 34px;
  padding:0 6px;
}
.kline-type{
  position: relative;
  cursor: pointer;
}
.el-dropdown{
    font-size: 12px !important;

  }
.klineTypeList /deep/.el-dropdown-menu__item{
  font-size: 12px;
  line-height: 30px;
}

.kline-tabs{
  span{
    display: inline-block;
    padding:0 10px;
    line-height: 34px;
    color:#5E697B;
    cursor: pointer;
    &.on{
      color:var(--font-primary-color);
    }
  }
}
.chart-box{
  width:100%;
  flex: auto;
}

.indicator{
  padding:0 16px;
  height:32px;
  line-height: 32px;
  border-top:1px solid #E7E9F2;
  span{
    margin-right:10px;
    color:#5E697B;
  }
  button{
    background: none;
    margin: 0 4px;
    color:#5E697B;
    &:hover,&.active{
      color:var(--font-primary-color)
    }
  }
}
</style>
