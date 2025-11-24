<template>
  <div
    class="m-main"
    :class="{ 'fa-style': $store.state.app.language === 'fa' }"
  >
    <div class="m-nav">
      <span
        v-for="(item, index) in tabs"
        :key="index"
        :class="tabIndex == index ? 'active' : ''"
        @click="tabChange(index)"
        >{{ item.label }}</span
      >
    </div>
    <div class="m-con">
      <div class="m-con-head">
        <span @click="openSymbol" class="name"
          >{{ symbol }}{{ $t("future.永续") }}</span
        ><span class="price" :class="tickerRes.range >= 0 ? 'up' : 'down'">{{
          depthPrice.markPrice | padDecimal(coinInfo.priceDecimals)
        }}</span
        ><span
          class="radiu"
          :class="tickerRes.range >= 0 ? 'up' : 'down'"
          v-if="tickerRes.range"
          >{{
            tickerRes.range > 0
              ? "+" + tickerRes.range + "%"
              : tickerRes.range + "%"
          }}</span
        >
      </div>
      <BTDUexCharts
        class="trade-item-left-bottom"
        :klineData="klineData"
        :depthPrice="depthPrice"
        :symbol="symbol"
        :symbolData="symbolData"
        @timeChange="timeChange"
        :chartReset="chartReset"
      />
    </div>
    <div class="m-order">
      <div class="order-content">
        <div class="nav bm bm-pj">
          <div class="bm">
            <div
              class="nav-li"
              @click="navIndexChange(0)"
              :class="navIndex == 0 ? 'active' : ''"
            >
              {{ $t("futurePhone.下单") }}
            </div>
            <div
              class="nav-li"
              @click="navIndexChange(1)"
              :class="navIndex == 1 ? 'active' : ''"
            >
              {{ $t("futurePhone.持仓") }}
            </div>
          </div>
          <span class="rizhi-icon" @click.stop="goRecords"></span>
        </div>
        <el-form
          class="nav_1"
          :model="formItem"
          ref="ruleFormLimit"
          :rules="paramsRules"
          v-if="navIndex == 0"
        >
          <el-form-item>
            <div class="nav-price bm bm-ac">
              <div class="multiple bm bm-ac bm-pj" @click="openMul">
                {{ formItem.mul }}X
              </div>
              <el-input
                class="input FIX_MUL bm bm-ac"
                disabled
                :placeholder="$t('future.以当前市场最优价格下单')"
              >
                <!-- <div slot="suffix" class="unit bm bm-ac bm-pc">
                  市价
                </div> -->
              </el-input>
            </div>
          </el-form-item>
          <el-form-item prop="numbers">
            <div class="coin-number">
              <el-input
                class="input FIX_MUL bm bm-ac"
                v-model="formItem.numbers"
                @input="mountChangeInput"
                onkeyup="this.value = this.value.replace(/[^\d.]/g,'')"
                :placeholder="$t('spot.请输入数量')"
              >
                <div slot="prefix" class="unit bm bm-ac bm-pc">
                  {{ $t("spot.数量") }}
                </div>
                <div slot="suffix" class="unit bm bm-ac bm-pc">
                  USDT
                </div>
              </el-input>
            </div>
          </el-form-item>
          <div class="slider">
            <vueSlider
              ref="slider4"
              v-bind="demo8"
              v-model="processBar"
              :tooltip-formatter="formatTooltip"
              @change="mountChange"
            />
          </div>
          <div class="totle bm bm-ac">
            <div>{{ $t("future.Available") }}</div>
            <div class="t-coin">
              {{ assetsInfo.balance && hasLogin ? assetsInfo.balance : "--" }}
              USDT
            </div>
          </div>
          <div class="btns">
            <div class="trade-account-head">
              <el-button
                @click.stop="submitFormLimit('ruleFormLimit', 'BUY')"
                class="activeBuy buy"
                :loading="loading"
                >{{ $t("futurePhone.买入做多") }}</el-button
              >
              <el-button
                @click.stop="submitFormLimit('ruleFormLimit', 'SELL')"
                class="activeSell sell"
                :loading="loading"
                >{{ $t("futurePhone.卖出做空") }}</el-button
              >
            </div>
          </div>
        </el-form>
        <div v-else class="holding">
          <myHoldingVue :tableData="tableData" @sure="myHoldingSure" />
        </div>
      </div>
    </div>
    <sybolVue
      :showOverlay="showOverlay"
      :tableData="coinListData"
      @handleChangeMark="symbolChange"
      @handleChangeTabs="handleChangeTabs"
      @closeSybol="closeSybol"
      @cancelSybol="cancelSybol"
    ></sybolVue>
    <mulVue
      :showMul="showMul"
      :mul="formItem.mul"
      @closeSybol="closeMul"
      @cancelMul="cancelMul"
    ></mulVue>
  </div>
</template>

<script>
import BTDUexCharts from "./components/BTDUexCharts"; //资产
//slider 滑块
import vueSlider from "vue-slider-component";
import "vue-slider-component/theme/default.css";
import myHoldingVue from "./components/myHolding.vue";
import sybolVue from "./components/sybol.vue";
import mulVue from "./components/mul.vue";
import { mapGetters } from "vuex";
import myUtils from "@/lib/utils/myutils.js";
// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";
export default {
  name: "m-futures",
  props: {
    klineData: {
      type: Object,
      default: () => ({})
    },
    depthPrice: {
      type: Object,
      default: () => ({})
    },
    tickerRes: {
      type: Object,
      default: () => ({})
    },
    symbolData: {
      type: Object,
      default: () => ({})
    },
    symbol: {
      type: String,
      default: "BTC/USDT"
    },
    chartReset: {
      type: Boolean,
      default: false
    }
  },
  components: {
    BTDUexCharts,
    vueSlider,
    myHoldingVue,
    sybolVue,
    mulVue
  },
  data() {
    return {
      // symbol: "BTC/USDT",
      coinListData: [],
      tabIndex: 0,
      loading: false,
      tabs: [
        // {
        //   label: this.$t("futurePhone.永续合约")
        // },
        {
          label: this.$t("futurePhone.极简合约")
        }
      ],
      coinInfo: {},
      navIndex: 0,
      processBar: 0,
      paramsRules: {
        price: [
          {
            required: true,
            message: this.$t("spot.价格不能为空"),
            trigger: "blur"
          }
        ],
        numbers: [
          {
            required: true,
            message: this.$t("spot.数量不能为空"),
            trigger: "blur"
          }
        ]
      },
      demo8: {
        value: 0,
        height: 2,
        dotSize: 12,
        contained: true,
        marks: {
          "0": "0",
          "25": "25",
          "50": "50",
          "75": "75",
          "100": "100"
        },
        min: 0,
        max: 100,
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
      marks: {
        1: "1x",
        25: "25x",
        50: "50x",
        75: "75x",
        100: "100x",
        125: "125x"
      }, //杠杆默认标记
      tradingType: "1",
      showOverlay: false,
      showMul: false,
      formItem: {
        placeType: 1,
        unit: null, //交易价格
        close: 0, //0:开仓，1:平仓
        coin: "USDT", //下单币种
        compactType: "BUY", //BUY|SELL
        couponId: null, //体验金标识
        dealWay: "MARKET", //MARKET（市）|LIMIT（限）
        fromOrderNo: null, //来源订单(针对平仓订单)
        mul: "1", //杠杆倍数
        numbers: 0, //仓位价值
        coinNum: null,
        stopLoss: null, //止损价
        stopProfit: null, //止盈价
        symbols: null, //交易对
        tradeType: 1, //1:全仓 2：逐仓
        merge: 0, // 0:分仓 1:合仓
        mount: null //占用保证金
      },
      mulNum: 5, //杠杆默认值
      maxMul: 100,
      formItemRules: {
        unit: [
          {
            required: true,
            message: this.$t("future.价格不能为空"),
            trigger: "blur"
          }
        ],
        numbers: [
          {
            required: true,
            message: this.$t("future.数量不能为空"),
            trigger: "blur"
          },
          { validator: this.validateNumberGreaterThanZero, trigger: "blur" }
        ]
      },
      infodata: {}, //合约信息
      timer: null,
      tableData: []
    };
  },
  computed: {
    ...mapGetters(["assetsInfo", "hasLogin"])
  },
  created() {
    let isHasCoinInfo = JSON.parse(localStorage.getItem("coinInfo"));
    this.getCoinList();
    if (isHasCoinInfo) {
      this.infodata = isHasCoinInfo;
      this.resetData(isHasCoinInfo);
    }
    let symbol = this.$route.params.symbol || "BTCUSDT";
    this.symbol = symbol.replace(/USDT/g, "/USDT").toUpperCase();
    this.getCoinInfo(symbol);
    this.formItem.mul = isHasCoinInfo.maxMul;
    this.getCurrentPosition();
  },
  watch: {
    assetsInfo: {
      handler: function(n) {
        this.mountFormat(this.formItem.mul);
      },
      deep: true
    },
    navIndex: {
      handler: function(n) {
        if (n == 1) {
          this.timeFn();
        } else {
          clearInterval(this.timer);
        }
      }
    }
  },
  mounted() {},
  methods: {
    tabChange(id) {
      this.tabIndex = id;
    },
    async getCoinInfo(symbol) {
      let { data } = await this.$Server.get("/uswap/api/contractInfo", {
        symbols: symbol
      });
      if (data.code == 200) {
        this.coinInfo = data.data;
        //持久化存储
        localStorage.setItem("coinInfo", JSON.stringify(data.data));
        this.$store.commit("user/saveCoinInfo", data.data);
        this.$emit("setSymbolData", data.data);
        // this.fundingRate(symbol);
        // clearInterval(this.timer)//倒计时重置
      } else {
        this.getCoinList("load");
      }
    },
    checkSymbol(symbollist) {
      let symbol = this.$route.params.symbol || "BTCUSDT";
      symbol = symbol.replace(/USDT/g, "/USDT").toUpperCase();
      let isSymbol = symbollist.includes(this.symbol);
      if (isSymbol) {
        this.getCoinInfo(symbol);
        this.symbol = symbol;
      } else {
        this.symbol = "BTC/USDT";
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
    navIndexChange(val) {
      this.navIndex = val;
    },
    formatTooltip(val) {
      val = parseFloat(val.toFixed(2));
      return val + "%";
    },
    mountChange(val) {
      let num = computeFloatNum.multiply(this.mount, val / 100, 2);
      if (this.formItem.placeType == 1) {
        this.formItem.numbers = num <= 0 ? null : num;
        this.depositFormat(this.formItem.numbers);
        this.$nextTick(() => {
          this.$refs["ruleFormLimit"].validateField("numbers");
        });
      } else if (this.formItem.placeType == 2) {
        this.formItem.coinNum = num <= 0 ? null : num;
        this.depositFormat(this.formItem.coinNum);
        this.$nextTick(() => {
          this.$refs["ruleFormLimit"].validateField("coinNum");
        });
      } else {
        this.formItem.mount = num <= 0 ? null : num;
        this.depositFormat(this.formItem.mount);
        this.$nextTick(() => {
          this.$refs["ruleFormLimit"].validateField("mount");
        });
        //同步计算下单仓位价值
        let mul = this.formItem.mul;
        this.formItem.numbers = computeFloatNum.divide(
          Number(this.formItem.mount),
          1 / mul,
          2
        );
      }
    },
    depositFormat(val) {
      let mul = this.formItem.mul; //杠杆
      // 占用保证金：占用保证金= 数量*（1/杠杆+taker手续费率）NEW: 仓位价值/杠杆倍数
      let deposit = computeFloatNum.multiplyFloor(Number(val), 1 / mul, 2);
      if (this.formItem.placeType == 1) {
        this.deposit = isNaN(deposit) ? 0 : deposit;
      } else if (this.formItem.placeType == 3) {
        this.deposit = this.formItem.mount;
      } else {
        val = val * this.infodata.indexPrice;
        this.deposit = computeFloatNum.multiplyFloor(Number(val), 1 / mul, 2);
      }
    },
    mountFormat(mul) {
      let balance = this.assetsInfo.balance; //资产余额
      if (!balance) return false;
      let takerFee = Number(this.infodata.takerFee); //手续费
      // 可开多：可开多=可用/（1/杠杆+taker手续费率） NEW: 账户可用* 杠杆 /（1+手续费率）
      // 可开空：可开多=可用/（1/杠杆+taker手续费率
      let mount = balance / (1 / mul + takerFee);
      if (this.formItem.placeType == 2) {
        mount = mount / this.infodata.indexPrice;
        this.mount = Number(mount.toFixed(6));
      } else if (this.formItem.placeType == 3) {
        mount = computeFloatNum.multiply(Number(mount), 1 / mul, 2);
        this.mount = mount;
      } else {
        this.mount = Number(mount.toFixed(2));
      }
    },
    resetData(data) {
      let userOption = JSON.parse(localStorage.getItem("userOption"));
      if (userOption) {
        if (userOption.mul) {
          this.formItem.mul = userOption.mul;
          this.mountFormat(userOption.mul);
          this.mulNum = userOption.mul;
        } else {
          this.formItem.mul = data.maxMul;
          this.mountFormat(data.maxMul);
          this.mulNum = data.maxMul;
        }
        if (userOption.merge) {
          this.formItem.merge = userOption.merge;
        }
        if (userOption.tradeType) {
          this.formItem.tradeType = userOption.tradeType;
        }
      } else {
        this.formItem.mul = data.maxMul;
        this.mountFormat(data.maxMul);
        this.mulNum = data.maxMul;
        this.formItem.tradeType = 1;
        this.formItem.merge = 0;
      }

      this.mulMaxMark(data.maxMul);
      this.formItem.unit = data.indexPrice;
      this.formItem.symbols = data.symbol;
      this.isOrderFee = false;

      this.formReset();
    },
    formReset() {
      this.formItem.numbers = null;
      this.formItem.coinNum = null;
      this.formItem.mount = null;
      this.processBar = 0;
      this.isOrderOpen = false;
      this.isOrderFee = false;
      if (this.formItem.dealWay != "MARKET") {
        this.formItem.unit = this.infodata.indexPrice;
      } else {
        this.formItem.unit = null;
      }
      this.profitorLoss = false;
      this.formItem.stopLoss = null; //止损价
      this.formItem.stopProfit = null; //止盈价
      // this.formItem.symbols = this.symbol
      this.deposit = 0;
    },
    mulMaxMark(val) {
      //计算杠杆倍数分段
      let marks = {};
      let step = val / 5;
      for (let i = 0; i <= val; i++) {
        if (i % step === 0) {
          if (i == 0) {
            marks[i + 1] = `${i + 1}x`;
          } else {
            marks[i] = `${i}x`;
          }
        }
      }
      this.marks = marks;
      this.maxMul = val;
      // this.$forceUpdate()   // 强制刷新视图
    },
    mountChangeInput(val) {
      let newVal = Number(val);
      if (!newVal) return false;
      let dto = 2;
      let dtoReg = new RegExp(`^\\d*(\\.?\\d{0,${2}})`, "g");
      let sanitizedValue =
        ("" + val) // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
          .match(/^\d*(\.?\d{0,2})/g)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
      if (!isNaN(parseFloat(sanitizedValue))) {
        // 更新数据模型
        this.formItem.numbers = sanitizedValue;
      } else {
        // 如果输入无效，则不更新数据模型
        // 或者您可以显示错误消息等其他操作
        this.formItem.numbers = "";
      }
      this.$nextTick(() => {
        this.$refs["ruleFormLimit"].validateField("numbers");
      });

      let processNum = (val / this.mount) * 100;

      this.$nextTick(function() {
        this.processBar = processNum;
      });
      if (processNum >= 100) {
        this.$nextTick(function() {
          this.processBar = 100;
          this.formItem.numbers = this.mount;
        });
      }
      this.depositFormat(val);
    },
    handleChangeBar(val) {
      this.mountFormat(val);
    },
    showTrade(type) {
      if (this.hasLogin) {
        // this.formReset();
        this.tradingType = type;
        // this.formItem.type = type;
        this.showOverlay = true;
      } else {
        this.$router.push({ name: "login" });
      }
    },
    closeSybol() {
      this.showOverlay = false;
    },
    cancelSybol() {
      this.showOverlay = false;
    },
    // 打开杠杠
    openMul() {
      this.showMul = true;
    },
    closeMul() {
      this.showMul = false;
    },
    cancelMul(val) {
      this.mulNum = val;
      this.formItem.mul = val;
      this.formItem.numbers = null;
      this.processBar = 0;
      this.$store.commit("user/setUserOption", { mul: this.mulNum });
      this.handleChangeBar(val);
      this.showMul = false;
    },
    //日志
    goRecords() {
      this.$router.push({
        name: "transaction-records"
      });
    },
    openSymbol(type) {
      this.showOverlay = true;
    },
    debounceClick: myUtils.debounce(function(data) {
      this.addList(data);
    }, 1000),
    getCoinListSelf() {
      let that = this;
      that.$Server.get("/uswap/api/selfSwap").then(res => {
        that.coinListData = res.data.data;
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
    symbolChange(data, type) {
      if (type == 1) {
        this.debounceClick(data);
      } else {
        let symbol = data.symbol;
        this.getCoinInfo(data.symbol);
        this.$router.push({
          name: "futures",
          params: { symbol: symbol.replace(/\//g, "") }
        });
        this.closeSybol();
      }
    },
    handleChangeTabs(val) {
      if (val == "1") {
        this.getCoinList();
      } else {
        this.getCoinListSelf();
      }
    },
    submitFormLimit(submitForm, type) {
      this.formItem.compactType = type;
      this.$refs[submitForm].validate(valid => {
        if (valid) {
          this.submitQr();
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    // 下单
    async submitQr() {
      this.loading = true;
      if (this.formItem.placeType == 3) {
        this.formItem.placeType = 1;
      }
      this.loading = true;
      await this.$Server
        .post("/uswap/api/contract", this.formItem)
        .then(res => {
          if (res.data.code == 200) {
            this.$notify({
              title: this.$t("future.成功"),
              message: this.$t("future.委托成功"),
              type: "success"
            });
            this.formReset();
            this.$emit("submitCallback", { dealWay: this.formItem.dealWay });
            this.loading = false;
          } else {
            this.isOrderOpen = false;
            this.loading = false;
            console.log("this.$notify", this.$notify.error);
            this.$notify.error({
              title: this.$t("future.错误"),
              message: res.data.message || res.data.error
            });
          }
        })
        .catch(err => {
          console.log(err);
          // this.$message.error(that.$t("http.t1"));
        });
    },
    // 持仓
    async getCurrentPosition() {
      //仓位列表
      let params = {};
      await this.$Server
        .get("/uswap/api/currentPosition", params)
        .then(res => {
          this.tableloading = false;
          let result = res.data.data;
          this.tableData = result;
        })
        .catch(res => {});
    },
    timeFn() {
      let _that = this;
      this.timer = setInterval(() => {
        _that.getCurrentPosition();
      }, 1000);
    },
    myHoldingSure() {
      this.getCurrentPosition();
    },
    timeChange(val) {
      this.$emit("timeChange", val);
    }
  },
  destroyed() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }
};
</script>

<style lang="less" scoped>
.m-main {
  height: calc(100vh - 1.28rem);
  overflow: auto;
}
.m-con {
  padding: 0.32rem 0.4rem 0 0.4rem;
  background: #ffffff;
  border-radius: 0.4267rem 0.4267rem 0rem 0rem;
}
.m-con-head {
  width: 100%;
  height: 1.28rem;
  line-height: 1.28rem;
  background: #f5f7fa;
  border-radius: 0.2133rem;
  border: 0.0267rem solid #e7e9f2;
  span {
    display: inline-block;
  }
  .name {
    margin-left: 0.32rem;
    background: url(~@/assets/mobile/icon-nav.png) no-repeat left center;
    background-size: 0.3733rem 0.32rem;
    padding-left: 0.48rem;
    font-size: 0.4267rem;
    font-weight: 500;
  }
  .price {
    margin-left: 0.32rem;
    font-weight: 500;
    font-size: 0.4267rem;
  }
  .radiu {
    margin-left: 0.1067rem;
    font-size: 0.32rem;
  }
}
.m-nav {
  padding: 0.4rem;
  font-size: 0.4267rem;
  span {
    margin-right: 0.4rem;
    color: #8d93a6;
    &.active {
      color: #04091a;
    }
  }
}
.up {
  color: var(--up-color);
  direction: ltr;
  text-align: left;
  display: inline-block;
}
.down {
  color: var(--down-color);
  direction: ltr;
  text-align: left;
  display: inline-block;
}
.trade-item-left-bottom {
  margin-top: 0.8rem;
}
.m-order {
  // margin-top: 0.3733rem;
  padding: 0.4rem 0.4rem 0.4rem 0.4rem;
  background-color: #fff;
}
.order-content {
  padding: 0.4267rem 0;
  background: #f5f7fa;
  border-radius: 0.2133rem;
  border: 0.0267rem solid #e7e9f2;
  .nav {
    height: 0.8rem;
    padding: 0 0.32rem;
    border-bottom: 0.0267rem solid #e7e9f2;
    .nav-li {
      font-size: 0.4267rem;
      color: #8d93a6;
      line-height: 0.5067rem;
      font-style: normal;
      margin-right: 0.4267rem;
      position: relative;
    }
    .active {
      font-size: 0.4267rem;
      color: #04091a;
      line-height: 0.5067rem;
      font-weight: 500;
      &::after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 62.5%;
        height: 0.0533rem;
        background: #0053ff;
      }
    }
    .rizhi-icon {
      width: 0.4267rem;
      height: 0.4267rem;
      background: url(~@/assets/mobile/rizhi.png) no-repeat;
      background-size: 100% 100%;
    }
  }
  .nav_1 {
    padding: 0.2933rem 0.32rem 0 0.2933rem;
    /deep/ .el-form-item {
      margin-bottom: 0.32rem;
    }
    .multiple {
      width: 2.1333rem;
      height: 1.0133rem;
      background: #ffffff;
      border-radius: 0.16rem;
      border: 0.0267rem solid #e7e9f2;
      position: relative;
      font-size: 0.3733rem;
      color: #04091a;
      line-height: 0.4533rem;
      padding: 0 0.2133rem;
      &::after {
        content: "";
        width: 0.16rem;
        height: 0.1067rem;
        position: absolute;
        right: 0.2133rem;
        top: 50%;
        transform: translateY(-50%);
        background: url(~@/assets/mobile/down.png) no-repeat;
        background-size: 100% 100%;
      }
    }
    .nav-price {
      .input {
        margin-left: 0.32rem;
        /deep/ .el-input__inner {
          height: 1.0667rem;
          // background: #ffffff;
          border-radius: 0.16rem;
          border: 0.0267rem solid #e7e9f2;
          // padding-right: 1.4933rem;
        }
        .unit {
          width: 1.1733rem;
          height: 0.6933rem;
          background: #eef1f8;
          border-radius: 0.1067rem;
          border: 0.0267rem solid #e7e9f2;
          font-size: 0.3733rem;
          color: #565d73;
          line-height: 0.4533rem;
          margin-top: 0.16rem;
        }
      }
    }
    .coin-number {
      .input {
        // margin-top: 0.32rem;
        /deep/ .el-input__inner {
          height: 1.0667rem;
          // background: #ffffff;
          border-radius: 0.16rem;
          border: 0.0267rem solid #e7e9f2;
          padding: 0 1.3333rem;
        }
        .unit {
          width: 1.1733rem;
          height: 0.6933rem;
          background: #fff;
          font-size: 0.3733rem;
          color: #8d93a6;
          line-height: 0.4533rem;
          text-align: left;
          font-style: normal;
          margin-top: 0.16rem;
        }
      }
    }
    .slider {
      // padding-bottom: ;
    }
    .totle {
      margin-bottom: 0.4267rem;
      font-size: 0.32rem;
      color: #8d93a6;
      line-height: 0.4rem;
      text-align: left;
      font-style: normal;
      .t-coin {
        font-size: 0.32rem;
        color: #04091a;
        line-height: 0.4rem;
        font-style: normal;
        margin-left: 0.1067rem;
      }
    }
    .btns {
      .trade-account-head {
        padding: 0 0 0;
        margin-bottom: 0.4267rem;
        display: flex;
        justify-content: space-between;
        /deep/.el-button {
          flex: 1;
          height: 1.0667rem;

          background: none;
          background-image: linear-gradient(
            293deg,
            transparent 0.2667rem,
            #eef1f8 0
          );
          border: none;
          color: #04091a;
          font-size: 0.3733rem;
          line-height: 0;
          padding: 0;
          margin: 0;
          position: relative;
          overflow: hidden;
          &:last-child {
            background-image: linear-gradient(
              108deg,
              transparent 0.2667rem,
              #eef1f8 0
            );
          }
          &:hover,
          &:focus {
            background-color: none !important;
          }
          &.buy {
            border-radius: 0.5333rem 0.1067rem 0.3733rem 0.5333rem;
          }
          &.activeBuy {
            background-image: linear-gradient(
              289deg,
              transparent 0.2667rem,
              #2eaf70 0
            );
            color: #fff;
            border-radius: 0.5333rem 0.1067rem 0.3733rem 0.5333rem;
          }
          &.sell {
            border-radius: 0.3733rem 0.5333rem 0.5333rem 0.1067rem;
          }
          &.activeSell {
            background-image: linear-gradient(
              108deg,
              transparent 0.2667rem,
              #e34949 0
            );
            color: #fff;
            border-radius: 0.3733rem 0.5333rem 0.5333rem 0.1067rem;
          }
        }
      }
    }
  }
}

.fa-style {
  .name {
    margin-left: 0;
    margin-right: 0.32rem;
    padding-right: 0.48rem;
    padding-right: 0;
  }
  .price {
    margin-left: 0;
    margin-right: 0.32rem;
  }
  .radiu {
    margin-left: 0;
    margin-right: 0.1067rem;
  }
  .m-nav {
    span {
      margin-right: 0;
      margin-left: 0.4rem;
    }
  }
  .order-content {
    .nav {
      .nav-li {
        margin-right: 0;
        margin-left: 0.4267rem;
        .multiple {
          &::after {
            content: "";
            width: 0.16rem;
            height: 0.1067rem;
            position: absolute;
            left: 0.2133rem;
            top: 50%;
            transform: translateY(-50%);
            background: url(~@/assets/mobile/down.png) no-repeat;
            background-size: 100% 100%;
          }
        }
      }
    }
    .nav_1 {
      .multiple {
        &::after {
          content: "";
          width: 0.16rem;
          height: 0.1067rem;
          position: absolute;
          left: 0.2133rem;
          top: 50%;
          right: inherit;
          transform: translateY(-50%);
          background: url(~@/assets/mobile/down.png) no-repeat;
          background-size: 100% 100%;
        }
      }
      .nav-price {
        .input {
          margin-left: 0rem;
          margin-right: 0.32rem;
          /deep/ .el-input__inner {
            padding-right: 0.4rem;
            // padding-left: 1.4933rem;
          }
        }
      }
      .totle {
        .t-coin {
          margin-left: 0;
          margin-right: 0.1067rem;
        }
      }
    }
  }
  .activeSell {
    background-image: linear-gradient(
      290deg,
      transparent 0.2667rem,
      #e34949 0
    ) !important;
    border-radius: 0.5333rem 0.1067rem 0.3733rem 0.5333rem !important;
  }
  .activeBuy {
    background-image: linear-gradient(
      108deg,
      transparent 0.2667rem,
      #2eaf70 0
    ) !important;
    border-radius: 0.3733rem 0.5333rem 0.5333rem 0.1067rem !important;
  }
}
</style>
<style lang="less">
.vue-slider {
  width: auto !important;
  margin-bottom: 0.6933rem;
  color: #e7e9f2;
}
.vue-slider-rail {
  background-color: #e7e9f2;
}
.vue-slider-dot-handle {
  // border: 0.0533rem solid #0053ff;/
  box-shadow: none;
  &:hover {
    transform: scale(1.1);
  }
}
.vue-slider-mark-step {
  width: 0.2667rem !important;
  height: 0.2667rem !important;
  position: relative;
  background-color: #e7e9f2 !important;
  // border: 0.0533rem solid #ffffff;
  &.vue-slider-mark-step-active {
    background-color: #0053ff !important;
  }
  display: block !important;
}
.vue-slider-mark {
  // width: 0.32rem !important;
  // height: 0.32rem !important;
}
.vue-slider-dot-tooltip-inner {
  font-size: 0.32rem;
}
.vue-slider-mark-label {
  // display: none;
  margin-top: 0.1067rem !important;
  font-size: 0.32rem;
  color: #8d93a6;
}
.vue-slider-mark {
  &:first-of-type {
    .vue-slider-mark-label {
      left: 0.2667rem;
      transform: translateX(-50%);
    }
  }
  &:last-of-type {
    .vue-slider-mark-label {
      right: -0.3733rem;
      left: initial;
      transform: translateX(-50%);
    }
  }
}
.el-tooltip__popper.tipBlue {
  background: #0053ff !important;
  padding: 0.0533rem 0.1333rem;
  margin-bottom: 0.1333rem;
}

.el-tooltip__popper.tipBlue[x-placement^="top"] .popper__arrow {
  border-top-color: #0053ff !important;
  display: none;
}
.el-tooltip__popper.tipBlue[x-placement^="top"] .popper__arrow::after {
  border-top-color: #0053ff !important;
}

.fa-style {
  .trade-tabs span {
    margin-right: 0;
    margin-left: 0.4rem;
  }
  .trade-account-head .el-button {
    background-image: linear-gradient(108deg, transparent 0.2667rem, #eef1f8 0);
  }
  .trade-account-head .el-button:last-child {
    background-image: linear-gradient(289deg, transparent 0.2667rem, #eef1f8 0);
  }
  .overlay .trade-account-head {
    .el-button.activeBuy {
      background-image: linear-gradient(
        108deg,
        transparent 0.2667rem,
        #2eaf70 0
      ) !important;
    }
    .el-button.activeSell {
      background-image: linear-gradient(
        289deg,
        transparent 0.2667rem,
        #e34949 0
      ) !important;
    }
  }
}
.fa-style {
  .trade .overlay .close-button {
    right: auto;
    left: 0.4rem;
  }
}
</style>
