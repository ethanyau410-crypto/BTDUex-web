<template>
  <div class="advertising_page">
    <div class="advertising_container">
      <!-- 1.我想----新增广告----------------start---------- -->
      <!-- <tab-coin /> -->
      <div class="advertising_page_name border_bottom">
        {{ $t("advertising.t50") }}
      </div>
      <el-row>
        <el-col :span="4">
          <div style="opacity: 0;">内容</div>
        </el-col>
        <el-col :span="18">
          <!--  v-if="!isUpdate" -->
          <div class="section_one mgt39 section_style_buy">
            <div class="col_two_buy">
              <!-- 出售/购买 -->
              <div class="select_box_buy">
                <div v-for="item in typeList"
                     :key="item.value"
                     :label="item.label"
                     :value="item.id"
                     :class="[item.id == curType ? 'active tags' : 'tags']"
                     @click="typeChange(item.id)"

                >{{item.label}}</div>
              </div>
            </div>
            <div class="col_three">
              <div class="sele_name">
                {{ $t("advertising.t89")}}
              </div>
              <div class="select_box_buy">
                <img src="" class="img" />
                <el-select
                  v-model.trim="coninParams.CurCoin"
                  @change="changeCoin()"
                  :placeholder="$t('advertising.t3')"
                >
                  <el-option
                    v-for="item in CoinList"
                    :key="item.unit"
                    :label="item.unit"
                    :value="item.unit"
                  >
                  </el-option>
                </el-select>
              </div>
            </div>
            <div class="col_fours">
              <div class="sele_name" v-if="curType == 2">{{ $t("advertising.t4") }}</div>
              <div class="sele_name" v-if="curType == 1">{{ $t("advertising.t5") }}</div>
              <div class="select_box_buy">
                <img src="" class="img" />
                <el-select
                  v-model.trim="coninParams.CurFiat"
                  @change="changeFiat()"
                  :placeholder="$t('advertising.t3')"
                >
                  <el-option
                    v-for="item in FiatList"
                    :key="item.name"
                    :label="item.name"
                    :value="item.name"
                  >
                  </el-option>
                </el-select>
              </div>
            </div>
          </div>
          <!-- 1我想----修改广告----------------end---------- -->
          <!-- 2.价格设置，当前市场最低出售价 -->
          <div class="section_two section_style_buy">
            <div class="col_one">
              <div class="top_row_buy sele_tit">
                {{ $t("advertising.t8")
                }}
              </div>
            </div>
            <div class="col_two">
              <div class="">
                <div class="sele_name">{{ $t("advertising.t11") }}</div>
                <div class="select_box_buy">
                  <div v-for="item in PriceMentList"
                       :key="item.value"
                       :label="item.label"
                       :value="item.id"
                       :class="[item.id == curPriceMent ? 'active tags' : 'tags']"
                       @click="priceMentChange(item.id)"

                  >{{item.label}}</div>
                </div>
                <!-- 固定价格/浮动价格切换 -->
                <!-- <el-select
                  v-model="curPriceMent"
                  @change="priceMentChange"
                  :placeholder="$t('advertising.t3')"
                >
                  <el-option
                    v-for="item in PriceMentList"
                    :key="item.id"
                    :label="item.label"
                    :value="item.id"
                  >
                  </el-option>
                </el-select> -->
              </div>
              <!-- <div class="bottom_row"> -->
              <!-- 卖--filter判断固定.浮动 -->
              <!-- <span v-if="curType == 2">
                {{ floatLowPrice | formatFiatNumber }}</span
              >

              <span v-if="curType == 1">
                {{ floatHighPrice | formatFiatNumber }}</span
              >
              {{ coninParams.CurFiat }} -->
              <!-- </div> -->
            </div>

            <div class="col_three col_three_new">
              <!-- 您的报价- -->
              <div class="top_row" v-if="curPriceMent == 1">
                <div class="tit">
                  {{ $t("advertising.t12")
                  }}<span>({{ $t("advertising.t13") }})</span>
                </div>
                <div class="input_box_new">
                  <input type="text" @input="inputPrice()" v-model="params.price" />
                  <div class="blue_btn">{{ coninParams.CurFiat }}</div>
                </div>
              </div>
              <!-- 浮动价格加减框 -->
              <!-- <div class="top_row" v-if="curPriceMent == 2"></div> -->
              <div class="bottom_row">
                <div class="input_block" v-if="curPriceMent == 2">
                  <div class="tit">{{ $t("advertising.t14") }}</div>
                  <div class="input_box">
                    <div
                      @click.stop="reduce()"
                      class="blue_btn left"
                      style="width: 40px; cursor: pointer"
                    >
                      <span class="iconfont icon-jianhao"></span>
                    </div>
                    <div class="center input">
                      {{ params.premiseRate }}
                    </div>
                    <!-- <input
                      @input="floatInput()"
                      class="center"
                      v-model.trim="params.premiseRate"
                      type="text"
                    /> -->
                    <span style="padding-right: 10px"> %</span>

                    <div
                      @click.stop="add()"
                      class="blue_btn"
                      style="width: 40px; cursor: pointer"
                    >
                      <span class="iconfont icon-jiahao1"></span>
                    </div>
                  </div>
                </div>
                <div class="input_block" v-if="curPriceMent == 2">
                  <div v-if="curType == 1" class="tit">
                    {{ $t("advertising.t86") }}
                  </div>
                  <div v-if="curType == 2" class="tit">
                    {{ $t("advertising.t15") }}
                  </div>
                  <div class="input_box">
                    <!-- @input="inputPrice('float')" -->
                    <input
                      type="text"
                      @input="inputPriceLimit"
                      v-model.trim="params.priceLimit"
                    />
                    <div class="blue_btn">{{ coninParams.CurFiat }}</div>
                  </div>
                </div>
              </div>
              <!-- 3.交易数量设置，交易限额 -->
              <div class="section_three section_style_buy">
                <div class="col_one">
                  <div class="top_row_buy sele_tit">
                    {{ $t("advertising.t16")
                    }}
                    <!-- <span class="required_text">({{ $t("advertising.t2") }})</span> -->
                  </div>
                  <div class="sele_name">
                    {{ $t("advertising.t17")
                    }}
                    <!-- <span class="required_text">({{ $t("advertising.t2") }})</span> -->
                  </div>
                </div>
                <div class="col_two">
                  <div class="top_row">
                    <div class="input_box_new" style="width:320px">
                      <input
                        type="text"
                        :placeholder="
                  curCoinItem.publishMaxAmount
                    ? $t('advertising.t80') + ' ' + curCoinItem.publishMaxAmount
                    : ''
                "
                        v-model="params.quantity"
                        @input="inputNum()"
                      />

                      <div class="blue_btn">{{ coninParams.CurCoin }}</div>
                      <div v-if="curType == 2" class="all_btn" @click.stop="allIn()">
                        {{ $t("advertising.t70") }}
                      </div>
                    </div>
                    <!-- 最小限额提示，购买 -->
                    <!-- <div
                      class="red_tip"
                      v-if="
                        tipMinPrice &&
                          parseFloat(params.quantity) < parseFloat(params.minLimit)
                      "
                    >
                      {{ $t("advertising.t22") }}{{ params.minLimit }}
                    </div> -->

                    <div class="desc desc_new" v-if="curType == 2">
              <span
                class="desc_span1">
                {{ $t("advertising.t18") }}：
              </span>
                      <span
                        class="desc_span2"
                        style=""
                      >{{ priceData.quantityAvailable | formatNumber }}
                {{ coninParams.CurCoin}}
                </span>
                      <a
                        @click.stop="toTrade()"
                        class="un_line"
                        style="color:var(--font-primary-color); margin-left: 10px"
                      >
                        <img src="@/assets/imgs/switch.png" />
                        {{ $t("advertising.t19") }}
                      </a
                      >
                    </div>
                  </div>

                  <!-- ----------------------最小限额------------------new -->
                </div>

                <!-- 最大限额 ---new------>
                <div class="transaction_limet_box">
                  <div class="sele_name">{{ $t("advertising.t11") }}</div>
                  <div class="transaction_limet_input">

                    <div class="bottom_row_new">
                      <!-- 标题 -->
                      <!-- 输入框 -->
                      <div class="input_box">
                        <input
                          :placeholder="
                    tipMinPrice ? $t('advertising.t20') : ''
                  "
                          type="text"
                          v-model="params.minLimit"
                          @input="checkMin()"
                        />
                        <!-- <div class="blue_btn">{{ coninParams.CurFiat }}</div> -->
                        <!-- <div class="blue_btn">{{ coninParams.CurFiat }}</div> -->
                      </div>
                      <!-- 最小限额提示，购买 -->
                      <div
                        class="red_tip"
                        v-if="
                  tipMinPrice &&
                    parseFloat(params.minLimit) < parseFloat(tipMinPrice)
                "
                      >
                        {{ $t("advertising.t22") }}{{ tipMinPrice }}
                      </div>

                      <!-- <div class="bottom_row"></div> -->
                    </div>
                    <span>~</span>
                    <div class="bottom_row_new">
                      <!-- <div class="tit">
                        {{ $t("advertising.t23")
                        }}
                      </div> -->
                      <div class="input_box">
                        <input
                          type="text"
                          v-model="params.maxLimit"
                          :placeholder="
                  tipMaxPrice ? $t('advertising.t23') : ''
                "
                          @input="checkMax()"
                        />
                        <!-- <div class="blue_btn">{{ coninParams.CurFiat }}</div> -->
                        <!-- <div class="blue_btn">{{ coninParams.CurFiat }}</div> -->
                      </div>
                      <div
                        class="red_tip"
                        v-if="
                tipMaxPrice &&
                  parseFloat(params.maxLimit) > parseFloat(tipMaxPrice)
              "
                      >
                        {{ $t("advertising.t25") }}{{ tipMaxPrice }}
                      </div>
                    </div>
                  </div>
                </div>
                <!-- 4.付款方式 -->
                <div class="section_four section_style_new">
                  <div class="col_one sele_tit" v-if="curType == 1">
                    {{ $t("advertising.t26")
                    }}
                    <!-- <span class="required_text">( {{ $t("advertising.t2") }})</span> -->
                  </div>

                  <div class="col_one sele_tit" v-else>
                    {{ $t("advertising.t75")
                    }}<span class="required_text">( {{ $t("advertising.t2") }})</span>
                  </div>

                  <!-- 出售-展示我的支付方式----------- -->
                  <div class="col_two" v-if="curType == 2">
                    <div class="one_rows">
                      {{ $t("advertising.t27")
                      }}<span class="required_text">( {{ $t("advertising.t28") }})</span
                    ><span class="blue" @click.stop="getMyPayMentList('refresh')">
              {{ $t("advertising.t29") }}</span
                    >
                    </div>

                    <div class="two_row two_rows">
                      <el-checkbox-group
                        v-model="myPayMentListSelePmId"
                        @change="changePayMentStatus(index)"
                        :max="3">
                        <el-checkbox v-for="(item, index) in myPayMentList" :label="item.pmId" :key="index">
                          <div class="li">
                            <div class="li_payment_box">
                              <img :src="item.logo" alt="" />
                              <div class="payment_desc">{{ item.pmIdName }}</div>
                            </div>
                            <div class="li_username_boxs">{{ item.user }}</div>
                            <div class="li_account_box_cards" v-if="item.pmId == 1">
                              <div class="left_bank_names">
                                {{ item.bank }}
                              </div>
                              <div class="left_bank_values">{{ item.account | filPhone }}</div>
                            </div>
                            <div class="li_account_boxs" v-if="item.pmId != 1">
                              {{ item.account | filPhone }}
                            </div>
                          </div>

                        </el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-if="curType == 1" class="four_rows" @click.stop="toSetting()">
                      + {{ $t("advertising.t32") }}
                    </div>
                    <div
                      v-if="curType != 1"
                      class="four_rows"
                      @click.stop="toShowAddPayment()"
                    >
                      + {{ $t("advertising.t76") }}
                    </div>

                    <div class="five_row"></div>
                  </div>
                  <!-- 购买-展示平台支持的支付方式和我的子集----------- -->
                  <div class="col_two col_two_content" v-if="curType == 1">
                    <div class="one_row">
                      {{ $t("advertising.t72")
                      }}<span class="required_text">( {{ $t("advertising.t28") }})</span
                    ><span class="blue" @click.stop="getAllPayMentList('refresh')">
              {{ $t("advertising.t29") }}</span
                    >
                    </div>

                    <div class="two_row">
                      <div
                        class="li"
                        v-for="(item, index) in allPayMentList"
                        :key="index"
                      >
                        <div class="li_switch_box">
                          <el-switch
                            :value="item.swicthStatus ? true : false"
                            @change="changeBuyPayMentStatus(item, index)"
                            active-color="#3967F1"
                            inactive-color="#cccccc"
                          >
                          </el-switch>
                        </div>
                        <div class="li_payment_box">
                          <img :src="item.logo" alt="" />
                          <div class="payment_desc">{{ item.name }}</div>
                        </div>
                      </div>
                    </div>

                    <div class="three_row">
                      {{ $t("advertising.t74") }}
                    </div>
                    <div class="five_row"></div>
                  </div>
                  <!-- 购买-展示平台支持的支付方式和我的子集----end------- -->

                </div>
                <!-- ----------end--------------- -->
                <!-- 5.交易备注 -->
                <div class="section_five section_style_new">
                  <div class="col_one recommended_new">
                    {{ $t("advertising.t33")
                    }}<span class="required_text">( {{ $t("advertising.t34") }})</span>
                    <div class="col_one_tips">{{ $t("advertising.t35") }}</div>
                  </div>
                  <div class="col_twos">
            <textarea
              class="input_boxs"
              v-model.trim="params.remark"
              cols="30"
              rows="10"
              maxlength="200"
              :placeholder="$t('advertising.t36')"
            ></textarea>
                  </div>
                </div>
                <div
                  class="section_six section_style_new"
                  :class="
            !createData.needKyc3 &&
            !createData.regTime &&
            !createData.haveAmount &&
            !createData.fiatTx
              ? 'no-border'
              : null
          "
                >
                  <div class="col_one recommended_new">
                    {{ $t("advertising.t37")}}
                    <span class="required_text">( {{ $t("advertising.t38") }})</span>
                  </div>
                  <div class="col_twos">

            <textarea
              class="input_boxs"
              v-model.trim="params.autoResp"
              cols="30"
              rows="10"
              maxlength="200"
              :placeholder="$t('advertising.t69')"
            ></textarea>
                    <div class="tits">{{ $t("advertising.t39") }}</div>
                  </div>
                </div>
                <!-- 尾部选项集合 -->
                <div
                  class="section_seven section_style_new"
                  v-if="
            createData.needKyc3 ||
              createData.regTime ||
              createData.haveAmount ||
              createData.fiatTx
          "
                >
                  <div class="sele_tit">
                    {{ $t("advertising.t40")
                    }}
                  </div>
                  <div class="col_one sele_name">
                    {{ $t("advertising.t40")
                    }}<span class="required_text">({{ $t("advertising.t38") }})</span>
                  </div>
                  <div class="col_twos">
                    <div class="tits">
                      {{ $t("advertising.t42") }}
                    </div>
                    <!-- 限制设置 -->
                    <div class="list">
                      <div class="li" v-if="createData.needKyc3">
                        <div
                          class="check_box"
                          v-if="!params.kyc3"
                          @click.stop="params.kyc3 = true"
                        ></div>
                        <div
                          class="check_box active"
                          v-if="params.kyc3"
                          @click.stop="params.kyc3 = false"
                        >
                          <div class="child"></div>
                        </div>
                        <div class="right_text">
                          <span>{{ $t("advertising.t43") }}</span>
                        </div>
                      </div>

                      <div class="li" v-if="createData.regTime">
                        <div
                          class="check_box"
                          v-if="!checkRegNumber"
                          @click.stop="checkRegNumber = true"
                        ></div>
                        <div
                          class="check_box active"
                          v-if="checkRegNumber"
                          @click.stop="checkRegNumber = fasle"
                        >
                          <div class="child"></div>
                        </div>
                        <div class="right_text">
                          <span>{{ $t("advertising.t44") }}</span>
                          <input
                            type="text"
                            class="inputs"
                            style="text-align: center"
                            @input="inputLimitRegNumber"
                            v-model.trim="params.regNumber"
                          />
                          <span>{{ $t("advertising.t45") }}</span>
                        </div>
                      </div>

                      <div class="li" v-if="createData.fiatTx">
                        <div
                          class="check_box"
                          v-if="!checkTxNumber"
                          @click.stop="checkTxNumber = true"
                        ></div>
                        <div
                          class="check_box active"
                          v-if="checkTxNumber"
                          @click.stop="checkTxNumber = fasle"
                        >
                          <div class="child"></div>
                        </div>
                        <div class="right_text">
                          <span>{{ $t("advertising.t46") }}</span>
                          <input
                            type="text"
                            class="inputs"
                            style="text-align: center"
                            @input="inputLimitTxNumber"
                            v-model.trim="params.txNumber"
                          />
                          <span>{{ $t("advertising.t47") }}</span>
                        </div>
                      </div>

                      <div class="li" v-if="createData.haveAmount">
                        <div
                          class="check_box"
                          v-if="!checkUsdtAmount"
                          @click.stop="checkUsdtAmount = true"
                        ></div>
                        <div
                          class="check_box active"
                          v-if="checkUsdtAmount"
                          @click.stop="checkUsdtAmount = fasle"
                        >
                          <div class="child"></div>
                        </div>
                        <div class="right_text">
                          <span>{{ $t("advertising.t48") }}</span>
                          <div class="inps">
                            <input
                              style="text-align: center"
                              type="text"
                              @input="inputLimitBtc"
                              v-model.trim="params.usdtAmount"
                            />
                            <span>{{ coninParams.CurCoin }}</span>
                          </div>

                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <!-- 按钮 -->
                <div class="section_eights">
                  <div
                    class="right_btn btn"
                    v-if="isUpdate"
                    @click.stop="createAdBtn('edit')"
                  >
                    {{ $t("advertising.t51") }}
                  </div>
                  <div class="right_btn btn" v-if="!isUpdate" @click.stop="createAdBtn()">
                    {{ $t("advertising.t50") }}
                  </div>
                  <div class="left_btn btn" @click.stop="toBack()">
                    {{ $t("advertising.t49") }}
                  </div>


                </div>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :span="2">
          <div>  </div>
        </el-col>
      </el-row>

      <!-- 我想----修改广告----------------start---------- -->
      <!-- <div class="section_one section_style" v-if="isUpdate">
        <div class="col_one">
          {{ $t("advertising.t1")
          }}<span class="required_text">({{ $t("advertising.t2") }})</span>
        </div>
        <div class="col_two">
          <div class="select_box_readonly" v-if="editParams.advertiseType">
            {{ $t("advertising.t6") }}
          </div>
          <div class="select_box_readonly" v-if="!editParams.advertiseType">
            {{ $t("advertising.t7") }}
          </div>
        </div>
        <div class="col_three">
          <div class="select_box_readonly">
            {{ editParams.coinUnit }}
          </div>
        </div>
        <div class="col_four">
          <div class="name">{{ $t("advertising.t4") }}</div>
          <div class="select_box_readonly">
            {{ editParams.fiat }}
          </div>
        </div>
      </div> -->
      <!-- 我想----修改广告----------------end---------- -->
      <!-- <div class="section_eight">
        <div class="left_btn btn" @click.stop="toBack()">
          {{ $t("advertising.t49") }}
        </div>
        <div class="right_btn btn" v-if="!isUpdate" @click.stop="createAdBtn()">
          {{ $t("advertising.t50") }}
        </div>
        <div
          class="right_btn btn"
          v-if="isUpdate"
          @click.stop="createAdBtn('edit')"
        >
          {{ $t("advertising.t51") }}
        </div>
      </div> -->
    </div>
    <!-- 支付密码确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="$t('advertising.t52')"
      :visible.sync="isShowOptionPop"
      custom-class="option_mask_card"
      width="418px"
      center
    >
      <!-- 安全验证 -->
      <div class="userinfo_card_block">
        <div class="first_row">{{ $t("advertising.t53") }}</div>

        <div class="second_row">{{ $t("advertising.t54") }}</div>

        <div
          class="border_input_row padding-right"
          :class="{ red: !params.jyPassword && startCreate }"
        >
          <input
            v-if="!showPayPass"
            type="password"
            v-model.trim="params.jyPassword"
            :v-else-if="$t('advertising.t55')"
          />

          <input
            v-if="showPayPass"
            type="text"
            v-model.trim="params.jyPassword"
            :v-else-if="$t('advertising.t55')"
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
        <div class="aabtn">
          <div class="three_btn" @click.stop="createAd()">
            {{ $t("advertising.t56") }}
          </div>
        </div>

      </div>
    </el-dialog>

    <trade-pop ref="tradepop" @regetbalance="getPrice()" />
    <update-pay-list
      v-if="isShowUpload"
      ref="updatePayList"
      @closeUpload="closeUploadPop()"
      :parentList="myPayMentList"
    />
    <add-pay-ment
      ref="addPayment"
      v-if="isShowAddUpload"
      :list="myPayMentList"
      @closeUpload="closeAddUploadPop()"
      @regetpayment="getMyPayMentList"
    />
  </div>
</template>


<script>
// import tabCoin from "./pageComponents/tabCoin.vue";

// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";

import myUtils from "@/lib/utils/myutils.js";
import md5 from "md5";
// import tradePop from './components/trade.vue'
export default {
  components: {
    // tabCoin,
    tradePop: () => {
      return import("./components/trade.vue");
    },
    updatePayList: () => {
      return import("./components/updatePayList.vue");
    },
    addPayMent: () => {
      return import("./components/addPayMent.vue");
    }
  },
  data() {
    return {
      showPayPass: false,
      isShowOptionPop: false,

      // params.premiseRate: 0,
      isUpdate: false, //修改广告

      curType: 2, //1买2卖

      tipMinPrice: "", //最小限额提示
      tipMaxPrice: "", //最大限额提示
      resMinPrice: "",
      resMaxPrice: "",
      createData: {},
      typeList: [
        {
          label: this.$t("advertising.t6"),
          id: 2
        },
        {
          label: this.$t("advertising.t7"),
          id: 1
        }
      ],
      // 定价方式
      curPriceMent: 1, //1.固定2.浮动

      PriceMentList: [
        {
          label: this.$t("advertising.t57"),
          id: 1
        },
        {
          label: this.$t("advertising.t58"),
          id: 2
        }
      ],
      coninParams: {
        CurCoin: "USDT",
        CurFiat: "HKD"
      },
      buyMaxAmount: 0,
      buyMinAmount: 0,
      sellMinAmount: 0,

      // isBuyMaxOver: false,
      // isBuyMinOver: false,
      // isSellMinOver: false,
      curCoinItem: {
        jyRate: 0,
        buyMaxAmount: 100000,
        buyMinAmount: 0,
        sellMinAmount: 0
      }, //当前币种信息,最大最小交易值

      // 正常币种列表
      CoinList: [
        // {
        //   id: "1",
        //   unit: "BTC"
        // }
      ],

      // 法币种列表
      FiatList: [
        // {
        //   id: "1",
        //   name: "CNY"
        // }
      ],
      startCreate: false, //是否点击了确认,控制rde_border样式

      params: {
        price: "", //报价
        quantity: "", //数量
        priceType: 0, //0固定,1浮动
        maxLimit: "",
        minLimit: "",
        autoResp: "",
        jyPassword: "",
        remark: "",
        premiseRate: 0, //溢价
        priceLimit: "",
        kyc3: false,
        regNumber: "0", //注册天数
        txNumber: "0",
        usdtAmount: "0",
        pay: []
        // payMode: [""]
      },
      curAdItem: {},
      editParams: {
        advertiseType: "",
        fiat: "",
        coinUnit: ""
      },
      editData: {},

      checkRegNumber: false,
      checkTxNumber: false,
      checkUsdtAmount: false,
      allPayMentList: [],
      myPayMentList: [],
      priceData: {
        quantityAvailable: "",
        highPrice: "",
        lowPrice: ""
      },
      isShowUpload: true,
      isShowAddUpload: true,
      isOverMax: false,
      tempPayList: []
    };
  },
  computed: {
    floatHighPrice() {
      //买 且 浮动 发布
      if (this.curType == 1 && this.curPriceMent == 2 && !this.isUpdate) {
        var newPrice =
          (parseFloat(this.priceData.marketPrice) *
            (100 + parseFloat(this.params.premiseRate))) /
          100;
        return parseFloat(newPrice.toFixed(3).slice(0, -1));
      }

      //买 且 浮动 修改
      else if (this.curType == 1 && this.curPriceMent == 2 && this.isUpdate) {
        var upNewPrice =
          (parseFloat(this.editParams.price) *
            (100 + parseFloat(this.params.premiseRate))) /
          100;

        return parseFloat(upNewPrice.toFixed(3).slice(0, -1));
      } else {
        return this.priceData.highPrice;
      }
    },
    floatLowPrice() {
      //卖 且 浮动 发布
      // if (this.curType == 2 && this.curPriceMent == 2 && !this.isUpdate) {
      if (this.curType == 2 && this.curPriceMent == 2) {
        var newPrice =
          (parseFloat(this.priceData.marketPrice) *
            (100 + parseFloat(this.params.premiseRate))) /
          100;

        return parseFloat(newPrice.toFixed(3).slice(0, -1));
      }
      //卖 且 浮动 修改
      // else if (this.curType == 2 && this.curPriceMent == 2 && this.isUpdate) {
      //   var upNewPrice =
      //     (parseFloat(this.editParams.price) *
      //       (100 + parseFloat(this.params.premiseRate))) /
      //     100;

      //   return parseFloat(upNewPrice.toFixed(3).slice(0, -1));

      // }
      // 卖 固定
      else {
        return this.priceData.lowPrice;
      }
    }
  },
  watch: {
    isShowOptionPop(value) {
      if (!value) {
        this.startCreate = false;
        this.params.jyPassword = "";
      }
    }
  },
  methods: {
    // 获得币种列表
    // getCoinList() {
    //   var that = this;
    //   return that.$Server.post("/pass/otc/coin/list");
    // },

    // 法币列表--1.获取法币列表，2-获取该法币的币币限额
    getFiatList() {
      var that = this;
      that.$Server.post("/pass/fiat/list").then(res => {
        if (res.data.code == 0) {
          var fiatData =
            res && res.data && res.data.data && res.data.data.fiat
              ? res.data.data.fiat
              : [];
          that.FiatList = fiatData;
        } else {
          that.$message.error(res.data.message);
        }

        // 修改广告页
        if (this.editParams.fiat) {
          that.coninParams.CurFiat = that.editParams.fiat;
        } else {
          that.coninParams.CurFiat = that.FiatList[0].name;
        }

        that.getCreateData(that.coninParams.CurFiat, "create");
      });
    },

    toShowAddPayment() {
      this.$refs.addPayment.ShowUpdatePayList();
    },
    // 显示修改支付方式弹窗
    toShowUpdatePayList() {
      this.$refs.updatePayList.ShowUpdatePayList();
    },
    // 限制天数
    inputLimitRegNumber() {
      var reg = /^(\.*)(\d+)(\.?)(\d{0}).*$/g;
      if (reg.test(this.params.regNumber)) {
        //正则匹配通过，提取有效文本
        this.params.regNumber = Number(
          this.params.regNumber.replace(reg, "$2$3$4")
        ).toString();
      } else {
        //正则匹配不通过，直接清空
        this.params.regNumber = "";
        return;
      }
      if (this.params.regNumber.length > 4) {
        this.params.regNumber = this.params.regNumber.slice(0, 4);
      }
    },
    // 限制次数
    inputLimitTxNumber() {
      var reg = /^(\.*)(\d+)(\.?)(\d{0}).*$/g;
      if (reg.test(this.params.txNumber)) {
        //正则匹配通过，提取有效文本
        this.params.txNumber = Number(
          this.params.txNumber.replace(reg, "$2$3$4")
        ).toString();
      } else {
        //正则匹配不通过，直接清空
        this.params.txNumber = "";
        return;
      }
      if (this.params.txNumber.length > 4) {
        this.params.txNumber = this.params.txNumber.slice(0, 4);
      }
    },
    // btc最小限制
    inputLimitBtc() {
      var reg = /^(\.*)(\d+)(\.?)(\d{0,8}).*$/g;
      if (reg.test(this.params.usdtAmount)) {
        //正则匹配通过，提取有效文本
        this.params.usdtAmount = this.params.usdtAmount.replace(reg, "$2$3$4");
         // 整数,保留8位
        if (
          this.params.usdtAmount.indexOf(".") == -1
        ) {
          this.params.usdtAmount = this.params.usdtAmount
            .toString()
            .slice(0, 8);
        }else {
          let dian =this.params.usdtAmount.indexOf(".")
          if(dian>=8)
          {
            this.params.usdtAmount = this.params.usdtAmount.toString().slice(0,8)+this.params.usdtAmount.toString().slice(dian)

          }
        }
      } else {
        //正则匹配不通过，直接清空
        this.params.usdtAmount = "";
        return;
      }
    },
    toTrade() {
      this.$refs.tradepop.showPop(this.coninParams.CurCoin);
    },
    // 买卖切换
    typeChange() {
      this.params.pay = [];
      if (this.curType == 1) {
        this.getAllPayMentList();
      } else {
        this.getMyPayMentList();
      }
      // 重新获取市场价
      this.getPrice();
      this.params.quantity = "";
      this.params.price = "";
      this.params.minLimit = "";
      this.params.maxLimit = "";
      this.upMaxMin();
      this.inputNum();
    },
    // 更新当前币种最大最小限额
    upMaxMin() {
      if (this.curType == 1) {
        this.resMinPrice = this.curCoinItem.buyMinAmount;
        this.resMaxPrice = this.curCoinItem.buyMaxAmount;
        this.tipMinPrice = this.curCoinItem.buyMinAmount;
        this.tipMaxPrice = this.curCoinItem.buyMaxAmount;
      } else {
        this.resMinPrice = this.curCoinItem.sellMinAmount;
        this.resMaxPrice = this.curCoinItem.sellMaxAmount;
        this.tipMinPrice = this.curCoinItem.sellMinAmount;
        this.tipMaxPrice = this.curCoinItem.sellMaxAmount;
      }
    },
    // 切换交易币种
    changeCoin() {
      this.curCoinItem = this.CoinList[0];

      this.CoinList.forEach(ele => {
        if (ele.unit == this.coninParams.CurCoin) {
          this.curCoinItem = ele;

          this.upMaxMin();
        }
      });
      this.params.quantity = "";
      this.params.price = "";
      this.params.minLimit = "";
      this.params.maxLimit = "";
      this.getPrice();
    },
    // 切换获取法币
    changeFiat() {
      this.getPrice();
      this.getCreateData(this.coninParams.CurFiat);
    },
    // 固定浮动切换
    priceMentChange(id) {
      this.curPriceMent = id;
      this.params.quantity = "";

      this.params.price = "";
      this.params.priceLimit = "";
      this.params.minLimit = "";
      this.params.maxLimit = "";

      this.tipMinPrice = this.resMinPrice;
      this.tipMaxPrice = this.resMaxPrice;
    },

    reduce() {
      if (parseFloat(this.params.premiseRate) <= -20) {
        return;
      }
      this.params.premiseRate = parseFloat(this.params.premiseRate) - 1;
      // 浮动价格

      // 价格，数量存在，则计算新的最大限额
      if (this.curType == 1) {
        if (Number(this.params.quantity) && Number(this.floatHighPrice)) {
          this.checkFloatMaxBuy();
        } else {
          this.tipMaxPrice = this.resMaxPrice;
        }
      } else {
        if (Number(this.params.quantity) && Number(this.floatLowPrice)) {
          this.checkFloatMaxSell();
        } else {
          this.tipMaxPrice = this.resMaxPrice;
        }
      }
    },
    add() {
      if (parseFloat(this.params.premiseRate) >= 20) {
        return;
      }
      this.params.premiseRate = parseFloat(this.params.premiseRate) + 1;
      // 浮动价格

      // 价格，数量存在，则计算新的最大限额
      if (this.curType == 1) {
        if (Number(this.params.quantity) && Number(this.floatHighPrice)) {
          this.checkFloatMaxBuy();
        } else {
          this.tipMaxPrice = this.resMaxPrice;
        }
      } else {
        if (Number(this.params.quantity) && Number(this.floatLowPrice)) {
          this.checkFloatMaxSell();
        } else {
          this.tipMaxPrice = this.resMaxPrice;
        }
      }
    },
    // 可接受最低价
    inputPriceLimit() {
      var reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
      if (reg.test(this.params.priceLimit)) {
        //正则匹配通过，提取有效文本
        this.params.priceLimit = this.params.priceLimit.replace(reg, "$2$3$4");
      } else {
        //正则匹配不通过，直接清空
        this.params.priceLimit = "";
        return;
      }
    },
    // 输入交易数量
    inputNum() {
      //当前交易币种小数保留位数
      var curCionScale = Number(this.curCoinItem.coinScale) || 0;

      var reg = new RegExp(
        `^(\\.*)(\\d+)(\\.?)(\\d{0,${curCionScale}}).*$`,
        "g"
      );

      if (reg.test(this.params.quantity)) {
        console.log("this.params.quantity", this.params.quantity);
        //正则匹配通过，提取有效文本
        this.params.quantity = this.params.quantity.replace(reg, "$2$3$4");

        var curCoinScale = this.curCoinItem.coinScale
          ? Number(this.curCoinItem.coinScale)
          : 6;
        var dian = this.params.quantity.indexOf(".");

        if (
          dian != -1 &&
          this.params.quantity.length - 1 - dian > curCoinScale
        ) {
          this.params.quantity = this.params.quantity.slice(
            0,
            dian + curCoinScale + 1
          );
        }
      } else {
        //正则匹配不通过，直接清空
        this.params.quantity = "";
      }
      // 超出最大交易数量限额
      if (
        Number(this.params.quantity) > Number(this.curCoinItem.publishMaxAmount)
      ) {
        this.params.quantity = Number(this.curCoinItem.publishMaxAmount);
        return;
      }

      if (this.curPriceMent == 1) {
        //   //固定价格

        //   // 价格，数量存在，则计算新的最大限额
        if (Number(this.params.quantity) && Number(this.params.price)) {
          this.checkFixedMax();
        } else {
          this.tipMaxPrice = this.resMaxPrice;
        }
      } else {
        // 浮动价格

        // 价格，数量存在，则计算新的最大限额
        if (this.curType == 1) {
          if (Number(this.params.quantity) && Number(this.floatHighPrice)) {
            this.checkFloatMaxBuy();
          } else {
            this.tipMaxPrice = this.resMaxPrice;
          }
        } else {
          if (Number(this.params.quantity) && Number(this.floatLowPrice)) {
            this.checkFloatMaxSell();
          } else {
            this.tipMaxPrice = this.resMaxPrice;
          }
        }
      }
    },
    // 全部按钮
    allIn() {
      this.params.quantity = this.priceData.quantityAvailable || 0;
      this.inputNum();
    },
    // 最小值输入判断最小值范围

    checkMin() {
      //当前交易币种小数保留位数
      // var curCionScale = Number(this.curCoinItem.coinScale) || 0;

      var reg = new RegExp(`^(\\.*)(\\d+)(\\.?)(\\d{0,${2}}).*$`, "g");
      if (reg.test(this.params.minLimit)) {
        //正则匹配通过，提取有效文本
        this.params.minLimit = this.params.minLimit.replace(reg, "$2$3$4");
      } else {
        //正则匹配不通过，直接清空
        this.params.minLimit = "";
        return;
      }
      // this.checkMinFun();
    },

    // 输入最大限额事件
    checkMax() {
      //输入框-规则,小数保留位数
      // var curCionScale = Number(this.curCoinItem.coinScale) || 0;

      // var reg = /^(\.*)(\d+)(\.?)(\d{0,6}).*$/g;
      var reg = new RegExp(`^(\\.*)(\\d+)(\\.?)(\\d{0,${2}}).*$`, "g");

      if (reg.test(this.params.maxLimit)) {
        //正则匹配通过，提取有效文本
        this.params.maxLimit = this.params.maxLimit.replace(reg, "$2$3$4");
      } else {
        //正则匹配不通过，直接清空
        this.params.maxLimit = "";
        return;
      }
    },
    errorMsg: myUtils.throttle(function() {
      this.$message.error(this.$t("advertising.t71"));
    }),

    // 计算最小限额
    compuMinTipPrice(value) {
      // 买 固定
      if (value == 1) {
        // 返回的最小限额
        let buyMinAmount = 0;

        this.CoinList.forEach(ele => {
          if (ele.unit == this.coninParams.CurCoin) {
            buyMinAmount = ele.buyMinAmount;
            console.log("buyMinAmount", ele.buyMinAmount);
          }
        });
        if (buyMinAmount) {
          this.tipMinPrice = parseFloat(buyMinAmount);
        } else {
          this.tipMinPrice = "";
        }
      }

      // 卖 固定
      if (value == 2) {
        // 返回的最小限额
        let sellMinAmount = 0;

        this.CoinList.forEach(ele => {
          if (ele.unit == this.coninParams.CurCoin) {
            sellMinAmount = ele.sellMinAmount;
          }
        });
        if (sellMinAmount) {
          this.tipMinPrice = parseFloat(sellMinAmount);
        } else {
          this.tipMinPrice = "";
        }
      }
      //买 浮动
      if (value == 3) {
        // 返回的最小限额
        let buyMinAmount = 0;

        this.CoinList.forEach(ele => {
          if (ele.unit == this.coninParams.CurCoin) {
            buyMinAmount = ele.buyMinAmount;
          }
        });

        if (this.floatHighPrice && buyMinAmount) {
          this.tipMinPrice = parseFloat(buyMinAmount);
        } else {
          this.tipMinPrice = "";
        }
      }
      //卖 浮动
      if (value == 4) {
        // 返回的最小限额
        let sellMinAmount = 0;

        this.CoinList.forEach(ele => {
          if (ele.unit == this.coninParams.CurCoin) {
            sellMinAmount = ele.sellMinAmount;
          }
        });

        console.log("this.floatLowPrice", this.floatLowPrice);
        if (this.floatLowPrice && sellMinAmount) {
          this.tipMinPrice = parseFloat(sellMinAmount);
        } else {
          this.tipMinPrice = "";
        }
      }
    },

    // 输入报价
    inputPrice() {
      // 小数正则
      var reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
      if (reg.test(this.params.price)) {
        //正则匹配通过，提取有效文本
        this.params.price = this.params.price.replace(reg, "$2$3$4");
      } else {
        //正则匹配不通过，或为空 ，直接清空
        this.params.price = "";
        this.tipMaxPrice = this.resMaxPrice;
        return;
      }

      //---------old-----------
      var buyMaxNum = 0;
      var buyMinNum = 0;
      var sellMinNum = 0;
      var sellMaxNum = this.priceData.quantityAvailable;
      this.CoinList.forEach(ele => {
        if (ele.unit == this.coninParams.CurCoin) {
          buyMaxNum = ele.buyMaxAmount;
          buyMinNum = ele.buyMinAmount;
          sellMinNum = ele.sellMinAmount;
        }
      });

      // 保留小数2位
      var dian = this.params.price.indexOf(".");
      if (dian != -1 && this.params.price.length - 1 - dian > 2) {
        this.params.price = this.params.price.slice(0, dian + 3);
      }

      // 价格，数量存在，则计算新的最大限额
      if (Number(this.params.quantity) && Number(this.params.price)) {
        // this.tipMaxPrice =
        this.checkFixedMax();
      } else {
        this.tipMaxPrice = this.resMaxPrice;
      }
    },
    // 最大限额保留2位,向下取舍
    formatCoinNumber(value) {
      if (value && Number(value) != 0) {
        var numValue = Number(value);

        var filNUmber =
          Math.floor(computeFloatNum.multiply(numValue, 100)) / 100;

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

    checkFixedMax() {
      var newMaxPrice = this.formatCoinNumber(
        Number(this.params.quantity) * Number(this.params.price)
      );

      if (parseFloat(newMaxPrice) > parseFloat(this.resMaxPrice)) {
        this.tipMaxPrice = this.resMaxPrice;
        this.isOverMax = true;
        this.overMaxPopTip();
      } else {
        this.tipMaxPrice = newMaxPrice;
        this.isOverMax = false;
      }
    },
    checkFloatMaxBuy() {
      var newMaxPrice = this.formatCoinNumber(
        Number(this.params.quantity) * Number(this.floatHighPrice)
      );
      if (parseFloat(newMaxPrice) > parseFloat(this.resMaxPrice)) {
        this.tipMaxPrice = this.resMaxPrice;
        this.isOverMax = true;
        this.overMaxPopTip();
      } else {
        this.tipMaxPrice = newMaxPrice;
        this.isOverMax = false;
      }
    },
    checkFloatMaxSell() {
      var newMaxPrice = this.formatCoinNumber(
        Number(this.params.quantity) * Number(this.floatLowPrice)
      );

      if (parseFloat(newMaxPrice) > parseFloat(this.resMaxPrice)) {
        this.tipMaxPrice = this.resMaxPrice;
        this.isOverMax = true;
        this.overMaxPopTip();
      } else {
        this.tipMaxPrice = newMaxPrice;
        this.isOverMax = false;
      }
    },
    // 价格*数量=超出最大限额提示
    overMaxPopTip: myUtils.throttle(function() {
      this.$message.error(this.$t("advertising.t85"));
    }),

    // 购买状态switch开关
    changeBuyPayMentStatus(item, index) {
      console.log("当前项", item, index);
      console.log("myPayMentList", this.myPayMentList);
      // 已激活的支付类型
      var activePmId = [];
      this.myPayMentList.forEach(ele => {
        activePmId.push(ele.pmId);
      });

      console.log("activePmId", activePmId);

      // 已开启3个
      if (!item.swicthStatus && this.params.pay.length >= 3) {
        // this.$message.error(this.$t("advertising.t59"));
        this.$message.error(this.$t("advertising.t78"));
        return;
      }

      // 是否已激活，可添加
      var isCanUser = false;
      activePmId.forEach(ele => {
        if (ele == item.id) {
          isCanUser = true;
        }
      });

      if (!isCanUser) {
        this.$message.error(this.$t("advertising.t79"));
        return;
      }

      // 不存在则添加
      if (!item.swicthStatus) {
        this.params.pay.push(item.id);
      } else {
        // 存在则删除
        this.params.pay.forEach((ele, i) => {
          if (ele == item.id) {
            this.params.pay.splice(i, 1);
          }
        });
      }
      item.swicthStatus = !item.swicthStatus;

      var newArr = [];
      this.allPayMentList.forEach(ele => {
        newArr.push(ele);
      });
      this.allPayMentList = newArr;
    },

    //出售swicth开关
    changePayMentStatus(item, index) {
      if (!item.swicthStatus && this.params.pay.length >= 3) {
        this.$message.error(this.$t("advertising.t59"));
        return;
      }

      if (!item.swicthStatus) {
        this.params.pay.push(item.pmId);
      } else {
        this.params.pay.forEach((ele, i) => {
          if (ele == item.pmId) {
            this.params.pay.splice(i, 1);
          }
        });
      }
      item.swicthStatus = !item.swicthStatus;

      var newArr = [];

      this.myPayMentList.forEach(ele => {
        newArr.push(ele);
      });
      this.myPayMentList = newArr;
      console.log("this.myPayMentList", this.myPayMentList);
    },

    toSetting() {
      this.$router.push({ path: "setting" });
    },

    //获取平台的支付方式列表
    getAllPayMentList(type) {
      var that = this;
      that.$Server
        .post("/ucenter/web/pay/available_list")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            this.allPayMentList = resData;
            this.allPayMentList.forEach(ele => {
              ele.swicthStatus = false;
            });
            console.log("111222-resData", resData);
            // 修改广告-展开默认
            if (this.editParams.advertiseType == 0) {
              for (let i = 0; i < this.tempPayList.length; i++) {
                const item = this.tempPayList[i];
                resData.forEach(ele => {
                  if (item.id == ele.id) {
                    ele.swicthStatus = true;
                  }
                });
              }
            }

            if (type) {
              this.params.pay = [];
              that.$message.success(this.$t("advertising.t73"));
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    //获取我的支付方式列表
    getMyPayMentList(type) {
      var that = this;
      that.$Server
        .post("/ucenter/web/pay/list")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            // that.myPayMentList = resData;
            console.log("resData", resData);
            // 我已激活的支付方式
            var newParamsList = [];
            resData.forEach(ele => {
              if (ele.status == 1) {
                newParamsList.push(ele);
              }
            });

            newParamsList.forEach(ele => {
              ele.swicthStatus = false;
            });
            that.myPayMentList = newParamsList;

            console.log("that.myPayMentList", that.myPayMentList);
            if (type == "refresh") {
              this.params.pay = [];
              that.$message.success(this.$t("advertising.t73"));
            }

            // 出售--展开该该广告已开启的支付方式
            if (this.editParams.advertiseType) {
              for (let i = 0; i < this.tempPayList.length; i++) {
                const item = this.tempPayList[i];
                newParamsList.forEach(ele => {
                  if (item.id == ele.pmId) {
                    ele.swicthStatus = true;
                  }
                });
              }
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    },

    // 获取币币列表，及限额数据
    getCreateData(value, type) {
      var that = this;
      that.$Server
        .post("/pass/advertise/create_data", { fiat: value })
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            // console.log("33333-------获取币币列表--", value);
            console.log("333333-------resData", resData);
            this.CoinList = resData.coin;
            this.createData = resData;
            // 修改广告
            // if (this.curAdItem.id) {
            //   this.createData.fiatTx = this.fiatTx;
            //   this.createData.haveAmount = this.curAdItem.haveAmount;
            //   this.createData.needKyc3 = this.curAdItem.needKyc3;
            //   this.createData.regTime = this.curAdItem.regTime;
            // }

            // 页面首次查询
            if (type == "create") {
              // 修改广告进来
              if (this.editParams.coinUnit) {
                this.CoinList.forEach(ele => {
                  if (ele.unit == this.editParams.coinUnit) {
                    this.coninParams.CurCoin = ele.unit;
                    // 当前币币信息,含最大/小交易值
                    this.curCoinItem = ele;
                  }
                });
              } else {
                this.CoinList.forEach(ele => {
                  if (ele.unit == "USDT") {
                    this.coninParams.CurCoin = ele.unit;
                    // 当前币币信息,含最大/小交易值
                    this.curCoinItem = ele;
                  }
                });
              }
            } else {
              // this.curCoinItem= this.CoinList
              this.CoinList.forEach(ele => {
                if (ele.unit == this.coninParams.CurCoin) {
                  this.curCoinItem = ele;
                }
              });
            }

            if (that.curType == 1) {
              that.resMinPrice = this.curCoinItem.buyMinAmount;
              that.resMaxPrice = this.curCoinItem.buyMaxAmount;
              that.tipMinPrice = this.curCoinItem.buyMinAmount;
              that.tipMaxPrice = this.curCoinItem.buyMaxAmount;
            } else {
              that.resMinPrice = this.curCoinItem.sellMinAmount;
              that.resMaxPrice = this.curCoinItem.sellMaxAmount;
              that.tipMinPrice = this.curCoinItem.sellMinAmount;
              that.tipMaxPrice = this.curCoinItem.sellMaxAmount;
            }

            this.getPrice();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    },

    closeUploadPop() {
      console.log("--------------closeUploadPop-yes");
      this.isShowUpload = false;
      this.$nextTick(() => {
        this.isShowUpload = true;
      });
    },

    closeAddUploadPop() {
      this.isShowAddUpload = false;
      this.$nextTick(() => {
        this.isShowAddUpload = true;
      });
    },

    // 获取市场价,及可出售数量
    getPrice() {
      var that = this;
      var sendParams = {};
      sendParams.coin = this.coninParams.CurCoin;
      sendParams.fiat = this.coninParams.CurFiat;
      sendParams.advertiseType = this.curType == 1 ? 0 : 1;
      if (Number(this.curType) == 2) {
        sendParams.type = "otc";
      } else {
        sendParams.type = "";
      }
      that.$Server
        .post("/pass/advertise/price", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];

            this.priceData = resData;
            console.log("this.priceData", this.priceData);
            // 买卖切换更新最小/最大限额
            // that.priceMentChange();
            this.tipMinPrice = this.resMinPrice;
            this.tipMaxPrice = this.resMaxPrice;
          } else {
            that.$message.error(res.data.message);
          }
        })

        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    },
    toBack() {
      this.$router.go(-1);
    },
    // 创建广告按钮
    createAdBtn() {
      // 1.用户已开通的支付方式非空判断
      if (!this.myPayMentList.length) {
        this.$message.warning(this.$t("advertising.t62"));
        return;
      }
      // 2.价格--非空判断
      // 2.1浮动价格
      if (this.curPriceMent == 2) {
        // 买
        if (this.curType == 1) {
          if (!this.floatHighPrice || this.floatHighPrice == "0") {
            this.$message.warning(this.$t("advertising.t63"));
            return;
          }
        }
        // 卖
        if (this.curType == 2) {
          if (!this.floatLowPrice || this.floatLowPrice == "0") {
            this.$message.warning(this.$t("advertising.t63"));
            return;
          }
        }
      } else {
        // 2.2固定价格
        if (!this.params.price || this.params.price == "0") {
          this.$message.warning(this.$t("advertising.t63"));
          return;
        }
      }
      // 数量非空
      if (!this.params.quantity || this.params.quantity == "0") {
        this.$message.warning(this.$t("advertising.t64"));
        return;
      }
      // 最小值
      if (!this.params.minLimit || this.params.minLimit == "0") {
        this.$message.warning(this.$t("advertising.t66"));
        return;
      }
      // 最大值
      if (!this.params.maxLimit || this.params.maxLimit == "0") {
        this.$message.warning(this.$t("advertising.t65"));
        return;
      }

      // 交易的最小限额低于配置最低限额
      // if (this.isBuyMinOver && this.curType == 1) {
      if (parseFloat(this.params.minLimit) < parseFloat(this.tipMinPrice)) {
        this.$message.warning(
          this.$t("advertising.t21") +
            this.$t("advertising.t22") +
            this.tipMinPrice
        );
        return;
      }

      // 超出最大限额
      if (parseFloat(this.params.maxLimit) > parseFloat(this.tipMaxPrice)) {
        this.$message.warning(
          this.$t("advertising.t24") +
            this.$t("advertising.t25") +
            this.tipMaxPrice
        );
        return;
      }

      // 浮动时,最低价非空判断
      if (
        this.curPriceMent == 2 &&
        (!this.params.priceLimit || this.params.priceLimit == "0")
      ) {
        this.$message.warning(this.$t("advertising.t67"));
        return;
      }

      // 交易数量*价格大于最大限额
      if (this.isOverMax) {
        this.$message.warning(this.$t("advertising.t85"));
        return;
      }
      // 浮动价格，可接收最高/低价格与市场价判断
      if (
        this.curPriceMent == 2 &&
        this.curType == 1 &&
        this.params.priceLimit < this.floatHighPrice
      ) {
        this.$message.error(this.$t("advertising.t87"));
        return;
      }
      if (
        this.curPriceMent == 2 &&
        this.curType == 2 &&
        this.params.priceLimit > this.floatLowPrice
      ) {
        this.$message.error(this.$t("advertising.t88"));
        return;
      }

      // 出售时,数量是否超出余额
      if (
        this.curType == 2 &&
        Number(this.params.quantity) > Number(this.priceData.quantityAvailable)
      ) {
        this.$message.error(this.$t("advertising.t84"));
        return;
      }

      //固定价格,价格*数量小于最低配置限额
      if (
        this.curPriceMent == 1 &&
        Number(this.params.price) * Number(this.params.quantity) <
          Number(this.resMinPrice)
      ) {
        this.$message.error(this.$t("advertising.t83"));
        return;
      }

      // 输入的最小限额大于输入的最大限额
      if (Number(this.params.minLimit) > Number(this.params.maxLimit)) {
        this.$message.error(this.$t("advertising.t81"));
        return;
      }

      // 支付方式非空判断
      if (this.params.pay.length == 0) {
        this.$message.warning(this.$t("advertising.t68"));
        return;
      }

      this.isShowOptionPop = true;
    },

    // 创建.修改广告
    createAd: myUtils.throttle(function() {
      this.createAdFunc();
    }),
    createAdFunc() {
      var that = this;

      if (!this.params.jyPassword) {
        this.startCreate = true;
        this.$message.error(this.$t("busorder.t81"));
        return;
      }

      var sendParams = {};
      for (const key in this.params) {
        sendParams[key] = this.params[key];
      }

      sendParams.jyPassword = md5(sendParams.jyPassword);

      // 修改

      if (this.isUpdate) {
        sendParams.id = this.editParams.id;
        sendParams.advertiseType = this.editParams.advertiseType;
      } else {
        sendParams.advertiseType = this.curType == 1 ? 0 : 1;
      }

      sendParams.priceType = this.curPriceMent == 1 ? 0 : 1;

      if (sendParams.priceType == 0) {
        sendParams.priceLimit = "";
      }

      // 浮动价格
      if (this.curType == 1 && this.curPriceMent == 2) {
        sendParams.price = this.floatHighPrice;
      }

      if (this.curType == 2 && this.curPriceMent == 2) {
        sendParams.price = this.floatLowPrice;
      }

      // check
      if (!this.checkRegNumber) {
        sendParams.regNumber = "";
      }
      if (!this.checkTxNumber) {
        sendParams.txNumber = "";
      }
      if (!this.checkUsdtAmount) {
        sendParams.usdtAmount = "";
      }
      sendParams.maxFiatLimit = sendParams.maxLimit;
      sendParams.minFiatLimit = sendParams.minLimit;
      sendParams.pay = sendParams.pay.toString();
      sendParams.maxLimit = "";
      sendParams.minLimit = "";
      sendParams.premiseRate = Number(sendParams.premiseRate) / 100;
      sendParams.coin = this.coninParams.CurCoin;
      sendParams.fiat = this.coninParams.CurFiat;
      sendParams.kyc3 = sendParams.kyc3 ? 1 : 0;

      console.log("this.isUpdate", this.isUpdate);
      console.log("sendParams", sendParams);

      var url = this.isUpdate
        ? "/pass/advertise/update"
        : "/pass/advertise/create";

      that.$Server
        .post(url, sendParams)
        .then(res => {
          console.log("222-res", res);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];

            that.$message.success(res.data.message);
            that.isShowOptionPop = false;

            that.$router.push({ path: "/admanage" });
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    }
  },
  created() {
    let curAdData = sessionStorage.getItem("curAd");
    curAdData = curAdData ? JSON.parse(curAdData) : {};
    if (curAdData.id) {
      // this.curAdItem = JSON.parse(this.$route.query.item);
      this.curAdItem = curAdData;
      console.log("111111111111---- this.curAdItem", this.curAdItem);

      this.coninParams.CurCoin = this.curAdItem.coin.unit;
      this.coninParams.CurFiat = this.curAdItem.fiat.name;
      // 买卖类型
      this.curType = this.curAdItem.advertiseType == 1 ? 2 : 1;

      this.editParams.id = this.curAdItem.id;
      this.editParams.advertiseType = this.curAdItem.advertiseType;
      // 固定浮动
      // this.editParams.priceType = this.curAdItem.priceType == 1 ? 2 : 1;

      this.editParams.fiat = this.curAdItem.fiat.name;
      this.editParams.coinUnit = this.curAdItem.coin.unit;

      if (!this.curAdItem.premiseRate) {
        this.curAdItem.premiseRate = 0;
      }
      this.editParams.price =
        Number(this.curAdItem.price) / (Number(this.curAdItem.premiseRate) + 1);

      this.params.kyc3 = this.curAdItem.kyc3 ? true : false;
      this.params.regNumber = Number(this.curAdItem.regNumber) || 0; //注册天数
      this.params.txNumber = Number(this.curAdItem.txNumber) || 0;
      this.params.usdtAmount = Number(this.curAdItem.usdtAmount) || 0;

      this.checkRegNumber = this.params.regNumber  &&Number(this.params.regNumber)? true : false;
      this.checkTxNumber = this.params.txNumber  &&Number(this.params.txNumber)? true : false;
      this.checkUsdtAmount = this.params.usdtAmount &&Number(this.params.usdtAmount) ? true : false;

      //-----
      this.params.priceType = this.curAdItem.priceType == 1 ? 2 : 1;

      if (this.params.priceType == 1) {
        this.params.price = this.curAdItem.price;
      } else {
        // this.params.priceLimit = this.curAdItem.price;
      }
      this.params.priceLimit = this.curAdItem.limitMoney;
      this.params.minLimit = this.curAdItem.minFiatLimit&&Number(this.curAdItem.minFiatLimit)?this.curAdItem.minFiatLimit:'';
      this.params.maxLimit = this.curAdItem.maxFiatLimit&&Number(this.curAdItem.maxFiatLimit)?this.curAdItem.maxFiatLimit:'';

      // this.params.quantity = this.curAdItem.quantity;
      this.params.quantity = Number(this.curAdItem.number) || "";
      this.params.premiseRate = Math.floor(this.curAdItem.premiseRate * 100);
      //-----

      // this.params.premiseRate = 0;
      this.params.remark = this.curAdItem.remark;
      this.params.autoResp = this.curAdItem.autoword;

      this.tempPayList = this.curAdItem.payMode2 || [];

      // this.params.pay = this.curAdItem.payMode||[];

      this.params.pay = [];
      this.tempPayList.forEach(ele => {
        this.params.pay.push(ele.id);
      });

      this.curPriceMent = this.curAdItem.priceType == 1 ? 2 : 1;
      if (this.curPriceMent == 1) {
        this.params.price = this.curAdItem.price;
      }
      this.isUpdate = true;
      // 获取市场价，及余额
      this.getPrice();

      this.getAllPayMentList();
    } else {
      this.isUpdate = false;
    }
    // 获取法币列表
    this.getFiatList();
    // 我的支付方式列表
    this.getMyPayMentList();
  }
};
</script>
<style lang="less" scoped>
.advertising_page {
  padding: 0px 0 76px;
  background: #fff;
  box-sizing: border-box;
  .advertising_container {
    margin: 0 auto;
    padding: 0 24px 36px;
    box-sizing: border-box;
    max-width: 1200px;
    background: #ffffff;
    border-radius: 9px;
    .advertising_page_name {
      padding: 16px 0;;
      height: 39px;
      font-size: 32px;
      font-family: DIN-Bold, DIN;
      font-weight: bold;
      color: rgba(0,0,0,0.85);
      line-height: 39px;
    }
    .section_style {
      padding: 28px 0;
      box-sizing: border-box;
      display: flex;
      //   align-items: center;
      border-bottom: 1px solid #e0e0e0;
      font-size: 14px;

      font-weight: 500;
      color: #333333;
      &.no-border {
        border-bottom: none;
      }
      .required_text {
        margin-left: 6px;
        font-size: 12px;

        font-weight: 500;
        color: #999999;
      }
      .col_one {
        width: 190px;
        line-height: 20px;
      }
      .col_two {
        width: 164px;
        .fee-row {
          margin-top: 10px;
          font-size: 12px;
          color:var(--font-primary-color);
        }
      }
      .col_three {
        width: 248px;
      }
    }
    .sele_name {
      height: 17px;
      font-size: 14px;
      font-family: DIN-Regular, DIN;
      font-weight: 400;
      color: rgba(0,0,0,0.45);
      line-height: 17px;
      margin-bottom: 8px;
    }
    .section_style_buy {
      .sele_tit {
        height: 29px;
        font-size: 24px;
        font-family: DIN-Bold, DIN;
        font-weight: bold;
        color: rgba(0,0,0,0.85);
        line-height: 29px;
        margin-bottom: 24px;
      }
    }
    .select_box_buy {
      width: fit-content;
      display: flex;
      border: 1px solid rgba(0,0,0,0.15);
      border-radius: 20px;
      align-items: center;
      font-size: 14px;
      font-family: DIN-RegularAlternate, DIN;
      font-weight: normal;
      color: rgba(0,0,0,0.85);
      margin-bottom: 24px;
      .active {
        border: 1px solid var(--border-primary-color);
        border-radius: 20px;
        color: var(--font-primary-color);
      }
      .tags {
        height: 21px;
        line-height: 21px;
        padding: 10px 48px;
        cursor:pointer;
      }
      // 选项框
      /deep/ .el-select {
        width: 240px;
        height: 40px !important;
        box-sizing: border-box;
        .el-input {
          box-sizing: border-box;
          height: 100% !important;
          input {
            box-sizing: border-box;
            height: 100% !important;
            border: none;
            outline: none;
            background: #fff;
            font-size: 12px;
            color: #333333;
            border-radius: 20px;
            padding-left: 3px;
          }
        }
        .el-select__caret {
          line-height: 30px;
          color:var(--font-primary-color);
        }
      }
      .img {
        margin-left: 12px;
        width: 16px;
        height: 16px;
      }
    }
    .select_box {
      width: 96px;
      height: 30px;

      border-radius: 4px;
      /deep/ .el-select {
        height: 100% !important;
        .el-input {
          height: 100% !important;
          input {
            height: 100% !important;
            border: none;
            outline: none;
            background: #ebebeb;
            font-size: 12px;
            color: #333333;
          }
        }
        .el-select__caret {
          line-height: 30px;
          color:var(--font-primary-color);
        }
      }
    }
    .select_box_readonly {
      width: 96px;
      height: 30px;
      padding: 0 10px;
      box-sizing: border-box;
      line-height: 30px;
      border-radius: 4px;
      background: #ebebeb;
      font-size: 12px;
      color: #333333;
    }
    .section_one {
      font-size: 14px;

      font-weight: 500;
      color: #333333;

      .col_four {
        display: flex;
        // align-items: center;
        .name {
          margin-right: 68px;
          height: 30px;
          line-height: 30px;
          font-size: 14px;

          font-weight: 500;
          color: #333333;
        }
      }
    }

    .section_two {
      .col_one {
        .top_row {
          height: 82px;
          font-size: 14px;

          font-weight: 500;
          color: #333333;
        }
        .bottom_row {
          height: 20px;
          line-height: 20px;
          font-size: 14px;

          font-weight: 500;
          color: #333333;
        }
      }
      .col_two {
        .top_row {
          height: 82px;
          .tit {
            margin-bottom: 8px;
            font-size: 14px;

            font-weight: 500;
            color: #333333;
          }
        }
        .bottom_row {
          height: 20px;
          line-height: 20px;
          font-size: 14px;

          font-weight: 500;
          color: #666666;
        }
      }
      .col_three {
        //   flex: 1 !important;
        // width: 590px !important;

        .top_row {
          height: 82px;
          .tit {
            font-family: DIN-Regular, DIN;
            font-weight: 400;
            color: rgba(0,0,0,0.45);
            line-height: 17px;
            height: 17px;
            margin-bottom: 8px;
            font-size: 14px;

            // font-weight: 500;
            // color: #333333;

            // span {
            //   margin-left: 6px;
            //   font-size: 12px;

            //   font-weight: 500;
            //   color: #999999;
            // }
          }
          .input_box {
            display: flex;
            align-items: center;
            width: 220px;
            height: 30px;
            background: #ebebeb;
            border-radius: 4px;
            overflow: hidden;
            input {
              width: 144px;
              flex: 1;
              height: 100%;
              border: none;
              outline: none;
              background: #ebebeb;
              padding: 0 10px;
              box-sizing: border-box;
            }
            .blue_btn {
              width: 76px;
              text-align: center;
              height: 30px;
              line-height: 30px;
              background: #6883e3;
              border-radius: 0px 4px 4px 0px;
              font-size: 12px;

              font-weight: 500;
              color: #ffffff;
            }
          }
        }
        .bottom_row {
          display: flex;
          align-items: center;
          min-height: 20px;
          margin-bottom: 24px;
          .input_block {
            margin-right: 34px;
            .tit {
              margin-bottom: 8px;
              font-size: 14px;
              font-weight: 400;
              color: rgba(0,0,0,0.45);
              line-height: 17px;
              span {
                margin-left: 6px;
                font-size: 12px;
                font-weight: 500;
              }
            }
            .input_box {
              display: flex;
              align-items: center;
              width: 220px;
              overflow: hidden;
              height: 40px;
              background: #FFFFFF;
              border-radius: 20px;
              border: 1px solid rgba(0,0,0,0.15);
              input {
                width: 144px;
                flex: 1;
                height: 100%;
                border: none;
                outline: none;
                background: transparent;
                padding: 0 10px;
                box-sizing: border-box;
                line-height: 38px;
              }
              .input.center {
                width: 144px;
                flex: 1;
                height: 100%;
                border: none;
                outline: none;
                padding: 0 10px;
                line-height: 38px;
                box-sizing: border-box;
                text-align: center;
              }
              .blue_btn {
                width: 76px;
                text-align: center;
                height: 30px;
                line-height: 30px;
                background: transparent;
                border-radius: 0px 4px 4px 0px;
                font-size: 12px;
                font-size: 14px;
                font-weight: 400;
                color: rgba(0,0,0,0.85);
                line-height: 30px;

                &.left {
                  border-radius: 4px 0px 0px 4px;
                }
              }
            }
          }
        }
      }
    }
    .section_three {
      .un_line {
        cursor: pointer;
        &:hover {
          text-decoration: underline;
        }
      }
      .red_tip {
        margin-top: 4px;
        font-size: 10px;

        font-weight: 500;
        color: #e45555;
      }
      .col_one {
        .top_row {
          height: 82px;
          font-size: 14px;

          font-weight: 500;
          color: #333333;
        }
        .bottom_row {
          height: 54px;
          line-height: 20px;
          font-size: 14px;

          font-weight: 500;
          color: #333333;
        }
      }
      .col_two {
        width: 580px;
        .top_row {
          height: 82px;
          .input_box {
            display: flex;
            align-items: center;
            width: 260px;
            height: 30px;
            background: #ebebeb;
            border-radius: 4px;
            overflow: hidden;
            input {
              width: 144px;
              flex: 1;
              height: 100%;
              border: none;
              outline: none;
              background: #ebebeb;
              padding: 0 10px;
              box-sizing: border-box;
            }
            .all_btn {
              margin-right: 10px;
              color:var(--font-primary-color);
              cursor: pointer;
            }

            .blue_btn {
              width: 76px;
              text-align: center;
              height: 30px;
              line-height: 30px;
              background: #6883e3;
              border-radius: 0px 4px 4px 0px;
              font-size: 12px;

              font-weight: 500;
              color: #ffffff;
            }
          }
          .desc {
            margin-top: 12px;
            font-size: 12px;

            font-weight: 500;
            color: #666666;
          }
        }
        .bottom_row {
          height: 54px;
          font-size: 14px;

          font-weight: 500;
          color: #666666;
          .top_row {
            height: 82px;
            .tit {
              margin-bottom: 8px;
              font-size: 14px;

              font-weight: 500;
              color: #333333;
              span {
                margin-left: 6px;
                font-size: 12px;

                font-weight: 500;
                color: #999999;
              }
            }
            .input_box {
              display: flex;
              align-items: center;
              width: 260px;
              height: 30px;
              background: #ebebeb;
              border-radius: 4px;
              overflow: hidden;
              input {
                width: 144px;
                flex: 1;
                height: 100%;
                border: none;
                outline: none;
                background: #ebebeb;
                padding: 0 10px;
                box-sizing: border-box;
              }
              .blue_btn {
                width: 76px;
                text-align: center;
                height: 30px;
                line-height: 30px;
                background: #6883e3;
                border-radius: 0px 4px 4px 0px;
                font-size: 12px;

                font-weight: 500;
                color: #ffffff;
              }
            }
          }
          .bottom_row {
            height: 20px;
            line-height: 20px;
          }
        }
      }
      .col_three {
        //   flex: 1 !important;
        width: 400px !important;
        .top_row {
          height: 82px;
        }
        .bottom_row {
          height: 54px;
          .tit {
            margin-bottom: 8px;
            font-size: 14px;

            font-weight: 500;
            color: #333333;
            span {
              margin-left: 6px;
              font-size: 12px;

              font-weight: 500;
              color: #999999;
            }
          }
          .input_box {
            display: flex;
            align-items: center;
            width: 260px;
            height: 30px;
            background: #ebebeb;
            border-radius: 4px;
            overflow: hidden;
            input {
              width: 144px;
              flex: 1;
              height: 100%;
              border: none;
              outline: none;
              background: #ebebeb;
              padding: 0 10px;
              box-sizing: border-box;
            }
            .blue_btn {
              width: 76px;
              text-align: center;
              height: 30px;
              line-height: 30px;
              background: #6883e3;
              border-radius: 0px 4px 4px 0px;
              font-size: 12px;

              font-weight: 500;
              color: #ffffff;
            }
          }
        }
      }
    }
    .section_four {
      font-size: 14px;

      font-weight: 500;
      color: #333333;
      .col_two {
        width: 500px;
        flex: 1;
        .one_row {
          display: flex;
          align-items: center;
          font-size: 14px;

          font-weight: 500;
          color: #333333;
          .blue {
            cursor: pointer;
            margin-left: 10px;
            font-size: 12px;
            color:var(--font-primary-color);
          }
        }
        .two_row {
          width: 100%;
          .li {
            height: 38px;
            display: flex;
            align-items: center;
            .li_switch_box {
              width: 62px;
              .el-switch {
                // .el-switch__core {
                width: 34px;
                height: 20px;
                // }
              }
            }
            .li_payment_box {
              width: 122px;
              display: flex;
              align-items: center;
              img {
                margin-right: 6px;
                width: 20px;
                height: 20px;
              }
              font-size: 14px;

              font-weight: 500;
              color: #333333;
            }

            .li_username_box {
              margin-right: 20px;
              width: 52px;
              font-size: 14px;

              font-weight: 500;
              color: #666666;

              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
            .li_account_box {
              width: 160px;
              font-size: 14px;

              font-weight: 500;
              color: #666666;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
            .li_account_box_card {
              display: flex;
              align-items: center;
              // width: 400px;
              font-size: 14px;

              font-weight: 500;
              color: #666666;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
              .left_bank_name {
                width: 160px;
                margin: 0;
              }
              .left_bank_value {
                margin-left: 10px;
                max-width: 200px;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
              }
            }
          }
        }
        .three_row {
          margin-top: 18px;
          font-size: 14px;

          font-weight: 500;
          color: #333333;
          span {
            margin-left: 6px;
            color:var(--font-primary-color);
            cursor: pointer;
            &:hover {
              text-decoration: underline;
            }
          }
        }
        .four_row {
          margin-top: 18px;
          width: 190px;
          height: 32px;
          line-height: 32px;
          background: #6883e3;
          border-radius: 4px;
          color: #fff;
          text-align: center;
          cursor: pointer;
        }
      }
    }
    .section_five {
      .col_one {
        .col_one_tip {
          margin-top: 6px;
          font-size: 12px;

          font-weight: 500;
          color: #f19d30;
        }
      }
      .col_two {
        .input_box {
          width: 788px;
          height: 148px;
          border-radius: 4px;
          border: 1px solid #d8d8d8;
          resize: none;
          outline: none;
          padding: 10px 12px;
          box-sizing: border-box;
          font-size: 12px;

          font-weight: 500;
          color: #666666;
          line-height: 18px;
        }
      }
    }

    .section_six {
      .col_one {
        .col_one_tip {
          //   margin-top: 6px;
          font-size: 12px;

          font-weight: 500;
          color: #f19d30;
        }
      }
      .col_two {
        width: 500px;
        flex: 1;
        .tit {
          margin-bottom: 12px;
          font-size: 12px;

          font-weight: 500;
          color: #999999;
          line-height: 14px;
        }
        .input_box {
          width: 788px;
          height: 92px;
          border-radius: 4px;
          border: 1px solid #d8d8d8;
          resize: none;
          outline: none;
          padding: 10px 12px;
          box-sizing: border-box;
          font-size: 12px;

          font-weight: 500;
          color: #666666;
          line-height: 18px;
        }
      }
    }
    .section_seven {
      border-bottom: none;
      .col_two {
        width: 500px;
        flex: 1;
        .tit {
          margin-bottom: 9px;
          font-size: 12px;

          font-weight: 500;
          color: #f19d30;
          line-height: 14px;
          span {
            margin-right: 6px;
          }
        }
        .list {
          .li {
            height: 32px;
            display: flex;
            align-items: center;
            .check_box {
              margin-right: 12px;
              width: 14px;
              height: 14px;
              border-radius: 2px;
              border: 1px solid #e0e0e0;
              display: flex;
              align-items: center;
              justify-content: center;
              .child {
                width: 10px;
                height: 10px;
                border-radius: 1px;
              }
              &.active {
                .child {
                  background-color:var(--font-primary-color);
                }
              }
            }
            .right_text {
              input {
                margin: 0 4px;
                width: 66px;
                height: 100%;
                border: none;
                outline: none;
                width: 66px;
                border-bottom: 1px solid #e0e0e0;
              }
              span {
                font-size: 14px;

                font-weight: 500;
                color: #666666;
                line-height: 14px;
              }
            }
          }
        }
      }
    }
    .section_eight {
      margin-top: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      .btn {
        width: auto;
        padding: 0 20px;
        height: 38px;
        border-radius: 6px;
        text-align: center;
        line-height: 38px;
        font-size: 16px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        cursor: pointer;
      }
      .left_btn {
        margin-right: 22px;
        cursor: pointer;
        border: 1px solid #3967f1;
        color:var(--font-primary-color);
      }
      .right_btn {
        background: var( --background-primary-color);
        cursor: pointer;
        color: #ffffff;
      }
    }
  }
  .option_mask_card {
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
      .userinfo_card_block {
        width: 100%;
        background-color: #ffffff;
        .first_row {
          font-size: 14px;

          font-weight: 500;
          color: #666666;
        }
        .second_row {
          margin: 24px 0 10px;
          font-size: 12px;

          font-weight: 500;
          color: #666666;
        }
        .border_input_row {
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          width: 100%;
          height: 40px;
          border: 1px solid #f1f1f1;
          box-sizing: border-box;
          border-radius: 20px;
          &.red {
            border-color: #e45555;
          }
          &.padding-right {
            padding-right: 12px;
          }
          &.no_border {
            border: none;
            input {
              margin-left: 10px;
              flex: 1;
              height: 40px;
              border: 1px solid #f1f1f1;
            }
          }

          input {
            border-radius: 20px;
            box-sizing: border-box;
            flex: 1;
            padding-left: 12px;
            line-height: 38px;
            height: 38px;
            outline: none;
            border: none;
            font-size: 12px;

            font-weight: 500;
            color: #999999;
          }
        }
        .border_input {
          outline: none;
          width: 100%;
          height: 40px;
          border-radius: 20px;
          border: 1px solid #f1f1f1;
          padding: 0 10px;
          box-sizing: border-box;

          font-size: 12px;

          font-weight: 500;
          color: #666666;
          &.red {
            border-color: #e45555;
          }
        }
        .three_btn {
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
// new6/10
.col_three_new {
  .input_box_new {
    display: flex;
    align-items: center;
    width: 560px;
    height: 40px;
    background: #FFFFFF;
    border-radius: 20px;
    border: 1px solid rgba(0,0,0,0.15);
    padding: 0 12px;
    input {
      border: none;
      flex: 1;
      border-radius: 20px;
      margin-right: 10px;
      &::placeholder{
        font-size: 14px;
        font-weight: 400;
        color: rgba(0,0,0,0.25);
      }

    }
    .blue_btn {
      font-size: 14px;
      font-family: DIN-Regular, DIN;
      font-weight: 400;
      color: rgba(0,0,0,0.85);
    }
  }
}
.input_box_new {
  display: flex;
  align-items: center;
  padding: 0 12px;
  .blue_btn {
    font-size: 14px;
    font-family: DIN-Regular, DIN;
    font-weight: 400;
    color: rgba(0,0,0,0.85);
  }
  .all_btn {
    font-size: 14px;
    font-family: DIN-RegularAlternate, DIN;
    font-weight: normal;
    color: var(--font-primary-color);
    margin-left: 12px;
  }
  input {
    flex: 1;
    &::placeholder{
      font-size: 14px;
      font-weight: 400;
      color: rgba(0,0,0,0.25);
    }
  }
}
.top_row {
  height: fit-content;
}
.desc_new {
  margin-top: 8px!important;
  display: flex;
  .desc_span1 {
    font-size: 12px;
    font-family: DIN-Regular, DIN;
    font-weight: 400;
    color: rgba(0,0,0,0.65);
  }
  .desc_span2 {
    font-size: 12px;
    font-family: DIN-Bold, DIN;
    font-weight: bold;
    color: rgba(0,0,0,0.85);
  }
  a {
    img {
      width: 16px;
      height: 16px;
    }
    font-size: 12px;
    font-weight: 400;
    color: var(--font-primary-color);
  }
}
.transaction_limet_input {
  height: 40px;
  line-height: 40px;
  padding: 0 12px;
  width: 560px!important;
  display: flex;
  border: 1px solid rgba(0,0,0,0.15);
  border-radius: 20px;
  align-items: center;
  font-family: DIN-RegularAlternate, DIN;
  font-weight: normal;
  color: rgba(0,0,0,0.85);
  margin-bottom: 24px;
  .bottom_row_new {
    flex: 1;
    display: flex;
  }
  .tit {
    font-size: 14px;
    font-family: DIN-Regular, DIN;
    font-weight: 400;
    color: rgba(0,0,0,0.25);
  }
  .input_box {
    flex: 1;
    input {
      border: none;
      height: 90%;
    }
  }

}
.section_style_new {
  .one_rows {
    font-size: 14px;
    font-family: DIN-Regular, DIN;
    font-weight: 400;
    color: rgba(0,0,0,0.45);
  }
  .blue {
    font-size: 14px;
    font-family: DIN-Regular, DIN;
    font-weight: 400;
    color: var(--font-primary-color);
    margin-left: 16px;
  }
  .two_rows {
    .el-checkbox {
      display: flex;
      align-items: center;
      .li {
        margin-bottom: 8px;
      }
      img {
        margin-left: 6px;
      }
      .payment_desc {
        font-size: 14px;
        font-family: DIN-Regular, DIN;
        font-weight: 400;
        color: rgba(0,0,0,0.85);
      }
      .li_username_boxs {
        font-size: 12px;
        font-family: DIN-Regular, DIN;
        font-weight: 400;
        color: rgba(0,0,0,0.45);
        margin-right: 8px;
      }
      .li_account_box_cards{
        display: flex;
        align-items: center;
        .left_bank_names, .left_bank_values  {
          font-size: 12px;
          font-family: DIN-Regular, DIN;
          font-weight: 400;
          color: rgba(0,0,0,0.45);
        }
        .left_bank_values {
          margin-left: 8px;
        }
      }
    }
  }
  .three_rows {
    display: none;
  }
  .four_rows {
    font-size: 14px;
    font-family: DIN-Regular, DIN;
    font-weight: 400;
    color: var(--font-primary-color);
  }
  // 备注
  .recommended_new {
    display: flex;
    font-size: 14px;
    font-family: DIN-Regular, DIN;
    font-weight: 400;
    color: rgba(0,0,0,0.45);
    margin-top: 24px;
    .col_one_tips {
      margin-left: 14px;
    }

  }
  .input_boxs {
    margin-top: 8px;
    width: 100%;
    height: 100px;
    background: #FFFFFF;
    border-radius: 8px;
    border: 1px solid rgba(0,0,0,0.15);
    padding: 9px 12px;
  }
  textarea::-webkit-input-placeholder {
    color: rgba(0,0,0,0.25);
    font-size: 14px;
  }
  .tits {
    font-size: 12px;
    font-family: DIN-Regular, DIN;
    font-weight: 400;
    color: rgba(0,0,0,0.85);
  }
}
.section_seven {
  .sele_tit {
    margin-top: 40px;
  }
  .col_twos {
    .tits {
      font-size: 12px;
      font-family: DIN-Regular, DIN;
      font-weight: 400;
      color: rgba(0,0,0,0.45);
    }
  }
  .list {
    .li {
      display: flex;
      align-items: center;
      margin-bottom: 16px;
      margin-top: 16px;
      .check_box {
        margin-right: 12px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 1px solid rgba(0,0,0,0.15);
        display: -webkit-box;
        display: -ms-flexbox;
        display: flex;
        align-items: center;
        justify-content: center;
        .child {
          width: 8px;
          height: 8px;
          border-radius: 4px
        }
      }
      .check_box.active {
        border: 1px solid var(--border-primary-color);
        .child {
          background-color: var(--border-primary-color);
        }
      }
      .right_text {
        font-size: 14px;
        font-family: DIN-Regular, DIN;
        font-weight: 400;
        color: rgba(0,0,0,0.85);
        display: flex;
        align-items: center;
        .inputs {
          height: 32px;
          margin: 0 8px;
          width: 100px;
          background: #FFFFFF;
          border-radius: 20px;
          border: 1px solid rgba(0,0,0,0.15);
        }
        .inps {
          height: 32px;
          margin: 0 8px;
          width: 120px;
          background: #FFFFFF;
          border-radius: 20px;
          border: 1px solid rgba(0,0,0,0.15);
          display: flex;
          align-items: center;
          padding-right: 8px;
          input {
            border: none;
            border-radius: 50%;
            width: 80px;;
            flex: 1;
          }
          span {
            font-size: 14px;
            font-family: DIN-Regular, DIN;
            font-weight: 400;
            color: rgba(0,0,0,0.85);
          }
        }
      }
    }
  }
}
.section_eights {
  display: flex;
  .btn {
    cursor: pointer;
    width: auto;
    padding: 0 20px;
    height: 40px;
    font-size: 14px;
    font-family: DIN-RegularAlternate, DIN;
    font-weight: normal;
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .left_btn  {
    background: rgba(0,0,0,0.04);
    color: rgba(0,0,0,0.85);
  }
  .right_btn {
    background: var(--background-primary-color);
    color: #FFFFFF;
    margin-right: 16px;
  }
}
.mgt39 {
  margin-top: 39px;
}
.border_bottom {
  border-bottom: 1px solid #F4F6F8;
}
.col_two_content {
  width: fit-content!important;
}
input {
  &::placeholder{
    font-size: 14px;
    font-weight: 400;
    color: rgba(0,0,0,0.25);
  }
}
/deep/ .el-dialog {
  .el-dialog__header{
    border-bottom: 1px solid rgba(0,0,0,0.06);
  }
  .el-dialog__body{
    padding-bottom: 0;
    .aabtn{
      width: 100%;
      margin: 0 -25px;
      padding: 10px 25px;
      display: flex;
      justify-content: flex-end;
      border-top: 1px solid rgba(0,0,0,0.06);
      margin-top: 16px;
      .three_btn{
        width: auto !important;
        height: 32px;
        background: var(--background-primary-color);
        border-radius: 16px !important;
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
      .three_bt+.three_bt{
        margin-left: 16px;
      }
    }
  }
}
</style>
