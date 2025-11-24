<template>
  <div
    id="chartContainer"
    ref="chartContainer"
    style="width: 100%;height:6.9333rem;margin:auto; position: relative;"
    v-loading="loading"
  ></div>
</template>

<script>
import axios from "axios";
import Datafeed from "@/lib/utils/dataFeed.js";
import { timestampToTime, getTradingViewTimezone } from "@/lib/utils/date.js";
import { mapGetters } from "vuex";
// 定义变量读取参数
let datafeed;
export default {
  name: "TradingView",
  computed: {
    ...mapGetters(["coinInfo"])
  },
  data() {
    return {
      chart: null,
      onRealtimeCallback: null,
      onResetCacheNeededCallback: null,
      newMsg: null,
      timeScale: 1,
      lastData: {},
      pricescale: 100,
      symbol: "BTC/USDT",
      subscribers: {},
      isLoadingDone: false,
      loading: false,
      userTimezone: 'Asia/Shanghai' // 默认时区，会在 created 中动态获取
    };
  },
  props: {
    chartTypesId: {
      type: Number,
      default: 1
    },
    openType: {
      type: Boolean,
      default: false
    },
    symbolData: {
      type: Object,
      default: () => ({
        symbol: "BTC/USDT"
      })
    },
    timeKey: {
      type: String,
      default: "15min"
    },
    klineData: {
      type: Object,
      default: () => ({})
    },
    depthPriceData: {
      type: Object,
      default: () => ({})
    },
    chartReset: {
      type: Boolean,
      default: false
    }
  },
  created() {
    // this.getChartData()
    let symbol = this.$route.params.symbol || "BTCUSDT";
    this.symbol = symbol.replace(/USDT/g, "/USDT").toUpperCase();
    
    // 动态获取TradingView兼容的用户时区
    this.userTimezone = getTradingViewTimezone();
    console.log('移动端期货交易用户时区:', this.userTimezone);
  },
  methods: {
    initDecimals(val) {
      return Math.pow(10, val);
    },
    openZB() {
      //切换分时图

      // const chart = this.chart.activeChart();
      // chart.setVisible(true)
      // console.log('打开指标',chart)
      // chart.showPropertiesDialog(chart.getAllShapes()[0].id);
      // this.chart.setVisible(true)
      // this.chart.startFullscreen();
      console.log(this.chart);

      this.chart.setSymbol("ETH/USDT");
    },
    initChart() {
      let curLang = localStorage.getItem("language");
      this.loading = true;
      this.chart = new TradingView.widget({
        container: "chartContainer",
        locale: curLang == "zh-cn" ? "zh" : curLang == "fa" ? "fa" : "en",
        library_path: "/static/charting_library/",
        datafeed: {
          // timezone: "Asia/Shanghai",  // 原来的UTC+8时区
          timezone: this.userTimezone,  // 动态获取用户时区
          // 加载历史数据
          onReady: this.onReady.bind(this),
          getBars: this.getBars.bind(this),
          resolveSymbol: this.resolveSymbol.bind(this),
          // 实时更新数据
          subscribeBars: this.subscribeBars.bind(this),
          unsubscribeBars: this.unsubscribeBars.bind(this),
          subscribers: this.subscribers
        },
        // timezone: "Asia/Shanghai",  // 原来的UTC+8时区
        timezone: this.userTimezone,  // 动态获取用户时区
        session: "24x7",
        symbol: this.symbol,
        exchanges: ["BTDUex"],
        interval: this.stepInitReverse(this.timeKey),
        fullscreen: true,
        // theme:'dark', //dark 黑色
        custom_css_url: "/static/css/reset.css?t=1",
        debug: false,
        autosize: true,
        auto_save_delay: 3,
        load_last_chart: true,
        charts_storage_api_version: "1.1",
        hide_top_toolbar: true,
        hide_legend: true,
        allow_symbol_change: false,
        settings_overrides: false,
        settings_adapter: {
          initialSettings: {},
          setValue: function(key, value) {
            console.log("setValue", key, value);
          },
          removeValue: function(key) {
            console.log("removeValue", key);
          }
        },
        disabled_features: [
          //禁用
          // 'adaptive_logo',
          // 'create_volume_indicator_by_default',
          "header_widget",
          "scales_date_format",
          "timeframes_toolbar",
          "header_fullscreen_button",
          "header_settings",
          "header_symbol_search",
          "header_widget_dom_node",
          "header_compare",
          "header_undo_redo",
          "header_resolutions",
          // todo: przetestowac
          "header_interval_dialog_button",
          "volume_force_overlay",
          "show_interval_dialog_on_key_press",
          "symbol_info",
          "symbol_search_hot_key",
          "study_dialog_search_control",
          "display_market_status",
          "edit_buttons_in_legend",
          "border_around_the_chart",
          "main_series_scale_menu",
          "star_some_intervals_by_default",
          "datasource_copypaste",
          "right_bar_stays_on_scroll",
          "context_menus",
          "go_to_date",
          "compare_symbol",
          "border_around_the_chart",
          // 'timezone_menu',
          "control_bar", //todo: przetestowac
          "edit_buttons_in_legend", //todo: przetestowac
          "remove_library_container_border",
          "left_toolbar", //隐藏左侧操栏
          "side_toolbar_in_fullscreen_mode", // 全屏模式下隐藏左侧工具栏
          "logo_watermark",
          "adaptive_logo",
          "watermark",
          "symbol_info",
          "double_click_to_zoom"
        ],
        enabled_features: [
          // "saveload_separate_drawings_storage",
          // "control_bar",
          // "create_volume_indicator_by_default",
          // "dont_show_boolean_study_arguments",
          // // "use_localstorage_for_settings",
          // "remove_library_container_border",
          // "save_chart_properties_to_local_storage",
          // "side_toolbar_in_fullscreen_mode", //全屏模式启动绘图功能
          // "hide_last_na_study_output",
          // "hide_left_toolbar_by_default", //当用第一次进入隐藏左部工具栏
          // "constraint_dialogs_movement", //todo: nie do końca jestem pewien
          // // "move_logo_to_main_pane",//logo位置
          // "chart_property_page_background"
        ],
        studies_overrides: {
          "volume.volume.color.0": "#FB595E",
          "volume.volume.color.1": "#17C886",
          "volume.volume.transparency": 48,
          "Volume.visible": false
        },
        overrides: {
          // timezone: "Asia/Shanghai",  // 原来的UTC+8时区
          timezone: this.userTimezone,  // 动态获取用户时区
          ix_left_edge: true,
          volumePaneSize: "small",
          "scalesProperties.textColor": "#5e697b",
          "paneProperties.leftAxisProperties.autoScale": "false",
          "paneProperties.leftAxisProperties.autoScaleDisabled": "false",
          "paneProperties.leftAxisProperties.percentage": "false",
          "paneProperties.leftAxisProperties.percentageDisabled": "false",
          //K线图样式
          "mainSeriesProperties.style": 1,
          "mainSeriesProperties.candleStyle.upColor": "#17C886",
          "mainSeriesProperties.candleStyle.downColor": "#FB595E",
          "mainSeriesProperties.candleStyle.borderUpColor": "#17C886",
          "mainSeriesProperties.candleStyle.borderDownColor": "#FB595E",
          "mainSeriesProperties.candleStyle.wickUpColor": "#17C886",
          "mainSeriesProperties.candleStyle.wickDownColor": "#FB595E",
          //空心图
          "mainSeriesProperties.hollowCandleStyle.upColor": "#17C886",
          "mainSeriesProperties.hollowCandleStyle.downColor": "#FB595E",
          "mainSeriesProperties.hollowCandleStyle.borderUpColor": "#17C886",
          "mainSeriesProperties.hollowCandleStyle.borderDownColor": "#FB595E",
          // 美国线样式
          "mainSeriesProperties.barStyle.upColor": "#17C886",
          "mainSeriesProperties.barStyle.downColor": "#FB595E",
          "mainSeriesProperties.barStyle.barColorsOnPrevClose": false,
          "mainSeriesProperties.barStyle.dontDrawOpen": false,
          // 线形图样式
          "mainSeriesProperties.lineStyle.color": "#2EAF70",
          // "mainSeriesProperties.lineStyle.linewidth": 1,
          "mainSeriesProperties.lineStyle.priceSource": "close",

          "mainSeriesProperties.haStyle.upColor": "#17C886",
          "mainSeriesProperties.haStyle.downColor": "#FB595E",
          "mainSeriesProperties.haStyle.drawWick": true,
          "mainSeriesProperties.haStyle.drawBorder": true,
          "mainSeriesProperties.haStyle.borderColor": "#17C886",
          "mainSeriesProperties.haStyle.borderUpColor": "#17C886",
          "mainSeriesProperties.haStyle.borderDownColor": "#FB595E",
          "mainSeriesProperties.haStyle.wickColor": "#737375",
          "mainSeriesProperties.haStyle.wickUpColor": "#17C886",
          "mainSeriesProperties.haStyle.wickDownColor": "#FB595E",
          "mainSeriesProperties.haStyle.barColorsOnPrevClose": false,
          "mainSeriesProperties.style": 2, // 将图表设置为线形图
          "volumePaneProperties.visible": false,
          "paneproperties.legendproperties.showlegend": false,
          "subchart.show": false,
          title_wrapper: false,
          hide_top_toolbar: true,
          hide_legend: true,
          allow_symbol_change: false,
          "linetoolarrowmarkup.showLabel": false,
          "mainSeriesProperties.visible": false,
          "mainSeriesProperties.showVolume": false,
          "volumePaneProperties.visible": false, // 隐藏成交量
          "mainSeriesProperties.showVolume": false, // 隐藏成交量
          "paneProperties.legendProperties.showLegend": false, // 隐藏图例
          "paneProperties.title": "" // 清空图表标题
        }
      });
      // 在图表准备好之后隐藏成交量
      this.chart.onChartReady(() => {
        const chart = this.chart.chart();
        const studies = chart.getAllStudies();
        studies.forEach(study => {
          if (study.name === "Volume") {
            console.log("this.chart", this.chart);
            chart.removeEntity(study.id);
          }
        });
        this.setStyle();
        this.loading = false;
      });
    },
    onReady(callback) {
      let cb = {
        // symbols_types: [],
        supports_time: true,
        supported_resolutions: [
          1,
          5,
          15,
          30,
          60,
          240,
          360,
          480,
          720,
          "1D",
          "3D",
          "1W",
          "1M"
        ],
        supports_marks: true,
        supports_timescale_marks: false
      };
      console.log("[onReady]: Method call");
      setTimeout(() => callback(cb));
    },
    resolveSymbol(
      symbolName,
      onSymbolResolvedCallback,
      onResolveErrorCallback
    ) {
      var data = {
        name: symbolName,
        // exchange: 'BTDUex',
        has_intraday: true, // 分钟数据
        has_daily: true, // 日k线数据
        has_weekly_and_monthly: true, // 月，周数据
        has_no_volume: false,
        minmov: 1,
        minmov2: 0,
        // "pointvalue": 1,
        // "type": "stock",
        pricescale: this.pricescale,
        session: "24x7",
        ticker: symbolName,
        // timezone: "Asia/Shanghai",  // 原来的UTC+8时区
        timezone: this.userTimezone,  // 动态获取用户时区
        volume_precision: 2,
        left: 0,
        // "has_daily": true,
        format: "price"
      };

      if (!this.onSymbolResolvedCallback) {
        this.onSymbolResolvedCallback = onSymbolResolvedCallback;
      }

      setTimeout(function() {
        onSymbolResolvedCallback(data);
      }, 0);
    },
    // 获取历史数据
    getBars(
      symbolInfo,
      resolution,
      periodParams,
      onHistoryCallback,
      onErrorCallback
    ) {
      const { from, to, firstDataRequest, countBack } = periodParams;
      this.firstDataRequest = firstDataRequest;
      this.onHistoryCallback = onHistoryCallback;
      this.resolution = resolution;
      let startTime = from * 1000;
      let endTime = to * 1000;

      if (firstDataRequest == true) {
        // startTime = 0
        endTime = 0;
      }
      // 封装函数渲染视图
      let params = {
        symbol: symbolInfo.name,
        period: this.timeKey,
        start: startTime,
        end: endTime
      };
      this.$Server.get("/uswap/market/kline", params).then(res => {
        if (res.status === 200) {
          let getdata = res.data.data;
          let bar = [];
          const len = getdata.length;
          if (len > 0) {
            getdata.map(item => {
              let initData = {
                time: Number(item.start),
                close: Number(item.close),
                open: Number(item.open),
                high: Number(item.high),
                low: Number(item.low)
                // volume: Number(item.volume)
              };
              bar.push(initData);
            });
            setTimeout(() => {
              onHistoryCallback(bar, { noData: false });
            }, 0);
            if (firstDataRequest == true) {
            }
          } else {
            onHistoryCallback([], {
              noData: true
            });
          }
        } else {
          this.isLoadingDone = false;
          onHistoryCallback([], {
            noData: true
          });
        }
      });
    },
    stepInit(m) {
      if (m == 1) return "1min";
      if (m == 3) return "3min";
      if (m == 5) return "5min";
      if (m == 15) return "15min";
      if (m == 30) return "30min";
      if (m == 60) return "1h";
      if (m == 240) return "4h";
      if (m == 360) return "4h";
      if (m == 480) return "8h";
      if (m == 720) return "12h";
      if (m == "1D") return "1day";
      if (m == "3D") return "3day";
      if (m == "1W") return "1week";
      if (m == "1M") return "1mon";
    },
    stepInitReverse(m) {
      if (m == "1min") return 1;
      if (m == "3min") return 3;
      if (m == "5min") return 5;
      if (m == "15min") return 15;
      if (m == "30min") return 30;
      if (m == "1h") return 60;
      if (m == "4h") return 240;
      if (m == "6h") return 360;
      if (m == "8h") return 480;
      if (m == "12h") return 720;
      if (m == "1day") return "1D";
      if (m == "3day") return "3D";
      if (m == "1week") return "1W";
      if (m == "1mon") return "1M";
    },
    // 实时更新数据
    subscribeBars(
      symbolInfo,
      resolution,
      onRealtimeCallback,
      listenerGUID,
      onResetCacheNeededCallback
    ) {
      this.onRealtimeCallback = onRealtimeCallback;
      this.onResetCacheNeededCallback = onResetCacheNeededCallback;
    },
    unsubscribeBars(symbolInfo, resolution, onRealtimeCallback, listenerGUID) {
      // console.log(symbolInfo)
      // delete this.subscribers[listenerGUID]
      // console.log('删除',this.subscribers)
    },
    setStyle() {
      // 假设iframe的id是"myframe"
      var iframe = document.querySelector("#chartContainer iframe");

      var iframeDocument =
        iframe.contentDocument || iframe.contentWindow.document;
      var div = iframeDocument.querySelector("[data-name='legend']"); // 假设div的id是"divId"
      // 添加CSS属性
      div.style.display = "none";
    }
  },
  mounted() {
    let symbolData = JSON.parse(localStorage.getItem("coinInfo"));
    this.pricescale = symbolData ? Math.pow(10, symbolData.priceDecimals) : 100;
    this.initChart();
  },
  watch: {
    coinInfo: {
      handler(n, o) {
        if (n) {
          this.pricescale = Math.pow(10, n.priceDecimals);
        }
      },
      deep: true
    },
    timeScale: function(val) {
      this.chart.setResolution(val + "M");
    },
    symbolData: {
      handler(n, o) {
        if (n) {
          this.newMsg = null;
          this.isLoadingDone = false;
          this.chart.activeChart().setSymbol(n.symbol); //设置名称
          this.symbol = n.symbol;
        }
      },
      deep: true
    },
    klineData: {
      handler(n, o) {
        if (n) {
          let tickerBar = n.ticker;
          let bar = {
            time:
              this.resolution == "1M" ||
              this.resolution == "1W" ||
              this.resolution == "3D" ||
              this.resolution == "1D"
                ? Number(tickerBar.time) + 28800000
                : Number(tickerBar.time),
            close: Number(tickerBar.close),
            open: Number(tickerBar.open),
            high: Number(tickerBar.high),
            low: Number(tickerBar.low),
            volume: Number(tickerBar.volume)
          };
          this.newMsg = bar;
          // console.log('kline 推送时间：',timestampToTime(tickerBar.time/1000),'open:'+tickerBar.open)
        }
        let isNewSymbol = n.channel.includes(this.symbol);
        let isNewTimeKey = n.channel.includes(this.timeKey);
        // console.log(isNewTimeKey,this.timeKey,n.channel)
        if (isNewSymbol && isNewTimeKey) {
          this.isLoadingDone = true;
        }
      },
      deep: true
    },
    depthPriceData: {
      handler(n, o) {
        if (n) {
          if (this.onRealtimeCallback == null) return false;
          if (
            this.isLoadingDone == true &&
            this.newMsg != null &&
            n.symbol == o.symbol
          ) {
            this.newMsg.close = Number(n.markPrice);
            this.onRealtimeCallback(this.newMsg);
          } else {
            this.newMsg = null;
          }
        }
      },
      deep: true
    },
    timeKey: {
      handler(n, o) {
        this.chart.activeChart().setResolution(this.stepInitReverse(n)); //
        this.isLoadingDone = false;
      }
    },
    chartReset: {
      handler(n, o) {
        if (n == true) {
          if (this.onResetCacheNeededCallback) {
            this.onResetCacheNeededCallback();
            this.chart.activeChart().resetData();
            console.log(n, "重新订阅后重置");
          }
        }
      }
    },
    openType: {
      handler(n, o) {
        console.log(n, "打开指标");
        if (this.chart.activeChart().executeActionById("insertIndicator")) {
          this.chart.activeChart().executeActionById("insertIndicator")(n);
        }
      }
    },
    chartTypesId: function() {
      this.chart.activeChart().setChartType(this.chartTypesId);
    }
  }
};
</script>
<style>
iframe {
  height: 100% !important;
}
#chartContainer {
  height: 6.9333rem;
}
</style>
