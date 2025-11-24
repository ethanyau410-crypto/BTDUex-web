<template>
  <div class="withdrawal_page_content">
    <div class="charge_container">
      <div class="content_block">
        <div class="withdrawal_top_block">
          <vue-element-loading
            :active="this.$store.state.user.vueElementLoading"
            spinner="bar-fade-scale"
            color="#07F0FF"
            size="64"
            :is-full-screen="true"
          />
          <div class="tit_row">
            <div @click.stop="back()" class="back_btn">
              <div class="iconfont_back iconfont icon-arrow-left-bold"></div>
            </div>
            <div class="text">{{ $t("withdrawal.t1") }}</div>
          </div>

          <div class="charge-content">
            <div class="steps-list">
              <el-steps direction="vertical" :active="3">
                <el-step :title="$t('withdrawal.t61')">
                  <template slot="description">
                    <el-select
                      v-model="params.id"
                      filterable
                      :placeholder="$t('withdrawal.t4')"
                      @change="tabCoin()"
                    >
                      <el-option
                        v-for="item in leftCoinList"
                        :key="item.coinId"
                        :label="item.unit"
                        :value="item.coinId"
                        :disabled="item.disabled"
                      >
                      </el-option>
                    </el-select>
                    <div
                      class="three-tips"
                      v-if="
                        minWithdrawAmount ||
                        (curCoinData.mainNet && curCoinData.mainNet.length)
                      "
                    >
                      <img src="@/assets/Refactor/currency/tip.png" alt="" />
                      <div class="right_text">
                        <div class="text_one" v-if="minWithdrawAmount">
                          {{ $t("withdrawal.t5") }}：
                          {{ minWithdrawAmount | formatNumber }}
                          {{ curCoinData.unit }}
                        </div>
                        <div
                          class="text_two"
                          v-if="
                            curCoinData.mainNet && curCoinData.mainNet.length
                          "
                        >
                          {{ $t("withdrawal.t6") }}：{{
                            withdrawFee | formatNumber(true)
                          }}
                          {{ curCoinData.unit }}
                        </div>
                      </div>
                    </div>
                  </template>
                </el-step>
                <el-step :title="$t('withdrawal.t63')">
                  <template slot="description">
                    <el-select
                      v-model="curChargeCoin"
                      filterable
                      :placeholder="$t('withdrawal.t4')"
                      @change="selectChargeCoin"
                    >
                      <el-option
                        v-for="(item, index) in curCoinData.mainNet"
                        :key="item.mainNetId"
                        :label="item.mainNetId"
                        :value="index"
                      >
                      </el-option>
                    </el-select>
                  </template>
                </el-step>
                <el-step :title="$t('withdrawal.t65')">
                  <template slot="description">
                    <div class="three">
                      <div class="li">
                        <div class="input_row" @click.stop>
                          <el-input
                            :placeholder="$t('withdrawal.t15')"
                            v-model.trim="params.address"
                            @input="inputToAddress"
                            @focus="focusAddressInput"
                          />
                          <div class="right_coin" @click.stop="openDownList()">
                            <span
                              v-if="!showDownList"
                              class="iconfont icon-arrow-down-bold"
                            ></span
                            ><span
                              v-if="showDownList"
                              class="iconfont icon-arrow-up-bold"
                            ></span>
                          </div>
                          <!-- 下拉列表 -->
                          <div class="down-list" v-if="showDownList">
                            <div
                              class="address_list"
                              :class="filAddrList.length > 3 ? 'over' : 'noover'
                                "
                            >
                              <div
                                class="li"
                                v-for="(item, index) in filAddrList"
                                :key="index"
                                @click.stop="selectCoin(item.address)"
                              >
                                <div class="left_box">
                                  <div class="text">{{ item.address }}</div>
                                </div>
                              </div>
                            </div>
                            <div
                              class="add_btn"
                              :class="filAddrList.length > 0 ? 'border' : ''"
                              @click.stop="toAddr()"
                            >
                              <span class="iconfont icon-jiahao1"></span>
                              <span>{{ $t("exchange.t12") }}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>
                </el-step>
                <el-step :title="$t('withdrawal.t66')">
                  <template slot="description">
                    <div class="input_box">
                      <input
                        @input="inputAmount()"
                        v-model.trim="params.amount"
                        type="digit"
                        :placeholder="dynamicPlaceholder"
                      />
                      <div class="right_btn">
                        {{ curCoinData.unit
                        }}<span @click.stop="allAmount()">{{
                          $t("withdrawal.t22")
                        }}</span>
                      </div>
                    </div>
                    <!-- <div v-if="curChainType == 'Ripple (XRP)'" class="input_box"> -->
                    <div v-if="curChainNeedLabel == 1" class="input_box">
                      <input v-model.trim="params.memo" type="digit" placeholder="Tag/Memo" />
                    </div>
                    <div class="four">
                      <div class="first_row">
                        <div class="name">{{ $t("withdrawal.t23") }}</div>
                        <div class="value">
                          {{ withdrawFee | formatNumber(true) }}
                          {{ curCoinData.unit }}
                        </div>
                      </div>
                      <div class="first_row">
                        <div class="name">{{ $t("withdrawal.t24") }}</div>
                        <div class="value second">
                          {{ arrivedAmount | formatNumber }}
                          {{ curCoinData.unit }}
                        </div>
                      </div>
                      <div class="three_row" @click.stop="toWithdrawal()">
                        {{ $t("withdrawal.t25") }}
                      </div>
                    </div>
                  </template>
                </el-step>
              </el-steps>
            </div>
            <div class="tips-all">
              <div class="tips-text">
                <div class="tips-title">
                  {{ $t("withdrawal.t62") }}：
                </div>
                <ul>
                  <div class="li">
                    <div class="dian"></div>
                    <div class="text">
                      {{ $t("withdrawal.t7") }}
                    </div>
                  </div>

                  <div class="li">
                    <div class="dian"></div>
                    <div class="text">
                      {{ $t("withdrawal.t8") }}
                    </div>
                  </div>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div class="withdrawal_bottom_block">
          <div class="tit_row">
            <div class="text">
              {{ curCoinData.unit }} {{ $t("withdrawal.t26") }}
            </div>
            <div class="right_text" @click.stop="toFinancePage()">
              {{ $t("chart.更多") }}
              <i class="iconfont-new icon-Arrow-Next-1"></i>
            </div>
          </div>
          <div class="list_container">
            <div class="list_tit_row">
              <div class="col one">{{ $t("withdrawal.t28") }}</div>
              <div class="col two">{{ $t("withdrawal.t29") }}</div>
              <div class="col three">{{ $t("withdrawal.t30") }}</div>
              <div class="col four">{{ $t("withdrawal.t31") }}</div>
              <div class="col five">{{ $t("withdrawal.t32") }}</div>
              <div class="col six">{{ $t("withdrawal.t33") }}</div>
            </div>
            <div class="list" v-if="noteList.length">
              <div class="li" :class="{ 'active-li': showDetail == index }" v-for="(item, index) in noteList" :key="index">
                <div class="li_top" :class="{ noborder: showDetail == index }">
                  <div class="col one one_row">
                    {{ formatTimestamp(item.createTimestamp) }}
                  </div>

                  <div class="col two one_row">
                    {{ item.currencyUnit }}
                  </div>

                  <div class="col three one_row">
                    {{ $t("withdrawal.t25") }}
                  </div>

                  <div class="col four one_row">
                    {{ item.totalAmount | formatNumber }}
                  </div>

                  <div class="col five one_row">
                    <span v-if="item.status == 0">{{
                      $t("withdrawal.t34")
                    }}</span>
                    <span v-if="item.status == 1">{{
                      $t("withdrawal.t35")
                    }}</span>
                    <span v-if="item.status == 2">{{
                      $t("withdrawal.t36")
                    }}</span>
                    <span v-if="item.status == 3">{{
                      $t("withdrawal.t37")
                    }}</span>
                    <span v-if="item.status == 4">{{
                      $t("withdrawal.t34")
                    }}</span>
                  </div>

                  <div
                    class="col six one_row"
                    @click.stop="
                      showDetail == index
                        ? (showDetail = -1)
                        : (showDetail = index)
                      "
                  >
                    {{ $t("withdrawal.t38") }}
                  </div>
                </div>
                <div class="li_bottom">
                  <!-- 右下角箭头 -->
                  <div class="detail-panel-arrow" 
                       @click.stop="showDetail = -1">
                    <!-- <i class="detail-arrow" :class="{ 'arrow-up': showDetail == index }">
                      <img src="@/assets/Refactor/aiQuant/arrow.svg" alt="arrow" />
                    </i> -->
                    <i class="iconfont-new icon-Arrow-Next-1" :class="{ 'arrow-up': showDetail == index }"></i>
                  </div>
                  <div class="li_bottom_first">
                    <div class="left">
                      <div class="name">{{ $t("withdrawal.t39") }}</div>
                      <div class="value">
                        {{ item.txid }}
                      </div>
                    </div>
                    <div class="right">
                      <div class="name">{{ $t("withdrawal.t40") }}</div>
                      <div class="value">{{ formatTimestamp(item.dealTimestamp) }}</div>
                    </div>
                  </div>
                  <div class="li_bottom_second">
                    <div class="left">
                      <div class="name">{{ $t("withdrawal.t13") }}</div>
                      <div class="value">{{ item.address }}</div>
                    </div>

                    <div class="left">
                      <div class="name">{{ $t("withdrawal.t41") }}</div>
                      <div class="value">{{ item.currencyUnit }}</div>
                    </div>

                    <div class="left">
                      <div class="name">{{ $t("withdrawal.t23") }}</div>
                      <div class="value">
                        {{ item.fee | formatNumber(true)
                        }}<span v-if="item.coin && item.coin.name">{{
                          item.coin.name
                        }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <listNone
              v-if="!noteList.length && !isLoading"
              :text="$t('pageContent.finance.noData')"
            />
            <div class="list_tip" >* {{ $t("withdrawal.t42") }}</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="$t('withdrawal.t43')"
      :visible.sync="isShowOptionPop"
      custom-class="account_mask_card"
      width="418px"
      center
    >
      <div class="center_card_block">
        <!-- 手机验证 -->
        <div class="three_row_inputs" v-if="gloablUserInfo.phoneVerify == 1" >
          <div class="select_item">
            <div class="first">{{ $t("withdrawal.t44") }}</div>
            <div class="second">
              <div class="border_input no_border">
                {{ gloablUserInfo.phone | filPhone }}
                <!-- <input type="text" /> -->
                <!-- <div class="all_btn">获取验证码</div> -->
              </div>
            </div>
          </div>

          <div class="select_item">
            <div class="first flex">
              {{ $t("withdrawal.t45") }}
              <div class="voice-code right-send">
                <el-button
                  class="code-button"
                  v-if="!smsPhoneBtnDisabled"
                  @click.stop="senVoiceOldPhoneCode()"
                  :loading="voicePhoneSendLoading"
                  >{{ $t("accountcenter.t81") }}
                </el-button>
              </div>
            </div>
            <div class="second">
              <div class="border_input">
                <input
                  type="text"
                  v-model.trim="params.phoneCode"
                  maxlength="6"
                  :placeholder="$t('withdrawal.t45')"
                />
                <!-- <div class="all_btn" @click="getPhoneCode()">获取验证码</div>
                 -->
                <div class="all_btn" :disabled="smsPhoneBtnDisabled">
                  <!-- <span
                    @click.stop="getPhoneCode()"
                    v-if="!smsPhoneBtnDisabled"
                    >{{ $t("withdrawal.t46") }}</span
                  > -->
                  <el-button
                    class="code-button"
                    v-if="!smsPhoneBtnDisabled"
                    @click.stop="openGee(0)"
                    :loading="phoneSendLoading"
                    >{{ $t("switchver.t2") }}
                  </el-button>
                  <span v-else class="green sms-code-resend"
                    >{{ $t("withdrawal.t47") }}({{ codePhoneSeconds }})
                  </span>
                </div>
              </div>
            </div>
            <div class="three_tip" v-if="!params.phoneCode && checkCode">
              {{ $t("withdrawal.t48") }}
            </div>
          </div>
        </div>
        <!-- 邮箱验证 -->
        <div class="three_row_inputs" v-if="gloablUserInfo.emailVerify == 1" >
          <div class="select_item">
            <div class="first">{{ $t("withdrawal.t49") }}</div>
            <div class="second">
              <div class="border_input no_border">
                {{ gloablUserInfo.email | filEmail }}
                <!-- <input type="text" /> -->
                <!-- <div class="all_btn">获取验证码</div> -->
              </div>
            </div>
          </div>

          <div class="select_item">
            <div class="first flex">{{ $t("withdrawal.t50") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  type="text"
                  v-model.trim="params.emailCode"
                  maxlength="6"
                  :placeholder="$t('withdrawal.t50')"
                />
                <!-- <div class="all_btn" @click="getPhoneCode()">获取验证码</div>
                 -->
                <div class="all_btn" :disabled="smsEmailBtnDisabled">
                  <!-- <span
                    @click.stop="getEmailCode()"
                    v-if="!smsEmailBtnDisabled"
                    >{{ $t("withdrawal.t46") }}</span
                  > -->
                  <el-button
                    class="code-button"
                    v-if="!smsEmailBtnDisabled"
                    @click.stop="openGee(1)"
                    :loading="emailSendLoading"
                    >{{ $t("switchver.t8") }}
                  </el-button>

                  <span v-else class="green sms-code-resend"
                    >{{ $t("withdrawal.t47") }}({{ codeEmailSeconds }})
                  </span>
                </div>
              </div>
            </div>
            <div class="three_tip" v-if="!params.emailCode && checkCode">
              {{ $t("withdrawal.t51") }}
            </div>
          </div>
        </div>

        <!-- 谷歌验证 -->
        <div class="three_row_inputs"  v-if="gloablUserInfo.googleVerify == 1">
          <div class="select_item">
            <div class="first flex">{{ $t("switchver.t23") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  type="text"
                  v-model.trim="params.googleCode"
                  maxlength="6"
                  :placeholder="$t('switchver.t23')"
                />
              </div>
            </div>
            <div class="three_tip" v-if="!params.googleCode && checkCode">
              {{ $t("switchver.t26") }}
            </div>
          </div>
        </div>

        <div class="three_btn" @click.stop="withdrawFunc()">
          {{ $t("withdrawal.t52") }}
        </div>
      </div>
      <geetest ref="geetest" @toLogin="tempLogin" v-if="isShowGeeTest" />
    </el-dialog>
  </div>
</template>

<script>
import moment from "moment";
import myUtils from "@/lib/utils/myutils.js";
import VueElementLoading from "vue-element-loading";
import geetest from "@/components/geetest/geetest";
import { formatTimestamp } from "@/lib/utils/date";
export default {
  components: { VueElementLoading, geetest },
  data() {
    return {
      isShowGeeTest: true,
      codePhoneSeconds: 60, // 验证码发送时间间隔
      smsPhoneBtnDisabled: false,
      codeEmailSeconds: 60,
      smsEmailBtnDisabled: false,
      phoneTimer: null,
      emailTimer: null,
      isLoading: true,

      showDownList: false,

      phoneSendLoading: false, //发送验证码loading
      voicePhoneSendLoading: false, //发送验证码loading
      emailSendLoading: false, //发送验证码loading

      isShowOptionPop: false, 
      checkCode: false,
      debounceTimer: null, // 防抖定时器
      dynamicFeeData: {
        minWithdrawAmount: 0,
        fee: 0,
        arrivedAmount: 0
      }, // 动态手续费数据
      params: {
        id: 0, //左侧币种
        amount: "",
        address: "",
        phoneCode: "",
        emailCode: "",
        googleCode: "",
        memo: ""
      },
      noteParams: {
        notesType: 4,
        coinId: "",
        symbol: "",
        type: 1, //1 币币 2法币 3合约 4杠杆
        pageNo: 1,
        pageSize: 10
      },
      noteList: [], //提现记录
      assetParams: {
        type: 0,
        fiat: "usd",
        coin: ""
      },
      curChargeCoin: 0,
      showDetail: -1, //列表详情索引
      labeltext: "",
      checkLable: false,
      leftCoinList: [], //左侧币种
      rightCoinList: [],
      curCoinData: {}, //当前选择币种信息
      feeData: {},
      assetsData: {}, //当前币种资产
      realAmount: "", //实际数量
      filAddrList: [],
      sendType: 0,
      coinPrecision: 6, // 币种精度，默认6位小数
      coinPrecisionMap: {} // 币种精度映射表
    };
  },

  computed: {
    // 最小提币数量
    minWithdrawAmount() {
      if (this.dynamicFeeData && this.dynamicFeeData.valid === 1) {
        return this.dynamicFeeData.minWithdrawAmount;
      }
      return this.feeData.minWithdrawAmount;
    },
    // 手续费
    withdrawFee() {
      if (this.dynamicFeeData && this.dynamicFeeData.valid === 1) {
        return this.dynamicFeeData.fee;
      }
      return this.feeData.fee;
    },
    // 到账数量
    arrivedAmount() {
      // 只有用户输入了金额时才使用动态到账金额
      if (this.params.amount && this.dynamicFeeData && this.dynamicFeeData.valid === 1) {
        // 如果有动态数据，使用动态数据的到账金额
        return this.dynamicFeeData.arrivedAmount !== undefined ? this.dynamicFeeData.arrivedAmount : 0;
      }
      // 如果没有动态数据但有输入金额，使用计算值
      if (this.params.amount) {
        return this.newRealAmount;
      }
      // 没有输入金额时显示0
      return 0;
    },
    newRealAmount() {
      return Number(this.realAmount) < 0 ? "0" : this.realAmount;
    },
    formatMinWithdrawAmount() {
      // 优先使用 minWithdrawAmount 计算属性（处理了 null 情况）
      var value = this.minWithdrawAmount;
      if (value && Number(value) !== 0) {
        var result = value;
        if (typeof value != "string") {
          result = value.toString();
        }

        // 小数
        if (result.indexOf(".") != -1) {
          var leng = result.split(".")[1].length;

          if (leng > 8) {
            result = Math.floor(result * 100000000) / 100000000;
          } else if (leng < 2) {
            var rs = result.indexOf(".");

            while (result.length <= rs + 2) {
              result += "0";
            }
          }

          return result;
        } else {
          // 整数 - 不添加 .00
          return result;
        }
      } else {
        return "0";
      }
    },
    // 动态生成输入框提示文案
    dynamicPlaceholder() {
      if (!this.minWithdrawAmount) {
        return '';
      }
      
      const fee = parseFloat(this.withdrawFee || 0);
      const minAmount = parseFloat(this.minWithdrawAmount || 0);
      
      // 手续费 >= 最小提币数量，提示"最小提币数量需 > [手续费]"
      if (fee >= minAmount) {
        const feeFormatted = this.$options.filters.formatNumber(fee, true);
        return `${this.$t("pageContent.userasset.withdrawal.minAmountTip").replace('{amount}', feeFormatted)}`;
      } 
      // 手续费 < 最小提币数量，提示"最小提币数量为 [最小提币数量]"
      else {
        return `${this.$t('pageContent.userasset.withdrawal.minWithdrawAmount')} ${this.formatMinWithdrawAmount}`;
      }
    },
    curChainType() {
      if (this.curCoinData && this.curCoinData.mainNet) {
        return this.curCoinData.mainNet[this.curChargeCoin]
          ? this.curCoinData.mainNet[this.curChargeCoin].mainNetId
          : "";
      } else {
        return ''
      }
    },
    curChainNeedLabel(){
      if(this.curCoinData && this.curCoinData.mainNet){
        return this.curCoinData.mainNet[this.curChargeCoin]
        ? this.curCoinData.mainNet[this.curChargeCoin].needLabel
        : "";
      }else{
        return ''
      }
    }
  },
  watch: {
    isShowOptionPop(value) {
      this.isShowGeeTest = value;
      if (!value) {
        this.checkCode = false;
        this.params.phoneCode = "";
        this.params.emailCode = "";
        this.params.googleCode = "";
        if (this.phoneTimer) {
          clearInterval(this.phoneTimer);
          this.phoneTimer = null;
          this.smsPhoneBtnDisabled = false;
          this.codePhoneSeconds = 60;
        }
        if (this.emailTimer) {
          clearInterval(this.emailTimer);
          this.emailTimer = null;
          this.smsEmailBtnDisabled = false;
          this.codeEmailSeconds = 60;
        }
      }
    }
  },
  created() {
    this.getUserMember();

    if (this.$route.query.type && this.$route.query.type == "fiat") {
      this.noteParams.type = 2;
    } else if (this.$route.query.type && this.$route.query.type == "coin") {
      this.noteParams.type = 1;
    }

    if (this.$route.query.id) {
      this.params.id = this.$route.query.id;
    }
    // 获取币种精度信息
    this.getCoinPrecision();
    // 获取提币币种列表
    this.getInputCoin();
  },
  mounted() {
    // 地址框外点击关闭
    document.addEventListener("click", () => {
      this.showDownList = false;
    });
  },
  destroyed() {
    // 清理定时器
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
  },
  methods: {
    formatTimestamp(timestamp) {
      return formatTimestamp(timestamp);
    },
    
    openGee(idx) {
      this.$store.commit('app/SET_GT_SOURCE', idx)
      // this.reLoadGeeTest()
      this.sendType = idx; //1邮箱0手机
      if (this.$store.state.user.geetestInfo.open == true) {
        this.$refs.geetest.checkGee();
      } else {
        if (idx == 1) {
          this.getPhoneCode()
        } else {
          this.getEmailCode()
        }
      }
    },
    tempLogin(data) {
      if (this.sendType == 0) {
        this.getPhoneCode('', data)
      } else {
        this.getEmailCode(data)
      }
    },
    toAddr() {
      this.$router.push({
        name: "addrmanage",
        query: {
          couponId: this.params.id,
          curChargeCoin: this.curChargeCoin
        }
      });
    },
    // 检查地址是否存在
    checkAddress() {
      var that = this;
      var sendParams = {};
      sendParams.address = this.params.address;
      sendParams.chainType = this.curCoinData.mainNet[this.curChargeCoin]
        ? this.curCoinData.mainNet[this.curChargeCoin].mainNetId
        : "";
      sendParams.memo = this.params.memo
      this.leftCoinList.forEach(ele => {
        if (ele.coinId == this.params.id) {
          sendParams.unit = ele.unit;
        }
      });
      console.log(sendParams, '---');

      that.$Server
        .post("/ucenter/web/address/checkAddress", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            if (res.data.data) {
              that.isShowTipPop();
            } else {
              that.$message.error(res.data.message);
            }
          } else {
            that.$message.error(res.data.message);
          }
        });
    },
    // 跳转财务记录
    toFinancePage() {
      // 从当前URL中提取语言参数
      const currentPath = window.location.pathname;
      const langMatch = currentPath.match(/^\/([a-z]{2}-[a-z]{2})\//);
      
      if (!langMatch) {
        console.error('无法获取语言参数');
        return;
      }
      
      const currentLang = langMatch[1];
      this.$router.push(`/${currentLang}/finance?type=2`);
    },
    //用户信息
    getUserMember() {
      var that = this;
      that.$Server
        .post("/ucenter/web/member/detail")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.$store.commit("user/setUserInfo", resData);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    //邮箱验证码倒计时---保留
    handleSmsCodeTime(time) {
      if (this.phoneTimer) {
        clearInterval(this.phoneTimer);
        this.phoneTimer = null;
      }
      if (time > 0) {
        this.codePhoneSeconds = time;
        this.smsPhoneBtnDisabled = true;
      }
      this.phoneTimer = setInterval(() => {
        if (time <= 1) {
          clearInterval(this.phoneTimer);
          this.smsPhoneBtnDisabled = false;
          this.codePhoneSeconds = 60;
        } else {
          time--;
          this.codePhoneSeconds = time;
          this.smsPhoneBtnDisabled = true;
        }
      }, 1000);
    },

    handleEmailCodeTime(time) {
      if (this.emailTimer) {
        clearInterval(this.emailTimer);
        this.emailTimer = null;
      }
      if (time > 0) {
        this.codeEmailSeconds = time;
        this.smsEmailBtnDisabled = true;
      }

      this.emailTimer = setInterval(() => {
        if (time <= 1) {
          clearInterval(this.emailTimer);
          this.smsEmailBtnDisabled = false;
          this.codeEmailSeconds = 60;
        } else {
          time--;
          this.codeEmailSeconds = time;
          this.smsEmailBtnDisabled = true;
        }
      }, 1000);
    },
    senVoiceOldPhoneCode() {
      this.getPhoneCode("voice");
    },
    //获取手机验证码
    getPhoneCode(type, data) {
      var that = this;

      var isCall = type != "voice" ? 1 : 0;

      var newParams = {
        areaCode: this.gloablUserInfo.nationalCode,
        phone: this.gloablUserInfo.phone,
        module: "withdraw_apply",
        isCall,
        ...data
      };

      type != "voice"
        ? (that.phoneSendLoading = true)
        : (this.voicePhoneSendLoading = true);

      that.$Server
        .post("/ucenter/web/send/code", newParams)
        .then(res => {
          type != "voice"
            ? (that.phoneSendLoading = false)
            : (this.voicePhoneSendLoading = false);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            that.$message.success(that.$t("withdrawal.t58"));

            that.codePhoneSeconds = 60;
            localStorage.setItem(
              "withdPhoneCodeTime",
              moment().valueOf() / 1000
            );
            that.handleSmsCodeTime(60);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    //获取邮箱验证码
    getEmailCode(data) {
      var that = this;

      var newParams = {
        email: this.gloablUserInfo.email,
        module: "withdraw_apply",
        ...data
      };
      that.emailSendLoading = true;
      that.$Server
        .post("/ucenter/web/send/email/code", newParams)
        .then(res => {
          that.emailSendLoading = false;
          if (res.data.code == 0) {
            // var resData = res && res.data && res.data.data ? res.data.data : [];
            that.$message.success(that.$t("withdrawal.t58"));
            that.codeEmailSeconds = 60;
            localStorage.setItem(
              "withdEmailCodeTime",
              moment().valueOf() / 1000
            );
            that.handleEmailCodeTime(60);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    back() {
      this.$router.go(-1);
    },
    // 左侧币种切换
    tabCoin() {
      console.log(1);
      // 保存当前地址，稍后检查是否需要清空
      const currentAddress = this.params.address;
      
      this.leftCoinList.forEach(ele => {
        if (ele.coinId == this.params.id) {
          this.curCoinData = ele;
          this.feeData = this.curCoinData.mainNet[0];
          // 设置币种精度，优先使用精度映射表，然后是mainNet中的withdrawScale，最后使用默认值6
          const mapKey = `${ele.coinId}_${this.curChargeCoin}`;
          if (this.coinPrecisionMap && this.coinPrecisionMap[mapKey] !== undefined) {
            this.coinPrecision = this.coinPrecisionMap[mapKey];
          } else if (ele.mainNet && ele.mainNet[this.curChargeCoin] && ele.mainNet[this.curChargeCoin].withdrawScale !== undefined) {
            this.coinPrecision = ele.mainNet[this.curChargeCoin].withdrawScale;
          } else {
            this.coinPrecision = 6;
          }
          // this.feeData = this.curCoinData.mainNet.length?this.curCoinData.mainNet[0]:{};
        }
      });
      this.curChargeCoin = 0;
      this.dynamicFeeData = null; // 重置动态手续费数据

      this.noteParams.coinId = this.params.id;
      // 获取提币记录
      this.getNotes();
      this.assetParams.coin = this.curCoinData.unit;
      // 获取手续费
      this.getAssets();
      this.params.amount = "";
      // 智能保留地址：只有在用户主动切换币种且地址不为空时才清空
      // 这样可以避免意外触发的change事件清空用户输入的地址
      if (currentAddress && currentAddress.trim()) {
        // 保留现有地址，让用户自己决定是否需要更换
        this.params.address = currentAddress;
      } else {
        this.params.address = "";
      }
      // 获取可提币地址
      this.showDownList = false;
      this.getAddrList();

      // 切换币种后获取初始手续费信息
      if (this.params.id && this.curCoinData.mainNet && this.curCoinData.mainNet.length > 0) {
        this.getInitialFeeInfo();
      }

      // 获取当前币种的精度信息
      if (this.curCoinData.unit) {
        this.getCoinPrecision(this.curCoinData.unit);
      }
    },
    // 右侧比币种选择
    selectChargeCoin(value) {
      // 保存当前地址，稍后检查是否需要清空
      const currentAddress = this.params.address;
      
      this.curChargeCoin = value;

      this.feeData = this.curCoinData.mainNet[value];
      this.dynamicFeeData = null; // 重置动态手续费数据
      this.showDownList = false;
      
      // 智能保留地址：只有在用户主动切换网络且地址不为空时才清空
      // 这样可以避免意外触发的change事件清空用户输入的地址
      if (currentAddress && currentAddress.trim()) {
        // 保留现有地址，让用户自己决定是否需要更换
        // 注意：不同网络可能需要不同格式的地址，但让用户自己验证更安全
        this.params.address = currentAddress;
      } else {
        this.params.address = "";
      }
      
      this.getAddrList();

      // 切换网络时更新精度
      if (this.curCoinData.unit) {
        this.getCoinPrecision(this.curCoinData.unit);
      }

      // 如果有金额，重新获取手续费
      if (this.params.amount) {
        this.debounceGetFeeInfo();
      } else {
        // 没有金额时获取初始手续费信息
        this.getInitialFeeInfo();
      }
    },
    copy(value) {
      const copyMsg = myUtils.h5Copy(value);
      this.$message({
        type: copyMsg == 1 ? "success" : "error",
        message:
          copyMsg == 1 ? this.$t("withdrawal.t53") : this.$t("withdrawal.t54")
      });
    },
    // 展开地址下拉框
    openDownList(value) {
      if (value == 1) {
        this.showDownList = true;
      } else if (value == 2) {
        this.showDownList = false;
      } else {
        this.showDownList = !this.showDownList;
      }
    },
    // 下拉框选择to地址
    selectCoin(address) {
      this.params.address = address;
      this.showDownList = false;
    },
    // 获取地址列表
    getAddrList() {
      var that = this;
      that.filAddrList = [];
      var type = this.curCoinData.mainNet[this.curChargeCoin]
        ? this.curCoinData.mainNet[this.curChargeCoin].mainNetId
        : "";

      var sendParams = {
        coinId: this.params.id,
        mainNetId: type,
        pageNo: 1,
        pageSize: 15
      };

      console.log(sendParams, 'getAddrList');
      that.$Server
        .post("/ucenter/web/address/getAllList", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res.data.data.reduce((acc, curr) => {
              acc = acc.concat(curr.addressLists);
              return acc;
            }, []);

            that.addrList = resData;

            if (that.addrList.length > 0) {
              var arr = [];
              resData.forEach(ele => {
                arr.push(ele);
              });

              that.filAddrList = arr;
            } else {
              that.filAddrList = [];
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          that.$message.error(that.$t("http.t1"));
        });
    },
    // to-兑换地址输入事件
    inputToAddress() {
      console.log("params.address", this.params.address);

      //模糊查询
      if (!this.params.address) {
        this.filAddrList = this.addrList;
      } else {
        var newList = [];
        this.addrList.forEach(ele => {
          if (
            ele.address
              .toUpperCase()
              .indexOf(this.params.address.toUpperCase()) != -1
          ) {
            newList.push(ele);
          }
        });
        this.filAddrList = newList;
      }
    },

    // to-兑换地址获取焦点事件
    focusAddressInput() {
      this.openDownList(1);
    },

    // 提现按钮
    toWithdrawal() {
      if (!this.params.address) {
        this.$message.warning(this.$t("withdrawal.t55"));
        return;
      }

      if (!this.params.amount) {
        this.$message.warning(this.$t("withdrawal.t56"));
        return;
      }

      if (this.minWithdrawAmount) {
        const fee = parseFloat(this.withdrawFee || 0);
        const minAmount = parseFloat(this.minWithdrawAmount || 0);
        const userAmount = parseFloat(this.params.amount);
        
        // 手续费 >= 最小提币数量，用户输入需要 > 手续费（严格大于）
        if (fee >= minAmount) {
          if (userAmount <= fee) {
            const feeFormatted = this.$options.filters.formatNumber(fee, true);
            this.$message.warning(
              this.$t("pageContent.userasset.withdrawal.minAmountTip").replace('{amount}', feeFormatted)
            );
            return;
          }
        } 
        // 手续费 < 最小提币数量，用户输入需要 >= 最小提币数量（大于等于）
        else {
          if (userAmount < minAmount) {
            this.$message.warning(
              `${this.$t('pageContent.userasset.withdrawal.minWithdrawAmount')} ${this.formatMinWithdrawAmount} ${this.curCoinData.unit}`
            );
            return;
          }
        }
      }

      if (
        this.feeData.maxWithdrawAmount &&
        parseFloat(this.params.amount) >=
        parseFloat(this.feeData.maxWithdrawAmount)
      ) {
        this.$message.warning(
          this.$t("withdrawal.t57") + " < " +
          this.feeData.maxWithdrawAmount +
          " " + this.curCoinData.unit
        );
        return;
      }

      if (this.curChargeCoin == 3 && !this.labeltext) {
        this.checkLable = true;

        return;
      }
      // if(this.curChainType == 'Ripple (XRP)'){
      if(this.curChainNeedLabel == 1){
        if( !this.params.memo){
          this.$message.warning(this.$t("apiKey.请输入")+ 'Tag/Memo');
          return;
        }
      } else {
        this.params.memo = '';
      }

      this.checkAddress();
      // this.isShowOptionPop = true;
    },
    // 全部按钮
    allAmount() {
      this.params.amount = this.assetsData.balance;
      this.inputAmount();
    },
    // 判断是否number类型
    checkNumType(value) {
      return typeof parseFloat(value) === "number" && !isNaN(value);
    },
    // 数量输入事件
    inputAmount() {
      if (this.params.amount == "") {
        this.realAmount = 0;
        return;
      }
      if (!this.checkNumType(this.params.amount)) {
        this.params.amount = "";
        return;
      }
      // 使用动态精度
      var reg = new RegExp(`^(([1-9]{1}\\d*)|(0{1}))(\\.\\d{0,${this.coinPrecision}})?$`);

      var isRule = reg.test(this.params.amount);
      if (!isRule) {
        this.params.amount = parseFloat(this.params.amount)
          .toFixed(this.coinPrecision + 1)
          .toString()
          .slice(0, -1);
      }
      if (this.params.amount && Number(this.params.amount) < 0) {
        this.params.amount = Number(this.params.amount) / -1;
      }
      if (this.params.amount && Number(this.params.amount) >= 0) {
        // 先计算默认的实际金额
        this.realAmount =
          parseFloat(this.params.amount) - parseFloat(this.feeData.fee);
        // 触发防抖调用API获取动态手续费
        this.debounceGetFeeInfo();
      } else {
        this.realAmount = 0;
      }
    },

    // 资产
    getAssets() {
      var that = this;
      that.$Server
        .post("/ucenter/web/asset/balance", this.assetParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            this.assetsData = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 获取币种精度信息
    getCoinPrecision(coinUnit = null) {
      var that = this;
      // 单独调用接口获取币种精度信息
      // type: 1充币 2提币 3添加地址簿
      const params = {
        type: 2 // 提币
      };

      // 如果传入了币种名称，则添加到参数中
      if (coinUnit) {
        params.unit = coinUnit;
      }

      that.$Server
        .post("/uc/coin/allowed", params)
        .then(res => {
          console.log('getCoinPrecision', res.data)
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];

            // 根据当前币种ID和网络ID查找对应的withdrawScale
            if (that.params.id && that.curChargeCoin >= 0) {
              const currentCoin = resData.find(coin => coin.coinId === that.params.id);
              if (currentCoin && currentCoin.mainNet && currentCoin.mainNet.length > 0) {
                const currentNetwork = currentCoin.mainNet[that.curChargeCoin];
                if (currentNetwork && currentNetwork.withdrawScale !== undefined) {
                  that.coinPrecision = currentNetwork.withdrawScale;
                  console.log(`币种 ${that.params.id} 网络 ${currentNetwork.mainNetId} 的精度设置为: ${currentNetwork.withdrawScale}`);
                }
              }
            }

            // 构建精度映射表（包含网络信息）
            const precisionMap = {};
            resData.forEach(coin => {
              if (coin.coinId && coin.mainNet) {
                coin.mainNet.forEach((network, index) => {
                  if (network.withdrawScale !== undefined) {
                    const key = `${coin.coinId}_${index}`;
                    precisionMap[key] = network.withdrawScale;
                  }
                });
              }
            });
            that.coinPrecisionMap = precisionMap;
          }
        })
        .catch(err => {
          console.log('获取币种精度信息失败', err);
        });
    },
    // 提币币种列表
    getInputCoin() {
      var that = this;
      that.$store.commit("user/updateLoading", true);
      that.$Server
        .post("/ucenter/web/coin/allowed", { type: 2 })
        .then(res => {
          that.$store.commit("user/updateLoading", false);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];

            resData.forEach(ele => {
              if (!ele.mainNet || ele.mainNet.length == 0) {
                ele.disabled = true;
              }
            });

            that.leftCoinList = resData;

            if (!that.$route.query.coinId) {
              var isSelect = false;
              for (let index = 0; index < resData.length; index++) {
                const ele = resData[index];
                if (!isSelect && !ele.disabled) {
                  isSelect = true;
                  that.curCoinData = ele;
                  that.params.id = ele.coinId;
                  // 设置币种精度，优先使用精度映射表，然后是mainNet中的withdrawScale
                  const mapKey = `${ele.coinId}_0`; // 初始化时默认使用第一个网络
                  if (that.coinPrecisionMap && that.coinPrecisionMap[mapKey] !== undefined) {
                    that.coinPrecision = that.coinPrecisionMap[mapKey];
                  } else if (ele.mainNet && ele.mainNet[0] && ele.mainNet[0].withdrawScale !== undefined) {
                    that.coinPrecision = ele.mainNet[0].withdrawScale;
                  } else {
                    that.coinPrecision = 6;
                  }
                }
              }
            } else {
              var curCoin = {};
              resData.forEach(ele => {
                if (ele.coinId == that.$route.query.coinId) {
                  curCoin = ele;
                }
              });

              that.curCoinData = curCoin;
              that.params.id = curCoin.coinId;
              // 设置币种精度，优先使用精度映射表，然后是mainNet中的withdrawScale
              const mapKey = `${curCoin.coinId}_0`; // 初始化时默认使用第一个网络
              if (that.coinPrecisionMap && that.coinPrecisionMap[mapKey] !== undefined) {
                that.coinPrecision = that.coinPrecisionMap[mapKey];
              } else if (curCoin.mainNet && curCoin.mainNet[0] && curCoin.mainNet[0].withdrawScale !== undefined) {
                that.coinPrecision = curCoin.mainNet[0].withdrawScale;
              } else {
                that.coinPrecision = 6;
              }
            }

            that.assetParams.coin = that.curCoinData.unit;
            that.feeData = that.curCoinData.mainNet.length
              ? that.curCoinData.mainNet[0]
              : {};

            that.getAssets();
            that.noteParams.coinId = that.params.id;
            that.getNotes();

            that.getAddrList();

            // 初始化时获取默认选中币种的手续费信息
            if (that.params.id && that.curCoinData.mainNet && that.curCoinData.mainNet.length > 0) {
              that.getInitialFeeInfo();
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    getNotes() {
      var that = this;

      this.noteParams.symbol = this.noteParams.coinId;

      // .post("/ucenter/web/bill/record", this.noteParams)
      that.$Server
        .post("/ucenter/web/withdraw/notes", this.noteParams)
        .then(res => {
          if (res.data.code == 0) {
            that.isLoading = false;
            var resData =
              res && res.data && res.data.data && res.data.data.content
                ? res.data.data.content
                : [];
            that.noteList = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 判断是否需要弹窗提示
    async isShowTipPop() {
      let { data } = await this.$Server.get(
        "/ucenter/web/tradingContest/participateSpotTradingCompetition"
      );
      if (data.code === 0 && data.data.spotCompete) {
        this.$confirm(
          data.data.tradingContestTips,
          this.$t("charge.t37"),
          {
            confirmButtonText: this.$t("TradingCompetitionDialog.t26"),
            cancelButtonText: this.$t("express.t19"),
            center: true,
            showClose: false
          }
        )
          .then(() => {
            this.$Server.post("/ucenter/web/tradingContest/asset/spotRemoval").then(res => {
              if (res.data.code == 0) {
                this.isShowOptionPop = true;
              } else {
                this.$message.error(res.data.message);
              }
            });
          })
          .catch(() => { });
      } else {
        this.isShowOptionPop = true;
      }
    },
    //提现接口
    withdrawFunc: myUtils.throttle(function () {
      this.withdrawFace();
    }),
    // 防抖获取手续费信息
    debounceGetFeeInfo() {
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer);
      }
      this.debounceTimer = setTimeout(() => {
        this.getFeeInfo();
      }, 450); // 450ms防抖
    },
    // 初始化时获取手续费信息
    getInitialFeeInfo() {
      var that = this;
      if (!this.params.id || this.curChargeCoin < 0) {
        return;
      }

      var sendParams = {
        coinId: this.params.id,
        chainType: this.curCoinData.mainNet[this.curChargeCoin]
          ? this.curCoinData.mainNet[this.curChargeCoin].mainNetId
          : "",
        amount: 100 //初始化时传固定值获取网络手续费
      };

      that.$Server
        .post("/ucenter/web/withdraw/getFee", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            // 初始化时直接使用API返回的真实数据，不做修改
            this.dynamicFeeData = res.data.data;
          }
        })
        .catch(err => {
          // 请求失败，使用默认手续费
          console.log('获取初始手续费失败');
        });
    },
    // 获取手续费信息
    getFeeInfo() {
      var that = this;
      if (!this.params.amount || !this.params.id || this.curChargeCoin < 0) {
        return;
      }

      var sendParams = {
        coinId: this.params.id,
        chainType: this.curCoinData.mainNet[this.curChargeCoin]
          ? this.curCoinData.mainNet[this.curChargeCoin].mainNetId
          : "",
        amount: parseFloat(this.params.amount)
      };

      that.$Server
        .post("/ucenter/web/withdraw/getFee", sendParams)
        .then(res => {
          this.dynamicFeeData = res.data.data;
          if (res.data.code == 0) {
            var resData = res.data.data;
            if (resData.valid === 1) {
              // 动态手续费有效，arrivedAmount通过计算属性获取，不直接修改realAmount
              // realAmount只通过用户输入的inputAmount()方法来设置
            } else if (resData.valid === 0 && resData.errorMsg) {
              // 无效数据，显示错误信息
              that.$message.warning(resData.errorMsg);
            }
          } 
        })
        .catch(err => {
        });
    },
    withdrawFace() {
      var that = this;
      this.checkCode = true;
      // if (!this.params.phoneCode) {
      //   return;
      // }

      if (this.gloablUserInfo.phoneVerify == 1 && !this.params.phoneCode) {
        that.$message.error(that.$t("forgetpaypass.t18"));
        return;
      }

      if (this.gloablUserInfo.emailVerify == 1 && !this.params.emailCode) {
        that.$message.error(that.$t("forgetpaypass.t18"));
        return;
      }
      if (this.gloablUserInfo.googleVerify == 1 && !this.params.googleCode) {
        that.$message.error(that.$t("switchver.t26"));
        return;
      }
      this.params.chainType = this.curCoinData.mainNet[
        this.curChargeCoin
      ].mainNetId;
      this.params.coinId = this.params.id;
      this.params.phoneCode = this.params.phoneCode;
      console.log("this.params", this.params);
      that.$Server
        .post("/ucenter/web/withdraw/apply", this.params)
        .then(res => {
          console.log("tixian111111--", res.data);
          if (res.data.code == 0) {
            // var resData = res && res.data && res.data.data ? res.data.data : {};
            // that.noteList = resData;
            that.$message.success(res.data.message);
            that.isShowOptionPop = false;
            that.params.phoneCode = "";
            // that.getAssets();
            that.$router.push("/userasset");
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    }
  }
};
</script>
<style lang="less" scoped>
/deep/ .el-step__title.is-finish {
  height: 19px;

  font-size: 16px;
  color: var(--font-title);
  line-height: 19px;
  font-style: normal;
  font-weight: 500;
}

/deep/ .el-step__main {
  margin-bottom: 30px;
}

/deep/ .el-step__description {
  margin-top: 10px;
  padding-right: 0;
}

/deep/ .el-select {
  width: 100%;
}
/deep/ .el-input--suffix .el-input__inner{
  background-color: var(--background-dark) !important;
  border:solid 1px var(--border-grey) !important;
  color: var(--font-white) !important;
}

/deep/ .el-step__head.is-finish, /deep/ .el-step__head.is-process {
  color: var(--font-primary-color);
  border-color: var(--border-primary-color);
  .el-step__line {
    background-color: var(--border-primary-color);
  }
}
/deep/ .el-step.is-vertical .el-step__title {
  color: var(--text-primary-color);
}

/deep/ .el-input__inner{
  background-color: var(--background-dark) !important;
  border:solid 1px var(--border-grey) !important;
  color: var(--font-white) !important;
}

/deep/ .input_row .el-input__inner {
  padding-right: 30px !important;
}
/deep/ .el-step__icon {
  color: var(--font-black);
  background: var(--background-primary-color);
}

.withdrawal_page_content {
  box-sizing: border-box;
  background: var(--background-dark);

  .charge_container {
    width: 1200px;
    margin: 0 auto;

    .content_block {
      box-sizing: border-box;
      width: 100%;
      border-radius: 9px;

      .withdrawal_top_block {
        margin-bottom: 20px;
        width: 100%;
        background: var(--background-dark);
        border-radius: 9px;
        overflow: hidden;

        .tit_row {
          display: flex;
          align-items: center;
          box-sizing: border-box;
          width: 100%;
          height: 60px;
          color: var(--font-title);
          border-radius: 9px 9px 0px 0px;

          .back_btn {
            width: 24px;
            height: 24px;
            background-color: var(--background-color);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer !important;

            .iconfont_back {
              margin-right: 1px;
              font-weight: bold;
            }
          }

          .text {
            height: 24px;

            font-size: 20px;
            color: var(--font-title);
            line-height: 24px;
            font-style: normal;
            font-weight: 500;
          }
        }

        .desc_block {
          width: 100%;
          //   height: 520px;
          display: flex;

          //   align-items: center;
          .desc_left {
            padding: 42px 68px;
            box-sizing: border-box;
            width: 470px;
            height: 100%;

            .first {
              display: flex;
              align-items: center;

              .step {
                margin-right: 18px;
                width: 24px;
                height: 24px;
                line-height: 24px;
                text-align: center;
                border-radius: 50%;
                background: var(--background-primary-color);
                font-size: 16px;

                font-weight: 500;
                color: var(--font-white);
              }

              .text {
                font-size: 16px;

                font-weight: 500;
                color: var(--font-content);
              }
            }

            .second {
              margin-top: 12px;

              .tit {
                margin-bottom: 10px;
                font-size: 14px;

                font-weight: 500;
                color: var(--font-neutral);
              }

              .withdrawal_select {
                display: flex;
                align-items: center;
                width: 334px;
                height: 56px;
                border-radius: 6px;
                border: 1px solid var(--border-grey);

                .left_icon {
                  margin-left: 10px;
                  width: 28px;
                  height: 28px;
                  border-radius: 50%;
                  // background-color: #f9934a;
                }

                .el-select {
                  flex: 1;

                  .el-input {
                    input {
                      height: 54px;
                      border: none;
                      outline: none;
                    }

                    .el-select__caret {
                      color: var(--font-primary-color);
                      font-weight: bold;
                      font-size: 16px;
                    }
                  }
                }
              }
            }

            .three {
              margin-top: 18px;
              padding: 10px 14px;
              box-sizing: border-box;
              width: 100%;
              min-height: 62px;
              background: var(--background-light-grey);
              border-radius: 6px;
              display: flex;

              img {
                margin-right: 12px;
                width: 20px;
                height: 20px;
              }

              .right_text {
                .text_one {
                  margin-bottom: 6px;
                }

                height: 17px;

                font-size: 14px;
                color: var(--font-title);
                text-align: right;
                font-style: normal;
                cursor: pointer;
              }
            }

            .four {
              margin-top: 25px;
              width: 100%;

              .li {
                margin-bottom: 10px;
                width: 100%;
                line-height: 20px;
                display: flex;

                .dian {
                  margin-top: 8px;
                  margin-right: 8px;
                  width: 4px;
                  height: 4px;
                  border-radius: 50%;
                  background: var(--font-primary-color);
                }

                .text {
                  flex: 1;
                  font-size: 12px;

                  font-weight: 500;
                  color: var(--font-neutral);
                }
              }
            }
          }

          .desc_right {
            padding: 42px 68px 42px 0;
            box-sizing: border-box;
            flex: 1;
            height: 100%;

            .first {
              display: flex;
              align-items: center;

              .step {
                margin-right: 18px;
                width: 24px;
                height: 24px;
                line-height: 24px;
                text-align: center;
                border-radius: 50%;
                background: var(--background-primary-color);
                font-size: 16px;

                font-weight: 500;
                color: var(--font-white);
              }

              .text {
                font-size: 16px;

                font-weight: 500;
                color: var(--font-content);
              }
            }

            .second {
              margin-top: 12px;

              .tit {
                margin-bottom: 10px;
                font-size: 14px;

                font-weight: 500;
                color: var(--font-neutral);
              }

              .select_list {
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                width: 100%;

                .li {
                  margin-bottom: 15px;
                  padding: 0 18px;
                  box-sizing: border-box;
                  display: flex;
                  align-items: center;
                  width: 304px;
                  height: 50px;
                  border-radius: 6px;
                  border: 1px solid var(--border-color);
                  cursor: pointer;

                  &.active {
                    border-color: var(--font-primary-color);

                    .icon {
                      border-color: var(--font-primary-color);

                      .small_dian {
                        background: var(--background-primary-color);
                      }
                    }
                  }

                  .icon {
                    margin-right: 18px;
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    border: 2px solid #e0e0e0;
                    display: flex;
                    align-items: center;
                    justify-content: center;

                    .small_dian {
                      width: 12px;
                      height: 12px;
                      background: var(--background-color);
                      border-radius: 6px;
                    }
                  }

                  .text {
                    flex: 1;
                    font-size: 16px;

                    font-weight: 500;
                    color: var(--font-content);
                  }
                }
              }
            }

            .three {
              .li {
                margin-bottom: 22px;

                .three_tit_row {
                  margin-bottom: 10px;
                  display: flex;
                  align-items: center;
                  justify-content: space-between;

                  .left {
                    position: relative;
                    top: 0;
                    left: 0;
                    font-size: 14px;

                    font-weight: 500;
                    color: var(--font-neutral);

                    .po_tip {
                      position: absolute;
                      top: -98px;
                      left: -40px;
                      width: 206px;
                      height: 98px;
                      background-size: 100% 100%;
                      display: flex;
                      align-items: center;
                      justify-content: center;

                      .po_tip_box {
                        width: 180px;
                        height: 72px;
                        font-size: 10px;
                        font-family: PingFangSC-Regular, PingFang SC;
                        font-weight: 400;
                        color: var(--font-white);
                        // line-height: 18px;
                      }
                    }
                  }

                  .right {
                    font-size: 14px;

                    font-weight: 500;
                    color: var(--font-primary-color);
                  }
                }

                .input_row {
                  position: relative;
                  padding: 0 10px;
                  box-sizing: border-box;
                  width: 100%;
                  height: 54px;
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  border-radius: 6px;
                  border: 1px solid var(--border-color);

                  &.red {
                    border-color: var(--status-error);
                  }

                  input {
                    padding: 0 10px;
                    padding-right: 100px !important; /* 强制为右侧图标留出更多空间，避免与箭头重叠 */
                    box-sizing: border-box;
                    border: none;
                    flex: 1;
                    height: 52px;
                    outline: none;
                 
                    // font-size: 22px;

                    font-weight: 500;
                    color: var(--font-content);
                    
                  }

                  .right_coin {
                    position: absolute; /* 使用绝对定位，避免占据flex空间 */
                    right: 16px; /* 调整右边距 */
                    top: 50%;
                    transform: translateY(-50%); /* 垂直居中 */
                    display: flex;
                    align-items: center; /* 添加垂直居中对齐 */
                    height: 52px;
                    font-size: 16px;
                    font-weight: 500;
                    color: var(--font-dark-gray);
                    cursor: pointer;
                    flex-shrink: 0; /* 防止被压缩 */
                    z-index: 1; /* 确保在input之上 */

                    span {
                      margin-left: -24px;
                      color: var(--font-primary-color);
                    }
                  }
                }

                .down-list {
                  position: absolute;
                  z-index: 99;
                  top: 50px;
                  left: -1px;
                  // padding-top: 16px;
                  // padding-top: 6px;
                  box-sizing: border-box;
                  // width: 404px;
                  width: 100%;

                  // height: 270px;
                  max-height: 208px;
                  background: var(--background-color);
                  box-shadow: 0px 2px 4px 0px rgba(43, 70, 79, 0.5);
                  border-radius: 0px 0px 6px 6px;
                  overflow: hidden;

                  .add_btn {
                    // position: absolute;
                    // top: 160px;
                    // bottom: -48px;
                    // left: 0;
                    width: 100%;
                    height: 48px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 14px;

                    font-weight: 500;
                    color: var(--font-primary-color);

                    box-sizing: border-box;
                    border-radius: 0px 0px 6px 6px;
                    cursor: pointer;

                    &.border {
                      border-top: 1px solid var(--border-color);
                    }
                  }

                  .address_list {
                    // margin-top: 14px;
                    // padding-left: 10px;
                    // box-sizing: border-box;
                    width: 100%;
                    max-height: 144px;

                    &.over {
                      overflow-y: scroll;
                    }

                    &.noover {
                      overflow-y: hidden;
                    }

                    .li {
                      margin: 0px;
                      width: 100%;
                      height: 48px;
                      line-height: 48px;
                      padding: 0 10px;
                      box-sizing: border-box;
                      // display: flex;
                      // align-items: center;
                      // justify-content: space-between;
                      font-size: 14px;

                      font-weight: 500;
                      color: var(--font-dark-gray);
                      cursor: pointer;

                      &:hover {
                        color: var(--font-white);
                        background: #2b464f;

                        .right_unit {
                          color: var(--font-white);
                        }
                      }

                      .left_box {
                        display: flex;
                        align-items: center;
                        // img {
                        //   margin-right: 10px;
                        //   width: 22px;
                        //   height: 22px;
                        // }
                      }

                      .right_unit {
                        font-size: 12px;
                        font-family: PingFangSC-Regular, PingFang SC;
                        font-weight: 400;
                        color: var(--font-neutral);
                      }
                    }
                  }
                }

                .input_box {
                  display: flex;
                  align-items: center;
                  padding: 2px;
                  box-sizing: border-box;
                  width: 100%;
                  height: 50px;
                  border-radius: 6px;
                  border: 1px solid var(--border-grey);

                  .right_btn {
                    display: flex;
                    align-items: center;
                    font-size: 14px;

                    font-weight: 500;
                    color: var(--font-primary-color);

                    span {
                      margin: 0 20px;
                      cursor: pointer;
                    }
                  }

                  .seleAdd {
                    width: 100%;
                  }

                  input {
                    flex: 1;
                    height: 100%;
                    box-sizing: border-box;
                    border: none;
                    outline: none;
                    padding: 0 10px;
                    box-sizing: border-box;
                   
                  
                  }
                }

                .input_box {
                  display: flex;
                  align-items: center;
                  padding: 2px;
                  box-sizing: border-box;
                  width: 100%;
                  height: 50px;
                  border-radius: 6px;
                  border: 1px solid var(--border-grey);

                  .right_btn {
                    display: flex;
                    align-items: center;
                    font-size: 14px;

                    font-weight: 500;
                    color: var(--font-primary-color);

                    span {
                      margin: 0 20px;
                      cursor: pointer;
                    }
                  }
                }

                input {
                  flex: 1;
                  height: 100%;
                  box-sizing: border-box;
                  border: none;
                  outline: none;
                  padding: 0 10px;
                  box-sizing: border-box;
                  background-color: var(--background-dark);
                  color: var(--font-white);
                }
              }
            }

            .four {
              width: 100%;

              .first_row {
                margin-bottom: 22px;
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: space-between;

                .name {
                  font-size: 12px;

                  font-weight: 500;
                  color: var(--font-neutral);
                }

                .value {
                  font-size: 12px;

                  font-weight: 500;
                  color: var(--font-content);

                  &.second {
                    font-size: 16px;
                  }
                }
              }

              .three_row {
                width: 100%;
                height: 50px;
                line-height: 50px;
                text-align: center;
                background: var(--background-light-blue);
                border-radius: 30px;
                font-size: 18px;

                font-weight: 500;
                color: var(--font-primary-color);
                cursor: pointer;
              }
            }
          }
        }
      }

      .charge-content {
        display: inline-flex;

        .steps-list {
          flex: 1;
          min-width: 480px;

          .select_list {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            width: 100%;

            .li {
              margin-bottom: 15px;
              padding: 0 18px;
              box-sizing: border-box;
              display: flex;
              align-items: center;
              width: 304px;
              height: 50px;
              border-radius: 6px;
              border: 1px solid var(--border-color);
              cursor: pointer;

              &.active {
                border-color: var(--font-primary-color);

                .icon {
                  border-color: var(--font-primary-color);

                  .small_dian {
                    background: var(--background-primary-color);
                  }
                }
              }

              .icon {
                margin-right: 18px;
                width: 18px;
                height: 18px;
                border-radius: 50%;
                border: 2px solid #e0e0e0;
                display: flex;
                align-items: center;
                justify-content: center;

                .small_dian {
                  width: 12px;
                  height: 12px;
                  background: var(--background-color);
                  border-radius: 6px;
                }
              }

              .text {
                flex: 1;
                font-size: 16px;

                font-weight: 500;
                color: var(--font-content);
              }
            }
          }

          .address-all {
            width: 480px;
            height: 120px;
            border-radius: 6px;
            border: 1px solid var(--border-color);
            display: inline-flex;

            .qr_box {
              width: 80px;
              height: 80px;
              margin: 20px;

              img {
                width: 100%;
              }
            }

            .left_text {
              margin-top: 40px;
              color: var(--font-subtitle);
            }

            .address-copy {
              display: inline-flex;

              .center_text {
                height: 17px;

                font-size: 14px;
                color: var(--font-title);
                line-height: 17px;
                font-style: normal;
              }

              .copy {
                width: 17px;
                height: 17px;
              }
            }
          }

          .three {
            .li {
              margin-bottom: 22px;

              .three_tit_row {
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                justify-content: space-between;

                .left {
                  position: relative;
                  top: 0;
                  left: 0;
                  font-size: 14px;

                  font-weight: 500;
                  color: var(--font-neutral);

                  .po_tip {
                    position: absolute;
                    top: -98px;
                    left: -40px;
                    width: 206px;
                    height: 98px;
                    background-image: url("../../../../assets/imgs/currency/black_bg.png");
                    background-size: 100% 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;

                    .po_tip_box {
                      width: 180px;
                      height: 72px;
                      font-size: 10px;
                      font-family: PingFangSC-Regular, PingFang SC;
                      font-weight: 400;
                      color: var(--font-white);
                      // line-height: 18px;
                    }
                  }
                }

                .right {
                  font-size: 14px;

                  font-weight: 500;
                  color: var(--font-primary-color);
                }
              }

              .input_row {
                position: relative;
                box-sizing: border-box;
                width: 100%;
                height: 54px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                border-radius: 6px;

                &.red {
                  border-color: var(--status-error);
                }

                input {
                  padding-right: 100px !important; /* 强制为右侧图标留出更多空间，避免与箭头重叠 */
                  box-sizing: border-box;
                  border: none;
                  flex: 1;
                  height: 52px;
                  outline: none;
                  font-weight: 500;
                  color: var(--font-content);
                  
                
                
                }

                .right_coin {
                  position: absolute; /* 使用绝对定位 */
                  right: 10px; /* 定位到右侧 */
                  top: 50%;
                  transform: translateY(-50%); /* 垂直居中 */
                  display: flex;
                  height: 45px;
                  font-size: 16px;
                  font-weight: 500;
                  flex-shrink: 0; /* 防止被压缩 */
                  z-index: 1; /* 确保在input之上 */
                  color: var(--font-dark-gray);
                  line-height: 45px;

                  cursor: pointer;
                  right: 0;

                  span {
                    font-size: 14px;
                    color: #C0C4CC;
                    margin-left: -24px;
                    // color: var(--font-primary-color);
                  }
                }
              }

              .down-list {
                position: absolute;
                z-index: 99;
                top: 48px;
                left: -1px;
                // padding-top: 16px;
                // padding-top: 6px;
                box-sizing: border-box;
                // width: 404px;
                width: 100%;

                // height: 270px;
                max-height: 208px;
                background: var(--background-color);
                box-shadow: 0px 2px 4px 0px rgba(43, 70, 79, 0.5);
                border-radius: 0px 0px 6px 6px;
                overflow: hidden;

                .add_btn {
                  // position: absolute;
                  // top: 160px;
                  // bottom: -48px;
                  // left: 0;
                  width: 100%;
                  height: 48px;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  font-size: 14px;

                  font-weight: 500;
                  color: var(--font-primary-color);

                  box-sizing: border-box;
                  border-radius: 0px 0px 6px 6px;
                  cursor: pointer;

                  &.border {
                    border-top: 1px solid var(--border-color);
                  }
                }

                .address_list {
                  // margin-top: 14px;
                  // padding-left: 10px;
                  // box-sizing: border-box;
                  width: 100%;
                  max-height: 144px;

                  &.over {
                    overflow-y: scroll;
                  }

                  &.noover {
                    overflow-y: hidden;
                  }

                  .li {
                    margin: 0px;
                    width: 100%;
                    height: 48px;
                    line-height: 48px;
                    padding: 0 10px;
                    box-sizing: border-box;
                    // display: flex;
                    // align-items: center;
                    // justify-content: space-between;
                    font-size: 14px;

                    font-weight: 500;
                    color: var(--font-dark-gray);
                    cursor: pointer;

                    &:hover {
                      color: var(--font-white);
                      background: var(--button-info-bg);

                      .right_unit {
                        color: var(--font-white);
                      }
                    }

                    .left_box {
                      display: flex;
                      align-items: center;
                      // img {
                      //   margin-right: 10px;
                      //   width: 22px;
                      //   height: 22px;
                      // }
                    }

                    .right_unit {
                      font-size: 12px;
                      font-family: PingFangSC-Regular, PingFang SC;
                      font-weight: 400;
                      color: var(--font-neutral);
                    }
                  }
                }
              }

              .input_box {
                display: flex;
                align-items: center;
                padding: 2px;
                box-sizing: border-box;
                width: 100%;
                height: 50px;
                border-radius: 6px;
                border: 1px solid var(--border-grey);

                .right_btn {
                  display: flex;
                  align-items: center;
                  font-size: 14px;

                  font-weight: 500;
                  color: var(--font-primary-color);

                  span {
                    margin: 0 20px;
                    cursor: pointer;
                  }
                }

                .seleAdd {
                  width: 100%;
                }

                input {
                  flex: 1;
                  height: 100%;
                  box-sizing: border-box;
                  border: none;
                  outline: none;
                  padding: 0 10px;
                  box-sizing: border-box;
                 
                }
              }

              .input_box {
                display: flex;
                align-items: center;
                padding: 2px;
                box-sizing: border-box;
                width: 100%;
                height: 50px;
                border-radius: 6px;
                border: 1px solid var(--border-grey);

                .right_btn {
                  display: flex;
                  align-items: center;
                  font-size: 14px;

                  font-weight: 500;
                  color: var(--font-primary-color);

                  span {
                    margin: 0 20px;
                    cursor: pointer;
                  }
                }
              }

              input {
                flex: 1;
                height: 100%;
                box-sizing: border-box;
                border: none;
                outline: none;
                padding: 0 10px;
                box-sizing: border-box;
               
              }
            }
          }

          .three-tips {
            margin-top: 10px;
            padding: 10px 14px;
            box-sizing: border-box;
            width: 65%;
            background: var(--background-input-gray);
            border-radius: 6px;
            display: flex;

            img {
              margin-right: 12px;
              width: 20px;
              height: 20px;
            }

            .right_text {
              .text_one {
                margin-bottom: 6px;
              }

              font-size: 14px;
              font-weight: 500;
              color: var(--font-lang);
            }
          }

          .input_box {
            display: flex;
            align-items: center;
            padding: 2px;
            box-sizing: border-box;
            width: 100%;
            height: 50px;
            border-radius: 6px;
            border: 1px solid var(--border-grey);
         

            .right_btn {
              display: flex;
              align-items: center;
              font-size: 14px;

              font-weight: 500;
              color: var(--font-primary-color);

              span {
                margin: 0 20px;
                cursor: pointer;
              }
            }

            .seleAdd {
              width: 100%;
            }

            input {
              flex: 1;
              height: 100%;
              box-sizing: border-box;
              border: none;
              outline: none;
              padding: 0 10px;
              box-sizing: border-box;
              background-color: var(--background-dark) !important;
              color: var(--font-white);
            }
          }

          .input_box+.input_box {
            margin-top: 16px;
          }

          .input_box {
            display: flex;
            align-items: center;
            padding: 2px;
            box-sizing: border-box;
            width: 100%;
            height: 50px;
            border-radius: 6px;
            border: 1px solid var(--border-grey);
           

            .right_btn {
              display: flex;
              align-items: center;
              font-size: 14px;

              font-weight: 500;
              color: var(--font-muted);

              span {
                margin: 0 20px;
                cursor: pointer;
                color: var(--font-primary-color);
              }
            }
          }

          .four {
            width: 100%;

            .first_row {
              margin: 10px 0;
              width: 100%;
              display: flex;
              align-items: center;
              justify-content: space-between;

              .name {
                font-size: 12px;

                font-weight: 500;
                color: var(--font-neutral);
              }

              .value {
                font-size: 12px;

                font-weight: 500;
                color: var(--font-content);

                &.second {
                  font-size: 16px;
                }
              }
            }

            .three_row {
              width: 100%;
              height: 50px;
              line-height: 50px;
              text-align: center;
              background: var(--primary-color);
              border-radius: 30px;
              font-size: 18px;

              font-weight: 500;
              color: var(--font-black);
              cursor: pointer;
            }
          }
        }

        .tips-all {
          flex: 1;
          padding-left: 150px;

          .tips-text {
            width: 460px;
            border-radius: 8px;
            border: 1px solid var(--border-grey);
            padding: 20px;

            .tips-title {
              height: 17px;

              font-size: 14px;
              color: var(--font-title);
              line-height: 17px;
              font-style: normal;
            }

            ul {
              margin-top: 15px;

              font-size: 12px;
              color: var(--font-lang);
              line-height: 18px;
              font-style: normal;
            }

            .li {
              margin-bottom: 7px;
              width: 100%;
              line-height: 20px;
              display: flex;

              .dian {
                margin-top: 8px;
                margin-right: 8px;
                width: 4px;
                height: 4px;
                border-radius: 50%;
                background: #8d93a6;
              }
            }
          }
        }
      }

      .withdrawal_bottom_block {
        width: 100%;
        // height: 310px;
        background: var(--background-dark);
        border-radius: 9px;

        .tit_row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-sizing: border-box;
          width: 100%;
          height: 60px;
          border-radius: 9px 9px 0px 0px;

          .text {
            height: 24px;

            font-size: 20px;
            color: var(--font-title);
            line-height: 24px;
            font-style: normal;
            font-weight: 500;
          }

          .right_text {
            display: flex;
            align-items: center;
            font-weight: 500;
            font-size: 14px;
            color: var(--font-lang);
            cursor: pointer;
          }
        }

        .list_container {
          padding: 26px 0;
          box-sizing: border-box;
          width: 100%;

          .list_tit_row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 20px;

            .col {
              font-size: 14px;

              font-weight: 500;
              color: var(--font-neutral);

              &.one {
                width: 242px;
              }

              &.two {
                width: 168px;
              }

              &.three {
                width: 166px;
              }

              &.four {
                width: 268px;
              }

              &.five {
                width: 220px;
              }

              &.six {
                text-align: right;
                flex: 1;
              }
            }
          }

          .list {
            width: 100%;

            .li {
              box-sizing: border-box;
              border-radius: 8px;
              background: var(--background-dark);
              margin-top: 10px;
              overflow: hidden;
              max-height: 60px;
              transition: all 0.3s ease-in-out;
              .li_top {
                height: 60px;
                // background: var(--background-dark);
                display: flex;
                align-items: center;
                // border-bottom: 1px solid var(--border-color);
                box-sizing: border-box;
                padding: 0 20px;
                &:hover {
                  background: var(--background-tablecell-bg);
                }

                &.noborder {
                  border-bottom: none;
                }

                .one {
                  width: 242px;
                }

                .two {
                  width: 168px;
                }

                .three {
                  width: 166px;
                }

                .four {
                  width: 268px;
                }

                .five {
                  width: 220px;
                }

                .six {
                  text-align: right;
                  flex: 1;
                  cursor: pointer;
                }

                .one_row {
                  font-size: 14px;

                  font-weight: 500;
                  color: var(--font-white);

                  &.six {
                    color: var(--font-primary-color);
                  }
                }
              }

              .li_bottom {
                padding: 24px 89px 0 22px;
                box-sizing: border-box;
                width: 100%;
                min-height: 106px;
                border-radius: 6px;
                position: relative;

                .detail-panel-arrow {
                  position: absolute;
                  bottom: 24px;
                  right: 24px;
                  z-index: 1;
                  cursor: pointer;
                  > i {
                    display: block;
                    font-size: 16px;
                    transform: rotate(-90deg);
                    color: var(--text-primary-color);
                  }
                }

                .li_bottom_second {
                  margin-top: 26px;
                }

                .li_bottom_first,
                .li_bottom_second {
                  display: flex;
                  align-items: center;
                  justify-content: space-between;

                  .left,
                  .right {
                    display: flex;
                    align-items: center;

                    .name {
                      // width: 112px;
                      margin-right: 20px;
                      font-size: 14px;

                      font-weight: 500;
                      color: var(--font-dark-gray);
                    }

                    .value {
                      font-size: 14px;

                      font-weight: 500;
                      color: var(--font-white);

                      span {
                        margin-left: 4px;
                      }
                    }
                  }
                }
              }
            }
            .active-li {
              max-height: 500px;
              background-color: var(--background-tablecell-bg);
              .li_top {
                &:hover {
                  background: unset;
                }
              }
            }
          }

          .list_tip {
            margin-top: 62px;
            font-size: 14px;

            font-weight: 500;
            color: var(--font-neutral);
          }
        }
      }
    }
  }
 /deep/ .el-dialog{
  background-color: var(--background-secondary) !important;
  .el-dialog__header{
    text-align: left;
  }
 }

  .account_mask_card {
    border-radius: 12px;


    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: var(--font-content);
      }

      .el-dialog__headerbtn {
        .el-dialog__close {
          color: var(--font-border-gray);
        }
      }
    }

    .el-dialog__body {
      padding-top: 14px;

      // 内容区
      .center_card_block {
        width: 100%;
        background-color: var(--background-secondary);

        .first_row {
          margin-bottom: 40px;
          padding: 0 10px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          height: 30px;
          background: var(--background-light-grey);
          border-radius: 6px;
          border: 1px solid var(--border-light);

          font-size: 12px;

          font-weight: 500;
          color: var(--font-dark-gray);

          img {
            margin-right: 10px;
            width: 16px;
            height: 16px;
          }
        }

        .three_row_inputs {
          margin-bottom: 38px;
          flex: 1;
          background-color: var(--background-secondary) !important;

          .select_item {

            &.login,
            &.paypass {
              margin-top: 24px;
            }

            margin-top: 16px;

            &:first-child {
              margin-top: 0;
            }

            .first {
              margin-bottom: 8px;
              font-size: 12px;

              font-weight: 500;
              color: var(--font-dark-gray);

              &.flex {
                display: flex;
                align-items: center;
                justify-content: space-between;
               

                .right {
                  font-size: 10px;

                  font-weight: 500;
                  color: var(--font-dark-gray);
                }
              }
            }

            .second {
              width: 100%;
              height: 32px;
              border-radius: 6px;

              .border_input {
                display: flex;
                align-items: center;
                width: 100%;
                height: 32px;
                border: 1px solid var(--background-input);
                box-sizing: border-box;
                border-radius: 20px;
                background-color: var(--background-input) !important;

                .green {
                  color: var(--font-disabled);
                }

                &.no_border {
                  border: none;
                  background: none !important;

                  input {
                    margin-left: 10px;
                    flex: 1;
                    height: 32px;
                    border: 1px solid var(--border-light-gray);
                  }
                }

                .el-dropdown {
                  width: 84px;
                  height: 32px;
                  border-radius: 6px;
                  border: 1px solid var(--border-light-gray);
                  box-sizing: border-box;

                  // text-align: center;
                  .el-dropdown-link {
                    padding: 0 10px;
                    box-sizing: border-box;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    width: 100%;
                    line-height: 32px;
                    font-size: 12px;

                    font-weight: 500;
                    color: var(--font-dark-gray);
                  }
                }

                input {
                  border-radius: 20px;
                  box-sizing: border-box;
                  flex: 1;
                  padding-left: 12px;
                  line-height: 30px;
                  height: 30px;
                  outline: none;
                  border: none;
                  font-size: 12px;

                  font-weight: 500;
                  color: var(--font-white);
                  background-color: var(--background-input) !important;
                }

                // .all_btn {
                //   cursor: pointer;
                //   margin: 0 16px;
                //   box-sizing: border-box;
                //   font-size: 12px;
                //
                //   font-weight: 500;
                //   color: var(--font-neutral);
                // }
                .all_btn {
                  cursor: pointer;
                  margin: 0 16px;
                  box-sizing: border-box;
                  font-size: 12px;

                  font-weight: 500;
                  // color: var(--font-neutral);
                  color: var(--font-primary-color);
                }
              }

              .el-select {
                width: 100%;
                height: 32px;

                .el-input {
                  width: 100%;
                  height: 32px;

                  input {
                    padding-left: 12px;
                    box-sizing: border-box;
                    width: 100%;
                    height: 32px;
                    // border: none;
                    outline: none;
                    border: 1px solid var(--border-light-gray);
                    font-size: 12px;

                    font-weight: 500;
                    color: var(--font-neutral);
                    border-radius: 6px;
                  }

                  .el-select__caret {
                    line-height: 32px;
                    color: var(--font-primary-color);
                  }
                }
              }
            }

            .pass_tip {
              margin-top: 4px;
              font-size: 10px;

              font-weight: 500;
              color: var(--font-dark-gray);
            }

            .three_tip {
              margin-top: 2px;
              font-size: 10px;

              font-weight: 500;
              color: var(--status-error);
            }
          }
        }

        // 去掉验证码按钮背景色
        .code-button {
          background: none !important;
          background-color: transparent !important;
        }

        .three_btn {
          &.conversion {
            margin-top: 136px;
          }

          width: 370px;
          height: 40px;
          line-height: 40px;
          text-align: center;
          color: var(--font-black);
          background: var(--background-primary-color);
          border-radius: 20px;
          cursor: pointer;
        }

        .author_first {
          margin-bottom: 12px;
          font-size: 12px;

          font-weight: 500;
          color: var(--font-dark-gray);
        }

        .author_second {
          font-size: 12px;

          font-weight: 500;
          color: var(--font-dark-gray);
        }

        .author_three {
          margin-top: 42px;
          width: 100%;
          display: flex;
          justify-content: center;

          .img {
            width: 150px;
            height: 150px;
            background-color: var(--font-disabled);
          }
        }
      }
    }
  }
}

.fa-style {
  .withdrawal_page_content .charge_container .content_block .charge-content .steps-list .three .li .input_row .right_coin {
    right: auto;
    left: 10px;
  }
}

/* 详情箭头样式 */
.detail-arrow {
  display: inline-flex;
  align-items: center;
  transition: transform 0.3s ease;
  transform: rotate(0deg); /* 箭头向上指向 */
  
  img {
    width: 12px;
    height: 12px;
  }
}
</style>
