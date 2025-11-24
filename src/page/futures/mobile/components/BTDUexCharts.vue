<template>
  <div
    class="kline-box"
    id="kline-box"
    :class="{ 'fa-style': $store.state.app.language === 'fa' }"
  >
    <tradingView
      :symbolData="symbolData"
      :timeKey="timeKey"
      :klineData="klineData"
      :chartReset="chartReset"
      :openType="openType"
      :chartTypesId="chartTypesId"
      v-bind="$attrs"
      v-on="$listeners"
    ></tradingView>
    <div class="kline-tools bm-pj">
      <div class="kline-tabs ">
        <span
          v-for="item in dataTabsSmall"
          :class="item.name == timeKey ? 'on' : ''"
          :key="item.name"
          @click="timeChange(item.name)"
          >{{ item.label }}</span
        >
      </div>
      <div class="kline-down">
        <el-dropdown
          @command="timeChange"
          placement="top-start"
          trigger="click"
        >
          <span class="el-dropdown-link" :class="isMore ? 'on' : ''">
            {{ checkName(timeKey) }}<i class="el-icon-caret-bottom"></i>
          </span>
          <el-dropdown-menu slot="dropdown" class="klineTypeList">
            <el-dropdown-item
              v-for="(item, index) in dataTabs"
              :command="item.name"
              :key="index + item.name"
              >{{ item.label }}</el-dropdown-item
            >
          </el-dropdown-menu>
        </el-dropdown>
      </div>

      <div class="rightBtns">
        <!-- <div @click="fullScreenOpen" class="fullscreenBtn">{{ isfullpage?$t('spot.exitFullScreen'):$t('spot.fullscreen')  }}</div>  -->
        <div class="chartNav" v-show="false">
          <!-- 图表切换 -->
          <span
            :class="index == chartNavIndex ? 'active' : ''"
            v-for="(item, index) in chartNav"
            :key="index"
            @click="chartNavIndex = index"
            >{{ item }}</span
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import VueElementLoading from "vue-element-loading";
// import klineCharts from './klineCharts';//资产
import tradingView from "./tradingView"; //资产

// 深度
export default {
  name: "BTDUex",
  props: {
    klineData: {
      type: Object,
      default: () => ({})
    },
    depthPrice: {
      type: Object,
      default: () => ({})
    },
    symbolData: {
      type: Object,
      default: () => ({})
    },
    chartReset: {
      type: Boolean,
      default: false
    }
  },
  components: {
    VueElementLoading,
    // klineCharts,
    tradingView
  },
  data() {
    return {
      chartTypeIndex: {
        key: 1,
        text: this.$t("spot.candles")
      },
      openType: false,
      loading: false,
      loadTimeFun: null,
      infoData: {},
      isfullpage: false,
      datalist: [],
      timeKey: "15min",
      dataTabsSmall: [
        {
          // label: this.$t("spot.time2.1分"),
          label:'1m',
          name: "1min"
        },
        {
          // label: this.$t("spot.time2.5分"),
          label:'5m',
          name: "5min"
        },
        {
          // label: this.$t("spot.time2.15分"),
          label:'15m',
          name: "15min"
        },
        {
          // label: this.$t("spot.time2.1时"),
          label:'1h',
          name: "1h"
        },
        {
          // label: this.$t("spot.time2.1天"),
          label:'1D',
          name: "1day"
        },
        {
          // label: this.$t("spot.time2.1周"),
          label:'1W',
          name: "1week"
        }
      ],
      dataTabs: [
        {
          // label: this.$t("spot.time2.3分"),
          label:'30m',
          name: "30min"
        },
        {
          // label: this.$t("spot.time2.30分"),
          label:'30m',
          name: "30min"
        },
        {
          // label: this.$t("spot.time2.4时"),
          label:'4h',
          name: "4h"
        },
        {
          // label: this.$t("spot.time2.6时"),
          label:'6h',
          name: "6h"
        },
        {
          // label: this.$t("spot.time2.8时"),
          label:'8h',
          name: "8h"
        },
        {
          // label: this.$t("spot.time2.12时"),
          label:'12h',
          name: "12h"
        },
        {
          // label: this.$t("spot.time2.3天"),
          label:'3D',
          name: "3day"
        },
        {
          // label: this.$t("spot.time2.1月"),
          label:'1M',
          name: "1mon"
        }
      ],
      chartTypes: [
        { key: "candle_solid", text: this.$t("spot.allsolid") },
        { key: "candle_stroke", text: this.$t("spot.allstore") },
        { key: "candle_up_stroke", text: this.$t("spot.upstroke") },
        { key: "candle_down_stroke", text: this.$t("spot.downstroke") },
        { key: "ohlc", text: this.$t("spot.ohlc") },
        { key: "area", text: this.$t("spot.area") }
      ],
      chartNav: ["基础图表", "专业图表"],
      chartNavIndex: 0,
      chartTypesTv: [
        { key: 0, text: this.$t("spot.bars") },
        { key: 1, text: this.$t("spot.candles") },
        { key: 13, text: this.$t("spot.columns") },
        { key: 9, text: this.$t("spot.hollowCandles") },
        { key: 2, text: this.$t("spot.line") },
        { key: 14, text: this.$t("spot.lineWidthMarkers") },
        { key: 10, text: this.$t("spot.baseLine") },
        { key: 15, text: this.$t("spot.stepLine") },
        { key: 3, text: this.$t("spot.area") },
        { key: 16, text: this.$t("spot.hlcArea") },
        { key: 12, text: this.$t("spot.highLow") },
        { key: 8, text: this.$t("spot.heikinAshi") }
      ],
      chartTypesId: 1,
      isMore: false
    };
  },
  created() {
    // let oldTimeKey = localStorage.getItem("timeKey");
    // if(oldTimeKey){
    //   this.timeKey = oldTimeKey
    // }else{
    //   this.timeKey = '15min'
    // }
  },
  methods: {
    checkLabel(name) {
      let isIn = false;
      this.dataTabs.map(item => {
        if (item.name == name) {
          isIn = true;
        }
      });
      this.isMore = isIn;
    },
    checkName(name) {
      let isIn = this.$t("spotB.t29");
      this.dataTabs.map(item => {
        if (item.name == name) {
          isIn = item.label;
        }
      });
      return isIn;
    },
    setChartType: function(item) {
      this.chartTypesId = item.key;
      this.chartTypeIndex = item;
    },
    selectType(data) {
      console.log(data);
    },
    fullScreenOpen() {
      this.isfullpage = !this.isfullpage;
      this.$emit("isFullChange", this.isfullpage);
    },
    timeChange(val) {
      this.timeKey = val;
      this.$emit("timeChange", val);
      this.$store.commit("user/setUserOption", { timeKey: val });
    },
    openDialog() {
      this.openType = !this.openType;
      console.log(this.openType);
    }
  },
  mounted() {
    let self = this;
    this.$nextTick(function() {
      document.addEventListener("keydown", function(e) {
        //此处填写你的业务逻辑即可
        if (e.keyCode == 27) {
          if (self.isfullpage == true) {
            self.fullScreenOpen();
          }
        }
      });
    });
  },
  watch: {
    timeKey: {
      handler(n) {
        this.checkLabel(n);
        console.log(n);
      }
    }
  }
};
</script>

<style lang="less" scoped>
.kline-type-botton {
  margin: 0 0.2133rem;
  color: #8d93a6;
  background: url("~@/assets/imgs/line32.png") no-repeat center 0;
  background-size: 0.4rem auto;
  width: 0.4267rem;
  height: 0.3733rem;
  cursor: pointer;
  &:hover {
    background-image: url("~@/assets/imgs/line32_hover.png");
  }
}
.rightBtns {
  position: absolute;
  right: 0;
  top: 0;
  line-height: 0.88rem;
}
.chartNav {
  float: right;
  span {
    text-align: right;
    margin-right: 0.2667rem;
    cursor: pointer;
    &:hover,
    &.active {
      color: #0053ff;
    }
  }
}
.velmld-overlay {
  z-index: 99 !important;
}
.fullscreenBtn {
  float: right;
  margin-right: 0.2667rem;
  cursor: pointer;
  &:hover {
    color: #0053ff;
  }
}
.kline-box {
  height: 100%;
  display: flex;
  flex-flow: column;
  position: relative;
}
.kline-tools {
  margin-top: 0.5333rem;
  display: inline-flex;
  align-items: center;
  // border-bottom: 0.0267rem solid #e7e9f2;
  // height: 0.8533rem;
  // padding: 0 0.16rem;
}
.kline-type {
  position: relative;
  cursor: pointer;
  padding: 0 0.2133rem;
  span {
    display: inline-flex;
    align-items: center;
  }
  span font {
    display: inline-block;
    max-width: 1.6rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.el-dropdown {
  font-size: 0.32rem !important;
}
.klineTypeList /deep/.el-dropdown-menu__item {
  font-size: 0.32rem;
  line-height: 0.8rem;
}
.kline-down {
  // padding: 0 0.2133rem;
  .el-dropdown-link.on {
    color: #0053ff;
  }
}
.kline-tabs {
  span {
    display: inline-block;
    // padding: 0 0.16rem;
    margin-right: 0.64rem;
    font-size: 0.32rem;
    color: #8d93a6;
    line-height: 0.4rem;
    text-align: left;
    font-style: normal;
    cursor: pointer;
    font-weight: 500;
    &.on {
      color: #04091a;
    }
  }
}
.chart-box {
  width: 100%;
  flex: 1;
}

.indicator {
  padding: 0 0.4267rem;
  height: 0.8533rem;
  line-height: 0.8533rem;
  border-top: 0.0267rem solid #e7e9f2;
  span {
    margin-right: 0.2667rem;
    color: #8d93a6;
  }
  button {
    background: none;
    margin: 0 0.1067rem;
    color: #8d93a6;
    &:hover,
    &.active {
      color: #0053ff;
    }
  }
}
.el-dropdown {
  color: #8d93a6;
}
.fa-style {
  .kline-tabs {
    span {
      display: inline-block;
      // padding: 0 0.16rem;
      margin: 0 0 0 0.5rem;
    }
  }
}
</style>
