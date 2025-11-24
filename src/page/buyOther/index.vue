<template>
  <div class="buyOther_page" v-loading="loading">
    <div class="buyOther_container">
      <div class="buyOther_container_left">
        <div class="swap-info" v-if="step == 1">
          <h4 class="buyOther_title">{{ $t("buyOther.t1") }}</h4>
          <div class="buyOther_input">
            <span class="buyOther_input_title">{{ $t("buyOther.t2") }}</span>
            <div class="custom-input-group">
              <el-input
                :placeholder="`${minAmount}~${maxAmount}`"
                v-model="buyCoinData.amount"
                class="custom-input"
                @input="validateIntegerInput"
              />
              <div class="custom-currency-select user-select">
                <el-select
                  v-model="buyCoinData.payCurrency"
                  popper-class="currency-dropdown-popper"
                  @change="changePayInfo"
                >
                  <div slot="prefix" class="selected-currency-icon">
                    <div
                      v-if="getCurrencyIcon(buyCoinData.payCurrency)"
                      class="currency-icon-img"
                    >
                      <img
                        :src="getCurrencyIcon(buyCoinData.payCurrency)"
                        alt=""
                      />
                    </div>
                    <div v-else class="currency-icon">
                      {{ getCurrencySymbol(buyCoinData.payCurrency) }}
                    </div>
                  </div>
                  <el-option
                    v-for="currency in paymentCurrencies"
                    :key="currency.value"
                    :label="currency.label"
                    :value="currency.value"
                  >
                    <div class="currency-option">
                      <div
                        v-if="getCurrencyIcon(currency.value)"
                        class="currency-icon-img"
                      >
                        <img :src="getCurrencyIcon(currency.value)" alt="" />
                      </div>
                      <div v-else class="currency-icon">
                        {{ getCurrencySymbol(currency.value) }}
                      </div>
                      <span>{{ currency.label }}</span>
                    </div>
                  </el-option>
                </el-select>
              </div>
            </div>
          </div>

          <div class="buyOther_input">
            <span class="buyOther_input_title">{{ $t("buyOther.t3") }}</span>
            <div class="custom-input-group">
              <el-input
                disabled
                v-model="buyCoinData.receiveAmount"
                class="custom-input"
              />
              <div class="custom-currency-select">
                <el-select
                  v-model="buyCoinData.receiveCurrency"
                  popper-class="currency-dropdown-popper"
                  @change="changePayInfo"
                >
                  <div slot="prefix" class="selected-currency-icon">
                    <div
                      v-if="getCurrencyIcon(buyCoinData.receiveCurrency)"
                      class="currency-icon-img"
                    >
                      <img
                        :src="getCurrencyIcon(buyCoinData.receiveCurrency)"
                        alt=""
                      />
                    </div>
                    <div v-else class="currency-icon">
                      {{ getCurrencySymbol(buyCoinData.receiveCurrency) }}
                    </div>
                  </div>
                  <el-option
                    v-for="currency in cryptoCurrencies"
                    :key="currency.value"
                    :label="currency.label"
                    :value="currency.value"
                  >
                    <div class="currency-option">
                      <div
                        v-if="getCurrencyIcon(currency.value)"
                        class="currency-icon-img"
                      >
                        <img :src="getCurrencyIcon(currency.value)" alt="" />
                      </div>
                      <div v-else class="currency-icon">
                        {{ getCurrencySymbol(currency.value) }}
                      </div>
                      <span>{{ currency.label }}</span>
                    </div>
                  </el-option>
                </el-select>
              </div>
            </div>
          </div>
          <h4 class="buyOther_title channel-title">{{ $t("buyOther.t4") }}</h4>
          <div class="channel-list" v-if="buyOtherData.length > 0">
            <div
              v-for="(item, index) in buyOtherData"
              :key="index"
              class="channel-item"
              :class="{
                'channel-item-selected': buyCoinData.selectedChannel === item
              }"
              @click="selectChannel(item)"
            >
              <div class="channel-item-type">
                <p class="channel-item-type-logo">
                  <img
                    v-if="getChannelIcon(item)"
                    :src="getChannelIcon(item)"
                    alt=""
                    class="channel-logo"
                  />
                </p>
                <p class="channel-item-type-name">{{ item }}</p>
              </div>
              <div class="channel-item-brand">
                <template
                  v-if="
                    buyCoinData.selectedChannel !== 'TodayPay' &&
                      item === 'TodayPay'
                  "
                >
                  <img src="@/assets/Refactor/cardBuyCoins/BRLPay.svg" alt="" />
                  <img src="@/assets/Refactor/cardBuyCoins/MXNPay.svg" alt="" />
                </template>
                <template
                  v-else-if="
                    buyCoinData.selectedChannel === 'TodayPay' &&
                      item === 'TodayPay' &&
                      buyCoinData.payCurrency === 'BRL'
                  "
                >
                  <img src="@/assets/Refactor/cardBuyCoins/BRLPay.svg" alt="" />
                </template>
                <template
                  v-else-if="
                    buyCoinData.selectedChannel === 'TodayPay' &&
                      item === 'TodayPay' &&
                      buyCoinData.payCurrency === 'MXN'
                  "
                >
                  <img src="@/assets/Refactor/cardBuyCoins/MXNPay.svg" alt="" />
                </template>
                <template v-else>
                  <img
                    class="visa"
                    src="@/assets/Refactor/cardBuyCoins/visa_master.svg"
                    alt=""
                  />
                  <img
                    class="wsd"
                    src="@/assets/Refactor/cardBuyCoins/mastercard.svg"
                    alt=""
                  />
                  <img
                    class="iPhone"
                    src="@/assets/Refactor/cardBuyCoins/apple-pay.svg"
                    alt=""
                  />
                  <img src="@/assets/Refactor/cardBuyCoins/google_pay.svg" alt="" />
                </template>
              </div>
              <!-- 这里可以放渠道信息 -->
            </div>
          </div>
        </div>
        <div class="personal-info" v-if="step == 2">
          <div class="step-header">
            <el-button @click="goBack" type="text" class="back-btn">
              <i class="el-icon-arrow-left"></i> {{ $t("bindgoogle.t15") }}
            </el-button>
          </div>
          <h4 class="buyOther_title">{{ $t("buyOther.t5") }}</h4>
          <div class="buyOther_input custom-input-group">
            <el-input
              :placeholder="$t('buyOther.t6')"
              v-model="buyCoinData.email"
              class="custom-input"
            />
          </div>
          <template v-if="buyCoinData.selectedChannel == 'TodayPay'">
            <h4 class="buyOther_title">{{ $t("buyOther.t7") }}</h4>
            <div class="buyOther_input custom-input-group">
              <el-input
                :placeholder="$t('buyOther.t8')"
                v-model="buyCoinData.phone"
                class="custom-input"
                @input="validatePhoneNumber"
              />
            </div>
          </template>

          <h4 class="buyOther_title">{{ $t("buyOther.t9") }}</h4>
          <div class="buyOther_input name-inputs">
            <el-input
              :placeholder="$t('buyOther.t10')"
              v-model="buyCoinData.lastName"
              class="custom-input lastname-input"
            />
            <el-input
              :placeholder="$t('buyOther.t11')"
              v-model="buyCoinData.firstName"
              class="custom-input firstname-input"
            />
          </div>

          <template v-if="buyCoinData.selectedChannel == 'WynPay'">
            <h4 class="buyOther_title">{{ $t("buyOther.t12") }}</h4>
            <div class="buyOther_input date-inputs">
              <el-date-picker
                v-model="buyCoinData.birthDate"
                type="date"
                :placeholder="$t('buyOther.t13')"
                format="yyyy-MM-dd"
                value-format="yyyy-MM-dd"
                class="date-picker"
              >
              </el-date-picker>
            </div>
          </template>
        </div>
        <div class="paytype-select" v-if="step == 3">
          <div class="step-header">
            <el-button @click="goBack" type="text" class="back-btn">
              <i class="el-icon-arrow-left"></i> {{ $t("bindgoogle.t15") }}
            </el-button>
          </div>
          <h4 class="buyOther_title">
            {{ $t("buyOther.t32") }}
          </h4>
          <el-radio-group
            v-model="buyCoinData.paymentMethod"
            class="payment-method-list"
          >
            <el-radio
              v-for="method in paymentMethodList"
              :key="method"
              :label="method"
              class="payment-method-item"
            >
              <div class="payment-method-inner-content">
                <img
                  v-if="getPaymentMethodIcon(method)"
                  :src="getPaymentMethodIcon(method)"
                  :alt="method"
                  class="payment-method-icon"
                />
                <span v-else class="payment-method-icon-placeholder"></span>
                <span class="payment-method-name">{{
                  $t(`buyOther.${method}`)
                }}</span>
              </div>
            </el-radio>
          </el-radio-group>
        </div>
      </div>
      <div class="buyOther_container_right">
        <div class="buyOther_detail_header">
          <span class="buyOther_detail_header_title">{{
            $t("buyOther.t14")
          }}</span>
          <span class="timer"><i class="el-icon-time"></i> {{ timer }}s</span>
        </div>
        <div class="order_details">
          <div class="detail_item">
            <span class="detail_label">{{ $t("buyOther.t15") }}</span>
            <div class="detail_value">
              <span
                v-if="
                  buyCoinData.selectedChannel &&
                    getChannelIcon(buyCoinData.selectedChannel)
                "
                class="provider_icon"
              >
                <img
                  :src="getChannelIcon(buyCoinData.selectedChannel)"
                  alt=""
                  class="provider_icon_img"
                />
              </span>
              <span>{{ buyCoinData.selectedChannel }}</span>
            </div>
          </div>

          <!-- <div class="detail_item">
            <span class="detail_value">{{ walletAddress || "" }}</span>
          </div> -->

          <div class="detail_item">
            <span class="detail_label">{{ $t("buyOther.t16") }}</span>
            <span class="detail_value detail_important"
              >{{ buyCoinData.amount || "--" }}
              {{ buyCoinData.payCurrency }}</span
            >
          </div>

          <div class="detail_item">
            <span class="detail_label">{{ $t("buyOther.t17") }}</span>
            <span class="detail_value"
              >1{{ buyCoinData.payCurrency }}≈{{ getExchangeRate() }}
              {{ buyCoinData.receiveCurrency }}</span
            >
          </div>

          <div class="detail_item">
            <span class="detail_label">{{ $t("buyOther.t3") }}</span>
            <span class="detail_value detail_important">
              {{ buyCoinData.receiveAmount || "--" }}
              <img
                v-if="getCurrencyIcon(buyCoinData.receiveCurrency)"
                :src="getCurrencyIcon(buyCoinData.receiveCurrency)"
                class="currency-detail-icon"
                alt=""
              />
              <span v-else>{{ buyCoinData.receiveCurrency }}</span>
            </span>
          </div>

          <div class="detail_disclaimer">
            <h3>{{ $t("buyOther.t18") }}</h3>
            <p>
              {{ $t("buyOther.t19") }}{{ buyCoinData.selectedChannel
              }}{{ $t("buyOther.t20") }}{{ buyCoinData.selectedChannel
              }}{{ $t("buyOther.t21") }}{{ buyCoinData.selectedChannel
              }}{{ $t("buyOther.t22") }}{{ buyCoinData.selectedChannel
              }}{{ $t("buyOther.t23") }}
            </p>
            <div class="disclaimer_checkbox">
              <el-checkbox v-model="agreedToTerms">{{
                $t("buyOther.t24")
              }}</el-checkbox>
            </div>
          </div>

          <div class="submit_button_container">
            <el-button
              type="primary"
              @click="submitOrder"
              class="submit_button"
              >{{ $t("buyOther.t25") }}</el-button
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import usdcIcon from "@/assets/imgs/userinfo/usdc.png";
import usdtIcon from "@/assets/imgs/userinfo/usdt.png";
import btcIcon from "@/assets/imgs/userinfo/btc.png";
import ethIcon from "@/assets/imgs/userinfo/eth.png";
import bnbIcon from "@/assets/imgs/userinfo/bnb.png";
import TodayPayIcon from "@/assets/thirdParty/TodayPay.png";
import WynPayIcon from "@/assets/thirdParty/WynPay.png";
import AlchemyPayIcon from "@/assets/thirdParty/AlchemyPay.png";
import moonpayIcon from "@/assets/thirdParty/moonpay.png";

// 导入一些常用法币图标作为示例，其他图标会通过方法动态加载
import USDIcon from "@/assets/thirdParty/country/USD.png";
import EURIcon from "@/assets/thirdParty/country/EUR.png";
import JPYIcon from "@/assets/thirdParty/country/JPY.png";
import AFNIcon from "@/assets/thirdParty/country/AFN.png";
// 支付方式图标
import IconVisa from "@/assets/Refactor/cardBuyCoins/visa_master.svg"; // visa
import IconMastercard from "@/assets/Refactor/cardBuyCoins/mastercard.svg"; // 银行卡
import IconGooglePay from "@/assets/Refactor/cardBuyCoins/google_pay.svg"; // google
import IconApplePay from "@/assets/Refactor/cardBuyCoins/apple-pay.svg"; // apple
export default {
  name: "BuyOther",
  data() {
    return {
      loading: false,
      buyOtherData: [],
      buyCoinData: {
        amount: null,
        payCurrency: "USD",
        receiveCurrency: "USDC",
        receiveAmount: "0.00",
        coinName: "",
        coinType: "",
        selectedChannel: null,
        email: "",
        lastName: "",
        firstName: "",
        birthDate: "",
        phone: "",
        paymentMethod: null // 新增：选中的支付方式
      },
      paymentCurrencies: [],
      cryptoCurrencies: [],
      walletAddress: "",
      agreedToTerms: false,
      currencyIcons: {
        USDC: usdcIcon,
        USDT: usdtIcon,
        ETH: ethIcon,
        BTC: btcIcon,
        BNB: bnbIcon,
        // 添加一些常用法币图标
        USD: USDIcon,
        EUR: EURIcon,
        JPY: JPYIcon,
        AFN: AFNIcon
      },
      channelIcons: {
        TodayPay: TodayPayIcon,
        WynPay: WynPayIcon,
        AlchemyPay: AlchemyPayIcon,
        MoonPay: moonpayIcon
      },
      paymentMethodIcons: {
        // 新增：支付方式图标映射
        "Credit Card": IconVisa,
        "Google Pay": IconGooglePay,
        "Apple Pay": IconApplePay,
        "Bank Transfer": IconMastercard // 假设"Bank Transfer"可能从API返回
      },
      exchangeRates: {},
      step: 1,
      timer: 30,
      timerInterval: null,
      orderId: "",
      ssoHash: "",
      maxAmount: 0,
      minAmount: 0,
      paymentMethodList: []
    };
  },
  computed: {
    canSubmit() {
      // MoonPay只需要基本信息即可
      if (this.buyCoinData.selectedChannel === "MoonPay") {
        return (
          this.buyCoinData.amount &&
          this.buyCoinData.selectedChannel &&
          this.agreedToTerms
        );
      }

      // 其他渠道需要完整的表单信息
      return (
        this.buyCoinData.amount &&
        this.buyCoinData.selectedChannel &&
        this.buyCoinData.email &&
        this.buyCoinData.phone &&
        this.buyCoinData.lastName &&
        this.buyCoinData.firstName &&
        this.buyCoinData.birthDate &&
        this.agreedToTerms
      );
    }
  },
  mounted() {
    this.getBuyOtherList();
    this.startTimer();
  },
  beforeDestroy() {
    this.clearTimer();
  },
  methods: {
    startTimer() {
      this.clearTimer();
      this.timer = 30;
      this.timerInterval = setInterval(() => {
        if (this.timer > 0) {
          this.timer--;
        } else {
          if (
            this.buyCoinData.payCurrency &&
            this.buyCoinData.receiveCurrency &&
            this.buyCoinData.selectedChannel
          ) {
            this.getThirdExchangeRate();
          }
          this.timer = 30;
        }
      }, 1000);
    },
    clearTimer() {
      if (this.timerInterval) {
        clearInterval(this.timerInterval);
        this.timerInterval = null;
      }
    },
    getCurrencySymbol(currency) {
      const symbols = {
        USD: "$",
        EUR: "€",
        CNY: "¥",
        JPY: "¥",
        BTC: "₿",
        ETH: "Ξ",
        USDT: "₮",
        USDC: "₮",
        BNB: "B"
      };
      return symbols[currency] || currency.charAt(0);
    },
    // 获取货币图标
    getCurrencyIcon(currency) {
      // 优先从预设的图标中获取
      if (this.currencyIcons[currency]) {
        return this.currencyIcons[currency];
      }

      // 尝试从 country 文件夹获取图标
      try {
        // 注意：这种方式需要确保图标文件名与货币代码一致
        return require(`@/assets/thirdParty/country/${currency}.png`);
      } catch (e) {
        // 如果找不到图标，返回 null
        return null;
      }
    },
    // 获取渠道图标
    getChannelIcon(channel) {
      return this.channelIcons[channel] || null;
    },
    // 获取三方买币列表
    getBuyOtherList() {
      this.loading = true;
      var that = this;
      that.$Server
        .get("/ucenter/thirdPartyBuyCoin/getList")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            that.buyOtherData = resData;
            // 默认选中第一个渠道
            if (that.buyOtherData.length > 0) {
              that.selectChannel(that.buyOtherData[0]);
            }
            that.getWalletAddress();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
      // .finally(() => {
      //   this.loading = false;
      // });
    },
    // 获取三方汇率
    getThirdExchangeRate() {
      //   this.loading = true;
      if (
        !this.buyCoinData.selectedChannel &&
        !this.buyCoinData.payCurrency &&
        !this.buyCoinData.receiveCurrency
      ) {
        return;
      }
      var that = this;
      that.loading = true;
      that.$Server
        .get("/ucenter/thirdPartyBuyCoin/getThirdExchangeRate", {
          channelType: that.buyCoinData.selectedChannel,
          fiat: that.buyCoinData.payCurrency,
          unit: that.buyCoinData.receiveCurrency
        })
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            that.exchangeRates = resData;
            that.maxAmount = resData.maxAmount;
            that.minAmount = resData.minAmount;
            that.startTimer();
            that.calculateReceiveAmount();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .finally(() => {
          this.loading = false;
        });
    },
    // 获取交易对
    getTradePair() {
      return new Promise((resolve, reject) => {
        var that = this;
        that.$Server
          .get("/ucenter/thirdPartyBuyCoin/getThirdSymbol", {
            channelType: that.buyCoinData.selectedChannel
          })
          .then(res => {
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : {};
              // 处理API返回的交易对数据
              that.updateCurrencyOptions(resData.data);
              resolve(resData.data);
            } else {
              that.$message.error(res.data.message);
              reject(res.data.message);
            }
          });
      });
    },
    // 更新货币选项
    updateCurrencyOptions(tradePairData) {
      // 清空现有选项
      this.paymentCurrencies = [];
      this.cryptoCurrencies = [];

      // 遍历返回的交易对数据
      Object.keys(tradePairData).forEach(fiatCurrency => {
        // 添加法币选项
        this.paymentCurrencies.push({
          label: fiatCurrency,
          value: fiatCurrency
        });

        // 获取当前法币对应的加密货币
        const cryptos = tradePairData[fiatCurrency];

        // 为每个加密货币添加选项（如果尚未添加）
        cryptos.forEach(crypto => {
          if (!this.cryptoCurrencies.some(item => item.value === crypto)) {
            this.cryptoCurrencies.push({
              label: crypto,
              value: crypto
            });
          }
        });
      });

      // 如果当前选择的货币不在新的选项中，重置为第一个选项
      if (
        this.paymentCurrencies.length > 0 &&
        !this.paymentCurrencies.some(
          item => item.value === this.buyCoinData.payCurrency
        )
      ) {
        this.buyCoinData.payCurrency = this.paymentCurrencies[0].value;
      }

      if (
        this.cryptoCurrencies.length > 0 &&
        !this.cryptoCurrencies.some(
          item => item.value === this.buyCoinData.receiveCurrency
        )
      ) {
        this.buyCoinData.receiveCurrency = this.cryptoCurrencies[0].value;
      }

      // 在设置了默认币种后调用汇率接口
      //     if (
      //       this.buyCoinData.payCurrency &&
      //       this.buyCoinData.receiveCurrency &&
      //       this.buyCoinData.selectedChannel
      //     ) {
      //       this.getThirdExchangeRate();
      //     }
    },
    // 选择渠道
    async selectChannel(channel) {
      this.buyCoinData.selectedChannel = channel;
      await this.getTradePair();
      // 选择渠道后直接调用汇率接口
      if (this.buyCoinData.payCurrency && this.buyCoinData.receiveCurrency) {
        this.getThirdExchangeRate();
        this.getWalletAddress();
      }
    },
    // 计算将收到的金额（实际应根据汇率计算）
    calculateReceiveAmount() {
      if (this.buyCoinData.amount) {
        const rate = this.exchangeRates.rate;
        this.buyCoinData.receiveAmount = (
          this.buyCoinData.amount * rate
        ).toFixed(8);
      } else {
        this.buyCoinData.receiveAmount = "0.00";
      }
    },
    // 获取汇率
    getExchangeRate() {
      const rate = this.exchangeRates ? this.exchangeRates.rate : null;
      return rate;
    },
    // 获取钱包地址
    getWalletAddress() {
      var that = this;
      that.$Server
        .post(
          `/ucenter/thirdPartyBuyCoin/getMemberInfo?channelType=${that.buyCoinData.selectedChannel}`
        )
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            that.orderId = resData.ssoOrderId;
            that.ssoHash = resData.ssoHash;
            that.walletAddress = resData.walletAddress;
            that.buyCoinData.email = resData.email;
            that.buyCoinData.lastName = resData.lastName;
            that.buyCoinData.firstName = resData.firstName;
            that.buyCoinData.birthDate = resData.birthDate;
            that.buyCoinData.phone = resData.phone;
            console.log(resData, "---xxxreas");
          } else {
            that.$message.error(res.data.message);
          }
        });
    },
    changePayInfo() {
      if (this.buyCoinData.payCurrency && this.buyCoinData.receiveCurrency) {
        this.getThirdExchangeRate();
        this.getWalletAddress();
      }
    },
    // 验证手机号只能输入数字
    validatePhoneNumber(value) {
      // 使用正则表达式替换非数字字符
      this.buyCoinData.phone = value.replace(/\D/g, "");
    },
    validateIntegerInput(value) {
      // 使用正则表达式替换非数字字符
      this.buyCoinData.amount = value.replace(/\D/g, "");
    },
    // 返回上一步
    goBack() {
      this.step = 1;
      this.getWalletAddress();
    },

    // 获取支付方式
    getPaymentMethod() {
      var that = this;
      that.$Server
        .get("/ucenter/thirdPartyBuyCoin/getPaymentMethod", {
          channelType: that.buyCoinData.selectedChannel,
          coinFiat: that.buyCoinData.payCurrency
        })
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            that.paymentMethodList = resData;
            console.log(resData, "支付方式");
          } else {
            that.$message.error(res.data.message);
          }
        });
    },
    // 新增：获取支付方式图标
    getPaymentMethodIcon(method) {
      return this.paymentMethodIcons[method] || null;
    },
    // MoonPay直接下单
    placeMoonPayOrder() {
      if (!this.agreedToTerms) {
        this.$message.error(this.$t("buyOther.t29"));
        return;
      }

      var that = this;
      let params = {
        channelType: that.buyCoinData.selectedChannel,
        coinFiat: that.buyCoinData.payCurrency,
        coinUnit: that.buyCoinData.receiveCurrency,
        orderAmount: that.buyCoinData.amount,
        orderId: that.orderId,
        ssoHash: that.ssoHash
      };

      this.loading = true;
      that.$Server
        .post("/ucenter/thirdPartyBuyCoin/placeOrder", params)
        .then(res => {
          console.log(res, "MoonPay提交");
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            window.open(resData.placeOrderUrl, "_blank");
            that.$message.success(this.$t("buyOther.t31"));
            this.$router.push(`/${this.$route.params.lang}`);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .finally(() => {
          this.loading = false;
        });
    },
    // 提交订单
    submitOrder() {
      if (this.step == 1) {
        if (!this.buyCoinData.amount) {
          this.$message.error(this.$t("buyOther.t26"));
          return;
        }

        // 检查金额是否在最小最大值范围内
        const amount = parseFloat(this.buyCoinData.amount);
        if (amount < this.minAmount) {
          this.$message.error(
            `${this.$t("buyOther.t27")}${this.minAmount}${
              this.buyCoinData.payCurrency
            }`
          );
          return;
        }
        if (amount > this.maxAmount) {
          this.$message.error(
            `${this.$t("buyOther.t28")}${this.maxAmount}${
              this.buyCoinData.payCurrency
            }`
          );
          return;
        }

        // MoonPay直接调用下单接口，不需要填写表单
        if (this.buyCoinData.selectedChannel === "MoonPay") {
          this.placeMoonPayOrder();
          return;
        }

        if (this.buyCoinData.selectedChannel === "TodayPay") {
          this.step = 2; //today Pay填写书生年月入
        } else if (this.buyCoinData.selectedChannel === "AlchemyPay") {
          this.step = 3; //AlchemyPay选择付款方式
          this.getPaymentMethod();
        } else {
          this.step = 2; //today Pay填写书生年月入
        }
        return;
      } else {
        if (!this.agreedToTerms) {
          this.$message.error(this.$t("buyOther.t29"));
          return;
        } else if (!this.buyCoinData.amount) {
          this.$message.error(this.$t("buyOther.t26"));
          return;
        } else if (!this.buyCoinData.selectedChannel) {
          this.$message.error(this.$t("buyOther.t30"));
          return;
        } else if (
          this.buyCoinData.selectedChannel === "AlchemyPay" &&
          !this.buyCoinData.paymentMethod
        ) {
          this.$message.error(this.$t("buyOther.t32"));
          return;
        } else if (
          !this.buyCoinData.email &&
          this.buyCoinData.selectedChannel !== "AlchemyPay"
        ) {
          this.$message.error(this.$t("buyOther.t6"));
          return;
        } else if (
          !this.buyCoinData.phone &&
          this.buyCoinData.selectedChannel == "TodayPay"
        ) {
          this.$message.error(this.$t("buyOther.t8"));
          return;
        } else if (
          !this.buyCoinData.lastName &&
          this.buyCoinData.selectedChannel !== "AlchemyPay"
        ) {
          this.$message.error(this.$t("buyOther.t10"));
          return;
        } else if (
          !this.buyCoinData.firstName &&
          this.buyCoinData.selectedChannel !== "AlchemyPay"
        ) {
          this.$message.error(this.$t("buyOther.t11"));
          return;
        } else if (
          !this.buyCoinData.birthDate &&
          this.buyCoinData.selectedChannel == "WynPay"
        ) {
          this.$message.error(this.$t("buyOther.t12"));
          return;
        }
        var that = this;
        let params = {
          birthday: that.buyCoinData.birthDate,
          channelType: that.buyCoinData.selectedChannel,
          coinFiat: that.buyCoinData.payCurrency,
          coinUnit: that.buyCoinData.receiveCurrency,
          email: that.buyCoinData.email,
          firstName: that.buyCoinData.firstName,
          lastName: that.buyCoinData.lastName,
          orderAmount: that.buyCoinData.amount,
          orderId: that.orderId,
          phone: that.buyCoinData.phone,
          ssoHash: that.ssoHash,
          paymentMethod: that.buyCoinData.paymentMethod
        };
        if (that.buyCoinData.selectedChannel === "AlchemyPay") {
          params.paymentMethod = that.buyCoinData.paymentMethod; // 新增参数
        }
        this.loading = true;
        that.$Server
          .post("/ucenter/thirdPartyBuyCoin/placeOrder", params)
          .then(res => {
            console.log(res, "提交");

            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : {};
              console.log(res, "提交111");

              if (that.buyCoinData.selectedChannel === "TodayPay") {
                window.open(resData.placeOrderUrl, "_blank");
              } else if (this.buyCoinData.selectedChannel === "WynPay") {
                // 构建参数对象
                const params = {
                  sso_customer_id: resData.orderId,
                  sso_hash: resData.ssoHash,
                  email_address: resData.email,
                  customer_first_name: resData.firstName,
                  customer_surname: resData.lastName,
                  dob: resData.birthday,
                  wallet_address: that.walletAddress,
                  sso_order_id: resData.orderId,
                  order_amount: resData.orderAmount,
                  currency: resData.coinFiat,
                  crypto_currency: resData.coinUnit
                };
                // 将参数转换为URL查询字符串
                const queryParams = Object.keys(params)
                  .map(key => key + "=" + encodeURIComponent(params[key]))
                  .join("&");
                // 打开新页签跳转到PaymentGateway
                window.open(
                  `/${that.$route.params.lang}/PaymentGateway?${queryParams}`,
                  "_blank"
                );
              } else if (this.buyCoinData.selectedChannel === "AlchemyPay") {
                window.open(resData.placeOrderUrl, "_blank");
              }
              that.$message.success(this.$t("buyOther.t31"));
              this.$router.push(`/${this.$route.params.lang}`);
            } else {
              that.$message.error(res.data.message);
            }
          })
          .finally(() => {
            this.loading = false;
          });
      }
    }
  },
  watch: {
    buyCoinData: {
      handler(newVal, oldVal) {
        // 计算收到金额
        this.calculateReceiveAmount();

        // 如果没有旧值，或者支付/接收货币发生变化，并且已选择渠道，则获取汇率
        // if (this.buyCoinData.selectedChannel) {
        //   // 首次渲染或属性发生变化时
        //   if (
        //     !oldVal ||
        //     newVal.payCurrency !== (oldVal && oldVal.payCurrency) ||
        //     newVal.receiveCurrency !== (oldVal && oldVal.receiveCurrency) ||
        //     newVal.selectedChannel !== (oldVal && oldVal.selectedChannel)
        //   ) {
        //     this.getThirdExchangeRate();
        //   }
        // }
      },
      deep: true
    }
  }
};
</script>
<style lang="less" scoped>
.buyOther_page {
  padding: 20px;
  background-color: var(--background-dark);
}
.buyOther_container {
  max-width: 1240px;
  margin: 0 auto;
  background-color: var(--background-dark);
  border-radius: 8px;
  padding: 20px;
  display: flex;
  gap: 70px;
}
.buyOther_container_left {
  max-width: 600px;
  flex: 2;
}
.buyOther_container_right {
  // flex: 1;
  min-width: 300px;
  max-width: 400px;
  height: 320px;
  padding: 20px;
  border: 1px solid var(--border-tag-gray);
  border-radius: 8px;
  background-color: var(--background-secondary);
}
.buyOther_detail_header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: PingFang SC, PingFang SC;
  font-weight: 500;
  font-size: 14px;
  color: var(--font-title);
  margin-bottom: 15px;
  .buyOther_detail_header_title {
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 16px;
    color: var(--font-title);
  }
  .timer {
    color: var(--font-subtitle);
    font-family: Inter, Inter;
    font-weight: 400;
    font-size: 12px;
    i {
      margin-right: 3px;
    }
  }
}
.buyOther_title {
  margin-bottom: 16px;
  font-family: PingFang SC, PingFang SC;
  font-weight: 500;
  font-size: 24px;
  color: var(--font-title);
  text-align: left;
  font-style: normal;
  text-transform: none;
}

.channel-title {
  margin-top: 60px;
  margin-bottom: 38px;
}
.buyOther_input {
  margin-bottom: 25px;

  .buyOther_input_title {
    display: block;
    margin-bottom: 4px;
    font-size: 14px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    color: var(--font-subtitle);
    text-align: left;
    font-style: normal;
    text-transform: none;
  }
}

.name-inputs {
  display: flex;
  gap: 15px;

  .lastname-input {
    flex: 1;
  }

  .firstname-input {
    flex: 1;
  }
  /deep/ .el-input__inner {
    height: 45px;
    font-family: Inter, Inter;
    font-weight: 400;
    font-size: 18px;
    border-radius: 30px;
    background-color: var(--background-input);
    border:solid 1px var(--border-color);
    color: var(--font-white);
 
  }
}
.date-inputs {
  /deep/ .el-input__inner {
    height: 45px;
    font-family: Inter, Inter;
    font-weight: 400;
    font-size: 18px;
  }
}
.date-picker {
  width: 100%;
}

.custom-input-group {
  display: flex;
  border: 1px solid var(--border-tag-gray);
  border-radius: 4px;
  overflow: hidden;
  background-color: var(--background-input-gray);
  border-radius: 30px;

  .custom-input {
    flex: 1;

    /deep/ .el-input__inner {
      border: none;
      border-radius: 0;
      background-color: var(--background-input-gray);
      border-radius: 20px;
      color: var(--font-title);
    }
    /deep/ .el-input__suffix {
      right: 10px;
    }
  }

  .custom-currency-select {
    // width: 120px;
    border-left: 1px solid var(--border-color);

    /deep/ .el-select {
      width: 100%;

      .el-input__inner {
        width: 120px;
        border: none;
        text-align: center;
        font-size: 14px;
        font-weight: 500;
        color: var(--text-primary-color);
        background-color: var(--background-input-gray);
        padding-left: 40px;
        padding-right: 30px;
      }

      .el-input__prefix {
        left: 10px;
        display: flex;
      }
    }
  }
}

.selected-currency-icon {
  display: flex;
  align-items: center;
}

.currency-option {
  display: flex;
  align-items: center;
  padding: 5px 0;

  span {
    margin-left: 8px;
  }
}

.currency-icon {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: var(--font-white);
  font-size: 12px;
}

.usd-icon {
  background-color: var(--warning-color);
}

.eur-icon {
  background-color: var(--primary-blue);
}

.cny-icon {
  background-color: var(--status-error);
}
.usdt-icon {
  background-color: var(--trend-up);
}

.usdc-icon {
  background-color: var(--primary-blue);
}

.currency-icon-img {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}

.currency-detail-icon {
  width: 14px;
  height: 14px;
  vertical-align: middle;
  margin-left: 3px;
  object-fit: contain;
}

.channel-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.channel-item {
  max-width: 560px;
  padding: 0 20px;
  height: 50px;
  background: var(--background-input-gray);
  border-radius: 0px 0px 0px 0px;
  border: 1px solid var(--background-secondary);
  border-radius: 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: var(--primary-color);
  }

  &.channel-item-selected {
    border-color: var(--primary-color);
  }

  .channel-item-type {
    display: flex;
    align-items: center;
    .channel-item-type-logo {
      margin-right: 12px;
      .channel-logo {
        width: 30px;
        height: 30px;
        object-fit: contain;
        border-radius: 50%;
      }
    }
    .channel-item-type-name {
      font-family: Inter, Inter;
      font-weight: 400;
      font-size: 14px;
      color: var(--font-title);
    }
  }
  .channel-item-brand {
    img {
      height: 20px;
      margin-left: 20px;
    }
  }
}
/deep/ .custom-input-group .el-input__inner {
  height: 45px;
  font-family: Inter, Inter;
  font-weight: 400;
  font-size: 18px;
}
/deep/ .custom-input-group .custom-currency-select {
  border: none;
}
/deep/ .custom-input-group .user-select .el-select .el-input__inner {
  width: 120px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary-color);
  text-align: center;
  // text-indent: 5px;
  background: var(--background-input-gray);
}
.currency-dropdown-popper .el-select-dropdown__item {
  padding: 0 10px;
}

.detail_item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 12px;

  .detail_label {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 12px;
    color: var(--font-subtitle);
    flex: 1;
    min-width: 80px; /* 关键点2：允许子元素内容收缩 */
  }

  .detail_value {
    display: flex;
    align-items: center;
    font-family: Inter, Inter;
    font-weight: 400;
    font-size: 12px;
    color: var(--font-title);
    word-break: break-all;
    .provider_icon {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      margin-right: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      .provider_icon_img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }
  }
}

.detail_disclaimer {
  padding-top: 12px;

  h3 {
    font-size: 12px;
    font-weight: 500;
    margin-bottom: 8px;
    color: var(--font-title);
  }

  p {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 10px;
    color: var(--font-subtitle);
    line-height: 1.4;
    a {
      color: var(--primary-color);
      text-decoration: none;
    }
  }

  .disclaimer_checkbox {
    margin-top: 8px;
    /deep/ .el-checkbox__label {
      font-family: PingFang SC, PingFang SC;
      font-weight: 400;
      font-size: 10px;
      color: var(--font-subtitle);
      line-height: 1.3;
    }
  }
}

.submit_button_container {
  margin-top: 12px;

  .submit_button {
    width: 100%;
    height: 36px;
    font-size: 14px;
    border-radius: 20px;
  }
}
@media (max-width: 1100px) {
  .channel-item-brand {
    img {
      height: 16px !important;
      margin-left: 10px !important;
    }
  }
}
@media (max-width: 768px) {
  .buyOther_container {
    margin: 0 auto;
    background-color: var(--background-color);
    border-radius: 8px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 30px;
  }
  .channel-item-brand {
    img {
      height: 16px !important;
      margin-left: 10px !important;
    }
  }
  .buyOther_container_right {
    min-width: auto !important;
    max-width: max-content;
  }
}

// 新增支付方式选择样式
.paytype-select {
  .buyOther_title {
    margin-bottom: 20px; // 调整标题和列表的间距
  }
}

// 步骤头部样式
.step-header {
  margin-bottom: 20px;

  .back-btn {
    color: var(--primary-color);
    font-size: 16px;
    padding: 0;

    &:hover {
      color: var(--primary-hover);
    }

    i {
      margin-right: 5px;
    }
  }
}
.payment-method-list {
  display: flex;
  flex-direction: column;
  gap: 15px; // 列表项之间的间距

  .payment-method-item {
    display: flex; // 使用flex布局来控制内部元素
    align-items: center; // 垂直居中对齐
    padding: 15px 20px;
    border: 1px solid var(--border-color);
    border-radius: 4px;
    cursor: pointer;
    transition: border-color 0.3s;
    width: calc(100% - 40px); // 占据全部宽度
    height: auto; // 高度自适应内容
    margin-bottom: 0; // el-radio自带margin，如果用gap则不需要这个
    background-color: var(--background-color);
    border-radius: 30px;

    &.is-checked {
      border-color: var(--primary-color); // 选中时的边框颜色
      background-color: var(--background-hover-light); // 选中时的背景色（可选）
    }

    // 隐藏原始的radio圆形按钮
    /deep/ .el-radio__input {
      display: none;
    }
    // 自定义label部分
    /deep/ .el-radio__label {
      padding-left: 0; // 清除默认的label左边距
      width: 100%; // 确保label内容占满可用空间
    }

    .payment-method-inner-content {
      display: flex;
      align-items: center;
      width: 100%;
    }

    .payment-method-icon {
      width: 40px; // 根据实际图标调整
      height: 24px; // 根据实际图标调整
      object-fit: contain;
      margin-right: 15px; // 图标和文字的间距
    }
    .payment-method-icon-placeholder {
      width: 40px;
      height: 24px;
      margin-right: 15px;
    }

    .payment-method-name {
      font-family: PingFang SC, PingFang SC;
      font-weight: 500;
      font-size: 18px;
      color: var(--font-title);
    }
  }
}
</style>
