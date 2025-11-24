<template>
  <div
    class="overlay"
    :style="show ? 'visibility:visible' : 'visibility:hidden'"
    :class="{ 'fa-style': $store.state.app.language === 'fa' }"
  >
    <div
      class="top-panel"
      :class="{ show: show }"
      :style="show ? 'min-height:11.4933rem' : ''"
    >
      <van-swipe
        :loop="false"
        :width="308"
        :initial-swipe="1"
        :show-indicators="false"
        @change="swipeChange"
        :class="`swipe${swipeIndex}`"
      >
        <van-swipe-item
          v-for="item in swipeList"
          :key="item.src"
          ref="swipeItem"
        >
          <div class="item-content">
            <div class="img bm bm-pc">
              <img :src="item.src" alt="" />
            </div>
            <div class="content-box bm bm-ver bm-pc">
              <div class="bm  bm-ac bm-pc content_1">
                <div class="symbol">{{ data.symbol }}</div>
                <div class="mul">{{ data.mul }}x</div>
                <div
                  class="card-side bm bm-ac"
                  :class="
                    data.side == 'LONG'
                      ? 'up'
                      : data.compactType == 'BUY'
                      ? 'up'
                      : 'down'
                  "
                >
                  <font>
                    {{
                      data.close == "0" && data.compactType == "BUY"
                        ? $t("future.开多")
                        : data.close == "1" && data.compactType == "BUY"
                        ? $t("future.平空")
                        : data.close == "0" && data.compactType == "SELL"
                        ? $t("future.开空")
                        : data.close == "1" && data.compactType == "SELL"
                        ? $t("future.平多")
                        : ""
                    }}
                  </font>
                </div>
              </div>
              <div
                class="bm bm-ac bm-pc  content_2"
                :class="data.profit >= 0 ? 'up' : 'down'"
              >
                <span v-if="navActive == 1">
                  {{
                    data.profitRate >= 0
                      ? `+${formatTooltip(data.profitRate)}`
                      : `${formatTooltip(data.profitRate)}`
                  }}
                </span>
                <span v-else>
                  {{ data.profit >= 0 ? `+${data.profit}` : `${data.profit}` }}
                </span>
              </div>
              <div class="bm bm-ac bm-pc content_3">
                <div class="li">
                  <div class="label right">{{ $t("spot.开仓价格") }}</div>
                  <div class="value right">
                    {{ data.openPrice ? data.openPrice : "--" }}
                  </div>
                </div>
                <div>
                  <div class="label left">{{ $t("spot.标记价格") }}</div>
                  <div class="value left" v-loading="markPriceLoading">
                    {{ depthPrice.markPrice ? depthPrice.markPrice : "--" }}
                  </div>
                </div>
              </div>
              <div class="content_4">
                {{ data.createTime | ts }}
              </div>
            </div>
            <div class="footer bm bm-pj">
              <div class="left">
                <img
                  class="img"
                  width="62"
                  src="@/assets/logo.png"
                  alt="BTDUex Exchange"
                />
                <div class="text">
                  {{ $t("home.t2") }}
                </div>
              </div>
              <div class="right">
                <div class="code">
                  <vue-qr v-if="qrCode" :text="qrCode" :margin="0"></vue-qr>
                </div>
              </div>
            </div>
          </div>
        </van-swipe-item>
      </van-swipe>
    </div>
    <div
      class="trade-panel"
      :class="{ show: show }"
      :style="show ? 'min-height:4.96rem' : ''"
      v-loading="isLoading"
    >
      <div class="close-button" @click.stop="close">
        <i class="el-icon-close close-img"></i>
      </div>

      <div class="content">
        <div class="nav bm bm-ac">
          <div
            class="li"
            :class="{
              active: navActive === '0'
            }"
            @click="navChange('0')"
          >
            {{ $t("futurePhone.收益额分享") }}
          </div>
          <div
            class="li"
            :class="{
              active: navActive === '1'
            }"
            @click="navChange('1')"
          >
            {{ $t("futurePhone.收益率分享") }}
          </div>
        </div>
        <div class="imgs bm bm-ac">
          <div class="bm bm-ver bm-ac">
            <img
              src="@/assets/mobile/download.png"
              alt=""
              @click="convertToPngAndDownload"
            />
            <div>{{ $t("apiKey.保存") }}</div>
          </div>
          <div class="bm bm-ver bm-ac">
            <img src="@/assets/mobile/more.png" alt="" />
            <div>{{ $t("spotB.t29") }}</div>
          </div>
        </div>
      </div>
      <div class="line"></div>
      <div class="btns">
        <div @click="close" class="btn bm bm-ac bm-pc">
          {{ $t("spot.取消") }}
        </div>
      </div>
    </div>
  </div>
</template>
<script>
//slider 滑块
import vueSlider from "vue-slider-component";
import "vue-slider-component/theme/default.css";
import { timestampToTimeByFormat } from "@/lib/utils/date.js";
// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";
import Vue from "vue";
import { Swipe, SwipeItem } from "vant";
import html2canvas from "html2canvas";
import vueQr from "vue-qr";
import "vant/lib/swipe/style";
import "vant/lib/swipe-item/style";
import { getMarketWebSocketUrl } from '@/lib/utils/wsHelper'

Vue.use(Swipe);
Vue.use(SwipeItem);

export default {
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    data: {
      type: Object,
      default: () => {}
    }
  },
  components: {
    vueSlider,
    vueQr
    // DatetimePicker
  },
  computed: {
    qrCode() {
      return this.$store.state.user.userInfo.invitationLink;
    }
  },
  data() {
    return {
      show: false,
      isLoading: false,
      navActive: "0",
      swipeIndex: 1,
      swipeList: [
        {
          src: require("@/assets/mobile/share2.png")
        },
        {
          src: require("@/assets/mobile/share1.png")
        },
        {
          src: require("@/assets/mobile/share3.png")
        }
      ],
      websock: null,
      timeKey: "15min",
      oldTimeKey: null,
      depthPrice: {
        markPrice: ""
      },
      loading: false,
      markPriceLoading: false
    };
  },
  filters: {
    ts: function(num) {
      return timestampToTimeByFormat(num, "yyyy-MM-dd hh:mm:ss");
    }
  },
  watch: {
    isShow(val) {
      this.show = val;
      if (val) {
        this.navActive = "0";
        this.depthPrice.markPrice = "";
        this.sleepSocket();
      } else {
        this.closeWs();
      }
    }
  },
  created() {
    let oldTimeKey = localStorage.getItem("timeKey");
    this.oldTimeKey = oldTimeKey ? oldTimeKey : "15min";
  },
  beforeDestroy() {
    this.closeWs();
  },
  methods: {
    navChange(index) {
      this.navActive = index;
    },
    swipeChange(index) {
      this.swipeIndex = index;
    },
    convertToPngAndDownload() {
      let dom = this.$refs.swipeItem[this.swipeIndex].$el;
      html2canvas(dom).then(canvas => {
        // 将 canvas 转换为 PNG 数据 URL
        const pngUrl = canvas.toDataURL("image/png");

        // 创建一个新的 a 标签
        const a = document.createElement("a");
        a.href = pngUrl;
        a.download = "page.png"; // 设置下载的文件名

        // 触发下载
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      });
    },
    formatTooltip(val) {
      val = val * 100;
      val = parseFloat(val.toFixed(2));
      return val + "%";
    }, //连接websocket
    sleepSocket() {
      if ("WebSocket" in window) {
        // var ws = 'wss://api.BTDUex.com/market/ws/info'
        // let urlHost = window.location.host;
        // let apiUrl = urlHost.replace("www.", "wss://api.") + "/market/ws/info";
        // if (
        //   process.env.NODE_ENV == "development" ||
        //   process.env.NODE_ENV == "testing" ||
        //   process.env.NODE_ENV == "usertest"
        // ) {
        //   apiUrl = process.env.VUE_APP_WEBSOCKET_API;
        // }
        // let apiUrl = "wss://api.BTDUex200.com/market/ws/info";
        let apiUrl = getMarketWebSocketUrl();

        this.websock = new WebSocket(apiUrl);
        this.websock.onopen = this.websocketonopen; //连接成功后执行的send发送数据的方法
        this.websock.onerror = this.websocketonerror; //连接失败执行方法
        this.websock.onmessage = this.websocketonmessage; //接收到服务器发送的数据
        this.websock.onclose = this.websocketclose; //关闭socket连接
        // this.websocketonopen();
        this.markPriceLoading = true;
      } else {
        // 浏览器不支持 WebSocketoldTimeKey
        console.log("您的浏览器不支持 WebSocket!");
      }
    },
    //  连接建立之后执行send方法发送数据
    websocketonopen() {
      console.log(" 连接建立之后执行send方法发送数据", this.oldTimeKey);
      this.requstWs(this.data.symbol, this.oldTimeKey);
    },
    //数据接收
    websocketonmessage(data) {
      data = JSON.parse(data.data);
      this.loading = false;

      if (data.channel == "market_depth") {
        this.depthRes = data;
        this.socketSymbol = data.symbol;
        if (data.data) {
          this.depthPrice = {
            index: data.data.index,
            markPrice: data.data.markPrice
          };
          this.markPriceLoading = false;
        }
      }
    },
    //连接失败重新连接
    websocketonerror() {
      console.log("连接失败重新连接");
      if (this.show) {
        this.reconnectOne();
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
      if (this.show) {
        this.reconnectOne();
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
          _that.websock.send(JSON.stringify(Data));
        }
        if (_that.websock.readyState === 3) {
          // websock.CLOSED = 3
          // console.log('ws连接异常，请稍候重试')
          if (this.show) {
            _that.websocketonerror();
          }
        }
        _that.chartReset = false;
      }, 500);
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
          }
        ]
      };
      this.websocketsend(obj);
    },
    closeWs() {
      this.websock.close(); //关闭websocket
      this.websock.onclose = function(e) {
        console.log("已经关闭", e); //监听关闭事件
      };
    },
    requstWs(key, timeKey) {
      // this.loading = true;
      // 传送的数据
      let oldTimeKey = localStorage.getItem("timeKey");
      let oldSymbol = localStorage.getItem("oldSymbol");
      if (oldSymbol && oldTimeKey) {
        this.unWebsockt(oldSymbol, oldTimeKey);
      }
      localStorage.setItem("timeKey", timeKey);
      localStorage.setItem("oldSymbol", key);
      this.oldTimeKey = timeKey;
      this.oldSymbol = key;
      let obj = {};
      obj = {
        op: "subscribe",
        args: [
          {
            channel: "depth",
            instId: key
          }
        ]
      };
      this.websocketsend(obj);
      // 发起ws请求
    },
    sure() {
      this.$emit("sure");
    },
    close() {
      this.$emit("close");
    }
  }
};
</script>
<style scoped lang="less">
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 99;
  /*    display: flex;
    justify-content: center;
    align-items: center;*/
  opacity: 1; // 添加这一行
  transition: opacity 0.3s ease-in-out; // 添加这一行
  &.hide {
    opacity: 0; // 添加这一行
  }
  .top-panel {
    position: fixed;
    top: calc(50% - 2.4rem);
    transform: translateY(-50%);
    // bottom:0,
    width: 100%;
    height: 0;
    background: transparent;
    display: flex;
    flex-direction: column;
    transition: height 0.3s ease-in-out;
    /deep/ .van-swipe {
      padding: 0 0.64rem;
      .van-swipe__track {
      }
    }
    .swipe0 {
      /deep/ .van-swipe__track {
        transform: translateX(0);
        .van-swipe-item {
          &:nth-of-type(2) {
            margin-top: 0.64rem;
          }
        }
      }
    }
    .swipe1 {
      /deep/ .van-swipe__track {
        transform: translateX(-8.2133rem) !important;
        .van-swipe-item {
          &:nth-of-type(1) {
            margin-top: 0.64rem;
          }
          &:nth-of-type(2) {
            margin-top: 0;
          }
          &:nth-of-type(3) {
            margin-top: 0.64rem;
          }
        }
      }
    }
    .swipe2 {
      /deep/ .van-swipe__track {
        transform: translateX(-16.5333rem) !important;
        .van-swipe-item {
          &:nth-of-type(1) {
            margin-top: 0;
          }
          &:nth-of-type(2) {
            margin-top: 0.64rem;
          }
          &:nth-of-type(3) {
            margin-top: 0;
          }
        }
      }
    }
    /deep/ .van-swipe-item {
      margin: 0 0.1067rem;
      width: 8.2133rem !important;
    }
    .item-content {
      background: #f5f7fa;
      border-radius: 0.2133rem;
      padding-top: 0.3733rem;
      .img {
        img {
          width: 6.6133rem;
        }
      }
    }
    .content-box {
      padding: 0 0.56rem;
      symbol {
        font-family: HarmonyOS_Sans_SC_Medium;
        font-size: 0.4267rem;
        color: #04091a;
        line-height: 0.5867rem;
      }
      .content_1 {
        font-size: 0.4267rem;
        color: #04091a;
        line-height: 0.5867rem;

        .mul {
          background: #f5f7fa;
          border-radius: 0.0533rem;
          font-weight: 400;
          font-size: 0.4267rem;
          line-height: 0.3733rem;
          margin: 0 0.2133rem;
        }
        i {
          display: none;
        }
        .up {
          color: #2eaf70;
          i {
            display: inline-block;
          }
        }
        .down {
          color: #e34949;
        }
      }
      .card-side {
        font-size: 0.4267rem;
        line-height: 0.4rem;
        font-weight: 500;
      }
    }
    .content_2 {
      font-size: 1.0133rem;
      // color: #2eaf70;
      line-height: 1.2rem;
    }
    .content_3 {
      .li {
        margin-right: 0.4267rem;
        :first-of-type {
          margin-right: 0;
        }
      }
      .label {
        font-size: 0.32rem;
        color: #b8bdcc;
        line-height: 0.4rem;
      }
      .value {
        margin-top: 0.0533rem;
        font-size: 0.3733rem;
        color: #04091a;
        line-height: 0.4533rem;
        text-align: right;
        font-style: normal;
        font-weight: 500;
        /deep/ .el-loading-mask {
          background: transparent;
          .el-loading-spinner {
            margin-top: -0.32rem;
            .circular {
              width: 0.5333rem;
              height: 0.5333rem;
            }
          }
        }
      }
    }
    .content_4 {
      margin: 0.2133rem 0 0.2667rem 0;
      font-size: 0.2667rem;
      color: #565d73;
      line-height: 0.3467rem;
      text-align: center;
      font-weight: 500;
    }

    .footer {
      padding: 0.32rem 0.3733rem;
      border-radius: 0 0 0.2133rem 0.2133rem;
      background-color: #fff;
      .img {
        padding: 0.16rem 0 0.24rem 0;
      }
      .text {
        font-size: 0.2667rem;
        color: #8d93a6;
        line-height: 0.32rem;
        font-weight: 500;
      }
      .right {
        .code {
          width: 1.4133rem;
          height: 1.4133rem;
          img {
            width: 100%;
            height: 100%;
          }
        }
      }
    }
  }
  .top-panel.show {
    overflow-y: auto;
  }
  .trade-panel {
    position: fixed;
    bottom: 0;
    width: 100%;
    height: 0;
    background: white;
    display: flex;
    flex-direction: column;
    transition: height 0.3s ease-in-out;
    border-radius: 0.2133rem 0.2133rem 0rem 0rem;
    .content-buts {
      margin-top: 0rem;
      padding: 0.4533rem 0.4267rem 0.4267rem 0.4267rem;
      // height: 1.3867rem;
      display: flex;
      align-items: center;
      .title {
        font-size: 0.4267rem;
        color: #04091a;
        line-height: 0.5067rem;
        font-weight: 500;
      }
    }
  }

  .trade-panel.show {
    overflow-y: auto;
  }
  .close-button {
    position: absolute;
    top: 0.5333rem;
    right: 0.4267rem;
    cursor: pointer;
    .close-img {
      font-size: 0.4533rem;
      color: #8d93a6;
      font-weight: 700;
    }
  }
  .content {
    padding: 0 0.5333rem;
    .nav {
      margin: 0.5333rem 0 0.64rem 0;
      .li {
        flex: 0 0 50%;
        font-weight: 500;
        font-size: 0.3733rem;
        color: #8d93a6;
        line-height: 0.5333rem;
        text-align: center;
      }
      .active {
        font-weight: 500;
        font-size: 0.3733rem;
        color: #04091a;
        line-height: 0.5333rem;
        text-align: center;
      }
    }
    .imgs {
      margin-bottom: 0.32rem;
      > div {
        margin-left: 0.64rem;
        &:first-of-type {
          margin-left: 0;
        }
      }
      img {
        width: 0.96rem;
        height: 0.96rem;
        margin-bottom: 0.1067rem;
      }
    }
  }
  .line {
    background: #f5f7fa;
    height: 0.2133rem;
  }
  .btns {
    width: 100%;
    height: 1.0667rem;

    .btn {
      margin-top: 0.2133rem;
      height: 1.0667rem;
      background-color: #fff;
      font-weight: 500;
      font-size: 0.3733rem;
      color: #8d93a6;
      line-height: 0.5333rem;
      text-align: center;
    }
  }
  .right {
    text-align: right;
  }
  .left {
    text-align: left;
  }
}
.up {
  color: #2eaf70;
  i {
    display: inline-block;
  }
}
.down {
  color: #e34949;
}
.fa-style.overlay {
  .trade-panel {
    .content {
      .imgs {
        > div {
          margin: 0 0.64rem 0 0;
          &:first-of-type {
            margin: 0;
          }
        }
      }
    }
  }
  .top-panel {
    .swipe2 {
      /deep/ .van-swipe__track {
        transform: translateX(0) !important;
        .van-swipe-item {
          &:nth-of-type(2) {
            margin-top: 0.64rem;
          }
        }
      }
    }
    .swipe1 {
      /deep/ .van-swipe__track {
        transform: translateX(8.2133rem) !important;
        .van-swipe-item {
          &:nth-of-type(1) {
            margin-top: 0.64rem;
          }
          &:nth-of-type(2) {
            margin-top: 0;
          }
          &:nth-of-type(3) {
            margin-top: 0.64rem;
          }
        }
      }
    }
    .swipe0 {
      /deep/ .van-swipe__track {
        transform: translateX(16.5333rem) !important;
        .van-swipe-item {
          &:nth-of-type(1) {
            margin-top: 0;
          }
          &:nth-of-type(2) {
            margin-top: 0.64rem;
          }
          &:nth-of-type(3) {
            margin-top: 0;
          }
        }
      }
    }
    .content_3 {
      .li {
        margin: 0 0 0 0.4267rem;
        :first-of-type {
          margin: 0;
        }
      }
    }
  }
  .right {
    text-align: left;
  }
  .left {
    text-align: right;
  }
}
</style>
