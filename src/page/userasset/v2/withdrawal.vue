<template>
  <div class="withdrawal_page">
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
            <!-- <img
              @click.stop="back()"
              src="@/assets/imgs/currency/back2.png"
              alt=""
            /> -->
            <div @click.stop="back()" class="back_btn">
              <div class="iconfont_back iconfont icon-arrow-left-bold"></div>
            </div>
            <div class="text">{{ $t("withdrawal.t1") }}</div>
          </div>
          <div class="desc_block">
            <div class="desc_left">
              <div class="first">
                <div class="step">1</div>
                <div class="text">{{ $t("withdrawal.t2") }}</div>
              </div>
              <div class="second">
                <div class="tit">{{ $t("withdrawal.t3") }}</div>
                <div class="withdrawal_select">
                  <!-- <div class="left_icon"></div> -->
                  <img class="left_icon" :src="curCoinData.icon" alt="" />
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
                </div>
              </div>
              <div
                class="three"
                v-if="
                  feeData.minWithdrawAmount ||
                    (curCoinData.mainNet && curCoinData.mainNet.length)
                "
              >
                <img src="@/assets/imgs/currency/tip.png" alt="" />
                <div class="right_text">
                  <div class="text_one" v-if="feeData.minWithdrawAmount">
                    {{ $t("withdrawal.t5") }}：
                    {{ feeData.minWithdrawAmount | formatNumber }}
                    {{ curCoinData.unit }}
                  </div>
                  <div
                    class="text_two"
                    v-if="curCoinData.mainNet && curCoinData.mainNet.length"
                  >
                    {{ $t("withdrawal.t6") }}：{{ feeData.fee | formatNumber }}
                    {{ curCoinData.unit }}
                  </div>
                </div>
              </div>
              <div class="four">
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
              </div>
            </div>
            <div class="desc_right">
              <div class="first">
                <div class="step">2</div>
                <div class="text">{{ $t("withdrawal.t11") }}</div>
              </div>
              <div
                class="second"
                v-if="curCoinData.mainNet && curCoinData.mainNet.length"
              >
                <div class="tit">{{ $t("withdrawal.t12") }}</div>
                <div class="select_list">
                  <div
                    class="li"
                    :class="{ active: curChargeCoin == index }"
                    v-for="(item, index) in curCoinData.mainNet"
                    :key="index"
                    @click.stop="selectChargeCoin(index)"
                  >
                    <div class="icon">
                      <div class="small_dian"></div>
                    </div>
                    <div class="text">{{ item.mainNetId }}</div>
                  </div>
                </div>
              </div>
              <div
                class="three"
                :style="
                  curCoinData.mainNet && curCoinData.mainNet.length == 0
                    ? 'margin-top: 12px'
                    : ''
                "
              >
                <div class="li">
                  <div class="three_tit_row">
                    <div class="left">{{ $t("withdrawal.t13") }}</div>
                    <router-link
                      :to="{
                        path: '/addrmanage',
                        query: {
                          couponId: params.id,
                          curChargeCoin: curChargeCoin
                        }
                      }"
                      class="right"
                      >{{ $t("withdrawal.t14") }}</router-link
                    >
                  </div>

                  <!-- <div class="input_box">
                    <input
                      type="text"
                      v-model.trim="params.address"
                      :placeholder="$t('withdrawal.t15')"
                    />
                  </div> -->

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
                        :class="filAddrList.length > 3 ? 'over' : 'noover'"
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

                <div
                  class="li"
                  v-if="
                    curCoinData.mainNet &&
                      curCoinData.mainNet.length &&
                      curCoinData.mainNet[curChargeCoin].mainNetId == 'HECO'
                  "
                >
                  <div class="three_tit_row">
                    <div class="left">
                      {{ $t("withdrawal.t16") }}
                      <div class="po_tip" v-if="checkLable">
                        <div class="po_tip_box">
                          {{ $t("withdrawal.t17") }}
                        </div>
                      </div>
                    </div>
                    <div class="right">{{ $t("withdrawal.t18") }}</div>
                  </div>
                  <div class="input_box">
                    <input
                      type="text"
                      v-model="labeltext"
                      :aria-atomic="$t('withdrawal.t19')"
                    />
                  </div>
                </div>

                <div class="li">
                  <div class="three_tit_row">
                    <div class="left">{{ $t("withdrawal.t20") }}</div>
                    <div class="right">
                      {{ assetsData.balance | formatNumber }}
                      {{ curCoinData.unit }}
                    </div>
                  </div>
                  <div class="input_box">
                    <input
                      @input="inputAmount()"
                      v-model.trim="params.amount"
                      type="digit"
                      :placeholder="
                        feeData.minWithdrawAmount
                          ? $t('withdrawal.t5') +
                            formatMinWithdrawAmount +
                            curCoinData.unit
                          : ''
                      "
                    />
                    <div class="right_btn">
                      {{ curCoinData.unit
                      }}<span @click.stop="allAmount()">{{
                        $t("withdrawal.t22")
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="four">
                <div class="first_row">
                  <div class="name">{{ $t("withdrawal.t23") }}</div>
                  <div class="value">
                    {{ feeData.fee | formatNumber }} {{ curCoinData.unit }}
                  </div>
                </div>
                <div class="first_row">
                  <div class="name">{{ $t("withdrawal.t24") }}</div>
                  <div class="value second">
                    {{ newRealAmount | formatNumber }} {{ curCoinData.unit }}
                  </div>
                </div>
                <div class="three_row" @click.stop="toWithdrawal()">
                  {{ $t("withdrawal.t25") }}
                </div>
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
              {{ $t("withdrawal.t27") }}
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
              <div class="li" v-for="(item, index) in noteList" :key="index">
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
                <div class="li_bottom" v-if="showDetail == index">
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
                        {{ item.fee | formatNumber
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
              :text="$t('finance.t22') + $t('withdrawal.t26')"
            />
            <div class="list_tip">* {{ $t("withdrawal.t42") }}</div>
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
        <div class="three_row_inputs" v-if="gloablUserInfo.phoneVerify == 1">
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
                  >{{ $t("accountcenter.t81") }}</el-button
                >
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
                    @click.stop="getPhoneCode()"
                    :loading="phoneSendLoading"
                    >{{ $t("switchver.t2") }}</el-button
                  >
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
        <div class="three_row_inputs" v-if="gloablUserInfo.emailVerify == 1">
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
                    @click.stop="getEmailCode()"
                    :loading="emailSendLoading"
                    >{{ $t("switchver.t8") }}</el-button
                  >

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
        <div class="three_row_inputs" v-if="gloablUserInfo.googleVerify == 1">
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
    </el-dialog>
  </div>
</template>

<script>
import moment from "moment";
import myUtils from "@/lib/utils/myutils.js";
import VueElementLoading from "vue-element-loading";
import { formatTimestamp } from "@/lib/utils/date";
export default {
  components: { VueElementLoading },
  data() {
    return {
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
      params: {
        id: 0, //左侧币种
        amount: "",
        address: "",
        phoneCode: "",
        emailCode: "",
        googleCode: ""
      },
      noteParams: {
        notesType: 4,
        coinId: "",
        symbol: "",
        type: 1, //1 币币 2法币 3合约 4杠杆
        pageNo: 1,
        pageSize: 10
      },
      noteList: [], //体现记录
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
      realAmount: "" //实际数量
    };
  },

  computed: {
    newRealAmount() {
      return Number(this.realAmount) < 0 ? "0" : this.realAmount;
    },
    formatMinWithdrawAmount() {
      var value = this.feeData.minWithdrawAmount;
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
          // // 整数
          return result + ".00";
        }
      } else {
        return "0.00";
      }
    }
  },
  watch: {
    isShowOptionPop(value) {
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
    // 获取提币币种列表
    this.getInputCoin();
  },
  mounted() {
    // 地址框外点击关闭
    document.addEventListener("click", () => {
      this.showDownList = false;
    });
  },
  methods: {
    formatTimestamp(timestamp) {
      return formatTimestamp(timestamp);
    },
    toAddr() {
      this.$router.push({
        path: "/addrmanage",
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

      this.leftCoinList.forEach(ele => {
        if (ele.coinId == this.params.id) {
          sendParams.unit = ele.unit;
        }
      });

      that.$Server.post("/ucenter/web/address/checkAddress", sendParams).then(res => {
        if (res.data.code == 0) {
          if (res.data.data) {
            this.isShowOptionPop = true;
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
      this.$router.push({ path: "/finance", query: { type: 2 } });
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
    getPhoneCode(type) {
      var that = this;

      var isCall = type != "voice" ? 1 : 0;

      var newParams = {
        areaCode: this.gloablUserInfo.nationalCode,
        phone: this.gloablUserInfo.phone,
        module: "withdraw_apply",
        isCall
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
    getEmailCode() {
      var that = this;

      var newParams = {
        email: this.gloablUserInfo.email,
        module: "withdraw_apply"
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
      this.$router.push("/userasset");
    },
    // 左侧币种切换
    tabCoin() {
      console.log(1);
      this.leftCoinList.forEach(ele => {
        if (ele.coinId == this.params.id) {
          this.curCoinData = ele;
          this.feeData = this.curCoinData.mainNet[0];
          // this.feeData = this.curCoinData.mainNet.length?this.curCoinData.mainNet[0]:{};
        }
      });
      this.curChargeCoin = 0;

      this.noteParams.coinId = this.params.id;
      // 获取提币记录
      this.getNotes();
      this.assetParams.coin = this.curCoinData.unit;
      // 获取手续费
      this.getAssets();
      this.params.amount = "";
      this.params.address = "";
      // 获取可提币地址
      this.showDownList = false;
      this.getAddrList();
    },
    // 右侧比币种选择
    selectChargeCoin(value) {
      if( this.curChargeCoin == value){return}
      this.curChargeCoin = value;

      this.feeData = this.curCoinData.mainNet[value];
      this.showDownList = false;
      this.params.address = "";
      this.getAddrList();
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

      console.log(sendParams);
      that.$Server
        .post("/ucenter/web/address/notes", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData =
              res && res.data && res.data.data && res.data.data.content
                ? res.data.data.content
                : [];

            console.log(" adress-----111", this.params.id, resData);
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

      if (
        parseFloat(this.params.amount) <
        parseFloat(this.feeData.minWithdrawAmount)
      ) {
        this.$message.warning(
          this.$t("withdrawal.t5") +
            this.feeData.minWithdrawAmount +
            this.curCoinData.unit
        );
        return;
      }

      if (
        parseFloat(this.params.amount) >
        parseFloat(this.feeData.maxWithdrawAmount)
      ) {
        this.$message.warning(
          this.$t("withdrawal.t57") +
            this.feeData.maxWithdrawAmount +
            this.curCoinData.unit
        );
        return;
      }

      if (this.curChargeCoin == 3 && !this.labeltext) {
        this.checkLable = true;

        return;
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
      var reg = /^(([1-9]{1}\d*)|(0{1}))(\.\d{0,6})?$/;

      var isRule = reg.test(this.params.amount);
      if (!isRule) {
        this.params.amount = parseFloat(this.params.amount)
          .toFixed(7)
          .toString()
          .slice(0, -1);
      }
      if (this.params.amount && Number(this.params.amount) < 0) {
        this.params.amount = Number(this.params.amount) / -1;
      }
      if (this.params.amount && Number(this.params.amount) >= 0) {
        this.realAmount =
          parseFloat(this.params.amount) - parseFloat(this.feeData.fee);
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
            }

            that.assetParams.coin = that.curCoinData.unit;
            that.feeData = that.curCoinData.mainNet.length
              ? that.curCoinData.mainNet[0]
              : {};

            that.getAssets();
            that.noteParams.coinId = that.params.id;
            that.getNotes();

            that.getAddrList();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 提币记录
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
              } else{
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
.withdrawal_page {
  padding: 70px 0 76px;
  box-sizing: border-box;
  // background: linear-gradient(270deg, #5cfae4 0%, #4b5aff 100%);
  background-color: #eef7fe;
  .charge_container {
    width: 1200px;
    margin: 0 auto;
    .content_block {
      padding: 20px 20px 60px;
      box-sizing: border-box;
      width: 100%;
      //   height: 990px;
      background: #dff0fe;
      // background-color: rgba(255, 255, 255, 0.23);
      border-radius: 9px;

      .withdrawal_top_block {
        margin-bottom: 20px;
        width: 100%;
        // height: 580px;
        background: #ffffff;
        border-radius: 9px;
        overflow: hidden;
        .tit_row {
          display: flex;
          align-items: center;
          padding: 0 24px;
          box-sizing: border-box;
          width: 100%;
          height: 60px;
          background: #6883e3;
          border-radius: 9px 9px 0px 0px;
          // img {
          //   margin-right: 20px;
          //   width: 24px;
          //   height: 24px;
          // }
          .back_btn {
            margin-right: 20px;
            width: 24px;
            height: 24px;
            background-color: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer !important;
            .iconfont_back {
              margin-right: 1px;
              color: #6883e3;
              font-weight: bold;
            }
          }
          .text {
            font-size: 20px;

            font-weight: 500;
            color: #fff;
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
                background: #2973fb;
                font-size: 16px;

                font-weight: 500;
                color: #ffffff;
              }
              .text {
                font-size: 16px;

                font-weight: 500;
                color: #333333;
              }
            }
            .second {
              margin-top: 12px;
              .tit {
                margin-bottom: 10px;
                font-size: 14px;

                font-weight: 500;
                color: #999999;
              }
              .withdrawal_select {
                display: flex;
                align-items: center;
                width: 334px;
                height: 56px;
                border-radius: 6px;
                border: 1px solid #e0e0e0;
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
                      color: #2973fb;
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
              background: #fff7ec;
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
                color: #666666;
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
                  background: #f19d30;
                }
                .text {
                  flex: 1;
                  font-size: 12px;

                  font-weight: 500;
                  color: #999999;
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
                background: #2973fb;
                font-size: 16px;

                font-weight: 500;
                color: #ffffff;
              }
              .text {
                font-size: 16px;

                font-weight: 500;
                color: #333333;
              }
            }
            .second {
              margin-top: 12px;
              .tit {
                margin-bottom: 10px;
                font-size: 14px;

                font-weight: 500;
                color: #999999;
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
                  border: 1px solid #e0e0e0;
                  cursor: pointer;
                  &.active {
                    border-color: #2973fb;
                    .icon {
                      border-color: #2973fb;
                      .small_dian {
                        background: #2973fb;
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
                      background: #fff;
                      border-radius: 6px;
                    }
                  }
                  .text {
                    flex: 1;
                    font-size: 16px;

                    font-weight: 500;
                    color: #333333;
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
                    color: #999999;
                    .po_tip {
                      position: absolute;
                      top: -98px;
                      left: -40px;
                      width: 206px;
                      height: 98px;
                      background-image: url("../../assets/imgs/currency/black_bg.png");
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
                        color: #ffffff;
                        // line-height: 18px;
                      }
                    }
                  }
                  .right {
                    font-size: 14px;

                    font-weight: 500;
                    color: #2973fb;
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
                  border: 1px solid #e0e0e0;
                  &.red {
                    border-color: #e45555;
                  }

                  input {
                    padding: 0 10px;
                    box-sizing: border-box;
                    border: none;
                    flex: 1;
                    height: 52px;
                    outline: none;

                    // font-size: 22px;

                    font-weight: 500;
                    color: #333333;
                  }
                  .right_coin {
                    display: flex;
                    margin-right: 10px;
                    height: 52px;
                    font-size: 16px;

                    font-weight: 500;
                    color: #666666;
                    line-height: 52px;

                    cursor: pointer;
                    span {
                      margin-left: 6px;
                      color:var(--font-primary-color);
                    }
                  }
                }
                .down-list {
                  position: absolute;
                  z-index: 99;
                  top: 54px;
                  left: -1px;
                  // padding-top: 16px;
                  // padding-top: 6px;
                  box-sizing: border-box;
                  // width: 404px;
                  width: 100%;

                  // height: 270px;
                  max-height: 208px;
                  background: #ffffff;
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
                    color: #2973fb;

                    box-sizing: border-box;
                    border-radius: 0px 0px 6px 6px;
                    cursor: pointer;

                    &.border {
                      border-top: 1px solid #e0e0e0;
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
                      color: #666666;
                      cursor: pointer;

                      &:hover {
                        color: #ffffff;
                        background: #2b464f;
                        .right_unit {
                          color: #ffffff;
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
                        color: #999999;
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
                  border: 1px solid #e0e0e0;
                  .right_btn {
                    display: flex;
                    align-items: center;
                    font-size: 14px;

                    font-weight: 500;
                    color: #2973fb;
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
                  border: 1px solid #e0e0e0;
                  .right_btn {
                    display: flex;
                    align-items: center;
                    font-size: 14px;

                    font-weight: 500;
                    color: #2973fb;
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
                  color: #999999;
                }
                .value {
                  font-size: 12px;

                  font-weight: 500;
                  color: #333333;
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
                background: #e7eeff;
                border-radius: 6px;
                font-size: 18px;

                font-weight: 500;
                color: #2973fb;
                cursor: pointer;
              }
            }
          }
        }
      }
      .withdrawal_bottom_block {
        width: 100%;
        // height: 310px;
        background: #ffffff;
        border-radius: 9px;
        .tit_row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          box-sizing: border-box;
          width: 100%;
          height: 60px;
          background: #6883e3;
          border-radius: 9px 9px 0px 0px;

          .text {
            font-size: 20px;

            font-weight: 500;
            color: #fff;
          }
          .right_text {
            font-size: 18px;

            font-weight: 500;
            color: #fff;
            cursor: pointer;
            &:hover {
              text-decoration: underline;
            }
          }
        }
        .list_container {
          padding: 26px 24px;
          box-sizing: border-box;
          width: 100%;
          .list_tit_row {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            .col {
              font-size: 14px;

              font-weight: 500;
              color: #999999;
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
              .li_top {
                height: 60px;
                background: #ffffff;
                display: flex;
                align-items: center;
                border-bottom: 1px solid #e0e0e0;
                box-sizing: border-box;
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
                  font-size: 16px;

                  font-weight: 500;
                  color: #666666;
                  &.six {
                    color:var(--font-primary-color);
                  }
                }
              }
              .li_bottom {
                padding: 24px 89px 0 22px;
                box-sizing: border-box;
                width: 1112px;
                height: 106px;
                background: #e7eeff;
                border-radius: 6px;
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
                      color: #666666;
                    }
                    .value {
                      font-size: 14px;

                      font-weight: 500;
                      color: #333333;
                      span {
                        margin-left: 4px;
                      }
                    }
                  }
                }
              }
            }
          }
          .list_tip {
            margin-top: 62px;
            font-size: 14px;

            font-weight: 500;
            color: #999999;
          }
        }
      }
    }
  }
  .account_mask_card {
    border-radius: 12px;
    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: #333333;
      }
      .el-dialog__headerbtn {
        .el-dialog__close {
          color: #b2c9db;
        }
      }
    }
    .el-dialog__body {
      padding-top: 14px;

      // 内容区
      .center_card_block {
        width: 100%;
        background-color: #ffffff;
        .first_row {
          margin-bottom: 40px;
          padding: 0 10px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          height: 30px;
          background: #fff7ee;
          border-radius: 6px;
          border: 1px solid #ffcb9b;

          font-size: 12px;

          font-weight: 500;
          color: #666666;
          img {
            margin-right: 10px;
            width: 16px;
            height: 16px;
          }
        }
        .three_row_inputs {
          margin-bottom: 38px;
          flex: 1;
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
              color: #666666;
              &.flex {
                display: flex;
                align-items: center;
                justify-content: space-between;
                .right {
                  font-size: 10px;

                  font-weight: 500;
                  color: #666666;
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
                border: 1px solid #f1f1f1;
                box-sizing: border-box;
                border-radius: 6px;
                .green {
                  color: #ccc;
                }
                &.no_border {
                  border: none;
                  input {
                    margin-left: 10px;
                    flex: 1;
                    height: 32px;
                    border: 1px solid #f1f1f1;
                  }
                }
                .el-dropdown {
                  width: 84px;
                  height: 32px;
                  border-radius: 6px;
                  border: 1px solid #f1f1f1;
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
                    color: #666666;
                  }
                }
                input {
                  border-radius: 8px;
                  box-sizing: border-box;
                  flex: 1;
                  padding-left: 12px;
                  line-height: 30px;
                  height: 30px;
                  outline: none;
                  border: none;
                  font-size: 12px;

                  font-weight: 500;
                  color: #999999;
                }
                // .all_btn {
                //   cursor: pointer;
                //   margin: 0 16px;
                //   box-sizing: border-box;
                //   font-size: 12px;
                //
                //   font-weight: 500;
                //   color: #999999;
                // }
                .all_btn {
                  cursor: pointer;
                  margin: 0 16px;
                  box-sizing: border-box;
                  font-size: 12px;

                  font-weight: 500;
                  // color: #999999;
                  color:var(--font-primary-color);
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
                    border: 1px solid #f1f1f1;
                    font-size: 12px;

                    font-weight: 500;
                    color: #999999;
                    border-radius: 6px;
                  }
                  .el-select__caret {
                    line-height: 32px;
                    color:var(--font-primary-color);
                  }
                }
              }
            }
            .pass_tip {
              margin-top: 4px;
              font-size: 10px;

              font-weight: 500;
              color: #666666;
            }
            .three_tip {
              margin-top: 2px;
              font-size: 10px;

              font-weight: 500;
              color: #e45555;
            }
          }
        }

        .three_btn {
          &.conversion {
            margin-top: 136px;
          }
          width: 370px;
          height: 40px;
          line-height: 40px;
          text-align: center;
          color: #ffffff;
          background: var( --background-primary-color);
          border-radius: 6px;
          cursor: pointer;
        }
        .author_first {
          margin-bottom: 12px;
          font-size: 12px;

          font-weight: 500;
          color: #666666;
        }
        .author_second {
          font-size: 12px;

          font-weight: 500;
          color: #666666;
        }
        .author_three {
          margin-top: 42px;
          width: 100%;
          display: flex;
          justify-content: center;
          .img {
            width: 150px;
            height: 150px;
            background-color: #ccc;
          }
        }
      }
    }
  }
}
</style>
