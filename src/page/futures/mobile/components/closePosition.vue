<template>
  <div
    class="overlay"
    v-show="show"
    :class="{ 'fa-style': $store.state.app.language === 'fa' }"
  >
    <div class="trade-panel" :style="show ? 'min-height:11.76rem' : ''">
      <div class="close-button" @click.stop="close">
        <i class="el-icon-close close-img"></i>
      </div>
      <div class="content-buts">
        <div class="title">
          {{ $t("future.平仓") }}
        </div>
      </div>
      <div class="content">
        <div class="order-info">
          <div class="name">
            <b>{{ orderInfo.symbol }}{{ $t("future.永续") }}</b>
            <i :class="orderInfo.side == 'LONG' ? 'up' : 'down'">{{
              orderInfo.side == "LONG" ? $t("future.多") : $t("future.空")
            }}</i>
            <span>{{
              orderInfo.tradeType == "1" ? $t("future.全仓") : $t("future.逐仓")
            }}</span
            ><span>{{ orderInfo.mul }}x</span
            ><span class="fee" v-if="orderInfo.couponId"
              ><font>{{ $t("future.体验金") }}</font></span
            >
          </div>
          <div class="price">
            <div class="price-view">
              <div>{{ $t("future.开仓均价") }}</div>
              <b>{{ orderInfo.tradePrice }}</b>
            </div>
            <div class="price-view">
              <div>{{ $t("future.当前价格") }}</div>
              <b>{{
                orderInfo.symbol == tickerInfo.symbol
                  ? tickerInfo.price
                  : orderInfo.markPrice
              }}</b>
            </div>
          </div>
          <el-form :model="sellform" ref="sellform" class="form-box">
            <el-form-item :label="$t('future.平仓价格')">
              <div class="sellType-con w100 bm bm-ac">
                <el-input
                  :placeholder="$t('future.以当前市场最优价格交易')"
                  disabled
                ></el-input>
                <div class="sellType bm bm-pc bm-ac">{{ $t("spot.市价") }}</div>
              </div>
            </el-form-item>
            <el-form-item
              :label="$t('future.平仓数量')"
              prop="numbers"
              :rules="[
                {
                  required: true,
                  min: 1,
                  message: $t('future.平仓数量不能为空'),
                  trigger: 'change'
                }
              ]"
            >
              <div class="w100">
                <div>
                  <el-input
                    v-model.number="sellform.numbers"
                    autocomplete="off"
                    ref="sellInput"
                    autofocus="true"
                    :placeholder="$t('future.请输入平仓数量')"
                    @input="numberChange"
                  ></el-input>
                  <span class="btn-all bm bm-ac bm-pc">USTD</span>
                </div>
                <vue-slider
                  ref="slider4"
                  v-bind="sliderConfig"
                  :tooltip-formatter="formatTooltip"
                  v-model="processBar"
                  @change="sliderChange"
                ></vue-slider>
              </div>
            </el-form-item>
          </el-form>
        </div>
      </div>
      <div class="footer">
        <el-button
          type="primary"
          class="btn"
          @click="sellSubmit('sellform')"
          :loading="loading"
          v-if="sellform.numbers"
        >
          {{ $t("future.确认") }}</el-button
        >
        <el-button type="primary" class="btn" v-else disabled>
          {{ $t("future.确认") }}</el-button
        >
      </div>
    </div>
  </div>
</template>
<script>
//slider 滑块
import vueSlider from "vue-slider-component";
import "vue-slider-component/theme/default.css";
// vuex
import { mapGetters } from "vuex";
// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";
export default {
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    data: {
      type: Object,
      default: () => {
        return {};
      }
    }
  },
  data() {
    return {
      show: false,
      loading: false,
      orderInfo: {},
      sellType: "0",
      sellform: {
        numbers: null,
        dealWay: "MARKET" //MARKET（市）|LIMIT（限）
      },
      processBar: 0,
      sliderConfig: {
        value: 0,
        height: 2,
        dotSize: 12,
        contained: true,
        marks: {
          "0": "",
          "25": "",
          "50": "",
          "75": "",
          "100": ""
        },
        min: 0,
        // max: 0,
        // disabled: false,
        show: true,
        useKeyboard: true,
        // tooltip: 'always',
        tooltipDir: ["bottom", "top"],
        // enableCross: false,
        // mergeFormatter: '¥{value1} ~ ¥{value2}',
        tooltipStyle: {
          backgroundColor: "var(--background-primary-color)",
          borderColor: "var(--border-primary-color)"
        },
        processStyle: {
          backgroundColor: "var(--background-primary-color)"
        },
        piecewiseLabel: true
      }
    };
  },
  components: {
    vueSlider
  },
  computed: {
    ...mapGetters(["assetsInfo", "tickerInfo", "language"])
  },
  watch: {
    isShow: {
      handler(val) {
        this.show = val;
        if (val) {
          this.sellform = {
            numbers: 0,
            dealWay: "MARKET" //MARKET（市）|LIMIT（限）
          };
          this.$refs["sellform"].resetFields();
        }
      }
    },
    data: {
      handler(val) {
        if (val) {
          this.orderInfo = val;
          this.processBar = 100;
          this.sliderChange(100);
        }
      },
      deep: true
    }
  },
  methods: {
    numberChange(val) {
      this.sellform.numbers =
        val // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
          .match(/^\d*(\.?\d{0,2})/g)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
      if (Number(val) > this.orderInfo.ablePositionValue) {
        this.sellform.numbers = this.orderInfo.ablePositionValue;
      }
      this.processBar =
        (Number(this.sellform.numbers) /
          Number(this.orderInfo.ablePositionValue)) *
        100;
    },
    sellNumAll() {
      this.sellform.numbers = this.orderInfo.ablePositionValue;
    },
    sellSubmit(submitForm) {
      //平仓
      this.$refs[submitForm].validate(valid => {
        if (valid) {
          this.loading = true;
          this.sellform = {
            unit: null, //交易价格
            close: 1, //0:开仓，1:平仓
            coin: this.orderInfo.countUnit, //下单币种
            compactType: this.orderInfo.side == "LONG" ? "SELL" : "BUY", //BUY|SELL
            couponId: this.orderInfo.couponId ? this.orderInfo.couponId : null, //体验金标识
            dealWay: this.sellType == "0" ? "MARKET" : "LIMIT", //MARKET（市）|LIMIT（限）
            fromOrderNo: this.orderInfo.orderNo, //来源订单(针对平仓订单)
            mul: this.orderInfo.mul, //杠杆倍数
            numbers: String(this.orderInfo.ablePositionValue), //仓位价值
            stopLoss: this.orderInfo.stopLoss, //止损价
            stopProfit: this.orderInfo.stopProfit, //止盈价
            symbols: this.orderInfo.symbol, //交易对
            tradeType: this.orderInfo.tradeType //1:全仓 2：逐仓
          };
          this.$Server.post("/uswap/api/contract", this.sellform).then(res => {
            if (res.data.code == 200) {
              this.loading = false;

              this.$notify({
                title: this.$t("future.成功"),
                message: this.$t("future.委托成功"),
                type: "success"
              });

              this.$emit("sure");
            } else {
              this.$notify.error({
                title: this.$t("future.错误"),
                message: res.data.message
              });
              this.loading = false;
            }
          });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    formatTooltip(val) {
      if (!val) return 0 + "%";
      val = parseFloat(val.toFixed(2));
      return val + "%";
    },
    sliderChange(val) {
      let d = computeFloatNum.multiply(
        this.orderInfo.ablePositionValue,
        val / 100,
        2
      );
      if (d) {
        this.sellform.numbers = d;
      }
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
    min-height: 12.16rem; /* 2/3 of the viewport height */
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
    padding: 0 0.4rem;
    .order-info {
      .vue-slider {
        margin-bottom: 0;
        margin-top: 0.2667rem;
      }
      /deep/.vue-slider-dot-tooltip-inner {
        height: 0.5867rem;
        line-height: 0.5867rem;
      }
      .btn-all {
        position: absolute;
        right: 0.2667rem;
        top: 1.0667rem;
        font-size: 0.3733rem;
        color: #b8bdcc;
        line-height: 0.4533rem;
      }
      .percent {
        font-size: 0.32rem;
        line-height: 0.4267rem;
        padding-top: 0.2133rem;
        color: #5e697b;
      }
      .up {
        color: var(--up-color);
      }
      .down {
        color: var(--down-color);
      }
      .name {
        margin-bottom: 0.4267rem;
        display: inline-flex;
        font-size: 0.3733rem;
        color: #04091a;
        line-height: 0.4533rem;
        i {
          display: inline-block;
          min-width: 0.32rem;
          padding: 0 0.0533rem;
          height: 0.4267rem;
          line-height: 0.4267rem;
          margin-left: 0.2667rem;
          font-size: 0.32rem;
          font-style: normal;
          text-align: center;
          border-radius: 0.0533rem;
          position: relative;
          font-weight: 500;
          top: -0.0267rem;
          &.down {
            color: var(--down-color);
            background: rgba(251, 89, 94, 0.12);
          }
          &.up {
            color: var(--up-color);
            background: rgba(23, 200, 134, 0.12);
          }
        }
        span {
          display: inline-block;
          background-color: #f9fafd;
          color: #5e697b;
          padding: 0 0.1067rem;
          line-height: 0.4267rem;
          height: 0.4267rem;
          margin-left: 0.16rem;
          font-size: 0.2667rem;
          // color: #e34949;
          line-height: 0.4rem;
          border-radius: 0.0533rem;
          font-weight: 500;
          &.fee {
            color: #febc2e;
            background: rgba(254, 188, 46, 0.12);
            font {
              display: inline-block;
              transform: scale(0.9);
            }
          }
        }
      }
      .price {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.4267rem;
        b {
          font-size: 0.32rem;
          line-height: 0.48rem;
        }
        .price-view:last-child {
          text-align: right;
        }
        .price-view div {
          font-size: 0.32rem;
          color: #8d93a6;
          line-height: 0.4rem;
          margin-bottom: 0.1067rem;
        }
      }
      /deep/.el-form-item__label {
        line-height: 0.5333rem;
        margin-bottom: 0.2133rem;
        color: #1c1c1e;
        font-weight: 500;
      }
      .el-form-item {
        margin-bottom: 0.4267rem;
      }

      .sellType-con {
        .sellType {
          margin-left: 0.32rem;
          flex: 0 0 1.6rem;
          height: 1.0667rem;
          background: rgba(0, 83, 255, 0.08);
          border-radius: 0.16rem;
          font-size: 0.3733rem;
          color: #0053ff;
          line-height: 0.4533rem;
          font-weight: 500;
        }
      }
    }
    /deep/ .el-input__inner {
      // background: #ffffff;
      border-radius: 0.16rem;
      border: 0.0267rem solid #e7e9f2;
    }
  }
  .footer {
    // margin-top: 0.5333rem;
    padding: 0 0.4rem;
    .btn {
      width: 100%;
      height: 1.0667rem;
      border-radius: 0.16rem;
      font-size: 0.3733rem;
      color: #ffffff;
      line-height: 0.4533rem;
      text-align: center;
      font-weight: 500;
    }
  }
}
.form-box {
  .el-form-item {
    position: relative;
  }
  /deep/.el-form-item__label {
    width: 100%;
    position: relative;
    z-index: 9;
    padding-right: 0;
    text-align: left;
  }
  /deep/.el-form-item__label div {
    display: flex;
    justify-content: space-between;
    text-align: left;
  }
}

.fa-style {
  .close-button {
    left: 0.4267rem;
    right: inherit;
  }
  .content {
    .order-info {
      .name {
        i {
          margin: 0 0.2667rem 0 0 !important;
        }
        span {
          margin: 0 0.16rem 0 0 !important;
        }
      }
      .price {
        .price-view:last-child {
          text-align: left;
        }
      }
      .sellType-con {
        .sellType {
          margin: 0 0.32rem 0 0 !important;
        }
      }
    }
    .order-info .btn-all {
      right: inherit;
      left: 0.2667rem;
    }
  }
  /deep/.el-form-item__label {
    text-align: right;
  }
  /deep/.el-form-item__label div {
    text-align: right;
  }
  .order-info .name i.down {
    margin-left: 0.2133rem;
    margin-right: 0;
  }
  .order-info .name span {
    margin-left: 0.1333rem;
    margin-right: 0;
  }
  .el-icon--right {
    margin-left: 0;
    margin-right: 0.1333rem;
  }
  .el-input /deep/.el-input__inner {
    padding-left: 0.8rem;
    padding-right: 0.2667rem;
  }
  .el-input /deep/.el-input__suffix {
    right: inherit;
    left: 0.2667rem;
  }
  .order-info .btn-all {
    right: inherit;
    left: 0.2667rem;
  }

  /deep/.el-form-item.is-required:not(.is-no-asterisk)
    .el-form-item__label-wrap
    > .el-form-item__label:before,
  /deep/.el-form-item.is-required:not(.is-no-asterisk)
    > .el-form-item__label:before {
    margin-left: 0.1067rem;
    margin-right: auto;
  }
}
</style>
