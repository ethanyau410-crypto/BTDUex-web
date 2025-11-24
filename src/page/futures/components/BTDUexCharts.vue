<template>
  <div class="kline-box" id="kline-box" >
    <div class="kline-tools">
      <div class="kline-tabs">
        <span v-for="item in dataTabs" :class="item.name == timeKey?'on':''" :key="item.name" @click="timeChange(item.name)">{{ item.label }}</span>
      </div>
      <div class="kline-type">
        <el-dropdown
        @command="setChartType"
        placement="top-start"
        >
          <span class="el-dropdown-link">
            {{ chartTypeIndex.text }}<i class="el-icon-caret-bottom"></i>
          </span>
          <el-dropdown-menu slot="dropdown" class="klineTypeList">
            <el-dropdown-item v-for="(item,index) in chartTypesTv" :command="item" :key="index+item.text">{{ item.text }}</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
      <el-tooltip placement="top">
        <div slot="content">{{ $t('future.indicators') }}</div>
        <div class="kline-type-botton" @click="openDialog()"></div>
      </el-tooltip>

      <div class="rightBtns">
        <div @click="fullScreenOpen" class="fullscreenBtn">{{ isfullpage?$t('future.exitFullScreen'):$t('future.fullscreen')  }}</div> 
        <div class="chartNav" v-show="false">
          <!-- 图表切换 -->
          <span :class="index == chartNavIndex?'active':''" v-for="item,index in chartNav" :key="index" @click="chartNavIndex = index">{{item}}</span>
        </div>
      </div>
      
    </div>
    <!-- <klineCharts 
    :klineData="klineData" 
    :depthPriceData="depthPrice" 
    :symbolData="symbolData" 
    :symbol="symbol" 
    :timeKey="timeKey" 
    :isfullpage="isfullpage"
    :chartTypeIndex="chartTypeIndex"
    v-if="chartNavIndex == 0"
    /> -->
    <tradingView ref="tradingView" :symbolData="symbolData" :timeKey="timeKey" :klineData="klineData" :depthPriceData="depthPrice" :chartReset="chartReset" :openType="openType" :chartTypesId="chartTypesId" v-bind="$attrs" v-on="$listeners"></tradingView>
  </div>
</template>

<script>
import VueElementLoading from "vue-element-loading";
import klineCharts from './klineCharts';//资产
import tradingView from './tradingView';//资产
import { mapGetters } from "vuex";


// 深度
export default {
  name:"BTDUex",
  props: {
    klineData:{
      type:Object,
      default: () => ({})
    },
    depthPrice:{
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
    chartReset:{
      type:Boolean,
      default:false
    },
  },
  components: {
    VueElementLoading,
    klineCharts,
    tradingView
  },
  data() {
    return {
      chartTypeIndex:{
        key:1,
        text: this.$t('future.candles')
      },
      openType:false,
      loading:false,
      loadTimeFun:null,
      infoData:{},
      isfullpage:false,
      datalist:[],
      timeKey: localStorage.getItem("timeKey") || "15min",
      dataTabs:[{
        // label:this.$t('future.time.1分钟'),
        label:'1m',
        name:'1min'
      },
      // {
      //   // label:this.$t('future.time.3分钟'),
      //   label:'3m',
      //   name:'3min'
      // },
      {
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
      },
      // {
      //   // label:this.$t('future.time.6小时'),
      //   label:'6h',
      //   name:'6h'
      // },
      {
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
      },
      // {
      //   // label:this.$t('future.time.3天'),
      //   label:'3D',
      //   name:'3day'
      // },
      {
        // label:this.$t('future.time.1周'),
        label:'1W',
        name:'1week'
      },{
        // label:this.$t('future.time.1个月'),
        label:'1M',
        name:'1mon'
      }],
      chartTypes: [
        { key: "candle_solid", text: this.$t('future.allsolid')},
        { key: "candle_stroke", text: this.$t('future.allstore') },
        { key: "candle_up_stroke", text: this.$t('future.upstroke') },
        { key: "candle_down_stroke", text: this.$t('future.downstroke') },
        { key: "ohlc", text: this.$t('future.ohlc') },
        { key: "area", text: this.$t('future.area') },
      ],
      chartNav:['基础图表','专业图表'],
      chartNavIndex:0,
      chartTypesTv: [
        { key: 0, text: this.$t('future.bars')},
        { key: 1, text: this.$t('future.candles')},
        { key: 13, text: this.$t('future.columns')},
        { key: 9, text: this.$t('future.hollowCandles')},
        { key: 2, text: this.$t('future.line')},
        { key: 14, text: this.$t('future.lineWidthMarkers')},
        { key: 10, text: this.$t('future.baseLine')},
        { key: 15, text: this.$t('future.stepLine')},
        { key: 3, text: this.$t('future.area')},
        { key: 16, text: this.$t('future.hlcArea')},
        { key: 12, text: this.$t('future.highLow')},
        { key: 8, text: this.$t('future.heikinAshi')},
      ],
      chartTypesId:1
    }
  },
  computed: {
    ...mapGetters(["theme"])
  },
  created () {
    let oldTimeKey = localStorage.getItem("timeKey");
    console.log(1111, oldTimeKey)
    if(oldTimeKey){
      this.timeKey = oldTimeKey
    }else{
      this.timeKey = '15min'
    }
  },
  methods: {
    setChartType: function (item) {
      this.chartTypesId = item.key;
      this.chartTypeIndex = item
    },
    selectType(data){
      console.log(data)
    },
    fullScreenOpen(){
      this.isfullpage = !this.isfullpage;
      this.$emit('isFullChange',this.isfullpage)
    },
    timeChange(val){
      this.timeKey = val;
      this.$emit("timeChange",val)
      this.$store.commit("user/setUserOption",{timeKey:val});
      localStorage.setItem("timeKey", val);
    },
    openDialog(){
      this.openType = !this.openType
      console.log(this.openType)
    }
    
  },
  mounted () {
    this.$nextTick(() => {
      document.title = "BTDUex " + this.$t("pageContent.home.title");
    });
    
    let self = this;
    this.$nextTick(function() {
        document.addEventListener('keydown', function(e) {
            //此处填写你的业务逻辑即可
            if (e.keyCode == 27) {
              if(self.isfullpage == true){
                self.fullScreenOpen()
              }
            }
        });
    });

  },
  watch: {
    theme() {
      const tradingView = this.$refs.tradingView;
      if (tradingView) {
        tradingView.toggleTheme();
      }
    }
  }
}
</script>

<style lang="less" scoped>
.kline-type-botton{
  padding:0 8px;
  color: var(--font-default-color);
  background: url("~@/assets/imgs/line32.png") no-repeat center 0;
  background-size: 15px auto;
  width: 16px;
  height: 14px;
  cursor: pointer;
  &:hover{
    background-image: url("~@/assets/imgs/line32_hover.png");
  }
}
.rightBtns{
  position: absolute;
  right: 0;
  top: 0;
  line-height: 33px;
}
.chartNav{
  float: right;
  span{
    text-align: right;
    margin-right: 10px;
    cursor: pointer;
    &:hover,&.active{
    color: var(--font-primary-color);
  }
  }
}
.velmld-overlay{
  z-index: 99 !important;
}
.fullscreenBtn{
  float: right;
  margin-right: 10px;
  cursor: pointer;
  &:hover{
    color: var(--font-primary-color);
  }
}
.kline-box{
  height: calc(100% - 80px);
  display: flex;
  flex-flow: column;
  position: relative;
}
.kline-tools{
  display:inline-flex;
  justify-content: left;
  align-items: center;
  border-bottom:1px solid var(--border-grey);
  height: 34px;
  padding:0 6px;
  background-color: var(--background-dark);
}
.kline-type{
  position: relative;
  cursor: pointer;
  padding:0 8px;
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
    padding:0 8px;
    line-height: 34px;
    color: var(--font-default-color);
    cursor: pointer;
    &.on{
      color:var(--primary-text-color);
    }
  }
}
.chart-box{
  width:100%;
  flex: 1;
}

.indicator{
  padding:0 16px;
  height:32px;
  line-height: 32px;
  border-top:1px solid var(--border-color);
  span{
    margin-right:10px;
    color: var(--font-default-color);
  }
  button{
    background: none;
    margin: 0 4px;
    color: var(--font-default-color);
    &:hover,&.active{
      color:var(--font-primary-color)
    }
  }
}
</style>
