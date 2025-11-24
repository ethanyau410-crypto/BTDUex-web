import Server from "../../tool/server";
import { getTradingViewTimezone } from "./date.js";

class DataFeed {
  constructor() {
    // 动态获取TradingView兼容的用户时区
    this.userTimezone = getTradingViewTimezone();
    console.log('DataFeed 用户时区:', this.userTimezone);
  }

  // 服务端配置
  onReady(cb) {
    cb({
      // symbols_types: [],
      supports_time: true,
      supported_resolutions: [1, 5, 15, 30, 60, 240, 360, 480, 720, 1440, 10080, 44640],
      supports_marks: true,
      supports_timescale_marks: false,
    })
    console.log('ready',cb)
  }

  // 解析数据
  resolveSymbol(symbolName, onSymbolResolvedCallback, onResolveErrorCallback) {
    var data = {
      name: symbolName,
      exchange: 'BTDUex',
      has_intraday: true, // 分钟数据
      has_daily: false, // 日k线数据
      has_weekly_and_monthly: false, // 月，周数据
      // has_no_volume: false,
      "minmov": 1,
      "minmov2": 0,
      // "pointvalue": 1,
      // "type": "stock",
      pricescale: 100,
      session: "24x7",
      ticker: symbolName,
      timezone: this.userTimezone,  // 动态获取用户时区
      // timezone:"UTC+8",
      volume_precision: 2,
      // "has_daily": true,
      "format": "price"
    };

    if (!this.onSymbolResolvedCallback) {
      this.onSymbolResolvedCallback = onSymbolResolvedCallback;
    }

    setTimeout(function() {
      onSymbolResolvedCallback(data);
    }, 0);
  }

  // 渲染首次视图的数据
  getBars(symbolInfo, resolution, periodParams, onHistoryCallback, onErrorCallback) {
    const { from, to, firstDataRequest,countBack } = periodParams;
    this.firstDataRequest = firstDataRequest;
    this.onHistoryCallback = onHistoryCallback;
    this.resolution = resolution;
    // 封装函数渲染视图
    this.history(from * 1000, to * 1000, onHistoryCallback);
  }

  // 封装渲染视图的函数
  async history(from,to, onHistoryCallback) {
  //   if (to && to < 1262275200000) {
  //     this.bar = [];
  //     onHistoryCallback([], {
  //       noData: true
  //     });
  //     return;
  //   }
    console.log("from:",from,'--to--:',to)
    let bar = [];
    const step = this.resolution * 60
    if (this.firstDataRequest) {
      let params = {
        symbol: 'BTC/USDT',
        period: '1min',
        start: Date.now()-(320*60*1000),
        end: Date.now()
      }
      try {
    	// 请求k线数据
      Server.get("/uswap/market/kline",params).then(res => {
          if(res.status === 200) {
           let getdata = res.data.data;
           const len = getdata.length;
           if(len > 0) {
            getdata.forEach(item => {
              bar.push({
                time: Number(item.start),
                close: Number(item.close),
                open: Number(item.open),
                high: Number(item.high),
                low: Number(item.low),
                volume: Number(item.volume)
              });
            })
            onHistoryCallback(bar,{ noData: false});
           }else{
            onHistoryCallback([], {
              noData: true
            });
           }
           
          } else {
            onHistoryCallback([], {
              noData: true
            });
          }
        })
      } catch (err) {}
    }else{
      // 历史数据追加
      
    }
    this.bars = bar;
  }

  // 新数据更新
  subscribeBars(symbolInfo, resolution, onRealtimeCallback, listenerGuid, onResetCacheNeededCallback) {
    // this.onResetCacheNeededCallback = onResetCacheNeededCallback
    // if (this._subscribers.hasOwnProperty(listenerGuid)) {
    //   return;
    // }
    // this._subscribers[listenerGuid] = {
    //   lastBarTime: null,
    //   listener: onRealtimeCallback,
    //   resolution: resolution,
    //   symbolInfo: symbolInfo
    // };
  }
  
  // 更新
  update(listenerGuid, lastBar) {
    // 已取消监听取消追加
    // if (!this._subscribers.hasOwnProperty(listenerGuid)) {
    //   return;
    // }
    // let subscriptionRecord = this._subscribers[listenerGuid];
    // if (
    //   subscriptionRecord.lastBarTime !== null &&
    //   lastBar.time < subscriptionRecord.lastBarTime
    // ) {
    //   return;
    // }
    // const isNewBar =
    //   subscriptionRecord.lastBarTime !== null &&
    //   lastBar.time > subscriptionRecord.lastBarTime;
    // if (isNewBar) {
    //   subscriptionRecord.lastBarTime = lastBar.time;
    // }
    // subscriptionRecord.listener(lastBar);
  }

  // 循环读取实时数据
  async readTicker() {
    // ws 将数据存放在 windown.g_k_ticker 中
    console.log('ticker 数据更新')
    if(window.g_k_ticker) {
      let item = window.g_k_ticker;
      if (item) {
        let d = {
          close: Number(item.close),
          open: Number(item.open),
          high: Number(item.high),
          low: Number(item.low),
          volume: Number(item.volume),
          time: Number(item.start)
        };
        // 更新 tradingView 视图
        this.update(listenerGuid, d);
      }
    }
    // 更新完成后清空上次的数据
    window.g_k_ticker = [];
    // 轮询延时
    await new Promise(resolve => {
      setTimeout(resolve, 300);
    });
    // 轮询
    this.readTicker();
  }

}

export default DataFeed;
