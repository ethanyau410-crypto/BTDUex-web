<template>
  <div
    class="overlay"
    v-show="show"
    :class="{ 'fa-style': $store.state.app.language === 'fa' }"
  >
    <div class="trade-panel" :style="show ? 'min-height:12.16rem' : ''">
      <div class="close-button" @click.stop="close">
        <i class="el-icon-close close-img"></i>
      </div>
      <div class="content-buts">
        <div class="title">
          {{ $t("future.TakeProfit") }}{{ $t("future.StopLoss") }}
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
              <div>{{ $t("future.开仓价格") }}</div>
              <b>{{ orderInfo.tradePrice }}</b>
            </div>
            <div class="price-view">
              <div>{{ $t("future.当前价格") }}</div>
              <b>{{
                orderInfo.symbol == tickerInfo.symbol
                  ? tickerInfo.price
                  : orderInfo.markPrice
              }}</b>
              <br />
            </div>
          </div>
          <el-form :model="setform" ref="setform" class="form-box">
            <el-form-item prop="stopProfit">
              <div slot="label">
                <span>{{ $t("future.TakeProfit") }}</span>
                <div class="downType">
                  <el-dropdown
                    @command="changeSetType"
                    trigger="click"
                    class="noborder"
                  >
                    <span class="el-dropdown-link">
                      {{ stopTypeData[stoplossType].label
                      }}<i class="el-icon-caret-bottom el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item
                        :command="itemSelect.value"
                        v-for="itemSelect in stopTypeData"
                        :key="itemSelect.value"
                        >{{ itemSelect.label }}</el-dropdown-item
                      >
                    </el-dropdown-menu>
                  </el-dropdown>
                </div>
              </div>

              <el-input
                v-model.number="setform.stopProfit"
                autocomplete="true"
                :placeholder="$t('future.止盈触发价')"
                @input="numberChangeTwo($event, 'stopProfit')"
                v-if="stoplossType == 0"
                ><template slot="suffix">USDT</template></el-input
              >

              <el-input
                v-model.number="processBar"
                autocomplete="true"
                :placeholder="$t('future.止盈收益率')"
                @input="sliderChange($event)"
                v-else
                ><template slot="suffix">%</template></el-input
              >

              <vue-slider
                ref="slider4"
                v-bind="sliderConfig"
                :tooltip-formatter="formatTooltip"
                v-model="processBar"
                @change="sliderChange"
              ></vue-slider>

              <div class="percent">
                {{ $t("future.预期收益")
                }}<span
                  :class="
                    calculation(orderInfo, setform.stopProfit) > 0
                      ? 'up'
                      : 'down'
                  "
                >
                  <font
                    :style="
                      language == 'fa'
                        ? 'direction:ltr;display:inline-block'
                        : ''
                    "
                    >{{ calculation(orderInfo, setform.stopProfit) }}</font
                  >
                  USDT</span
                >，{{ $t("future.收益率")
                }}<span
                  :class="
                    calculation(orderInfo, setform.stopProfit, 'percent') > 0
                      ? 'up'
                      : 'down'
                  "
                  :style="
                    language == 'fa'
                      ? 'direction:ltr;display:inline-block;margin-right:0.1333rem'
                      : ''
                  "
                >
                  {{
                    stoplossType == 0
                      ? calculation(orderInfo, setform.stopProfit, "percent")
                      : processBar
                  }}%</span
                >
              </div>
            </el-form-item>
            <el-form-item prop="stopLoss">
              <div slot="label">
                <span>{{ $t("future.StopLoss") }}</span>
                <div class="downType">
                  <el-dropdown
                    @command="changeSetType2"
                    trigger="click"
                    class="noborder"
                  >
                    <span class="el-dropdown-link">
                      {{ stopTypeData[stoplossType2].label
                      }}<i class="el-icon-caret-bottom el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item
                        :command="itemSelect.value"
                        v-for="itemSelect in stopTypeData"
                        :key="itemSelect.value"
                        >{{ itemSelect.label }}</el-dropdown-item
                      >
                    </el-dropdown-menu>
                  </el-dropdown>
                </div>
              </div>

              <el-input
                v-model.number="setform.stopLoss"
                autocomplete="off"
                :placeholder="$t('future.止损触发价')"
                @input="numberChangeTwo($event, 'stopLoss')"
                v-if="stoplossType2 == 0"
                ><template slot="suffix">USDT</template></el-input
              >

              <el-input
                v-model.number="processBar2"
                autocomplete="off"
                :placeholder="$t('future.止损收益率')"
                @input="sliderChange2($event)"
                v-else
                ><template slot="suffix">%</template></el-input
              >

              <vue-slider
                ref="slider5"
                v-bind="sliderConfig"
                :tooltip-formatter="formatTooltip"
                v-model="processBar2"
                @change="sliderChange2"
              ></vue-slider>

              <div class="percent">
                {{ $t("future.预期收益")
                }}<span
                  :class="
                    calculation(orderInfo, setform.stopLoss) > 0 ? 'up' : 'down'
                  "
                >
                  {{ calculation(orderInfo, setform.stopLoss) }} USDT</span
                >，{{ $t("future.收益率")
                }}<span
                  :class="
                    calculation(orderInfo, setform.stopLoss, 'percent') > 0
                      ? 'up'
                      : 'down'
                  "
                  :style="
                    language == 'fa'
                      ? 'direction:ltr;display:inline-block;margin-right:0.1333rem'
                      : ''
                  "
                >
                  {{
                    stoplossType2 == 0
                      ? calculation(orderInfo, setform.stopLoss, "percent")
                      : "-" + processBar2
                  }}%</span
                >
              </div>
            </el-form-item>
          </el-form>
        </div>
      </div>
      <div class="footer">
        <el-button
          type="primary"
          class="btn"
          @click="setSubmit('setform')"
          :loading="loading"
          >{{ $t("future.确认") }}</el-button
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
      navIndex: "1",
      orderInfo: {},
      loading: false,
      stopTypeData: [
        {
          value: "0",
          label: this.$t("future.按价格")
        },
        {
          value: "1",
          label: this.$t("future.按收益率")
        }
      ],
      stoplossType: 0, //0/1（收益率/收益）止盈
      stoplossType2: 0, //0/1（收益率/收益）止损
      processBar: 0, //止盈
      processBar2: 0,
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
      },
      setform: {
        from: "", //来源订单(仓位：1，订单：2)
        orderNo: "",
        stopLoss: "", //止损价
        stopProfit: "" //止盈价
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
          this.stoplossType2 = 0;
          this.stoplossType = 0;
          this.processBar = 0;
          this.processBar2 = 0;
          this.setform = {
            from: "", //来源订单(仓位：1，订单：2)
            orderNo: "",
            stopLoss: "", //止损价
            stopProfit: "" //止盈价
          };
        }
      }
    },
    data: {
      handler(val) {
        this.orderInfo = val;
        if (val) {
          this.setform.stopLoss = val.stopLoss;
          this.setform.stopProfit = val.stopProfit;
          this.numberChangeTwo(val.stopLoss, "stopLoss");
          this.numberChangeTwo(val.stopProfit, "stopProfit");
        }
      },
      deep: true
    }
  },
  methods: {
    close() {
      this.$emit("close");
    },
    changeSetType(type) {
      //切换止盈止损模式
      this.stoplossType = type;
      this.processBar = 0;
      this.setform.stopProfit = null;
    },
    changeSetType2(type) {
      //切换止盈止损模式
      this.stoplossType2 = type;
      this.processBar2 = 0;
      this.setform.stopLoss = null;
    },
    calculation(orderInfo, val, percent) {
      if (!val) return "--";
      let type = orderInfo.side; //多空类型
      let open = orderInfo.tradePrice; //开仓价
      let close = val ? val : 0; //平仓价
      let allprice = orderInfo.positionValue; //仓位价值
      let number = 0;
      let positionNum = orderInfo.addNum
        ? computeFloatNum.add(orderInfo.positionNum, orderInfo.addNum)
        : orderInfo.positionNum; //保证金
      // 收益率计算
      // 多：预期收益 =（平仓价-开仓价）* 仓位价值/开仓价
      // 空：预期收益 =（开仓价-平仓价）* 仓位价值/开仓价
      // 预期收益率= 预期收益/保证金
      if (type == "LONG") {
        number = ((close - open) * allprice) / open;
      }
      if (type == "SHORT") {
        number = ((open - close) * allprice) / open;
      }
      number = parseFloat(number.toFixed(2));
      if (percent) {
        number = (number / positionNum) * 100;
        number = parseFloat(number.toFixed(2));
      }
      return number;
    },
    formatTooltip(val) {
      if (!val) return 0 + "%";
      val = parseFloat(val.toFixed(2));
      return val + "%";
    },
    sliderChange(val) {
      val = val.toString()
      val // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全|| "";
          .match(/^\d*(\.?\d{0,6})/g)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
      // 止盈收益率计算
      let maxVal = this.stoplossType == 0 ? val * 0.2 : val; //最高20%
      if (this.orderInfo.side == "LONG") {
        if (this.stoplossType == 0) {
          this.setform.stopProfit = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 + maxVal / 100,
            this.orderInfo.priceScale
          );
        } else {
          this.setform.stopProfit = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 + maxVal / 100 / this.orderInfo.mul,
            this.orderInfo.priceScale
          );
        }
      } else {
        if (this.stoplossType == 0) {
          this.setform.stopProfit = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 - maxVal / 100,
            this.orderInfo.priceScale
          );
        } else {
          this.setform.stopProfit = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 - maxVal / 100 / this.orderInfo.mul,
            this.orderInfo.priceScale
          );
        }
      }
    },
    sliderChange2(val) {
      val = val.toString()
      val // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全|| "";
          .match(/^\d*(\.?\d{0,6})/g)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
      // 止损收益率计算
      let maxVal = this.stoplossType2 == 0 ? val * 0.2 : val; //最高20%
      if (this.orderInfo.side == "LONG") {
        if (this.stoplossType2 == 0) {
          this.setform.stopLoss = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 - maxVal / 100,
            this.orderInfo.priceScale
          );
        } else {
          this.setform.stopLoss = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 - maxVal / 100 / this.orderInfo.mul,
            this.orderInfo.priceScale
          );
        }
      } else {
        if (this.stoplossType2 == 0) {
          this.setform.stopLoss = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 + maxVal / 100,
            this.orderInfo.priceScale
          );
        } else {
          this.setform.stopLoss = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 + maxVal / 100 / this.orderInfo.mul,
            this.orderInfo.priceScale
          );
        }
      }
    },
    getMaxNumber(val) {
      let maxVal = this.stoplossType == 0 ? val * 0.2 : val; //最高20%
      if (this.orderInfo.side == "LONG") {
        if (this.stoplossType == 0) {
          return computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 + maxVal / 100,
            this.orderInfo.priceScale
          );
        } else {
          return computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 + maxVal / 100 / this.orderInfo.mul,
            this.orderInfo.priceScale
          );
        }
      } else {
        if (this.stoplossType == 0) {
          return computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 - maxVal / 100,
            this.orderInfo.priceScale
          );
        } else {
          return computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 - maxVal / 100 / this.orderInfo.mul,
            this.orderInfo.priceScale
          );
        }
      }
    },
    getMaxNumber2(val) {
      // 止损收益率计算
      let maxVal = this.stoplossType2 == 0 ? val * 0.2 : val; //最高20%
      if (this.orderInfo.side == "LONG") {
        if (this.stoplossType2 == 0) {
          let a = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 - maxVal / 100,
            this.orderInfo.priceScale
          );
          return a;
        } else {
          return computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 - maxVal / 100 / this.orderInfo.mul,
            this.orderInfo.priceScale
          );
        }
      } else {
        if (this.stoplossType2 == 0) {
          return computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 + maxVal / 100,
            this.orderInfo.priceScale
          );
        } else {
          return computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 + maxVal / 100 / this.orderInfo.mul,
            this.orderInfo.priceScale
          );
        }
      }
    },
    numberChangeTwo(value, name) {
      this.setform[name] =
        value // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全|| "";
          .match(/^\d*(\.?\d{0,6})/g)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数

      if (name === "stopProfit") {
        let min = this.getMaxNumber(0);
        let max = this.getMaxNumber(100);
        this.processBar =
          ((Number(value) - Number(min)) / (Number(max) - Number(min))) * 100;
      } else if (name === "stopLoss") {
        let min2 = this.getMaxNumber2(100);
        let max2 = this.getMaxNumber2(0);
        this.processBar2 =
          (1 - (Number(value) - Number(min2)) / (Number(max2) - Number(min2))) *
          100;
      }
    },
    setSubmit(submitForm) {
      //止盈止损
      this.$refs[submitForm].validate(valid => {
        if (valid) {
          this.loading = true;
          this.setform = {
            from: 1, //来源订单(仓位：1，订单：2)
            orderNo: this.orderInfo.orderNo, //来源订单(针对平仓订单)
            stopLoss: this.setform.stopLoss ? this.setform.stopLoss : null, //止损价
            stopProfit: this.setform.stopProfit ? this.setform.stopProfit : null //止盈价
          };
          let params = this.removeEmptyValues(this.setform);
          this.$Server.post("/uswap/api/pl", params).then(res => {
            if (res.data.code == 200) {
              this.isSetOrder = false;
              this.loading = false;
              this.$notify({
                title: this.$t("future.成功"),
                message: this.$t("future.设置成功"),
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
    removeEmptyValues(obj) {
      for (const key in obj) {
        if (obj[key] === null || obj[key] === undefined || obj[key] === 0) {
          delete obj[key];
        } else if (
          typeof obj[key] === "object" &&
          Object.keys(obj[key]).length === 0
        ) {
          delete obj[key];
        }
      }
      return obj;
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
  .form-box {
    .el-form-item {
      position: relative;
    }
    /deep/.el-form-item__label {
      width: 100%;
      position: relative;
      z-index: 9;
      padding-right: 0;
      font-size: 0.32rem;
    }
    /deep/.el-form-item__label div {
      display: flex;
      justify-content: space-between;
      font-size: 0.32rem;
      color: #04091a;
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
        color: var(--font-primary-color);
        cursor: pointer;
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
