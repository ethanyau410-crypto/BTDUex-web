<template>
  <!-- 待付款页面 -->
  <div class="buy_detail_container">
    <div class="left_block">
      <!-- 待付款模块 -->
      <div class="top_section">
        <div class="tit">
          <div class="left">
            <!-- <img  v-if="!orderData.iconUrl" class="bgc" alt="" /> -->
            <div v-if="!iconUrl" class="img bgc"></div>
            <img v-if="iconUrl" :src="iconUrl" alt="" />
            <span>{{ $t("orderdetail.t1") }}{{ orderData.coinUnit }}</span>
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
          </div>
        </div>

        <div class="center_box">
          <div class="top_wrap">
            <div class="top">
              <div class="asset_col">
                <div class="name">{{ $t("orderdetail.t3") }}</div>
                <div class="num green">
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
              <div class="name">{{ $t("orderdetail.t99")}}</div>
              <span class="num">{{
                payDownTime | filTime
              }}</span>
            </div>
            <div class="right asset_col" v-else-if="orderData.status == 2 &&passDownTime">
              <div class="name">{{ $t("orderdetail.t12") }}</div>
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
            <div class="second" v-if="orderData.status != 0">
              <!-- <img src="@/assets/imgs/currency/tip.png" alt="" /> -->
              <div class="text">
                {{ $t("orderdetail.t7") }}{{ gloablUserInfo.realName
                }}{{ $t("orderdetail.t8") }}
              </div>
            </div>
          </div>
          <div class="bottom" v-if="orderData.status != 0">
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

                <!-- <img
                  v-if="item.pmId != 1"
                  class="pay_qr"
                  :src="item.pay_qr"
                  alt=""
                  @click.stop="showQr(item)"
                /> -->

                <img
                  v-if="item.pmId == 2 && item.qrCode"
                  class="pay_qr"
                  src="@/assets/imgs/currency/zfb_qr.png"
                  alt=""
                  @click.stop="showQr(item)"
                />

                <img
                  v-if="item.pmId == 3 && item.qrCode"
                  class="pay_qr"
                  src="@/assets/imgs/currency/wx_qr.png"
                  alt=""
                  @click.stop="showQr(item)"
                />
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
          <div class="bottom cancel" v-if="orderData.status == 0">
            <img src="@/assets/imgs/currency/eyes_close.png" alt="" />
            <div class="text">{{ $t("orderdetail.t10") }}</div>
            <div class="text2">{{ $t("orderdetail.t31") }}</div>
          </div>
        </div>
        <div class="bottom_box">
          <div class="top">
            <!-- 待付款 -->
            <div class="left_row" v-if="orderData.status == 1">
              <div class="first">
                <span class="text">{{ $t("orderdetail.t11") }}</span
                >
                <!-- <span class="pay_down" v-if="payDownTime">{{
                  payDownTime | filTime
                }}</span> -->
              </div>
              <div class="second">
                {{ orderData.money }} {{ orderData.fiat }}
              </div>
            </div>
            <!-- 已付款状态 -->
            <!-- <div class="left_row" v-if="orderData.status == 2">
              <div class="first">
                <span class="text two">{{ $t("orderdetail.t12") }}</span>
                <span class="margin_right pay_down" v-if="passDownTime">{{
                  passDownTime | filTime
                }}</span>
              </div>
            </div> -->

            <!-- 申诉状态 -->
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
            <div class="left_text" v-if="orderData.status == 2 && passDownTime">
              {{ $t("orderdetail.t21") }}{{ orderData.coinUnit }}
              {{ $t("orderdetail.t79") }}
            </div>

            <div
              class="left_text"
              v-if="orderData.status == 2 && !passDownTime"
            >
              {{ $t("orderdetail.t97") }}
            </div>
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
              ({{ orderData.otherSide }}) {{ $t("orderdetail.t25") }}：{{
                appealTypeText
              }},{{ $t("orderdetail.t54") }}:{{ orderData.reason }}，{{
                $t("orderdetail.t87")
              }}
            </div>

            <div class="left_text" v-if="orderData.status == 3">
              {{ orderData.coinUnit }}
            </div>

            <div class="right">
              <div class="right_text">
                <div
                  class="btn"
                  v-if="orderData.status == 1"
                  @click.stop="cancelOrder()"
                >
                  {{ $t("orderdetail.t33") }}
                </div>
                <div
                  class="btn"
                  v-if="orderData.status == 1"
                  @click.stop="delayPayTime()"
                >
                  {{ $t("orderdetail.t32") }}
                </div>
              </div>
              <div class="left_text" v-if="orderData.status == 3">
                {{ orderData.coinUnit }} {{ $t("orderdetail.t26")
                }}<router-link
                  :to="{ path: '/userasset', query: { type: 2 } }"
                >
                  {{ $t("orderdetail.t27") }}
                </router-link>
                {{ $t("orderdetail.t28") }}
                <router-link
                  :to="{ path: '/userasset', query: { isTrade: 'fb_bb' } }"
                >
                  {{ $t("orderdetail.t29") }}
                </router-link >
                <!-- ， {{ $t("orderdetail.t30") }} -->
              </div>
              <div
                class="right_row"
                v-if="orderData.status == 1"
                @click.stop="tradeOver(1)"
              >
                {{ $t("orderdetail.t16") }}
              </div>
              <div
                class="right_row grey"
                v-if="orderData.status == 2 && appealDownTime > 0"
              >
                {{ appealDownTime | filTime }} {{ $t("orderdetail.t17") }}
              </div>
              <div
                class="right_row"
                v-if="orderData.status == 2 && appealDownTime == 0"
                @click.stop="toAppeal()"
              >
                {{ $t("orderdetail.t18") }}
              </div>
              <!-- && orderData.appealUid == gloablUserInfo.id -->
              <div
                class="right_row"
                v-if="
                  orderData.status == 4 &&
                    orderData.appealUid == gloablUserInfo.id
                "
                @click.stop="cancelAppeal()"
              >
                {{ $t("orderdetail.t19") }}
              </div>
            </div>
          </div>
          <div class="bottom">
            <!-- <div class="left_text" v-if="orderData.status == 1">
              {{ $t("orderdetail.t20") }}
            </div> -->
            <!-- <div class="left_text" v-if="orderData.status == 2 && passDownTime">
              {{ $t("orderdetail.t21") }}{{ orderData.coinUnit }}
              {{ $t("orderdetail.t79") }}
            </div>

            <div
              class="left_text"
              v-if="orderData.status == 2 && !passDownTime"
            >
              {{ $t("orderdetail.t97") }}
            </div>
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
              ({{ orderData.otherSide }}) {{ $t("orderdetail.t25") }}：{{
                appealTypeText
              }},{{ $t("orderdetail.t54") }}:{{ orderData.reason }}，{{
                $t("orderdetail.t87")
              }}
            </div>

            <div class="left_text" v-if="orderData.status == 3">
              {{ orderData.coinUnit }} {{ $t("orderdetail.t26")
              }}<router-link
                :to="{ path: '/userasset', query: { type: 2 } }"
                style="color:var(--font-primary-color)"
              >
                {{ $t("orderdetail.t27") }}
              </router-link>
              {{ $t("orderdetail.t28") }}
              <router-link
                :to="{ path: '/userasset', query: { isTrade: 'fb_bb' } }"
                style="color:var(--font-primary-color)"
              >
                {{ $t("orderdetail.t29") }} </router-link
              >， {{ $t("orderdetail.t30") }}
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
        buyOrSell="1"
        :canAppeal="appealDownTime"
        :isMerchant="isMerchant"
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
      <!-- 转账 -->
      <div class="mask_card_block totrade" v-if="curShowPop == 1">
        <div class="time_row">
          <img class="time_icon" src="@/assets/imgs/currency/time.png" alt="" />
          <span class="pay_timedown" v-if="payDownTime">{{
            payDownTime | filTime
          }}</span>
        </div>
        <div class="first">
          <div class="asset_col">
            <div class="name">{{ $t("orderdetail.t35") }}</div>
            <div class="num green">
              {{ orderData.money }} {{ orderData.fiat }}
            </div>
          </div>
        </div>
        <div class="second">
          <div class="first">
            <span> {{ $t("orderdetail.t36") }}</span>
            <span class="line"></span>
          </div>
        </div>
        <div class="three">
          <div
            class="li"
            v-for="(item, index) in orderData.payinfo"
            :key="index"
            @click.stop="curTradePay = index"
          >
            <div class="bg_block">
              <div
                class="check_box"
                :class="{ active: curTradePay == index }"
              ></div>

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

            <div class="pay_bank" v-if="item.pmId == 1">
              {{ item.bank }}
            </div>
            <div class="pay_account">
              {{ item.account }}
            </div>
          </div>
        </div>
        <div class="btn_wrap">
          <div class="foure btn" @click.stop="confirmPay()">
            {{ $t("orderdetail.t37") }}
          </div>
        </div>
      </div>

      <!-- 延长付款时间 -->
      <div class="mask_card_block totrade delay_paytime" v-if="curShowPop == 2">
        <div class="time_row">
          <img
            class="time_icon"
            src="@/assets/imgs/currency/time_blue.png"
            alt=""
          />
          <span class="pay_timedown">{{ payDownTime | filTime }}</span>
        </div>
        <div class="first">{{ $t("orderdetail.t38") }}</div>

        <div class="second">
          {{ $t("orderdetail.t39") }}
        </div>

        <div class="btn_wrap">
          <div class="foure btn" @click.stop="confirmDelay()">
            {{ $t("orderdetail.t40") }}
          </div>
        </div>
      </div>

      <!-- 取消订单 -->
      <div class="mask_card_block canceltrade" v-if="curShowPop == 6">
        <div class="first">{{ $t("orderdetail.t41") }}</div>
        <div class="second">
          <div class="name">{{ $t("orderdetail.t42") }}：</div>
          <div class="desc">
            {{ $t("orderdetail.t43") }}
          </div>
        </div>
        <div class="three">
          <div
            class="check_box"
            :class="{ active: isPayCheck }"
            @click.stop="isPayCheck = !isPayCheck"
          ></div>
          <div class="text">{{ $t("orderdetail.t44") }}</div>
        </div>
        <div class="btn_wrap">
          <div class="foure btn" @click.stop="confirmCancelOrder()">
            {{ $t("orderdetail.t40") }}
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
            <div class="text">{{ $t("orderdetail.t52") }}</div>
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
              v-model.trim="appealParams.remark"
              @input="remarkInput()"
              cols="30"
              rows="10"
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
  </div>
</template>

<script>
import myutils from "@/lib/utils/myutils.js";
export default {
  props: {
    leftIcon: {
      type: String,
      default: ""
    },
    isMerchant: {
      type: Boolean,
      default: false
    },
    iconUrl: {
      type: String,
      default: ""
    },
    orderData: {
      type: Object,
      default: () => {
        return {};
      }
    },
    payDownTime: {
      type: [Number, String],
      default: 0
    },
    passDownTime: {
      type: [Number, String],
      default: 0
    },
    appealDownTime: {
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

  data() {
    return {
      //订单状态
      //1.待付款，2.已付款放行中-不可申诉，3.已付款放行中-可申诉，4.申诉中，5.取消申诉中，6.已完成，7，已取消
      tradeBtnStatus: 1,
      // orderStatus:0,//订单状态
      // releaseTime:,
      tradeTimeDown: 300, //放行倒计时
      //  appealStartDown:false,//放行-申诉倒计时是否结束

      payTimeDown: 900, //15分钟付款倒计时

      appealTimeDown: 300,
      appealTimer: null,

      isShowQrPoP: false, //二维码弹窗
      curShowQr: {}, //当前显示的二维码

      isShowOrderPop: false, //订单弹窗
      //1.转账确认,2.延长时间,3.发起申诉,4.提交申诉,5.取消申诉,6取消交易
      curShowPop: 0, //当前显示的弹窗

      // isShowOrderPop: false, //订单确认框
      // showcancelAppealMask: false, //确认取消申诉弹窗
      tadeMaskTit: this.$t("orderdetail.t64"),
      // clickCancelOrder: false,

      curTradePay: 0, //确认转账付款方式

      isPayCheck: false, //取消订单弹窗check
      //   tradeMaskStatus: 1, //根据状态显示不同确认框

      payTimer: null, //付款定时器

      // 申诉弹窗下拉--------------
      appealOptions: [
        // {
        //   label: this.$t("orderdetail.t65"),
        // },
        {
          type: 1,
          label: this.$t("orderdetail.t66")
        },
        { type: 2, label: this.$t("orderdetail.t67") },
        { type: 3, label: this.$t("orderdetail.t68") },
        { type: 4, label: this.$t("orderdetail.t98") },
        { type: 5, label: this.$t("orderdetail.t69") }
      ],
      appealValue: "",
      // 确认付款
      payParams: {
        payId: "",
        orderSn: ""
        // jyPassword: "w123456",
      },
      // 申诉参数
      appealParams: {
        orderSn: "",
        remark: ""
      },
      myPayMentList: []
    };
  },
  filters: {
    // filAppealType(value) {
    //   let type = Number(value);
    //    if (type == 1) {
    //     return this.$t("orderdetail.t66");
    //   }
    //   else if (type == 2) {
    //     return this.$t("orderdetail.t67");
    //   }
    //   else if (type == 3) {
    //     return this.$t("orderdetail.t68");
    //   }
    //   else if (type == 4) {
    //     return this.$t("orderdetail.t98");
    //   }
    //   else if (type == 5) {
    //     return this.$t("orderdetail.t69");
    //   }else {
    //     return value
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
  created() {
    this.getMyPayMentList();
  },

  watch: {
    isShowOrderPop(value) {
      if (!value) {
        this.isPayCheck = false;
        this.appealParams.remark = "";
        this.appealValue = "";
      }
    }
  },
  methods: {
    // 申诉描述
    remarkInput() {
      if (this.appealParams.remark.length > 100) {
        this.appealParams.remark = this.appealParams.remark.slice(0, 100);
      }
    },
    // 复制账号
    copyAccount(value) {
      const copyMsg = myutils.h5Copy(value);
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

    // 获取我的支付方式
    getMyPayMentList() {
      var that = this;
      that.$Server
        .post("/ucenter/web/pay/list")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            this.myPayMentList = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          console.log("-----err----", err);
        });
    },
    // 取消订单
    cancelOrderFace() {
      var that = this;
      var curOrderSn = this.orderData.orderSn;

      that.$Server
        .post("/pass/order/cancel", { orderSn: curOrderSn })
        .then(res => {
          if (res.data.code == 0) {
            this.isShowOrderPop = false;
            this.curShowPop = 0;
            //重新获取订单状态
            this.$emit("reGetORderDetail", this.orderData.orderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          console.log("-----err----", err);
        });
    },
    //确认付款接口
    confirmPayFace() {
      var that = this;
      this.payParams.orderSn = this.orderData.orderSn;
      this.payParams.payId = this.orderData.payinfo[this.curTradePay].id;
      that.$Server
        .post("/pass/order/pay", this.payParams)
        .then(res => {
          if (res.data.code == 0) {
            // var resData = res && res.data && res.data.data ? res.data.data : {};

            // this.tradeBtnStatus = 3;
            that.$message.success(res.data.message);
            this.isShowOrderPop = false;
            this.curShowPop = 0;
            //重新获取订单状态
            this.$emit("reGetORderDetail", this.orderData.orderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          console.log("-----err----", err);
        });
    },
    // 订单申诉
    orderAppealFace() {
      var that = this;
      // this.appealParams.orderSn = this.orderData.orderSn;
      var sendParams = {};
      sendParams.orderSn = this.orderData.orderSn;
      sendParams.remark = this.appealParams.remark;
      if (!this.appealValue) {
        that.$message.warning(
          this.$t("orderdetail.t55") + this.$t("orderdetail.t54")
        );
        return;
      }

      if (Number(this.appealValue) == 5 && sendParams.remark == "") {
        that.$message.warning(this.$t("orderdetail.t72"));
        return;
      }
      if (this.appealValue) {
        sendParams.type = this.appealValue;
      }
      // if (sendParams.remark == "" && Number(this.appealValue) != 5) {
      //   sendParams.remark = this.appealValue;
      // }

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
            that.$message.success(res.data.message);
            this.curShowPop = 0;
            this.isShowOrderPop = false;
            this.appealParams.remark = "";
            this.appealValue = "";
            // this.tradeBtnStatus = 4;
            //重新获取订单状态
            this.$emit("reGetORderDetail", this.orderData.orderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          console.log("-----err----", err);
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
            this.isShowOrderPop = false;
            this.curShowPop = 0;
            that.$message.success(res.data.message);
            //重新获取订单状态
            this.$emit("reGetORderDetail", this.orderData.orderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          console.log("-----err----", err);
        });
    },
    // 延长时间
    extendTime() {
      var that = this;
      var curOrderSn = this.orderData.orderSn;

      that.$Server
        .post("/pass/order/extend", { orderSn: curOrderSn })
        .then(res => {
          if (res.data.code == 0) {
            that.$message.success(that.$t("orderdetail.t73"));
            this.isShowOrderPop = false;
            this.curShowPop = 0;
            //重新获取订单状态
            this.$emit("reGetORderDetail", this.orderData.orderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          console.log("-----err----", err);
        });
    },

    // 转账确认 1
    tradeOver(value) {
      this.tadeMaskTit = this.$t("orderdetail.t64");
      this.curShowPop = 1;
      this.isShowOrderPop = true;
      //   this.tradeMaskStatus = 1
      // this.tradeBtnStatus = 1
    },
    // 确认已付款
    confirmPay: myutils.throttle(function() {
      this.confirmPayFace();
    }),

    // 延长付款时间 2
    delayPayTime() {
      this.tadeMaskTit = this.$t("orderdetail.t74");
      this.curShowPop = 2;
      this.isShowOrderPop = true;
    },
    // 确认延迟
    confirmDelay() {
      this.extendTime();
      // this.isShowOrderPop = false;
      // this.curShowPop = 0;
    },
    // 取消订单 6
    cancelOrder() {
      // this.clickCancelOrder = true
      this.tadeMaskTit = this.$t("orderdetail.t75");
      this.curShowPop = 6;
      this.isShowOrderPop = true;
    },
    // 确认取消订单
    confirmCancelOrder: myutils.throttle(function() {
      this.confirmCancelOrderFunc();
    }),
    confirmCancelOrderFunc() {
      if (!this.isPayCheck) {
        this.$message.warning(this.$t("orderdetail.t76"));
        return;
      }
      this.cancelOrderFace();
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
      // this.isShowOrderPop = false
      // this.tradeBtnStatus = 4
    },

    // 提交申诉
    submitAppeal: myutils.throttle(function() {
      this.orderAppealFace();
    }),

    // 取消申诉
    cancelAppeal() {
      this.tadeMaskTit = this.$t("orderdetail.t78");
      this.curShowPop = 5;
      this.isShowOrderPop = true;
      // this.showcancelAppealMask = true
    },
    // 确认取消申诉
    confirmCancelAppeal: myutils.throttle(function() {
      this.cancelAppealFace();
    }),

    // 已付款,申诉倒计时
    startTradeTimeDown() {
      if (this.tradeOverTimer) {
        clearInterval(this.tradeOverTimer);
        this.tradeOverTimer = null;
        //  this.appealStartDown=false
      }
      // this.appealStartDown=true
      this.tradeOverTimer = setInterval(() => {
        if (this.tradeTimeDown > 0) {
          this.tradeTimeDown--;
        } else {
          clearInterval(this.tradeOverTimer);
          this.tradeOverTimer = null;
          this.tradeBtnStatus = 3;
          //  this.appealStartDown=false
        }
      }, 1000);
    }
  }
};
</script>
<style lang="less" scoped>
.el-tooltip__popper {
  .copy-btn {
    cursor: pointer;
  }
}
.buy_detail_container {
  padding-top: 24px;
  display: flex;
  justify-content: space-between;
  /* height: 908px;
  margin: 30px 0 76px; */

  .user-avatar-tip {
    border: 1px solid #b5b7c4 !important;
    box-shadow: 0px 3px 6px rgba(0, 0, 0, 0.16) !important;
    &.is-light[x-placement^="bottom"] .popper__arrow {
      border-bottom-color: #b5b7c4 !important;
    }
  }

  .left_block {
    width: 60%;
    padding: 17px 24px;
    /* height: 100%; */
    background: #F6F8FB;
    border-radius: 8px;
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
            /* margin: 18px 0 20px; */
            /* padding: 0 8px; */
            box-sizing: border-box;
            width: 100%;
            /* height: 30px; */
            /* background: #fff7ee;
            border-radius: 6px; */
            /* border: 1px solid #ffcb9b; */
            display: flex;
            align-items: center;
            margin-bottom: 16px;
            img {
              margin-right: 8px;
              width: 16px;
              height: 16px;
            }
            .text {
              font-size: 14px;
              font-weight: 400;
              color: rgba(0,0,0,0.45);
              line-height: 18px;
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
              font-family: DIN-Medium, DIN;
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
    &.totrade {
      .time_row {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        .time_icon {
          width: 16px;
          height: 16px;
          margin-right: 4px;
        }
        .pay_timedown {
          font-size: 16px;

          font-weight: 500;
          color: #fb9d48;
        }
      }
      .first {
        .asset_col {
          margin-right: 47px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          .name {
            font-size: 12px;

            font-weight: 500;
            color: #999999;
          }
          .num {
            margin-top: 4px;
            font-size: 14px;
            font-family: PingFangSC-Semibold, PingFang SC;
            font-weight: 600;
            color: #333333;
            &.green {
              color: #46ad72;
            }
          }
        }
      }
      .second {
        margin-top: 30px;
        width: 100%;

        .first {
          width: 100%;
          display: flex;
          align-items: center;

          span {
            font-size: 12px;

            font-weight: 500;
            color: #999999;
          }
          .line {
            flex: 1;
            margin-left: 4px;
            height: 1px;
            background: #f1f1f1;
            border-radius: 1px;
          }
        }
      }
      .three {
        margin-top: 28px;

        .li {
          margin-bottom: 18px;
          height: 40px;
          background: #f6fbff;
          border-radius: 6px;
          &:last-child {
            margin-bottom: 32px;
          }
          width: 100%;
          display: flex;
          align-items: center;
          .bg_block {
            margin-right: 20px;
            // width: 82px;

            padding: 0 8px;
            box-sizing: border-box;
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 30px;
            //   background: #f6fbff;
            //   border-radius: 6px;
          }
          // .pay_icon {
          //   //   margin-right: 14px;
          //   width: 22px;
          //   height: 22px;
          //   &.card {
          //     height: 16px;
          //   }
          // }
          .check_box {
            margin-right: 10px;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            border: 1px solid #b2c9db;
            &.active {
              border-color: #46ad72;
              // background-color: #46ad72;
              background-color: rgba(70, 173, 114, 0.5);
            }
          }
          .pay_name {
            //   width: 72px;
            font-size: 12px;

            font-weight: 500;
            //   color:var(--font-primary-color);
            &.card {
              color:var(--font-primary-color);
            }
            &.zfb {
              color: #06b4fd;
            }
            &.wx {
              color: #09bb07;
            }
          }
          .user_name {
            margin: 0 10px;
            min-width: 64px;
            //   width: 64px;
            //   font-size: 12px;
            //
            //   font-weight: 500;
            //   color: #666666;
          }
          .pay_bank {
            width: 100px;
            height: 14px;
            font-size: 12px;

            font-weight: 500;
            color: #666666;
          }
          .pay_account {
            flex: 1;
            font-size: 12px;

            font-weight: 500;
            color: #666666;
            border: none;
          }
          // .pay_qr {
          //   width: 14px;
          //   height: 14px;
          // }
        }
      }
      .foure {
        width: 370px;
        height: 40px;
        line-height: 40px;
        text-align: center;

        background: var( --background-primary-color);
        border-radius: 6px;
        font-size: 14px;

        font-weight: 500;
        color: #ffffff;
        cursor: pointer;
      }
    }
    &.totrade.delay_paytime {
      .time_row {
        .time_icon {
          width: 16px;
          height: 16px;
        }
        .pay_timedown {
          color:var(--font-primary-color);
        }
      }
      .first {
        margin-top: 40px;
      }
      .second {
        margin-bottom: 28px;
      }
    }
    &.canceltrade {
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
      .three {
        margin: 34px 0 18px;
        display: flex;
        align-items: center;
        .check_box {
          margin-right: 4px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 1px solid #b2c9db;
          &.active {
            border-color: #46ad72;
            // background-color: rgba($color: #46ad72, $alpha: 0.5);
            background-color: rgba(70, 173, 114, 0.5);
          }
        }
        .text {
          font-size: 14px;

          font-weight: 500;
          color: #999999;
        }
      }
      .foure {
        width: 370px;
        height: 40px;
        line-height: 40px;
        text-align: center;

        background: var( --background-primary-color);
        border-radius: 6px;
        font-size: 14px;

        font-weight: 500;
        color: #ffffff;
        cursor: pointer;
      }
    }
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

        background: var( --background-primary-color);
        border-radius: 6px;
        font-size: 14px;

        font-weight: 500;
        color: #ffffff;
        cursor: pointer;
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
