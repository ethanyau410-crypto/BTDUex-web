<template>
  <div
    id="chartContainer"
    ref="chartContainer"
    style="width: 100%;height: 100%;margin:auto; position: relative;"
  ></div>
</template>

<script>
import axios from "axios";
import Datafeed from "@/lib/utils/dataFeed.js";
import {timestampToTime, getTradingViewTimezone} from "@/lib/utils/date.js";
import {isValidTimestamp} from "@/lib/utils/timestampValidator";
// 定义变量读取参数
let datafeed;
export default {
  name:'TradingView',
  computed: {
    currentTheme() {
      // 直接从localStorage获取，绕过store问题
      const theme = localStorage.getItem('theme') || 'dark';
      return theme;
    },
    isDarkTheme() {
      const isDark = this.currentTheme === 'dark';
      return isDark;
    }
  },
  data(){
    return{
      chart: null,
      onRealtimeCallback:null,
      onResetCacheNeededCallback:null,
      newMsg:null,
      timeScale:1,
      lastData:{},
      pricescale:100,
      symbol:'BTC/USDT',
      subscribers:{},
      isLoadingDone:false,
      lastBar: null, // 用于缓存上一次的最后一根K线
      previousCompleteBar: null, // 存储上一根完整的K线数据
      userTimezone: 'Asia/Shanghai', // 默认时区，会在 created 中动态获取
      lastConnectionTime: Date.now(), // 记录最后一次连接时间
      isDisconnected: false, // 是否断连状态
      disconnectStartTime: null, // 断连开始时间
      reconnectTime: null // 重连时间
    }
  },
  props: {
    chartTypesId:{
      type:Number,
      default:1
    },
    openType:{
      type:Boolean,
      default:false
    },
    symbolData:{
      type:Object,
      default: () => ({
        symbol:"BTC/USDT"
      })
    },
    timeKey:{
      type:String,
      default:"15min"
    },
    klineData:{
      type:Object,
      default: () => ({})
    },
    depthPriceData:{
      type:Object,
      default: () => ({})
    },
    chartReset:{
      type:Boolean,
      default:false
    },
  },
  created () {
    // this.getChartData()
    let symbol = this.$route.params.symbol||'BTCUSDT';
    this.symbol = symbol.replace(/USDT/g,"/USDT").toUpperCase();

    // 动态获取TradingView兼容的用户时区
    this.userTimezone = getTradingViewTimezone();
    
    // 确保localStorage中有主题设置
    if (!localStorage.getItem('theme')) {
      localStorage.setItem('theme', 'dark');
    }
    
    // 暴露切换主题方法到全局，方便测试
    window.toggleTradingViewTheme = this.toggleTheme;
  },
  methods: {

    // 获取指标相关的配置
    getStudiesOverrides(settings) {
      return {
        "volume.volume.color.0": "#FB595E",
        "volume.volume.color.1": "#17C886",
        "volume.volume.transparency": 48,
      };
    },
    // 直接获取主题配置，不依赖computed属性
    getThemeOverridesDirect(isDark) {
      const baseConfig = {
        timezone: this.userTimezone,
        ix_left_edge: true,
        "volumePaneSize": "medium",
        'scalesProperties.fontSize': 11,
        'editorFontsList': ["HarmonyOS Sans", "Arial", "Verdana", "Courier New", "Times New Roman"],
        // K线图样式
        "mainSeriesProperties.style": 1,
        "mainSeriesProperties.candleStyle.upColor": "#17C886",
        "mainSeriesProperties.candleStyle.downColor": "#FB595E",
        "mainSeriesProperties.candleStyle.borderUpColor": "#17C886",
        "mainSeriesProperties.candleStyle.borderDownColor": "#FB595E",
        "mainSeriesProperties.candleStyle.wickUpColor": '#17C886',
        "mainSeriesProperties.candleStyle.wickDownColor": '#FB595E',
        // 空心图
        "mainSeriesProperties.hollowCandleStyle.upColor": "#17C886",
        "mainSeriesProperties.hollowCandleStyle.downColor": "#FB595E",
        "mainSeriesProperties.hollowCandleStyle.borderUpColor": "#17C886",
        "mainSeriesProperties.hollowCandleStyle.borderDownColor": "#FB595E",
        // 美国线样式
        "mainSeriesProperties.barStyle.upColor": "#17C886",
        "mainSeriesProperties.barStyle.downColor": "#FB595E",
        "mainSeriesProperties.barStyle.barColorsOnPrevClose": false,
        "mainSeriesProperties.barStyle.dontDrawOpen": false,
        // HA样式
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
      };

      if (isDark) {
        // 黑色主题配置
        return {
          ...baseConfig,
          // 刻度和文字颜色
          "scalesProperties.textColor": "#b0b0b0",
          "scalesProperties.lineColor": "#404040",
          // 背景颜色
          "paneProperties.background": "#000000",
          "paneProperties.backgroundType": "solid",
          "paneProperties.backgroundGradientStartColor": "#000000",
          "paneProperties.backgroundGradientEndColor": "#000000",
          // 网格线颜色
          "paneProperties.vertGridProperties.color": "#1a1a1a",
          "paneProperties.horzGridProperties.color": "#1a1a1a",
          "paneProperties.vertGridProperties.style": 0,
          "paneProperties.horzGridProperties.style": 0,
          // 图表边框
          "paneProperties.topMargin": 10,
          "paneProperties.bottomMargin": 10,
          // 十字线颜色
          "paneProperties.crossHairProperties.color": "#b0b0b0",
          // 水印
          "paneProperties.legendProperties.showLegend": true,
          "paneProperties.legendProperties.showStudyArguments": true,
          "paneProperties.legendProperties.showStudyTitles": true,
          "paneProperties.legendProperties.showStudyValues": true,
          "paneProperties.legendProperties.showSeriesTitle": true,
          "paneProperties.legendProperties.showSeriesOHLC": true,
        };
      } else {
        // 白色主题配置
        return {
          ...baseConfig,
          "scalesProperties.textColor": "#5e697b",
          "paneProperties.background": "#ffffff",
          "paneProperties.backgroundGradientStartColor": "#ffffff",
          "paneProperties.backgroundGradientEndColor": "#ffffff",
          "paneProperties.vertGridProperties.color": "#F2F5F8",
          "paneProperties.horzGridProperties.color": "#F2F5F8",
        };
      }
    },
    // 获取主题相关的配置
    getThemeOverrides() {
      const baseConfig = {
        timezone: this.userTimezone,
        ix_left_edge: true,
        "volumePaneSize": "medium",
        'scalesProperties.fontSize': 11,
        'editorFontsList': ["HarmonyOS Sans", "Arial", "Verdana", "Courier New", "Times New Roman"],
        // K线图样式
        "mainSeriesProperties.style": 1,
        "mainSeriesProperties.candleStyle.upColor": "#17C886",
        "mainSeriesProperties.candleStyle.downColor": "#FB595E",
        "mainSeriesProperties.candleStyle.borderUpColor": "#17C886",
        "mainSeriesProperties.candleStyle.borderDownColor": "#FB595E",
        "mainSeriesProperties.candleStyle.wickUpColor": '#17C886',
        "mainSeriesProperties.candleStyle.wickDownColor": '#FB595E',
        // 空心图
        "mainSeriesProperties.hollowCandleStyle.upColor": "#17C886",
        "mainSeriesProperties.hollowCandleStyle.downColor": "#FB595E",
        "mainSeriesProperties.hollowCandleStyle.borderUpColor": "#17C886",
        "mainSeriesProperties.hollowCandleStyle.borderDownColor": "#FB595E",
        // 美国线样式
        "mainSeriesProperties.barStyle.upColor": "#17C886",
        "mainSeriesProperties.barStyle.downColor": "#FB595E",
        "mainSeriesProperties.barStyle.barColorsOnPrevClose": false,
        "mainSeriesProperties.barStyle.dontDrawOpen": false,
        // HA样式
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
      };

      if (this.isDarkTheme) {
        // 黑色主题配置
        return {
          ...baseConfig,
          // 刻度和文字颜色
          "scalesProperties.textColor": "#b0b0b0",
          "scalesProperties.lineColor": "#404040",
          // 背景颜色
          "paneProperties.background": "#1a1a1a",
          "paneProperties.backgroundType": "solid",
          "paneProperties.backgroundGradientStartColor": "#1a1a1a",
          "paneProperties.backgroundGradientEndColor": "#1a1a1a",
          // 网格线颜色
          "paneProperties.vertGridProperties.color": "#1a1a1a",
          "paneProperties.horzGridProperties.color": "#1a1a1a",
          "paneProperties.vertGridProperties.style": 0,
          "paneProperties.horzGridProperties.style": 0,
          // 图表边框
          "paneProperties.topMargin": 10,
          "paneProperties.bottomMargin": 10,
          // 十字线颜色
          "paneProperties.crossHairProperties.color": "#b0b0b0",
          // 水印
          "paneProperties.legendProperties.showLegend": true,
          "paneProperties.legendProperties.showStudyArguments": true,
          "paneProperties.legendProperties.showStudyTitles": true,
          "paneProperties.legendProperties.showStudyValues": true,
          "paneProperties.legendProperties.showSeriesTitle": true,
          "paneProperties.legendProperties.showSeriesOHLC": true,
        };
      } else {
        // 白色主题配置
        return {
          ...baseConfig,
          "scalesProperties.textColor": "#5e697b",
          "paneProperties.background": "#ffffff",
          "paneProperties.backgroundGradientStartColor": "#ffffff",
          "paneProperties.backgroundGradientEndColor": "#ffffff",
          "paneProperties.vertGridProperties.color": "#F2F5F8",
          "paneProperties.horzGridProperties.color": "#F2F5F8",
        };
      }
    },
    // 手动切换主题的方法
    toggleTheme() {
      // const currentTheme = localStorage.getItem('theme') || 'dark';
      // const newTheme = currentTheme === 'dark' ? 'default' : 'dark';
      // localStorage.setItem('theme', newTheme);
      // alert(`已切换到${newTheme}主题`);
      // 同时更新body class
      // document.getElementsByTagName("body")[0].className = `theme-${newTheme}`;
      
      // 重新初始化图表
      if (this.chart) {
        this.chart.remove();
        this.chart = null;
        // 清空容器
        const container = document.getElementById('chartContainer');
        if (container) {
          container.innerHTML = '';
        }
        this.$nextTick(() => {
          this.initChart();
        });
      }
    },
    openZB(){
      //切换分时图
      this.chart.setSymbol('ETH/USDT')
    },
    initChart() {
        // 直接检测主题，不依赖computed属性
        const directTheme = localStorage.getItem('theme') || 'dark';
        const directIsDark = directTheme === 'dark';
        
        const overrides = this.getThemeOverridesDirect(directIsDark);
        const tvSettings = JSON.parse(localStorage.getItem('tvSettings')) || {}
        
        let curLang = localStorage.getItem("language");
        this.chart = new TradingView.widget({
        container: 'chartContainer',
        locale: curLang=='zh-cn'?'zh':'en',
        library_path: '/static/charting_library/',
        datafeed:{
          "timezone": this.userTimezone,  // 动态获取用户时区
          // "timezone": "UTC+8",
          // 加载历史数据
          "onReady":this.onReady.bind(this),
          "getBars": this.getBars.bind(this),
          "resolveSymbol":this.resolveSymbol.bind(this),
          // 实时更新数据
          "subscribeBars": this.subscribeBars.bind(this),
          "unsubscribeBars":this.unsubscribeBars.bind(this),
          "subscribers":this.subscribers
        },
        timezone: this.userTimezone,  // 动态获取用户时区
        // timezone:"UTC+8",
        session: "24x7",
        symbol: this.symbol,
        exchanges: ['BTDUex'],
        interval: this.stepInitReverse(this.timeKey),
        fullscreen: true,
        theme: directIsDark ? 'Dark' : 'Light', // 动态主题
        custom_css_url:'/static/css/reset.css?t=1',
        debug: false,
        auto_save_delay:5,
        load_last_chart:true,
        charts_storage_api_version: "1.1",
        settings_adapter: {
          initialSettings: tvSettings,
          setValue: function(key, value) {
            let parsedValue = value;
            if (typeof value === 'string' && (value.trim().startsWith('{') || value.trim().startsWith('['))) {
              try {
                parsedValue = JSON.parse(value);
              } catch (e) {
                console.warn("setValue parse failed, storing raw value", key, value);
              }
            }
            if (key.includes('Moving Average Exponential')) {
              tvSettings.ema = parsedValue;
            } else if (key.includes('Moving Average Convergence')) {
              tvSettings.macd = parsedValue;
            }
            localStorage.setItem('tvSettings', JSON.stringify(tvSettings));
          },
          removeValue: function(key) {
            if (key.includes('Moving Average Exponential')) {
              delete tvSettings.ema
            }
            localStorage.setItem('tvSettings', JSON.stringify(tvSettings));
          }
        },
        disabled_features: [
          //禁用
          'header_widget',
          'scales_date_format',
          // 'timeframes_toolbar',
          'header_fullscreen_button',
          'header_settings',
          'header_symbol_search',
          'header_widget_dom_node',
          'header_compare',
          'header_undo_redo',
          'header_resolutions', // todo: przetestowac
          'header_interval_dialog_button',
          'volume_force_overlay',
          'show_interval_dialog_on_key_press',
          'symbol_info',
          'symbol_search_hot_key',
          'study_dialog_search_control',
          'display_market_status',
          'edit_buttons_in_legend',
          'border_around_the_chart',
          'main_series_scale_menu',
          'star_some_intervals_by_default',
          //   'datasource_copypaste',
          //   'right_bar_stays_on_scroll',
          //   'context_menus',
          'go_to_date',
          'compare_symbol',
          'border_around_the_chart',
          // 'timezone_menu',
          // "control_bar",//todo: przetestowac
          // "edit_buttons_in_legend",//todo: przetestowac
          'remove_library_container_border'
        ],
        enabled_features: [
          'saveload_separate_drawings_storage',
          'control_bar',
          'create_volume_indicator_by_default',
          "dont_show_boolean_study_arguments",
          "use_localstorage_for_settings",
          "remove_library_container_border",
          "save_chart_properties_to_local_storage",
          "side_toolbar_in_fullscreen_mode",//全屏模式启动绘图功能
          "hide_last_na_study_output",
          // "hide_left_toolbar_by_default",//当用第一次进入隐藏左部工具栏
          "constraint_dialogs_movement",//todo: nie do końca jestem pewien
          // "move_logo_to_main_pane",//logo位置
          "chart_property_page_background"
        ],
        studies_overrides: this.getStudiesOverrides(tvSettings),
        overrides: overrides
      });

      this.chart.onChartReady(() => {
        const activeChart = this.chart.activeChart();
        this.restoreStudies(activeChart);
        // 自动保存
        this.chart.onIntervalChanged(() => this.saveStudies(activeChart));
        this.chart.onStudyChanged(() => this.saveStudies(activeChart));
        this.chart.onSymbolChanged(() => this.saveStudies(activeChart));

        return

        // EMA 配置，读取缓存
        if (tvSettings.ema) {
          const { ema } = tvSettings
          const { styles } = ema
          // 创建 EMA
          activeChart.createStudy(
            'Moving Average Exponential', // 基础 MA study
            true,            // 主图
            false,
            ema.inputs,
            {
              styles: {
                plot_0: {
                  color: styles.plot_0.color,
                  linewidth: styles.plot_0.linewidth,
                  linestyle: styles.plot_0.linestyle,
                  display: styles.plot_0.display,
                  plottype: styles.plot_0.plottype,
                  trackPrice: styles.plot_0.trackPrice,
                },
                smoothedMA: {
                  color: styles.smoothedMA.color,
                  linewidth: styles.smoothedMA.linewidth,
                  linestyle: styles.smoothedMA.linestyle,
                  display: styles.smoothedMA.display,
                  plottype: styles.smoothedMA.plottype,
                  trackPrice: styles.smoothedMA.trackPrice,
                }
              }
            },
            null,
            false,
          );
        }

        // MACD 配置，读取缓存
        if (tvSettings.macd) {
          const { macd } = tvSettings
          const { styles } = macd
          activeChart.createStudy(
            'MACD',
            false, // 副图
            false,
            macd.inputs,
            {
              styles: {
                plot_0: {
                  color: styles.plot_0.color,
                  linewidth: styles.plot_0.linewidth,
                  linestyle: styles.plot_0.linestyle,
                  display: styles.plot_0.display,
                  plottype: styles.plot_0.plottype,
                  trackPrice: styles.plot_0.trackPrice,
                },
                plot_1: {
                  color: styles.plot_1.color,
                  linewidth: styles.plot_1.linewidth,
                  linestyle: styles.plot_1.linestyle,
                  display: styles.plot_1.display,
                  plottype: styles.plot_1.plottype,
                  trackPrice: styles.plot_1.trackPrice,
                },
                plot_2: {
                  color: styles.plot_2.color,
                  linewidth: styles.plot_2.linewidth,
                  linestyle: styles.plot_2.linestyle,
                  display: styles.plot_2.display,
                  plottype: styles.plot_2.plottype,
                  trackPrice: styles.plot_2.trackPrice,
                },
              },
              palettes: macd.palettes,
            },
            null,
            false
          );
        }
      });
    },
    saveStudies(chart) {
      const studies = chart.getAllStudies()
        .map(s => ({
            name: s.name,
            inputs: s.inputs,
            styles: s.styles
        }));

      localStorage.setItem('tv_studies', JSON.stringify(studies));
    },
    restoreStudies(chart) {
      const cached = JSON.parse(localStorage.getItem('tv_studies') || "[]");

      cached.forEach(s => {
        chart.createStudy(
          s.name,
          false,
          false,
          s.inputs,
          s.styles
        );
      });
    },
    // 更新图表精度的方法
    updateChartPrecision(symbolData, isInit = false) {
      const pricePrecision = symbolData.tradeName ? sessionStorage.getItem('digits_' + symbolData.tradeName) : symbolData.priceDecimals;
      this.newMsg = null;
      this.isLoadingDone = false;
      let pricescale = 100;
      pricescale = Math.pow(10, pricePrecision || symbolData.pricePrecision);
      this.pricescale = pricescale; // 设置数据精度
      this.symbol = symbolData.tradeName;
      
      if (this.chart == null) {
        this.initChart();
      } else if(isInit) {
          // 销毁现有图表并重新初始化，确保新精度生效
          if (this.chart) {
            this.chart.remove();
            this.chart = null;
          }
          // 延迟一点时间再初始化，确保 DOM 清理完成
          this.$nextTick(() => {
            this.initChart();
          });
      }else{
        // 如果图表已存在，更新精度和符号
        this.chart.onChartReady(() => {
          this.chart.activeChart().setSymbol(symbolData.tradeName); // 设置名称
        });
      }
    },
    onReady(callback) {
      let cb={
        // symbols_types: [],
        supports_time: true,
        supported_resolutions: [1, 5, 15, 30, 60, 240, 360, 480, 720, '1D', '3D', '1W', '1M'],
        supports_marks: true,
        supports_timescale_marks: false,
      }
      console.log('[onReady]: Method call');
      setTimeout(() => callback(cb));
    },
    resolveSymbol(symbolName, onSymbolResolvedCallback, onResolveErrorCallback) {
      var data = {
        name: symbolName,
        // exchange: 'BTDUex',
        has_intraday: true, // 分钟数据
        has_daily: true, // 日k线数据
        has_weekly_and_monthly: true, // 月，周数据
        has_no_volume: false,
        "minmov": 1,
        "minmov2": 0,
        // "pointvalue": 1,
        // "type": "stock",
        pricescale: this.pricescale,
        session: "24x7",
        ticker: symbolName,
        timezone: this.userTimezone,  // 动态获取用户时区
        // timezone:"UTC+8",
        volume_precision: 2,
        left:0,
        // "has_daily": true,
        "format": "price"
      };

      if (!this.onSymbolResolvedCallback) {
        this.onSymbolResolvedCallback = onSymbolResolvedCallback;
      }

      setTimeout(function() {
        onSymbolResolvedCallback(data);
      }, 0);
    },
    // 获取历史数据
    getBars(symbolInfo, resolution, periodParams, onHistoryCallback, onErrorCallback) {
    const { from, to, firstDataRequest,countBack } = periodParams;
    this.firstDataRequest = firstDataRequest;
    this.onHistoryCallback = onHistoryCallback;
    this.resolution = resolution;
    let startTime =  from*1000;;
    let endTime = to*1000;

    if(firstDataRequest == true){
      // startTime = 0
      endTime = 0
    }
    // 封装函数渲染视图
    let params = {
      symbol: symbolInfo.name,
      period: this.timeKey,
      startTime: startTime,
      endTime: endTime
    }
    // this.$Server.get("/spot/trade/kline/history",params).then(res => {
    //   if(res.status === 200) {
    //     let getdata = res.data.data;
    //     let bar = [];
    //     const len = getdata.length;
    //     if(len > 0) {
    //       getdata.map(item => {
    //         let initData = {
    //           time: Number(item.start),
    //           close: Number(item.close),
    //           open: Number(item.open),
    //           high: Number(item.high),
    //           low: Number(item.low),
    //           volume: Number(item.volume)
    //         };
    //         bar.push(initData)
    //       })
    //       setTimeout(() => {
    //         onHistoryCallback(bar,{ noData: false});
    //       }, 0);
    //       if(firstDataRequest==true){
    //         console.log('最后一条k线时间：',timestampToTime(bar[len-1].time/1000),bar[len-1].time,'open:'+bar[len-1].open)
    //         console.log('是否第一次获取数据',firstDataRequest)
    //         let _that = this;
    //         setTimeout(() => {
    //           console.log('-----send-----订阅Kline',symbolInfo.name,'---',_that.timeKey)
    //           _that.$emit('getKlineState',{
    //             symbol:symbolInfo.name,
    //             timeKey:_that.timeKey,
    //           })
    //         },500)
    //       }
    //     }else{
    //       onHistoryCallback([], {
    //         noData: true
    //       });
    //     }
    //   } else {
    //     this.isLoadingDone = false
    //     onHistoryCallback([], {
    //       noData: true
    //     });
    //   }
    // })
    // },
    this.$Server.get("/spot/trade/kline/history", params).then(res => {
      if (res.status === 200) {
        let getdata = res.data.data;
        let bar = [];
        const len = getdata.length;
        console.log(getdata,'getedata',len-1);
        if (len > 0) {
          for (let i = 0; i < len; i++) {
            let item = getdata[i];
            let initData = {
              // time: Number(item.start),
              time:
              this.resolution == "1M" ||
              this.resolution == "1W" ||
              this.resolution == "3D" ||
              this.resolution == "1D"
                ? Number(item.start) + 28800000
                : Number(item.start),
              close: Number(item.close),
              open: Number(item.open),
              high: Number(item.high),
              low: Number(item.low),
              volume: Number(item.volume)
            };
            // 用缓存的上一根K线的close修正第一根open
            if(i === len-1){
              console.log(initData,'initData--getedata');
              
              console.log(i === len-1,'i === len-1getedata',);
            }
            
            // if (i === len-1 && this.lastBar && this.lastBar.close !== undefined) {
            //   initData.close = this.lastBar.open;
            //   console.log(initData,'initData--getedatasss');
            //   console.log('1getedata1getedata1getedata1getedata1getedata');
              
            // }
            // 其他K线照旧
            if (i > 0) {
              const prevClose = bar[i - 1].close;
              if (initData.open !== prevClose) {
                initData.open = prevClose;
              }
            }
            bar.push(initData);
          }
          // 更新缓存为本次bar的最后一根
          // this.lastBar = bar[0];
          // this.lastBar = bar[bar.length-1];
          setTimeout(() => {
            onHistoryCallback(bar, { noData: false });
          }, 0);
        } else {
          onHistoryCallback([], { noData: true });
        }
      } else {
        this.isLoadingDone = false
        onHistoryCallback([], { noData: true });
      }
    })
  },
    stepInit(m){
      if(m == 1) return '1min'
      if(m == 3) return '3min'
      if(m == 5) return '5min'
      if(m == 15) return '15min'
      if(m == 30) return '30min'
      if(m == 60) return '1h'
      if(m == 240) return '4h'
      if(m == 360) return '4h'
      if(m == 480) return '8h'
      if(m == 720) return '12h'
      if(m == '1D') return '1day'
      if(m == '3D') return '3day'
      if(m == '1W') return '1week'
      if(m == '1M') return '1mon'
    },
    stepInitReverse(m){
      if(m == '1min') return 1
      if(m == '3min') return 3
      if(m == '5min') return 5
      if(m == '15min') return 15
      if(m == '30min') return 30
      if(m == '1h') return 60
      if(m == '4h') return 240
      if(m == '6h') return 360
      if(m == '8h') return 480
      if(m == '12h') return 720
      if(m == '1day') return '1D'
      if(m == '3day') return '3D'
      if(m == '1week') return '1W'
      if(m == '1mon') return '1M'
    },
    // 实时更新数据
    subscribeBars(symbolInfo, resolution, onRealtimeCallback, listenerGUID, onResetCacheNeededCallback) {
      this.onRealtimeCallback = onRealtimeCallback
      this.onResetCacheNeededCallback = onResetCacheNeededCallback
      
      // 记录当前连接时间
      this.lastConnectionTime = Date.now()
      
      // 如果之前处于断连状态，现在重新连接了，需要填充断连期间的数据
      if (this.isDisconnected && this.disconnectStartTime) {
        this.isDisconnected = false
        this.reconnectTime = Date.now()
        
        // 计算断连时间，如果超过一定阈值，请求历史数据填充
        const disconnectDuration = (this.reconnectTime - this.disconnectStartTime) / 1000 // 转换为秒
        console.log(`检测到断连重连，断连持续时间: ${disconnectDuration}秒`)
        
        if (disconnectDuration > 45) { // 如果断连超过45秒，才请求历史数据
          this.fillDisconnectionGap(symbolInfo, this.disconnectStartTime, this.reconnectTime)
        }
        
        this.disconnectStartTime = null
      }
    },
    unsubscribeBars(symbolInfo, resolution, onRealtimeCallback, listenerGUID){
      console.log(symbolInfo)
      // 标记为断连状态
      this.isDisconnected = true
      this.disconnectStartTime = Date.now()
      console.log('标记断连状态，时间:', new Date(this.disconnectStartTime).toLocaleString())
      // delete this.subscribers[listenerGUID]
      // console.log('删除',this.subscribers)
    },
    // 填充断连期间的数据
    fillDisconnectionGap(symbolInfo, startTime, endTime) {
      console.log('开始填充断连期间数据:', new Date(startTime).toLocaleString(), '至', new Date(endTime).toLocaleString())
      
      // 请求历史数据
      const params = {
        symbol: symbolInfo.name,
        period: this.timeKey,
        startTime: startTime,
        endTime: endTime
      }
      
      this.$Server.get("/spot/trade/kline/history", params).then(res => {
        if (res.status === 200) {
          const gapData = res.data.data
          if (gapData && gapData.length > 0) {
            console.log(`获取到断连期间 ${gapData.length} 条数据`)
            
            // 转换数据格式
            const bars = gapData.map(item => ({
              time: Number(item.start),
              close: Number(item.close),
              open: Number(item.open),
              high: Number(item.high),
              low: Number(item.low),
              volume: Number(item.volume)
            }))
            
            // 使用回调更新图表
            if (this.onRealtimeCallback) {
              // 按时间顺序逐个更新
              bars.sort((a, b) => a.time - b.time).forEach(bar => {
                this.onRealtimeCallback(bar)
              })
              
              console.log('断连期间数据已填充到图表')
            }
          } else {
            console.log('断连期间无数据')
          }
        } else {
          console.error('获取断连期间数据失败:', res)
        }
      }).catch(err => {
        console.error('请求断连期间数据出错:', err)
      })
    },
  },
  mounted(){
    // let symbolData = JSON.parse(localStorage.getItem('coinInfo'))
    // this.pricescale = symbolData?Math.pow(10, symbolData.pricePrecision):100
    if(window.TradingView){
      this.$nextTick(()=>{
        // this.initChart()
        
        // 添加心跳检测，定期检查是否断连
        setInterval(() => {
          const now = Date.now()
          const timeSinceLastUpdate = now - this.lastConnectionTime
          
          // 如果超过30秒没有收到数据，认为可能断连了
          if (timeSinceLastUpdate > 30000 && !this.isDisconnected) {
            console.log('检测到可能断连，已超过30秒未收到数据')
            this.isDisconnected = true
            this.disconnectStartTime = now
          }
        }, 10000) // 每10秒检查一次
      })
    }
//     let symbolData = this.symbolData //JSON.parse(localStorage.getItem('coinInfo'))
// console.log(symbolData.pricePrecision,'symbolData.pricePrecision');

//     this.pricescale = symbolData?Math.pow(10, symbolData.pricePrecision):100
//     if(window.TradingView){
//       this.$nextTick(()=>{
//         this.initChart()
//       })
//     }
  },
  computed:{
    updateChart(){
      console.log(this.$store.state.app.updateChart, 'updateChart');
      return this.$store.state.app.updateChart
    }
  },
  watch: {
    // 监听主题变化
    currentTheme(newTheme, oldTheme) {
      if (newTheme !== oldTheme && this.chart) {
        // 主题变化时完全重新初始化图表
        try {
          this.chart.remove();
        } catch (e) {
          // 忽略移除图表时的错误
        }
        this.chart = null;
        // 清空容器
        const container = document.getElementById('chartContainer');
        if (container) {
          container.innerHTML = '';
        }
        // 延迟重新初始化，确保DOM完全清理
        setTimeout(() => {
          this.initChart();
        }, 100);
      }
    },
    timeScale: function(val) {
      this.chart.setResolution(val + 'M')
    },
    symbolData:{
      handler(n,o){
        if(n){
          this.updateChartPrecision(n);
        }
      },
      deep:true,
    },
    updateChart:{
      handler(newVal,oldVal){
        console.log(newVal,oldVal,'updateChart');
        const n = this.symbolData;
        if(n) {
          this.updateChartPrecision(n, true);
        }
      },
      deep:true,
    },
    klineData:{
      handler(n,o){
        if(n){
          // console.log(n,o,'xxxxx');
          if(!isValidTimestamp(n.date)) return false;
          let tickerBar = n.ticker
          // console.log('time',tickerBar.time)
          if(!tickerBar.time) return false;
          
          // 更新最后连接时间
          this.lastConnectionTime = Date.now()
          
          // 如果之前标记为断连状态，现在收到数据了，说明已经重连
          if (this.isDisconnected) {
            this.isDisconnected = false
            this.reconnectTime = Date.now()
            
            // 计算断连时间，如果超过一定阈值，请求历史数据填充
            if (this.disconnectStartTime) {
              const disconnectDuration = (this.reconnectTime - this.disconnectStartTime) / 1000 // 转换为秒
              console.log(`通过klineData检测到断连重连，断连持续时间: ${disconnectDuration}秒`)
              
              if (disconnectDuration > 45) { // 如果断连超过45秒，才请求历史数据
                this.fillDisconnectionGap({name: this.symbol}, this.disconnectStartTime, this.reconnectTime)
              }
              
              this.disconnectStartTime = null
            }
          }
          
          let bar = {
            // time:Number(tickerBar.time),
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
          }
          
          // 判断是否为新的K线
          const isNewBar = !this.lastBar || this.lastBar.time !== bar.time;          
          
          // 处理新K线的开盘价逻辑
          if (isNewBar) {
            console.log('检测到新K线生成', new Date(bar.time).toLocaleString());
            
            // 如果检测到新K线，先保存当前lastBar作为完整的上一根K线
            if (this.lastBar && this.lastBar.time !== bar.time) {
              this.previousCompleteBar = {...this.lastBar};
              console.log('保存上一根完整K线数据:', this.previousCompleteBar);
            }
            
            // 使用真正的上一根完整K线的收盘价来修正新K线的开盘价
            if (this.previousCompleteBar && this.previousCompleteBar.close !== undefined) {
              const originalOpen = bar.open;
              const expectedOpen = this.previousCompleteBar.close;
              
              // 对比开盘价是否一致，不一致则进行修正
              if (Math.abs(originalOpen - expectedOpen) > 0.000001) { // 使用小数精度比较
                console.log('检测到开盘价不连续 - 原始开盘价:', originalOpen, '预期开盘价(上一根收盘价):', expectedOpen);
                bar.open = expectedOpen; // 用上一根K线的收盘价修正当前K线的开盘价
                console.log('已修正新K线开盘价为:', bar.open);
              } else {
                console.log('开盘价连续性正常，无需修正');
              }
            }
            
            // 在这里可以添加新K线生成时需要执行的逻辑
          } else {
            // 更新现有K线时，保持开盘价不变，只更新其他数据
            if (this.lastBar && this.lastBar.open !== undefined) {
              bar.open = this.lastBar.open; // 保持原始开盘价不变
            }
            console.log('更新现有K线:', new Date(bar.time).toLocaleString());
            // 在这里可以添加更新现有K线时需要执行的逻辑
          }
          
          // 缓存最新的K线数据 - 在处理完当前数据后再更新lastBar
          this.lastBar = {...bar}; // 使用浅拷贝避免引用问题
          // console.log(this.lastBar,'this.lastBar--');
          // 更新k图
          if(this.onRealtimeCallback){
            this.onRealtimeCallback(bar);
          }
          // console.log('kline 推送时间：',timestampToTime(tickerBar.time/1000),'open:'+tickerBar.close)
        }
        let isNewSymbol = n.channel.includes(this.symbol);
        let isNewTimeKey = n.channel.includes(this.timeKey);
        // console.log(isNewTimeKey,this.timeKey,n.channel)
        if(isNewSymbol&&isNewTimeKey){
          this.isLoadingDone = true;
        }
      },
      deep:true,
    },
    depthPriceData:{
      handler(n,o){
        if(n){
          if(this.onRealtimeCallback==null) return false;
          if(this.isLoadingDone == true&&this.newMsg != null&&n.symbol==o.symbol) {
            this.newMsg.close = Number(n.markPrice);
            this.onRealtimeCallback(this.newMsg);
          }else{
            this.newMsg = null
          }

        }
      },
      deep:true
    },
    timeKey:{
      handler(n,o){
        this.lastBar = null; // 切换周期时清空缓存
        this.previousCompleteBar = null; // 同时清空上一根完整K线缓存
        this.chart.activeChart().setResolution(this.stepInitReverse(n)) //
        this.isLoadingDone = false;
      }
    },
    chartReset:{
      handler(n,o){
        if(n==true){
          if(this.onResetCacheNeededCallback){
            this.onResetCacheNeededCallback();
            this.chart.activeChart().resetData();
            console.log(n,'重新订阅后重置')
          }
        }
      }
    },
    openType:{
      handler(n,o){
        console.log(n,'打开指标')
        if(this.chart.activeChart().executeActionById('insertIndicator')){
          this.chart.activeChart().executeActionById('insertIndicator')(n)
        }
      }
    },
    chartTypesId:function(){
      this.chart.activeChart().setChartType(this.chartTypesId);
    }

  }
}
</script>
<style>
iframe {
  height: 100% !important;
}
</style>
