<template>
  <div>
    <OrderTable
      :tableColumn="tableColumn"
      :tableData="tableData"
      @handleChangeSubmit="submitCallback"
      :orderListType="orderListType"
      :loading="tableloading"
    ></OrderTable>
    <DialogF v-model="isSell" v-if="isSell" :width="384">
      <!-- 平仓 -->
      <template slot="header">
        <span class="header-type">{{ $t("future.平仓") }}</span>
      </template>
      <template slot="content">
        <div class="order-info">
          <div class="name">
            <i :class="orderInfo.side == 'LONG' ? 'up' : 'down'">{{
              orderInfo.side == "LONG" ? $t("future.多") : $t("future.空")
            }}</i
            ><b class="font-color-white">{{ orderInfo.symbol }}{{ $t("future.永续") }}</b
            ><span>{{
              orderInfo.tradeType == "1" ? $t("future.全仓") : $t("future.逐仓")
            }}</span
            ><span>{{ orderInfo.mul }}x</span
            ><span class="fee" v-if="orderInfo.couponId"
              ><font>{{ $t("future.体验金") }}</font></span
            >
          </div>
          <div class="price">
            <div class="price-view">
              <div>{{ $t("future.开仓均价") }}</div>
              <b>{{ orderInfo.tradePrice }}</b>
            </div>
            <div class="price-view">
              <div>{{ $t("future.当前价格") }}</div>
              <b>{{
                orderInfo.symbol == tickerInfo.symbol
                  ? tickerInfo.price
                  : orderInfo.markPrice
              }}</b>
            </div>
          </div>
          <el-form :model="sellform" ref="sellform" class="form-box">
            <el-form-item :label="$t('future.平仓价格')">
              <div class="sellType-con">
                <!-- <el-select v-model="sellType" class="noborder">
                <el-option :label="itemSelect.label" :value="itemSelect.value" v-for="itemSelect in sellTypeData" :key="itemSelect.value"></el-option>
              </el-select> -->
                <el-dropdown
                  @command="changeSellType"
                  trigger="click"
                  class="noborder"
                >
                  <span class="el-dropdown-link">
                    {{ sellTypeData[sellType].label
                    }}<i class="el-icon-caret-bottom el-icon--right"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown" v-if="orderListType == 0">
                    <el-dropdown-item
                      :command="itemSelect.value"
                      v-for="itemSelect in sellTypeData"
                      :key="itemSelect.value"
                      >{{ itemSelect.label }}</el-dropdown-item
                    >
                  </el-dropdown-menu>
                </el-dropdown>
                <el-form-item
                  prop="unit"
                  :rules="[
                    {
                      required: sellType == '1' ? true : false,
                      min: 1,
                      message: $t('future.请输入平仓价格'),
                      trigger: 'change'
                    }
                  ]"
                >
                  <el-input
                    :placeholder="$t('future.以当前市场最优价格交易')"
                    disabled
                    v-if="sellType == '0'"
                  ></el-input>
                  <el-input
                    :placeholder="$t('future.请输入平仓价格')"
                    v-model.number="sellform.unit"
                    @input="priceChange"
                    v-else
                  ></el-input>
                </el-form-item>
              </div>
            </el-form-item>
            <el-form-item
              :label="$t('future.平仓数量')"
              prop="numbers"
              :rules="[
                {
                  required: true,
                  min: 1,
                  message: $t('future.平仓数量不能为空'),
                  trigger: 'change'
                }
              ]"
            >
              <el-input
                v-model.number="sellform.numbers"
                autocomplete="off"
                ref="sellInput"
                autofocus="true"
                :placeholder="$t('future.请输入平仓数量')"
                @input="numberChange"
              ></el-input>
              <span class="coin-unit">{{ orderInfo.symbol ? orderInfo.symbol.split('/')[1] : 'USDT' }}</span>
              <span class="btn-all" @click="sellNumAll">{{
                $t("future.全部")
              }}</span>
            </el-form-item>
          </el-form>
        </div>
      </template>
      <template slot="footer">
        <el-button type="info" class="medium" @click="isSell = false">{{
          $t("future.取消")
        }}</el-button>
        <el-button
          type="primary"
          class="medium"
          @click="sellSubmit('sellform')"
          :loading="loading"
          v-if="sellform.numbers"
        >
          {{ $t("future.确认") }}</el-button
        >
        <el-button type="primary" class="medium" v-else disabled>
          {{ $t("future.确认") }}</el-button
        >
      </template>
    </DialogF>
    <DialogF v-model="isAddOrderOpen" v-if="isAddOrderOpen" :width="384">
      <!-- 加仓 -->
      <template slot="header">
        <span class="header-type">{{ $t("future.加仓") }}</span>
      </template>
      <template slot="content">
        <div class="order-info">
          <div class="name">
            <i :class="orderInfo.side == 'LONG' ? 'up' : 'down'">{{
              orderInfo.side == "LONG" ? $t("future.多") : $t("future.空")
            }}</i
            ><b>{{ orderInfo.symbol }}{{ $t("future.永续") }}</b
            ><span>{{
              orderInfo.tradeType == "1" ? $t("future.全仓") : $t("future.逐仓")
            }}</span
            ><span>{{ orderInfo.mul }}x</span
            ><span class="fee" v-if="orderInfo.couponId"
              ><font>{{ $t("future.体验金") }}</font></span
            >
          </div>
          <div class="price">
            <div class="price-view">
              <div>{{ $t("future.开仓均价") }}</div>
              <b>{{ orderInfo.tradePrice }}</b>
            </div>
            <div class="price-view">
              <div>{{ $t("future.当前价格") }}</div>
              <b>{{
                orderInfo.symbol == tickerInfo.symbol
                  ? tickerInfo.price
                  : orderInfo.markPrice
              }}</b>
            </div>
          </div>
          <el-form :model="addForm" ref="addForm" class="form-box">
            <el-form-item :label="$t('future.加仓价格')">
              <div class="sellType-con">
                <el-dropdown
                  @command="changeAddType"
                  trigger="click"
                  class="noborder"
                >
                  <span class="el-dropdown-link">
                    {{ addTypeData[addType].label
                    }}<i class="el-icon-caret-bottom el-icon--right"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item
                      :command="itemSelect.value"
                      v-for="itemSelect in addTypeData"
                      :key="itemSelect.value"
                      >{{ itemSelect.label }}</el-dropdown-item
                    >
                  </el-dropdown-menu>
                </el-dropdown>
                <el-form-item
                  prop="unit"
                  :rules="[
                    {
                      required: addType == '1' ? true : false,
                      min: 1,
                      message: $t('future.请输入价格'),
                      trigger: 'change'
                    }
                  ]"
                >
                  <el-input
                    :placeholder="$t('future.以当前市场最优价格交易')"
                    disabled
                    v-if="addType == '0'"
                  ></el-input>
                  <el-input
                    :placeholder="$t('future.请输入价格')"
                    v-model.number="addForm.unit"
                    @input="addPriceChange"
                    v-else
                  ></el-input>
                </el-form-item>
              </div>
            </el-form-item>
            <el-form-item
              prop="numbers"
              :rules="[
                {
                  required: true,
                  message: $t('future.请输入数量'),
                  trigger: 'change'
                },
                {
                  validator: validateAddNumbers,
                  trigger: 'change'
                }
              ]"
            >
              <div slot="label" class="form-label-with-tips">
                <span>{{ getAddOrderLabel() }}</span>
                <span class="add-tips-inline" v-if="getMaxAddAmount() > 0">
                  {{ $t('spot.可用') }}：<b>{{ getMaxAddAmount() }}</b> {{ getAddOrderUnit() }}
                </span>
              </div>
              <el-input
                v-model.number="addForm.numbers"
                autocomplete="off"
                ref="sellInputAdd"
                autofocus="true"
                :placeholder="getAddOrderPlaceholder()"
                @input="addNumberChange"
              ></el-input>
              <!-- <span class="coin-unit">{{ getAddOrderUnit() }}</span> -->
              <span class="btn-all" @click="addNumMax">{{ $t("future.全部") }}</span>
            </el-form-item>
          </el-form>
        </div>
      </template>
      <template slot="footer">
        <el-button
          type="info"
          class="medium"
          @click="
            isAddOrderOpen = false;
            loading = false;
          "
          >{{ $t("future.取消") }}</el-button
        >
        <el-button
          type="primary"
          class="medium"
          @click="addSubmit('addForm')"
          :loading="loading"
          v-if="addForm.numbers"
        >
          {{ $t("future.确认") }}</el-button
        >
        <el-button type="primary" class="medium" v-else disabled>
          {{ $t("future.确认") }}</el-button
        >
      </template>
    </DialogF>
    <DialogF v-model="isSetOrder" v-if="isSetOrder" :width="384">
      <!-- 止盈止损 -->
      <template slot="header">
        {{ $t("future.TakeProfit") }}
        {{ $t("future.StopLoss") }}
      </template>
      <template slot="content">
        <div class="order-info">
          <div class="name">
            <i :class="orderInfo.side == 'LONG' ? 'up' : 'down'">{{
              orderInfo.side == "LONG" ? $t("future.多") : $t("future.空")
            }}</i
            ><b>{{ orderInfo.symbol }}{{ $t("future.永续") }}</b
            ><span>{{
              orderInfo.tradeType == "1" ? $t("future.全仓") : $t("future.逐仓")
            }}</span
            ><span>{{ orderInfo.mul }}x</span
            ><span class="fee" v-if="orderInfo.couponId"
              ><font>{{ $t("future.体验金") }}</font></span
            >
          </div>
          <div class="price">
            <div class="price-view">
              <div>{{ $t("future.开仓价格") }}</div>
              <b>{{ orderInfo.tradePrice }}</b>
            </div>
            <div class="price-view">
              <div>{{ $t("future.当前价格") }}</div>
              <b>{{
                orderInfo.symbol == tickerInfo.symbol
                  ? tickerInfo.price
                  : orderInfo.markPrice
              }}</b>
              <br />
            </div>
          </div>
          <el-form :model="setform" ref="setform" class="form-box">
            <el-form-item prop="stopProfit">
              <div slot="label">
                <span>{{ $t("future.TakeProfit") }}</span>
                <div class="downType">
                  <el-dropdown
                    @command="changeSetType"
                    trigger="click"
                    class="noborder"
                  >
                    <span class="el-dropdown-link">
                      {{ stopTypeData[stoplossType].label
                      }}<i class="el-icon-caret-bottom "></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item
                        :command="itemSelect.value"
                        v-for="itemSelect in stopTypeData"
                        :key="itemSelect.value"
                        >{{ itemSelect.label }}</el-dropdown-item
                      >
                    </el-dropdown-menu>
                  </el-dropdown>
                </div>
              </div>

              <el-input
                v-model.number="setform.stopProfit"
                autocomplete="true"
                :placeholder="$t('future.止盈触发价')"
                @input="numberChangeTwo($event, 'stopProfit')"
                v-if="stoplossType == 0"
                ><template slot="suffix">USDT</template></el-input
              >

              <el-input
                v-model.number="processBar"
                autocomplete="true"
                :placeholder="$t('future.止盈收益率')"
                @input="sliderChange($event)"
                v-else
                ><template slot="suffix">%</template></el-input
              >

              <vue-slider
                ref="slider4"
                v-bind="sliderConfig"
                :tooltip-formatter="formatTooltip"
                v-model="processBar"
                @change="sliderChange"
                :marks="sliderConfig.marks"
              ></vue-slider>

              <div class="percent">
                {{ $t("future.预期收益")
                }}<span
                  :class="
                    calculation(orderInfo, setform.stopProfit) > 0
                      ? 'up'
                      : 'down'
                  "
                >
                  <font
                    :style="
                      language == 'fa'
                        ? 'direction:ltr;display:inline-block'
                        : ''
                    "
                    >{{ calculation(orderInfo, setform.stopProfit) }}</font
                  >
                  USDT</span
                >，{{ $t("future.收益率")
                }}<span
                  :class="
                    calculation(orderInfo, setform.stopProfit, 'percent') > 0
                      ? 'up'
                      : 'down'
                  "
                  :style="
                    language == 'fa'
                      ? 'direction:ltr;display:inline-block;margin-right:5px'
                      : ''
                  "
                >
                  {{
                    stoplossType == 0
                      ? calculation(orderInfo, setform.stopProfit, "percent")
                      : processBar
                  }}%</span
                >
              </div>
            </el-form-item>
            <el-form-item prop="stopLoss">
              <div slot="label">
                <span>{{ $t("future.StopLoss") }}</span>
                <div class="downType">
                  <el-dropdown
                    @command="changeSetType2"
                    trigger="click"
                    class="noborder"
                  >
                    <span class="el-dropdown-link">
                      {{ stopTypeData[stoplossType2].label
                      }}<i class="el-icon-caret-bottom"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item
                        :command="itemSelect.value"
                        v-for="itemSelect in stopTypeData"
                        :key="itemSelect.value"
                        >{{ itemSelect.label }}</el-dropdown-item
                      >
                    </el-dropdown-menu>
                  </el-dropdown>
                </div>
              </div>

              <el-input
                v-model.number="setform.stopLoss"
                autocomplete="off"
                :placeholder="$t('future.止损触发价')"
                @input="numberChangeTwo($event, 'stopLoss')"
                v-if="stoplossType2 == 0"
                ><template slot="suffix">USDT</template></el-input
              >

              <el-input
                v-model.number="processBar2"
                autocomplete="off"
                :placeholder="$t('future.止损收益率')"
                @input="sliderChange2($event)"
                v-else
                ><template slot="suffix">%</template></el-input
              >

              <vue-slider
                ref="slider5"
                v-bind="sliderConfig"
                :tooltip-formatter="formatTooltip"
                v-model="processBar2"
                @change="sliderChange2"
              ></vue-slider>

              <div class="percent">
                {{ $t("future.预期收益")
                }}<span
                  :class="
                    calculation(orderInfo, setform.stopLoss) > 0 ? 'up' : 'down'
                  "
                >
                  {{ calculation(orderInfo, setform.stopLoss) }} USDT</span
                >，{{ $t("future.收益率")
                }}<span
                  :class="
                    calculation(orderInfo, setform.stopLoss, 'percent') > 0
                      ? 'up'
                      : 'down'
                  "
                  :style="
                    language == 'fa'
                      ? 'direction:ltr;display:inline-block;margin-right:5px'
                      : ''
                  "
                >
                  {{
                    stoplossType2 == 0
                      ? calculation(orderInfo, setform.stopLoss, "percent")
                      : "-" + processBar2
                  }}%</span
                >
              </div>
            </el-form-item>
          </el-form>
        </div>
      </template>
      <template slot="footer">
        <el-button type="info" class="medium" @click="isSetOrder = false">{{
          $t("future.取消")
        }}</el-button>
        <el-button
          type="primary"
          class="medium"
          @click="setSubmit('setform')"
          :loading="loading"
          >{{ $t("future.确认") }}</el-button
        >
      </template>
    </DialogF>
    <DialogF v-model="isSetPosition" v-if="isSetPosition" :width="384">
      <!-- 调整保证金 -->
      <template slot="header">
        {{ $t("future.调整保证金") }}
      </template>
      <template slot="content">
        <div class="order-position">
          <div class="order-tabs">
            <span
              v-for="(item, index) in orderTabs"
              :key="item.type + index"
              :class="item.type == setPositonform.type ? 'active' : ''"
              @click="changeTabs(item.type)"
              >{{ item.label }}</span
            >
          </div>
          <el-form
            :model="setPositonform"
            ref="setPositonform"
            class="form-box"
          >
            <el-form-item
              prop="addOrSubMargin"
              :rules="[
                {
                  required: true,
                  message: $t('future.数量不能为空'),
                  trigger: 'blur'
                }
              ]"
            >
              <el-input
                v-model.number="setPositonform.addOrSubMargin"
                autocomplete="true"
                :placeholder="$t('future.请输入数量')"
                @input="
                  numberChangeThree(
                    $event,
                    'addOrSubMargin',
                    setPositonform.type == 0
                      ? assetsInfo.balance
                      : orderInfo.addNum
                  )
                "
              ></el-input>
            </el-form-item>
          </el-form>
          <div class="order-position-intro">
            <div class="intro-view">
              <span>{{
                setPositonform.type == 0
                  ? $t("future.最多可增加")
                  : $t("future.最多可减少")
              }}</span>
              <span>
                <b>{{
                  setPositonform.type == 0
                    ? formatBalanceDisplay((assetsInfo && assetsInfo.balance) || 0)
                    : formatBalanceDisplay((orderInfo && orderInfo.addNum) || 0)
                }}</b>
                USDT
              </span>
            </div>
            <div class="intro-view">
              <span>{{
                setPositonform.type == 0
                  ? $t("future.增加后预估爆仓价")
                  : $t("future.减少后预估爆仓价")
              }}</span>
              <span>
                <b>{{ addPostionNumber || "--" }}</b>
                <span v-if="addPostionNumber && addPostionNumber !== '--'">USDT</span>
              </span>
            </div>
          </div>
        </div>
      </template>
      <template slot="footer">
        <el-button type="info" class="medium" @click="isSetPosition = false">{{
          $t("future.取消")
        }}</el-button>
        <el-button
          type="primary"
          class="medium"
          @click="setPositionSubmit('setPositonform')"
          :loading="loading"
          v-if="setPositonform.addOrSubMargin"
          >{{ $t("future.确认") }}</el-button
        >
        <el-button type="primary" class="medium" v-else disabled>{{
          $t("future.确认")
        }}</el-button>
      </template>
    </DialogF>
    
    <DialogF v-model="showAdlDialog" v-if="showAdlDialog" :width="384">
      <template slot="header">{{ $t("pageContent.futures.adl.title") }}</template>
      <template slot="content">
        <div class="adl-dialog-content">
          <p>{{ $t("pageContent.futures.adl.description") }}</p>
        </div>
      </template>
      <template slot="footer">
        <el-button type="primary" class="medium" @click="closeAdlDialog">{{ $t("future.确认") }}</el-button>
      </template>
    </DialogF>
  </div>
</template>

<script>
//slider 滑块
import vueSlider from "vue-slider-component";
import "vue-slider-component/theme/default.css";
// vuex
import { mapGetters } from "vuex";
// 弹窗
import DialogF from "@/components/dialog/futures";
// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";
import OrderTable from "./orderTable.vue";
// 订单轮询工具
import { createOrderPolling } from "@/lib/utils/orderPolling";
// 持仓列表
export default {
  name: "orderList",
  props: {
    socketTableData: {
      type: Object,
      default: () => []
    },
    isSingle: {
      type: Boolean,
      default: false
    },
    symbol: {
      type: String
    },
    isSellAll: {
      type: Boolean,
      default: false
    },
    orderListType: {
      type: String,
      default: "0"
    },
    currentPlaceType: {
      type: Object,
      default: () => ({
        placeType: 1,
        label: "合约价值",
        mount: 0
      })
    }
  },
  data() {
    return {
      stopTypeData: [
        {
          value: "0",
          label: this.$t("future.按价格")
        },
        {
          value: "1",
          label: this.$t("future.按收益率")
        }
      ],
      stoplossType: 0, //0/1（收益率/收益）止盈
      stoplossType2: 0, //0/1（收益率/收益）止损
      processBar: 0, //止盈
      processBar2: 0,
      sliderConfig: {
        value: 0,
        height: 2,
        dotSize: 12,
        contained: true,
        marks: {
          "0": "0%",
          "25": "25%",
          "50": "50%",
          "75": "75%",
          "100": "100%",
          // "125": "125x",
        },
        min: 0,
        // max: 125,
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
      sellType: "0", //市价平常/限价平仓
      orderLenOther: 0,
      orderLenLeader: 0,
      sellTypeData: [
        {
          value: "0",
          label: this.$t("future.市价平仓")
        },
        {
          value: "1",
          label: this.$t("future.限价平仓")
        }
      ],
      isAddOrderOpen: false,
      addTypeData: [
        {
          value: "0",
          label: this.$t("future.市价委托")
        },
        {
          value: "1",
          label: this.$t("future.限价委托")
        }
      ],
      addType: 0,
      addForm: {
        unit: null,
        numbers: null,
        dealWay: this.addType == "0" ? "MARKET" : "LIMIT" //MARKET（市）|LIMIT（限）
      },
      tableloading: false,
      tableColumn: [
        {
          prop: "symbol",
          label: this.$t("future.合约"),
          width: "195",
          type: "0"
        },
        {
          width: "140",
          prop: "tradePrice",
          label: this.$t("future.开仓均价")
        },
        {
          width: "140",
          prop: "markPrice",
          label: this.$t("future.标记价格")
        },
        {
          width: "140",
          prop: "positionValue",
          label: this.$t("future.持仓数量")
        },
        {
          width: "140",
          prop: "ablePositionValue",
          label: this.$t("future.AvailableQuantity")
        },
        {
          width: "140",
          prop: "positionNum",
          label: this.$t("future.MarginUsed")
        },
        {
          width: "120",
          prop: "positionNumRatio",
          label: this.$t("future.MarginRatio")
        },
        {
          width: "120",
          prop: "liquidationPrice",
          label: this.$t("future.预估强平价")
        },
        {
          width: "120",
          prop: "profit",
          label: this.$t("future.未实现盈亏")
        },
        {
          width: "120",
          prop: "profitRate",
          label: this.$t("future.收益率")
        },
        {
          prop: "stopProfit",
          label: this.$t("future.TPSL"),
          width: "170"
        },
        {
          prop: "action",
          label: this.$t("future.操作"),
          align: "right",
          // width: this.actionWidth,
          type: "0",
          fixed: "right"
        }
      ],
      tableData: [],
      orderInfo: {},
      isSetPosition: false, //保证金弹窗
      setPositonform: {
        type: 0,
        orderNo: null,
        addOrSubMargin: null
      },
      isSell: false, //平仓弹窗
      sellform: {
        numbers: null,
        dealWay: this.sellType == "0" ? "MARKET" : "LIMIT" //MARKET（市）|LIMIT（限）
      },
      isSetOrder: false, //止盈止损弹窗
      setform: {},
      loading: false,
      // 轮询相关
      orderPollingController: null, // 轮询控制器
      orderTabs: [
        {
          label: this.$t("future.增加保证金"),
          type: 0
        },
        {
          label: this.$t("future.减少保证金"),
          type: 1
        }
      ],
      addPostionNumber: null, //增加保证金后预估爆仓价
      maxAdd: null,
      timer: null,
      showAdlDialog: false,
      // 逻辑 - 核心持仓数量管理器
      positionCount: 0, // 当前持仓数量
      positionList: [], // 持仓列表
      lastPositionCount: 0, // 上一次的持仓数量（用于变化检测）
    };
  },
  computed: {
    ...mapGetters(["assetsInfo", "tickerInfo", "language"]),
    dtoReg() {
      return new RegExp(`^\\d*(\\.?\\d{0,${this.orderInfo.priceScale}})`, "g");
    },
    // 数量输入的正则表达式，根据可用金额的精度来限制
    amountReg() {
      // 获取可用金额的小数位数
      const maxAmount = Number(this.currentPlaceType.mount || 0);
      let decimalPlaces = 2; // 默认2位小数
      
      if (maxAmount > 0) {
        // 分析可用金额的实际小数位数
        const amountStr = maxAmount.toString();
        if (amountStr.includes('.')) {
          decimalPlaces = amountStr.split('.')[1].length;
        } else {
          decimalPlaces = 0; // 如果是整数，不允许小数
        }
      }
      
      return new RegExp(`^\\d*(\\.?\\d{0,${decimalPlaces}})`, "g");
    },
  },
  components: {
    OrderTable,
    DialogF,
    vueSlider
  },
  created() {
    this.getList(this.isSingle);
    this.timeFn();
    // this.$nextTick(() => {
    //   this.updateRightWidth();
    //   window.addEventListener('resize', this.updateRightWidth);
    // })
  },
  methods: {
    // 逻辑 - 对外接口：获取当前持仓数量
    getCurrentPositionCount() {
      return this.positionCount;
    },
    // 逻辑 - 对外接口：检查是否有持仓
    hasOpenPositions() {
      return this.positionCount > 0;
    },
    // 逻辑 - 对外接口：获取持仓列表
    getPositionList() {
      return this.positionList;
    },
    validateAddNumbers(rule, value, callback) {
      // 验证加仓数量
      if (value === null || value === undefined || value === '') {
        callback(new Error(this.$t('future.请输入数量')));
        return;
      }
      
      
      // // 检查最小值
      // if (value <= 0) {
      //   callback(new Error(this.$t('future.数量必须大于0')));
      //   return;
      // }
      
      // 检查最大值限制
      const maxAmount = this.getMaxAddAmount();
      if (maxAmount > 0 && value > maxAmount) {
        callback(new Error(this.$t('future.超出最大可用数量')));
        return;
      }
      
      // 检查小数位数（根据币种精度）
      const decimals = (this.currentPlaceType && this.currentPlaceType.decimals) || 6;
      const regex = new RegExp(`^\\d+(\\.\\d{0,${decimals}})?$`);
      if (!regex.test(value.toString())) {
        callback(new Error(this.$t('future.小数位数超出限制')));
        return;
      }
      
      callback();
    },
    getAddOrderLabel() {
      // 根据当前选择的下单类型返回对应的标签
      if (this.currentPlaceType.placeType === 3) {
        return this.$t('future.保证金');
      } else if (this.currentPlaceType.placeType === 2) {
        return this.$t('future.加仓数量');
      } else {
        return this.$t('future.加仓数量');
      }
    },
    getAddOrderPlaceholder() {
      // 根据当前选择的下单类型返回对应的占位符
        return this.$t('future.请输入数量');
    },
    getAddOrderUnit() {
      // 根据当前选择的下单类型返回对应的单位
      if (this.currentPlaceType.placeType === 3) {
        return 'USDT';
      } else if (this.currentPlaceType.placeType === 2) {
        return this.currentPlaceType.label;
      } else {
        return 'USDT';
      }
    },
    addNumMax() {
      // 一键填入最大可用数量，使用从 Account 组件传递过来的正确计算值
      const maxAmount = Number(this.currentPlaceType.mount || 0);
      
      if (maxAmount > 0) {
        this.addForm.numbers = Number(maxAmount.toFixed(6));
      }
    },
    getMaxAddAmount() {
      // 返回最大可加仓数量用于显示，使用从 Account 组件传递过来的正确计算值
      const maxAmount = Number(this.currentPlaceType.mount || 0);
      return Number(maxAmount.toFixed(6));
    },
    changeAddType(type) {
      //切换加仓模式
      this.addType = type;
      this.addForm.dealWay = type == "0" ? "MARKET" : "LIMIT";
      if (type == "limit") {
        this.addForm.unit = null;
      }
    },
    formatTooltip(val) {
      let newVal = Number(val)
      if (!newVal) return 0 + "%";
      newVal = parseFloat(newVal.toFixed(2));
      if (newVal > 100) {
        return "100%";
      }
      return newVal + "%";
    },
    sliderChange(val) {
      // 第一步：转成字符串并处理
      val = val.toString()
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
          .match(/^\d*(\.?\d{0,2})/g)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
      this.processBar = val
      // 止盈收益率计算
      let maxVal = this.stoplossType == 0 ? val * 0.2 : val; //最高20%
      if (this.orderInfo.side == "LONG") {
        if (this.stoplossType == 0) {
          this.setform.stopProfit = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 + maxVal / 100,
            this.orderInfo.priceScale
          );
        } else {
          this.setform.stopProfit = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 + maxVal / 100 / this.orderInfo.mul,
            this.orderInfo.priceScale
          );
        }
      } else {
        if (this.stoplossType == 0) {
          this.setform.stopProfit = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 - maxVal / 100,
            this.orderInfo.priceScale
          );
        } else {
          this.setform.stopProfit = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 - maxVal / 100 / this.orderInfo.mul,
            this.orderInfo.priceScale
          );
        }
      }
      console.log(this.setform.stopProfit);
    },
    sliderChange2(val) {
      // 第一步：转成字符串并处理
      val = val.toString()
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
          .match(/^\d*(\.?\d{0,2})/g)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
      this.processBar2 = val
      // 止损收益率计算
      let maxVal = this.stoplossType2 == 0 ? val * 0.2 : val; //最高20%
      if (this.orderInfo.side == "LONG") {
        if (this.stoplossType2 == 0) {
          this.setform.stopLoss = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 - maxVal / 100,
            this.orderInfo.priceScale
          );
        } else {
          this.setform.stopLoss = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 - maxVal / 100 / this.orderInfo.mul,
            this.orderInfo.priceScale
          );
        }
      } else {
        if (this.stoplossType2 == 0) {
          this.setform.stopLoss = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 + maxVal / 100,
            this.orderInfo.priceScale
          );
        } else {
          this.setform.stopLoss = computeFloatNum.multiply(
            this.orderInfo.tradePrice,
            1 + maxVal / 100 / this.orderInfo.mul,
            this.orderInfo.priceScale
          );
        }
      }
    },
    changeSetType(type) {
      //切换止盈止损模式
      this.stoplossType = type;
      this.processBar = 0;
      this.setform.stopProfit = null;
    },
    changeSetType2(type) {
      //切换止盈止损模式
      this.stoplossType2 = type;
      this.processBar2 = 0;
      this.setform.stopLoss = null;
    },
    changeSellType(type) {
      //切换平仓模式
      this.sellType = type;
      this.sellform.dealWay = type == "0" ? "MARKET" : "LIMIT";
    },
    // 逻辑 - 轮询机制（简化版）
    timeFn() {
      let _that = this;
      this.timer = setInterval(() => {
        _that.getList(_that.isSingle);
      }, 3000);
    },
    
    stopPolling() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    },
    // 开始轮询订单状态
    startOrderPolling(orderNo, onSuccess, onFailure) {
      // 清除之前的轮询
      this.stopOrderPolling();
      
      // 使用封装的轮询工具
      this.orderPollingController = createOrderPolling({
        orderNo: orderNo,
        server: this.$Server,
        onSuccess: () => {
        },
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
    sellNumAll() {
      const maxQuantity = this.orderInfo.ablePositionValue;
      const currentQuantity = this.sellform.numbers;
      
      // 如果当前数量已经等于最大数量
      if (currentQuantity && Number(currentQuantity) === Number(maxQuantity)) {
        this.$message({
          message: this.$t('future.已经是最大数量'),
          type: 'info',
          customClass: 'high-z-index'
        });
        return;
      }
      
    
        // 没有数值，直接设置
        this.sellform.numbers = maxQuantity;
     
    },
    // 参考H5版本改进的强平价格计算函数
    calculateLiquidationPriceWithAddMargin(
      direction,
      avgPrice,
      takeFee,
      maintenanceCoefficient,
      positionValue,
      positionMargin,
      addMargin = 0,
      scale = 2
    ) {
      // 输入参数验证和转换
      const avgPriceBN = this.safeNumber(avgPrice);
      const takeFeeBN = this.safeNumber(takeFee);
      const maintenanceCoeffBN = this.safeNumber(maintenanceCoefficient);
      const positionValueBN = this.safeNumber(positionValue);
      const positionMarginBN = this.safeNumber(positionMargin);
      const addMarginBN = this.safeNumber(addMargin);

      // 防止除零错误和无效输入
      if (positionValueBN === 0 || avgPriceBN === 0 || avgPriceBN < 0) {
        return 0;
      }

      // 计算仓位保证金比率 = 仓位保证金 / 仓位价值
      const positionMarginRatio = positionMarginBN / positionValueBN;

      // 计算追加保证金比率 = 追加保证金 / 仓位价值
      const addMarginRatio = addMarginBN / positionValueBN;

      let liquidationPrice;

      // 判断是否为多仓（兼容不同的方向表示方式）
      const isLong = direction === 'long' || direction === 'LONG' || direction === '开多';

      if (isLong) {
        // 多仓强平价格公式
        const factor = 1 + takeFeeBN + maintenanceCoeffBN - positionMarginRatio - addMarginRatio;
        liquidationPrice = avgPriceBN * factor;
      } else {
        // 空仓强平价格公式
        const factor = 1 - takeFeeBN - maintenanceCoeffBN + positionMarginRatio + addMarginRatio;
        liquidationPrice = avgPriceBN * factor;
      }

      // 检查计算结果的有效性 - 只检查是否为有限数，允许负数显示
      if (!isFinite(liquidationPrice)) {
        return 0;
      }

      // 按指定精度处理结果
      return this.formatPriceWithPrecision(liquidationPrice, scale);
    },

    // 安全的数字转换函数
    safeNumber(value) {
      const num = Number(value);
      return (!isNaN(num) && isFinite(num)) ? num : 0;
    },

    // 价格精度格式化函数
    formatPriceWithPrecision(value, scale) {
      if (!value || !isFinite(value)) {
        return 0;
      }
      
      // 使用toFixed确保精度，然后转换为数字避免字符串问题
      // const fixed = Number(value.toFixed(scale));     
      const fixed = this.truncate(value,scale);      
      return fixed;
    },
   truncate(num, decimals) {      
      const factor = 10 ** decimals;
      return Math.trunc(num * factor) / factor;
    },
    // 完全按照的formatNumber函数逻辑实现
    formatNumber(value, options = {}) {
      const {
        decimalPlaces = 8,
        thousandsSeparator = false,
        separator = ",",
        decimalSeparator = ".",
        stripTrailingZeros = true,
        minimumFractionDigits = 0,
        showSign = false,
      } = options;

      const numValue = Number(value);

      // 处理无效数字
      if (!isFinite(numValue)) {
        return "0";
      }

      // 设置小数位数
      let formatted = numValue.toFixed(decimalPlaces);

      // 去除尾随零
      if (stripTrailingZeros) {
        formatted = parseFloat(formatted).toString();
      }

      // 确保最小小数位数
      if (minimumFractionDigits > 0) {
        const parts = formatted.split(".");
        const decimals = parts[1] || "";
        if (decimals.length < minimumFractionDigits) {
          parts[1] = decimals.padEnd(minimumFractionDigits, "0");
          formatted = parts.join(".");
        }
      }

      // 添加千分位分隔符
      if (thousandsSeparator) {
        const parts = formatted.split(".");
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, separator);
        formatted = parts.join(decimalSeparator);
      } else if (decimalSeparator !== ".") {
        formatted = formatted.replace(".", decimalSeparator);
      }

      // 添加正负号
      if (showSign && numValue > 0) {
        // formatted = "+" + formatted; // 注释掉，保持一致
        formatted = formatted;
      }

      return formatted;
    },
    // 参考H5版本改进的余额显示格式化
    formatBalanceDisplay(value) {
      const numValue = this.safeNumber(value);
      
      if (numValue === 0) {
        return "0.00";
      }

      // 使用改进的formatNumber函数
      return this.formatNumber(numValue, {
        decimalPlaces: 2,
        stripTrailingZeros: false, // 保持2位小数
        minimumFractionDigits: 2
      });
    },

    // 参考H5版本的通用数字格式化函数（简化版）
    formatDisplayNumber(value, options = {}) {
      const {
        decimalPlaces = 2,
        stripTrailingZeros = true,
        minimumValue = 0.01 // 最小显示值
      } = options;
      
      const numValue = this.safeNumber(value);
      
      if (numValue === 0) {
        return "0.00";
      }
      
      // 如果值太小，显示为 < 最小值
      if (Math.abs(numValue) < minimumValue && numValue !== 0) {
        return `< ${minimumValue}`;
      }
      
      if (stripTrailingZeros) {
        // 去除尾随零但保持至少2位小数
        const formatted = numValue.toFixed(decimalPlaces);
        return parseFloat(formatted).toFixed(2);
      } else {
        return numValue.toFixed(decimalPlaces);
      }
    },
    formatFiatNumber(value) {
      if (value && Number(value) != 0) {
        var numValue = Number(value);
        // 向下保留两位
        // var filNUmber = Math.floor(numValue * 100) / 100
        //解决小数计算 78.1 *100 =7809的问题

        var filNUmber =
          Math.floor(computeFloatNum.multiply(numValue, 100)) / 100;
        // var filNUmber = Math.floor(computeFloatNum.multiply(numValue, Math.pow(10,floatLength))) / Math.pow(10,floatLength)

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
    formatNum(row, type, addNum) {
      // type 0：未实现盈亏 1:收益率 2:预估强平价
      // 数据验证
      if (!row || (!addNum && addNum !== 0)) {
        return 0;
      }
      
      // 实际杠杆 = 仓位价值/(初始保证金+追加保证金)
      // 收益率计算
      // 未实现盈亏=多空系数*(最新价格-开仓均价) * 仓位价值/开仓均价
      // 收益率=未实现盈亏/仓位保证金
      // 强平价格公式（多）=持仓均价*（1+taker手续费率+维持保证金率-仓位保证金/仓位价值）
      // 强平价格公式（空）=持仓均价*(1-taker手续费率-维持保证金率+仓位保证金/仓位价值)

      let a = Number(row.takerFee) || 0.0006; // taker手续费率，默认0.06%
      let b = Number(row.maintenanceCoefficient) || 0.005; //维持系数，默认0.5%
      let c = Number(row.avgPrice); //开仓均价
      let d = Number(row.markPrice) || Number(row.indexPrice) || c; //最新价格，回退到指数价格或开仓价
      let e = Number(row.positionValue); //仓位价值
      let addNumValue = Number(addNum); //确保追加保证金也是数字类型
      
      // 验证关键参数
      if (!c || !e || c <= 0 || e <= 0) {
        return 0;
      }
      
      let f = row.addNum
        ? computeFloatNum.add(Number(row.positionNum), Number(row.addNum))
        : Number(row.positionNum); //当前仓位保证金
      let fn = null; //调整后的仓位保证金
      
      if (this.setPositonform.type == 1) {
        // 减少保证金
        fn = addNumValue ? computeFloatNum.subtract(f, addNumValue) : f;
      } else {
        // 增加保证金
        fn = addNumValue ? computeFloatNum.add(f, addNumValue) : f;
      }
      
      // 确保调整后的保证金不为负数或零
      if (fn <= 0) {
        return 0;
      }
      // 修复未实现盈亏计算：多空系数 * (最新价格 - 开仓均价) * 仓位价值 / 开仓均价
      let longShortCoeff = row.side == "LONG" ? 1 : -1; // 多空系数
      let g = (longShortCoeff * (d - c) * e) / c; //未实现盈亏
      let h = e / fn; //实际杠杆
      let i = e * b;
      let num = g / f;
      if (type == 0) {
        num = g;
      } else if (type == 1) {
        num = g / f;
      } else {
        // 预估强平价格计算 - 使用正确的公式
        let positionMarginRatio = f / e; // 仓位保证金 / 仓位价值
        let addMarginRatio = addNumValue / e; // 追加保证金 / 仓位价值
        
        // 强平价格计算参数验证
        if (isNaN(positionMarginRatio) || isNaN(addMarginRatio)) {
          return 0;
        }
        
        if (row.side == "LONG") {
          // 多仓：强平价格 = 持仓均价 × (1 + taker手续费率 + 维持保证金率 - 仓位保证金/仓位价值 - 追加保证金/仓位价值)
          if (this.setPositonform.type == 1) {
            // 减少保证金：追加保证金为负值
            num = c * (1 + a + b - positionMarginRatio + addMarginRatio);
          } else {
            // 增加保证金：追加保证金为正值
            num = c * (1 + a + b - positionMarginRatio - addMarginRatio);
          }
        } else {
          // 空仓：强平价格 = 持仓均价 × (1 - taker手续费率 - 维持保证金率 + 仓位保证金/仓位价值 + 追加保证金/仓位价值)
          if (this.setPositonform.type == 1) {
            // 减少保证金：追加保证金为负值
            num = c * (1 - a - b + positionMarginRatio - addMarginRatio);
          } else {
            // 增加保证金：追加保证金为正值
            num = c * (1 - a - b + positionMarginRatio + addMarginRatio);
          }
        }
      }
      // 根据类型使用统一的formatNumber函数
      if (type == 2) {
        // 预估强平价格：完全按照的配置
        const priceScale = row.priceScale || 2;
        console.log('formatNum type=2, num:', num, 'priceScale:', priceScale);
        const formatted = this.formatNumber(num, {
          decimalPlaces: priceScale,
          stripTrailingZeros: false,  // 保持一致：不去除尾随零
          minimumFractionDigits: 2    // 保持一致：最少2位小数
        });
        console.log('formatNum type=2 result:', formatted);
        return parseFloat(formatted);
      } else {
        // 其他类型：保持2位小数
        const formatted = this.formatNumber(num, {
          decimalPlaces: 2,
          stripTrailingZeros: false,
          minimumFractionDigits: 2
        });
        return parseFloat(formatted);
      }
    },
    // 参考H5版本改进的调整保证金计算函数
    addPostion(val) {
      // 检查必要的计算参数
      if (!this.orderInfo || !this.orderInfo.avgPrice || !this.orderInfo.positionValue) {
        this.addPostionNumber = "--";
        return;
      }
      
      try {
        const margin = this.safeNumber(val);
        
        // 获取计算所需参数
        const {
          side = 'LONG',
          avgPrice = 0,
          takerFee = 0.0006, // 默认手续费率 0.06%
          maintenanceCoefficient = 0.005, // 默认维持保证金率 0.5%
          positionValue = 0,
          positionNum = 0, // 仓位保证金
          priceScale = 2
        } = this.orderInfo;
        
        // 参数有效性检查
        if (!avgPrice || !positionValue) {
          this.addPostionNumber = "--";
          return;
        }
        
        // 根据当前操作类型确定保证金变化方向
        const addMargin = this.setPositonform.type === 0 ? margin : -margin;
        
        // 验证减少保证金的合理性
        if (this.setPositonform.type === 1 && margin > 0) {
          const maxReducible = this.safeNumber(this.orderInfo.addNum || 0);
          if (margin > maxReducible) {
            this.addPostionNumber = "--";
            return;
          }
        }
        
        // 调用改进的强平价格计算函数
        const liquidationPrice = this.calculateLiquidationPriceWithAddMargin(
          side,
          avgPrice,
          takerFee,
          maintenanceCoefficient,
          positionValue,
          Number(positionNum) + Number(this.orderInfo.addNum),
          addMargin,
          priceScale
        );
        
        // 检查计算结果有效性 - 允许负数显示，只排除0和非数字
        if (liquidationPrice === 0 || liquidationPrice === null || liquidationPrice === undefined || !isFinite(liquidationPrice)) {
          this.addPostionNumber = "--";
          return;
        }
        
        // 参考H5版本的格式化逻辑
        // this.addPostionNumber = this.formatLiquidationPrice(liquidationPrice);
        this.addPostionNumber = liquidationPrice;
        
      } catch (error) {
        console.error('计算强平价格失败:', error);
        this.addPostionNumber = "--";
      }
    },

    // 参考H5版本的强平价格格式化函数
    formatLiquidationPrice(price) {
      if (!isFinite(price)) {
        return "--";
      }
      
      // H5版本要求：始终显示两位小数，第二位小数总是0
      // 先取整到第一位小数，然后格式化为两位小数
      const roundedToOneDec = Math.round(price * 10) / 10;
      return roundedToOneDec.toFixed(1) + '0';
    },
    changeTabs(val) {
      // 增加减少保证金切换
      this.setPositonform.type = val;
      this.setPositonform.addOrSubMargin = null;
      // 切换标签时显示当前强平价格（H5版本：输入框无值时等于强平价格）
      this.addPostionNumber = (this.orderInfo && this.orderInfo.liquidationPrice) || "--";
    },
    calculation(orderInfo, val, percent) {
      if (!val) return "--";
      let type = orderInfo.side; //多空类型
      let open = orderInfo.tradePrice; //开仓价
      let close = val ? val : 0; //平仓价
      let allprice = orderInfo.positionValue; //仓位价值
      let number = 0;
      let positionNum = orderInfo.addNum
        ? computeFloatNum.add(orderInfo.positionNum, orderInfo.addNum)
        : orderInfo.positionNum; //保证金
      // 收益率计算
      // 多：预期收益 =（平仓价-开仓价）* 仓位价值/开仓价
      // 空：预期收益 =（开仓价-平仓价）* 仓位价值/开仓价
      // 预期收益率= 预期收益/保证金
      if (type == "LONG") {
        number = ((close - open) * allprice) / open;
      }
      if (type == "SHORT") {
        number = ((open - close) * allprice) / open;
      }
      number = parseFloat(number.toFixed(2));
      if (percent) {
        number = (number / positionNum) * 100;
        number = parseFloat(number.toFixed(2));
      }
      return number;
    },
    async sellAll() {
      //一键平仓
      let orderType = 0;
      if (this.orderListType == 0) {
        orderType = 0;
      } else {
        if (this.orderLenOther > 0) {
          orderType = 1;
        }
        if (this.orderLenLeader > 0) {
          orderType = 2;
        }
      }

      let params = {
        type: orderType //0全部1跟单
      };
      await this.$Server
        .post("/uswap/api/closeAllContract", params)
        .then(res => {
          if (res.data.code == 200) {
            this.$notify({
              title: "成功",
              message: "平仓成功",
              type: "success"
            });
            
            // 逻辑 - 一键平仓成功后立即重置持仓数据
            this.positionCount = 0;
            this.positionList = [];
            this.tableData = [];
            
            let _that = this;
            setTimeout(() => {
              _that.getList(this.isSingle);
              _that.$emit("submitCallback", "closeAll");
            }, 500);
          }
        });
    },
    addPriceChange(val) {
      this.addForm.unit =
        val // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
          .match(this.dtoReg)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
    },
    priceChange(val) {
      this.sellform.unit =
        val // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
          .match(this.dtoReg)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
    },
    addNumberChange(val) {
      this.addForm.numbers =
        val // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
          .match(this.amountReg)[0] || ""; // 第五步：使用数量专用的正则表达式，根据可用金额精度来限制小数位数
      
      // 检查是否超过最大可用数量
      this.checkInputLimit();
    },
    
    checkInputLimit() {
      const inputValue = Number(this.addForm.numbers);
      if (!inputValue) return;
      
      // 获取最大可用数量
      const maxAmount = Number(this.currentPlaceType.mount || 0);
      
      if (maxAmount > 0 && inputValue > maxAmount) {
        // 如果输入超过最大值，自动调整为最大值
        this.addForm.numbers = Number(maxAmount.toFixed(6));
      }
    },
    numberChange(val) {
      this.sellform.numbers =
        val // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
          .match(this.dtoReg)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
      if (Number(val) > this.orderInfo.ablePositionValue) {
        this.sellform.numbers = this.orderInfo.ablePositionValue;
      }
    },
    numberChangeTwo(value, name) {
      this.setform[name] =
        value // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全|| "";
          .match(this.dtoReg)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
    },
    // 参考H5版本改进的数量输入处理函数
    numberChangeThree(value, name, max) {
      // 输入格式化处理
      let formattedValue = String(value)
        .replace(/[^\d^\.]+/g, "") // 只保留数字和小数点
        .replace(/^0+(\d)/, "$1") // 去除前导零
        .replace(/^\./, "0."); // 自动补全开头的小数点
      
      // 使用正则匹配限制精度
      const match = formattedValue.match(this.dtoReg);
      if (match) {
        formattedValue = match[0];
      } else {
        formattedValue = "";
      }

      // 转换为数字进行验证
      const numValue = this.safeNumber(formattedValue);
      const maxValue = this.safeNumber(max);
      
      // 根据操作类型进行不同的验证
      if (this.setPositonform.type === 1) {
        // 减少保证金：不能超过可减少的最大值
        const maxReducible = this.safeNumber(this.orderInfo.addNum);
        if (numValue > maxReducible) {
          this.setPositonform[name] = maxReducible.toString();
        } else {
          this.setPositonform[name] = formattedValue;
        }
      } else {
        // 增加保证金：不能超过可用余额
        if (numValue > maxValue) {
          this.setPositonform[name] = maxValue.toString();
        } else {
          this.setPositonform[name] = formattedValue;
        }
      }
      
      // 实时计算并更新强平价格
      this.addPostion(this.setPositonform.addOrSubMargin);
    },
    submitCallback(row) {
      //table 按钮回调
      row.ablePositionValue = this.formatFiatNumber(row.ablePositionValue); //清除多余0
      this.orderInfo = row;

      if (row.submitType == "sellOrder") {
        this.isSell = true;
        this.$nextTick(() => {
          this.$refs.sellInput.focus();
        });
        this.sellType = "0";
        this.sellform = {
          unit: null, //交易价格
          close: 1, //0:开仓，1:平仓
          coin: row.countUnit, //下单币种
          compactType: row.side == "LONG" ? "SELL" : "BUY", //BUY|SELL
          couponId: row.couponId ? row.couponId : null, //体验金标识
          dealWay: this.sellType == "0" ? "MARKET" : "LIMIT", //MARKET（市）|LIMIT（限）
          fromOrderNo: row.orderNo, //来源订单(针对平仓订单)
          mul: row.mul, //杠杆倍数
          numbers: String(row.ablePositionValue), //仓位价值
          stopLoss: row.stopLoss, //止损价
          stopProfit: row.stopProfit, //止盈价
          symbols: row.symbol, //交易对
          tradeType: row.tradeType //1:全仓 2：逐仓
        };
      }
      if (row.submitType == "setOrder") {
        this.isSetOrder = true;
        this.setform = {
          from: 1, //来源订单(仓位：1，订单：2)
          orderNo: row.orderNo, //来源订单(针对平仓订单)
          stopLoss: row.stopLoss ? row.stopLoss : null, //止损价
          stopProfit: row.stopProfit ? row.stopProfit : null //止盈价
        };
        this.stoplossType2 = 0;
        this.stoplossType = 0;
        this.processBar = 0;
        this.processBar2 = 0;
      }
      if (row.submitType == "setPostionOrder") {
        this.orderInfo = row;
        this.isSetPosition = true;
        this.setPositonform = {
          orderNo: row.orderNo, //来源订单(针对平仓订单)
          type: 0,
          addOrSubMargin: null
        };
        // H5版本：弹窗打开时，输入框无值时显示当前强平价格
        this.addPostionNumber = (row && row.liquidationPrice) || "--";
      }
      if (row.submitType == "addOrder") {
        this.isAddOrderOpen = true;
        this.addForm.addPositionNo = row.orderNo;
        this.addType = "0";
        this.addForm.addType = 1;
        this.addForm.numbers = null;
        this.addForm.unit = null;
        
        // 使用当前选择的下单类型，而不是原始的下单类型
        this.addForm.originalPlaceType = this.currentPlaceType.placeType;
      }
      if (row.submitType == "showAdlDialog") {
        // console.log(row,'showAdlDialog');
        this.showAdlDialog = true;
      }
    },
    closeAdlDialog() {
      this.showAdlDialog = false;
    },
    async addSubmit(submitForm) {
      // 验证表单
      this.$refs[submitForm].validate(async (valid) => {
        if (!valid) {
          return false;
        }
        
        this.loading = true;
        let params = {
        // 核心业务参数
        compactType: "BUY",
        symbols: this.orderInfo.symbol,
        numbers: this.addForm.numbers ? Number(this.addForm.numbers) : null, // 转换为数字类型
        dealWay: this.addType == 0 ? "MARKET" : "LIMIT",
        
        // 订单相关参数
        addPositionNo: this.addForm.addPositionNo, // 加仓订单号
        fromOrderNo: this.orderInfo.orderNo, // 来源订单号 - 重要！
        addType: 1, // 加仓类型
        
        // 交易参数
        mul: Number(this.orderInfo.mul), // 修复：确保是数字类型
        placeType: this.currentPlaceType.placeType, // 使用当前选择的下单类型
        tradeType: this.orderInfo.tradeType,
        merge: this.orderInfo.merge,
        close: 0, // 修复：数字类型而非字符串
        coin: this.currentPlaceType.placeType == 2 ? this.orderInfo.countUnit : "USDT",
        
        // 价格相关参数
        unit: this.addForm.unit ? Number(this.addForm.unit) : null, // 确保数字类型
        
        // 可选参数设置默认值
        allIn: false, // 补充：设置为非全仓
        coinNum: null,
        couponId: null,
        stopLoss: null,
        stopProfit: null,
        
        // 其他可选参数
        amOrderNo: null,
        brandSource: null,
        followerOrderNo: null,
        orderSource: null,
        outTradeNo: null,
        traderMemberId: null
      };

      if(params.placeType == 2){
        params.coinNum = params.numbers;
      }
      if(params.placeType == 2 && (this.processBar == 100 || params.coinNum == this.getMaxAddAmount())){
        params.allIn = true;
      }

      await this.$Server
        .post("/uswap/api/contractByAsync", params)
        .then(res => {
          if (res.data.code == 200) {
            // 获取订单号
            const orderNo = res.data.data;
            
            this.$notify({
              title: this.$t("future.orderRequestSubmitted"),
              type: "success"
            });
            
            // 如果有订单号，开始轮询订单状态
            if (orderNo) {
              this.startOrderPolling(orderNo);
            } 
            // 重置表单
            this.loading = false;
            this.isAddOrderOpen = false;
            
            // 逻辑 - 交易操作后立即更新持仓数据
            this.$nextTick(() => {
              this.getList(this.isSingle);
            });
            this.$emit("submitCallback");
          } else {
            this.isAddOrderOpen = false;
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
      });
    },
    sellSubmit(submitForm) {
      //平仓
      this.$refs[submitForm].validate(valid => {
        if (valid) {
          this.loading = true;
          this.$Server.post("/uswap/api/contractByAsync", this.sellform).then(res => {
            if (res.data.code == 200) {
              // 获取订单号
              const orderNo = res.data.data;
              
              this.$notify({
                title: this.$t("future.orderRequestSubmitted"),
                type: "success"
              });
              
              // 如果有订单号，开始轮询订单状态
              if (orderNo) {
                this.startOrderPolling(orderNo);
              } 
              // 没有订单号，直接处理成功
              this.isSell = false;
              this.loading = false;
              this.getList(this.isSingle);
              this.$emit("submitCallback", { sellType: this.sellType });
            } else {
              this.$notify.error({
                title: this.$t("future.错误"),
                message: res.data.message
              });
              this.loading = false;
            }
          });
        } else {
          // console.log("error submit!!");
          return false;
        }
      });
    },
    setSubmit(submitForm) {
      //止盈止损
      this.$refs[submitForm].validate(valid => {
        if (valid) {
          this.loading = true;
          let params = this.removeEmptyValues(this.setform);
          this.$Server.post("/uswap/api/pl", params).then(res => {
            if (res.data.code == 200) {
            this.isSetOrder = false;
            this.loading = false;
            this.$notify({
              title: this.$t("future.成功"),
              message: this.$t("future.设置成功"),
              type: "success"
            });
            
            // 逻辑 - 交易操作后立即更新持仓数据
            this.getList(this.isSingle);
            } else {
              this.$notify.error({
                title: this.$t("future.错误"),
                message: res.data.message
              });
              this.loading = false;
            }
          });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    // 参考H5版本改进的调整保证金提交函数
    setPositionSubmit(submitForm) {
      this.$refs[submitForm].validate(async (valid) => {
        if (!valid) {
          return false;
        }

        // 提交前最后一次验证
        const margin = this.safeNumber(this.setPositonform.addOrSubMargin);
        if (margin <= 0) {
          this.$notify.error({
            title: this.$t("future.错误"),
            message: this.$t("future.数量不能为空")
          });
          return;
        }

        // 验证减少保证金的限制
        if (this.setPositonform.type === 1) {
          const maxReducible = this.safeNumber(this.orderInfo.addNum || 0);
          if (margin > maxReducible) {
            this.$notify.error({
              title: this.$t("future.错误"),
              message: this.$t("future.ExceedsMaximumReduction") || "超出最大可减少数量"
            });
            return;
          }
        }

        // 验证增加保证金的限制（检查可用余额）
        if (this.setPositonform.type === 0) {
          const availableBalance = this.safeNumber((this.assetsInfo && this.assetsInfo.balance) || 0);
          if (margin > availableBalance) {
            this.$notify.error({
              title: this.$t("future.错误"),
              message: this.$t("future.ExceedsMaximumIncrease") || "超出最大可增加数量"
            });
            return;
          }
        }

        this.loading = true;
        
        try {
          const res = await this.$Server.post("/uswap/api/addOrSubMargin", this.setPositonform);
          
          if (res.data.code === 200) {
            this.isSetPosition = false;
            this.loading = false;
            
            // 显示成功消息
            this.$notify({
              title: this.$t("future.成功"),
              message: this.$t("future.设置成功"),
              type: "success"
            });
            
            // 重置预估价格显示
            this.addPostionNumber = "--";
            
            // 更新持仓数据
            this.getList(this.isSingle);
            this.$emit("submitCallback", {
              type: this.setPositonform.type === 0 ? 'add' : 'reduce',
              amount: margin
            });
            
          } else {
            this.$notify.error({
              title: this.$t("future.错误"),
              message: res.data.message || res.data.error || "操作失败"
            });
            this.loading = false;
          }
        } catch (error) {
          console.error('调整保证金请求失败:', error);
          this.$notify.error({
            title: this.$t("future.错误"),
            message: "网络错误，请稍后重试"
          });
          this.loading = false;
        }
      });
    },
    // 逻辑 - 简化版：保持原有逻辑，添加核心功能
    async getList(isSingle) {
      let params = {};
      if (isSingle == true) {
        params = {
          symbol: this.symbol
        };
      } else {
        params = {};
      }
      
      await this.$Server
        .get("/uswap/api/currentPosition", params)
        .then(res => {
          this.tableloading = false;
          let result = res.data.data;
          this.tableData = result;
          
          // 逻辑 - 核心功能：持仓数量管理
          this.lastPositionCount = this.positionCount;
          this.positionList = result || [];
          this.positionCount = result ? result.length : 0;
          
          // 数据分类处理（保持原有逻辑）
          let lev1 = [];
          let lev2 = [];
          let lev3 = [];
          result.map(item => {
            if (item.type == 0) {
              lev1.push(item);
            }
            if (item.type == 1) {
              lev2.push(item);
            }
            if (item.type == 2) {
              lev3.push(item);
            }
          });
          this.dataLenInit(result);
          
          // 逻辑 - 核心功能：向父组件发送持仓数据变化
          this.$emit('positionCountChange', {
            count: this.positionCount,
            hasPositions: this.positionCount > 0,
            positionList: this.positionList,
            oldCount: this.lastPositionCount,
            newCount: this.positionCount
          });
          
          // 简化日志：只在数量变化时输出
          if (this.lastPositionCount !== this.positionCount) {
            console.log(`📊 仓位数量变化: ${this.lastPositionCount} → ${this.positionCount}`);
          }
        })
        .catch(res => {
          this.tableloading = false;
          // 逻辑 - 简化错误处理
          console.error('获取仓位数据失败:', res);
          
          // 重置数据并通知父组件
          this.positionCount = 0;
          this.positionList = [];
          this.$emit('positionCountChange', {
            count: 0,
            hasPositions: false,
            positionList: [],
            error: '获取仓位数据失败'
          });
        });
    },
    dataLenInit(data) {
      let lev1 = [];
      let lev2 = [];
      let lev3 = [];
      data.map(item => {
        if (item.type == 0) {
          lev1.push(item);
        }
        if (item.type == 1) {
          lev2.push(item);
        }
        if (item.type == 2) {
          lev3.push(item);
        }
      });
      let lev1len = lev1.length;
      let lev2len = lev2.length;
      let lev3len = lev3.length;

      // console.log('仓位数量：',lev1len)
      // console.log('跟单数量：',lev2len)
      // console.log('带单数量：',lev3len)
      this.$store.commit("user/setOrderLen", lev1len);
      this.$store.commit("user/setOrderLenOther", lev2len);
      this.$store.commit("user/setOrderLenLeader", lev3len);
      this.orderLenOther = lev2len;
      this.orderLenLeader = lev3len;
    },
    removeEmptyValues(obj) {
      for (const key in obj) {
        if (obj[key] === null || obj[key] === undefined || obj[key] === 0) {
          delete obj[key];
        } else if (
          typeof obj[key] === "object" &&
          Object.keys(obj[key]).length === 0
        ) {
          delete obj[key];
        }
      }
      return obj;
    }
  },
  watch: {
    isSingle: function(n) {
      this.getList(n);
      console.log(n);
    },
    isSellAll: function(n) {
      if (n == true) {
        this.sellAll();
      }
    },
    socketTableData: {
      handler: function(n, o) {
        if (n.channel == "position") {
          this.tableData = n.data;
        }
      },
      deep: true
    },
    orderListType: function(n) {
      this.tableloading = true;
    },
    language: {
      handler(val) {
        const lang = val.toLowerCase();
        // 语言宽度映射表
        const widthMap = {
          'zh-cn': 280,
          'zh-tw': 280,
          'pt-br': 550,
          'tr-tr': 550,
          'de-de': 550,
          'es-mx': 520,
          'es-es': 450,
          'ja-jp': 400,
          'fr-fr': 700,
        };
        // 默认宽度
        const defaultWidth = 350;
        // 设置固定方向（阿拉伯语为左固定）
        this.tableColumn[this.tableColumn.length - 1].fixed = lang === 'ar-ae' ? 'left' : 'right';
        // 设置列宽
        this.tableColumn[this.tableColumn.length - 1].width = widthMap[lang] || defaultWidth;
      },
      immediate: true
    }
  },
  beforeDestroy() {
    this.stopPolling();
    // 组件销毁时清除订单轮询定时器
    this.stopOrderPolling();
  }
};
</script>
<style lang="less" scoped>
.form-box {
  .el-form-item {
    position: relative;
  }
  /deep/.el-form-item__label {
    width: 100%;
    position: relative;
    z-index: 9;
    padding-right: 0;
    text-align: left;
    
  }
  /deep/.el-form-item__label div {
    display: flex;
    justify-content: space-between;
    text-align: left;
    font-size: 12px;
  }
}

.sellType-con {
  display: inline-flex;
  width: 100%;
  // background-color: var(--background-input);

  .noborder {
    margin-right: 12px;
    cursor: pointer;
    background: var(--background-input);
    padding: 0 12px;
    border-radius: 20px;
    border: 1px solid var(--background-input) !important;
  }
  .el-form-item {
    flex: 1;
    margin-bottom: 0 !important;
  }
}
.el-popper {
  margin-top: 5px;
}
.el-popper /deep/.popper__arrow {
  display: none;
}
.order-info {
  .vue-slider {
    margin-bottom: 20px;
    margin-top: 10px;
  }
  
  /deep/ .vue-slider-rail {
    background-color: var(--slider-background-color) !important;
  }
  
  // /deep/ .vue-slider-process {
  //   background-color: var(--primary-color) !important;
  // }
  /deep/ .vue-slider-marks{
    background-color: transparent !important;
  }
  /deep/ .vue-slider-mark-step{
    background-color: var(--slider-background-color) !important;
    border: 2px solid var(--slider-background-color) !important;
  }
  /deep/ .vue-slider-mark-step.vue-slider-mark-step-active{
    background-color: var(--primary-color) !important;
    border: 2px solid transparent !important;
  }
  /deep/ .vue-slider-mark-label{
    color: var(--font-default-color) !important;
    font-size: 10px !important;
    margin-top: -1px !important;
  }
  /deep/ .vue-slider-dot-handle {
    background-color: var(--primary-color) !important;
    border: 2px solid var(--primary-color) !important;
  }
  /deep/.vue-slider-dot-tooltip-inner {
    height: 22px;
    line-height: 22px;
  }
  .coin-unit {
    position: absolute;
    right: 60px;
    top: 65%;
    transform: translateY(-40%);
    color: var(--font-default-color);
    font-size: 14px;
    pointer-events: none;
  }
  .btn-all {
    position: absolute;
    right: 10px;
    color: var(--font-primary-color);
    cursor: pointer;
  }
  .percent {
    font-size: 12px;
    line-height: 16px;
    padding-top: 12px;
    color: var(--font-default-color);
  }
  .add-tips {
    font-size: 12px;
    line-height: 16px;
    padding-top: 8px;
    color: var(--font-default-color);
    text-align: center;
    
    b {
      color: var(--font-dark-black);
    }
  }
  .form-label-with-tips {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    
    .add-tips-inline {
      font-size: 12px;
      color: var(--font-default-color);
      font-weight: normal;
      
      b {
        color: var(--font-dark-black);
      }
    }
  }
  .up {
    color: var(--up-color);
  }
  .down {
    color: var(--down-color);
  }
 
  .name {
    font-size: 14px;
    margin-bottom: 16px;
    display: inline-flex;
    align-items: center;
    line-height: 16px;
    b{
      color: var(--font-white);
    }
    i {
      display: inline-block;
      min-width: 12px;
      padding: 0 2px;
      height: 16px;
      line-height: 16px;
      margin-right: 8px;
      font-size: 10px;
      font-style: normal;
      text-align: center;
      border-radius: 2px;
      position: relative;
      top: -1px;
      &.down {
        color: var(--down-color);
        background: var(--down-bg-color-12);
      }
      &.up {
        color: var(--up-color);
        background: var(--up-bg-color-12);
      }
    }
    span {
      display: inline-block;
      background-color: var(--background-input-dark);
      color: var(--font-default-color);
      padding: 0 4px;
      line-height: 16px;
      height: 16px;
      margin-left: 4px;
      font-size: 10px;
      border-radius: 2px;
      &.fee {
        color: var(--warning-color);
        background: var(--warning-background);
        font {
          display: inline-block;
          transform: scale(0.9);
        }
      }
    }
  }
  .price {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    b {
      font-size: 12px;
      line-height: 18px;
    }
    .price-view:last-child {
      text-align: right;
    }
    .price-view div {
      color: var(--font-default-color);
      font-size: 12px;
      line-height: 16px;
      margin-bottom: 4px;
    }
    .price-view b{
      color: var(--font-white);
    }
  }
  /deep/.el-form-item__label {
    line-height: 20px;
    margin-bottom: 8px;
    color: var(--font-dark-black);
    font-weight: 500;
    .downType{
      .noborder {
        display: inline-block;
      }
    }
  }
  .el-form-item {
    margin-bottom: 16px;
  }
  
}
/deep/.el-form-item__content{
  .el-input__inner{
    background: var(--background-input) !important;
    border: 1px solid var(--background-input) !important;
    color: var(--font-white);
    border-radius: 20px;
  }
  .el-input__suffix {
    right: 15px !important; // 默认是10px，增加到15px让suffix往左移动
  }
  .el-input__suffix-inner {
    color: var(--font-default-color) !important;
  }
} 

.order-tabs {
  margin-bottom: 16px;
  span {
    margin-right: 24px;
    font-size: 16px;
    font-weight: 500;
    color: var(--font-default-color);
    cursor: pointer;
    &.active {
      color: var(--font-dark-black);
    }
  }
}
.order-position-intro {
  font-size: 14px;
  .intro-view {
    display: flex;
    justify-content: space-between;
    color: var(--font-default-color);
    line-height: 20px;
    margin-bottom: 12px;
    b {
      color: var(--font-dark-black);
    }
  }
}
.fa-style {
  .order-info .name i.down {
    margin-left: 8px;
    margin-right: 0;
  }
  .order-info .name span {
    margin-left: 5px;
    margin-right: 0;
  }
  .el-icon--right {
    margin-left: 0;
    margin-right: 5px;
  }
  .el-input /deep/.el-input__inner {
    padding-left: 30px;
    padding-right: 10px;
  }
  .el-input /deep/.el-input__suffix {
    right: auto;
    left: 10px;
  }
  .order-info .btn-all {
    right: auto;
    left: 10px;
  }
  .order-info .coin-unit {
    right: auto;
    left: 60px;
  }

  /deep/.el-form-item.is-required:not(.is-no-asterisk)
    .el-form-item__label-wrap
    > .el-form-item__label:before,
  /deep/.el-form-item.is-required:not(.is-no-asterisk)
    > .el-form-item__label:before {
    margin-left: 4px;
    margin-right: auto;
  }
}

/* 高层级提示框样式 */
/deep/ .high-z-index {
  z-index: 99999 !important;
}
/deep/ .high-z-index .el-message-box {
  z-index: 99999 !important;
}
/deep/ .high-z-index .el-overlay {
  z-index: 99998 !important;
}

/* ADL弹窗样式 */
.adl-dialog-content {
  padding: 20px 0;
  
  p {
    margin: 0;
    font-size: 14px;
    line-height: 1.6;
    color: var(--font-white);
  }
}
</style>
