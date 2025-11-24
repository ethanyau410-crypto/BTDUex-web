<template>
<div>
  <div class="free_trade_nav">
    <div class="tab_block maxWidth sides">
      <!-- 买卖 -->
      <div class="trade_type">
        <div
          class="li"
          :class="{ active: curType == 1 }"
          @click.stop="tabType(1)"
        >
          {{ $t("freetrade.t1") }}
        </div>

        <div class="li" :class="{ active: curType == 2 }" @click.stop="tabType(2)">
          {{ $t("freetrade.t2") }}
        </div>
      </div>
      <!-- 币种分类 -->
      <div class="trade_cate" v-if="coinList.length">
        <div
          class="li"
          :class="{ active: curCoin == index }"
          v-for="(item, index) in coinList"
          :key="index"
          @click.stop="tabCoin(item.unit, index)"
        >
          {{ item.unit }}
        </div>
      </div>
    </div>
  </div>
  <div class="free_trade" v-loading="allCoinLoading">
    <!-- tab栏 -->
    <div class="tab_block maxWidth sides">
      <div class="option_row">
        <el-select
          v-model="params.fiat"
          filterable
          :placeholder="$t('freetrade.t4')"
          @change="tabFiat()"
        >
          <el-option
            v-for="item in fiatList"
            :key="item.name"
            :label="item.name"
            :value="item.name"
          >
          </el-option>
        </el-select>
      </div>
      <el-dropdown
        class="update_btn"
        @command="changeUpdateType"
        trigger="click"
      >
        <div class="btn-opts el-dropdown-link">
          <!-- <img
            class="update_img"
            src="@/assets/imgs/cardBuyCoins/update.png"
            alt=""
          /> -->
          <span v-if="updateTime">
            {{ downTime }}
          </span>
          {{ curUpdateType }}
        </div>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item
            :command="item"
            v-for="(item, index) in updateTypeList"
            :key="index"
            >{{ item.name }}</el-dropdown-item
          >
          <!-- <el-dropdown-item command="cn">CN</el-dropdown-item> -->
          <!-- <el-dropdown-item command="en">EN</el-dropdown-item> -->
          <!-- <el-dropdown-item command="kor" divided>KOR</el-dropdown-item> -->
        </el-dropdown-menu>
      </el-dropdown>
    </div>
    <!-- 内容区 -->
    <div class="trade_container maxWidth">
      <!-- 筛选区 -->
      <!-- <div class="top_block">
        <div class="section_style section_center">
          <div class="name">{{ $t("freetrade.t3") }}</div>
        </div>
      </div> -->
      <div class="list_container">
        <div class="tit_row">
          <div class="col one">{{ $t("freetrade.t5") }}</div>
          <div class="col two">{{ $t("freetrade.t6") }}</div>
          <div class="col three">{{ $t("freetrade.t7") }}</div>
          <div class="col foure">{{ $t("freetrade.t8") }}</div>
          <div class="col five">
            {{ $t("freetrade.t9") }}
            <span>{{ $t("freetrade.t10") }}</span>
          </div>
          <!-- <div class="col six"></div> -->
        </div>

        <div class="list" v-if="orderList.length">
          <!-- <transition-group name="list" tag="p"> -->

          <div class="li" v-for="(item, index) in orderList" :key="index">
            <!--  v-if="curListIndex != index" -->
            <div class="top_block">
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
                    <div @click.stop="toMerchantPage(item)" class="tit">
                      {{ item.merchantName }}
                    </div>
                    <img
                      class="business_img"
                      src="@/assets/imgs/currency/business.png"
                      alt=""
                    />
                  </div>
                  <div class="desc">
                    {{ item.merchantTxNumber }} {{ $t("freetrade.t11") }} |
                    {{ item.merchantTurnoverRate }} {{ $t("freetrade.t12") }}
                  </div>
                </div>
              </div>

              <div class="col two">
                <div class="first">
                  <span class="tit">{{ $t("freetrade.t13") }}</span
                  ><span class="desc"
                    >{{ item.quantity | formatNumber }}
                    {{ item.coinUnit }}</span
                  >
                </div>
                <div class="second">
                  <span class="tit">{{ $t("freetrade.t14") }}</span>
                  <!-- {{
                      (item.minLimit * item.price) | formatFiatNumber
                    }}-{{
                      (item.maxLimit * item.price) | formatFiatNumber
                    }} -->
                  <span class="desc">
                    {{ item.minFiatLimit }}-{{ item.maxFiatLimit }}

                    {{ item.fiat }}</span
                  >
                </div>
              </div>

              <div class="col three">
                {{ item.price }}
              </div>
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
                  v-if="curType == 1 && (!item.limit || item.limit.length == 0)"
                  @click.stop="toDetailCheck(item, index)"
                >
                  {{ $t("bar.t9") }} {{ item.coinUnit }}
                </div>
                <div
                  class="btn red"
                  v-if="curType == 2 && (!item.limit || item.limit.length == 0)"
                  @click.stop="toDetailCheck(item, index)"
                >
                  {{ $t("bar.t10") }} {{ item.coinUnit }}
                </div>

                <div
                  @click.stop="showNoPowerPop(item)"
                  v-if="item.limit && item.limit.length > 0"
                  class="btn grey"
                >
                  {{ $t("freetrade.t17") }}
                </div>
              </div>
            </div>
            <pop v-if="curListIndex == index" @input="closeDetail()">
              <template #header>
                {{
                  curType == 1 ?  $t("freetrade.t1") : $t("freetrade.t2")
                }} {{ coinList[curCoin].unit }}
                <span class="headerTips">Buyer payment time is 15 minutes</span>
                <!-- <router-link
                  :to="{ path: '/userasset', query: { type: 3 } }"
                  class="headerLink"
                >
                {{ $t("withdrawal.t26") }}
                </router-link> -->
              </template>
              <!-- <template #footer>
                <div class="footer_four">
                  <div>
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
                  </div>
                  <div class="three_row" @click.stop="toWithdrawal()">
                    {{ $t("withdrawal.t25") }}
                  </div>
                </div>
              </template> -->
              <template #content>
                <div class="bottom_block">
                  <div class="detail_block">
                    <div class="left_section">
                      <div class="first_row">
                        <div class="left">
                          <div class="col one">
                            <div class="icon">
                              <img
                                v-if="curDetailItem.merchantAvatar"
                                :src="curDetailItem.merchantAvatar"
                                alt=""
                              />
                              <div v-else class="img_icon">
                                {{ item.merchantName.slice(0, 1) }}
                              </div>
                              <div class="dian"></div>
                            </div>
                            <div class="right_box">
                              <div class="tit" @click.stop="toMerchantPage(item)">
                                <div class="business_box">
                                  <img
                                    src="@/assets/imgs/currency/business.png"
                                    alt=""
                                  />
                                </div>
                                {{ curDetailItem.merchantName }}
                              </div>
                              <div class="desc">
                                {{ curDetailItem.merchantTxNumber }}
                                {{ $t("freetrade.t11") }} |
                                {{ curDetailItem.merchantTurnoverRate }}
                                {{ $t("freetrade.t12") }}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="right">
                          <span>{{ timeDown }}S</span>{{ $t("freetrade.t18") }}
                        </div>
                      </div>
                      <div class="second_row">
                        <div class="second_row_top">
                          <div class="one">
                            <div class="name_text">{{ $t("freetrade.t19") }}</div>
                            <div class="value_text green">
                              {{ curDetailItem.price | formatNumber }}
                              {{ curDetailItem.fiat }}
                            </div>
                          </div>
                          <div class="two">
                            <div class="name_text">{{ $t("freetrade.t20") }}</div>
                            <div class="value_text">
                              {{ curDetailItem.quantity }}
                              {{ curDetailItem.coinUnit }}
                            </div>
                          </div>
                        </div>
                        <div class="second_row_bottom">
                          <div class="two">
                            <div class="name_text">{{ $t("freetrade.t22") }}</div>
                            <!-- {{
                                (
                                  parseFloat(curDetailItem.minLimit) * parseFloat(curDetailItem.price)
                                )|formatFiatNumber
                              }}~{{
                                (
                                  parseFloat(curDetailItem.maxLimit) * parseFloat(curDetailItem.price)
                                )|formatFiatNumber
                              }} -->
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
                          </div>
                          <div class="one">
                            <div v-if="curType == 1" class="name_text">
                              {{ $t("freetrade.t21") }}
                            </div>
                            <div v-if="curType == 2" class="name_text">
                              {{ $t("freetrade.t8") }}
                            </div>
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
                        </div>
                      </div>
                      <div class="three_row" v-if="curDetailItem.remark">
                        <div class="tip_tit">{{ $t("freetrade.t23") }}</div>
                        <div class="tip_desc">
                          {{ curDetailItem.remark }}
                        </div>
                      </div>
                    </div>
                    <div class="right_section" v-if="curType == 1">
                      <div class="select_item">
                        <div class="first">{{ $t("freetrade.t24") }}</div>
                        <div class="second">
                          <div class="border_input">
                            <input
                              type="text"
                              :placeholder="$t('freetrade.t25')"
                              v-model.trim="buyParams.amount"
                              @input="buyAmountInput()"
                              @focus="focusAmount()"
                            />
                            <div class="coin_text">{{ params.fiat }}</div>
                          </div>
                        </div>
                      </div>

                      <div class="select_item">
                        <div class="first">{{ $t("freetrade.t26") }}</div>
                        <div class="second">
                          <div class="border_input">
                            <input
                              type="text"
                              :placeholder="$t('freetrade.t27')"
                              v-model.trim="buyParams.num"
                              @input="buyNumInput()"
                              @focus="focusNum()"
                            />
                            <div class="coin_text">
                              {{ coinList[curCoin].unit }}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div class="select_item">
                        <div class="first">{{ $t("freetrade.t8") }}</div>
                        <div class="second">
                          <el-select
                            v-model="tradeParams.payModeId"
                            :placeholder="$t('freetrade.t4')"
                            @change="tabPayMent()"
                          >
                            <!-- :disabled="!item.hasPayMent" -->
                            <el-option
                              v-for="item in curDetailItem.payMode"
                              :key="item.id"
                              :label="item.sName"
                              :value="item.id"
                            >
                            </el-option>
                          </el-select>
                        </div>
                      </div>
                      <div class="btn_row">
                        <div class="grey_btn" @click.stop="closeDetail()">
                          {{ $t("freetrade.t45") }}
                        </div>
                        <div class="green_btn" @click.stop="toTrade()">
                          {{ $t("freetrade.t1") }} {{ coinList[curCoin].unit }}
                        </div>
                      </div>
                    </div>
                    <div class="right_section" v-if="curType == 2">
                      <div class="select_item">
                        <div class="first">{{ $t("freetrade.t33") }}</div>
                        <div class="second">
                          <div class="border_input">
                            <input
                              type="text"
                              :placeholder="$t('freetrade.t34')"
                              v-model.trim="sellParams.amount"
                              @input="sellAmountInput()"
                              @focus="focusAmount()"
                            />
                            <div class="coin_text">{{ params.fiat }}</div>
                          </div>
                        </div>
                      </div>
                      <div class="select_item">
                        <div class="first">{{ $t("freetrade.t28") }}</div>
                        <div class="second">
                          <div class="border_input">
                            <input
                              type="text"
                              :placeholder="$t('freetrade.t29')"
                              v-model.trim="sellParams.num"
                              @input="sellNumInput()"
                              @focus="focusNum()"
                            />
                            <div class="all_btn" @click.stop="allSell()">
                              {{ $t("freetrade.t30") }}
                            </div>
                            <div class="coin_text">
                              {{ coinList[curCoin].unit }}
                            </div>
                          </div>
                        </div>
                        <div class="three">
                          {{ $t("freetrade.t31") }}：{{
                            canSellBalanceData.balance
                          }}
                          {{ coinList[curCoin].unit
                          }}<router-link
                            style="color:var(--font-primary-color); margin-left: 10px"
                            :to="{ path: '/userasset', query: { isTransfer: 1 } }"
                            >{{ $t("freetrade.t32") }}</router-link
                          >
                        </div>
                      </div>
                      <div class="select_item">
                        <div class="first">{{ $t("freetrade.t21") }}</div>
                        <div class="second">
                          <el-select
                            v-model="tradeParams.payModeId"
                            @change="tabPayMent('sell')"
                            :placeholder="$t('freetrade.t4')"
                          >
                            <!-- :disabled="!item.hasPayMent" -->
                            <el-option
                              v-for="item in curDetailItem.payMode"
                              :key="item.id"
                              :label="item.sName"
                              :value="item.id"
                            >
                            </el-option>
                          </el-select>
                        </div>
                      </div>
                      <div class="btn_row">
                        <div class="grey_btn" @click.stop="closeDetail()">
                          {{ $t("freetrade.t45") }}
                        </div>
                        <div class="red_btn" @click.stop="toTrade()">
                          {{ $t("freetrade.t2") }} {{ coinList[curCoin].unit }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </template>
            </pop>
          </div>

          <!-- </transition-group> -->
        </div>

        <listNone v-if="!orderList.length" :text="$t('freetrade.t35')" />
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
    <!-- 订单确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="$t('freetrade.t46')"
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
            <span>*</span>{{ $t("freetrade.t36") }}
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
            <span>*</span>{{ $t("freetrade.t37") }}
            {{ curNoPowerItem.memberLimit.regNum }} {{ $t("freetrade.t38") }}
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
            <span>*</span>{{ $t("freetrade.t39") }}
            {{ curNoPowerItem.memberLimit.txNum }} {{ $t("freetrade.t40") }}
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
            <span>*</span>{{ $t("freetrade.t41") }}
            {{ curNoPowerItem.memberLimit.coinNum }}
            {{ curNoPowerItem.coinUnit }}
          </div>
        </div>

        <div class="three_btn" @click.stop="isShowOptionPop = false">
          {{ $t("freetrade.t42") }}
        </div>
      </div>
    </el-dialog>

    <!-- 添加支付方式框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="$t('express.t33')"
      :visible.sync="showAddPayPop"
      custom-class="freetrade_mask_card"
      width="418px"
      center
    >
      <div class="ad_card_block">
        <div class="no_payment_tip">
          {{ $t("freetrade.t43") }}
        </div>
        <div class="three_btn" @click.stop="toAddPayMent()">
          {{ $t("freetrade.t44") }}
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
</div>
</template>

<script>
// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";
import myUtils from "@/lib/utils/myutils.js";
import pop from "@/components/dialog/index.vue"
export default {
  components: {
    pop,
    ConfirmPop: () => {
      return import("@/components/confirmpop/index.vue");
    }
    // VueElementLoading
  },
  data() {
    return {
      allCoinLoading: true,
      totalPage: 10,
      totalNum: 100,
      isLast: false,
      localFiat: "",
      isShowFiatLimit: true, // 当前展示的限额单位(法币,币币)
      openTimer: null, //展开定时器
      timeDown: 45, //展开倒计时
      isShowOptionPop: false,
      // showDetailBlock: false, //详情模块
      curType: 1, //1买2卖
      curCoin: 0, //tab栏当前币种
      coinList: [{ id: 1, unit: "BTC" }],
      fiatList: [], // 法币下拉列表
      orderList: [], //订单列表
      curNoPowerItem: {}, //当前已设限item
      showAddPayPop: false,
      canSellBalanceData: {}, //余额
      params: {
        advertiseType: 0,
        coin: "",
        fiat: "",
        pageModel: {
          pageNo: 1,
          pageSize: 10
        }
      },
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

      tradeParams: {
        amount: "",
        buyType: 1,
        id: "",
        payModeId: 1
      },
      curDetailItem: {}, //当前要购买的item
      curListIndex: -1, //展开的列表索引

      myPayMentList: [],
      payMethodsValue: "",

      isHiddenAd: false, //是否隐藏广告

      currentPage: 1, //分页
      downTime: 0,
      updateTime: 0,
      downTimer: null,
      autoUpdateTimer: null,
      curUpdateType: this.$t("freetrade.t53"),
      updateTypeList: [
        { id: 0, name: this.$t("freetrade.t53") },
        { id: 1, name: this.$t("freetrade.t54") },
        { id: 2, name: this.$t("freetrade.t55") },
        { id: 3, name: this.$t("freetrade.t56") }
      ],
      willOpen: {}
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

  methods: {
    offShelfFunc() {},
    changeUpdateTime() {
      if (this.autoUpdateTimer) {
        clearInterval(this.autoUpdateTimer);
        this.autoUpdateTimer = null;
      }
      this.downTime = Math.floor(this.updateTime / 1000);

      if (this.downTimer) {
        clearInterval(this.downTimer);
        this.downTimer = null;
      }
      // if (this.downTime>0) {
      this.downTimer = setInterval(() => {
        if (this.downTime > 0) {
          this.downTime--;
        }
        if (this.downTime <= 0) {
          this.downTime = Math.floor(this.updateTime / 1000);
        }
      }, 1000);
      // }

      this.autoUpdateTimer = setInterval(() => {
        this.getOrderList();
      }, this.updateTime);
    },
    // 切换刷新时间
    changeUpdateType(item) {
      // console.log("item", item.id);
      // this.curUpdateType = this.updateTypeList[item.id].name;
      switch (item.id) {
        case 0:
          this.updateTime = 0;
          this.curUpdateType = this.updateTypeList[item.id].name;
          if (this.autoUpdateTimer) {
            clearInterval(this.autoUpdateTimer);
            this.autoUpdateTimer = null;
            this.updateTime = 0;
          }
          if (this.downTimer) {
            clearInterval(this.downTimer);
            this.downTimer = null;
          }
          break;
        case 1:
          this.updateTime = 5000;
          // this.curUpdateType = this.updateTypeList[item.id].name;
          this.changeUpdateTime();
          break;
        case 2:
          this.updateTime = 10000;
          // this.curUpdateType = this.updateTypeList[item.id].name;
          this.changeUpdateTime();
          break;
        case 3:
          this.updateTime = 20000;
          // this.curUpdateType = this.updateTypeList[item.id].name;
          this.changeUpdateTime();
          break;

        default:
          break;
      }

      if (item.id) {
        // this.curUpdateType = this.downTime + this.$t("freetrade.t57");
        this.curUpdateType = this.$t("freetrade.t57");
      }
    },
    toMerchantPage(item) {
      return
      if (item.merchantId == this.gloablUserInfo.id) {
        this.$router.push("/setting");
      } else {
        this.$router.push({
          path: "/businessofclient",
          query: { mid: item.merchantId }
        });
      }
    },
    toAddPayMent() {
      this.showAddPayPop = false;
      this.$router.push({ path: "/setting" });
    },

    allSell() {
      var curScale = +this.coinList[this.curCoin].coinScale;

      // 余额大于订单数量
      if (
        parseFloat(this.canSellBalanceData.balance) >
        parseFloat(this.curDetailItem.quantity)
      ) {
        this.sellParams.num = this.curDetailItem.quantity.toString();
      } else {
        this.sellParams.num = this.canSellBalanceData.balance.toString();
      }

      if (
        parseFloat(this.sellParams.num) * parseFloat(this.curDetailItem.price) >
        parseFloat(this.curDetailItem.maxFiatLimit)
      ) {
        console.log("3333", curScale);
        this.sellParams.amount = this.computeFiatNumber(
          this.curDetailItem.maxFiatLimit
        );
        this.sellParams.num = this.computeFiatNumber(
          this.curDetailItem.maxFiatLimit /
            parseFloat(this.curDetailItem.price),
          curScale
        );
      } else {
        this.sellNumInput();
      }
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
      var curScale = this.coinList[this.curCoin].coinScale;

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
      var curScale = +this.coinList[this.curCoin].coinScale;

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
      var curScale = this.coinList[this.curCoin].coinScale;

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
      var curScale = +this.coinList[this.curCoin].coinScale;

      var dian = this.sellParams.num.indexOf(".");

      var floatLength = this.sellParams.num.slice(dian).length;

      if (dian != -1 && floatLength > curScale) {
        this.sellParams.num = this.computeFiatNumber(
          parseFloat(this.sellParams.num),
          curScale
        );
      }
      // var dian = this.sellParams.num.indexOf(".");
      if (dian == -1) {
        this.sellParams.num = this.sellParams.num.slice(0, 13);
      }
      if (dian >= 13) {
        this.sellParams.num =
          this.sellParams.num.slice(0, 13) + this.sellParams.num.slice(dian);
      }

      this.sellParams.amount = this.computeFiatNumber(
        parseFloat(this.sellParams.num) * parseFloat(this.curDetailItem.price)
      );
    },

    // 法币保留2位小数,不四舍五入
    computeFiatNumber(value, floatLength = 2) {
      if (value && Number(value) != 0) {
        var numValue = Number(value);

        var filNUmber =
          Math.floor(
            computeFloatNum.multiply(numValue, Math.pow(10, floatLength))
          ) / Math.pow(10, floatLength);

        // Math.floor后结果为整数
        if (filNUmber.toString().indexOf(".") == -1) {
          return filNUmber + ".00";
        } else {
          // Math.floor后有小数 小数位不足2位
          var leng = filNUmber.toString().split(".")[1].length;

          if (leng == 1) {
            return filNUmber + "0";
          }
          // Math.floor后有小数 小数位满足2位
          return filNUmber;
        }
      } else {
        return "0.00";
      }
    },
    // 判断是否number类型
    checkNumType(value) {
      return typeof parseFloat(value) === "number" && !isNaN(value);
    },
    // 关闭详情按钮
    closeDetail() {
      this.curListIndex = -1;
      this.getOrderList();
    },
    //选择收付方式
    tabPayMent(type) {
      // 购买不需判断是否已添加该支付方式
      if (!type) {
        return;
      }

      var isHasPay = false;
      this.myPayMentList.forEach(ele => {
        if (ele.status == 1 && ele.pmId == this.tradeParams.payModeId) {
          console.log("this.tradeParams.payModeId", this.tradeParams.payModeId);
          isHasPay = true;
        }
      });
      if (!isHasPay) {
        this.showAddPayPop = true;
        // this.$message.error("请先绑定该支付方式");
      }
    },
    // 买卖切换
    tabType(value) {
      this.buyParams.amount = "";
      this.buyParams.num = "";
      this.sellParams.amount = "";
      this.sellParams.num = "";

      this.tradeParams.payModeId = 1;

      this.curType = value;
      this.params.pageModel.pageNo = 1;
      this.params.advertiseType = this.curType == 1 ? 0 : 1;

      this.curListIndex = -1;
      this.getOrderList();
      // this.getTransPrice();
    },
    // 币种切换
    tabCoin(id, index) {
      this.params.pageModel.pageNo = 1;
      this.curCoin = index;
      this.params.coin = id;
      // this.showDetailBlock = false;
      this.curListIndex = -1;
      this.getOrderList();
      // this.getTransPrice();
      this.getBalance();
    },
    //法币切换
    tabFiat() {
      localStorage.setItem("freeFiat", this.params.fiat);
      this.params.pageModel.pageNo = 1;
      // this.showDetailBlock = false;
      this.curListIndex = -1;
      this.getOrderList();
      // this.getTransPrice();
      this.getBalance();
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
    // 订单列表
    getOrderList(type) {
      var that = this;
      // that.$store.commit("user/updateLoading", true);
      this.params.advertiseType = this.curType == 1 ? 1 : 0;
console.log(' this.params', this.params)


      that.$Server
        .post("/pass/advertise/list", this.params)
        .then(res => {
          // that.$store.commit("user/updateLoading", false);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.totalPage = resData.totalPage;
            that.totalNum = resData.totalNum;

            that.isLast = resData.last;

            that.orderList = resData.content || [];
            console.log("that.orderList", that.orderList);

            if (type == "reGet" && that.curListIndex != -1) {
              that.orderList.forEach(ele => {
                if (ele.id == that.curDetailItem.id) {
                  that.curDetailItem = ele;
                  that.curDetailItem.payMode &&
                    that.curDetailItem.payMode.forEach(it => {
                      that.myPayMentList.forEach(j => {
                        if (j.status == 1 && it.id == j.pmId) {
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
                  // 卖
                  // if (this.curType != 1) {
                  that.curDetailItem.payMode.forEach((ele, index) => {
                    ele.sName = ele.name;
                    if (ele.hasPayMent == 1 && curCanUsePay == -1) {
                      curCanUsePay = ele.id;
                    }
                    if (this.curType != 1 && ele.hasPayMent != 1) {
                      // ele.name += " (未绑定)";
                      ele.sName =
                        ele.name + " (" + that.$t("express.t37") + ")";
                    }
                  });

                  // 过滤后第一个可使用的支付方式
                  that.tradeParams.payModeId = curCanUsePay;
                  // 都不支持则选第一个
                  if (that.tradeParams.payModeId == -1) {
                    that.tradeParams.payModeId =
                      that.curDetailItem.payMode[0].id;
                  }
                  // }
                }
              });
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
          console.log("订单列表-err", err);
        });
    },
    // 获取正常币法币币种
    getAllCoin() {
      var that = this;
      that.allCoinLoading = true;
      Promise.all([this.getCoinList(), this.getFiatList()]).then(res => {
        console.log("22222-----------res", res);
        if (res[0].data.code == 0) {
          var coinData =
            res[0] && res[0].data && res[0].data.data && res[0].data.data.coin
              ? res[0].data.data.coin
              : [];
          this.coinList = coinData;
          if (this.$route.query.coinId) {
            var isHas = false;
            this.coinList.forEach((ele, index) => {
              if (
                ele.name == this.$route.query.coinId ||
                ele.unit == this.$route.query.coinId
              ) {
                isHas = true;
                this.curCoin = index;
                this.params.coin = ele.unit;
              }
            });
            if (!isHas) {
              this.params.coin = coinData[0].unit;
            }
          } else {
            this.params.coin = coinData[0].unit;
          }
        } else {
          that.$message.error(res[0].data.message);
        }

        if (res[1].data.code == 0) {
          var fiatData =
            res[1] && res[1].data && res[1].data.data && res[1].data.data.fiat
              ? res[1].data.data.fiat
              : [];
          this.fiatList = fiatData;

          if (this.localFiat) {
            fiatData.forEach((ele, index) => {
              if (ele.name == this.localFiat) {
                this.params.fiat = ele.name;
              }
            });
            if(!this.params.fiat){
               this.params.fiat = fiatData[0].name;
            }
          } else {
            this.params.fiat = fiatData[0].name;
          }
          // this.params.fiat = fiatData[0].name;
        } else {
          that.$message.error(res[1].data.message);
        }
        that.allCoinLoading = false;
        that.getBalance();
        that.getOrderList();
        // that.getTransPrice();
      });
    },
    // 获取出售余额
    getBalance() {
      var that = this;
      var sendParams = {};
      // sendParams.coin = this.coinList[this.curSellCoinIndex].unit;
      sendParams.coin = this.params.coin;
      sendParams.type = 1;
      // sendParams.fiat = this.gloablCurShowFiat.name;
      sendParams.fiat = this.params.fiat;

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

    // 获取购买详情
    getOrderDetail(id) {
      var that = this;
      // this.params.advertiseType = this.curType == 1 ? 0 : 1;

      that.$Server
        .post("/pass/order/detail", { id: id })
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            // this.orderList = resData;
            // this.curDetailItem = resData;
            this.curDetailItem.price = resData.price;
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
            if (this.curType == 2) {
              this.$message.error(this.$t("express.t40"));
              this.$router.push({ path: "/account/center" });
              return false;
            }
            return true;
          } else if (res.data.code == 6111) {
            console.log("未实名认证");
            // 买
            if (this.curType == 1) {
              this.$message.error(this.$t("express.t39"));

              this.$router.push({ path: "/account/information" });
              return false;
            }
            return true;
          } else if (res.data.code == 6112) {
            console.log("未设置收款方式");

            if (this.curType == 2) {
              this.$message.error(this.$t("express.t41"));
              this.$router.push({ path: "/account/setting" });
              return false;
            }
            return true;
          } else if (res.data.code == 6113) {
            console.log("可用余额不足");
            if (this.curType == 2) {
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
    //     this.$message.error(this.$t("express.t38"));
    //     this.$router.push({ path: "/login" });
    //     return false;
    //   }

    //   // 买
    //   if (this.curType == 1 && this.gloablUserInfo.memberLevel < 1) {
    //     this.$message.error(this.$t("express.t39"));

    //     this.$router.push({ path: "/account/information" });
    //     return false;
    //   }
    //   // 卖出
    //   if (this.curType == 2 && !this.gloablUserInfo.jyPassword) {
    //     this.$message.error(this.$t("express.t40"));
    //     this.$router.push({ path: "/account/center" });
    //     return false;
    //   }
    //   1;
    //   if (this.curType == 2 && !this.myPayMentList.length) {
    //     this.$message.error(this.$t("express.t41"));
    //     this.$router.push({ path: "/setting" });
    //     return false;
    //   } else {
    //     return true;
    //   }
    // },

    // 已设限弹窗
    showNoPowerPop(item) {
      this.curNoPowerItem = item;
      this.isShowOptionPop = true; //广告提醒
    },
    // 展开详情

    toDetailCheck(item, index, type) {
      this.willOpen = {
        item: item,
        index: index
      };
      if (!type && item.priceType == 1) {
        // 价格浮动提示
        this.$refs.confirmPop.showPop();
        return;
      }
      this.toDetail();
    },

    // async toDetail(item, index) {
    async toDetail() {
      var that = this;
      var item = this.willOpen.item;
      var index = this.willOpen.index;

      this.tradeParams.payModeId = item.payMode[0].id;

      var ischecked = await this.orderCheck(item);
      console.log("ischecked", ischecked);

      // if (!this.checkRealStatus()) return;
      if (!ischecked) return;

      if (item.merchantId == this.gloablUserInfo.id) {
        this.$message.warning(this.$t("freetrade.t47"));
        return;
      }
      this.curDetailItem = item;
      this.curListIndex = index;
      this.buyParams.amount = "";
      this.buyParams.num = "";
      this.sellParams.amount = "";
      this.sellParams.num = "";

      this.curDetailItem.payMode.forEach(ele => {
        this.myPayMentList.forEach(j => {
          if (j.status == 1 && ele.id == j.pmId) {
            ele.hasPayMent = 1;
          }
        });
      });
      var curCanUsePay = -1;
      // 卖
      // if (this.curType != 1) {
      this.curDetailItem.payMode.forEach((ele, index) => {
        ele.sName = ele.name;
        if (ele.hasPayMent == 1 && curCanUsePay == -1) {
          curCanUsePay = ele.id;
        }

        if (this.curType != 1 && ele.hasPayMent != 1) {
          // if (ele.hasPayMent != 1) {
          // ele.name += " (未绑定)";
          ele.sName = ele.name + " (" + this.$t("express.t37") + ")";
        }
      });
      // }
      if (this.curType == 1) {
        that.tradeParams.payModeId = 0;
      } else {
      }
      // 过滤后第一个可使用的支付方式
      that.tradeParams.payModeId = curCanUsePay;

      console.log(" this.curDetailItem", this.curDetailItem);
      // 都不支持则选第一个
      if (that.tradeParams.payModeId == -1) {
        that.tradeParams.payModeId = this.curDetailItem.payMode[0].id;
      }

      this.startTimeDown();

      // this.isShowOptionPop = true; //广告提醒
      // this.showDetailBlock = true;
      // this.getOrderDetail(item);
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
          this.getOrderList("reGet");
          clearInterval(this.openTimer);
          this.openTimer = null;
          // this.getOrderDetail(this.curDetailItem.id)
        }
      }, 1000);
    },
    tabPage(value) {
      this.currentPage = value;
    },

    //购买/出售按钮
    toTrade: myUtils.throttle(function() {
      this.toTradeFunc();
    }, 1000),
    toTradeFunc() {
      var that = this;
      // if (!this.checkRealStatus()) return;
      // if (!this.orderCheck(item)) return;

      var isHas = false;
      // 卖
      if (this.curType != 1) {
        this.myPayMentList.forEach(ele => {
          if (ele.status == 1 && ele.pmId == this.tradeParams.payModeId) {
            isHas = true;
          }
        });

        if (!isHas) {
          // that.$message.error("请先添加该支付方式!");
          this.showAddPayPop = true;
          // that.$router.push({ path: "/setting" });
          return;
        }
      }

      // 买
      if (this.curType == 1) {
        if (this.buyParams.curInput == "amount") {
          this.tradeParams.amount = this.buyParams.amount;
          this.tradeParams.buyType = 1;
        } else {
          this.tradeParams.amount = this.buyParams.num;
          this.tradeParams.buyType = 2;
        }

        // 以金额购买
        if (this.isShowFiatLimit) {
          if (
            parseFloat(this.buyParams.amount) <
            parseFloat(that.curDetailItem.minFiatLimit)
          ) {
            that.$message.error(this.$t("freetrade.t48"));
            return;
          }
          if (
            parseFloat(this.buyParams.amount) >
            parseFloat(that.curDetailItem.maxFiatLimit)
          ) {
            that.$message.error(this.$t("freetrade.t49"));
            return;
          }
        }
        // 以数量购买
        if (!this.isShowFiatLimit) {
          if (
            parseFloat(this.buyParams.num) <
            parseFloat(that.curDetailItem.minLimit)
          ) {
            that.$message.error(this.$t("freetrade.t48"));
            return;
          }
          if (
            parseFloat(this.buyParams.num) >
            parseFloat(that.curDetailItem.maxLimit)
          ) {
            that.$message.error(this.$t("freetrade.t49"));
            return;
          }
        }
      }
      // 卖
      if (this.curType == 2) {
        if (this.sellParams.curInput == "amount") {
          this.tradeParams.amount = this.sellParams.amount;
          this.tradeParams.buyType = 1;
        } else {
          this.tradeParams.amount = this.sellParams.num;
          this.tradeParams.buyType = 2;
        }

        // 以金额出售
        if (this.isShowFiatLimit) {
          if (
            parseFloat(this.sellParams.amount) <
            parseFloat(that.curDetailItem.minFiatLimit)
          ) {
            that.$message.error(this.$t("freetrade.t50"));
            return;
          }
          if (
            parseFloat(this.sellParams.amount) >
            parseFloat(that.curDetailItem.maxFiatLimit)
          ) {
            that.$message.error(
              this.$t("freetrade.t51") + that.curDetailItem.maxFiatLimit
            );
            return;
          }
        }

        // 以数量出售
        if (!this.isShowFiatLimit) {
          if (
            parseFloat(this.sellParams.num) <
            parseFloat(that.curDetailItem.minLimit)
          ) {
            that.$message.error(this.$t("freetrade.t50"));
            return;
          }
          if (
            parseFloat(this.sellParams.num) >
            parseFloat(that.curDetailItem.maxLimit)
          ) {
            that.$message.error(this.$t("freetrade.t49"));
            return;
          }
        }
        if (
          parseFloat(this.sellParams.num) >
          parseFloat(that.canSellBalanceData.balance)
        ) {
          that.$message.error(
            this.$t("freetrade.t51") + that.canSellBalanceData.balance
          );
          return;
        }
      }
      this.tradeParams.advertiseType = this.curType == 1 ? 1 : 0;
      this.tradeParams.id = this.curDetailItem.id;

      if (!this.tradeParams.amount) {
        that.$message.error(this.$t("freetrade.t52"));
        return;
      }

      console.log("this.tradeParams", this.tradeParams);
      that.$Server
        .post("/pass/order/opt", this.tradeParams)
        .then(res => {
          console.log("time2", new Date().getTime());
          if (res.data.code == 0) {
            // var resData = res && res.data && res.data.data ? res.data.data : {};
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
    // 分页
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.getOrderList();
    }
  },
  created() {
    // 优先取本页设置的法币
    var localCahngeFiat = localStorage.getItem("freeFiat");

    if (localCahngeFiat) {
      this.localFiat = localCahngeFiat;
    } else {
      // 偏好设置
      var localFiat = localStorage.getItem("curFiatItem");
      localFiat = localFiat ? JSON.parse(localFiat) : {};

      this.localFiat = localFiat.name;
    }

    if (this.$route.query.type && this.$route.query.type == "sell") {
      this.curType = 2;
    }
    this.getMyPayMentList();
    this.getAllCoin();

    // 自动刷新
    // this.changeUpdateTime();
  },
  beforeDestroy() {
    if (this.autoUpdateTimer) {
      clearInterval(this.autoUpdateTimer);
      this.autoUpdateTimer = null;
    }
    if (this.downTimer) {
      clearInterval(this.downTimer);
      this.downTimer = null;
    }
    if (this.openTimer) {
      clearInterval(this.openTimer);
      this.openTimer = null;
    }
  }
};
</script>
<style lang="less" scoped>
/deep/ .el-loading-mask{
  top: 1px;
}
.free_trade_nav{
  height: 64px;
  background: #FFFFFF;
  box-shadow: 0px 1px 2px rgba(0,0,0,0.12);

  display: flex;
  justify-content: center;
  align-items: center;
  .tab_block {
    display: flex;
    align-items: center;

    width: 100%;
    height: 50px;
    border-radius: 9px;
    .trade_type {
      display: flex;
      align-items: center;
      border-radius: 16px;
      margin-right: 48px;
      .li {
        width: 116px;
        height: 32px;
        background: #FFFFFF;
        cursor: pointer;
        font-size: 14px;
        font-weight: 400;
        color: rgba(0,0,0,0.85);
        line-height: 22px;
        display: flex;
        justify-content: center;
        align-items: center;
        &:nth-child(1){
          border-radius: 16px 0 0 16px;
          border: 1px solid rgba(0,0,0,0.15);
        }
        &.active{
          background: #14B298;
          color: #FFFFFF;
          border-color: #14B298;
        }
        &:nth-child(2){
          border-radius: 0 16px 16px 0;
          border: 1px solid rgba(0,0,0,0.15);
          border-left: 0;
          &.active{
          background: #F95A50;
            color: #FFFFFF;
            border-color: #F95A50;
          }
        }

      }
    }
    .trade_cate {
      display: flex;
      align-items: center;

      .li {
        height: 32px;
        border-radius: 16px;
        margin-right: 16px;
        background: rgba(0,0,0,0.04);
        box-sizing: border-box;
        font-size: 14px;
        font-weight: 400;
        color: rgba(0,0,0,0.85);
        line-height: 22px;
        cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 0 16px;
        &.active {
          background: #222533;
          color: #fff;
          transition: all 0.5s ease;
        }
      }
    }
  }
}
.free_trade {
  padding-bottom: 76px;
  box-sizing: border-box;
  .tab_block {
    display: flex;
    justify-content: space-between;
    padding-top: 24px;
    padding-bottom: 20px;
    .option_row {
      display: flex;
      align-items: center;
      /deep/ input {
        width: 117px;
        height: 40px;
        background: rgba(0,0,0,0.04);
        border-radius: 22px;
        border: none;
        outline: none;
        padding: 0 12px;
        box-sizing: border-box;
        font-size: 14px;
        font-weight: 400;
        color: rgba(0,0,0,0.85);
        line-height: 24px;
      }
      .coin_unit {
        padding-right: 12px;
        box-sizing: border-box;
        height: 100%;
        line-height: 32px;
        font-size: 12px;

        font-weight: 500;
        color: #666666;
        background-color: #fff;
      }
      .search_btn {
        width: 60px;
        height: 32px;
        line-height: 32px;
        background: #6883e3;
        border-radius: 0px 4px 4px 0px;

        text-align: center;
        font-size: 12px;

        font-weight: 500;
        color: #ffffff;
        cursor: pointer;
      }
    }
    .update_btn {
      box-sizing: border-box;
      height: 40px;
      background: rgba(0,0,0,0.04);
      border-radius: 20px;
      line-height: 40px;
      text-align: center;
      cursor: pointer;
      font-size: 14px;
      font-weight: normal;
      color: rgba(0,0,0,0.85);
      line-height: 22px;
      .btn-opts {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 117px;
        box-sizing: border-box;
        height: 40px;
        .update_img {
          margin-right: 5px;
          width: 14px;
          height: 14px;
        }
      }
    }
  }
  .trade_container {
    box-sizing: border-box;
    padding: 14px 16px;
    min-height: 400px;
    border-radius: 9px;
    /* background-color: #dff0fe; */

    .top_block {
      display: flex;
      align-items: center;
      .section_left {
        .name {
          height: 16px;
          margin-bottom: 10px;
          font-size: 14px;

          font-weight: 500;
          color: #666666;
        }


      }
      .section_style {
        // &.section_center {
        //   margin: 0 28px;
        // }
        .name {
          height: 16px;
          margin-bottom: 10px;
          font-size: 14px;

          font-weight: 500;
          color: #666666;
        }

        .option_row {
          height: 32px;
          /deep/ .el-select {
            height: 100%;
            .el-input {
              height: 100%;

              input {
                height: 100%;
                border: none;
                outline: none;
                box-sizing: border-box;
              }
              .el-select__caret {
                line-height: 32px;
              }
            }
          }
        }
      }
      .section_right {
        margin-right: 20px;
      }
      .check_ad {
        .name {
          height: 16px;
          margin-bottom: 10px;
          font-size: 14px;

          font-weight: 500;
          color: #666666;
        }

        .option_row {
          display: flex;
          align-items: center;
          height: 32px;
          .check_btn {
            margin-right: 4px;
            width: 12px;
            height: 12px;
            border: 3px solid #ffffff;
            border-radius: 50%;
            box-sizing: border-box;
            &.active {
              background-color: #38e2cb;
            }
          }
          .text {
            font-size: 14px;

            font-weight: 500;
            color: #ffffff;
          }
        }
      }
    }
    .list_container {
      width: 100%;

      .tit_row {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 20px;
        border-bottom: 1px solid #F4F6F8;
        .col {
          font-size: 14px;
          font-weight: 400;
          color: rgba(0,0,0,0.45);
          line-height: 17px;

        }
      }
      .one {
        width: 314px;
      }
      .two {
        width: 312px;
      }
      .three {
        width: 200px;
      }
      .foure {
        flex: 1;
      }
      .five {
        width: 150px;
        display: flex;
        justify-content: space-between;
      }
    //   .six {
    //     flex: 1;
    //   }
      .list {
        width: 100%;
        .li {
          border-bottom: 1px solid #F4F6F8;
          .img_icon {
            width: 32px;
            height: 32px;
            background: var(--background-primary-color);
            line-height: 32px;
            text-align: center;
            color: #fff;
            background-color: var(--background-primary-color);
            border-radius: 50%;
          }
          .top_block {
            height: 86px;
            display: flex;
            align-items: center;
            background: #ffffff;
            border-radius: 6px;

            .one {
              display: flex;
              align-items: center;
              .icon {
                position: relative;
                margin: 0 10px 0 0;
                width: 32px;
                height: 32px;

                img {
                  width: 32px;
                  height: 32px;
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
                width: 245px;
                padding-right: 6px;
                box-sizing: border-box;

                .one_row {
                  display: flex;
                  align-items: center;
                  margin-bottom: 10px;
                  .tit {
                    display: block;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: 400;
                    color: var(--font-primary-color);
                    line-height: 17px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    &:hover {
                      color: var(--font-primary-color-85);
                    }
                  }
                  .business_img {
                    margin-left: 8px;

                    width: 18px;
                    height: 18px;
                  }
                }
                .desc {
                  font-size: 14px;
                  font-weight: 400;
                  color: rgba(0,0,0,0.45);
                  line-height: 17px;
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
                display: flex;
                align-items: center;
                .tit {
                  width: 65px;
                  font-size: 14px;
                  font-weight: 400;
                  color: rgba(0,0,0,0.45);
                  line-height: 17px;
                }
                .desc {
                  font-size: 14px;
                  font-weight: 400;
                  color: rgba(0,0,0,0.85);
                  line-height: 17px;
                }
              }
            }
            .three {
              width: 200px;
              color: #00c27a;
              font-size: 20px;
              font-weight: bold;
              color: rgba(0,0,0,0.85);
              line-height: 24px;
            }
            .foure {
              flex: 1;
              display: flex;
              align-items: center;
              .img_one {
                margin-right: 10px;
                width: 20px;
                height: 20px;
              }
            }
            .five {
              width: 150px;
              .btn {
                width: 150px;
                height: 32px;
                border-radius: 22px;
                line-height: 32px;
                color: #fff;
                text-align: center;
                cursor: pointer;
                font-size: 14px;
                font-weight: normal;
                color: #FFFFFF;
                &.green {
                  background: #14B298;
                }
                &.red {
                  background: #F95A50;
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
          /deep/ .pContent{
            padding: 0;
          }
          .bottom_block {
            .detail_block {
              width: 100%;
              background-color: #fff;
              .left_section {
                box-sizing: border-box;
                width: 100%;
                padding: 16px 24px;
                background: #F6F8FB;
                .first_row {
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  margin-bottom: 16px;
                  .left {
                    max-width: 60%;
                    .one {
                      display: flex;
                      align-items: center;
                      .icon {
                        position: relative;
                        margin: 0 10px 0 0px;
                        width: 32px;
                        height: 32px;
                        img {
                          width: 32px;
                          height: 32px;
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
                        align-items: flex-start;
                        flex-direction: column;
                        .tit {
                          margin-right: 8px;
                          font-size: 14px;
                          font-family: DIN-Regular, DIN;
                          font-weight: 400;
                          color: rgba(0,0,0,0.85);
                          line-height: 17px;
                          cursor: pointer;
                          display: flex;
                          align-items: center;
                          &:hover {
                            color: #0d42e4;
                          }
                          .business_box {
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
                        .desc {
                          font-size: 12px;
                          font-weight: 500;
                          color: #999999;
                          line-height: 14px;
                          display: flex;
                          align-items: center;
                        }
                      }
                    }
                  }
                  .right {
                    font-size: 14px;
                    font-weight: 400;
                    color: rgba(0,0,0,0.45);
                    line-height: 17px;
                    white-space: nowrap;
                    span {
                      margin-right: 4px;
                      color: rgba(0,0,0,0.45);
                    }
                  }
                }
                .second_row {
                  margin-bottom: -16px;
                  .second_row_top,
                  .second_row_bottom {
                    margin-bottom: 16px;
                    display: flex;
                    align-items: center;
                    .one,
                    .two {
                      width: 50%;
                      display: flex;
                      align-items: center;
                      .name_text {
                        margin-right: 8px;
                        font-size: 14px;
                        font-weight: 400;
                        color: rgba(0,0,0,0.45);
                        line-height: 17px;
                      }
                      .value_text {
                        font-size: 14px;
                        font-weight: 400;
                        color: rgba(0,0,0,0.85);
                        line-height: 17px;
                        white-space: nowrap;
                        &.flex {
                          display: flex;
                          align-items: center;
                          .img_one {
                            margin-right: 10px;
                            width: 20px;
                            height: 20px;
                          }
                        }
                      }
                      .green {
                        font-size: 20px;
                        font-weight: bold;
                        color: rgba(0,0,0,0.85);
                        line-height: 24px;
                      }
                    }
                  }
                }
                .three_row {
                  border-top: 1px solid rgba(0,0,0,0.06);
                  padding: 16px 0;
                  margin-top: 16px;
                  .tip_tit {
                    font-size: 14px;
                    font-weight: 400;
                    color: rgba(0,0,0,0.45);
                    line-height: 17px;
                    margin-bottom: 8px;
                  }
                  .tip_desc {
                    font-size: 14px;
                    font-weight: 400;
                    color: rgba(0,0,0,0.45);
                    line-height: 21px;
                  }
                }
              }
              .right_section {
                width: 100%;
                height: 100%;
                box-sizing: border-box;
                padding: 16px 24px;
                padding-bottom: 10px;
                .select_item {
                  margin-bottom: 24px;
                  /deep/ input::placeholder {
                    color: rgba(0,0,0,0.25) !important;
                  }
                  .first {
                    margin-bottom: 8px;
                    font-size: 14px;
                    font-weight: 400;
                    color: rgba(0,0,0,0.45);
                    line-height: 17px;
                  }
                  .second {
                    width: 100%;
                    height: 40px;
                    .border_input {
                      display: flex;
                      align-items: center;
                      padding: 0 12px;
                      width: 100%;
                      height: 40px;
                      background: #FFFFFF;
                      border-radius: 20px;
                      border: 1px solid rgba(0,0,0,0.15);
                      box-sizing: border-box;
                      /deep/ input {
                        flex: 1;
                        height: 38px;
                        line-height: 38px;
                        border-radius: 20px;
                        box-sizing: border-box;
                        outline: none;
                        border: none;
                        font-size: 14px;
                        color: rgba(0,0,0,0.45);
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
                        font-size: 14px;
                        font-weight: 500;
                        color: #666666;
                      }
                    }
                    /deep/ .el-select {
                      width: 100%;
                      .el-input {
                        width: 100%;
                        input {
                          padding-left: 12px;
                          box-sizing: border-box;
                          width: 100%;
                          height: 40px;
                          outline: none;
                          border-radius: 20px;
                          border: 1px solid rgba(0,0,0,0.15);
                          font-size: 14px;
                          color: rgba(0,0,0,0.45);
                        }
                        .el-select__caret {
                          line-height: 32px;
                          color: var(--font-primary-color);
                        }
                      }
                    }
                  }
                  .three {
                    width: 100%;
                    display: flex;
                    justify-content: flex-end;
                    margin-top: 8px;
                    font-size: 14px;
                    font-weight: 400;
                    color: rgba(0,0,0,0.85);
                    line-height: 21px;
                    span {
                      margin-left: 10px;
                      font-size: 14px;
                      font-weight: 400;
                      color: var(--font-primary-color);
                      line-height: 21px;
                    }
                  }
                }
                .btn_row {
                  padding: 0 24px;
                  padding-top: 9px;
                  border-top: 1px solid rgba(0,0,0,0.06);
                  display: flex;
                  align-items: center;
                  justify-content: flex-end;
                  margin: 0 -24px;
                  &>div{
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 14px;
                    font-weight: 400;
                    color: #FFFFFF;
                    line-height: 22px;
                    box-sizing: border-box;
                  }

                  .red_btn {
                    padding: 5px 21px;
                    height: 32px;
                    border-radius: 16px;
                    background: #F95A50;
                    cursor: pointer;
                  }
                  .green_btn {
                    padding: 5px 21px;
                    height: 32px;
                    background: #14B298;
                    border-radius: 16px;
                    cursor: pointer;
                  }
                  .grey_btn {
                    padding: 5px 21px;
                    height: 32px;
                    background: rgba(0,0,0,0.04);
                    border-radius: 16px;
                    cursor: pointer;
                    margin-right: 8px;
                    color: rgba(0,0,0,0.85);;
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

  .quick_trade {
    width: 100%;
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
        .no_payment_tip {
          margin: 30px 0 40px;
          width: 100%;
          text-align: center;
          font-size: 14px;
          font-family: PingFangSC-Semibold, PingFang SC;
          font-weight: 500;
          color: #666666;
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
          cursor: pointer;
        }
      }
    }
  }
}
.headerTips{
  font-size: 14px;
  font-weight: 400;
  color: rgba(0,0,0,0.45);
  line-height: 17px;
  margin-left: 8px;
}
</style>
