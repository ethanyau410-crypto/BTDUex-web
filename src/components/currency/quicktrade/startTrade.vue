<template>
  <div class="quicktrade_one_container padding">
    <div class="left_block">
      <div class="left_block_tit">{{ $t("express.t1") }}</div>
      <div class="left_block_list">
        <div
          class="li"
          v-for="(item, index) in leftList"
          :key="index"
        >
          <div class="tit">{{ item.title }}</div>
          <div class="desc">{{ item.desc }}</div>
          <img v-if="index==0" src="@/assets/imgsV1/c1.png" alt="">
          <img v-else-if="index==1" src="@/assets/imgsV1/c2.png" alt="">
          <img v-else-if="index==2" src="@/assets/imgsV1/c3.png" alt="">
          <img v-else-if="index==3" src="@/assets/imgsV1/c4.png" alt="">
        </div>
      </div>
    </div>
    <div class="right_block">
      <!-- 买卖表单 -->
      <!-- v-show="curStep == 1" -->
      <div class="section_one">
        <!-- tab栏 -->
        <div class="first_block">
          <div class="page-tab">
            <div class="tab-box-flex">
              <div
                class="one"
                :class="{ active: params.advertiseType == 1 }"
                @click.stop="tabPage(1)"
              >
                {{ $t("express.t2") }}
              </div>
              <div
                class="two"
                :class="params.advertiseType == 0 ? 'active' : ''"
                @click.stop="tabPage(0)"
              >
                {{ $t("express.t3") }}
              </div>
              <!-- 预留占位 -->
              <!-- <div
                class="three"
                :class="params.advertiseType == 2 ? 'active' : ''"
              > -->
                <!-- 兑换 -->
              <!-- </div> -->
            </div>
          </div>
          <!-- 设置按钮 -->
          <!-- <div class="set"> -->
            <!-- <img src="@/assets/imgs/currency/set.png" alt /> -->
          <!-- </div> -->
        </div>
        <!-- 购买表单 -->
        <div class="second_block_wrap" v-if="params.advertiseType == 1">
          <!-- 法币 -->
          <div class="second_block input_item">
            <div class="tit">{{ $t("express.t4") }}</div>
            <div
              class="input_row"
              :class="{ red: !buyParams.fiatAmount && checkcreateOrderParam }"
            >
              <input
                type="digit"
                :placeholder="
                  priceData.minFiatLimit
                    ? $t('advertising.t20') + ': ' + priceData.minFiatLimit
                    : $t('advertising.t20') + ': --'
                "
                v-model="buyParams.fiatAmount"
                @input="changeBuyFiatAmount"
              />
              <!-- <div class="left_icon">
                <img :src="fiatCoinList[curBuyFiatIndex].icon" alt />
              </div> -->
              <div
                class="right_coin"
                @click.stop="openPull(1)"
                v-if="fiatCoinList.length"
              >
                <img :src="fiatCoinList[curBuyFiatIndex].icon" alt />
                {{ fiatCoinList[curBuyFiatIndex].name
                }}<span
                  v-if="!showBuyFiatList"
                  class="iconfont icon-arrow-down-bold"
                ></span
                ><span
                  v-if="showBuyFiatList"
                  class="iconfont icon-arrow-up-bold"
                ></span>
              </div>
              <!-- 下拉列表 -->
              <div class="more_icon" v-if="showBuyFiatList">
                <div class="search_row">
                  <div class="iconfont icon-search"></div>
                  <input
                    type="text"
                    v-model.trim="curSearchBuyFiat"
                    @input="searchBuyFiatCoin()"
                    :placeholder="$t('express.t9')"
                  />
                </div>
                <div class="coin_list">
                  <div
                    class="li"
                    v-for="(item, index) in curBuyFiatList"
                    :key="index"
                    @click.stop="selectCoin(index)"
                  >
                    <div class="left_box">
                      <img :src="item.icon" alt />
                      <div class="text">{{ item.name }}</div>
                    </div>
                    <div class="right_unit">{{ item.symbol }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- 正常币 -->
          <div class="three_block input_item">
            <div class="tit">{{ $t("express.t7") }}≈</div>
            <div
              class="input_row"
              :class="{ red: !buyParams.coinAmount && checkcreateOrderParam }"
            >
              <!-- :placeholder="$t('express.t6')" -->
              <input
                type="digit"
                :placeholder="
                  priceData.minLimit
                    ? $t('advertising.t20') + ': ' + priceData.minLimit
                    : $t('advertising.t20') + ': --'
                "
                v-model="buyParams.coinAmount"
                @input="changeBuyCoinAmount"
              />

              <!-- <div class="left_icon">

              </div> -->
              <div class="right_coin" @click.stop="openPull(2)">
                <img :src="coinList[curBuyCoinIndex].icon" alt />
                {{ coinList[curBuyCoinIndex].unit
                }}<span
                  v-if="!showBuyCoinList"
                  class="iconfont icon-arrow-down-bold"
                ></span
                ><span
                  v-if="showBuyCoinList"
                  class="iconfont icon-arrow-up-bold"
                ></span>
              </div>
              <!-- 下拉列表 -->
              <div class="more_icon" v-if="showBuyCoinList">
                <div class="search_row">
                  <div class="iconfont icon-search"></div>
                  <input
                    type="text"
                    :placeholder="$t('express.t9')"
                    v-model.trim="curSearchBuyCoin"
                    @input="searchBuyCoin()"
                  />
                </div>
                <div class="coin_list">
                  <div
                    class="li"
                    v-for="(item, index) in curBuyCoinList"
                    :key="index"
                    @click.stop="selectCoinIn(index)"
                  >
                    <div class="left_box">
                      <img :src="item.icon" alt />
                      <div class="text">{{ item.unit }}</div>
                    </div>
                    <div class="right_unit">{{ item.nameCn }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- 按钮 -->
          <div class="foure_block">
            <div class="tip">
              {{ $t("express.t8") }}：{{ priceData.price || "--" }}
              {{ fiatCoinList[curBuyFiatIndex].name }}
            </div>
            <div class="buy_btn" @click.stop="toBuy()">
              {{ $t("express.t2") }} {{ coinList[curBuyCoinIndex].unit }}
            </div>
            <!-- <div
              @click.stop="showNoPowerPop(item)"
              v-if="priceData.limit && priceData.limit.length > 0"
              class="buy_btn grey"
            >
              已设限
            </div> -->
          </div>
        </div>
        <!-- 出售表单 -->
        <div class="second_block_wrap" v-if="!params.advertiseType">
          <!-- 出售input -->
          <div class="second_block input_item">
            <div class="tit">{{ $t("express.t3") }}</div>
            <div
              class="input_row"
              :class="{ red: !sellParams.coinAmount && checkcreateOrderParam }"
            >

              <!-- :placeholder="$t('express.t10')" -->
              <input
                type="digit"
                :placeholder="
                  priceData.minLimit
                    ? $t('advertising.t20') + ': ' + priceData.minLimit
                    : $t('advertising.t20') + ': --'
                "
                v-model="sellParams.coinAmount"
                @input="changeSellCoinAmount"
              />
              <!-- <div class="left_icon">
              </div> -->
              <div class="right_coin" @click.stop="openSellPull(1)">
                <img :src="coinList[curSellCoinIndex].icon" alt />
                {{ coinList[curSellCoinIndex].unit
                }}<span
                  v-if="!showSellCoinList"
                  class="iconfont icon-arrow-down-bold"
                ></span
                ><span
                  v-if="showSellCoinList"
                  class="iconfont icon-arrow-right-bold"
                ></span>
              </div>
              <!-- 下拉列表 -->
              <div class="more_icon" v-if="showSellCoinList">
                <div class="search_row">
                  <div class="iconfont icon-search"></div>
                  <input
                    type="text"
                    :accept="$t('express.t9')"
                    v-model.trim="curSearchSellCoin"
                    @input="searchSellCoin()"
                  />
                </div>
                <div class="coin_list">
                  <div
                    class="li"
                    v-for="(item, index) in curSellCoinList"
                    :key="index"
                    @click.stop="selectSellCoin(index)"
                  >
                    <div class="left_box">
                      <img :src="item.icon" alt />
                      <div class="text">{{ item.unit }}</div>
                    </div>
                    <div class="right_unit">{{ item.nameCn }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="banlace_row">
            {{ $t("express.t11") }}：{{
              canSellBalanceData.balance | formatNumber
            }}
            {{ canSellBalanceData.coinName }}
          </div>

          <!-- 出售获得input -->
          <div class="three_block sell input_item">
            <div class="tit">{{ $t("express.t12") }}≈</div>
            <div
              class="input_row"
              :class="{ red: !sellParams.fiatAmount && checkcreateOrderParam }"
            >
              <input
                type="digit"
                :aria-activedescendant="$t('express.t13')"
                :placeholder="
                  priceData.minFiatLimit
                    ? $t('advertising.t20') + ': ' + priceData.minFiatLimit
                    : $t('advertising.t20') + ': --'
                "
                v-model="sellParams.fiatAmount"
                @input="changeSellFiatAmount"
              />
              <!-- <div class="left_icon">
              </div> -->
              <div
                class="right_coin"
                @click.stop="openSellPull(2)"
                v-if="fiatCoinList.length"
              >
                <img :src="fiatCoinList[curSellFiatIndex].icon" alt />
                {{ fiatCoinList[curSellFiatIndex].name
                }}<span
                  v-if="!showSellFiatList"
                  class="iconfont icon-arrow-down-bold"
                ></span
                ><span
                  v-if="showSellFiatList"
                  class="iconfont icon-arrow-right-bold"
                ></span>
              </div>
              <!-- 下拉列表 -->
              <div class="more_icon" v-if="showSellFiatList">
                <div class="search_row">
                  <div class="iconfont icon-search"></div>
                  <input
                    type="text"
                    :placeholder="$t('express.t9')"
                    v-model.trim="curSearchSellFiat"
                    @input="searchSellFiatCoin()"
                  />
                </div>
                <div class="coin_list">
                  <div
                    class="li"
                    v-for="(item, index) in curSellFiatList"
                    :key="index"
                    @click.stop="selectSellFiat(index)"
                  >
                    <div class="left_box">
                      <img :src="item.icon" alt />
                      <div class="text">{{ item.name }}</div>
                    </div>
                    <div class="right_unit">{{ item.symbol }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- 按钮 -->
          <div class="foure_block">
            <div class="tip">
              {{ $t("express.t8") }}：{{ priceData.price || "--" }}
              {{ fiatCoinList[curSellFiatIndex].name }}
            </div>
            <div class="buy_btn sell" @click.stop="toSell()">
              {{ $t("express.t3") }} {{ coinList[curSellCoinIndex].unit }}
            </div>
          </div>
        </div>
      </div>

      <!-- 购买确认块--步骤二 -->
      <pop v-if="params.advertiseType == 1 && curStep == 2" @input="backStep(1)">
        <template #header>{{ $t("express.t14") }}</template>
        <template #content>
          <div
            class="section_two"
          >
            <!-- <div class="first_block">
              <img
                @click.stop="backStep(1)"
                src="@/assets/imgs/currency/back.png"
                alt
              />
              <div class="tit">{{ $t("express.t14") }}</div>
            </div> -->
            <div class="second_block">
              <div class="left">
                <div class="tit">Total</div>
                <div class="active">
                  {{ orderData.fiatCurrencyAmount }}
                  {{ fiatCoinList[curBuyFiatIndex].name }}
                </div>
              </div>
              <div class="right">
                <div class="tit">{{ $t("express.t15") }}</div>
                <div>{{ orderData.amount}}{{ orderData.coinUnit }}</div>
              </div>
            </div>

            <div class="three_block">{{ $t("express.t17") }}</div>
            <div class="payment_list">
              <div
                class="select_item"
                :class="{ active: curPayMethod == index }"
                v-for="(item, index) in orderData.payMode"
                :key="index"
                @click.stop="selecePayMethods(index)"
              >
                <div class="left">
                  <img :src="item.logo" :class="{ card: item.id == 1 }" alt />
                  <span class="text">{{ item.sName }}</span>
                </div>

                <div class="right">
                  {{ orderData.price }} {{ fiatCoinList[curBuyFiatIndex].name }}
                </div>
                <div v-show="curPayMethod == index" class="right_img"></div>
                <!-- <div v-if="beastPrice == index" class="beast_price">
                  {{ $t("express.t18") }}
                </div> -->
              </div>
            </div>
          </div>
        </template>
        <template #pClose v-if="Number(timeDown)>0">
          {{$t("express.t53")}} {{ timeDown }}s
        </template>
        <template #footer>
          <div class="popBtn">
            <div>
              <!-- 超时提示 -->
              <div class="delay_tip" v-if="!timeDown">
                <!-- <img src="@/assets/imgs/currency/tip.png" alt="" /> -->
                <div class="text">{{ $t("express.t16") }}</div>
              </div>
            </div>
            <div>
              <!-- 按钮 -->
              <div
                v-if="timeDown"
                class="foure_block buy_btn"
                @click.stop="confirmBuy()"
              >
                {{ $t("express.t54") }}
              </div>
              <div
                v-if="!timeDown"
                class="foure_block buy_btn yellow"
                @click.stop="toBuy()"
              >
                {{ $t("express.t20") }}
              </div>
            </div>
          </div>
        </template>
      </pop>

      <!-- 出售确认块--步骤二 -->
      <pop v-if="!params.advertiseType && curStep == 2" @input="backStep(1)">
        <template #header>{{ $t("express.t21") }}</template>
        <template #content>
          <div class="section_two" >
            <!-- <div class="first_block">
              <img
                @click.stop="backStep(1)"
                src="@/assets/imgs/currency/back.png"
                alt
              />
              <div class="tit">{{ $t("express.t21") }}</div>
            </div> -->

            <div class="second_block">
              <div class="left">
                <div class="tit">Total</div>
                <div class="active">
                  {{ orderData.amount }} {{ orderData.coinUnit }}
                </div>
              </div>
              <div class="right">
                <div class="tit">{{ $t("express.t15") }}</div>
                <div>
                  {{ orderData.fiatCurrencyAmount }}
                  {{ fiatCoinList[curBuyFiatIndex].name }}
                </div>
              </div>
            </div>
            <div class="three_block">{{ $t("express.t22") }}</div>
            <div class="payment_list">
              <div
                class="select_item"
                :class="{ active: curPayMethod == index }"
                v-for="(item, index) in orderData.payMode"
                :key="index"
                @click.stop="selecePayMethods(index)"
              >
                <div class="left">
                  <img :src="item.logo" alt />
                  <span class="text">{{ item.sName }}</span>
                </div>
                <div class="right">
                  {{ orderData.price }} {{ fiatCoinList[curBuyFiatIndex].name }}
                </div>
                <div v-show="curPayMethod == index" class="right_img"></div>
                <!-- <div v-if="beastPrice == index" class="beast_price">
                  {{ $t("express.t18") }}
                </div> -->
              </div>
            </div>
          </div>
        </template>
        <template #pClose v-if="Number(timeDown)>0">
          {{$t("express.t53")}} {{ timeDown }}s
        </template>
        <template #footer>
          <div class="popBtn">
            <div>
              <!-- 超时提示 -->
              <div class="delay_tip" v-if="!timeDown">
                <!-- <img src="@/assets/imgs/currency/tip.png" alt="" /> -->
                <div class="text">{{ $t("express.t16") }}</div>
              </div>
            </div>
            <div>
              <!-- 按钮 -->
              <div
                v-if="timeDown"
                class="foure_block buy_btn sell"
                @click.stop="confirmSell()"
              >
                {{ $t("express.t54") }}
              </div>
              <div
                v-if="!timeDown"
                class="foure_block buy_btn yellow"
                @click.stop="reGetPrice()"
              >
                {{ $t("express.t20") }}
              </div>
            </div>
          </div>
        </template>
      </pop>

    </div>

    <!-- 订单确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="$t('express.t33')"
      :visible.sync="isShowTipPop"
      custom-class="payment_tip trade"
      width="418px"
      center
    >
      <div class="payment_tip_block">
        <div class="first">{{ $t("express.t23") }}</div>

        <div class="foure btn" @click.stop="toAddPayMent()">
          {{ $t("express.t24") }}
        </div>
      </div>
    </el-dialog>

    <!-- 广告设限要求 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="$t('express.t34')"
      :visible.sync="isShowCheckPop"
      custom-class="ischeck_mask_card"
      width="418px"
      center
    >
      <div class="ad_card_block">
        <div class="second_row">
          <div
            class="li"
            v-if="
              priceData &&
                priceData.limit &&
                priceData.limit.toString().indexOf('1') != -1 &&
                !priceData.memberLimit.kyc3
            "
          >
            <span>*</span>{{ $t("express.t26") }}
          </div>
          <div
            class="li"
            v-if="
              priceData &&
                priceData.limit &&
                priceData.limit.toString().indexOf('3') != -1 &&
                priceData.memberLimit.regNum
            "
          >
            <span>*</span>{{ $t("express.t27") }}
            {{ priceData.memberLimit.regNum }} {{ $t("express.t28") }}
          </div>
          <div
            class="li"
            v-if="
              priceData &&
                priceData.limit &&
                priceData.limit.toString().indexOf('2') != -1 &&
                priceData.memberLimit.txNum
            "
          >
            <span>*</span>{{ $t("express.t29") }}
            {{ priceData.memberLimit.txNum }} {{ $t("express.t30") }}
          </div>
          <div
            class="li"
            v-if="
              priceData &&
                priceData.limit &&
                priceData.limit.toString().indexOf('4') != -1 &&
                priceData.memberLimit.coinNum
            "
          >
            <span>*</span>{{ $t("express.t31") }}
            {{ priceData.memberLimit.coinNum }} {{ priceData.coinUnit }}
          </div>
        </div>

        <div class="three_btn" @click.stop="isShowCheckPop = false">
          {{ $t("express.t32") }}
        </div>
      </div>
    </el-dialog>
    <!-- 添加支付方式框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="$t('express.t33')"
      :visible.sync="showAddPayPop"
      custom-class="ischeck_mask_card"
      width="418px"
      center
    >
      <div class="ad_card_block">
        <div class="no_payment_tip">
          {{ $t("express.t23") }}
        </div>
        <div class="three_btn" @click.stop="toAddPayMent()">
          {{ $t("express.t24") }}
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import myutils from "@/lib/utils/myutils.js";
import pop from "@/components/dialog/index.vue"
export default {
  components: {
    pop
  },
  data() {
    return {
      addrShow: false,
      // 预加载图片----------
      preloadImgs: [],
      num: 0,
      localFiat: "",
      //------end--------
      isShowCheckPop: false,

      // buyMinAmount: 1, //最小限制数量
      sellMinAmount: 1, //最小限制数量

      isShowTipPop: false, //弹窗
      curStep: 1, //表单步骤
      // currentCate: 0, //tab切换,0买,1卖,2兑换,
      checkcreateOrderParam: false, //下单表单非空判断

      // 购买-------------
      curBuyFiatIndex: 0, //当前法币索引
      curBuyCoinIndex: 0, //当前正常币索引
      showBuyFiatList: false, //法币-下拉框
      showBuyCoinList: false, //正常币-下拉框

      // 出售------------
      curSellCoinIndex: 0, //正常币索引
      curSellFiatIndex: 0, //法币索引
      showSellCoinList: false, //正常币-下拉框
      showSellFiatList: false, //法币-下拉框

      fiatCoinList: [{ name: "" }], // 法币币种列表
      coinList: [{ unit: "" }], // 正常币种列表
      canSellBalanceData: "", //可出售余额
      showAddPayPop: false,
      curSearchBuyFiat: "", //当前筛选币种
      curSearchBuyCoin: "",
      curSearchSellFiat: "",
      curSearchSellCoin: "",
      curBuyFiatList: [],
      curBuyCoinList: [],
      curSellFiatList: [],
      curSellCoinList: [],

      // 购买参数
      buyParams: {
        fiatAmount: "",
        coinAmount: "",
        curAmount: "",
        buyType: 1, //法币购买,2数量购买
        coinId: ""
      },
      // 出售参数
      sellParams: {
        fiatAmount: "",
        coinAmount: "",
        curAmount: "",
        buyType: 1, //法币购买,2数量购买
        coinId: ""
      },

      // 下单参数
      params: {
        advertiseType: 1 //1买 0卖
        // amount: "", //数量
        // buyType: 1, //1-法币购买，2-数量购买
        // coinId: "",
        // cueMark: 0, //0-不需要提示 1-需要提示，给客户端的
        // fiatName: ""
      },
      createParams: {
        payModeId: ""
      }, //下单参数，传给父元素
      // 步骤二
      timeDown: 45, //购买倒计时
      buyTimer: null,
      tradeOverTimer: null,
      curPayMethod: -1,
      beastPrice: 0,
      myPayMentList: [],

      //---------end-------------------

      leftList: [
        {
          title: this.$t("express.t44"),
          desc: this.$t("express.t45"),
          img: require("@/assets/imgs/currency/1.png")
        },
        {
          title: this.$t("express.t46"),
          desc: this.$t("express.t47"),
          img: require("@/assets/imgs/currency/2.png")
        },
        {
          title: this.$t("express.t48"),
          desc: this.$t("express.t49"),
          img: require("@/assets/imgs/currency/3.png")
        },
        {
          title: this.$t("express.t50"),
          desc: this.$t("express.t51"),
          img: require("@/assets/imgs/currency/4.png")
        }
      ],

      // 参考价格,余额
      priceData: {},
      orderData: {}
    };
  },
  filters: {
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

  methods: {
    // 添加支付新方式
    toAddPayMent() {
      this.showAddPayPop = false;
      this.$router.push({ path: "/account/setting" });
    },
    // 筛选购买法币
    searchBuyFiatCoin() {
      if (!this.curSearchBuyFiat) {
        this.curBuyFiatList = this.fiatCoinList;
      } else {
        var newList = [];
        this.fiatCoinList.forEach(ele => {
          if (ele.name.indexOf(this.curSearchBuyFiat.toUpperCase()) != -1) {
            newList.push(ele);
          }
        });
        this.curBuyFiatList = newList;
      }
    },
    // 筛选购买币币
    searchBuyCoin() {
      // 当前输入框为空
      if (!this.curSearchBuyCoin) {
        this.curBuyCoinList = this.coinList;
      } else {
        var newList = [];
        this.coinList.forEach(ele => {
          if (ele.unit.indexOf(this.curSearchBuyCoin.toUpperCase()) != -1) {
            newList.push(ele);
          }
        });
        this.curBuyCoinList = newList;
      }
    },
    // 筛选出售法币
    searchSellFiatCoin() {
      if (!this.curSearchSellFiat) {
        this.curSellFiatList = this.fiatCoinList;
      } else {
        var newList = [];
        this.fiatCoinList.forEach(ele => {
          if (ele.name.indexOf(this.curSearchSellFiat.toUpperCase()) != -1) {
            newList.push(ele);
          }
        });
        this.curSellFiatList = newList;
      }
    },
    // 筛选出售币币
    searchSellCoin() {
      if (!this.curSearchSellCoin) {
        this.curSellCoinList = this.coinList;
      } else {
        var newList = [];
        this.coinList.forEach(ele => {
          if (ele.unit.indexOf(this.curSearchSellCoin.toUpperCase()) != -1) {
            newList.push(ele);
          }
        });
        this.curSellCoinList = newList;
      }
    },
    //购买法币框输入
    changeBuyFiatAmount() {
      if (!this.checkNumType(this.buyParams.fiatAmount)) {
        this.buyParams.fiatAmount = "";

        return;
      }

      this.buyParams.buyType = 1;
      if (!this.buyParams.fiatAmount) {
        this.buyParams.coinAmount = "";
        // 为空时,重新获取最大/小限额
        this.getTransPrice();
        return;
      }
      // 法币2位小数
      var reg = /^(([1-9]{1}\d*)|(0{1}))(\.\d{0,2})?$/;

      var isRule = reg.test(this.buyParams.fiatAmount);
      if (!isRule) {
        this.buyParams.fiatAmount = parseFloat(this.buyParams.fiatAmount)
          .toFixed(3)
          .toString()
          .slice(0, -1);
      }
      var dian = this.buyParams.fiatAmount.indexOf(".");
      if (dian == -1) {
        this.buyParams.fiatAmount = this.buyParams.fiatAmount.slice(0, 13);
      }
      if (dian >= 13) {
        this.buyParams.fiatAmount =
          this.buyParams.fiatAmount.slice(0, 13) +
          this.buyParams.fiatAmount.slice(dian);
      }

      // 正常币位数,取后台限制
      var curScale = this.coinList[this.curBuyCoinIndex].coinScale;

      var curLowPrice = this.priceData.price;
      if (curLowPrice) {
        this.buyParams.coinAmount = (
          parseFloat(this.buyParams.fiatAmount) / parseFloat(curLowPrice)
        )
          .toFixed(Number(curScale) + 1)
          .toString()
          .slice(0, -1);
      }

      this.buyParams.curAmount = this.buyParams.fiatAmount;
      this.buyParams.coinId = this.fiatCoinList[this.curBuyFiatIndex].id;
    },
    //购买正常币框输入
    changeBuyCoinAmount() {
      if (!this.checkNumType(this.buyParams.coinAmount)) {
        this.buyParams.coinAmount = "";

        return;
      }
      this.buyParams.buyType = 2;
      if (!this.buyParams.coinAmount) {
        this.buyParams.fiatAmount = "";
        // 为空时,重新获取最大/小限额
        this.getTransPrice();
        return;
      }

      // 正常币位数,取后台限制
      var curScale = +this.coinList[this.curBuyCoinIndex].coinScale;

      var dian = this.buyParams.coinAmount.indexOf(".");

      var floatLength = this.buyParams.coinAmount.slice(dian).length;

      if (dian != -1 && floatLength > curScale) {
        this.buyParams.coinAmount = parseFloat(this.buyParams.coinAmount)
          .toFixed(curScale + 1)
          .toString()
          .slice(0, -1);
      }

      var dian = this.buyParams.coinAmount.indexOf(".");
      if (dian == -1) {
        this.buyParams.coinAmount = this.buyParams.coinAmount.slice(0, 13);
      }
      if (dian >= 13) {
        this.buyParams.coinAmount =
          this.buyParams.coinAmount.slice(0, 13) +
          this.buyParams.coinAmount.slice(dian);
      }

      var curLowPrice = this.priceData.price;
      if (curLowPrice) {
        this.buyParams.fiatAmount = (
          parseFloat(this.buyParams.coinAmount) * parseFloat(curLowPrice)
        )
          .toFixed(3)
          .toString()
          .slice(0, -1);
      }

      this.buyParams.curAmount = this.buyParams.coinAmount;
      this.buyParams.coinId = this.coinList[this.curBuyCoinIndex].id;
    },
    // 出售正常币框输入
    changeSellCoinAmount() {
      if (!this.checkNumType(this.sellParams.coinAmount)) {
        this.sellParams.coinAmount = "";

        return;
      }
      this.sellParams.buyType = 2;
      if (!this.sellParams.coinAmount) {
        this.sellParams.fiatAmount = "";
        // 为空时,重新获取最大/小限额
        this.getTransPrice();
        return;
      }

      // 正常币位数,取后台限制
      var curScale = +this.coinList[this.curSellCoinIndex].coinScale;

      var dian = this.sellParams.coinAmount.indexOf(".");

      var floatLength = this.sellParams.coinAmount.slice(dian).length;

      if (dian != -1 && floatLength > curScale) {
        this.sellParams.coinAmount = parseFloat(this.sellParams.coinAmount)
          .toFixed(curScale + 1)
          .toString()
          .slice(0, -1);
      }
      var dian = this.sellParams.coinAmount.indexOf(".");
      if (dian == -1) {
        this.sellParams.coinAmount = this.sellParams.coinAmount.slice(0, 13);
      }
      if (dian >= 13) {
        this.sellParams.coinAmount =
          this.sellParams.coinAmount.slice(0, 13) +
          this.sellParams.coinAmount.slice(dian);
      }

      var curHighPrice = this.priceData.price;
      if (curHighPrice) {
        this.sellParams.fiatAmount = (
          parseFloat(this.sellParams.coinAmount) * parseFloat(curHighPrice)
        )
          .toFixed(3)
          .toString()
          .slice(0, -1);
      }

      this.sellParams.curAmount = this.sellParams.outAmount;
      this.sellParams.coinId = this.fiatCoinList[this.curSellFiatIndex].id;
    },
    //出售法币框输入
    changeSellFiatAmount() {
      if (!this.checkNumType(this.sellParams.fiatAmount)) {
        this.sellParams.fiatAmount = "";

        return;
      }
      this.sellParams.buyType = 1;
      if (!this.sellParams.fiatAmount) {
        this.sellParams.coinAmount = "";
        // 为空时,重新获取最大/小限额
        this.getTransPrice();
        return;
      }
      // 法币2位小数
      var reg = /^(([1-9]{1}\d*)|(0{1}))(\.\d{0,2})?$/;

      var isRule = reg.test(this.sellParams.fiatAmount);
      if (!isRule) {
        this.sellParams.fiatAmount = parseFloat(this.sellParams.fiatAmount)
          .toFixed(3)
          .toString()
          .slice(0, -1);
      }

      var dian = this.sellParams.fiatAmount.indexOf(".");
      if (dian == -1) {
        this.sellParams.fiatAmount = this.sellParams.fiatAmount.slice(0, 13);
      }
      if (dian >= 13) {
        this.sellParams.fiatAmount =
          this.sellParams.fiatAmount.slice(0, 13) +
          this.sellParams.fiatAmount.slice(dian);
      }

      // 正常币位数,取后台限制
      var curScale = this.coinList[this.curSellCoinIndex].coinScale;
      var curHighPrice = this.priceData.price;
      if (curHighPrice) {
        this.sellParams.coinAmount = (
          parseFloat(this.sellParams.fiatAmount) / parseFloat(curHighPrice)
        )
          .toFixed(Number(curScale) + 1)
          .toString()
          .slice(0, -1);
      }

      this.sellParams.curAmount = this.sellParams.FiatAmount;
      this.sellParams.coinId = this.coinList[this.curSellCoinIndex].id;
    },
    // 判断是否number类型
    checkNumType(value) {
      return typeof parseFloat(value) === "number" && !isNaN(value);
    },
    // 法币列表
    getFiatlist() {
      var that = this;
      return that.$Server.post("/pass/fiat/list");
    },
    // 获得币种列表
    getCoinlist() {
      var that = this;
      return that.$Server.post("/pass/otc/coin/list");
    },
    // 获取出售余额
    getBalance() {
      var that = this;
      var sendParams = {};
      sendParams.coin = this.coinList[this.curSellCoinIndex].unit;
      sendParams.type = 1;
      sendParams.fiat = this.gloablCurShowFiat.name;

      // var curFiat = localStorage.getItem("curFiatItem") || "";
      // if (!sendParams.fiat && curFiat && curFiat.name) {
      //   sendParams.fiat = curFiat.name;
      // }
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
          // that.$message.error(this.$t("http.t1"));
        });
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
          // that.$message.error(this.$t("http.t1"));
        });
    },
    //获取匹配价格
    getTransPrice() {
      var that = this;
      var sendParams = {};
      sendParams.advertiseType = this.params.advertiseType;
      sendParams.buyType = 1;
      sendParams.cueMark = 0;
      // 买
      if (sendParams.advertiseType) {
        sendParams.coinId = this.coinList[this.curBuyCoinIndex].id;
        sendParams.fiatName = this.fiatCoinList[this.curBuyFiatIndex].name;
      }
      // 卖
      else {
        sendParams.coinId = this.coinList[this.curSellCoinIndex].id;
        sendParams.fiatName = this.fiatCoinList[this.curSellFiatIndex].name;
      }
      if (!sendParams.coinId) {
        sendParams.coinId = this.coinList[0].id;
      }

      that.$Server.post("/pass/order/match", sendParams).then(res => {
        var resData = res && res.data && res.data.data ? res.data.data : {};

        that.priceData = resData;
        console.log(" that.priceData ", that.priceData);
      });
    },

    // 获取币种列表,及参考价,余额
    getCoinAndPrice() {
      var that = this;
      Promise.all([this.getFiatlist(), this.getCoinlist()])
        .then(res => {
          if (res[0].data.code == 0) {
            var resData =
              res[0] && res[0].data && res[0].data.data && res[0].data.data.fiat
                ? res[0].data.data.fiat
                : [];
            this.fiatCoinList = resData;

            // console.log("fiat-list", res[0].data.data.fiat);

            this.fiatCoinList.forEach(ele => {
              that.preloadImgs.push(ele.icon);
            });

            this.curBuyFiatList = resData;
            this.curSellFiatList = resData;
            //设置默认显示法币
            this.curBuyFiatList.forEach((ele, index) => {
              if (ele.name == this.localFiat) {
                this.curBuyFiatIndex = index;
              }
            });

            this.curSellFiatList.forEach((ele, index) => {
              if (ele.name == this.localFiat) {
                this.curSellFiatIndex = index;
              }
            });
          } else {
            that.$message.error(res[0].data.message);
          }

          if (res[1].data.code == 0) {
            var resData =
              res[1] && res[1].data && res[1].data.data && res[1].data.data.coin
                ? res[1].data.data.coin
                : [];

            // console.log("coin-list", res[1].data.data.coin);

            this.coinList = resData;
            console.log("返回-this.coinList", this.coinList);
            this.curBuyCoinList = resData;
            this.curSellCoinList = resData;

            this.coinList.forEach(ele => {
              that.preloadImgs.push(ele.icon);
            });
            // 预加载下拉币种图标
            this.preload();
          } else {
            that.$message.error(res[1].data.message);
          }

          that.getTransPrice("first");
          if (that.gloablUserInfo.token) {
            that.getBalance();
          }
        })
        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    },

    // 创建订单
    createOrder() {
      var that = this;
      var sendParams = {};
      sendParams.advertiseType = this.params.advertiseType;

      // 买
      if (sendParams.advertiseType) {
        sendParams.buyType = this.buyParams.buyType;
        // 输入法币
        if (sendParams.buyType == 1) {
          sendParams.amount = parseFloat(this.buyParams.fiatAmount);
        } else {
          sendParams.amount = parseFloat(this.buyParams.coinAmount);
        }

        sendParams.coinId = this.coinList[this.curBuyCoinIndex].id;
        sendParams.fiatName = this.fiatCoinList[this.curBuyFiatIndex].name;
        sendParams.cueMark = 1;

        //法币购买/出售
        //  sendParams.buyType == 1 &&
        if (
          parseFloat(this.buyParams.fiatAmount) <
          parseFloat(this.priceData.minFiatLimit)
        ) {
          that.$message.error(
            this.$t("express.t35") + this.priceData.minFiatLimit
          );
          return;
        }
      }
      // 卖
      else {
        sendParams.buyType = this.sellParams.buyType;

        // 输入法币
        if (sendParams.buyType == 1) {
          sendParams.amount = parseFloat(this.sellParams.fiatAmount);
        } else {
          sendParams.amount = parseFloat(this.sellParams.coinAmount);
        }

        sendParams.coinId = this.coinList[this.curSellCoinIndex].id;
        sendParams.fiatName = this.fiatCoinList[this.curSellFiatIndex].name;
        sendParams.cueMark = 1;

        if (
          parseFloat(this.sellParams.fiatAmount) <
          parseFloat(this.priceData.minFiatLimit)
        ) {
          that.$message.error(
            this.$t("express.t36") + this.priceData.minFiatLimit
          );
          return;
        }
      }
      if (!sendParams.coinId) {
        sendParams.coinId = this.coinList[0].id;
      }
      that.createParams = sendParams;

      console.log("创建订单--sendParams", sendParams);
      that.$Server
        .post("/pass/order/match", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];

            that.orderData = resData;
            that.priceData = resData;

            console.log("创建订单-返回数据", that.orderData);

            this.orderData.payMode.forEach(it => {
              this.myPayMentList.forEach(j => {
                if (j.status == 1 && it.id == j.pmId) {
                  it.canUse = 1;
                }
              });
            });
            var curCanUsePay = -1;
            this.orderData.payMode.forEach((item, index) => {
              item.sName = item.name;
              if (item.canUse == 1 && curCanUsePay == -1) {
                curCanUsePay = index;
              }
              if (!sendParams.advertiseType && item.canUse != 1) {
                // item.name += " (未绑定)";
                item.sName = item.name + "(" + this.$t("express.t37") + ")";
              }
            });

            if (sendParams.advertiseType) {
              that.curPayMethod = 0;
            } else {
              // 过滤后第一个可使用的支付方式
              that.curPayMethod = curCanUsePay;
            }

            if (this.priceData.limit && this.priceData.limit.length > 0) {
              console.log("12321321");
              this.isShowCheckPop = true;
              return;
            }

            // this.error

            var isChecked = true;
            this.$Server
              .post("/ucenter/web/order/check", { id: that.orderData.adId })
              .then(res => {
                console.log("res", res);
                if (res.data.code == 0) {
                  isChecked = true;
                } else if (res.data.code == 6110) {
                  // 卖
                  if (!this.params.advertiseType) {
                    this.$message.error(this.$t("express.t40"));
                    this.$router.push({ path: "/account/center" });
                    isChecked = false;
                  }
                } else if (res.data.code == 6111) {
                  // 买
                  if (this.params.advertiseType) {
                    this.$message.error(this.$t("express.t39"));

                    this.$router.push({ path: "/account/information" });
                    isChecked = false;
                  }
                } else if (res.data.code == 6112) {
                  if (!this.params.advertiseType) {
                    this.$message.error(this.$t("express.t41"));
                    this.$router.push({ path: "/account/setting" });
                    isChecked = false;
                  }
                } else if (res.data.code == 6113) {
                  console.log("可用余额不足");
                  if (!this.params.advertiseType) {
                    this.$message.error(res.data.message);
                    this.$router.push({ path: "/userasset" });
                    isChecked = false;
                  }
                }

                if (isChecked) {
                  this.curStep = 2;
                  this.timeDown = 45;
                  this.startTimeDown();
                  that.createParams.id = resData.adId;
                }
              });
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    },
    orderCheck(id, type) {
      var isChecked = true;
      this.$Server.post("/ucenter/web/order/check", { id: id }).then(res => {
        console.log("res", res);
        if (res.data.code == 0) {
          isChecked = true;
          // return true;
        } else if (res.data.code == 6110) {
          console.log("未设置交易密码");
          // 卖
          if (!this.params.advertiseType) {
            this.$message.error(this.$t("express.t40"));
            this.$router.push({ path: "/account/center" });
            isChecked = false;
            // return false;
          }
          // return true;
        } else if (res.data.code == 6111) {
          console.log("未实名认证");
          // 买
          if (this.params.advertiseType) {
            this.$message.error(this.$t("express.t39"));

            this.$router.push({ path: "/account/information" });
            // return false;
            isChecked = false;
          }
          // return true;
        } else if (res.data.code == 6112) {
          console.log("未设置收款方式");

          if (!this.params.advertiseType) {
            this.$message.error(this.$t("express.t41"));
            this.$router.push({ path: "/account/setting" });
            // return false;
            isChecked = false;
          }
          // return true;
        } else if (res.data.code == 6113) {
          console.log("可用余额不足");
          if (!this.params.advertiseType) {
            this.$message.error(res.data.message);
            this.$router.push({ path: "/userasset" });
            isChecked = false;
          }
        }

        // return false;
        if (isChecked && type == "buy") {
          this.confirmBuyFunc();
        }
        if (isChecked && type != "buy") {
          this.confirmSellFunc();
        }
        // confirmBuyFunc
      });
    },

    toAddPayMent() {
      this.isShowTipPop = false;
      this.$router.push({ path: "/account/setting" });
    },
    // 买卖切换
    tabPage(value) {
      this.checkcreateOrderParam = false;
      // this.currentCate = value;
      this.params.advertiseType = value;

      this.buyParams.fiatAmount = "";
      this.buyParams.coinAmount = "";

      this.sellParams.fiatAmount = "";
      this.sellParams.coinAmount = "";

      //参考价格
      this.getTransPrice();
      // this.$emit("tabtype", value + 1);
    },
    // 检查用户是否完成认证及支付方式
    checkRealStatus() {
      if (!this.gloablUserInfo.token) {
        this.$message.error(this.$t("express.t38"));
        this.$router.push({ path: "/login" });
        return false;
      }
      // 买
      if (
        this.params.advertiseType == 1 &&
        this.gloablUserInfo.memberLevel < 1
      ) {
        this.$message.error(this.$t("express.t39"));

        this.$router.push({ path: "/account/information" });
        return false;
      }
      // 卖
      if (!this.params.advertiseType && !this.gloablUserInfo.jyPassword) {
        this.$message.error(this.$t("express.t40"));
        this.$router.push({ path: "/account/center" });
        return false;
      }
      if (!this.params.advertiseType && !this.myPayMentList.length) {
        this.$message.error(this.$t("express.t41"));
        this.$router.push({ path: "/account/setting" });

        return false;
      } else {
        return true;
      }
    },

    toBuy: myutils.throttle(function() {
      this.toBuyFunc();
    }),

    toBuyFunc() {
      // if (!this.checkRealStatus()) return;
      // console.log('priceData',priceData)

      // 广告设限
      // if (this.priceData.limit && this.priceData.limit.length > 0) {
      //   this.isShowCheckPop = true;
      //   return;
      // }

      if (
        Number(this.buyParams.fiatAmount) == 0 ||
        Number(this.buyParams.coinAmount) == 0
      ) {
        this.checkcreateOrderParam = true;
        this.$message.error(this.$t("express.t42"));
        return;
      }

      this.createOrder();
    },

    toSell: myutils.throttle(function() {
      this.toSellFunc();
    }),

    toSellFunc() {
      // if (!this.checkRealStatus()) return;
      // if (this.priceData.limit && this.priceData.limit.length > 0) {
      //   this.isShowCheckPop = true;
      //   return;
      // }
      if (
        Number(this.sellParams.fiatAmount) == 0 ||
        Number(this.sellParams.coinAmount) == 0
      ) {
        this.checkcreateOrderParam = true;
        this.$message.error(this.$t("express.t43"));
        return;
      }
      this.createOrder();
    },

    // 确定购买
    confirmBuy: myutils.throttle(function() {
      this.orderCheck(this.createParams.id, "buy");
      // this.confirmBuyFunc();
    }),
    confirmBuyFunc() {
      if (Number(this.curPayMethod) < 0) {
        this.showAddPayPop = true;
        return;
      }
      this.createParams.payModeId = this.orderData.payMode[
        this.curPayMethod
      ].id;
      this.$emit("toCreateOrder", this.createParams);
    },
    confirmSell: myutils.throttle(function() {
      this.orderCheck(this.createParams.id, "sell");
      // this.confirmSellFunc();
    }),
    confirmSellFunc() {
      if (Number(this.curPayMethod) < 0) {
        this.$message.error(this.$t("express.t52"));
        // "请先选择支付方式"
        return;
      }

      this.createParams.payModeId = this.myPayMentList[this.curPayMethod].pmId;
      this.$emit("toCreateOrder", this.createParams);
    },

    // 购买-展开币种下拉框----------
    openPull(value) {
      if (value == 1) {
        this.showBuyFiatList = !this.showBuyFiatList;
        this.showBuyCoinList = false;
      } else if (value == 2) {
        this.showBuyCoinList = !this.showBuyCoinList;
        this.showBuyFiatList = false;
      }
    },
    // 购买-选择法币币种
    selectCoin(index) {
      // this.curBuyFiatIndex = index;
      this.showBuyFiatList = false;
      this.buyParams.coinId = this.curBuyFiatList[index].id;
      this.fiatCoinList.forEach((ele, index) => {
        if (Number(ele.id) == Number(this.buyParams.coinId)) {
          this.curBuyFiatIndex = index;
        }
      });
      this.curSearchBuyFiat = "";
      this.searchBuyFiatCoin();
      // this.buyParams.coinId = this.fiatCoinList[this.curBuyFiatIndex].id;
      //参考价格
      this.getTransPrice();
      this.buyParams.fiatAmount = "";
      this.buyParams.coinAmount = "";
    },
    // 购买-选择正常币种
    selectCoinIn(index) {
      // this.curBuyCoinIndex = index;
      // console.log('this.curBuyCoinList[index]',this.curBuyCoinList[index].id)
      this.showBuyCoinList = false;
      // this.buyParams.coinId = this.coinList[this.curBuyCoinIndex].id;
      this.buyParams.coinId = this.curBuyCoinList[index].id;
      this.coinList.forEach((ele, index) => {
        if (Number(ele.id) == Number(this.buyParams.coinId)) {
          this.curBuyCoinIndex = index;
        }
      });
      this.curSearchBuyCoin = "";
      this.searchBuyCoin();
      //参考价格
      this.getTransPrice();
      this.buyParams.fiatAmount = "";
      this.buyParams.coinAmount = "";
    },
    // 出售-展开币种下拉框-----------
    openSellPull(value) {
      if (value == 1) {
        this.showSellCoinList = !this.showSellCoinList;
        this.showSellFiatList = false;
      } else if (value == 2) {
        this.showSellFiatList = !this.showSellFiatList;
        this.showSellCoinList = false;
      }
    },
    // 出售-选择正常币种
    selectSellCoin(index) {
      // this.curSellCoinIndex = index;
      this.showSellCoinList = false;
      // this.sellParams.coinId = this.coinList[this.curSellCoinIndex].id;
      this.sellParams.coinId = this.curSellCoinList[index].id;
      this.coinList.forEach((ele, index) => {
        if (Number(ele.id) == Number(this.sellParams.coinId)) {
          this.curSellCoinIndex = index;
        }
      });
      this.curSearchSellCoin = "";
      this.searchSellCoin();

      this.sellMinAmount = this.curSellCoinList[index].sellMinAmount;
      //参考价格
      this.getTransPrice();
      this.getBalance();
      this.sellParams.fiatAmount = "";
      this.sellParams.coinAmount = "";
    },
    // 出售-选择法币币种
    selectSellFiat(index) {
      // this.curSellFiatIndex = index;
      this.showSellFiatList = false;
      // this.sellParams.coinId = this.fiatCoinList[this.curSellFiatIndex].id;
      this.sellParams.coinId = this.curSellFiatList[index].id;
      this.fiatCoinList.forEach((ele, index) => {
        if (Number(ele.id) == Number(this.sellParams.coinId)) {
          this.curSellFiatIndex = index;
        }
      });
      this.curSearchSellFiat = "";
      this.searchSellFiatCoin();
      //参考价格
      this.getTransPrice();
      this.sellParams.fiatAmount = "";
      this.sellParams.coinAmount = "";
    },
    // ----------展开----end-----------

    // 购买倒计时-定时器
    startTimeDown() {
      if (this.buyTimer) {
        clearInterval(this.buyTimer);
        this.buyTimer = null;
      }
      this.buyTimer = setInterval(() => {
        if (this.timeDown > 0) {
          this.timeDown--;
        } else {
          clearInterval(this.buyTimer);
          this.buyTimer = null;
        }
      }, 1000);
    },

    // 重新获取报价
    reGetPrice() {
      this.timeDown = 45;
      this.startTimeDown();
    },
    // 选择购买支付方式
    //  seleceBuyPayMethods(value) {
    //   this.curPayMethod = value;
    // },
    // 选择出售支付方式
    selecePayMethods(value) {
      if (!this.params.advertiseType && !this.orderData.payMode[value].canUse) {
        this.showAddPayPop = true;
        return;
      }
      this.curPayMethod = value;
    },

    // 返回上一步骤
    backStep(value) {
      this.curStep = value;
    },
    // 图片预加载
    preload() {
      // console.log("that.preloadImgs", this.preloadImgs);
      for (let i = 0; i < this.preloadImgs.length; i++) {
        const img = new Image();
        img.src = this.preloadImgs[i];
        img.onload = e => {
          this.num++;
          this.loaded();
        };
        img.onerror = () => {
          this.num++;
          this.loaded();
        };
      }
    },
    loaded() {
      // console.log('this.num',this.num)
      if (this.num === this.preloadImgs.length) {
        //此时是所有图片加载完成的时候要做事情
      }
    }
    //---------------end---------------
  },
  created() {
    var localFiat = localStorage.getItem("curFiatItem");
    localFiat = localFiat ? JSON.parse(localFiat) : {};

    this.localFiat = localFiat.name;

    var isLogin = localStorage.getItem("userInfo");
    // console.log(1111);
    if (isLogin && JSON.parse(isLogin).id) {
      this.getMyPayMentList();
    }

    this.getCoinAndPrice();
  },
  mounted() {
    // 地址框外点击关闭
    // document.addEventListener("click", () => {
    //   this.showBuyFiatList = false;
    //   this.showBuyCoinList = false;
    //   this.showSellCoinList = false;
    //   this.showBuyCoinList = false;
    // });
  }
};
</script>
<style lang="less" scoped>
.quicktrade_one_container {
  min-height: 532px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  &.padding {
    /* min-height: 532px; */
    /* padding: 142px 0 160px 0; */

    .left_block {
      width: 650px;
      height: 100%;
      .left_block_tit {
        font-size: 30px;
        font-weight: bold;
        font-family: "DIN-Bold";
        color: rgba(0,0,0,0.85);
        line-height: 39px;
        margin-bottom: 40px;
      }
      .left_block_list {
        width: 100%;
        /* height: 448px; */

        display: flex;
        flex-wrap: wrap;
        align-items: center;

        .li {
          position: relative;
          width: 48%;
          height: 220px;
          background: #F6F8FB;
          border-radius: 8px;
          padding: 32px 24px;
          img{
            position: absolute;
            top: 32px;
            right: 0px;
            width: 100px;
            height: 100px;
          }
          &:nth-child(2n + 1) {
            margin-right: 24px;
          }
          &:nth-child(1) {
            margin-bottom: 24px;
          }
          &:nth-child(2) {
            margin-bottom: 24px;
          }
          box-sizing: border-box;
          .tit {
            width: 181px;
            font-size: 18px;
            font-family: "DIN-Bold";
            font-weight: bold;
            color: rgba(0,0,0,0.85);
            line-height: 19px;
            margin-bottom: 14px;
          }
          .desc {
            width: 181px;
            font-size: 14px;
            font-weight: 400;
            color: rgba(0,0,0,0.85);
            line-height: 21px;
          }
        }
      }
    }
    .right_block {
      width: 500px;
      height: 100%;
      margin-top: 76px;

      .section_one {
        box-sizing: border-box;
        border-radius: 8px;
        border: 1px solid rgba(0,0,0,0.15);
        width: 100%;
        height: 100%;
        .first_block {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          .page-tab {
            width: 100%;
            .tab-box-flex {
              width: 100%;
              display: flex;
              justify-content: space-between;
              align-items: center;
              .one,
              .two,
              .three {
                width: 50%;
                height: 64px;
                background: #FFFFFF;
                display: flex;
                justify-content: center;
                align-items: center;
                box-sizing: border-box;
                font-size: 18px;
                background-color: #F4F6F8;
                cursor: pointer;
                font-size: 24px;
                font-weight: 400;
                color: rgba(0,0,0,0.45);
                line-height: 29px;
                position: relative;
              }
              .one{
                border-radius: 8px 0 0 0;
                &.active::after{
                  content: "";
                  position: absolute;
                  top: 0;
                  right: -6px;
                  width: 30px;
                  height: 100%;
                  transform: skewX(6deg);
                  background-color: #fff;
                  z-index: 1;
                }
              }
              .two{
                border-radius: 0 8px 0 0;
                &.active::after{
                  content: "";
                  position: absolute;
                  top: 0;
                  left: -6px;
                  width: 30px;
                  height: 100%;
                  transform: skewX(-6deg);
                  background-color: #fff;
                  z-index: 1;
                }
              }
              .active {
                color: rgba(0,0,0,0.85);
                background-color: #fff;
              }
              /* .two.active {
                color: #e45555;
              } */
            }
          }
          .set {
            margin-left: 126px;
            width: 30px;
          }
        }

        .input_item + .input_item{
          margin-top: 24px;
        }
        .input_item {
          input::placeholder {
            font-size: 16px;
            color: #aaa !important;
          }
          &.sell {
            margin-top: 16px;
          }
          .tit {
            font-size: 14px;
            font-weight: 400;
            color: rgba(0,0,0,0.45);
            line-height: 17px;
            margin-bottom: 4px;
          }
          .input_row {
            position: relative;
            padding: 0 10px;
            box-sizing: border-box;
            width: 100%;
            height: 64px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: #FFFFFF;
            border-radius: 32px;
            border: 1px solid rgba(0,0,0,0.15);
            &.red {
              border-color: #e45555;
            }
            .left_icon {
              img {
                width: 22px;
                height: 22px;
              }
            }

            input {
              padding: 0 10px;
              box-sizing: border-box;
              border: none !important;
              flex: 1;
              height: 52px;
              outline: none;
              font-size: 14px;
              font-weight: 400;
              line-height: 21px;
              color: #333333;
              border-radius: 52px;
              &:placeholder{
                font-size: 14px;
                font-weight: 400;
                color: rgba(0,0,0,0.25);
              }
            }
            .right_coin {
              color: #666666;
              cursor: pointer;
              display: flex;
              justify-content: center;
              align-items: center;
              width: 100px;
              height: 48px;
              background: rgba(0,0,0,0.04);
              border-radius: 24px;
              font-size: 14px;
              font-weight: 400;
              color: rgba(0,0,0,0.85);
              line-height: 21px;
              &>img{
                width: 16px;
                margin-right: 3px;
              }
              span {
                margin-left: 6px;
                color: rgba(0,0,0,0.15);
              }
            }
          }
          .more_icon {
            position: absolute;
            z-index: 99;
            top: 54px;
            left: -1px;
            padding-top: 16px;
            box-sizing: border-box;
            width: 404px;
            height: 270px;
            background: #ffffff;
            box-shadow: 0px 2px 4px 0px rgba(43, 70, 79, 0.5);
            border-radius: 0px 0px 6px 6px;
            overflow: hidden;
            .search_row {
              padding-right: 10px;
              box-sizing: border-box;
              width: 372px;
              height: 40px;
              margin: 0 auto;
              box-sizing: border-box;
              background: #ededed;
              border-radius: 6px;
              display: flex;
              align-items: center;

              .iconfont {
                margin-left: 10px;
                margin-right: 10px;
                color: #999999;
              }
              input {
                padding: 0;
                flex: 1;
                height: 100%;
                border: none;
                outline: none;
                background: #ededed;
                border-radius: 0 6px 6px 0;
                font-size: 14px;
              }
            }
            .coin_list {
              margin-top: 14px;
              padding-left: 10px;
              box-sizing: border-box;
              width: 100%;
              height: 200px;
              overflow: scroll;

              .li {
                width: 100%;
                padding: 10px;
                box-sizing: border-box;
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 14px;

                font-weight: 500;
                color: #666666;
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
                  img {
                    margin-right: 10px;
                    width: 22px;
                    height: 22px;
                  }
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
        }
        .banlace_row {
          margin-top: 4px;
          width: 100%;
          height: 17px;
          font-size: 12px;

          font-weight: 500;
          color:var(--font-primary-color);
          line-height: 17px;
        }

        .foure_block {
          margin-top: 60px;

          .tip {
            margin-bottom: 7px;
            width: 100%;
            font-size: 14px;
            font-weight: 400;
            color: rgba(0,0,0,0.45);
            line-height: 17px;

          }
          .buy_btn {
            cursor: pointer;
            width: 404px;
            height: 44px;
            background: #14B298;
            border-radius: 22px;
            color: #ffffff;
            text-align: center;
            border-radius: 22px;
            font-size: 14px;
            font-weight: 400;
            color: #FFFFFF;
            line-height: 22px;
            display: flex;
            justify-content: center;
            align-items: center;
            &.sell {
              background: #e45555;
              &:active {
                background-color: rgba(#e45555, 0.5);
              }
            }
            &:active {
              background-color: rgba(#00c27a, 0.5);
            }
            &.grey {
              background-color: rgba(#999999, 0.5);
            }
          }
        }
      }
      .second_block_wrap{
        padding: 40px 48px;
      }
      .section_two {
        box-sizing: border-box;
        width: 100%;
        min-height: 100%;
        .first_block {
          width: 100%;
          display: flex;
          align-items: center;
          img {
            cursor: pointer;
            margin-right: 10px;
            width: 30px;
            height: 30px;
          }
          .tit {
            height: 37px;
            font-size: 26px;
            font-family: PingFangSC-Semibold, PingFang SC;
            font-weight: 600;
            color: #333333;
            line-height: 37px;
            letter-spacing: 1px;
          }
        }
        .second_block {
          width: 100%;
          box-sizing: border-box;
          display: flex;
          align-items: flex-start;
          margin-bottom: 24px;
          &>div{
            .tit{
              font-size: 14px;
              font-weight: 400;
              color: rgba(0,0,0,0.45);
              line-height: 17px;
              margin-bottom: 8px;
            }
            .val{
              font-size: 14px;
              font-weight: bold;
              color: rgba(0,0,0,0.85);
              line-height: 24px;
            }
            .active{
              font-size: 20px;
              font-family: DIN-Bold, DIN;
              font-weight: bold;
              color: rgba(0,0,0,0.85);
              line-height: 24px;
            }
          }
          .left {
            width: 50%;
            font-size: 24px;
            font-weight: 500;
            color: #333333;
            line-height: 33px;
          }
          .right {
            width: 50%;
            font-size: 14px;
            font-weight: 500;
            color: #333333;
            line-height: 20px;
          }
        }
        .delay_tip {
          display: flex;
          align-items: center;
          padding: 0 10px;
          margin: 0 auto;
          box-sizing: border-box;
          height: 34px;
          background: #fff7ee;
          border-radius: 6px;
          border: 1px solid #ffcb9b;
          margin-bottom: 16px;
          img {
            margin-right: 8px;
            width: 16px;
            height: 16px;
          }
          .text {
            font-size: 12px;

            font-weight: 500;
            color: #666666;
          }
        }
        .three_block {
          width: calc(100% - 76px);
          box-sizing: border-box;
          font-size: 14px;
          font-family: DIN-Regular, DIN;
          font-weight: 400;
          color: rgba(0,0,0,0.45);
          line-height: 17px;
          margin-bottom: 16px;
        }
        .payment_list {
          width: 100%;
          height: 234px;
          overflow-y: auto;
        }
        .select_item {
          position: relative;
          cursor: pointer;
          width: 100%;
          height: 60px;
          background: #FFFFFF;
          border-radius: 8px;
          border: 1px solid rgba(0,0,0,0.15);
          margin-bottom: 8px;
          padding: 0 16px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: space-between;
          .right_img {
            position: absolute;
            top: 0;
            right: 0;
            width: 24px;
            height: 24px;
            /* background-image: url("../../../assets/imgs/currency/right.png"); */
            background-size: 100% 100%;
            display: none;
          }
          .beast_price {
            position: absolute;
            bottom: 0;
            right: 15px;
            height: 17px;
            font-size: 16px;
            font-weight: 400;
            line-height: 24px;
            font-weight: 500;
            color: var(--font-primary-color);
            line-height: 17px;
          }

          .left {
            display: flex;
            align-items: center;
            img {
              margin-right: 10px;
              width: 24px;
              height: 24px;
              &.card {
                height: 16px;
              }
            }
            .text {
              font-size: 16px;
              font-weight: 500;
              color: rgba(0,0,0,0.85);
            }
          }
          .right {
            font-size: 16px;
            font-weight: 500;
            color: rgba(0,0,0,0.85);
          }
          &.active {
            border-color:var(--border-primary-color);
            .left{
              .text {
                color: var(--font-primary-color);
              }
            }
            .right {
              color: var(--font-primary-color);
            }
          }
        }
      }
      .popBtn{
        border-top: 1px solid rgba(0,0,0,0.06);;
        padding: 10px 24px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        .delay_tip{
          font-size: 14px;
          font-weight: 400;
          color: rgba(0,0,0,0.45);
          line-height: 17px;
        }
        .foure_block {
          cursor: pointer;
          height: 32px;
          background: #14B298;
          border-radius: 16px;
          padding: 0 21px;
          box-sizing: border-box;
          height: 32px;
          line-height: 32px;
          color: #ffffff;
          font-size: 14px;
          font-weight: 400;
          /* &.yellow {
            background: #ffac00;
          }
          &.sell {
            background: #e45555;
          } */
        }
      }
      .section_three {
        padding: 51px 10px;
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        .first_block {
          width: 100%;
          display: flex;
          align-items: center;
          img {
            margin-right: 10px;
            width: 30px;
            height: 30px;
          }
          .tit {
            height: 37px;
            font-size: 26px;
            font-family: PingFangSC-Semibold, PingFang SC;
            font-weight: 600;
            color: #333333;
            line-height: 37px;
            letter-spacing: 1px;
          }
        }
      }
    }
  }
  .payment_tip {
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
    .payment_tip_block {
      width: 100%;
      background-color: #ffffff;

      .first {
        margin: 50px 0;
        font-size: 14px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: #666666;
      }

      .foure {
        cursor: pointer;
        width: 370px;
        height: 40px;
        line-height: 40px;
        text-align: center;

        background: var( --background-primary-color);
        border-radius: 6px;
        font-size: 14px;

        font-weight: 500;
        color: #ffffff;
      }
    }
  }
  .ischeck_mask_card {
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
</style>
