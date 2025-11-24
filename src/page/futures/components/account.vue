<template>
  <div class="trade-account">
    <div class="trade-account-head">
      <el-button
        @click="isChangeType"
        class="trade-account-head-tradeType"
        >{{ formItem.tradeType == 1 ? $t("future.全仓") : $t("future.逐仓") }}
        <template v-if="false">
          {{
            formItem.merge == 0 ? $t("future.分仓") : $t("future.合仓")
          }}
        </template></el-button
      >
      <el-button @click="isChangeMulOpen = !isChangeMulOpen"
        >{{ formItem.mul }}x</el-button
      >
    </div>
    <div class="trade-nav">
      <div class="trade-tabs" v-if="!isOrderFee">
        <span
          v-for="(item, index) in dealWayInfo"
          :key="index + item.value"
          :class="formItem.dealWay == item.value ? 'active' : ''"
          @click="handleChangeVal('dealWay', item.value)"
          >{{ item.label }}</span
        >
      </div>
      <div class="trade-transfer" v-else>
        {{ $t("future.Available")
        }}<span
          >{{
            assetsInfo.balance && hasLogin ? assetsInfo.balance : "--"
          }}USDT</span
        ><a href="javascript:;" @click="showTransfer()" v-if="hasLogin"
          ><img src="@/assets/Refactor/futures/icon-transfer@2x.png"
        /></a>
      </div>
      <!-- <div class="trade-fee-btn" @click="memberCoupons" v-if="hasLogin">
        <img src="@/assets/imgsV2/icon-fee@2x.png" alt="" />
      </div> -->
    </div>
    <div class="trade-transfer" v-if="!isOrderFee">
      {{ $t("future.Available")
      }}<span
        >{{
          assetsInfo.balance && hasLogin ? Number(assetsInfo.balance).toFixed(2) : "--"
        }}USDT</span
      >
      <a href="javascript:;" @click="showTransfer()" v-if="hasLogin">
        <i class="iconfont-new icon-a-Frame2608178"></i>
      </a>
    </div>
    <div class="trade-form limit">
      <el-form :model="formItem" ref="ruleFormLimit" :rules="formItemRules">
        <el-form-item v-if="formItem.dealWay == 'LIMIT'" prop="unit" key="unit">
          <el-input v-model="formItem.unit" @input="limitInput($event, 'unit')"
            ><template slot="prefix">{{ $t("future.价格") }}</template
            ><template slot="suffix">USDT</template></el-input
          >
        </el-form-item>
        <el-form-item class="trade-input-left" v-else>
          <el-input
            :placeholder="$t('future.以当前市场最优价格下单')"
            disabled
            style="text-align: center;"
          ></el-input>
        </el-form-item>
        <el-form-item
          v-if="!isOrderFee && formItem.placeType == 1"
          prop="numbers"
          key="numbers"
          class="tradtype"
        >
          <el-input
            v-model="formItem.numbers"
            @input="mountChangeInput"
            @keyup="handleContractValueInputKeyup"
            class="selectCount"
          >
            <template slot="prefix">{{ $t("future.数量") }}</template>
            <template slot="suffix">
              <el-dropdown
                trigger="click"
                @command="changeOrderType"
                click="orderTypeList"
              >
                <span class="el-dropdown-link">
                  <span class="el-dropdown-link_content">{{ orderType[formItem.placeType - 1].label }}</span>
                  <i class="el-icon-arrow-down el-icon--right"></i>
                </span>
                <el-dropdown-menu slot="dropdown" class="order-type-dropdown-futures">
                  <el-dropdown-item
                    v-for="(item, index) in orderType"
                    :key="index + item.type"
                    :command="item"
                    >{{ item.label }}</el-dropdown-item
                  >
                </el-dropdown-menu>
              </el-dropdown>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item
          v-if="!isOrderFee && formItem.placeType == 2"
          prop="coinNum"
          key="coinNum"
        >
          <el-input
            v-model="formItem.coinNum"
            @input="coinChangeInput"
            onkeyup="this.value = this.value.replace(/[^\d.]/g,'')"
            class="selectCount"
          >
            <template slot="prefix">{{ $t("future.数量") }}</template>
            <template slot="suffix">
              <el-dropdown
                trigger="click"
                @command="changeOrderType"
                click="orderTypeList"
              >
                <span class="el-dropdown-link">
                  <span class="el-dropdown-link_content">{{ orderType[formItem.placeType - 1].label }}</span>
                  <i class="el-icon-arrow-down el-icon--right"></i>
                </span>
                <el-dropdown-menu slot="dropdown" class="order-type-dropdown-futures">
                  <el-dropdown-item
                    v-for="(item, index) in orderType"
                    :key="index + item.type"
                    :command="item"
                    >{{ item.label }}</el-dropdown-item
                  >
                </el-dropdown-menu>
              </el-dropdown>
              
            </template>
          </el-input>
        </el-form-item>
        <el-form-item
          v-if="!isOrderFee && formItem.placeType == 3"
          prop="mount"
          key="mount"
        >
          <el-input
            v-model="formItem.mount"
            @input="mountChange3"
            @keyup="handleMarginInputKeyup"
            class="selectCount"
          >
            <template slot="prefix">{{ $t("future.数量") }}</template>
            <template slot="suffix">
              <el-dropdown
                trigger="click"
                @command="changeOrderType"
                click="orderTypeList"
              >
                <span class="el-dropdown-link">
                  <span class="el-dropdown-link_content">{{ orderType[formItem.placeType - 1].label }}</span>
                  <i class="el-icon-arrow-down el-icon--right"></i>
                </span>
                <el-dropdown-menu slot="dropdown" class="order-type-dropdown-futures">
                  <el-dropdown-item
                    v-for="(item, index) in orderType"
                    :key="index + item.type"
                    :command="item"
                    >{{ item.label }}</el-dropdown-item
                  >
                </el-dropdown-menu>
              </el-dropdown>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item class="trade-select-fee" v-if="isOrderFee">
          <el-select
            v-model="formItem.couponId"
            :placeholder="$t('future.体验金')"
            @change="selectFee"
          >
            <el-option
              :label="item.symbol +
                ' ' +
                item.couponAmount +
                ' USDT ' +
                item.mul +
                'X'
                "
              :value="item.id"
              v-for="(item, index) in feeData"
              :key="index + item.couponNo"
            ></el-option>
          </el-select>
          <div class="fee-tip">
            {{ $t("future.TrialFundsAvailable")
            }}<span>{{ feeData.length }}</span
            >{{ $t("future.张") }}
          </div>
        </el-form-item>

        <vue-slider
          ref="slider3"
          v-bind="demo8"
          v-model="processBar"
          :tooltip-formatter="formatTooltip"
          @change="mountChange"
          v-if="!isOrderFee"
        >
          <!-- <template slot="label" slot-scope="{ label, active }">
            <span :class="['custom-label', { active }]" v-if="label % 25 === 0">
              {{ label }}
            </span>
          </template> -->
        </vue-slider>
        <!-- 止盈止损 -->
        <div class="trade-profitor-loss" v-if="hasLogin">
          <el-checkbox v-model="profitorLoss">{{
            $t("future.TPSL")
          }}</el-checkbox>
          <div v-if="profitorLoss">
            <el-form-item>
              <el-input
                v-model.trim="formItem.stopProfit"
                @input="limitInput($event, 'stopProfit')"
                ><template slot="prefix">{{ $t("future.止盈价格") }}</template
                ><template slot="suffix">USDT</template></el-input
              >
            </el-form-item>
            <el-form-item>
              <el-input
                v-model.trim="formItem.stopLoss"
                @input="limitInput($event, 'stopLoss')"
                ><template slot="prefix">{{ $t("future.止损价格") }}</template
                ><template slot="suffix">USDT</template></el-input
              >
            </el-form-item>
          </div>
        </div>
        <!-- 按钮组 -->
        <div class="buy-btns" v-if="hasLogin">
          <el-button
            class="buy-up"
            @click="submitFormLimit('ruleFormLimit', 'BUY')"
            >{{ $t("pageContent.futuresActions.openLong") }}</el-button
          >
          <el-button
            class="buy-down"
            @click="submitFormLimit('ruleFormLimit', 'SELL')"
            >{{ $t("pageContent.futuresActions.openShort") }}</el-button
          >
        </div>
        <div class="buy-btns-login" v-else>
          <el-button class="btn-rigister" @click="toRegister">{{
            $t("future.立即注册")
          }}</el-button>
          <el-button class="btn-login" @click="toLogin">{{
            $t("future.登录")
          }}</el-button>
        </div>
        <!-- 提示 -->
        <div class="trade-buy-tips" v-if="hasLogin">
          <div class="buy-tips-view">
            <div>
              {{ $t("future.可开多") }}
              <span
                ><b>{{ formatNumberWithDecimals(mount, mountDisplayDecimals) }}</b> {{ coinName }}</span
              >
            </div>
            <div>
              {{ $t("future.可开空") }}
              <span
                ><b>{{ formatNumberWithDecimals(mount, mountDisplayDecimals) }}</b> {{ coinName }}</span
              >
            </div>
          </div>
          <div class="buy-tips-view">
            <div>
              {{ $t("future.Margin") }}
              <span
                ><b>{{ deposit | cutOutNum(depositDisplayDecimals) }}</b> USDT</span
              >
            </div>
            <div>
              {{ $t("future.Margin") }}
              <span
                ><b>{{ deposit | cutOutNum(depositDisplayDecimals) }}</b> USDT</span
              >
            </div>
          </div>
        </div>
      </el-form>
    </div>
    <!-- 调整保证金模式 -->
    <DialogF v-model="isChangeTypeOpen" v-if="isChangeTypeOpen" :width="520">
      <!-- management card -->
      <template slot="header">
        <div>{{ $t("future.交易模式") }}</div>
      </template>
      <template slot="content">
        <div class="trade-button-box">
          <span
            v-for="(item, index) in tradeTypeInfo"
            :key="index + item.value"
            :class="tradingObj.tradeType == item.value ? 'active' : ''"
            @click="handleChangeTrade('tradeType', item.value)"
            >{{ item.label }}</span
          >
        </div>
        <div class="trade-info">
          <!-- <h3>·{{ $t('future.账户存在仓位时无法切换保证金模式') }}</h3> -->
          <p>
            <b>{{ $t("future.全仓模式") }}</b
            >{{ $t("future.全仓模式intro") }}
          </p>
          <p>
            <b>{{ $t("future.逐仓模式") }}</b
            >{{ $t("future.逐仓模式intro") }}
          </p>
        </div>
        <!-- 分仓/合仓选择 - 已隐藏（与全仓模式保持一致） -->
        <template v-if="false">
          <div class="trade-button-box">
            <span
              v-for="(item, index) in tradeTypeInfo2"
              :key="index + item.value"
              :class="tradingObj.merge == item.value ? 'active' : ''"
              @click="handleChangeTrade('merge', item.value)"
              >{{ item.label }}</span
            >
          </div>
          <div class="trade-info">
            <p>
              <b>{{ $t("future.分仓模式") }}</b
              >{{ $t("future.分仓模式intro") }}
            </p>
            <p>
              <b>{{ $t("future.合仓模式") }}</b
              >{{ $t("future.合仓模式intro") }}
            </p>
          </div>
        </template>
      </template>
      <template slot="footer">
        <el-button type="primary" class="large" @click="isChangeTypeSet">{{
          $t("future.确认")
        }}</el-button>
      </template>
    </DialogF>

    <!-- 调整杠杆 -->
    <DialogF v-model="isChangeMulOpen" v-if="isChangeMulOpen" :width="384">
      <template slot="header">
        <div>{{ $t("future.调整杠杆") }}</div>
      </template>
      <template slot="content">
        <div class="mul-box">
          <div class="mulinput">
            <el-input-number
              v-model="mulNum"
              @change="handleChangeBar"
              :min="1"
              :max="maxMul"
              label="x"
            ></el-input-number>
          </div>
          <vue-slider
            ref="slider3"
            v-bind="demo9"
            v-model="mulNum"
            :marks.sync="marks"
            :max="maxMul"
            :tooltip-formatter="formatTooltip2"
            @change="handleChangeBar"
          >
            <!-- <template slot="label" slot-scope="{ label, active }">
            <span :class="['custom-label', { active }]" v-if="label % 25 === 0">
              {{ label }}
            </span>
          </template> -->
          </vue-slider>
        </div>
        <div class="mul-tips">
          <span>{{ $t("future.Maximum") }}</span
          ><span
            ><b>{{ mount ? formatNumberWithDecimals(mount, mountDisplayDecimals) : "--" }}</b
            >{{ formItem.placeType == 2 ? coinName : 'USDT' }}</span
          >
        </div>
      </template>
      <template slot="footer">
        <el-button
          type="info"
          class="medium"
          @click="isChangeMulOpen = false"
          >{{ $t("future.取消") }}</el-button
        >
        <el-button type="primary" class="medium" @click="handleChangeMul">{{
          $t("future.确认")
        }}</el-button>
      </template>
    </DialogF>

    <!-- 下单确认 -->
    <DialogF v-model="isOrderOpen" v-if="isOrderOpen" :width="444">
      <template slot="header">
        <div>
          {{ $t("future.下单确认")
          }}<span class="fee" v-if="formItem.couponId"
            ><font>{{ $t("future.体验金") }}</font></span
          >
        </div>
      </template>
      <template slot="content">
        <ul class="order-list">
          <li>
            <span
              ><b>{{ formItem.symbols }}{{ $t("future.永续") }}</b></span
            ><span :class="formItem.compactType == 'BUY' ? 'up' : 'down'">{{
              formItem.compactType == "BUY"
                ? $t("pageContent.futuresActions.openLong")
                : $t("pageContent.futuresActions.openShort")
            }}</span>
          </li>
          <li>
            <span>{{ $t("future.委托类型") }}</span>
            <span>{{
              formItem.dealWay == "LIMIT"
                ? $t("future.限价")
                : $t("future.市价")
            }}</span>
          </li>
          <li v-if="formItem.dealWay == 'LIMIT'">
            <span>{{ $t("future.委托价格") }}</span>
            <span>{{ formItem.unit }} USDT</span>
          </li>
          <li>
            <span>{{ $t("future.委托数量") }}</span>
            <span>{{ formItem.placeType == 2 ? formItem.coinNum : formItem.numbers }} {{ formItem.placeType == 2 ? coinName : 'USDT' }}</span>
          </li>
          <li>
            <span>{{ $t("future.杠杆倍数") }}</span>
            <span>{{ formItem.mul }}x</span>
          </li>
          <li>
            <span>{{ $t("future.Margin") }}</span>
            <span>{{ deposit | cutOutNum(depositDisplayDecimals) }} USDT</span>
          </li>
          <li v-if="formItem.stopLoss">
            <span>{{ $t("future.StopLoss") }}</span>
            <span>{{ formItem.stopLoss }} USDT</span>
          </li>
          <li v-if="formItem.stopProfit">
            <span>{{ $t("future.TakeProfit") }}</span>
            <span>{{ formItem.stopProfit }} USDT</span>
          </li>
          <li>
            <el-checkbox v-model="formSet.isChecked">{{
              $t("tips.下次不再提醒")
            }}</el-checkbox>
          </li>
        </ul>
      </template>
      <template slot="footer">
        <el-button type="info" class="medium" @click="channelQr">{{
          $t("future.取消")
        }}</el-button>
        <el-button
          type="primary"
          class="medium"
          @click="submitQr"
          v-if="!loading"
          >{{ $t("future.确认") }}</el-button
        >
        <el-button type="primary" class="medium" :loading="loading" v-else>{{
          $t("future.确认")
        }}</el-button>
      </template>
    </DialogF>
    <!-- 体验金 -->
    <DialogF v-model="isFeeOpen" v-if="isFeeOpen" :width="758" :hasSlot="true">
      <template slot="header">
        <div class="order-fee">
          <span>{{ $t("future.MyTrialFunds") }}</span>
        </div>
      </template>
      <template slot="pClose"
        ><span @click="changeFeeStatus">{{
          $t("future.NotUse")
        }}</span></template
      >
      <template slot="content">
        <vue-element-loading
        :active="feeDataLoading"
        spinner="bar-fade-scale"
        color="var(--font-primary-color)"
        size="64"
        :is-full-screen="false"
        />
        <ul class="order-fee-card" v-if="feeData.length">
          <li v-for="(item, index) in feeData" :key="index">
            <div class="card">
              <div class="card-left">
                <p>{{ item.couponAmount }}</p>
                <span>USDT</span>
              </div>
              <div class="card-right">
                <p class="card-info">
                  {{ $t("future.限") }} {{ item.symbol }} {{ item.mul }}x
                </p>
                <strong class="card-time"
                  >{{ $t("future.ValidUntil") }}：{{
                    item.expirationTime | ts
                  }}</strong
                >
              </div>
              <div class="card-btn">
                <span @click="useFee(item)">{{ $t("future.Use") }}</span>
              </div>
            </div>
          </li>
        </ul>
        <el-empty :description="$t('future.暂无数据')" v-else></el-empty>
      </template>
    </DialogF>
    <transferDialog :visible="isShowOptionPop" @close="isClose" />
  </div>
</template>

<script>
import transferDialog from "@/components/dialog/transfer";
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
// 订单轮询工具
import { createOrderPolling } from "@/lib/utils/orderPolling";
// 操作面板委托
export default {
  name: "account",
  props: {
    symbolData: {
      type: Object,
      default: () => ({})
    },
    newPrice: Number,
    // 逻辑 - 从orderList接收持仓数据
    positionData: {
      type: Object,
      default: () => ({
        count: 0,
        hasPositions: false,
        positionList: [],
        error: null
      })
    }
  },
  components: {
    DialogF,
    vueSlider,
    VueElementLoading,
    transferDialog
  },
  computed: {
    ...mapGetters([
      "userInfo",
      "assetsInfo",
      "assetsInfoAll",
      "coinInfo",
      "hasLogin"
    ]),
    // 根据下单类型决定可开多/可开空的显示精度
    mountDisplayDecimals() {
      if (this.formItem.placeType == 2) {
        // 币种下单：使用 coinDecimals 精度
        return this.infodata.coinDecimals;
      } else {
        // 合约价值和保证金下单：使用 positionDecimals 精度
        return this.infodata.positionDecimals;
      }
    },
    // 保证金显示精度
    depositDisplayDecimals() {
      return this.infodata.positionDecimals;
    }
  },
  data() {
    return {
      isShowOptionPop: false,
      formSet: {
        isChecked: false //确认弹窗
      },
      // 轮询相关
      orderPollingController: null, // 轮询控制器
      // 持仓数量数据
      positionCount: 0, // 当前持仓数量
      positionList: [], // 持仓列表
      // 币种下单合约价值下单
      orderType: [
        {
          label: this.$t("future.合约价值"),
          type: 1
        },
        {
          label: "BTC",
          type: 2
        },
        {
          label: this.$t("future.保证金"),
          type: 3
        }
      ],
      demo8: {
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
      demo9: {
        height: 2,
        dotSize: 12,
        contained: true,
        min: 1,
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
      isFeeOpen: false,
      isOrderFee: false,
      infodata: {}, //合约信息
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
      isChangeTypeOpen: false,
      profitorLoss: false, //止盈止损
      processBar: 0, //进度条
      mount: 0, //可开数量
      deposit: 0, //保证金
      tradeTypeInfo: [
        { label: this.$t("future.全仓"), value: 1 },
        { label: this.$t("future.逐仓"), value: 2 }
      ],
      tradeTypeInfo2: [
        { label: this.$t("future.分仓"), value: 0 },
        { label: this.$t("future.合仓"), value: 1 }
      ],
      tradingObj: {
        // merge: 0, // 0:分仓 1:合仓
        merge: 1, // 0:分仓 1:合仓
        tradeType: 1
      },
      dealWayInfo: [
        { label: this.$t("pageContent.orderTypes.limitOrder"), value: "LIMIT" },
        { label: this.$t("pageContent.orderTypes.marketOrder"), value: "MARKET" }
      ],
      formItem: {
        placeType: 1,
        unit: null, //交易价格
        close: 0, //0:开仓，1:平仓
        coin: "USDT", //下单币种
        compactType: "BUY", //BUY|SELL
        couponId: null, //体验金标识
        dealWay: "MARKET", //MARKET（市）|LIMIT（限）
        fromOrderNo: null, //来源订单(针对平仓订单)
        mul: "1", //杠杆倍数
        numbers: 0, //仓位价值
        coinNum: null,
        stopLoss: null, //止损价
        stopProfit: null, //止盈价
        symbols: null, //交易对
        tradeType: 1, //1:全仓 2：逐仓
        merge: 1, // 0:分仓 1:合仓
        mount: null //占用保证金
      },
      symbol: null,
      formItemRules: {
        unit: [
          {
            required: true,
            message: this.$t("future.价格不能为空"),
            trigger: "blur"
          }
        ],
        numbers: [
          {
            required: true,
            message: this.$t("future.数量不能为空"),
            trigger: "blur"
          },
          { validator: this.validateNumberGreaterThanZero, trigger: "blur" }
        ],
        coinNum: [
          {
            required: true,
            message: this.$t("future.数量不能为空"),
            trigger: "blur"
          },
          { validator: this.validateNumberGreaterThanZero, trigger: "blur" }
        ],
        mount: [
          {
            required: true,
            message: this.$t("future.数量不能为空"),
            trigger: "blur"
          },
          { validator: this.validateNumberGreaterThanZero, trigger: "blur" }
        ]
      },
      coinName: "USDT"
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
  },
  methods: {
    // 动态精度数字格式化方法（处理精度为0的情况）
    formatNumberWithDecimals(num, decimals) {
      if (isNaN(num) || (!num && num !== 0)) {
        return '--'
      }
      
      // 如果精度为0，返回整数
      if (decimals === 0) {
        return Math.floor(Number(num)).toString()
      }
      
      // 否则使用原有的 cutOutNum 逻辑
      return this.cutOutNum(num, decimals)
    },
    validateNumberGreaterThanZero(rule, value, callback) {
      if (!value) {
        return callback(new Error(this.$t("future.数量不能为空")));
      }
      if (Number(value) <= 0) {
        return callback(new Error(this.$t("future.数量不能为空")));
      } else {
        callback();
      }
    },
    changeOrderType(item) {
      //切换下单方式
      this.formItem.placeType = item.type;
      if (item.type == 1 || item.type == 3) {
        this.formItem.coin = "USDT";
        this.coinName = "USDT";
      } else {
        this.coinName = item.label;
      }
      
      // 保存用户选择的下单类型到 localStorage
      this.$store.commit("user/setUserOption", { placeType: item.type });
      
      //计算可开多空数量
      this.mountFormat(this.formItem.mul);
      //初始化保证金计算结果
      this.deposit = 0;
      this.processBar = 0;
      this.formItem.numbers = null;
      this.formItem.coinNum = null;
      this.formItem.mount = null;
      
      // 向父组件传递当前选择的下单类型
      this.$emit('placeTypeChange', {
        placeType: item.type,
        label: item.label,
        mount: this.mount  // 传递当前可开仓数量
      });
    },
    channelQr() {
      this.isOrderOpen = false;
      this.$set(this.formSet, "isChecked", false);
    },
    isClose(e) {
      this.isShowOptionPop = e;
    },
    showTransfer() {
      this.isShowOptionPop = true;
    },
    // - 步骤1: 初始化仓位管理器（移除直接API调用，改为监听orderList数据）
    //  - 步骤2: 设置核心判断函数 - 有持仓时无法切换保证金模式
    isChangeType() {
      if (this.formItem.couponId) return false;
      
      // 逻辑：使用从orderList监听到的持仓数量
      // 有仓位的时候判断一下，弹出提示
      // if (this.positionCount > 0) {
      //   this.$notify({
      //     message: this.$t('future.账户存在仓位时无法切换保证金模式'),
      //     type: 'warning',
      //     duration: 3000
      //   });
      //   return false;
      // }
      
      // 没有持仓时允许切换保证金模式
      this.isChangeTypeOpen = true;
      this.tradingObj = {
        merge: this.formItem.merge,
        tradeType: this.formItem.tradeType
      };
    },
    formReset() {
      // 保存用户选择的下单类型，避免被重置
      const savedPlaceType = this.formItem.placeType;
      
      this.formItem.numbers = null;
      this.formItem.coinNum = null;
      this.formItem.mount = null;
      this.processBar = 0;
      this.isOrderOpen = false;
      this.isOrderFee = false;
      if (this.formItem.dealWay != "MARKET") {
        this.formItem.unit = this.infodata.indexPrice;
      } else {
        this.formItem.unit = null;
      }
      this.profitorLoss = false;
      this.formItem.stopLoss = null; //止损价
      this.formItem.stopProfit = null; //止盈价
      // this.formItem.symbols = this.symbol
      this.deposit = 0;
      
      // 恢复用户选择的下单类型
      this.formItem.placeType = savedPlaceType;
    },
    changeFeeStatus() {
      //不使用
      this.isOrderFee = false;
      this.formItem.dealWay = "MARKET";
      this.formItem.couponId = null;
      this.formItem.numbers = null;
      this.formItem.tradeType = 1; //全仓
      this.formItem.symbols = this.symbol;
    },
    selectFee(val) {
      let itemObj = {};
      this.feeData.map(item => {
        item.id == val ? (itemObj = item) : {};
      });
      this.formItem.mul = itemObj.mul;
      this.formItem.numbers = computeFloatNum.multiply(
        itemObj.couponAmount,
        itemObj.mul,
        2
      );
      this.formItem.symbols = itemObj.symbol;
      this.formItem.placeType = 1;
      this.depositFormat(this.formItem.numbers);
    },
    useFee(item) {
      this.isOrderFee = true;
      this.isFeeOpen = false;
      this.formItem.couponId = item.id;
      this.formItem.mul = item.mul;
      this.formItem.numbers = computeFloatNum.multiply(
        item.couponAmount,
        item.mul,
        2
      );
      this.formItem.dealWay = "MARKET"; //市价
      this.formItem.tradeType = 2; //逐仓
      this.formItem.symbols = item.symbol;
      this.depositFormat(this.formItem.numbers);
      localStorage.setItem("dealWay", "MARKET");
    },
    memberCoupons() {
      this.isFeeOpen = true;
      let params = {
        status: 0
      };
      if (this.feeDataLoading == true) return false;
      this.feeDataLoading = true;
      let symbol = this.symbolData.symbol || this.infodata.symbol;
      this.$Server
        .get("/uswap/api/memberCoupons", params)
        .then(res => {
          if (res.data.code == 200) {
            let dataList = res.data.data;
            // dataList.map(item=>{
            //   item.symbol == symbol?this.feeData.push(item):{}
            // })
            this.feeData = dataList;
            this.feeDataLoading = false;
            // if(this.feeData.length>=1){
            //   this.isFeeOpen = true;
            // }else{
            //   this.$notify.warning({
            //     title: this.$t('future.NoTrialFundsAvailable'),
            //     duration: 3000
            //   });
            // }
          } else {
            this.$notify.error({
              title: this.$t("future.错误"),
              message: res.data.message
            });
          }
        })
        .catch(err => { });
    },
    resetData(data) {
      console.log("resetData-下单计算-初始化数据");
      let userOption = JSON.parse(localStorage.getItem("userOption"));
      if (userOption) {
        if (userOption.mul) {
          this.formItem.mul = userOption.mul;
          this.mountFormat(userOption.mul);
          this.mulNum = userOption.mul;
        } else {
          this.formItem.mul = data.maxMul;
          this.mountFormat(data.maxMul);
          this.mulNum = data.maxMul;
        }
        if (userOption.tradeType) {
          this.formItem.tradeType = userOption.tradeType;
          this.tradingObj.tradeType = userOption.tradeType;
        }
        
        // 恢复用户选择的下单类型
        if (userOption.placeType) {
          this.formItem.placeType = userOption.placeType;
          // 根据下单类型设置币种名称
          if (userOption.placeType == 1 || userOption.placeType == 3) {
            this.coinName = "USDT";
          } else if (userOption.placeType == 2 && data.symbol) {
            this.coinName = data.symbol.split("/")[0];
          }
        }
        
        // 处理 merge 设置，全仓和逐仓模式都强制为合仓（已隐藏分仓/合仓选项）
        this.formItem.merge = 1; // 统一设置为合仓
        this.tradingObj.merge = 1;
      } else {
        this.formItem.mul = data.maxMul;
        this.mountFormat(data.maxMul);
        this.mulNum = data.maxMul;
        this.formItem.tradeType = 1;
        this.tradingObj.tradeType = 1;
        // 全仓模式固定为合仓
        this.formItem.merge = 1;
        this.tradingObj.merge = 1;
      }

      this.mulMaxMark(data.maxMul);
      this.formItem.unit = data.indexPrice;
      this.formItem.symbols = data.symbol;
      this.isOrderFee = false;
      if (data.symbol) {
        this.orderType[1].label = data.symbol.split("/")[0];
      }

      this.formReset();
      
      // 初始化时向父组件传递当前选择的下单类型
      this.$nextTick(() => {
        const currentOrderType = this.orderType.find(type => type.type === this.formItem.placeType);
        if (currentOrderType) {
          this.$emit('placeTypeChange', {
            placeType: this.formItem.placeType,
            label: currentOrderType.label,
            mount: this.mount  // 传递当前可开仓数量
          });
        }
        
        // 逻辑：仓位数量由orderList组件管理，无需在此处调用
      });
    },
    handleChangeMul() {
      this.formItem.mul = this.mulNum;
      this.formItem.numbers = null;
      this.processBar = 0;
      this.isChangeMulOpen = false;
      this.$store.commit("user/setUserOption", { mul: this.mulNum });
      
      // 调用调整杠杆接口
      const params = {
        merge: this.formItem.merge, // 0:分仓 1:合仓
        mul: this.mulNum,
        symbol: this.symbolData.symbol || this.infodata.symbol
      };
      
      this.$Server.post("/uswap/api/changeMul", params).then(res => {
        if (res.data.code == 200) {
          this.$notify({
            title: this.$t("future.成功"),
            message: res.data.message,
            type: 'success'
          });
        } else {
          this.$notify.error({
            title: this.$t("future.错误"),
            message: res.data.message,
            duration: 3000
          });
        }
      }).catch(err => {
        this.$notify.error({
          title: this.$t("future.错误"),
          message:err.data.message,
          duration: 3000
        });
      });
    },
    handleChangeBar(val) {
      this.mountFormat(val);
    },
    mulMaxMark(val) {
      //计算杠杆倍数分段
      let marks = {};
      let step = val / 5;
      for (let i = 0; i <= val; i++) {
        if (i % step === 0) {
          if (i == 0) {
            marks[i + 1] = `${i + 1}x`;
          } else {
            marks[i] = `${i}x`;
          }
        }
      }
      this.marks = marks;
      this.maxMul = val;
      // this.$forceUpdate()   // 强制刷新视图
    },
    isChangeTypeSet() {
      this.$Server
        .post("/uswap/api/switchMode", { tradeType: this.tradingObj.tradeType})
        .then(res => {
          if(res.data.code === 200){
            this.formItem.tradeType = this.tradingObj.tradeType;
            // 全仓和逐仓模式下，都强制设置为合仓模式（已隐藏分仓/合仓选项）
            this.formItem.merge = 1; // 统一设置为合仓
            this.tradingObj.merge = 1;
            
            this.isChangeTypeOpen = false;
            this.$store.commit("user/setUserOption", {
              merge: String(this.formItem.merge)
            });
            this.$store.commit("user/setUserOption", {
              tradeType: this.tradingObj.tradeType
            });
          }else{
            this.$notify({
              message: res.data.message,
              type: 'warning',
              duration: 3000
            });
            return false;
          }
        })
    },
    handleChangeTrade(key, val) {
      this.tradingObj[key] = val;
    },
    handleChangeVal(key, val) {
      this.formItem[key] = val;
      if (key == "dealWay") {
        localStorage.setItem("dealWay", val);
      }
      if (key == "dealWay" && val == "MARKET") {
        this.formItem.unit = null;
      } else if (key == "dealWay" && val == "LIMIT") {
        this.formItem.unit = this.infodata.indexPrice;
      }
    },
    depositFormat(val) {
      let mul = this.formItem.mul; //杠杆
      // 获取币种精度，优先使用 amountDecimals，如果没有则使用 priceDecimals，默认为3（与安卓端保持一致）
      let decimals = this.infodata.amountDecimals || this.infodata.quantityDecimals || this.infodata.priceDecimals || 3;
      
      // 占用保证金：占用保证金= 数量*（1/杠杆+taker手续费率）NEW: 仓位价值/杠杆倍数
      let positionDecimals = this.infodata.positionDecimals;
      let deposit = computeFloatNum.multiplyFloor(Number(val), 1 / mul, positionDecimals);
      if (this.formItem.placeType == 1) {
        this.deposit = isNaN(deposit) ? 0 : deposit;
      } else if (this.formItem.placeType == 3) {
        // 保证金下单模式：使用 positionDecimals 精度
        let positionDecimals = this.infodata.positionDecimals;
        this.deposit = computeFloatNum.toFloor(Number(this.formItem.mount) || 0, positionDecimals);
      } else {
        val = val * this.infodata.indexPrice;
        // 合约价值下单：使用 positionDecimals 精度
        let positionDecimals = this.infodata.positionDecimals;
        this.deposit = computeFloatNum.multiplyFloor(Number(val), 1 / mul, positionDecimals);
      }
    },
    mountFormat(mul) {
      let balance = this.assetsInfo.balance; //资产余额
      if (!balance) return false;
      let takerFee = Number(this.infodata.takerFee); //手续费
      // 获取币种精度，优先使用 amountDecimals，如果没有则使用 priceDecimals，默认为3（与安卓端保持一致）
      let decimals = this.infodata.amountDecimals || this.infodata.quantityDecimals || this.infodata.priceDecimals || 3;
      
      // 不同下单模式使用不同的计算公式
      let mount;
      
      if (this.formItem.placeType == 3) {
        // 保证金下单模式：可开仓位价值 = 可用余额 × (1 - 杠杆倍数 × 手续费率)
        // mount = balance * (1 - mul * takerFee);
        // mount = balance - (balance * mul * takerFee);
        // 新的保证金下单公式
        // - 第一步：计算基础可开仓位价值 = 可用余额 / (1/杠杆倍数 + 手续费率)
        // - 第二步：转换为保证金 = 基础可开仓位价值 × (1/杠杆倍数)
        // - 第三步：应用精度截断
        mount = balance / (1 / mul + takerFee);
        mount = mount * (1 / mul)
      } else {
        // 合约价值下单和币种下单：可开仓位价值 = 可用余额 / (1/杠杆 + 手续费率)
        mount = balance / (1 / mul + takerFee);
      }
      if (this.formItem.placeType == 2) {
        mount = mount / this.infodata.indexPrice;
        // 币种下单使用 coinDecimals 精度
        let coinDecimals = this.infodata.coinDecimals;
        this.mount = computeFloatNum.toFloor(mount, coinDecimals);
      } else if (this.formItem.placeType == 3) {
        // 保证金下单：使用 positionDecimals 精度
        let positionDecimals = this.infodata.positionDecimals;
        this.mount = computeFloatNum.toFloor(mount, positionDecimals);
      } else {
        // 合约价值下单：使用 positionDecimals 精度
        let positionDecimals = this.infodata.positionDecimals;
        this.mount = computeFloatNum.toFloor(mount, positionDecimals);
      }
      
      // mount 值更新后通知父组件
      this.$nextTick(() => {
        const currentOrderType = this.orderType.find(type => type.type === this.formItem.placeType);
        if (currentOrderType) {
          this.$emit('placeTypeChange', {
            placeType: this.formItem.placeType,
            label: currentOrderType.label,
            mount: this.mount
          });
        }
      });
    },
    toLogin() {
      this.$router.push({
        name: "login",
        query: {
          redirect: "futures"
        }
      });
    },
    toRegister() {
      this.$router.push({
        name: "register"
      });
    },
    limitInput(value, name) {
      if (!value) return false;
      let dto = this.infodata.priceDecimals;
      let dtoReg = new RegExp(`^\\d*(\\.?\\d{0,${dto}})`, "g");
      this.formItem[name] =
        ("" + value) // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
          .match(dtoReg)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
      this.$nextTick(() => {
        this.$refs["ruleFormLimit"].validateField(name);
      });
    },

    mountChange3(val) {
      //保证金下单
      // 允许空值输入，不立即返回
      if (val === null || val === undefined) {
        this.formItem.mount = "";
        return;
      }
      
      // 对输入值进行精度格式化处理，与其他模式保持一致
      if (val) {
        let positionDecimals = this.infodata.positionDecimals;
        val =
          ("" + val) // 第一步：转成字符串
            .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
            .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
            .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
            .match(new RegExp(`^\\d*(\\.?\\d{0,${positionDecimals}})`,'g'))[0] || ""; // 第五步：使用动态精度
        this.formItem.mount = val;
      }
      
      this.$nextTick(() => {
        this.$refs["ruleFormLimit"].validateField("mount");
      });
      
      // 只有当输入值有效时才计算进度条
      let numericValue = parseFloat(val);
      if (!isNaN(numericValue) && numericValue > 0 && this.mount > 0) {
        let processNum = (numericValue / this.mount) * 100;

        this.$nextTick(function () {
          this.processBar = processNum;
        });
        if (processNum >= 100) {
          this.$nextTick(function () {
            this.processBar = 100;
            // 移除强制设置输入值的逻辑，允许用户输入超过可开多的数量
          });
        }
      } else {
        // 清空或无效输入时重置进度条
        this.$nextTick(function () {
          this.processBar = 0;
        });
      }
      let mul = this.formItem.mul;
      // 保证金相关计算固定使用2位小数，确保显示一致性
      this.formItem.numbers = computeFloatNum.divideFloor(
        Number(this.formItem.mount),
        1 / mul,
        2
      );
      
      // 更新保证金显示
      this.depositFormat(val);
    },
    coinChangeInput(val) {
      if (val) {
        val =
          ("" + val) // 第一步：转成字符串
            .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
            .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
            .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
            .match(new RegExp(`^\\d*(\\.?\\d{0,${this.infodata.coinDecimals}})`,'g'))[0] || ""; // 第五步：币种下单使用动态精度
        this.$set(this.formItem, "coinNum", val);
      }

      this.$nextTick(() => {
        this.$refs["ruleFormLimit"].validateField("coinNum");
      });
      let processNum = (val / this.mount) * 100;

      this.$nextTick(function () {
        this.processBar = processNum;
      });
      if (processNum >= 100) {
        this.$nextTick(function () {
          this.processBar = 100;
          // 移除强制设置输入值的逻辑，允许用户输入超过可开多的数量
        });
      }
      this.depositFormat(val);
    },
    mountChangeInput(val) {
      // 允许空值输入，不立即返回
      if (val === null || val === undefined) {
        this.formItem.numbers = "";
        return;
      }
      
      let positionDecimals = this.infodata.positionDecimals;
      let sanitizedValue =
        ("" + val) // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
          .match(new RegExp(`^\\d*(\\.?\\d{0,${positionDecimals}})`,'g'))[0] || ""; // 第五步：使用动态精度
          
      // 更新数据模型，允许空字符串和有效数字
      this.formItem.numbers = sanitizedValue;
      this.$nextTick(() => {
        this.$refs["ruleFormLimit"].validateField("numbers");
      });

      // 只有当输入值有效时才计算进度条和保证金
      let numericValue = parseFloat(sanitizedValue);
      if (!isNaN(numericValue) && numericValue > 0 && this.mount > 0) {
        let processNum = (numericValue / this.mount) * 100;

        this.$nextTick(function () {
          this.processBar = processNum;
        });
        if (processNum >= 100) {
          this.$nextTick(function () {
            this.processBar = 100;
            // 移除强制设置输入值的逻辑，允许用户输入超过可开多的数量
          });
        }
        this.depositFormat(numericValue);
      } else {
        // 清空或无效输入时重置进度条
        this.$nextTick(function () {
          this.processBar = 0;
        });
        this.depositFormat(0);
      }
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
    // 处理保证金输入框的动态精度限制
    handleMarginInputKeyup(event) {
      let positionDecimals = this.infodata.positionDecimals;
      let regexPattern = `^\\d*(\\.?\\d{0,${positionDecimals}})`;
      event.target.value = event.target.value
        .replace(/[^\d.]/g,'')
        .replace(/\.{2,}/g, '.')
        .replace('.', '$#$')
        .replace(/\./g, '')
        .replace('$#$', '.')
        .replace(/^\./g, '')
        .match(new RegExp(regexPattern, 'g'))[0] || '';
    },
    // 处理合约价值输入框的动态精度限制
    handleContractValueInputKeyup(event) {
      let positionDecimals = this.infodata.positionDecimals;
      let regexPattern = `^\\d*(\\.?\\d{0,${positionDecimals}})`;
      event.target.value = event.target.value
        .replace(/[^\d.]/g,'')
        .replace(/\.{2,}/g, '.')
        .replace('.', '$#$')
        .replace(/\./g, '')
        .replace('$#$', '.')
        .replace(/^\./g, '')
        .match(new RegExp(regexPattern, 'g'))[0] || '';
    },
    mountChange(val) {
      // 获取不同下单模式的精度
      let calcDecimals;
      if (this.formItem.placeType == 2) {
        // 币种下单：使用 coinDecimals 精度
        calcDecimals = this.infodata.coinDecimals;
      } else {
        // 合约价值和保证金下单：使用 positionDecimals 精度
        calcDecimals = this.infodata.positionDecimals;
      }
      
      if (this.formItem.placeType == 1) {
        let num = computeFloatNum.multiplyFloor(this.mount, val / 100, calcDecimals);
        this.formItem.numbers = num <= 0 ? null : num;
        this.depositFormat(this.formItem.numbers);
        this.$nextTick(() => {
          this.$refs["ruleFormLimit"].validateField("numbers");
        });
      } else if (this.formItem.placeType == 2) {
        // 币种下单：特殊处理，避免精度丢失
        if (val === 100) {
          // 拉满时直接使用原始可开仓数量，避免精度损失
          this.formItem.coinNum = this.mount;
        } else {
          let num = computeFloatNum.multiplyFloor(this.mount, val / 100, calcDecimals);
          // 对于币种下单，即使很小的数值也应该显示，不设为null
          this.formItem.coinNum = num;
        }
        this.depositFormat(this.formItem.coinNum);
        this.$nextTick(() => {
          this.$refs["ruleFormLimit"].validateField("coinNum");
        });
      } else {
        // 保证金模式
        if (val === 100) {
          // 拉满时直接使用原始可开仓数量，避免精度损失
          this.formItem.mount = this.mount;
          this.deposit = this.mount;
        } else {
          let num = computeFloatNum.multiplyFloor(this.mount, val / 100, calcDecimals);
          this.formItem.mount = num <= 0 ? null : num;
          this.deposit = this.formItem.mount;
        }
        this.$nextTick(() => {
          this.$refs["ruleFormLimit"].validateField("mount");
        });
        //同步计算下单仓位价值
        let mul = this.formItem.mul;
        let positionDecimals = this.infodata.positionDecimals;
        this.formItem.numbers = computeFloatNum.divideFloor(
          Number(this.formItem.mount),
          1 / mul,
          positionDecimals
        );
      }
    },
    async submitQr() {
      this.loading = true;
      // let params = this.removeEmptyValues(this.formItem)
      if (this.formSet.isChecked == true) {
        this.$cookies.set("isChecked", this.formSet.isChecked, 60 * 60 * 24);
      }
      // 保存用户选择的下单类型
      const originalPlaceType = this.formItem.placeType;
      
      // 创建提交数据的副本，避免修改原始数据
      const submitData = { ...this.formItem };
      if (submitData.placeType == 3) {
        submitData.placeType = 1; // 服务器端需要将保证金下单转换为合约价值下单
      }
      if(submitData.placeType == 2 && (this.processBar == 100 || this.formItem.mount == this.formatNumberWithDecimals(this.mount, this.mountDisplayDecimals))){
        submitData.allIn = true;
      }
      await this.$Server
        .post("/uswap/api/contractByAsync", submitData)
        .then(res => {
          if (res.data.code == 200) {
            this.$notify({
              // title: this.$t("future.成功"),
              // message: this.$t("future.委托成功"),
              title: this.$t("future.orderRequestSubmitted"),
              type: "success"
            });
            
            // 如果有订单号，开始轮询订单状态
            // 获取订单号
            const orderNo = res.data.data;
            if (orderNo) {
              this.startOrderPolling(orderNo);
            }
            // 重置表单
            this.formReset();
            this.$emit("submitCallback", { dealWay: this.formItem.dealWay });
            this.loading = false;
          } else {
            this.isOrderOpen = false;
            this.loading = false;
            this.$notify.error({
              title: this.$t("future.错误"),
              message: res.data.message || res.data.error
            });
          }
        })
        .catch(err => {
          console.log(err);
          this.loading = false;
          // this.$message.error(that.$t("http.t1"));
        });
    },
    submitFormLimit(submitForm, type) {
      if (Number(this.assetsInfo.balance) <= 0) {
        
        this.$confirm(this.$t('future.balanceNotEnough'), this.$t('future.notEnough'), {
          confirmButtonText: this.$t('userasset.t4'),
          cancelButtonText: this.$t('future.取消')
        })
          .then(() => {
            this.showTransfer()
          })
        return
      }


      this.formItem.compactType = type;
      this.$refs[submitForm].validate(valid => {
        if (valid) {
          let isChecked = this.$cookies.get("isChecked");
          if (isChecked) {
            this.submitQr();
          } else {
            this.isOrderOpen = true;
          }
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
    },
    // 开始轮询订单状态
    startOrderPolling(orderNo) {
      // 清除之前的轮询
      this.stopOrderPolling();
      
      // 使用封装的轮询工具
      this.orderPollingController = createOrderPolling({
        orderNo: orderNo,
        server: this.$Server,
        onSuccess: () => {},
        onFailure: (message) => {
          this.$notify.error({
            title: message,
          });
        },
        onTimeout: () => {},
        interval: 1000, // 每秒轮询一次
        maxCount: 30 // 最多轮询30次（30秒）
      });
    },
    
    // 停止轮询
    stopOrderPolling() {
      if (this.orderPollingController) {
        this.orderPollingController.stop();
        this.orderPollingController = null;
      }
    },
    
    // 数字格式化方法
    cutOutNum(num, decimals = 2) {
      if (isNaN(num) || (!num && num !== 0)) {
        return '--'
      }
      // 默认为保留的小数点后两位
      let dec = decimals !== undefined ? decimals : 2
      let tempNum = Number(num)
      
      // 如果精度为0，直接返回整数
      if (dec === 0) {
        return Math.floor(tempNum).toString()
      }
      let pointIndex = String(tempNum).indexOf('.') + 1 // 获取小数点的位置 + 1
      let pointCount = pointIndex ? String(tempNum).length - pointIndex : 0 // 获取小数点后的个数(需要保证有小数位)
      // 源数据为整数或者小数点后面小于decimals位的作补零处理
      if (pointIndex === 0 || pointCount <= dec) {
        let tempNumA = tempNum
        if (pointIndex === 0) {
          tempNumA = `${tempNumA}.`
          for (let index = 0; index < dec - pointCount; index++) {
            tempNumA = `${tempNumA}0`
          }
        } else {
          for (let index = 0; index < dec - pointCount; index++) {
            tempNumA = `${tempNumA}0`
          }
        }
        return tempNumA
      }
      let realVal = ''
      // 截取当前数据到小数点后decimals位
      realVal = `${String(tempNum).split('.')[0]}.${String(tempNum)
        .split('.')[1]
        .substring(0, dec)}`
      // 判断截取之后数据的数值是否为0
      if (realVal == 0) {
        realVal = 0
      }
      return realVal
    }
  },
  mounted() {
    // this.unsubscribe = this.$store.subscribe((mutation, state) =>{
    //   if(mutation.type == 'user/saveCoinInfo'){
    //     // mutation.payload
    //     this.infodata = state.user.coinInfo;
    //     this.mulMaxMark(this.infodata.maxMul);
    //     this.resetData(state.user.coinInfo)
    //   }
    // })
  },
  beforeDestroy() {
    // this.unsubscribe(); // 订阅注销
    // 组件销毁时清除轮询定时器
    this.stopOrderPolling();
  },
  watch: {
    // 逻辑 - 监听从orderList传递的持仓数据
    positionData: {
      handler: function(newData, oldData) {
        // 更新本地持仓状态
        this.positionCount = newData.count || 0;
        this.positionList = newData.positionList || [];
        
        // 简化日志：只在数量变化时输出
        if (oldData && oldData.count !== newData.count) {
          console.log(`📊 持仓数量变化: ${oldData.count} → ${newData.count}`);
        }
        
        // 处理错误信息
        if (newData.error) {
          console.warn('持仓数据获取错误:', newData.error);
        }
      },
      deep: true,
      immediate: true
    },
    isChangeMulOpen: {
      handler: function (n) {
        let isHasCoinInfo = JSON.parse(localStorage.getItem("coinInfo"));
        if (isHasCoinInfo) {
          this.infodata = isHasCoinInfo;
          this.resetData(isHasCoinInfo);
        }
      }
    },
    profitorLoss: {
      handler: function (n) {
        if (n == false) {
          this.formItem.stopLoss = null; //止损价
          this.formItem.stopProfit = null; //止盈价
        }
        console.log(this.formItem);
      },
      deep: true
    },
    assetsInfo: {
      handler: function (n) {
        this.mountFormat(this.formItem.mul);
      },
      deep: true
    },
    symbolData: {
      handler: function (n) {
        this.infodata = n;
        this.resetData(n);
      },
      deep: true,
      immediate: true
    },
    newPrice: function (n, o) {
      if (n) {
        if (this.formItem.dealWay == "LIMIT") {
          this.formItem.unit = n;
        }
      }
    },
    isOrderFee: function (n) {
      if (n == false) {
        this.formItem.mul = this.mulNum;
        this.formItem.numbers = null;
        this.formItem.couponId = null;
      }
    },
    // 监听交易模式变化，全仓和逐仓模式下都强制设置为合仓（已隐藏分仓/合仓选项）
    'tradingObj.tradeType': function(newVal) {
      // 无论全仓还是逐仓模式，都强制设置为合仓
      this.tradingObj.merge = 1;
    }
    // "formItem":{
    //   handler:function(){
    //     this.$nextTick(() => {
    //       this.$refs['ruleFormLimit'].validate()
    //     })
    //   },
    //   deep:true
    // },
    // "formItem.dealWay":{
    //   handler:function(n,o){
    //     if(n=='MARKET'){
    //       this.formItem.unit = null
    //     }else{
    //       this.formItem.unit = this.infodata.indexPrice
    //     }
    //   }
    // }
  },
  filters: {
    ts: function (num) {
      return timestampToTimeByFormat(num, "yyyy-MM-dd");
    },
    cutOutNum: function (num, decimals = 2) {
      if (isNaN(num) || (!num && num !== 0)) {
        return '--'
      }
      // 默认为保留的小数点后两位
      let dec = decimals ? decimals : 2
      let tempNum = Number(num)
      let pointIndex = String(tempNum).indexOf('.') + 1 // 获取小数点的位置 + 1
      let pointCount = pointIndex ? String(tempNum).length - pointIndex : 0 // 获取小数点后的个数(需要保证有小数位)
      // 源数据为整数或者小数点后面小于decimals位的作补零处理
      if (pointIndex === 0 || pointCount <= dec) {
        let tempNumA = tempNum
        if (pointIndex === 0) {
          tempNumA = `${tempNumA}.`
          for (let index = 0; index < dec - pointCount; index++) {
            tempNumA = `${tempNumA}0`
          }
        } else {
          for (let index = 0; index < dec - pointCount; index++) {
            tempNumA = `${tempNumA}0`
          }
        }
        return tempNumA
      }
      let realVal = ''
      // 截取当前数据到小数点后decimals位
      realVal = `${String(tempNum).split('.')[0]}.${String(tempNum)
        .split('.')[1]
        .substring(0, dec)}`
      // 判断截取之后数据的数值是否为0
      if (realVal == 0) {
        realVal = 0
      }
      return realVal
    }
  }
};
</script>
<style lang="less" scoped>
.orderTypeList {
  position: absolute;
  right: 0;
}

.fee {
  padding: 0 4px;
  line-height: 16px;
  height: 16px;
  margin-left: 4px;
  font-size: 10px;
  border-radius: 2px;
  color: var(--warning-color);
  background: var(--warning-background);

  font {
    display: inline-block;
    transform: scale(0.9);
  }
}

.order-fee-card {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  flex-grow: 2;

  li {
    width: 345px;
    margin: 10px 0;
  }

  .card {
    display: flex;
    padding: 10px 0;
    align-items: center;
    background: radial-gradient(circle at right top,
        transparent 10px,
        var(--background-color) 0) top left / 76px 51% no-repeat,
      radial-gradient(circle at right bottom, transparent 10px, var(--background-color) 0) bottom left / 76px 51% no-repeat,
      radial-gradient(circle at left top, transparent 10px, var(--background-color) 0) top right / 269px 51% no-repeat,
      radial-gradient(circle at left bottom, transparent 10px, var(--background-color) 0) bottom right / 269px 51% no-repeat;
    filter: drop-shadow(0px 0px 1px var(--border-light));

    &::before {
      height: 100%;
      width: 8px;
      border-top-left-radius: 6px;
      border-bottom-left-radius: 6px;
      content: "";
      position: absolute;
      left: 0;
      top: 0;
      background: var(--background-primary-color);
    }
  }

  .card-left {
    width: 68px;
    padding-left: 8px;
    text-align: center;
    font-size: 22px;
    line-height: 16px;
    color: var(--font-primary-color);

    p {
      font-weight: 500;
    }

    span {
      font-size: 12px;
      line-height: 16px;
    }
  }

  .card-right {
    display: flex;
    flex: 1;
    flex-direction: column;
    border-left: 1px dashed var(--border-color);
    padding: 10px 0;
    padding-left: 10px;
    font-size: 14px;

    p {
      font-weight: 500;
    }

    strong {
      color: var(--font-default-color);
    }
  }

  .card-info {
    margin: 0;
    font-size: 14px;
    line-height: 20px;
  }

  .card-time {
    font-size: 12px;
    line-height: 16px;
    font-weight: normal;
    margin-top: 4px;
  }

  .card-btn {
    padding-right: 12px;

    span {
      display: inline-block;
      padding: 0 10px;
      height: 28px;
      line-height: 28px;
      background: var(--background-primary-color);
      border-radius: 4px;
      color: var(--font-white);
      font-size: 12px;
      cursor: pointer;
    }
  }
}

.trade-account {
  padding: 0 16px;
}

.trade-account-head {
  margin: 16px 0 20px 0;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  /deep/.el-button {
    flex: 1;
    height: 32px;
    border-radius: 4px;
    background: var(--background-grey-color);
    border: none;
    color: var(--font-dark-black);
    font-size: 14px;
    line-height: 0;
    padding: 0;
    border-radius: 20px;
    background-image: unset !important;

    &:hover {
      background: var(--background-hover-menu);
    }
  }
}

.trade-account-head-tradeType {
  white-space: normal;
  word-break: break-word;
  height: auto;
  font-size: 12px !important;
  line-height: 12px !important;
  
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

.trade-fee-btn {
  img {
    cursor: pointer;
    width: 16px;
  }
}

.trade-transfer {
  display: flex;
  justify-content: left;
  align-items: center;
  margin-bottom: 8px;
  gap: 5px;
  color: var(--font-default-color);

  span {
    font-weight: 500;
    color: var(--font-dark-black);
    display: inline-block;
    margin-left: 2px;
  }

  img {
    cursor: pointer;
    width: 12px;
    margin-left: 5px;
  }
  i {
    font-size: 14px;
    color: var(--font-primary-color);
  }
}

.trade-tabs {
  span {
    display: inline-block;
    cursor: pointer;
    margin-right: 16px;
    color: var(--font-default-color);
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
    display: flex;
    justify-content: center;
    margin-bottom: 8px;
    

    .buy-up,
    .buy-down {
      padding: 0 8px;
      flex: 1;
      color: var(--font-white);
      height: 40px;
      border-radius: 20px;
      border: none;

      &:hover {
        opacity: 0.8;
      }
    }

    .buy-up {
      margin-right: 8px;
      color: var(--font-button-white-color);
      background-color: var(--up-color);
    }

    .buy-down {
      margin-right: 0;
      color: var(--font-button-white-color);
      background-color: var(--down-color);
    }
  }

  .trade-buy-tips {
    .buy-tips-view {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      line-height: 18px;
      color: var(--font-default-color);

      div:last-child {
        text-align: right;
      }

      span {
        word-break: normal;
        white-space: nowrap;
      }

      b {
        color: var(--font-dark-black);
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
      border-radius: 20px;
     
    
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
    }

    .btn-rigister {
      background-color: var(--background-primary-color);
      color: var(--font-black);
      margin-bottom: 16px;
      border: none;
    }

    .btn-login {
      background: var(--background-grey-color);
      border: none;
      color:var(--font-subtitle);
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

//弹窗内style
.trade-button-box {
  display: flex;
  justify-content: center;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 16px;

  span {
    flex: 1;
    background-color: var(--background-input-dark);
    text-align: center;
    height: 36px;
    line-height: 36px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    border-radius: 20px;
    color: var(--font-default-color);

    &.active {
      background-color: var(--background-primary-color);
      color: var(--font-black);
    }
  }
}

.trade-info {
  font-size: 14px;
  line-height: 20px;

  h3 {
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 20px;
    margin-bottom: 20px;
  }

  p {
    color: var(--font-default-color);
    margin-bottom: 16px;

    b {
      color: var(--font-dark-black);
    }
  }
}

.mul-box {
  padding-bottom: 40px;

  .mulinput {
    text-align: center;
    margin-bottom: 20px;

    /deep/.el-input__inner {
      text-align: center;
      font-size: 16px;
      background: var(--background-input-dark);
      border-radius: 20px;
      &:focus{
        border:solid 1px var(--border-primary-color) !important;
      }
    }

    .el-input-number {
      width: 100%;
    }

    /deep/.el-input-number__decrease:hover,
    /deep/.el-input-number__increase:hover {
      color: var(--font-primary-color);
    }

    /deep/.el-input-number__decrease:hover:not(.is-disabled)~.el-input .el-input__inner:not(.is-disabled),
    /deep/.el-input-number__increase:hover:not(.is-disabled)~.el-input .el-input__inner:not(.is-disabled) {
      border-color: var(--border-primary-color);
    }
  }
}

.mul-tips {
  display: flex;
  justify-content: space-between;
  margin-bottom: 14px;

  span {
    font-size: 14px;
    color: var(--font-default-color);

    b {
      color: var(--font-dark-black);
    }
  }
}

.order-list {
  li {
    display: flex;
    justify-content: space-between;
    padding: 6px 0;
    font-size: 14px;
    color: var(--font-white);

    .up {
      color: var(--background-primary-color);
    }

    .down {
      color: var(--background-primary-color);
    }
  }
}

/deep/.el-slider__runway {
  margin: 6px 0;
  margin-bottom: 5px;
  height: 2px;
  background-color: var(--border-color);
}

// /deep/.el-input--suffix {
//   // right:8px;
// }

/deep/.el-input--suffix .el-input__inner {
  padding-right: 60px;
  font-size: 13px;
  font-weight: 500;
}

/deep/.selectCount.el-input--suffix .el-input__inner {
  padding: 0 80px 0 60px;
  text-align: right;
  text-indent: 10px;
}

/deep/.selectCount .el-input__prefix {
  max-width: 60px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

  /deep/.el-input--prefix .el-input__inner {
    padding-left: 50px;
    font-size: 14px;
    font-weight: 500;
    background: var(--background-input-dark) !important;
    border-radius: 20px;
    color:var(--font-white);
  &:focus{
    border:solid 1px var(--border-primary-color);
  }
}

/deep/.el-input__prefix {
  left: 8px;
}

/deep/.el-input__suffix {
  color: var(--font-white);
  right: 6px;
  .el-input__suffix-inner .el-dropdown{
    color: var(--font-white);
  }
}

  /deep/.el-input__inner {
    border: 1px solid var(--background-input-dark);
    text-align: right;
    color: var(--font-dark-black);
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
  background-color: var(--border-color);
  border: 2px solid var(--background-color);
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
  background: var(--background-input-dark);
  border: none;
  height: 40px;
  line-height: 40px;
  font-size: 16px;
  font-weight: 500;
  border-radius: 20px;
}

/deep/.el-slider__input .el-input-number__increase,
/deep/.el-slider__input .el-input-number__decrease {
  border: none;
  background: none;
  width: 40px;
  top: 0;
 
}
 /deep/ .el-input-number .el-input-number__decrease {
   background-color: var(--background-input-dark);
   border-right: 1px solid var(--background-input-dark);
   border-top-left-radius: 20px;
   border-bottom-left-radius: 20px;
 }
 /deep/ .el-input-number .el-input-number__increase {
   background-color: var(--background-input-dark);
   border-left: 1px solid var(--background-input-dark);
   border-top-right-radius: 20px;
   border-bottom-right-radius: 20px;
 }
/deep/.el-input-number--small .el-input-number__decrease [class*="el-icon"],
/deep/.el-input-number--small .el-input-number__increase [class*="el-icon"] {
  transform: scale(1.1);
  font-weight: 600;
  // color: var(--font-disabled);
}

/deep/.el-slider__marks-text {
  margin-top: 10px;
  color: var(--font-default-color);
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
      width: 60%;
      margin: 0;

      &:last-child {
        width: 36%;
      }
    }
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

  .trade-transfer {
    justify-content: right;
  }

  .trade-form .el-form-item /deep/.el-input__inner {
    direction: ltr;
    text-align: right;
  }

  .trade-form .el-form-item /deep/.selectCount.el-input--suffix .el-input__inner {
    text-align: left !important;
    padding-left: 40px;
   
  }
}
</style>

<style lang="less">
.vue-slider {
  width: auto !important;
  margin-bottom: 30px;
  color: var(--font-white);
}

.vue-slider-dot-handle {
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
  background-color: var(--border-color) !important;
  // border: 2px solid var(--background-color);

  &.vue-slider-mark-step-active {
    background-color: var(--background-primary-color) !important;
    border: 2px solid var(--background-primary-color) !important;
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
//     color: var(--font-primary-color) !important;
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
<style lang="less">
.custom-label {
  position: absolute;
  top: 100%;
  left: 0;
  transform: translate(-50%, -12px);
  color: var(--font-default-color);
}

.vue-slider-rail,
.trade-form .vue-slider-rail {
  background-color: var(--border-color);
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
  background-color: var(--border-color);
  border: 2px solid var(--background-color);
  overflow: hidden;
}

.custom-label.active {
  color: var(--font-primary-color);
  font-weight: bold;
}

.custom-label.active::after {
  background-color: var(--background-primary-color);
}
.order-type-dropdown-futures{
  width: 180px !important;
}
</style>
<style lang="less" scoped>
.mul-box{
  .vue-slider{
    color: var(--slider-background-color) !important;
    /deep/ .vue-slider-dot {
      width: 14px !important;
      height: 14px !important;
    }
    /deep/ .vue-slider-marks{
      background-color: var(--slider-background-color) !important;
      height: 2px !important;
    }
    /deep/ .vue-slider-mark-step{
      background-color: var(--slider-background-color) !important;
    }
    /deep/ .vue-slider-mark-step.vue-slider-mark-step-active{
      background-color: var(--background-primary-color) !important;
      border: 2px solid var(--background-primary-color) !important;
    }
    /deep/ .vue-slider-mark-label{
      color: var(--font-default-color) !important;
      font-size: 10px !important;
      margin-top: 14px !important;
    }
    /deep/ .vue-slider-process {
      background-color: var(--background-primary-color) !important;
    }
    /deep/ .vue-slider-dot-handle {
      top: 0;
      left: 0;
    }
  }
}
.el-dropdown-link {
  display: flex;
  align-items: center;
  .el-dropdown-link_content {
    display: inline-block;
    width: 50px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

</style>
<style>
.vue-slider-marks{
  background: var(--background-card-dark) !important;
  height: 2px !important;
}
.vue-slider-dot-handle{
  width: 14px !important;
  height: 14px !important;
  background: var(--background-primary-color) !important;
  position: relative;
  top: 2px;
  left: 2px;
}
.vue-slider-mark-step{
  background: var(--slider-background-color) !important;
  border: 2px solid var(--slider-background-color) !important;
}
.mul-box .vue-slider .vue-slider-mark-label{
  color: var(--font-default-color) !important;
  font-size: 10px !important;
  margin-top: 14px !important;
}
</style>