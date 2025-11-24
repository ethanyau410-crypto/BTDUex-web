<template>
  <!-- 卖单详情页面 -->
  <div class="sell_detail_container">
    <div class="left_block">
      <!-- 待付款模块 -->
      <div class="top_section">
        <div class="tit">
          <div class="left">
            <!-- <img alt="" /> -->
            <div v-if="!iconUrl" class="img bgc"></div>
            <img v-if="iconUrl" :src="iconUrl" alt="" />
            <span>{{ $t("orderdetail.t80") }}{{ orderData.coinUnit }}</span>
          </div>
          <div class="right">
            {{ $t("orderdetail.t2") }}
            <el-tooltip
              class="pay_account_tool"
              effect="dark"
              placement="bottom-start"
            >
              <span
                class="click-text"
                @click.stop="copyAccount(orderData.orderSn)"
              >
                {{ orderData.orderSn }}
              </span>
              <div slot="content">
                <span
                  class="copy-btn"
                  @click.stop="copyAccount(orderData.orderSn)"
                  >{{ $t("orderdetail.t9") }}</span
                >
              </div>
            </el-tooltip>

            <!-- ：{{ orderData.orderSn }} -->
          </div>
        </div>
        <div class="center_box">
          <div class="top_wrap">
            <div class="top">
              <div class="asset_col">
                <div class="name">{{ $t("orderdetail.t3") }}</div>
                <div class="num red">
                  {{ orderData.money | formatFiatNumber }} {{ orderData.fiat }}
                </div>
              </div>
              <div class="asset_col">
                <div class="name">{{ $t("orderdetail.t4") }}</div>
                <div class="num">
                  {{ orderData.number | formatNumber }} {{ orderData.coinUnit }}
                </div>
              </div>
              <div class="asset_col">
                <div class="name">{{ $t("orderdetail.t5") }}</div>
                <div class="num">
                  {{ orderData.price | formatFiatNumber }} {{ orderData.fiat }}
                </div>
              </div>
            </div>
            <div class="right asset_col" v-if="orderData.status == 1 &&payDownTime">
              <div class="name">{{ $t("orderdetail.t81") }}</div>
              <span class="num">{{
                payDownTime | filTime
              }}</span>
            </div>
            <div class="right asset_col" v-if="orderData.status == 2 &&passDownTime">
              <div class="name">{{ $t("orderdetail.t82") }}</div>
              <span class="num">{{
                passDownTime | filTime
              }}</span>
            </div>
          </div>
          <div class="center">
            <!-- <div class="first">
              <span>{{ $t("orderdetail.t6") }}</span>
              <span class="line"></span>
            </div> -->
            <!-- 收款方式提示 -->
            <!-- <div class="second" v-if="orderData.status">
              <img src="@/assets/imgs/currency/tip.png" alt="" />
              <div class="text">
                {{ $t("orderdetail.t7") }}（{{ gloablUserInfo.realName }}）{{
                  $t("orderdetail.t8")
                }}
              </div>
            </div> -->
          </div>

          <div class="bottom" v-if="orderData.status">
            <div
              class="pay_li"
              v-for="(item, index) in orderData.payinfo"
              :key="index"
            >
              <div class="top">
              <div class="bg_block">
                <img
                  class="pay_icon"
                  :class="{ card: item.pmId == 1 }"
                  :src="item.logo"
                  alt=""
                />
                <div
                  class="pay_name"
                  :class="{
                    card: item.pmId == 1,
                    zfb: item.pmId == 2,
                    wx: item.pmId == 3
                  }"
                >
                  {{ item.payment }}
                </div>
              </div>
              <!-- <div class="user_name">
                <el-tooltip
                  class="pay_account_tool"
                  effect="dark"
                  placement="bottom-start"
                >
                  <div
                    class="click_text"
                    @click.stop="copyAccount(item.realName)"
                  >
                    {{ item.realName }}
                  </div>
                  <div slot="content">
                    <span
                      class="copy-btn"
                      @click.stop="copyAccount(item.realName)"
                      >{{ $t("orderdetail.t9") }}</span
                    >
                  </div>
                </el-tooltip>
              </div> -->
              <div class="pay_bank" v-if="item.pmId == 1">
                {{ item.bank }}
              </div>
              </div>
              <div class="bottom">
              <div class="bottom_top">
                <div class="user_name">
                  <el-tooltip
                    class="pay_account_tool"
                    effect="dark"
                    placement="bottom-start"
                  >
                    <div
                      class="click_text"
                      @click.stop="copyAccount(item.realName)"
                    >
                      {{ item.realName }}
                    </div>
                    <div slot="content">
                      <span
                        class="copy-btn"
                        @click.stop="copyAccount(item.realName)"
                        >{{ $t("orderdetail.t9") }}</span
                      >
                    </div>
                  </el-tooltip>
                </div>
                <div class="pay_bank" v-if="item.pmId == 1">
                  <el-tooltip
                    class="pay_account_tool"
                    effect="dark"
                    placement="bottom-start"
                  >
                    <div class="click_text" @click.stop="copyAccount(item.bank)">
                      {{ item.bank }}
                    </div>
                    <div slot="content">
                      <span
                        class="copy-btn"
                        @click.stop="copyAccount(item.bank)"
                        >{{ $t("orderdetail.t9") }}</span
                      >
                    </div>
                  </el-tooltip>
                </div>
              </div>
              <div class="pay_account">
                <el-tooltip
                  class="pay_account_tool"
                  effect="dark"
                  placement="bottom-start"
                >
                  <div
                    class="click_text"
                    @click.stop="copyAccount(item.account)"
                  >
                    {{ item.account }}
                  </div>
                  <div slot="content">
                    <span
                      class="copy-btn"
                      @click.stop="copyAccount(item.account)"
                      >{{ $t("orderdetail.t9") }}</span
                    >
                  </div>
                </el-tooltip>
              </div>
              </div>
            </div>
          </div>

          <!-- 订单已取消 -->
          <div class="bottom cancel" v-if="!orderData.status">
            <img src="@/assets/imgs/currency/eyes_close.png" alt="" />
            <div class="text">{{ $t("orderdetail.t10") }}</div>
            <div class="left_text" v-if="orderData.status == 0">
              {{ $t("orderdetail.t31") }}
            </div>
          </div>
        </div>

        <div class="bottom_box">
          <div class="top">
            <div
              class="left_text"
              v-if="orderData.status == 2"
            >
              {{ orderData.money }} {{ orderData.fiat }}
            </div>
            <div class="left_text" v-if="orderData.status == 1">
              {{ $t("orderdetail.t85") }}({{ orderData.otherSide }})
              {{ $t("orderdetail.t86") }}
            </div>
            <!-- 已付款 2 -->
            <div
              class="left_text"
              v-if="
                orderData.status == 4 &&
                  orderData.appealUid == gloablUserInfo.id
              "
            >
              {{ $t("orderdetail.t22") }}
            </div>

            <div
              class="left_text"
              v-if="
                orderData.status == 4 &&
                  orderData.appealUid != gloablUserInfo.id
              "
            >
              <span v-if="orderData.type == 1">
                {{ $t("orderdetail.t23") }}</span
              >
              <span v-else> {{ $t("orderdetail.t24") }}</span>

              ({{ orderData.otherSide }}) {{ $t("orderdetail.t25") }}:{{
                appealTypeText
              }}
              ,{{ $t("orderdetail.t54") }}:{{ orderData.reason }}，

              {{ $t("orderdetail.t87") }}
            </div>

            <!-- 申诉状态 4-->
            <div class="left_row" v-if="orderData.status == 4">
              <div class="first">
                <img
                  class="appeal_icon"
                  src="@/assets/imgs/currency/tip_m.png"
                  alt=""
                />
                <span class="text two">{{ $t("orderdetail.t13") }}</span>
              </div>
            </div>
            <!-- 订单完成 -->
            <div class="left_row" v-if="orderData.status == 3">
              <div class="first">
                <img
                  class="appeal_icon"
                  src="@/assets/imgs/currency/finish.png"
                  alt=""
                />
                <span class="text two">{{ $t("orderdetail.t14") }}</span>
              </div>
            </div>

            <!-- 订单已取消 -->
            <!-- <div class="left_row" v-if="orderData.status == 0">
              <div class="first">
                <img
                  class="appeal_icon"
                  style="width: 36px; height: 36px"
                  src="@/assets/imgs/currency/cancel.png"
                  alt=""
                />
                <span class="text two">{{ $t("orderdetail.t15") }}</span>
              </div>
            </div> -->

            <div class="right_row grey" v-if="orderData.status == 1">
              {{ $t("orderdetail.t83") }}
            </div>
            <div class="right">
              <div class="left_text" v-if="orderData.status == 3">
                <!-- {{ $t("orderdetail.t88") }} -->
                <router-link
                  :to="{ path: '/userasset', query: { type: 2 } }"
                  style="color:var(--font-primary-color)"
                >
                  {{ $t("orderdetail.t27") }}
                </router-link>
              </div>
            <div class="right_text">
              <div
                class="btn"
                v-if="orderData.status == 2"
                @click.stop="toAppeal()"
              >
                {{ $t("orderdetail.t18") }}
              </div>
            </div>
            <div
              class="right_row blue"
              v-if="orderData.status == 2"
              @click="showPassPop()"
            >
              {{ $t("orderdetail.t84") }}
            </div>
            <!-- <div class="right_row grey" v-if="tradeBtnStatus == 2">
              {{ tradeTimeDown | filTime }} 后可发起申诉
            </div> -->
            <!-- <div
              class="right_row"
              v-if="orderData.status == 3"
              @click.stop="toAppeal()"
            >
              发起申诉
            </div> -->
            <div
              class="right_row"
              v-if="
                orderData.appealUid == gloablUserInfo.id &&
                  orderData.status == 4
              "
              @click.stop="cancelAppeal()"
            >
              {{ $t("orderdetail.t19") }}
            </div>
            </div>
          </div>
          <!-- 状态提示  1-->
          <div class="bottom">

            <!-- <div class="left_text" v-if="orderData.status == 3">
              {{ $t("orderdetail.t88")
              }}<router-link
                :to="{ path: '/userasset', query: { type: 2 } }"
                style="color:var(--font-primary-color)"
              >
                {{ $t("orderdetail.t27") }}
              </router-link>
            </div> -->
            <!-- <div class="left_text" v-if="orderData.status == 0">
              {{ $t("orderdetail.t31") }}
            </div> -->
          </div>
        </div>
      </div>
      <!-- 提示列表 -->
      <TipStext
        :status="orderData.status"
        :isMerchant="isMerchant"
        buyOrSell="2"
      />
    </div>
    <div class="right_block">
      <im-chart
        :orderData="orderData"
        v-if="orderData.orderSn"
        :leftIcon="leftIcon"
      />
    </div>

    <!-- 二维码弹窗 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="curShowQr.payment + $t('orderdetail.t34')"
      :visible.sync="isShowQrPoP"
      custom-class="qr_mask_card"
      width="418px"
      center
    >
      <div
        class="mask_card_block"
        :class="{ blue: curShowQr.pmId == 2, green: curShowQr.pmId == 3 }"
      >
        <img v-if="curShowQr.qrCode" :src="curShowQr.qrCode" alt="" />
      </div>
    </el-dialog>

    <!-- 订单确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="tadeMaskTit"
      :visible.sync="isShowOrderPop"
      custom-class="trade_mask_card trade"
      width="418px"
      center
    >
      <!-- 放行-确认收款 -->
      <div class="mask_card_block confirm_pass" v-if="curShowPop == 1">
        <div class="first">
          {{ $t("orderdetail.t89") }}
        </div>
        <div class="second">
          <div class="xin">*</div>
          <div class="text">{{ $t("orderdetail.t90") }}</div>
        </div>
        <div class="three">
          <input
            v-if="!showPayPass"
            v-model.trim="releaseParams.jyPassword"
            type="password"
            :placeholder="$t('orderdetail.t91')"
          />
          <input
            v-if="showPayPass"
            v-model.trim="releaseParams.jyPassword"
            type="text"
            :placeholder="$t('orderdetail.t91')"
          />
          <span
            v-if="!showPayPass"
            class="eye iconfont icon-eye-slash"
            @click.stop="showPayPass = !showPayPass"
          ></span>
          <span
            v-if="showPayPass"
            class="eye iconfont icon-eyes"
            @click.stop="showPayPass = !showPayPass"
          ></span>
        </div>
        <div class="foure">
          <div
            class="check_box"
            :class="{ active: releaseParams.reConfirm }"
            @click.stop="releaseParams.reConfirm = !releaseParams.reConfirm"
          >
            <div class="child"></div>
          </div>
          <div class="text">{{ $t("orderdetail.t92") }}</div>
        </div>

        <div class="btn_wrap">
          <div class="btn" @click.stop="confirmPass()">
            {{ $t("orderdetail.t93") }}
          </div>
        </div>
      </div>

      <!-- 发起申诉弹窗 -->
      <div class="mask_card_block toappeal" v-if="curShowPop == 3">
        <div class="first">{{ $t("orderdetail.t45") }}</div>
        <div class="second">
          <div class="li">
            <img class="left_icon" src="@/assets/imgs/appeal/msg.png" alt="" />
            <div class="right_text">
              {{ $t("orderdetail.t46") }}
            </div>
          </div>

          <div class="li">
            <img
              class="left_icon"
              src="@/assets/imgs/appeal/phone.png"
              alt=""
            />
            <div class="right_text">
              {{ $t("orderdetail.t47") }}
            </div>
          </div>

          <div class="li">
            <img class="left_icon" src="@/assets/imgs/appeal/kefu.png" alt="" />
            <div class="right_text">
              {{ $t("orderdetail.t48") }}
            </div>
          </div>
        </div>
        <div class="btn_wrap">
          <div class="btn cancle_btn" @click.stop="isShowOrderPop = false">
            {{ $t("orderdetail.t49") }}
          </div>
          <div class="btn confirm_btn" @click.stop="confirmAppeal()">
            {{ $t("orderdetail.t50") }}
          </div>
        </div>
      </div>
      <!-- 提交申诉弹窗 -->
      <div class="mask_card_block submitappeal" v-if="curShowPop == 4">
        <div class="first">
          <div class="li">
            <div class="dian"></div>
            <div class="text">
              {{ $t("orderdetail.t51") }}
            </div>
          </div>

          <div class="li">
            <div class="dian"></div>
            <div class="text">
              {{ $t("orderdetail.t52") }}
            </div>
          </div>

          <div class="li">
            <div class="dian"></div>
            <div class="text">
              {{ $t("orderdetail.t53") }}
            </div>
          </div>
        </div>
        <div class="second">
          <div class="top_block">
            <div class="tit">
              <div class="dian"></div>
              <div class="text">{{ $t("orderdetail.t54") }}</div>
            </div>
            <el-select
              v-model="appealValue"
              popper-class="appeal_select"
              :placeholder="$t('orderdetail.t55')"
            >
              <el-option
                v-for="item in appealOptions"
                :key="item.label"
                :label="item.label"
                :value="item.type"
              >
              </el-option>
            </el-select>
          </div>
          <div class="bottom_block">
            <div class="tit">
              {{ $t("orderdetail.t56") }}（<span
                v-if="Number(appealValue) != 5"
                >{{ $t("orderdetail.t57") }}</span
              ><span
                v-if="Number(appealValue) == 5 && appealParams.remark == ''"
                style="color: #e45555"
                >*</span
              >）
            </div>
            <textarea
              class="appeal_input"
              name=""
              id=""
              cols="30"
              rows="10"
              v-model.trim="appealParams.remark"
              @input="remarkInput()"
              :placeholder="$t('orderdetail.t59')"
            ></textarea>
            <div class="text_number">{{ appealParams.remark.length }}/100</div>
          </div>
        </div>

        <div class="three first">
          <div class="li">
            <div class="dian"></div>
            <div class="text">
              {{ $t("orderdetail.t60") }}
            </div>
          </div>
        </div>

        <div class="btn_wrap">
          <div class="foure confirm_btn btn" @click.stop="submitAppeal()">
            {{ $t("orderdetail.t61") }}
          </div>
        </div>
      </div>

      <!-- 取消申诉确认框 -->
      <div class="mask_card_block confirm_cancel_appeal" v-if="curShowPop == 5">
        <div class="first">{{ $t("orderdetail.t62") }}</div>
        <div class="second">
          <div class="desc">
            {{ $t("orderdetail.t63") }}
          </div>
        </div>

        <div class="btn_wrap">
          <div class="foure btn" @click.stop="confirmCancelAppeal()">
            {{ $t("orderdetail.t40") }}
          </div>
        </div>
      </div>
    </el-dialog>

    <!-- 取消申诉确认框 -->
    <!-- <el-dialog
      title="确认取消申诉"
      :visible.sync="showcancelAppealMask"
      @closed="clickCancelOrder = false"
      custom-class="trade_mask_card trade"
      width="418px"
      center
    >

    </el-dialog> -->
  </div>
</template>

<script>
import md5 from "md5";
import myUtils from "@/lib/utils/myutils.js";
export default {
  props: {
    leftIcon: {
      type: String,
      default: ""
    },
    iconUrl: {
      type: String,
      default: ""
    },
    isMerchant: {
      type: Boolean,
      default: false
    },
    orderData: {
      type: Object,
      default: () => {
        return {};
      }
    },
    //买家付款倒计时
    payDownTime: {
      type: [Number, String],
      default: 0
    },
    passDownTime: {
      type: [Number, String],
      default: 0
    }
  },
  components: {
    TipStext: () => {
      return import("@/components/currency/quicktrade/tipsText.vue");
    },
    ImChart: () => {
      return import("@/components/im/im.vue");
    }
  },
  // props:{
  //   isCreatePrder:{
  //     type:Boolean,
  //     default:false
  //   }
  // },
  data() {
    return {
      showPayPass: false,
      // isPass: false, //是否已放行
      //订单状态
      //1.待收款，2.已收款-可放行，3.已付款已放行-可申诉，4.申诉中，5.取消申诉中，6.已完成，7，已取消
      tradeBtnStatus: 1,
      // orderStatus:0,//订单状态
      // releaseTime:,
      tradeTimeDown: 300, //放行倒计时
      //  appealStartDown:false,//放行-申诉倒计时是否结束

      payTimeDown: 900, //15分钟付款倒计时

      isShowQrPoP: false, //二维码弹窗
      curShowQr: {}, //当前显示的二维码

      isShowOrderPop: false, //订单弹窗
      //1.确认放行,2.延长时间,3.发起申诉,4.提交申诉,5.取消申诉,6取消交易
      curShowPop: 0, //当前显示的弹窗

      // isShowOrderPop: false, //订单确认框
      // showcancelAppealMask: false, //确认取消申诉弹窗
      tadeMaskTit: this.$t("orderdetail.t64"),
      // clickCancelOrder: false,

      curTradePay: 0, //确认转账付款方式

      isPayCheck: false, //取消订单弹窗check

      // isConfirmPayIn: false, //确认收款check

      //   tradeMaskStatus: 1, //根据状态显示不同确认框

      payTimer: null, //付款定时器

      // 申诉弹窗下拉--------------
      appealOptions: [
        { type: 1, label: this.$t("orderdetail.t65") },
        // {
        //   label: this.$t("orderdetail.t66"),
        // },
        { type: 2, label: this.$t("orderdetail.t67") },
        { type: 3, label: this.$t("orderdetail.t68") },
        { type: 4, label: this.$t("orderdetail.t98") },
        { type: 5, label: this.$t("orderdetail.t69") }
      ],
      appealValue: "",

      // 申诉弹窗下拉---end--------

      // 放行参数
      releaseParams: {
        jyPassword: "",
        orderSn: "",
        payId: "",
        reConfirm: false
      },
      // 申诉参数
      appealParams: {
        orderSn: "",
        remark: ""
      }
    };
  },

  filters: {
    // filAppealType(value) {
    //   let type = Number(value);
    //   if (type == 1) {
    //     return this.$t("orderdetail.t65");
    //   } else if (type == 2) {
    //     return this.$t("orderdetail.t67");
    //   } else if (type == 3) {
    //     return this.$t("orderdetail.t68");
    //   } else if (type == 4) {
    //     return this.$t("orderdetail.t98");
    //   } else if (type == 5) {
    //     return this.$t("orderdetail.t69");
    //   } else {
    //     return value;
    //   }
    // },

    filTime(value) {
      var m = Math.floor(value / 60);
      var s = value % 60;
      if (m < 10) {
        m = "0" + m;
      }
      if (s < 10) {
        s = "0" + s;
      }
      return m + ":" + s;
    }
  },
  computed: {
    appealTypeText() {
      let type = Number(this.orderData.appealType);
      // if (type == 1) {
      //   return this.$t("orderdetail.t65");
      // }
      if (type == 1) {
        if (this.orderData.type == 1) {
          return this.$t("orderdetail.t66");
        }
        if (this.orderData.type != 1) {
          return this.$t("orderdetail.t65");
        }
      } else if (type == 2) {
        return this.$t("orderdetail.t67");
      } else if (type == 3) {
        return this.$t("orderdetail.t68");
      } else if (type == 4) {
        return this.$t("orderdetail.t98");
      } else if (type == 5) {
        return this.$t("orderdetail.t69");
      } else {
        return this.orderData.appealType;
      }
    }
  },
  watch: {
    isShowOrderPop(value) {
      if (!value) {
        this.releaseParams.jyPassword = "";
        this.appealValue = "";
      }
    }
  },
  created() {},
  methods: {
    // 申诉描述
    remarkInput() {
      if (this.appealParams.remark.length > 100) {
        this.appealParams.remark = this.appealParams.remark.slice(0, 100);
      }
    },
    // 复制账号
    copyAccount(value) {
      const copyMsg = myUtils.h5Copy(value);
      this.$message({
        type: copyMsg == 1 ? "success" : "error",
        message:
          copyMsg == 1 ? this.$t("orderdetail.t70") : this.$t("orderdetail.t71")
      });
    },
    //显示支付二维码pop
    showQr(item) {
      this.isShowQrPoP = true;
      this.curShowQr = item;
    },
    // 付款倒计时
    startPayTimer() {
      if (this.payTimer) {
        clearInterval(this.payTimer);
        this.payTimer = null;
      }
      this.payTimer = setInterval(() => {
        if (this.payTimeDown > 0) {
          this.payTimeDown--;
        } else {
          clearInterval(this.payTimer);
          this.payTimer = null;
        }
      }, 1000);
    },
    showPassPop(value) {
      this.tadeMaskTit = this.$t("orderdetail.t94");
      this.curShowPop = 1;
      this.isShowOrderPop = true;
      //   this.tradeMaskStatus = 1
      // this.tradeBtnStatus = 1
    },
    // 确定放行-
    confirmPass: myUtils.throttle(function() {
      this.confirmPassFunc();
    }),
    confirmPassFunc() {
      this.releaseParams.orderSn = this.orderData.orderSn;
      this.releaseParams.payId = this.orderData.payinfo[0].pmId;

      if (!this.releaseParams.jyPassword) {
        this.$message.warning(this.$t("orderdetail.t95"));
        return;
      }

      if (!this.releaseParams.reConfirm) {
        this.$message.warning(this.$t("orderdetail.t96"));
        return;
      }

      this.getOrderRelease();
    },

    // 订单放行
    getOrderRelease() {
      var that = this;
      var sendParams = {};

      for (const key in this.releaseParams) {
        sendParams[key] = this.releaseParams[key];
      }
      sendParams.jyPassword = md5(sendParams.jyPassword);
      that.$Server
        .post("/pass/order/release", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            //重新获取订单状态
            this.isShowOrderPop = false;
            this.curShowPop = 0;
            that.$message.success(res.data.message);
            this.$emit("reGetORderDetail", this.orderData.orderSn);
            // this.tradeBtnStatus = 3;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          console.log("-----出售单err----", err);
        });
    },

    // 订单申诉
    orderAppealFace() {
      var that = this;
      var sendParams = {};
      // this.appealParams.orderSn = this.orderData.orderSn;
      sendParams.orderSn = this.orderData.orderSn;
      sendParams.remark = this.appealParams.remark;
      if (!this.appealValue) {
        that.$message.warning(
          this.$t("orderdetail.t55") + this.$t("orderdetail.t54")
        );
        return;
      }
      if (Number(this.appealValue) == 5 && this.appealParams.remark == "") {
        that.$message.warning(that.$t("orderdetail.t72"));
        return;
      }

      if (this.appealValue) {
        sendParams.type = this.appealValue;
      }
      if (sendParams.remark == "" && Number(this.appealValue) != 5) {
        this.appealOptions.forEach(ele => {
          if (Number(ele.type) == Number(this.appealValue)) {
            sendParams.remark = ele.label;
          }
        });
      }

      that.$Server
        .post("/pass/order/appeal", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            that.curShowPop = 0;
            that.isShowOrderPop = false;
            that.$message.success(res.data.message);
            // that.tradeBtnStatus = 4;
            this.appealParams.remark = "";
            this.appealValue = "";
            //重新获取订单状态
            that.$emit("reGetORderDetail", that.orderData.orderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          console.log("-----出售单err----", err);
        });
    },
    // 取消订单申诉
    cancelAppealFace() {
      var that = this;
      var curOrderSn = this.orderData.orderSn;

      that.$Server
        .post("/pass/order/cancelAppeal", { orderSn: curOrderSn })
        .then(res => {
          if (res.data.code == 0) {
            // var resData = res && res.data && res.data.data ? res.data.data : {};

            // this.tradeBtnStatus = 3;
            that.isShowOrderPop = false;
            that.curShowPop = 0;
            that.$message.success(res.data.message);
            //重新获取订单状态
            that.$emit("reGetORderDetail", that.orderData.orderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          console.log("-----出售单err----", err);
        });
    },

    // 延长付款时间 2
    delayPayTime() {
      this.tadeMaskTit = this.$t("orderdetail.t74");
      this.curShowPop = 2;
      this.isShowOrderPop = true;
    },
    // 确认延迟
    confirmDelay() {
      this.isShowOrderPop = false;
      this.curShowPop = 0;
    },

    // 申诉 3
    toAppeal() {
      this.tadeMaskTit = this.$t("orderdetail.t77");
      this.curShowPop = 3;
      this.isShowOrderPop = true;
    },
    // 确认继续申诉
    confirmAppeal() {
      this.tadeMaskTit = this.$t("orderdetail.t77");
      this.curShowPop = 4;
      this.isShowOrderPop = true;
    },
    // 提交申诉
    submitAppeal: myUtils.throttle(function() {
      this.orderAppealFace();
    }),

    // 取消申诉
    cancelAppeal() {
      this.tadeMaskTit = this.$t("orderdetail.t78");
      this.curShowPop = 5;
      this.isShowOrderPop = true;
    },
    // 确认取消申诉
    confirmCancelAppeal: myUtils.throttle(function() {
      this.cancelAppealFace();
    })
  }
};
</script>
<style lang="less" scoped>
.sell_detail_container {
  height: 908px;
  margin: 30px 0 76px;
  display: flex;
  justify-content: space-between;
  .left_block {
    width: 60%;
    padding: 17px 24px;
    background: #F6F8FB;
    border-radius: 8px;
    .click_text {
      cursor: pointer;
    }
    .top_section {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      .tit {
        width: 100%;
        margin-bottom: 24px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .left {
          display: flex;
          align-items: center;
          img {
            margin-right: 6px;
            width: 24px;
            height: 24px;
          }
          .bgc {
            margin-right: 6px;
            width: 24px;
            height: 24px;
            border-radius: 50%;
            background-color: #eef7fe;
          }
          span {
            font-size: 16px;
            font-weight: bold;
            color: rgba(0,0,0,0.85);
            line-height: 19px;
          }
        }
        .right {
          font-size: 14px;
          font-weight: 400;
          color: rgba(0,0,0,0.45);
          line-height: 17px;
          .click-text {
            cursor: pointer;
          }
        }
      }
      .center_box {
        width: 100%;
        box-sizing: border-box;
        .top_wrap{
          display: flex;
          justify-content: space-between;
          padding-bottom: 24px;
          margin-bottom: 16px;
          border-bottom: 1px solid rgba(0,0,0,0.06);
          .top {
            width: 100%;
            display: flex;
          }
          .right{
            margin-right: 0 !important;
            width: auto !important;
            .name {
              white-space: nowrap;
            }
          }
          .asset_col {
            margin-right: 47px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            .name {
              font-size: 14px;
              font-weight: 400;
              color: rgba(0,0,0,0.45);
              line-height: 17px;
              margin-bottom: 8px;
            }
            .num {
              font-size: 14px;
              font-weight: bold;
              color: rgba(0,0,0,0.85);
              line-height: 17px;
              &.green {
                font-size: 20px;
              }
            }
          }
        }
        .center {
          width: 100%;
          .first {
            width: 100%;
            display: flex;
            align-items: center;
            margin-bottom: 16px;
            span {
              font-size: 14px;
              font-family: DIN-Regular, DIN;
              font-weight: 400;
              color: rgba(0,0,0,0.45);
              line-height: 17px;
            }
            /* .line {
              flex: 1;
              margin-left: 4px;
              height: 1px;
              background: #f1f1f1;
              border-radius: 1px;
            } */
          }
          .second {
            margin: 18px 0 20px;
            padding: 0 8px;
            box-sizing: border-box;
            width: 100%;
            height: 30px;
            background: #fff7ee;
            border-radius: 6px;
            border: 1px solid #ffcb9b;
            display: flex;
            align-items: center;
            img {
              margin-right: 8px;
              width: 16px;
              height: 16px;
            }
            .text {
              font-size: 10px;

              font-weight: 500;
              color: #333333;
            }
          }
        }
        .bottom {
          width: 100%;
          &.cancel {
            height: 219px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            img {
              margin-bottom: 16px;
              width: 80px;
              height: 80px;
            }
            .text {
              font-size: 16px;
              font-weight: normal;
              color: rgba(0,0,0,0.85);
              line-height: 24px;
              margin-bottom: 4px;
            }
            .text2{
              font-size: 14px;
              font-weight: 400;
              color: rgba(0,0,0,0.45);
              line-height: 18px;
            }
          }
          .pay_li+.pay_li{
            margin-top: 16px;
          }
          .pay_li {
            &:last-child {
              margin-bottom: 16px;
            }
            width: 100%;
            display: flex;
            flex-direction: column;
            .top{
              margin-bottom: 16px;
            }
            .bottom {
              background: rgba(0,0,0,0.02);
              border-radius: 8px;
              padding: 15px 16px;
              .bottom_top{
                display: flex;
                align-items: center;
                margin-bottom: 8px;
              }
            }
            .bg_block {
              width: 115px;
              height: 32px;
              background: #222533;
              border-radius: 16px;
              margin-right: 28px;
              box-sizing: border-box;
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .pay_icon {
              width: 16px;
              height: 16px;
              margin-right: 4px;
              &.card {
                height: 16px;
              }
            }
            .pay_name {
              font-size: 14px;
              font-weight: 400;
              color: #FFFFFF;
              line-height: 22px;
              /* &.card {
                color:var(--font-primary-color);
              }
              &.zfb {
                color: #06b4fd;
              }
              &.wx {
                color: #09bb07;
              } */
            }
            .user_name {
              font-size: 14px;
              font-weight: 400;
              color: rgba(0,0,0,0.85);
              line-height: 18px;
              margin-right: 16px;
              .pay_account_tool {
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 2;
                overflow: hidden;
              }
            }
            .pay_bank {
              font-size: 14px;
              font-weight: 400;
              color: rgba(0,0,0,0.85);
              line-height: 18px;
            }
            .pay_account {
              font-size: 16px;
              font-weight: 500;
              color: rgba(0,0,0,0.85);
              line-height: 24px;
              .pay_account_tool {
                // display: inline-block;
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 2;
                overflow: hidden;
              }
            }
            .click_text {
              cursor: pointer;
            }
            .pay_qr {
              margin-left: 10px;
              width: 14px;
              height: 14px;
              cursor: pointer;
            }
          }
        }
      }
      .bottom_box {
        width: 100%;
        padding: 16px 0;
        box-sizing: border-box;
        /* background: rgba(0,0,0,0.02); */
        /* border-radius: 8px; */
        border-bottom: 1px solid rgba(0, 0, 0, 0.06);
        .top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          .left_row {
            .first {
              display: flex;
              align-items: center;
              .text {
                max-width: 220px;
                word-wrap: break-word;
                margin-right: 20px;
                font-size: 14px;

                font-weight: 500;
                color: #666666;
                &.two {
                  margin-right: 4px;
                }
              }
              .pay_down {
                padding: 0 15px;
                height: 20px;
                line-height: 20px;
                background: #ffffff;
                border-radius: 4px;
                border: 1px solid #fb9d48;
                font-size: 14px;
                font-family: PingFangSC-Semibold, PingFang SC;
                font-weight: 600;
                color: #fb9d48;
              }
              .margin-right {
                margin-right: 14px;
              }
              .appeal_icon {
                margin-right: 14px;
                width: 36px;
                height: 36px;
              }
            }
            .second {
              margin-top: 8px;
              font-size: 20px;
              font-weight: 500;
              color: var(--font-primary-color);
              line-height: 20px;
            }
          }
          .right{
            display: flex;
          }
          .right_row {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 214px;
            height: 40px;
            background: #14B298;
            border-radius: 20px;
            font-size: 14px;
            font-family: DIN-Regular, DIN;
            font-weight: 400;
            color: #FFFFFF;
            line-height: 22px;
            cursor: pointer;
            &.grey {
              background-color: #b9b9b9;
            }
          }
          .right_text{
            display: flex;
            .btn, a{
              display: flex;
              align-items: center;
              height: 40px;
              padding: 0 16px;
              background: rgba(0,0,0,0.04);
              border-radius: 20px;
              font-size: 14px;
              font-weight: 400;
              color: rgba(0,0,0,0.85);
              line-height: 22px;
              margin-right: 8px;
              cursor: pointer;
            }
          }
        }
        .bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          .left_text {
            font-size: 12px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            color: #666666;
            margin-top: 20px;
          }
          .right_text {
            display: flex;
            align-items: center;
            .btn {
              margin-left: 20px;
              font-size: 12px;

              font-weight: 500;
              color:var(--font-primary-color);
              cursor: pointer;
            }
          }
        }
      }
    }
  }
  .right_block {
    width: 35%;
    background: #FFFFFF;
    box-shadow: 0px 4px 32px 4px rgba(0,0,0,0.03), 0px 1px 20px 0px rgba(0,0,0,0.05);
    border-radius: 8px;
    height: 100%;
    overflow: hidden;
  }
}
.qr_mask_card {
  border-radius: 12px;
  .mask_card_block {
    // padding: 20px 0;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    // &.blue {
    //   background-color: #1578ff;
    // }
    // &.green {
    //   background-color: #46ad72;
    // }
    img {
      width: 80%;
      height: auto;
    }
  }
}
.trade_mask_card {
  border-radius: 12px;
  &.trade {
    .el-dialog__body {
      padding-top: 0;
    }
  }

  .el-dialog__header {
    .el-dialog__title {
      font-size: 18px;
      font-family: PingFangSC-Semibold, PingFang SC;
      font-weight: 600;
      color: #333333;
    }
  }
  .mask_card_block {
    width: 100%;
    background-color: #ffffff;
    &.confirm_pass {
      width: 100%;
      .first {
        margin-top: 12px;
        margin-bottom: 24px;
        font-size: 12px;

        font-weight: 500;
        color: #666666;
      }
      .second {
        display: flex;
        align-items: center;

        .xin {
          margin-right: 7px;
          color: #d54343;
          font-size: 12px;
        }
        .text {
          font-size: 12px;

          font-weight: 500;
          color: #666666;
        }
      }
      .three {
        margin: 8px 0 22px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        height: 32px;
        border-radius: 6px;
        border: 1px solid #f1f1f1;
        input {
          padding: 0 14px;
          box-sizing: border-box;
          flex: 1;
          border: none;
          outline: none;
          font-size: 12px;

          font-weight: 500;
          color: #999999;
        }
        .eye {
          margin-right: 14px;
          color: #b2c9db;
          cursor: pointer;
        }
      }
      .foure {
        display: flex;
        align-items: center;
        .check_box {
          margin-right: 10px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 1px solid #b2c9db;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          .child {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background-color: #fff;
          }
          &.active {
            border-color: #46ad72;
            .child {
              background-color: #46ad72;
            }
          }
        }
        .text {
          font-size: 12px;

          font-weight: 500;
          color: #999999;
        }
      }
      .five {
        margin-top: 40px;
        width: 100%;
        height: 40px;
        background: var( --background-primary-color);
        border-radius: 6px;
        color: #ffffff;
        text-align: center;
        line-height: 40px;
        cursor: pointer;
      }
    }
    // &.totrade {
    //   .time_row {
    //     width: 100%;
    //     display: flex;
    //     justify-content: center;
    //     align-items: center;
    //     .time_icon {
    //       width: 16px;
    //       height: 16px;
    //     }
    //     .pay_timedown {
    //       font-size: 16px;
    //
    //       font-weight: 500;
    //       color: #fb9d48;
    //     }
    //   }
    //   .first {
    //     .asset_col {
    //       margin-right: 47px;
    //       display: flex;
    //       flex-direction: column;
    //       justify-content: center;
    //       .name {
    //         font-size: 12px;
    //
    //         font-weight: 500;
    //         color: #999999;
    //       }
    //       .num {
    //         margin-top: 4px;
    //         font-size: 14px;
    //         font-family: PingFangSC-Semibold, PingFang SC;
    //         font-weight: 600;
    //         color: #333333;
    //         &.green {
    //           color: #46ad72;
    //         }
    //       }
    //     }
    //   }
    //   .second {
    //     margin-top: 30px;
    //     width: 100%;

    //     .first {
    //       width: 100%;
    //       display: flex;
    //       align-items: center;

    //       span {
    //         font-size: 12px;
    //
    //         font-weight: 500;
    //         color: #999999;
    //       }
    //       .line {
    //         flex: 1;
    //         margin-left: 4px;
    //         height: 1px;
    //         background: #f1f1f1;
    //         border-radius: 1px;
    //       }
    //     }
    //   }
    //   .three {
    //     margin-top: 28px;

    //     .li {
    //       margin-bottom: 18px;
    //       height: 40px;
    //       background: #f6fbff;
    //       border-radius: 6px;
    //       &:last-child {
    //         margin-bottom: 32px;
    //       }
    //       width: 100%;
    //       display: flex;
    //       align-items: center;
    //       .bg_block {
    //         margin-right: 20px;
    //         width: 82px;

    //         padding: 0 8px;
    //         box-sizing: border-box;
    //         display: flex;
    //         align-items: center;
    //         justify-content: space-between;
    //         height: 30px;
    //         //   background: #f6fbff;
    //         //   border-radius: 6px;
    //       }
    //       // .pay_icon {
    //       //   //   margin-right: 14px;
    //       //   width: 22px;
    //       //   height: 22px;
    //       //   &.card {
    //       //     height: 16px;
    //       //   }
    //       // }
    //       .check_box {
    //         width: 12px;
    //         height: 12px;
    //         border-radius: 50%;
    //         border: 1px solid #b2c9db;
    //         &.active {
    //           border-color: #46ad72;
    //           // background-color: #46ad72;
    //           // background-color: rgba($color: #46ad72, $alpha: 0.5);
    //           // background-color: rgba(70,173,114, 0.5);
    //         }
    //       }
    //       .pay_name {
    //         //   width: 72px;
    //         font-size: 12px;
    //
    //         font-weight: 500;
    //         //   color:var(--font-primary-color);
    //         &.card {
    //           color:var(--font-primary-color);
    //         }
    //         &.zfb {
    //           color: #06b4fd;
    //         }
    //         &.wx {
    //           color: #09bb07;
    //         }
    //       }
    //       // .user_name {
    //       //   width: 64px;
    //       //   font-size: 12px;
    //       //
    //       //   font-weight: 500;
    //       //   color: #666666;
    //       // }
    //       .pay_bank {
    //         width: 100px;
    //         height: 14px;
    //         font-size: 12px;
    //
    //         font-weight: 500;
    //         color: #666666;
    //       }
    //       .pay_account {
    //         flex: 1;
    //         font-size: 12px;
    //
    //         font-weight: 500;
    //         color: #666666;
    //       }
    //       // .pay_qr {
    //       //   width: 14px;
    //       //   height: 14px;
    //       // }
    //     }
    //   }
    //   .foure {
    //     width: 370px;
    //     height: 40px;
    //     line-height: 40px;
    //     text-align: center;

    //     background: var( --background-primary-color);
    //     border-radius: 6px;
    //     font-size: 14px;
    //
    //     font-weight: 500;
    //     color: #ffffff;
    //   }
    // }
    // &.totrade.delay_paytime {
    //   .time_row {
    //     .time_icon {
    //       width: 16px;
    //       height: 16px;
    //     }
    //     .pay_timedown {
    //       color:var(--font-primary-color);
    //     }
    //   }
    //   .first {
    //     margin-top: 40px;
    //   }
    //   .second {
    //     margin-bottom: 28px;
    //   }
    // }
    // &.canceltrade {
    //   width: 100%;
    //   .first {
    //     margin: 15px 0 30px;
    //     font-size: 14px;
    //     font-family: PingFangSC-Semibold, PingFang SC;
    //     font-weight: 600;
    //   }
    //   .second {
    //     font-size: 14px;
    //     font-family: PingFangSC-Semibold, PingFang SC;
    //     font-weight: 600;
    //     color: #999999;
    //     line-height: 20px;
    //   }
    //   .three {
    //     margin: 34px 0 18px;
    //     display: flex;
    //     align-items: center;
    //     .check_box {
    //       margin-right: 4px;
    //       width: 12px;
    //       height: 12px;
    //       border-radius: 50%;
    //       border: 1px solid #b2c9db;
    //       &.active {
    //         border-color: #46ad72;
    //         // background-color: rgba($color: #46ad72, $alpha: 0.5);
    //         background-color: rgba(70, 173, 114, 0.5);
    //       }
    //     }
    //     .text {
    //       font-size: 14px;
    //
    //       font-weight: 500;
    //       color: #999999;
    //     }
    //   }
    //   .foure {
    //     width: 370px;
    //     height: 40px;
    //     line-height: 40px;
    //     text-align: center;

    //     background: var( --background-primary-color);
    //     border-radius: 6px;
    //     font-size: 14px;
    //
    //     font-weight: 500;
    //     color: #ffffff;
    //   }
    // }
    &.toappeal {
      .first {
        margin-top: 4px;
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #666666;
      }
      .second {
        margin-top: 30px;
        width: 100%;
        .li {
          margin-bottom: 26px;
          width: 100%;
          padding: 0 18px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          height: 60px;
          background: #f6fbff;
          border-radius: 6px;
          &:last-child {
            margin-bottom: 0;
          }
          .left_icon {
            margin-right: 14px;
            width: 24px;
            height: 24px;
          }
          .right_text {
            font-size: 12px;
            line-height: 20px;

            font-weight: 500;
            color: #666666;
          }
        }
      }
      .three {
        margin-top: 26px;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .btn {
          width: 140px;
          height: 40px;
          // background: #B9B9B9;
          border-radius: 6px;
          color: #fff;
          line-height: 40px;
          text-align: center;
          cursor: pointer;
        }
        .cancle_btn {
          background: #b9b9b9;
        }
        .confirm_btn {
          background: var( --background-primary-color);
        }
      }
    }
    &.submitappeal {
      .first {
        .li {
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          .dian {
            margin-right: 8px;
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background: var( --background-primary-color);
          }
          .text {
            flex: 1;
            font-size: 14px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            color: #666666;
          }
        }
      }
      .second {
        .top_block {
          margin: 36px 0 14px;
          .tit {
            margin-bottom: 8px;
            display: flex;
            align-items: center;
            .dian {
              margin-right: 8px;
              width: 4px;
              height: 4px;
              border-radius: 50%;
              background: var( --background-primary-color);
            }
            .text {
              font-size: 12px;

              font-weight: 500;
              color: #666666;
            }
          }

          .el-select {
            width: 100%;
            height: 32px;
            border-color: #f1f1f1;
          }
        }
        .bottom_block {
          .tit {
            margin-bottom: 14px;
            font-size: 12px;

            font-weight: 500;
            color: #666666;
          }
          .appeal_input {
            padding: 6px 14px;
            box-sizing: border-box;
            resize: none;
            outline: none;
            width: 100%;
            height: 78px;
            border-radius: 6px;
            border: 1px solid #f1f1f1;
            font-size: 12px;

            font-weight: 500;
            color: #999999;
          }
          .text_number {
            width: 100%;
            font-size: 12px;

            font-weight: 500;
            color: #999999;
            text-align: right;
          }
        }
      }
      .three {
        margin: 30px 0 22px;
      }
      .foure {
        width: 100%;
        height: 40px;
        background: var( --background-primary-color);
        border-radius: 6px;
        color: #fff;
        text-align: center;
        line-height: 40px;
        cursor: pointer;
      }
    }
    &.confirm_cancel_appeal {
      width: 100%;
      .first {
        margin: 15px 0 30px;
        font-size: 14px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
      }
      .second {
        font-size: 14px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: #999999;
        line-height: 20px;
      }

      .foure {
        margin-top: 64px;
        width: 370px;
        height: 40px;
        line-height: 40px;
        text-align: center;
        cursor: pointer;
        background: var( --background-primary-color);
        border-radius: 6px;
        font-size: 14px;

        font-weight: 500;
        color: #ffffff;
      }
    }
  }
}
/deep/ .el-dialog {
  .el-dialog__header{
    border-bottom: 1px solid rgba(0,0,0,0.06);
  }
  .el-dialog__body{
    padding-bottom: 0;
  }
  .mask_card_block{
    .btn_wrap{
      width: 100%;
      margin: 0 -25px;
      padding: 10px 25px;
      display: flex;
      justify-content: flex-end;
      border-top: 1px solid rgba(0,0,0,0.06);
      margin-top: 16px;
      .btn{
        width: auto;
        height: 32px;
        background: var(--background-primary-color);
        border-radius: 16px;
        padding: 0 21px;
        display: flex;
        align-items: center;
        font-size: 14px;
        font-weight: 400;
        color: #FFFFFF;
        line-height: 22px;
        &.cancle_btn{
          background: rgba(0,0,0,0.04);
          color: rgba(0,0,0,0.85);
        }
      }
      .btn+.btn{
        margin-left: 16px;
      }
    }
  }
}
</style>
