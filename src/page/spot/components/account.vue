<template>
  <div class="trade-account">
    <div
    class="trade-account-head"
    :class="{
      'rtl-trade-account-head': language === 'ar-ae',
      'sell-active': formItem.type == (language === 'ar-ae' ? '1' : '2'),
    }">
      <el-button
        @click="isChangeType('1')"
        :class="this.formItem.type == (language === 'ar-ae' ? '2' : '1') ? 'activeBuy' : ''"
        >{{ $t("spot.买入") }}</el-button
      >
      <el-button
        @click="isChangeType('2')"
        :class="this.formItem.type == (language === 'ar-ae' ? '1' : '2') ? 'activeSell' : ''"
        >{{ $t("spot.卖出") }}</el-button
      >
    </div>
    <div class="trade-nav">
      <div class="trade-tabs">
        <span
          v-for="(item, index) in dealWayInfo"
          :key="index + item.value"
          :class="formItem.orderType == item.value ? 'active' : ''"
          @click="handleChangeVal('orderType', item.value)"
          >{{ item.label }}</span
        >
      </div>
    </div>
    <div class="trade-form limit">
      <el-form :model="formItem" ref="ruleFormLimit" :rules="formItemRules">
        <el-form-item v-if="formItem.orderType == '1'" prop="price" key="price">
          <el-input
            v-model="formItem.price"
            @input="limitInput($event, 'price')"
            ><template slot="prefix">{{ $t("spot.价格") }}</template
            ><template slot="suffix">{{ payCoinName }}</template></el-input
          >
        </el-form-item>
        <el-form-item class="trade-input-left" v-else>
          <el-input
            :placeholder="$t('spot.以当前市场最优价格下单')"
            disabled
            style="text-align: center;"
          ></el-input>
        </el-form-item>
        <el-form-item prop="amount" key="amount">
          <el-input v-model="formItem.amount" @input="onAmountInput">
            <template slot="prefix">{{ $t("spot.数量") }} </template>
            <template slot="suffix">
              <span class="coin-suffix">{{ coinName }}</span>
            </template>
          </el-input>
        </el-form-item>
        <vue-slider
          ref="slider3"
          v-bind="sliderOption"
          v-model="processBar"
          :tooltip-formatter="formatTooltip"
          @change="mountChange"
        >
        </vue-slider>
        <el-form-item prop="grossAmount" key="grossAmount">
          <el-input v-model="grossAmount" @input="onGrossAmountInput"
            ><template slot="prefix">{{ $t("spot.成交额") }}</template
            ><template slot="suffix">{{ payCoinName }}</template></el-input
          >
        </el-form-item>
        <!-- 提示 -->
        <div class="trade-buy-tips" v-if="hasLogin">
          <div class="buy-tips-view">
            <div>
              {{ $t("spot.可用") }}
              <span
                ><b>{{ balance }}</b>
                {{ this.formItem.type == 1 ? payCoinName : coinName }}</span
              >
            </div>
          </div>
          <div class="buy-tips-view">
            <div v-if="this.formItem.type == '1'">
              {{ $t("spot.可买") }}
              <span
                ><b>{{ mount }}</b> {{ coinName }}</span
              >
            </div>
            <div v-else>
              {{ $t("spot.可卖") }}
              <span
                ><b>{{ mount }}</b>
                {{ this.formItem.type == 1 ? coinName : payCoinName }}</span
              >
            </div>
          </div>
          <div class="buy-tips-view">
            <div>
              {{ $t("spot.预估手续费") }}≈<span
                ><b>{{ orderfee }}</b>
                {{ this.formItem.type == 1 ? coinName : payCoinName }}</span
              >
            </div>
          </div>
        </div>
        <!-- 按钮组 -->
        <div class="buy-btns" v-if="hasLogin">
          <el-button
            :class="['buy-up', { 'buy-btc': coinName === 'BTC' }]"
            :loading="loading"
            @click="submitFormLimit('ruleFormLimit', 'BUY')"
            v-if="this.formItem.type == '1'"
            >{{ $t("spot.买入") }} {{ coinName }}</el-button
          >
          <el-button
            class="buy-down"
            :loading="loading"
            @click="submitFormLimit('ruleFormLimit', 'SELL')"
            v-else
            >{{ $t("spot.卖出") }} {{ coinName }}</el-button
          >
        </div>
        <div class="buy-btns-login" v-else>
          <el-button class="btn-rigister" @click="toRegister">{{
            $t("spot.立即注册")
          }}</el-button>
          <el-button class="btn-login" @click="toLogin">{{
            $t("spot.登录")
          }}</el-button>
        </div>
      </el-form>
    </div>

    <!-- 下单确认 -->
    <DialogF v-model="isOrderOpen" v-if="isOrderOpen" :width="444">
      <template slot="header">
        <div>
          {{ $t("spot.下单确认")
          }}<span class="fee" v-if="formItem.couponId"
            ><font>{{ $t("spot.体验金") }}</font></span
          >
        </div>
      </template>
      <template slot="content">
        <ul class="order-list">
          <li>
            <span
              ><b>{{ symbolData.symbols }}</b></span
            ><span :class="this.formItem.type == '1' ? 'up' : 'down'">{{
              this.formItem.type == "1" ? $t("spot.买入") : $t("spot.卖出")
            }}</span>
          </li>
          <li>
            <span>{{ $t("spot.委托类型") }}</span>
            <span>{{
              formItem.orderType == "1" ? $t("spot.限价") : $t("spot.市价")
            }}</span>
          </li>
          <li v-if="formItem.orderType == '1'">
            <span>{{ $t("spot.委托价格") }}</span>
            <span>{{ formItem.price }} USDT</span>
          </li>
          <li>
            <span>{{ $t("spot.委托数量") }}</span>
            <span>{{ formItem.amount }} {{ coinName }}</span>
          </li>
          <li>
            <span>{{ $t("spot.价值") }}</span>
            <span>{{ grossAmount }} USDT</span>
          </li>
        </ul>
        <div style="text-align: left; margin: 10px 0;">
          <el-checkbox v-model="noMoreReminders">{{ $t("tips.下次不再提醒") }}</el-checkbox>
        </div>
      </template>
      <template slot="footer">
        <el-button
          type="info"
          class="medium"
          @click="
            isOrderOpen = false;
            loading = false;
          "
          >{{ $t("spot.取消") }}</el-button
        >
        <el-button
          type="primary"
          class="medium"
          @click="submitQr"
          v-if="!loading"
          >{{ $t("spot.确认") }}</el-button
        >
        <el-button type="primary" class="medium" :loading="loading" v-else>{{
          $t("spot.确认")
        }}</el-button>
      </template>
    </DialogF>

    <div v-if="isShowOptionPop">
      <transfer @onClose="isClose"></transfer>
    </div>
  </div>
</template>

<script>
import transfer from "@/components/dialog/transfer";
//slider 滑块
import vueSlider from "vue-slider-component";
import "vue-slider-component/theme/default.css";
import { timestampToTimeByFormat } from "@/lib/utils/date.js";
// 弹窗
import DialogF from "@/components/dialog/futures";
// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";
// import LimitForm from './limitForm.vue'
import { mapGetters } from "vuex";
import VueElementLoading from "vue-element-loading";
// 操作面板委托
export default {
  name: "account",
  props: {
    symbolData: {
      type: Object,
      default: () => ({})
    },
    tickerRes: {
      type: Object,
      default: () => ({})
    },
    newPrice: {
      type: Number,
      default: 0
    }
  },
  components: {
    DialogF,
    vueSlider,
    VueElementLoading,
    transfer
  },
  computed: {
    ...mapGetters(["userInfo", "assetsData", "coinInfo", "hasLogin", "language"]),
    // 获取完整的后缀内容（币种名称+固定字符），交由CSS处理截断
    coinSuffixContent() {
      if (!this.coinName) return '000000000000';
      return this.coinName + '000000000000';
    }
  },
  data() {
    return {
      noMoreReminders: false,
        coinName: "BTC",
      payCoinName: "USDT",
      isShowOptionPop: false,
      sliderOption: {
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
      loading: false,
      feeDataLoading: false,
      feeData: [],
      isOrderFee: false,
      infodata: {}, //币种信息
      marksNum: {
        0: "0%",
        25: "25%",
        50: "50%",
        75: "75%",
        100: "100%"
      },
      marks: {
        1: "1x",
        25: "25x",
        50: "50x",
        75: "75x",
        100: "100x",
        125: "125x"
      }, //杠杆默认标记
      mulNum: 5, //杠杆默认值
      maxMul: 125, //杠杆最大值
      isOrderOpen: false,
      isChangeMulOpen: false,
      processBar: 0, //进度条
      mount: 0, //可开数量
      orderfee: 0, //手续费
      deposit: 0, //保证金
      balance: 0, //资产余额
      dealWayInfo: [
        { label: this.$t("spot.限价"), value: "1" },
        { label: this.$t("spot.市价"), value: "2" }
      ],
      formItem: {
        amount: null,
        coinId: 2,
        entrustType: "2",
        orderType: 2,
        payCoinId: 1,
        price: null,
        type: "1"
      },
      symbol: null,
      formItemRules: {
        price: [
          {
            required: true,
            message: this.$t("spot.价格不能为空"),
            trigger: "blur"
          }
        ],
        amount: [
          {
            required: true,
            message: this.$t("spot.数量不能为空"),
            trigger: ["blur", "input"]
          }
        ]
      },
      grossAmount: "",
      // 优化：添加防抖定时器
      mountFormatTimer: null,
      lastInputTime: 0,
      // 标志：用户是否正在输入成交额
      isGrossAmountUserInput: false
    };
  },
  created() {
    let isHasCoinInfo = JSON.parse(localStorage.getItem("coinInfo"));
    if (isHasCoinInfo) {
      this.infodata = isHasCoinInfo;
      this.resetData(isHasCoinInfo);
    }
    let symbol = this.$route.params.symbol || "BTCUSDT";
    this.symbol = symbol.replace(/USDT/g, "/USDT").toUpperCase();
    this.coinName = this.extractWordsBetweenSlashes(this.symbol);
  },
  methods: {
    onAmountInput(val) {
      // 1. 移除非法字符（保留数字和.）
      val = val.replace(/[^\d.]/g, "");

      // 2. 如果以多个点开头，合并成一个
      val = val.replace(/^\.{2,}/g, ".");

      // 3. 如果以点开头，补0（例：.1 → 0.1）
      if (val.startsWith(".")) {
        val = "0" + val;
      }

      // 4. 只保留一个点
      const firstDotIndex = val.indexOf(".");
      if (firstDotIndex !== -1) {
        val =
          val.slice(0, firstDotIndex + 1) +
          val.slice(firstDotIndex + 1).replace(/\./g, "");
      }

      // 5. 拆分整数和小数部分
      const parts = val.split(".");
      let intPart = parts[0];
      let decPart = parts[1] || "";

      // ✅ 去除多余前导 0（只在整数大于1位时）
      if (intPart.length > 1) {
        intPart = intPart.replace(/^0+/, "") || "0";
      }

      // ✅ 小数部分截断为配置的精度位数
      let amountPrecision = this.infodata.amountPrecision || 8;
      if (decPart.length > amountPrecision) {
        decPart = decPart.slice(0, amountPrecision);
      }

      // ✅ 最终拼接（允许中间态：结尾是点时）
      let newVal = parts.length > 1 ? `${intPart}.${decPart}` : intPart;
      if (val.endsWith(".") && !newVal.includes(".")) {
        newVal += "."; // 允许用户手动输入 1. 或 0.
      }

      this.formItem.amount = newVal;

      // 用户输入数量时，清除成交额用户输入标志
      if (newVal && newVal !== "0") {
        this.isGrossAmountUserInput = false;
      }

      this.$nextTick(() => {
        if (this.$refs.ruleFormLimit) {
          this.$refs.ruleFormLimit.validateField("amount");
        }
      });

      // 优化：输入数量时自动更新相关计算，但不清除其他输入
      this.mountFormat();
      this.updateSliderFromAmount();
    },
    onGrossAmountInput(val) {
      // 标记用户正在输入成交额
      this.isGrossAmountUserInput = true;

      // 1. 格式化输入值
      val = val.replace(/[^\d.]/g, "");

      // 2. 如果以多个点开头，合并成一个
      val = val.replace(/^\.{2,}/g, ".");

      // 3. 如果以点开头，补0（例：.1 → 0.1）
      if (val.startsWith(".")) {
        val = "0" + val;
      }

      // 4. 只保留一个点
      const firstDotIndex = val.indexOf(".");
      if (firstDotIndex !== -1) {
        val =
          val.slice(0, firstDotIndex + 1) +
          val.slice(firstDotIndex + 1).replace(/\./g, "");
      }

      // 5. 拆分整数和小数部分
      const parts = val.split(".");
      let intPart = parts[0];
      let decPart = parts[1] || "";

      // 去除多余前导 0（只在整数大于1位时）
      if (intPart.length > 1) {
        intPart = intPart.replace(/^0+/, "") || "0";
      }

      // 小数部分截断为8位
      let dtoPay = this.infodata.volumePrecision || 8;
      if (decPart.length > dtoPay) {
        decPart = decPart.slice(0, dtoPay);
      }

      // 最终拼接
      let newVal = parts.length > 1 ? `${intPart}.${decPart}` : intPart;
      if (val.endsWith(".") && !newVal.includes(".")) {
        newVal += ".";
      }

      this.grossAmount = newVal;

      // 清空输入时重置标志
      if (!newVal || newVal === "0") {
        this.isGrossAmountUserInput = false;
      }

      // 根据成交额计算数量
      this.calculateAmountFromGrossAmount();
    },
    // 根据成交额计算数量
    calculateAmountFromGrossAmount() {
      if (!this.grossAmount || this.grossAmount <= 0) {
        return;
      }

      let price = 0;
      if (this.formItem.orderType == "1") {
        price = Number(this.formItem.price) || 0;
      } else {
        price = Number(this.tickerRes.price) || 0;
      }

      if (price <= 0) {
        return;
      }

      try {
        let dto = this.infodata.amountPrecision || 8;
        let calculatedAmount = computeFloatNum.divide(
          Number(this.grossAmount),
          price,
          dto
        );

        this.formItem.amount = calculatedAmount > 0 ? calculatedAmount : null;

        // 更新滑块位置
        this.updateSliderFromAmount();

        // 验证表单
        this.$nextTick(() => {
          if (this.$refs.ruleFormLimit) {
            this.$refs.ruleFormLimit.validateField("amount");
          }
        });

        // 更新其他计算
        this.mountFormat();
      } catch (error) {
        console.error("根据成交额计算数量时出错:", error);
      }
    },
    // 根据数量更新滑块位置
    updateSliderFromAmount() {
      if (!this.formItem.amount || this.formItem.amount <= 0) {
        this.processBar = 0;
        return;
      }

      let maxNum = this.formItem.type == "1" ? this.mount : this.balance;
      if (maxNum <= 0) {
        this.processBar = 0;
        return;
      }

      let processNum = (Number(this.formItem.amount) / maxNum) * 100;
      this.processBar = Math.min(Math.max(processNum, 0), 100);
    },
    extractWordsBetweenSlashes(str) {
      let nameindex = str.indexOf("\/");
      let name = str.substring(0, nameindex + 1);
      return name.replace(/\//g, "").toUpperCase();
    },
    isClose(e) {
      this.isShowOptionPop = e;
    },
    showTransfer() {
      this.isShowOptionPop = true;
    },
    isChangeType(val) {
      this.formItem.type = val;
      // 切换买卖类型时重置数量和滑块
      this.formItem.amount = null;
      this.processBar = 0;
      this.isOrderOpen = false;
      this.deposit = 0;
      this.orderfee = 0;
      this.grossAmount = "";
      this.isGrossAmountUserInput = false; // 重置成交额用户输入标志

      // 根据订单类型处理价格
      if (this.formItem.orderType == "2") {
        this.formItem.price = null; // 市价单不需要价格
      }

      this.mountFormat();
    },
    // 新增：智能重置方法，保留用户有效输入
    smartFormReset() {
      // 保存用户输入
      const userAmount = this.formItem.amount;
      const userPrice = this.formItem.price;
      const userGrossAmount = this.grossAmount;
      const isUserInputGross = this.isGrossAmountUserInput;

      // 重置状态值
      this.processBar = 0;
      this.isOrderOpen = false;
      this.deposit = 0;
      this.amount = 0;
      this.orderfee = 0;

      // 恢复有效的用户输入
      if (userAmount && !isNaN(parseFloat(userAmount))) {
        this.formItem.amount = userAmount;
      } else {
        this.formItem.amount = null;
      }

      if (
        userPrice &&
        !isNaN(parseFloat(userPrice)) &&
        this.formItem.orderType == "1"
      ) {
        this.formItem.price = userPrice;
      } else if (this.formItem.orderType == "2") {
        this.formItem.price = null; // 市价单不需要价格
      }

      // 恢复成交额用户输入
      if (
        isUserInputGross &&
        userGrossAmount &&
        !isNaN(parseFloat(userGrossAmount))
      ) {
        this.grossAmount = userGrossAmount;
        this.isGrossAmountUserInput = true;
      } else {
        this.grossAmount = "";
        this.isGrossAmountUserInput = false;
      }

      this.mountFormat();
    },
    formReset() {
      this.processBar = 0;
      this.isOrderOpen = false;
      this.deposit = 0;
      this.formItem.amount = null;
      this.formItem.price = null;
      this.amount = 0;
      this.orderfee = 0;
      this.grossAmount = "";
      this.isGrossAmountUserInput = false; // 重置成交额用户输入标志
      this.mountFormat();
    },
    resetData(data) {
      console.log("resetData-下单计算-初始化数据");
      let userOption = JSON.parse(localStorage.getItem("userOption"));
      if (userOption) {
        if (userOption.mul) {
          this.formItem.mul = userOption.mul;
          this.mulNum = userOption.mul;
        } else {
          this.formItem.mul = data.maxMul;
          this.mulNum = data.maxMul;
        }
        if (userOption.tradeType) {
          this.formItem.tradeType = userOption.tradeType;
        }
      } else {
        this.formItem.tradeType = 1;
      }

      // 优化：只在必要时清除价格，保留用户输入的数量
      if (this.formItem.orderType == "2") {
        this.formItem.price = null; // 市价单清除价格
      }
      this.isOrderFee = false;

      // 使用智能重置替代完全重置
      // this.formReset(); // 注释掉：避免清除用户输入
      this.mountFormat(); // 只更新计算结果
    },
    handleChangeVal(key, val) {
      this.formItem[key] = val;
      if (key == "orderType") {
        // 优化：切换订单类型时的处理
        if (val == "2") {
          // 切换到市价单，清除价格输入
          this.formItem.price = null;
        } else if (val == "1") {
          // 切换到限价单，如果价格为空，则填入当前最新成交价
          if (!this.formItem.price && this.tickerRes.price) {
            this.formItem.price = this.tickerRes.price;
            // 触发表单验证
            this.$nextTick(() => {
              if (this.$refs.ruleFormLimit) {
                this.$refs.ruleFormLimit.validateField("price");
              }
            });
          }
        }

        // 订单类型变化时，根据当前用户输入模式重新计算
        if (this.isGrossAmountUserInput && this.grossAmount) {
          // 如果用户刚输入过成交额，根据成交额重新计算数量
          this.calculateAmountFromGrossAmount();
        } else if (this.formItem.amount) {
          // 如果用户输入了数量，根据数量重新计算成交额
          this.updateGrossAmountFromAmount();
        }

        // 保留数量输入，只更新相关计算
        this.mountFormat();
      }
    },
    depositFormat(val) {
      let mul = this.formItem.mul; //杠杆
      let deposit = computeFloatNum.multiplyFloor(Number(val), 1 / mul, 2);
      this.deposit = isNaN(deposit) ? 0 : deposit;
    },
    mountFormat() {
      // 优化：添加防抖，避免频繁计算
      if (this.mountFormatTimer) {
        clearTimeout(this.mountFormatTimer);
      }

      this.mountFormatTimer = setTimeout(() => {
        this.performMountFormat();
      }, 100); // 100ms防抖
    },

    // 实际的计算方法
    performMountFormat() {
      try {
        // type  买卖判断余额
        let type = this.formItem.type;
        let dto = this.infodata.amountPrecision || 8; //小数位数 coinName
        let dtoPay = this.infodata.volumePrecision || 8; //小数位数 coinName
        let balance = this.assetsPaycoinBalance(this.assetsData, type); //资产余额

        this.balance = balance; //挂载data
        this.mount = 0; //可用归零
        this.orderfee = 0; //手续费归零

        let mount = 0;
        let orderfee = 0;
        let price = 0;

        if (this.formItem.orderType == "1") {
          price = Number(this.formItem.price) || 0;
        } else {
          price = Number(this.tickerRes.price) || 0;
        }

        if (balance <= 0) return false;
        if (!price) return false;

        if (type == "1") {
          mount = computeFloatNum.divideFloor(Number(balance), price, dto);
          // 确保即使小额交易也能计算手续费，增加更高精度
          if (this.formItem.amount && this.formItem.amount > 0) {
            orderfee = computeFloatNum.multiply(
              this.infodata.buyFee || 0,
              this.formItem.amount,
              Math.max(dto, 6) // 使用更高精度来处理小额交易
            );
          }
        } else {
          // 确保即使小额交易也能计算手续费，增加更高精度
          let newOrderfee = 0;
          if (this.formItem.amount && this.formItem.amount > 0) {
            newOrderfee = computeFloatNum.multiply(
              this.infodata.sellFee || 0,
              this.formItem.amount,
              Math.max(dto, 6) // 使用更高精度来处理小额交易
            );
          }
          mount = computeFloatNum.multiplyFloor(Number(balance), price, dto);
          orderfee = computeFloatNum.multiply(newOrderfee, price, dtoPay);
        }

        // 优化：只在没有用户主动输入成交额时才自动计算
        // 避免覆盖用户在成交额输入框中的输入
        if (!this.isGrossAmountUserInput) {
          this.grossAmount = this.formItem.amount
            ? computeFloatNum.multiply(
                Number(this.formItem.amount),
                price,
                dtoPay
              )
            : "";
        }

        this.orderfee = orderfee;
        this.mount = mount;
      } catch (error) {
        console.error("计算过程中出现错误:", error);
        // 出错时设置安全默认值
        this.mount = 0;
        this.orderfee = 0;
        this.grossAmount = "";
      }
    },
    assetsPaycoinBalance(data, type) {
      let payData = 0;
      data.map(item => {
        if (item.unit == this.symbolData.payCoinName && type == "1") {
          payData = item.balance;
        }
        if (item.unit == this.symbolData.coinName && type == "2") {
          payData = item.balance;
        }
      });
      return payData;
    },
    toLogin() {
      this.$router.push({
        name: "login",
        query: {
          redirect: "spot"
        }
      });
    },
    toRegister() {
      this.$router.push({
        name: "register",
        query: {
          redirect: "spot"
        }
      });
    },
    limitInput(value, name) {
      if (!value) return false;
      let dto = this.infodata.pricePrecision;
      let dtoReg = new RegExp(`^\\d*(\\.?\\d{0,${dto}})`, "g");
      this.formItem[name] =
        ("" + value) // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
          .match(dtoReg)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
      this.$nextTick(() => {
        this.$refs["ruleFormLimit"].validateField("price");
      });

      // 价格变化时，根据当前用户输入模式更新相关计算
      if (this.isGrossAmountUserInput && this.grossAmount) {
        // 如果用户刚输入过成交额，根据成交额重新计算数量
        this.calculateAmountFromGrossAmount();
      } else if (this.formItem.amount) {
        // 如果用户输入了数量，根据数量重新计算成交额
        this.updateGrossAmountFromAmount();
      }

      // 更新其他计算
      this.mountFormat();
    },
    mountChangeInput(val) {
      let newVal = Number(val);
      if (!newVal || val == "NaN") {
        this.formItem.amount = "";
        this.processBar = 0; // 清空时重置滑块
        this.grossAmount = "";
        this.isGrossAmountUserInput = false;
        return false;
      }
      let maxNum = this.formItem.type == "1" ? this.mount : this.balance;
      this.$nextTick(() => {
        this.$refs["ruleFormLimit"].validateField("amount");
      });

      // 更新滑块位置（避免无限循环）
      this.updateSliderFromAmount();

      // 更新成交额
      this.updateGrossAmountFromAmount();
    },
    getValueData() {
      if (this.formItem.numbers) {
        let a = this.formItem.numbers.substring(0, 1);
        let b = this.formItem.numbers.substring(1, 2);
        if (a == "0" && b != ".") {
          this.formItem.numbers = this.formItem.numbers.slice(1);
        }
      }
    },
    removeEmptyValues(obj) {
      for (const key in obj) {
        if (obj[key] === null || obj[key] === undefined) {
          delete obj[key];
        } else if (
          typeof obj[key] === "object" &&
          Object.keys(obj[key]).length === 0
        ) {
          delete obj[key];
        }
      }
      return obj;
    },
    mountChange(val) {
      let maxNum = this.formItem.type == "1" ? this.mount : this.balance;
      console.log("滑块变化，最大可用:", maxNum, "滑块值:", val);

      // 优化：确保最大值有效
      if (maxNum <= 0) {
        this.formItem.amount = null;
        this.grossAmount = "";
        return;
      }

      let num = computeFloatNum.multiplyFloor(
        maxNum,
        val / 100,
        this.infodata.amountPrecision
      );

      // 优化：处理极小值和边界情况
      if (val === 0) {
        this.formItem.amount = null;
        this.grossAmount = "";
      } else if (num <= 0) {
        this.formItem.amount = null;
        this.grossAmount = "";
      } else {
        this.formItem.amount = num;
        // 用户通过滑杆改变数量时，清除成交额用户输入标志
        this.isGrossAmountUserInput = false;
        // 根据数量更新成交额
        this.updateGrossAmountFromAmount();
      }

      this.$nextTick(() => {
        if (this.$refs["ruleFormLimit"]) {
          this.$refs["ruleFormLimit"].validateField("amount");
        }
      });

      // 更新相关计算
      this.mountFormat();
    },
    // 根据数量更新成交额
    updateGrossAmountFromAmount() {
      if (!this.formItem.amount || this.formItem.amount <= 0) {
        this.grossAmount = "";
        return;
      }

      let price = 0;
      if (this.formItem.orderType == "1") {
        price = Number(this.formItem.price) || 0;
      } else {
        price = Number(this.tickerRes.price) || 0;
      }

      if (price <= 0) {
        this.grossAmount = "";
        return;
      }

      try {
        let dtoPay = this.infodata.volumePrecision || 8;
        this.grossAmount = computeFloatNum.multiply(
          Number(this.formItem.amount),
          price,
          dtoPay
        );
      } catch (error) {
        console.error("根据数量计算成交额时出错:", error);
        this.grossAmount = "";
      }
    },
    async submitQr() {
      if (this.noMoreReminders && this.hasLogin && this.userInfo) {
        localStorage.setItem(
          `spot_order_confirm_no_remind_${this.userInfo.uid}`,
          "1"
        );
      }
      this.loading = true;
      this.formItem.amount = Number(this.formItem.amount);
      if (this.formItem.price != null) {
        this.formItem.price = Number(this.formItem.price);
      }
      let params = this.removeEmptyValues(this.formItem);
      console.log(params, "params下单参数");
      await this.$Server
        .post("/spot/trade/addEntrust", params)
        .then(res => {
          if (res.data.code == 200) {
            this.$notify({
              title: this.$t("spot.成功"),
              message: this.$t("spot.成功"),
              type: "success",
              duration: 1000
            });
            this.isOrderOpen = false;
            this.formReset();
            this.$emit("submitCallback");
            this.loading = false;
          } else {
            this.isOrderOpen = false;
            this.loading = false;
            this.$notify.error({
              title: this.$t("spot.错误"),
              message: res.data.message || res.data.error,
              duration: 1000
            });
          }
        })
        .catch(err => {
          this.isOrderOpen = false;
          this.loading = false;
          console.log(err);
          // this.$message.error(that.$t("http.t1"));
        });
    },
    submitFormLimit(submitForm, type) {
      if (
        this.hasLogin &&
        this.userInfo &&
        localStorage.getItem(
          `spot_order_confirm_no_remind_${this.userInfo.uid}`
        ) === "1"
      ) {
        this.$refs[submitForm].validate(async valid => {
          if (valid) {
            await this.submitQr();
          } else {
            console.log("error submit!!");
            return false;
          }
        });
        return;
      }
      this.$refs[submitForm].validate(valid => {
        if (valid) {
          this.isOrderOpen = true;
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    formatTooltip(val) {
      val = parseFloat(val.toFixed(2));
      return val + "%";
    },
    formatTooltip2(val) {
      val = parseFloat(val.toFixed(2));
      return val + "x";
    },
    removeEmptyValues(obj) {
      for (const key in obj) {
        if (obj[key] === null || obj[key] === undefined) {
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
  },
  mounted() {},
  beforeDestroy() {
    // 优化：清理定时器，避免内存泄漏
    if (this.mountFormatTimer) {
      clearTimeout(this.mountFormatTimer);
      this.mountFormatTimer = null;
    }
    // 重置标志
    this.isGrossAmountUserInput = false;
  },
  watch: {
    isChangeMulOpen: {
      handler: function(n) {
        let isHasCoinInfo = JSON.parse(localStorage.getItem("coinInfo"));
        if (isHasCoinInfo) {
          this.infodata = isHasCoinInfo;
          // 优化：避免清除用户输入，只更新币种信息和计算结果
          // this.resetData(isHasCoinInfo); // 注释掉：避免清除用户输入

          // 只更新必要的配置信息
          let userOption = JSON.parse(localStorage.getItem("userOption"));
          if (userOption) {
            if (userOption.mul) {
              this.formItem.mul = userOption.mul;
              this.mulNum = userOption.mul;
            } else {
              this.formItem.mul = isHasCoinInfo.maxMul;
              this.mulNum = isHasCoinInfo.maxMul;
            }
            if (userOption.tradeType) {
              this.formItem.tradeType = userOption.tradeType;
            }
          } else {
            this.formItem.tradeType = 1;
          }

          // 只更新计算结果，不清除用户输入
          this.mountFormat();
        }
      }
    },
    assetsData: {
      handler: function(n) {
        this.mountFormat();
      },
      deep: true
    },
    tickerRes: {
      handler: function(n) {
        this.mountFormat();
      },
      deep: true
    },
    symbolData: {
      handler: function(n) {
        // 检查是否是实际的数据变化，避免初始化时的重复处理
        const isSignificantChange =
          !this.infodata ||
          this.infodata.coinId !== n.coinId ||
          this.infodata.payCoinId !== n.payCoinId;

        this.infodata = n;
        this.formItem.coinId = n.coinId;
        this.formItem.payCoinId = n.payCoinId;
        this.coinName = n.coinName;
        this.payCoinName = n.payCoinName;

        if (isSignificantChange) {
          // 优化：只在交易对真正变化时才重置，并保留用户有效输入
          console.log("交易对发生变化，智能重置表单");

          // 保存用户输入
          const userAmount = this.formItem.amount;
          const userPrice = this.formItem.price;

          // 更新币种相关配置
          let userOption = JSON.parse(localStorage.getItem("userOption"));
          if (userOption) {
            if (userOption.mul) {
              this.formItem.mul = userOption.mul;
              this.mulNum = userOption.mul;
            } else {
              this.formItem.mul = n.maxMul;
              this.mulNum = n.maxMul;
            }
            if (userOption.tradeType) {
              this.formItem.tradeType = userOption.tradeType;
            }
          } else {
            this.formItem.tradeType = 1;
          }

          // 智能处理用户输入
          if (this.formItem.orderType == "2") {
            this.formItem.price = null; // 市价单清除价格
          } else if (userPrice && !isNaN(parseFloat(userPrice))) {
            this.formItem.price = userPrice; // 保留有效价格
          }

          // 保留有效数量输入
          if (userAmount && !isNaN(parseFloat(userAmount))) {
            this.formItem.amount = userAmount;
          } else {
            this.formItem.amount = null;
          }

          this.isOrderFee = false;
        }

        // 总是更新计算结果
        this.mountFormat();

        // 原来的代码（注释掉避免清除用户输入）
        // this.resetData(n);
      },
      deep: true,
      immediate: true
    },
    newPrice: {
      handler: function(newVal, oldVal) {
        // 当从深度列表点击价格时，填充到限价单的价格输入框
        if (newVal && newVal > 0 && this.formItem.orderType == "1") {
          console.log("从深度列表设置价格:", newVal);
          this.formItem.price = newVal;
          // 触发表单验证
          this.$nextTick(() => {
            if (this.$refs.ruleFormLimit) {
              this.$refs.ruleFormLimit.validateField("price");
            }
          });
        }
      },
      immediate: false
    }
  },
  filters: {
    ts: function(num) {
      return timestampToTimeByFormat(num, "yyyy-MM-dd");
    }
  }
};
</script>
<style lang="less" scoped>
// 币种后缀样式，添加左边距避免与数值贴太近
.coin-suffix {
  display: inline-block;
  margin-left: 8px;
  padding-left: 4px;
  max-width: 45px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: var(--font-white);
  vertical-align: middle;
}

.fee {
  padding: 0 4px;
  line-height: 16px;
  height: 16px;
  margin-left: 4px;
  font-size: 10px;
  border-radius: 20px;
  color: var(--warning-color);
  background: var(--warning-background);
  font {
    display: inline-block;
    transform: scale(0.9);
  }
}

.trade-account {
  padding: 16px 16px;
}
.trade-account-head {
  padding: 16px 0 0;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  position: relative;
  background: var(--background-input-gray);
  border-radius: 20px;
  padding: 2px;
  
  .el-button {
    background-image: unset !important;
  }
  .el-button:last-child {
    background-image: unset !important;
  }
  &::before {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: calc(50% - 2px);
    height: calc(100% - 4px);
    background: var(--buy-button-color) !important;
    border-radius: 18px;
    transition: all 0.3s ease;
    z-index: 1;
  }
  
  &.sell-active::before {
    left: calc(50% + 2px);
    background: var(--status-error) !important;
  }

  /deep/.el-button {
    flex: 1;
    height: 28px;
    border-radius: 18px;
    background: transparent;
    border: none;
    color: var(--font-secondary);
    font-size: 14px;
    line-height: 28px;
    padding: 0;
    margin: 0;
    position: relative;
    z-index: 2;
    transition: color 0.3s ease;

    &:hover,
    &:focus {
      color: var(--font-white) !important;
      background-color: transparent !important;
    }
    
    &.activeBuy, &.activeSell {
      color: var(--font-button-white-color) !important;
      &:hover {
        color: var(--font-button-white-color);
      }
    }
  }
}
.rtl-trade-account-head {
  &::before {
    background: var(--status-error) !important;
  }
}
.rtl-trade-account-head.sell-active {
  &::before {
    background: var(--buy-button-color) !important;
  }
}
.trade-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  .trade-transfer {
    margin-bottom: 0;
  }
}

.trade-transfer {
  display: flex;
  justify-content: left;
  align-items: center;
  margin-bottom: 8px;
  color: var(--font-secondary);
  span {
    font-weight: 500;
    color: var(--font-title);
    display: inline-block;
    margin-left: 2px;
  }
  img {
    cursor: pointer;
    width: 12px;
    margin-left: 5px;
  }
}
.trade-tabs {
  span {
    display: inline-block;
    cursor: pointer;
    margin-right: 16px;
    color: var(--font-secondary);
    font-size: 14px;
    line-height: 20px;
    font-weight: 500;
    &.active {
      color: var(--font-primary-color);
    }
  }
}

.trade-form {
  position: relative;
  .slider-bar {
    margin-bottom: 16px;
  }
  .slidertip {
    display: flex;
    justify-content: space-between;
    align-items: center;
    span {
      color: var(--font-black);
      font-size: 12px;
      transform: scale(0.8);
    }
  }
  .el-form-item {
    margin-bottom: 16px;
    /deep/.el-form-item__error {
      position: relative;
    }
  }
  .buy-btns {
    margin-bottom: 8px;
    .buy-up,
    .buy-down {
      width: 100%;
      color: var(--font-button-white-color);
      font-family: var(--font-family-montserrat) !important;
      height: 40px;
      border-radius: 20px;
      border: none;
      &:hover {
        opacity: 0.8;
      }
    }
    .buy-up {
      margin-right: 8px;
      background-color: var(--buy-button-color);
      &.buy-btc {
        background-color: var(--buy-button-color);
        color: var(--font-button-white-color);
      }
    }
    .buy-down {
      margin-right: 0;
      background-color: var(--status-error);
    }
  }
  .trade-buy-tips {
    .buy-tips-view {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      line-height: 18px;
      color: var(--font-secondary);
      div:last-child {
        text-align: right;
      }
      span {
        word-break: normal;
        white-space: nowrap;
      }
      b {
        color: var(--font-title);
      }
    }
  }
  .trade-profitor-loss {
    margin-bottom: 12px;
    overflow: hidden;
    .el-checkbox {
      margin-bottom: 8px;
    }
    .el-form-item:last-child {
      margin-bottom: 8px;
    }
  }
  .trade-select-fee {
    .el-select {
      width: 100%;
    }
    /deep/.el-input__inner {
      text-align: left;
      
    }
  }
  .trade-input-left {
    /deep/.el-input__inner {
      text-align: left;
      background: var(--background-input-dark) !important;
      border: 1px solid var(--background-input-dark);
    }
  }
  .buy-btns-login {
   
    .btn-login,
    .btn-rigister {
     
      width: 100%;
      height: 40px;
      line-height: 40px;
      font-size: 14px;
      text-align: center;
      font-weight: 500;
      margin-left: 0;
      padding: 0;
      border-radius: 20px;
      border: none;
    }
    .btn-rigister {
      background-color: var(--background-primary-color);
      color: var(--font-black);
      margin-bottom: 16px;
    }
    .btn-login {
      background: var(--background-input);
      color: var(--font-subtitle);
    }
  }
  .fee-tip {
    padding-top: 8px;
    line-height: 16px;
    color: var(--font-black);
    font-size: 12px;
    span {
      color: var(--font-black);
    }
  }
}
.order-list {
  li {
    display: flex;
    justify-content: space-between;
    padding: 6px 0;
    font-size: 14px;
    color: var(--font-title);
    .up {
      color: var(--up-color);
    }
    .down {
      color: var(--down-color);
    }
  }
}
/deep/.el-slider__runway {
  margin: 6px 0;
  margin-bottom: 5px;
  height: 2px;
  background-color: var(--background-input);
}
/deep/.el-input--suffix .el-input__inner {
  padding-right: 60px;
  font-size: 13px;
  font-weight: 500;
  background-color: var(--background-input-dark) !important;
  &:focus{
    border:solid 1px var(--border-primary-color);
  }
}
/deep/.el-input--prefix .el-input__inner {
  padding-left: 50px;
  font-size: 14px;
  font-weight: 500;
}
/deep/.el-input__prefix {
  left: 8px;
}
/deep/.el-input__suffix {
  color: var(--font-title);
  right: 6px;
}
/deep/.el-input__inner {
  border: 1px solid var(--background-input-dark);
  text-align: right;
  color: var(--font-title);
  background: var(--background-input-dark);
  border-radius: 15px;
}
/deep/.el-slider__button-wrapper {
  width: 12px;
  height: 12px;
  top: -9px;
  z-index: 9;
  .el-slider__button {
    width: 8px;
    height: 8px;
    border: 2px solid var(--border-primary-color);
  }
}
/deep/.el-checkbox__label {
  padding-left: 8px;
}
/deep/.el-slider__bar {
  background-color: var(--background-primary-color);
  height: 2px;
}
/deep/.el-slider__stop {
  top: -4px;
  background-color: var(--background-input);
  border: 2px solid var(--background-secondary);
}
/deep/.el-slider__input {
  float: none;
  width: 100%;
  margin-bottom: 16px;
  margin-top: 0;
  line-height: 40px;
}
/deep/.el-slider__input .el-input__inner {
  text-align: center;
  background: var(--background-input);
  border: none;
  height: 40px;
  line-height: 40px;
  font-size: 16px;
  font-weight: 500;
  border-radius: 20px;
  color: var(--font-title);
}
/deep/.el-slider__input .el-input-number__increase,
/deep/.el-slider__input .el-input-number__decrease {
  border: none;
  background: none;
  width: 40px;
  top: 0;
}
/deep/.el-input-number--small .el-input-number__decrease [class*="el-icon"],
/deep/.el-input-number--small .el-input-number__increase [class*="el-icon"] {
  transform: scale(1.1);
  font-weight: 600;
  // color:#8C95A1;
}
/deep/.el-slider__marks-text {
  margin-top: 10px;
  color: var(--font-secondary);
  font-size: 12px;
}
.mul-box /deep/.el-slider__runway {
  margin: 6px;
}
.tipBlue {
  background: var(--background-primary-color) !important;
  padding: 2px 5px;
}
.fa-style {
  .trade-tabs span {
    margin-right: 0;
    margin-left: 16px;
  }
  .trade-account-head {
    /deep/.el-button {
      width: 47%;
      margin: 0;
      border-radius: 18px;
    }
  }
  .trade-form .buy-btns-login .btn-login {
    margin-right: 0;
  }
  .order-fee-card .card::before {
    left: auto;
    right: 0;
    border-radius: 0;
    border-top-right-radius: 6px;
    border-bottom-right-radius: 6px;
  }

  .order-fee-card .card-btn {
    padding: 0 8px;
  }
  .trade-profitor-loss /deep/.el-checkbox__label {
    margin-left: 0;
    margin-right: 8px;
  }

  .trade-form .buy-btns .buy-up {
    margin-left: 8px;
    margin-right: 0;
  }
  .trade-form .buy-btns .buy-down {
    margin-left: 0;
  }

  .trade-form .trade-buy-tips .buy-tips-view div:last-child {
    text-align: left;
  }
  .trade-form .el-form-item /deep/.el-input__inner {
    direction: ltr;
    text-align: right;
  }
}
</style>

<style lang="less">
.vue-slider {
  width: auto !important;
  margin-bottom: 30px;
  color: var(--font-white) !important;
 
}
.vue-slider-dot-handle {
  background-color: var(--background-card-dark) !important;
  // border: 2px solid var(--border-primary-color);
  box-shadow: none;
  &:hover {
    transform: scale(1.1);
  }
}
.vue-slider-mark-step {
  width: 6px !important;
  height: 6px !important;
  top: -4px !important;
  position: relative;
  background-color: var(--background-card-dark) !important;
  // border: 2px solid #fff;
  &.vue-slider-mark-step-active {
    background-color: var(--background-primary-color) !important;
  }
  display: block !important;
}
.vue-slider-mark {
  width: 10px !important;
}
.vue-slider-dot-tooltip-inner {
  font-size: 12px;
  color: var(--font-black) !important;
}
// .vue-slider-mark-active:last-child{
//     color: #0053FF !important;
// }
.el-tooltip__popper.tipBlue {
  background: var(--background-primary-color) !important;
  padding: 2px 5px;
  margin-bottom: 5px;
}

.el-tooltip__popper.tipBlue[x-placement^="top"] .popper__arrow {
  border-top-color: var(--border-primary-color) !important;
  display: none;
}
.el-tooltip__popper.tipBlue[x-placement^="top"] .popper__arrow::after {
  border-top-color: var(--border-primary-color) !important;
}
</style>
<style>
.custom-label {
  position: absolute;
  top: 100%;
  left: 0;
  transform: translate(-50%, -12px);
  color: #5e697b;
}
.vue-slider-rail {
  background-color: #e7e9f2;
}
.custom-label::after {
  content: "";
  position: absolute;
  top: -19px;
  left: 50%;
  transform: translate(-50%, 5px);
  width: 6px;
  height: 6px;
  border-radius: 6px;
  background-color: #e7e9f2;
  border: 2px solid #fff;
  overflow: hidden;
}

.custom-label.active {
  color: var(--font-primary-color);
  font-weight: bold;
}
.custom-label.active::after {
  background-color: var(--background-primary-color);
}
</style>
<style>
.vue-slider-marks{
  background: var(--background-card-dark) !important;
  height: 4px !important;
}
.vue-slider-dot-handle{
  width: 14px;
  height: 14px;
  background: var(--background-primary-color) !important;
  position: relative;
  top: 2px;
  left: 2px;
}
.vue-slider-mark-step{
  background: var(--background-card-dark) !important;
}
</style>