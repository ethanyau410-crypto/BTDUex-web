<template>
  <div class="setting_page">
    <div class="setting_container">
      <div class="top_block">
        <div class="first_row">
          <div class="left">
            <div class="col one">
              <!-- :style="{backgroundImage:'url('+merInfo.avatar+')'}" -->
              <div class="icon">
                <img v-if="merInfo.avatar" :src="merInfo.avatar" alt="" />
                <div
                  v-if="!merInfo.avatar && merInfo.nickname"
                  class="img_icon"
                >
                  {{ merInfo.nickname.slice(0, 1) }}
                </div>
                <div class="dian"></div>
              </div>
              <div class="right_box">
                <div class="tit">{{ merInfo.nickname }}</div>
                <div class="desc">
                  <div class="business_box">
                    <img src="@/assets/imgs/currency/business.png" alt="" />
                    <span merInfo.statusv-if=">=2">{{
                      $t("ofclient.t1")
                    }}</span>
                  </div>
                  {{ $t("ofclient.t2") }}：{{
                    merInfo.registerTime | globalFiltime
                  }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="second_row">
          <div class="li">
            <div class="value">
              {{ merInfo.txNumber }}
            </div>
            <div class="name">{{ $t("ofclient.t3") }}</div>
          </div>

          <div class="li">
            <div class="value">{{ merInfo.turnoverRate }}</div>
            <div class="name">{{ $t("ofclient.t4") }}</div>
          </div>

          <div class="li">
            <div class="value">{{ merInfo.peopleNumber }}</div>
            <div class="name">{{ $t("ofclient.t5") }}</div>
          </div>

          <div class="li">
            <div class="value">
              {{ merInfo.responseTime }}
            </div>
            <div class="name">{{ $t("ofclient.t6") }}</div>
          </div>
        </div>
        <div class="three_row">
          <div class="li">
            {{ $t("ofclient.t7") }}
            <img
              v-if="merInfo.emailVerify != 1"
              src="@/assets/imgs/currency/5.png"
              alt=""
            />
            <img
              v-if="merInfo.emailVerify == 1"
              src="@/assets/imgs/currency/6.png"
              alt=""
            />
          </div>

          <div class="li">
            {{ $t("ofclient.t8") }}
            <img
              v-if="merInfo.phoneVerify != 1"
              src="@/assets/imgs/currency/5.png"
              alt=""
            />
            <img
              v-if="merInfo.phoneVerify == 1"
              src="@/assets/imgs/currency/6.png"
              alt=""
            />
          </div>

          <div class="li">
            {{ $t("ofclient.t9") }}
            <img
              v-if="merInfo.kyc2Verify != 1"
              src="@/assets/imgs/currency/5.png"
              alt=""
            />
            <img
              v-if="merInfo.kyc2Verify == 1"
              src="@/assets/imgs/currency/6.png"
              alt=""
            />
          </div>

          <div class="li">
            {{ $t("ofclient.t10") }}
            <img
              v-if="merInfo.kyc3Verify != 1"
              src="@/assets/imgs/currency/5.png"
              alt=""
            />
            <img
              v-if="merInfo.kyc3Verify == 1"
              src="@/assets/imgs/currency/6.png"
              alt=""
            />
          </div>
        </div>
        <!-- <div class="business_tip" v-if="isBusiness">
          已成为认证商户 <span>352</span>天
          ,商户信誉积分
          <span>99</span> 分,被投诉<span>10</span>次
        </div> -->
      </div>

      <!-- 出售/买入 -->
      <div class="online_trade">
        <div class="bottom_header">
          <div class="right_btns">
            <div
              class="li"
              :class="{ green: curTab == 1 }"
              @click.stop="tabType(1)"
            >
              {{ $t("ofclient.t11") }}
            </div>
            <div
              class="li"
              :class="{ red: curTab == 2 }"
              @click.stop="tabType(2)"
            >
              {{ $t("ofclient.t12") }}
            </div>
          </div>
        </div>

        <div class="list_container">
          <div class="tit_row">
            <div class="col one">{{ $t("ofclient.t13") }}</div>
            <div class="col two">{{ $t("ofclient.t14") }}</div>
            <div class="col three">{{ $t("ofclient.t15") }}</div>
            <div class="col foure">{{ $t("ofclient.t16") }}</div>
            <div class="col five">{{ $t("ofclient.t17") }}</div>
            <!-- <div class="col six">0手续费</div> -->
          </div>

          <div class="list" v-if="orderList.length">
            <div class="li" v-for="(item, index) in orderList" :key="index">
              <div class="top_block" v-if="curListIndex != index">
                <div class="col one">
                  <div class="icon">
                    <img
                      v-if="item.merchantAvatar"
                      :src="item.merchantAvatar"
                      alt=""
                    />
                    <div v-else class="img_icon">
                      {{ item.merchantName.slice(0, 1) }}
                    </div>
                    <div class="dian"></div>
                  </div>
                  <div class="right_box">
                    <div class="one_row">
                      <div class="tit">{{ item.merchantName }}</div>
                      <img
                        class="business_img"
                        src="@/assets/imgs/currency/business.png"
                        alt=""
                      />
                    </div>
                    <div class="desc">
                      {{ item.merchantTxNumber }} {{ $t("ofclient.t18") }} |
                      {{ item.merchantTurnoverRate }} {{ $t("ofclient.t4") }}
                    </div>
                  </div>
                </div>

                <div class="col two">
                  <div class="first">
                    <span class="tit"> {{ $t("ofclient.t19") }}</span
                    ><span class="desc"
                      >{{ item.quantity }} {{ item.coinUnit }}</span
                    >
                  </div>
                  <div class="second">
                    <span class="tit"> {{ $t("ofclient.t20") }}</span
                    ><span class="desc"
                      >{{ (item.minLimit * item.price).toFixed(2) }}-{{
                        (item.maxLimit * item.price).toFixed(2)
                      }}
                      {{ item.fiat }}</span
                    >
                  </div>
                </div>

                <div class="col three">{{ item.price }} {{ item.fiat }}</div>
                <div class="col foure">
                  <img
                    v-for="(it, i) in item.payMode"
                    :key="i"
                    class="img_one"
                    :src="it.url"
                    alt=""
                  />
                </div>
                <div class="col five">
                  <div
                    class="btn green"
                    v-if="
                      !item.advertiseType &&
                        (!item.limit || item.limit.length == 0)
                    "
                    @click.stop="toDetailCheck(item, index)"
                  >
                    {{ $t("ofclient.t21") }} {{ item.coinUnit }}
                  </div>
                  <div
                    class="btn red"
                    v-if="
                      item.advertiseType == 1 &&
                        (!item.limit || item.limit.length == 0)
                    "
                    @click.stop="toDetailCheck(item, index)"
                  >
                    {{ $t("ofclient.t22") }} {{ item.coinUnit }}
                  </div>

                  <div
                    @click.stop="showNoPowerPop(item)"
                    v-if="item.limit && item.limit.length > 0"
                    class="btn grey"
                  >
                    {{ $t("ofclient.t23") }}
                  </div>
                </div>
              </div>

              <div class="bottom_block" v-if="curListIndex == index">
                <div class="detail_block">
                  <div class="left_section">
                    <div class="first_row">
                      <div class="left">
                        <div class="col one">
                          <div class="icon">
                            <img :src="curDetailItem.merchantAvatar" alt="" />
                            <div class="dian"></div>
                          </div>
                          <div class="right_box">
                            <div class="tit">
                              {{ curDetailItem.merchantName }}
                            </div>
                            <div class="desc">
                              <div class="business_box">
                                <img
                                  src="@/assets/imgs/currency/business.png"
                                  alt=""
                                />
                              </div>
                              {{ curDetailItem.merchantTxNumber }}
                              {{ $t("ofclient.t18") }} |
                              {{ curDetailItem.merchantTurnoverRate }}
                              {{ $t("ofclient.t4") }}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="right">
                        <span>{{ timeDown }}S</span> {{ $t("ofclient.t24") }}
                      </div>
                    </div>
                    <div class="second_row">
                      <div class="second_row_top">
                        <div class="one">
                          <div class="name_text">{{ $t("ofclient.t25") }}</div>
                          <div class="value_text green">
                            {{ curDetailItem.price }} {{ curDetailItem.fiat }}
                          </div>
                        </div>
                        <div class="two">
                          <div class="name_text">{{ $t("ofclient.t19") }}</div>
                          <div class="value_text">
                            {{ curDetailItem.quantity }}
                            {{ curDetailItem.coinUnit }}
                          </div>
                        </div>
                      </div>
                      <div class="second_row_bottom">
                        <div class="one">
                          <div class="name_text">{{ $t("ofclient.t26") }}</div>
                          <div class="value_text flex">
                            <img
                              v-for="(it, i) in curDetailItem.payMode"
                              :key="i"
                              class="img_one"
                              :src="it.url"
                              alt=""
                            />
                          </div>
                        </div>
                        <div class="two">
                          <div class="name_text">{{ $t("ofclient.t20") }}</div>

                          <!-- 法币限额 -->
                          <div v-if="isShowFiatLimit" class="value_text">
                            {{ curDetailItem.minFiatLimit }}~{{
                              curDetailItem.maxFiatLimit
                            }}
                            {{ curDetailItem.fiat }}
                          </div>
                          <!-- 数量限额 -->
                          <div v-else class="value_text">
                            {{ curDetailItem.minLimit }}~{{
                              curDetailItem.maxLimit
                            }}
                            {{ curDetailItem.coinUnit }}
                          </div>

                          <!-- <div class="value_text">

                            {{
                              (
                                curDetailItem.minLimit * curDetailItem.price
                              ).toFixed(2)
                            }}~{{
                              (
                                curDetailItem.maxLimit * curDetailItem.price
                              ).toFixed(2)
                            }}
                            {{ curDetailItem.fiat }}
                          </div> -->
                        </div>
                      </div>
                    </div>
                    <div class="three_row">
                      <div class="tip_tit">{{ $t("ofclient.t27") }}</div>
                      <div class="tip_desc">
                        {{ curDetailItem.remark }}
                      </div>
                      <!-- <div class="tip_desc">
                      为了配合平台风控，加强客户KYC，麻烦发付款卡近周收支流水和余额截图，提供虚假截图或截图与实际付款卡号不符的不放币，否则请取消订单，谢谢！没过48小时的资金请自动取消。
                      请实名付款，方便的话加我微信：BLS885887，方便下次交易，谢谢！
                    </div> -->
                      <!-- <div class="tip_li">
                      1、【实名付款】请使用与平台实名信息一致的账户付款
                    </div>
                    <div class="tip_li">
                      2、【请勿备注】转账时请勿填写BTC等备注，避免汇款拦截
                    </div> -->
                    </div>
                  </div>
                  <div class="right_section" v-if="!item.advertiseType">
                    <div class="select_item">
                      <div class="first">{{ $t("ofclient.t28") }}</div>
                      <div class="second">
                        <div class="border_input">
                          <input
                            type="text"
                            :placeholder="$t('ofclient.t29')"
                            v-model.trim="buyParams.amount"
                            @input="buyAmountInput()"
                            @focus="focusAmount()"
                          />
                          <div class="coin_text">{{ item.fiat }}</div>
                        </div>
                      </div>
                    </div>

                    <div class="select_item">
                      <div class="first">{{ $t("ofclient.t30") }}</div>
                      <div class="second">
                        <div class="border_input">
                          <input
                            type="text"
                            :placeholder="$t('ofclient.t31')"
                            v-model.trim="buyParams.num"
                            @input="buyNumInput()"
                            @focus="focusNum()"
                          />
                          <div class="coin_text">
                            {{ item.coinUnit }}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="select_item">
                      <div class="first">{{ $t("ofclient.t32") }}</div>
                      <div class="second">
                        <el-select
                          v-model="tradeParams.payModeId"
                          :placeholder="$t('ofclient.t33')"
                          @change="tabPayMent()"
                        >
                          <el-option
                            v-for="item in curDetailItem.payMode"
                            :key="item.id"
                            :label="item.name"
                            :disabled="!item.hasPayMent"
                            :value="item.id"
                          >
                          </el-option>
                        </el-select>
                      </div>
                    </div>
                    <div class="btn_row">
                      <div class="green_btn" @click.stop="toTrade()">
                        {{ $t("ofclient.t21") }} {{ item.coinUnit }}
                      </div>
                      <div class="grey_btn" @click.stop="closeDetail()">
                        {{ $t("ofclient.t34") }}
                      </div>
                    </div>
                  </div>
                  <div class="right_section" v-if="item.advertiseType == 1">
                    <div class="select_item">
                      <div class="first">{{ $t("ofclient.t35") }}</div>
                      <div class="second">
                        <div class="border_input">
                          <input
                            type="text"
                            :placeholder="$t('ofclient.t36')"
                            v-model.trim="sellParams.num"
                            @input="sellNumInput()"
                            @focus="focusNum()"
                          />
                          <div class="all_btn" @click.stop="allSell()">
                            {{ $t("ofclient.t37") }}
                          </div>
                          <div class="coin_text">
                            {{ item.coinUnit }}
                          </div>
                        </div>
                      </div>
                      <div class="three">
                        {{ $t("ofclient.t38") }}：{{
                          canSellBalanceData.balance
                        }}
                        {{ item.coinUnit
                        }}<router-link
                          style="color:var(--font-primary-color); margin-left: 10px"
                          to="/userasset"
                          >{{ $t("ofclient.t39") }}</router-link
                        >
                      </div>
                    </div>

                    <div class="select_item">
                      <div class="first">{{ $t("ofclient.t40") }}</div>
                      <div class="second">
                        <div class="border_input">
                          <input
                            type="text"
                            :placeholder="$t('ofclient.t41')"
                            v-model.trim="sellParams.amount"
                            @input="sellAmountInput()"
                            @focus="focusAmount()"
                          />
                          <div class="coin_text">{{ item.fiat }}</div>
                        </div>
                      </div>
                    </div>

                    <div class="select_item">
                      <div class="first">{{ $t("ofclient.t16") }}</div>
                      <div class="second">
                        <el-select
                          v-model="tradeParams.payModeId"
                          @change="tabPayMent('sell')"
                          :placeholder="$t('ofclient.t33')"
                        >
                          <el-option
                            v-for="item in curDetailItem.payMode"
                            :key="item.id"
                            :label="item.sName"
                            :disabled="!item.hasPayMent"
                            :value="item.id"
                          >
                          </el-option>
                        </el-select>
                      </div>
                    </div>
                    <div class="btn_row">
                      <div class="red_btn" @click.stop="toTrade()">
                        {{ $t("ofclient.t22") }}{{ item.coinUnit }}
                      </div>
                      <div class="grey_btn" @click.stop="closeDetail()">
                        {{ $t("ofclient.t34") }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <listNone v-if="!orderList.length" :text="$t('ofclient.t42')" />
          <div class="pagination_row" v-if="orderList.length">
            <el-pagination
              background
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              :current-page.sync="params.pageModel.pageNo"
              :page-size="params.pageModel.pageSize"
              layout="prev, pager, next"
              :total="totalNum"
            >
            </el-pagination>
          </div>
        </div>
      </div>
    </div>
    <!-- 订单确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="$t('ofclient.t43')"
      :visible.sync="isShowOptionPop"
      custom-class="freetrade_mask_card"
      width="418px"
      center
    >
      <div class="ad_card_block">
        <div class="second_row">
          <div
            class="li"
            v-if="
              curNoPowerItem &&
                curNoPowerItem.limit &&
                curNoPowerItem.limit.indexOf(1) != -1 &&
                !curNoPowerItem.memberLimit.kyc3
            "
          >
            <span>*</span>{{ $t("ofclient.t44") }}
          </div>
          <div
            class="li"
            v-if="
              curNoPowerItem &&
                curNoPowerItem.limit &&
                curNoPowerItem.limit.toString().indexOf('3') != -1 &&
                curNoPowerItem.memberLimit.regNum
            "
          >
            <span>*</span>{{ $t("ofclient.t45") }}
            {{ curNoPowerItem.memberLimit.regNum }} {{ $t("ofclient.t46") }}
          </div>
          <div
            class="li"
            v-if="
              curNoPowerItem &&
                curNoPowerItem.limit &&
                curNoPowerItem.limit.toString().indexOf('2') != -1 &&
                curNoPowerItem.memberLimit.txNum
            "
          >
            <span>*</span>{{ $t("ofclient.t47") }}
            {{ curNoPowerItem.memberLimit.txNum }} {{ $t("ofclient.t48") }}
          </div>
          <div
            class="li"
            v-if="
              curNoPowerItem &&
                curNoPowerItem.limit &&
                curNoPowerItem.limit.toString().indexOf('4') != -1 &&
                curNoPowerItem.memberLimit.coinNum
            "
          >
            <span>*</span>{{ $t("ofclient.t49") }}
            {{ curNoPowerItem.memberLimit.coinNum }} {{curNoPowerItem.coinUnit}}
          </div>
        </div>

        <div class="three_btn" @click.stop="isShowOptionPop = false">
          {{ $t("ofclient.t50") }}
        </div>
      </div>
    </el-dialog>
    <confirm-pop
      ref="confirmPop"
      :tipText="$t('freetrade.t58')"
      :cancelText="$t('admanage.t27')"
      :confirmText="$t('admanage.t28')"
      :showClose="false"
      @toConfirm="toDetail"
    />
  </div>
</template>

<script>
import myUtils from "@/lib/utils/myutils.js";
export default {
  components: {
    ConfirmPop: () => {
      return import("@/components/confirmpop/index.vue");
    }
  },
  data() {
    return {
      curMid: "",
      curTab: 1, //1买2卖
      sellList: ["1"],
      buyList: ["1"],
      curListIndex: -1, //展开的列表索引
      isShowOptionPop: false,
      showDetailBlock: false, //详情页
      totalNum: 100,
      curDetailItem: {},
      curNoPowerItem: {}, //当前已设限item
      coinList: [],
      fiatList: [],
      openTimer: null,
      priceData: {}, //参考价
      timeDown: 45,
      canSellBalanceData: {}, //可用余额
      listParams: {
        advertiseType: 0,
        merchantId: "",
        pageModel: {
          pageNo: 1,
          pageSize: 10
        }
      },
      params: {
        advertiseType: 0,
        coin: "",
        fiat: "",
        pageModel: {
          pageNo: 1,
          pageSize: 10
        }
      },
      tradeParams: {
        amount: "",
        buyType: 1,
        id: "",
        payModeId: 1
      },
      merInfo: {},
      orderList: [],
      myPayMentList: [],
      buyParams: {
        amount: "",
        num: "",
        curInput: "amount"
      },

      sellParams: {
        amount: "",
        num: "",
        curInput: "num"
      },

      value: "",
      isShowFiatLimit: true,
      willOpen: {}
      //--------end------------
    };
  },
  watch: {
    curListIndex(value) {
      if (value == -1) {
        if (this.openTimer) {
          clearInterval(this.openTimer);
          this.openTimer = null;
          this.timeDown = 45;
        }
      }
    }
  },
  created() {
    if (this.$route.query && this.$route.query.mid) {
      this.curMid = this.$route.query.mid;
      this.getMerchantInfo(this.$route.query.mid);
      this.getList();
    }
    this.getMyPayMentList();
    this.getAllCoin();
  },
  methods: {
    tabType(value) {
      this.curTab = value;
      this.buyParams.amount = "";
      this.buyParams.num = "";
      this.sellParams.amount = "";
      this.sellParams.num = "";
      this.tradeParams.payModeId =
        this.myPayMentList && this.myPayMentList.length
          ? this.myPayMentList[0].pmId
          : "";

      this.params.pageModel.pageNo = 1;

      this.params.advertiseType = this.curTab == 1 ? 0 : 1;

      this.curListIndex = -1;
      this.getList();
    },
    // 获取出售余额
    getBalance() {
      var that = this;
      var sendParams = {};
      sendParams.coin = this.curDetailItem.coinUnit;
      sendParams.type = 1;
      sendParams.fiat = this.curDetailItem.fiat;
      that.$Server
        .post("/ucenter/web/asset/balance", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.canSellBalanceData = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 获得币种列表
    getCoinList() {
      var that = this;
      return that.$Server.post("/pass/otc/coin/list");
    },
    // 法币列表
    getFiatList() {
      var that = this;
      return that.$Server.post("/pass/fiat/list");
    },
    // 获取正常币法币币种
    getAllCoin() {
      var that = this;
      Promise.all([this.getCoinList(), this.getFiatList()]).then(res => {
        if (res[0].data.code == 0) {
          var coinData =
            res[0] && res[0].data && res[0].data.data && res[0].data.data.coin
              ? res[0].data.data.coin
              : [];
          this.coinList = coinData;
          // this.params.coin = coinData[0].unit;
        } else {
          that.$message.error(res.data.message);
        }

        if (res[1].data.code == 0) {
          var fiatData =
            res[1] && res[1].data && res[1].data.data && res[1].data.data.fiat
              ? res[1].data.data.fiat
              : [];
          this.fiatList = fiatData;
          // this.params.fiat = fiatData[0].name;
        } else {
          that.$message.error(res.data.message);
        }

        // that.getOrderList();
        // that.getTransPrice();
      });
    },

    allSell() {
      if (
        parseFloat(this.canSellBalanceData.balance) >
        parseFloat(this.curDetailItem.maxLimit)
      ) {
        this.sellParams.num = this.curDetailItem.maxLimit.toString();
      } else {
        this.sellParams.num = this.canSellBalanceData.balance.toString();
      }
      this.sellNumInput();
    },
    // 金额输入框聚焦显示法币最大/小限额
    focusAmount() {
      this.isShowFiatLimit = true;
      this.sellParams.curInput = "amount";
      this.buyParams.curInput = "amount";
    },
    focusNum() {
      this.isShowFiatLimit = false;
      this.sellParams.curInput = "num";
      this.buyParams.curInput = "num";
    },
    buyAmountInput() {
      if (!this.checkNumType(this.buyParams.amount)) {
        this.buyParams.amount = "";
        return;
      }
      if (!this.buyParams.amount) {
        this.buyParams.num = "";
        return;
      }
      // this.buyParams.curInput = "amount";

      // 法币2位小数
      var reg = /^(([1-9]{1}\d*)|(0{1}))(\.\d{0,2})?$/;

      var isRule = reg.test(this.buyParams.amount);
      if (!isRule) {
        this.buyParams.amount = parseFloat(this.buyParams.amount)
          .toFixed(3)
          .toString()
          .slice(0, -1);
      }

      var dian = this.buyParams.amount.indexOf(".");
      if (dian == -1) {
        this.buyParams.amount = this.buyParams.amount.slice(0, 13);
      }

      if (dian >= 13) {
        this.buyParams.amount =
          this.buyParams.amount.slice(0, 13) +
          this.buyParams.amount.slice(dian);
      }

      // 正常币位数,取后台限制
      // var curScale = this.coinList[this.curCoin].coinScale;
      // 正常币位数,取后台限制
      var curCionScale = 8;
      this.coinList.forEach(ele => {
        if ((ele.unit = this.curDetailItem.coinUnit)) {
          curCionScale = ele.coinScale;
        }
      });
      // var curScale = +this.coinList[this.curDetailItem].coinScale;

      var curScale = +curCionScale;

      // this.buyParams.num = (
      //   parseFloat(this.buyParams.amount) / parseFloat(this.priceData.lowPrice)
      // ).toFixed(curScale);
      this.buyParams.num = (
        parseFloat(this.buyParams.amount) / parseFloat(this.curDetailItem.price)
      ).toFixed(curScale);
    },
    buyNumInput() {
      if (!this.checkNumType(this.buyParams.num)) {
        this.buyParams.num = "";
        return;
      }
      if (!this.buyParams.num) {
        this.buyParams.amount = "";
        return;
      }
      // this.buyParams.curInput = "num";
      // 正常币位数,取后台限制
      var curCionScale = 8;
      this.coinList.forEach(ele => {
        if ((ele.unit = this.curDetailItem.coinUnit)) {
          curCionScale = ele.coinScale;
        }
      });
      // var curScale = +this.coinList[this.curDetailItem].coinScale;

      var curScale = +curCionScale;

      var dian = this.buyParams.num.indexOf(".");

      var floatLength = this.buyParams.num.slice(dian).length;

      if (dian != -1 && floatLength > curScale) {
        this.buyParams.num = parseFloat(this.buyParams.num)
          .toFixed(curScale + 1)
          .toString()
          .slice(0, -1);
      }

      var dian = this.buyParams.num.indexOf(".");
      if (dian == -1) {
        this.buyParams.num = this.buyParams.num.slice(0, 13);
      }
      if (dian >= 13) {
        this.buyParams.num =
          this.buyParams.num.slice(0, 13) + this.buyParams.num.slice(dian);
      }

      // this.buyParams.amount = (
      //   parseFloat(this.buyParams.num) * parseFloat(this.priceData.lowPrice)
      // )
      //   .toFixed(3)
      //   .toString()
      //   .slice(0, -1);

      this.buyParams.amount = (
        parseFloat(this.buyParams.num) * parseFloat(this.curDetailItem.price)
      )
        .toFixed(3)
        .toString()
        .slice(0, -1);
    },
    sellAmountInput() {
      if (!this.checkNumType(this.sellParams.amount)) {
        this.sellParams.amount = "";
        return;
      }
      if (!this.sellParams.amount) {
        this.sellParams.num = "";
        return;
      }

      // this.sellParams.curInput = "amount";

      // 法币2位小数
      var reg = /^(([1-9]{1}\d*)|(0{1}))(\.\d{0,2})?$/;

      var isRule = reg.test(this.sellParams.amount);
      if (!isRule) {
        this.sellParams.amount = parseFloat(this.sellParams.amount)
          .toFixed(3)
          .toString()
          .slice(0, -1);
      }

      var dian = this.sellParams.amount.indexOf(".");
      if (dian == -1) {
        this.sellParams.amount = this.sellParams.amount.slice(0, 13);
      }
      if (dian >= 13) {
        this.sellParams.amount =
          this.sellParams.amount.slice(0, 13) +
          this.sellParams.amount.slice(dian);
      }

      // 正常币位数,取后台限制
      // var curScale = this.coinList[this.curCoin].coinScale;
      // 正常币位数,取后台限制
      var curCionScale = 8;
      this.coinList.forEach(ele => {
        if ((ele.unit = this.curDetailItem.coinUnit)) {
          curCionScale = ele.coinScale;
        }
      });
      // var curScale = +this.coinList[this.curDetailItem].coinScale;

      var curScale = +curCionScale;

      // this.sellParams.num = (
      //   parseFloat(this.sellParams.amount) /
      //   parseFloat(this.priceData.highPrice)
      // ).toFixed(curScale);

      this.sellParams.num = (
        parseFloat(this.sellParams.amount) /
        parseFloat(this.curDetailItem.price)
      ).toFixed(curScale);
    },
    sellNumInput() {
      if (!this.checkNumType(this.sellParams.num)) {
        this.sellParams.num = "";
        return;
      }
      if (!this.sellParams.num) {
        this.sellParams.amount = "";
        return;
      }
      // this.sellParams.curInput = "num";
      // 正常币位数,取后台限制
      // var curScale = +this.coinList[this.curCoin].coinScale;
      // 正常币位数,取后台限制
      var curCionScale = 8;
      this.coinList.forEach(ele => {
        if ((ele.unit = this.curDetailItem.coinUnit)) {
          curCionScale = ele.coinScale;
        }
      });
      // var curScale = +this.coinList[this.curDetailItem].coinScale;

      var curScale = +curCionScale;

      var dian = this.sellParams.num.indexOf(".");

      var floatLength = this.sellParams.num.slice(dian).length;

      if (dian != -1 && floatLength > curScale) {
        this.sellParams.num = parseFloat(this.sellParams.num)
          .toFixed(curScale + 1)
          .toString()
          .slice(0, -1);
      }
      var dian = this.sellParams.num.indexOf(".");
      if (dian == -1) {
        this.sellParams.num = this.sellParams.num.slice(0, 13);
      }
      if (dian >= 13) {
        this.sellParams.num =
          this.sellParams.num.slice(0, 13) + this.sellParams.num.slice(dian);
      }

      this.sellParams.amount = (
        parseFloat(this.sellParams.num) * parseFloat(this.curDetailItem.price)
      )
        .toFixed(3)
        .toString()
        .slice(0, -1);
    },
    tabPayMent() {
      if (item.advertiseType != 1) {
        return;
      }

      var isHasPay = false;

      this.myPayMentList.forEach(ele => {
        if (ele.pmId == this.tradeParams.payModeId) {
          isHasPay = true;
        }
      });
      if (!isHasPay) {
        this.$message.error(that.$t("ofclient.t51"));
      }
    },
    // 判断是否number类型
    checkNumType(value) {
      return typeof parseFloat(value) === "number" && !isNaN(value);
    },
    // 关闭详情按钮
    closeDetail() {
      this.curListIndex = -1;
      this.getList();
    },
    // 购买倒计时-定时器
    startTimeDown() {
      if (this.openTimer) {
        clearInterval(this.openTimer);
        this.openTimer = null;
      }
      this.timeDown = 45;

      this.openTimer = setInterval(() => {
        if (this.timeDown > 0) {
          this.timeDown--;
        } else {
          this.getList("reGet");
          clearInterval(this.openTimer);
          this.openTimer = null;
          // this.getOrderDetail(this.curDetailItem.id)
        }
      }, 1000);
    },
    //获取我的支付方式列表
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
          // that.$message.error(that.$t("http.t1"));
        });
    },
    //商户信息
    getMerchantInfo(uid) {
      var that = this;
      that.$Server
        .post("/pass/merchant/home", { merchantId: uid })
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.merInfo = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    //广告订单列表
    getList(type) {
      var that = this;
      this.listParams.merchantId = this.curMid;
      // this.listParams.advertiseType = this.curTab == 2 ? 1 : 0;
      this.listParams.advertiseType = this.curTab == 1 ? 0 : 1;
      that.$Server
        .post("/pass/merchant/advertise", this.listParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.totalNum = resData.totalNum;
            that.orderList = resData.content;
            console.log(" that.orderList", that.orderList);

            if (type == "reGet" && that.curListIndex != -1) {
              that.orderList.forEach(ele => {
                if (ele.id == that.curDetailItem.id) {
                  that.curDetailItem = ele;
                  this.curDetailItem.payMode.forEach(it => {
                    this.myPayMentList.forEach(j => {
                      if (
                        item.advertiseType == 1 &&
                        j.status == 1 &&
                        it.id == j.pmId
                      ) {
                        it.hasPayMent = 1;
                      } else if (item.advertiseType != 1) {
                        it.hasPayMent = 1;
                      }
                    });
                  });
                  that.toDetailCheck(
                    that.curDetailItem,
                    that.curListIndex,
                    "reget"
                  );

                  var curCanUsePay = -1;
                  this.curDetailItem.payMode.forEach((ele, index) => {
                    ele.sName = ele.name;
                    if (ele.hasPayMent == 1 && curCanUsePay == -1) {
                      curCanUsePay = ele.id;
                    }
                    // 卖
                    if (item.advertiseType == 1 && ele.hasPayMent !== 1) {
                      // ele.name += " (未绑定)";
                      ele.sName =
                        ele.name + " (" + that.$t("ofclient.t52") + ")";
                    }
                  });

                  // 过滤后第一个可使用的支付方式
                  that.tradeParams.payModeId = curCanUsePay;
                  // 都不支持则选第一个
                  if (that.tradeParams.payModeId == -1) {
                    that.tradeParams.payModeId = this.curDetailItem.payMode[0].id;
                  }
                }
              });
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 展开详情

    toDetailCheck(item, index, type) {
      this.willOpen = {
        item: item,
        index: index
      };
      console.log("item.priceType", item.priceType);
      if (!type && item.priceType == 1) {
        // 价格浮动提示
        this.$refs.confirmPop.showPop();
        return;
      }
      this.toDetail();
    },
    // 展开详情
    async toDetail() {
      var that = this;
      var item = this.willOpen.item;
      var index = this.willOpen.index;

      this.tradeParams.payModeId = item.payMode[0].id;

      var ischecked = await this.orderCheck(item);

      // if (!this.checkRealStatus()) return;
      // if (!this.orderCheck(item)) return;
      if (!ischecked) return;

      if (item.merchantId == this.gloablUserInfo.id) {
        this.$message.warning(this.$t("ofclient.t53"));
        return;
      }
      this.curDetailItem = item;
      this.curListIndex = index;
      this.buyParams.amount = "";
      this.buyParams.num = "";
      this.sellParams.amount = "";
      this.sellParams.num = "";
      this.getBalance();

      this.curDetailItem.payMode.forEach(ele => {
        this.myPayMentList.forEach(j => {
          if (item.advertiseType == 1 && j.status == 1 && ele.id == j.pmId) {
            ele.hasPayMent = 1;
          }
          // 买
          else if (item.advertiseType != 1) {
            ele.hasPayMent = 1;
          }
        });
      });

      var curCanUsePay = -1;
      this.curDetailItem.payMode.forEach((ele, index) => {
        ele.sName = ele.name;
        if (ele.hasPayMent == 1 && curCanUsePay == -1) {
          curCanUsePay = ele.id;
        }
        // 卖
        if (item.advertiseType == 1 && ele.hasPayMent !== 1) {
          // ele.name += " (未绑定)";
          ele.sName = ele.name + " (" + this.$t("ofclient.t52") + ")";
        }
      });

      // 过滤后第一个可使用的支付方式
      that.tradeParams.payModeId = curCanUsePay;
      // 都不支持则选第一个
      if (that.tradeParams.payModeId == -1) {
        that.tradeParams.payModeId = this.curDetailItem.payMode[0].id;
      }

      this.startTimeDown();

      // this.isShowOptionPop = true; //广告提醒
      // this.showDetailBlock = true;
      // this.getOrderDetail(item);
    },
    //购买/出售按钮
    toTrade: myUtils.throttle(function() {
      this.toTradeFunc();
    }),

    toTradeFunc() {
      var that = this;
      // if (!this.checkRealStatus()) return;
      // if (!this.orderCheck(item)) return;
      // var ischecked= await this.orderCheck(item)
      // if (!ischecked) return;

      if (this.curDetailItem.advertiseType) {
        var isHas = false;
        this.myPayMentList.forEach(ele => {
          if (ele.status == 1 && ele.pmId == this.tradeParams.payModeId) {
            isHas = true;
          }
        });
        if (!isHas) {
          that.$message.error(that.$t("ofclient.t54"));
          that.$router.push({ path: "/setting" });
          return;
        }
      }
      // 买
      if (!this.curDetailItem.advertiseType) {
        console.log("买2222222222222222");
        if (this.buyParams.curInput == "amount") {
          this.tradeParams.amount = this.buyParams.amount;
          this.tradeParams.buyType = 1;
        } else {
          this.tradeParams.amount = this.buyParams.num;
          this.tradeParams.buyType = 2;
        }

        // 以金额购买
        // if (this.isShowFiatLimit) {
        // if (
        //   parseFloat(this.buyParams.amount) <
        //   parseFloat(that.curDetailItem.minFiatLimit)
        // ) {
        //   that.$message.error(this.$t("freetrade.t48"));
        //   return;
        // }
        // if (
        //   parseFloat(this.buyParams.amount) >
        //   parseFloat(that.curDetailItem.maxFiatLimit)
        // ) {
        //   that.$message.error(this.$t("freetrade.t49"));
        //   return;
        // }
        // }

        // 以金额购买
        if (this.isShowFiatLimit) {
          if (
            parseFloat(this.buyParams.amount) <
            parseFloat(that.curDetailItem.minFiatLimit)
          ) {
            that.$message.error(that.$t("ofclient.t55"));
            return;
          }
          if (
            parseFloat(this.buyParams.amount) >
            parseFloat(that.curDetailItem.maxFiatLimit)
          ) {
            that.$message.error(that.$t("ofclient.t56"));
            return;
          }
        }
        // 以数量购买
        if (!this.isShowFiatLimit) {
          console.log("数量购买");
          console.log("this.buyParams.num", this.buyParams.num);
          console.log(
            "that.curDetailItem.minLimit",
            that.curDetailItem.minLimit
          );
          console.log(
            "that.curDetailItem.maxLimit",
            that.curDetailItem.maxLimit
          );
          if (
            parseFloat(this.buyParams.num) <
            parseFloat(that.curDetailItem.minLimit)
          ) {
            that.$message.error(that.$t("ofclient.t55"));
            return;
          }
          if (
            parseFloat(this.buyParams.num) >
            parseFloat(that.curDetailItem.maxLimit)
          ) {
            that.$message.error(that.$t("ofclient.t56"));
            return;
          }
        }
      }
      // 卖
      if (this.curDetailItem.advertiseType == 1) {
        console.log("卖11111111111");
        if (this.sellParams.curInput == "amount") {
          this.tradeParams.amount = this.sellParams.amount;
          this.tradeParams.buyType = 1;
        } else {
          this.tradeParams.amount = this.sellParams.num;
          this.tradeParams.buyType = 2;
        }

        if (
          parseFloat(this.sellParams.num) >
          parseFloat(that.priceData.quantityAvailable)
        ) {
          that.$message.error(
            that.$t("ofclient.t57") + that.priceData.quantityAvailable
          );
          return;
        }
        // 以金额出售
        if (this.isShowFiatLimit) {
          if (
            parseFloat(this.sellParams.amount) <
            parseFloat(that.curDetailItem.minFiatLimit)
          ) {
            that.$message.error(that.$t("ofclient.t55"));
            return;
          }
          if (
            parseFloat(this.sellParams.amount) >
            parseFloat(that.curDetailItem.maxFiatLimit)
          ) {
            that.$message.error(
              that.$t("ofclient.t57") + that.curDetailItem.maxFiatLimit
            );
            return;
          }
        }
        // 以金数量出售
        if (!this.isShowFiatLimit) {
          if (
            parseFloat(this.sellParams.num) <
            parseFloat(that.curDetailItem.minLimit)
          ) {
            that.$message.error(that.$t("ofclient.t55"));
            return;
          }
          if (
            parseFloat(this.sellParams.num) >
            parseFloat(that.curDetailItem.maxLimit)
          ) {
            that.$message.error(
              that.$t("ofclient.t57") + that.curDetailItem.maxLimit
            );
            return;
          }
        }
      }
      // this.tradeParams.advertiseType = this.curTab == 1 ? 1 : 0;
      this.tradeParams.advertiseType = this.curTab == 1 ? 0 : 1;
      this.tradeParams.id = this.curDetailItem.id;

      if (!this.tradeParams.amount) {
        that.$message.error(that.$t("ofclient.t58"));
        return;
      }

      that.$Server
        .post("/pass/order/opt", this.tradeParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            // this.orderList = resData;
            that.$message.success(res.data.message);
            that.$router.push({
              path: "/order/detail",
              query: { orderSn: resData }
            });
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    orderCheck(item) {
      console.log("item", item);
      if (!this.gloablUserInfo.token) {
        this.$message.error(this.$t("express.t38"));
        this.$router.push({ path: "/login" });
        return false;
      }

      return this.$Server
        .post("/ucenter/web/order/check", { id: item.id })
        .then(res => {
          console.log("res", res);
          if (res.data.code == 0) {
            return true;
          } else if (res.data.code == 6110) {
            console.log("未设置交易密码");
            // 卖
            if (this.curTab == 1) {
              this.$message.error(this.$t("express.t40"));
              this.$router.push({ path: "/account/center" });
              return false;
            }
            return true;
          } else if (res.data.code == 6111) {
            console.log("未实名认证");
            // 买
            if (this.curTab == 2) {
              this.$message.error(this.$t("express.t39"));

              this.$router.push({ path: "/account/information" });
              return false;
            }
            return true;
          } else if (res.data.code == 6112) {
            console.log("未设置收款方式");

            if (this.curTab == 1) {
              this.$message.error(this.$t("express.t41"));
              this.$router.push({ path: "/setting" });
              return false;
            }
            return true;
          } else if (res.data.code == 6113) {
            console.log("可用余额不足");
            if (this.curTab == 1) {
              this.$message.error(res.data.message);
              this.$router.push({ path: "/userasset" });
              return false;
            }
            return true;
          }

          return false;
        });
    },
    // 检查用户是否完成认证及支付方式
    // checkRealStatus() {
    //   if (!this.gloablUserInfo.token) {
    //     this.$message.error(this.$t("ofclient.t59"));
    //     this.$router.push({ path: "/login" });
    //     return false;
    //   }
    //   // 买
    //   if (this.curTab == 2 && this.gloablUserInfo.memberLevel < 1) {
    //     this.$message.error(this.$t("ofclient.t60"));

    //     this.$router.push({ path: "/account/information" });
    //     return false;
    //   }
    //   if (this.curTab == 1 && !this.gloablUserInfo.jyPassword) {
    //     this.$message.error(this.$t("ofclient.t61"));
    //     this.$router.push({ path: "/account/center" });
    //     return false;
    //   }
    //   if (this.curTab == 1 && !this.myPayMentList.length) {
    //     this.$message.error(this.$t("ofclient.t62"));
    //     this.$router.push({ path: "/setting" });
    //     return false;
    //   } else {
    //     return true;
    //   }
    // },
    // 已设限弹窗
    showNoPowerPop(item) {
      this.curNoPowerItem = item;
      console.log('1-------------this.curNoPowerItem',this.curNoPowerItem)
      this.isShowOptionPop = true; //广告提醒
    },
    showSellBlock() {
      this.showDetailBlock = true;
    },
    showBuyBlock() {
      this.showDetailBlock = true;
    },
    // 分页
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.getOrderList();
    }
  }
};
</script>
<style lang="less" scoped>
.setting_page {
  .setting_container {
    margin: 0 auto;
    width: 1200px;
    padding: 20px 0 76px;
    box-sizing: border-box;
    .top_block {
      margin-bottom: 20px;
      padding-top: 30px;
      box-sizing: border-box;
      width: 100%;
      // height: 244px;
      background: #ffffff;
      border-radius: 9px;
      overflow: hidden;
      .first_row {
        padding: 0 24px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .left {
          .one {
            display: flex;
            align-items: center;
            .icon {
              position: relative;
              margin: 0 10px 0 0px;
              width: 46px;
              height: 46px;
              background: var( --background-primary-color);
              border-radius: 50%;
              .dian {
                position: absolute;
                bottom: 0;
                right: 0;
                width: 8px;
                height: 8px;
                background: #56db93;
                border: 1px solid #ffffff;
                border-radius: 50%;
              }
              img {
                width: 46px;
                height: 46px;
                border-radius: 50%;
              }
              .img_icon {
                width: 46px;
                height: 46px;
                line-height: 46px;
                text-align: center;
                color: #fff;
                background-color:var(--font-primary-color);
                border-radius: 50%;
              }
            }
            .right_box {
              .tit {
                margin-bottom: 10px;
                font-size: 16px;

                font-weight: 500;
                color:var(--font-primary-color);
                line-height: 16px;
              }
              .desc {
                font-size: 12px;

                font-weight: 500;
                color: #999999;
                line-height: 14px;
                display: flex;
                align-items: center;
                .business_box {
                  margin-right: 16px;
                  display: flex;
                  align-items: center;
                  font-size: 14px;

                  font-weight: 500;
                  color: #f19d30;
                  line-height: 14px;
                  img {
                    margin-right: 8px;
                    width: 18px;
                    height: 18px;
                  }
                }
              }
            }
          }
        }
      }
      .second_row {
        padding: 0 24px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .li {
          margin-top: 36px;
          .value {
            font-size: 14px;

            font-weight: 500;
            color: #333333;
            line-height: 14px;
            .green {
              color: #00c27a;
            }
            .red {
              color: #e45555;
            }
          }
          .name {
            margin-top: 12px;
            font-size: 14px;

            font-weight: 500;
            color: #999999;
            line-height: 14px;
          }
        }
      }
      .three_row {
        padding: 0 164px 42px 24px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .li {
          margin-top: 36px;
          display: flex;
          align-items: center;
          font-size: 14px;

          font-weight: 500;
          color: #666666;
          line-height: 14px;
          img {
            margin-left: 8px;
            width: 20px;
            height: 20px;
          }
        }
      }
    }

    .online_trade {
      margin-top: 20px;
      width: 100%;

      // height: 412px;
      padding: 0 20px 77px;
      box-sizing: border-box;
      background: #ffffff;
      border-radius: 9px;
      .bottom_header {
        padding: 0 24px;
        box-sizing: border-box;
        .right_btns {
          min-width: 188px;
          height: 70px;
          display: flex;
          align-items: center;
          // justify-content: space-between;
          .li {
            cursor: pointer;
            min-width: 64px;
            height: 32px;
            line-height: 32px;
            text-align: center;
            font-size: 16px;

            font-weight: 500;
            color: #666666;
            border-bottom: 2px solid #fff;
            &:first-child {
              margin-right: 60px;
            }
            &.red {
              color: #e45555;
              border-bottom: 2px solid #e45555;
            }
            &.green {
              color: #00c27a;
              border-bottom: 2px solid #00c27a;
            }
          }
        }
      }
      .detail_block {
        margin: 0 auto 20px;
        width: 1152px;
        height: 430px;
        border-radius: 6px;
        border: 1px solid #e0e0e0;
        display: flex;
        // align-items: center;
        .left_section {
          padding: 18px 45px 18px 13px;
          box-sizing: border-box;
          flex: 1;
          .first_row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            .left {
              .one {
                display: flex;
                align-items: center;
                .icon {
                  position: relative;
                  margin: 0 10px 0 0px;
                  width: 46px;
                  height: 46px;
                  background: var( --background-primary-color);
                  border-radius: 50%;
                  .dian {
                    position: absolute;
                    bottom: 0;
                    right: 0;
                    width: 8px;
                    height: 8px;
                    background: #56db93;
                    border: 1px solid #ffffff;
                    border-radius: 50%;
                  }
                }
                .right_box {
                  display: flex;
                  align-items: center;
                  .tit {
                    margin-right: 8px;
                    // margin-bottom: 10px;
                    font-size: 16px;

                    font-weight: 500;
                    color:var(--font-primary-color);
                    line-height: 16px;
                  }
                  .desc {
                    font-size: 12px;

                    font-weight: 500;
                    color: #999999;
                    line-height: 14px;
                    display: flex;
                    align-items: center;
                    .business_box {
                      margin-right: 16px;
                      display: flex;
                      align-items: center;
                      font-size: 14px;

                      font-weight: 500;
                      color: #f19d30;
                      line-height: 14px;
                      img {
                        margin-right: 8px;
                        width: 18px;
                        height: 18px;
                      }
                    }
                  }
                }
              }
            }
            .right {
              font-size: 16px;

              font-weight: 500;
              color: #666666;
              span {
                margin-right: 4px;
                color: #e45555;
              }
            }
          }
          .second_row {
            margin-top: 18px;
            .second_row_top,
            .second_row_bottom {
              margin-bottom: 20px;
              display: flex;
              align-items: center;
              .one {
                width: 190px;
              }
              .one,
              .two {
                display: flex;
                align-items: center;

                .name_text {
                  margin-right: 14px;
                  font-size: 14px;

                  font-weight: 500;
                  color: #666666;
                }
                .value_text {
                  font-size: 14px;

                  font-weight: 500;
                  color: #666666;
                  &.flex {
                    display: flex;
                    align-items: center;
                    .img_one {
                      width: 22px;
                      height: 16px;
                    }
                    .img_two {
                      margin: 0 10px;
                      width: 22px;
                      height: 22px;
                    }
                    .img_three {
                      width: 22px;
                      height: 20px;
                    }
                  }
                }
                .green {
                  font-size: 14px;

                  font-weight: 500;
                  color: #00c27a;
                }
              }
            }
          }
          .three_row {
            .tip_tit {
              font-size: 14px;

              font-weight: 500;
              color: #666666;
            }
            .tip_desc {
              margin-top: 17px;
              font-size: 14px;

              font-weight: 500;
              color: #666666;
            }
            .tip_li {
              margin-top: 27px;
              font-size: 14px;

              font-weight: 500;
              color: #666666;
            }
          }
        }
        .right_section {
          padding: 30px 40px;
          width: 482px;
          height: 100%;
          border-left: 1px solid #e0e0e0;
          box-sizing: border-box;
          .select_item {
            margin-top: 16px;
            &:first-child {
              margin-top: 0;
            }
            .first {
              margin-bottom: 12px;
              font-size: 14px;

              font-weight: 500;
              color: #666666;
            }
            .second {
              width: 404px;
              height: 50px;
              border-radius: 6px;

              .border_input {
                display: flex;
                align-items: center;
                padding: 0 12px;
                width: 100%;
                height: 100%;
                border: 1px solid #f1f1f1;
                box-sizing: border-box;

                border-radius: 6px;
                input {
                  flex: 1;
                  height: 48px;
                  line-height: 48px;
                  box-sizing: border-box;
                  outline: none;
                  border: none;
                  font-size: 12px;

                  font-weight: 500;
                  color: #999999;
                }
                .all_btn {
                  margin-left: 4px;
                  font-size: 14px;

                  font-weight: 500;
                  color:var(--font-primary-color);
                }
                .coin_text {
                  margin-left: 10px;
                  font-size: 16px;

                  font-weight: 500;
                  color: #666666;
                }
              }
              .el-select {
                width: 100%;
                .el-input {
                  width: 100%;
                  input {
                    padding-left: 12px;
                    box-sizing: border-box;
                    width: 100%;
                    height: 50px;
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
            .three {
              margin-top: 8px;
              // line-height: 20px;
              text-align: right;
              font-size: 12px;

              font-weight: 500;
              color: #999999;
              span {
                margin-left: 10px;
                color:var(--font-primary-color);
              }
            }
          }
          .btn_row {
            margin-top: 26px;
            display: flex;
            align-items: center;
            .red_btn {
              line-height: 48px;
              text-align: center;
              width: 230px;
              height: 48px;
              background: #e45555;
              border-radius: 4px;
              font-size: 16px;

              font-weight: 500;
              color: #ffffff;
            }
            .green_btn {
              line-height: 48px;
              text-align: center;
              width: 230px;
              height: 48px;
              border-radius: 4px;
              font-size: 16px;

              font-weight: 500;
              color: #ffffff;
              background: #00c27a;
            }
            .grey_btn {
              margin-left: 26px;
              width: 142px;
              height: 48px;
              background: #b9b9b9;
              border-radius: 4px;
              font-size: 16px;

              font-weight: 500;
              color: #ffffff;
              line-height: 48px;
              text-align: center;
            }
          }
        }
      }
    }
    .list_container {
      margin-top: 20px;
      width: 100%;

      .tit_row {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 10px;
        border-bottom: 1px solid #eee;
        .col {
          font-size: 14px;

          font-weight: 500;
          color: #666666;
          &.one {
            // width: 274px;
            width: 304px;
          }
          &.two {
            width: 312px;
          }
          &.three {
            width: 200px;
          }
          &.foure {
            // width: 226px;
            width: 186px;
          }
          &.five {
            // text-align: right;
            // width: 105px;
            flex: 1;
          }
          // &.six {
          //   flex: 1;
          // }
        }
      }
      .list {
        width: 100%;
        .li {
          // margin-top: 10px;
          border-bottom: 1px solid #eee;
          &.one {
            // width: 274px;
            width: 304px;
          }
          &.two {
            width: 312px;
          }
          &.three {
            width: 200px;
          }
          &.foure {
            // width: 226px;
            width: 186px;
          }
          &.five {
            // width: 105px;
            // text-align: right;
            flex: 1;
          }
          .top_block {
            height: 74px;
            display: flex;
            align-items: center;
            background: #ffffff;
            border-radius: 6px;

            .one {
              display: flex;
              align-items: center;
              .icon {
                position: relative;
                margin: 0 10px 0 8px;
                width: 46px;
                height: 46px;

                img {
                  width: 46px;
                  height: 46px;
                  border-radius: 50%;
                }
                .img_icon {
                  width: 46px;
                  height: 46px;
                  line-height: 46px;
                  text-align: center;
                  color: #fff;
                  background-color:var(--font-primary-color);
                  border-radius: 50%;
                }
                .dian {
                  position: absolute;
                  bottom: 0;
                  right: 0;
                  width: 8px;
                  height: 8px;
                  background: #56db93;
                  border: 1px solid #ffffff;
                  border-radius: 50%;
                }
              }
              .right_box {
                // width: 210px;
                width: 240px;

                .one_row {
                  display: flex;
                  align-items: center;
                  margin-bottom: 10px;
                  .tit {
                    display: block;

                    font-size: 14px;

                    font-weight: 500;
                    color:var(--font-primary-color);
                    &:hover {
                      color: #0d42e4;
                    }
                  }
                  .business_img {
                    margin-left: 8px;

                    width: 18px;
                    height: 18px;
                  }
                }
                .desc {
                  font-size: 12px;

                  font-weight: 500;
                  color: #999999;
                }
              }
            }
            .two {
              width: 312px;
              .first {
                margin-bottom: 10px;
              }
              .first,
              .second {
                .tit {
                  margin-right: 10px;
                  font-size: 14px;

                  font-weight: 500;
                  color: #999999;
                }
                .desc {
                  font-size: 14px;

                  font-weight: 500;
                  color: #666666;
                }
              }
            }
            .three {
              width: 200px;
              font-size: 18px;
              font-family: PingFangSC-Semibold, PingFang SC;
              font-weight: 600;
              color: #00c27a;
            }
            .foure {
              // width: 226px;
              width: 186px;
              display: flex;
              align-items: center;
              .img_one {
                margin-right: 10px;
                width: 20px;
                height: 20px;
              }
              // .img_two {
              //   margin: 0 10px;
              //   width: 22px;
              //   height: 22px;
              // }
              // .img_three {
              //   width: 22px;
              //   height: 20px;
              // }
            }
            .five {
              flex: 1;
              .btn {
                width: 142px;
                height: 32px;
                line-height: 32px;
                border-radius: 4px;
                color: #fff;
                text-align: center;
                cursor: pointer;
                &.green {
                  background: #00c27a;
                }
                &.red {
                  background: #e45555;
                }
                &.grey {
                  background: #b9b9b9;
                }
              }
            }
            &.active {
              .five {
                .btn {
                  background: #b9b9b9;
                }
              }
            }
          }
          .bottom_block {
            .detail_block {
              margin: 10px auto 20px;
              // width: 1152px;
              width: 100%;
              height: 430px;
              border-radius: 6px;
              // border: 1px solid #e0e0e0;
              display: flex;
              background-color: #fff;
              // align-items: center;
              .left_section {
                padding: 18px 45px 18px 13px;
                box-sizing: border-box;
                flex: 1;
                .first_row {
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  .left {
                    .one {
                      display: flex;
                      align-items: center;
                      .icon {
                        position: relative;
                        margin: 0 10px 0 0px;
                        width: 46px;
                        height: 46px;
                        // background: var( --background-primary-color);

                        img {
                          width: 46px;
                          height: 46px;
                          border-radius: 50%;
                        }
                        .dian {
                          position: absolute;
                          bottom: 0;
                          right: 0;
                          width: 8px;
                          height: 8px;
                          background: #56db93;
                          border: 1px solid #ffffff;
                          border-radius: 50%;
                        }
                      }
                      .right_box {
                        display: flex;
                        align-items: center;
                        .tit {
                          margin-right: 8px;
                          // margin-bottom: 10px;
                          font-size: 16px;

                          font-weight: 500;
                          color:var(--font-primary-color);
                          line-height: 16px;
                        }
                        .desc {
                          font-size: 12px;

                          font-weight: 500;
                          color: #999999;
                          line-height: 14px;
                          display: flex;
                          align-items: center;
                          .business_box {
                            margin-right: 16px;
                            display: flex;
                            align-items: center;
                            font-size: 14px;

                            font-weight: 500;
                            color: #f19d30;
                            line-height: 14px;
                            img {
                              margin-right: 8px;
                              width: 18px;
                              height: 18px;
                            }
                          }
                        }
                      }
                    }
                  }
                  .right {
                    font-size: 16px;

                    font-weight: 500;
                    color: #666666;
                    span {
                      margin-right: 4px;
                      color: #e45555;
                    }
                  }
                }
                .second_row {
                  margin-top: 18px;
                  .second_row_top,
                  .second_row_bottom {
                    margin-bottom: 20px;
                    display: flex;
                    align-items: center;
                    .one {
                      width: 190px;
                    }
                    .one,
                    .two {
                      display: flex;
                      align-items: center;

                      .name_text {
                        margin-right: 14px;
                        font-size: 14px;

                        font-weight: 500;
                        color: #666666;
                      }
                      .value_text {
                        font-size: 14px;

                        font-weight: 500;
                        color: #666666;
                        &.flex {
                          display: flex;
                          align-items: center;
                          .img_one {
                            margin-right: 10px;
                            width: 20px;
                            height: 20px;
                          }
                          // .img_two {
                          //   margin: 0 10px;
                          //   width: 22px;
                          //   height: 22px;
                          // }
                          // .img_three {
                          //   width: 22px;
                          //   height: 20px;
                          // }
                        }
                      }
                      .green {
                        font-size: 14px;

                        font-weight: 500;
                        color: #00c27a;
                      }
                    }
                  }
                }
                .three_row {
                  .tip_tit {
                    font-size: 14px;

                    font-weight: 500;
                    color: #666666;
                  }
                  .tip_desc {
                    margin-top: 17px;
                    font-size: 14px;

                    font-weight: 500;
                    color: #666666;
                  }
                  .tip_li {
                    margin-top: 27px;
                    font-size: 14px;

                    font-weight: 500;
                    color: #666666;
                  }
                }
              }
              .right_section {
                padding: 30px 40px;
                width: 482px;
                height: 100%;
                border-left: 1px solid #e0e0e0;
                box-sizing: border-box;
                .select_item {
                  margin-top: 16px;
                  input::placeholder {
                    color: #aaa !important;
                  }
                  &:first-child {
                    margin-top: 0;
                  }
                  .first {
                    margin-bottom: 12px;
                    font-size: 14px;

                    font-weight: 500;
                    color: #666666;
                  }
                  .second {
                    width: 404px;
                    height: 50px;
                    border-radius: 6px;

                    .border_input {
                      display: flex;
                      align-items: center;
                      padding: 0 12px;
                      width: 100%;
                      height: 100%;
                      border: 1px solid #f1f1f1;
                      box-sizing: border-box;

                      border-radius: 6px;
                      input {
                        flex: 1;
                        height: 48px;
                        line-height: 48px;
                        box-sizing: border-box;
                        outline: none;
                        border: none;
                        font-size: 12px;

                        font-weight: 500;
                        color: #999999;
                      }
                      .all_btn {
                        margin-left: 4px;
                        font-size: 14px;

                        font-weight: 500;
                        color:var(--font-primary-color);
                        cursor: pointer;
                      }
                      .coin_text {
                        margin-left: 10px;
                        font-size: 16px;

                        font-weight: 500;
                        color: #666666;
                      }
                    }
                    .el-select {
                      width: 100%;
                      .el-input {
                        width: 100%;
                        input {
                          padding-left: 12px;
                          box-sizing: border-box;
                          width: 100%;
                          height: 50px;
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
                  .three {
                    margin-top: 8px;
                    // line-height: 20px;
                    text-align: right;
                    font-size: 12px;

                    font-weight: 500;
                    color: #999999;
                    span {
                      margin-left: 10px;
                      color:var(--font-primary-color);
                      cursor: pointer;
                    }
                  }
                }
                .btn_row {
                  margin-top: 26px;
                  display: flex;
                  align-items: center;
                  .red_btn {
                    line-height: 48px;
                    text-align: center;
                    width: 230px;
                    height: 48px;
                    background: #e45555;
                    border-radius: 4px;
                    font-size: 16px;

                    font-weight: 500;
                    color: #ffffff;
                    cursor: pointer;
                  }
                  .green_btn {
                    line-height: 48px;
                    text-align: center;
                    width: 230px;
                    height: 48px;
                    border-radius: 4px;
                    font-size: 16px;

                    font-weight: 500;
                    color: #ffffff;
                    background: #00c27a;
                    cursor: pointer;
                  }
                  .grey_btn {
                    margin-left: 26px;
                    width: 142px;
                    height: 48px;
                    background: #b9b9b9;
                    border-radius: 4px;
                    font-size: 16px;

                    font-weight: 500;
                    color: #ffffff;
                    line-height: 48px;
                    text-align: center;
                    cursor: pointer;
                  }
                }
              }
            }
          }
        }
      }
      .pagination_row {
        width: 100%;
        text-align: right;
        margin-top: 24px;
      }
    }
  }
  .freetrade_mask_card {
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
      padding-top: 0px;

      // 内容区
      .ad_card_block {
        width: 100%;
        background-color: #ffffff;

        .second_row {
          margin: 24px 0 16px;
          .li {
            margin-bottom: 10px;
            font-size: 14px;
            font-family: PingFangSC-Semibold, PingFang SC;
            font-weight: 500;
            color: #666666;
            display: flex;
            align-items: center;
            span {
              margin-right: 6px;
              font-weight: 600;
              color:var(--font-primary-color);
            }
          }
        }

        .three_btn {
          margin-top: 26px;
          width: 370px;
          height: 40px;
          line-height: 40px;
          text-align: center;
          color: #ffffff;
          background: var( --background-primary-color);
          border-radius: 6px;
        }
      }
    }
  }
}
</style>
