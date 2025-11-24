<template>
  <div class="table-inner">
    <el-table
      :data="tableDataInit"
      ref="orderTable"
      v-loading="loading"
      :height="height"
      v-el-table-infinite-scroll="loadTable"
      :infinite-scroll-distance="10"
      :infinite-scroll-disabled="scrollDisabled"
      @row-click="handleRowClick"
    >
      <el-table-column
        v-for="(column, index) in tableColumn"
        :key="index"
        :prop="column.prop"
        :width="column.width"
        :align="column.align"
        :fixed="column.fixed"
        :label="column.label"
      >
        <template slot-scope="scope">
          <div v-if="column.prop == 'action'" class="actions">
            <el-button
              @click.native.prevent="addOrder(scope.row)"
              type="primary"
              v-if="column.type == '0'"
            >
              {{ $t("future.加仓") }}
            </el-button>
            <el-button
              @click.native.prevent="setOrder(scope.row)"
              type="primary"
            >
              {{ $t("future.TPSL") }}
            </el-button>
            <el-button
              v-if="column.type == '0'"
              @click.native.prevent="sellOrder(scope.row)"
              type="primary"
            >
              {{ $t("future.平仓") }}
            </el-button>
            <el-button
              v-else
              @click.native.prevent="channelOrder(scope.row)"
              type="primary"
            >
              {{ $t("future.撤单") }}
            </el-button>
            <el-button
              v-if="scope.row.couponId <= 0 && !scope.row.dealWay"
              @click.native.prevent="oneClickBackhand(scope.row)"
              type="primary"
            >
              {{ $t("future.reverse") }}
            </el-button>
          </div>
          <div v-else-if="column.prop == 'dealWay'">
            {{ scope.row | dealWayFormat(te) }}
            {{
              scope.row.orderType == 1
                ? " | " + $t("future.Copy")
                : scope.row.orderType == 2
                ? " | " + $t("future.Leader")
                : ""
            }}
          </div>
          <div
            v-else-if="column.prop == 'symbol'"
            :class="
              scope.row.side == 'LONG'
                ? 'name-box up'
                : scope.row.compactType == 'BUY'
                ? 'name-box up'
                : 'name-box down'
            "
          >
            <div class="name">
              <span>{{ scope.row.symbol }}</span>
              <span
                :class="
                  scope.row.side == 'LONG'
                    ? 'upordown up'
                    : scope.row.compactType == 'BUY'
                    ? 'upordown up'
                    : 'upordown down'
                "
              >
                <font v-if="orderListType == 2 || orderListType == 3">
                  {{
                    scope.row.close == "0" && scope.row.compactType == "BUY"
                      ? $t("future.开多")
                      : scope.row.close == "1" && scope.row.compactType == "BUY"
                      ? $t("future.平空")
                      : scope.row.close == "0" &&
                        scope.row.compactType == "SELL"
                      ? $t("future.开空")
                      : scope.row.close == "1" &&
                        scope.row.compactType == "SELL"
                      ? $t("future.平多")
                      : ""
                  }}
                </font>
                <font v-else-if="orderListType == 4">
                  {{ initMarket(scope.row) }}
                </font>
                <font v-else>{{
                  scope.row.side == "LONG"
                    ? $t("future.多")
                    : scope.row.compactType == "BUY"
                    ? $t("future.多")
                    : $t("future.空")
                }}</font>
              </span>
              <span class="fee" v-if="scope.row.couponId"
                ><font>{{ $t("future.体验金") }}</font></span
              >
              <span
                v-if="scope.row.type == 1 || scope.row.type == 2"
                class="fllow"
              >
                <font>{{
                  scope.row.type == 1 ? $t("future.Copy") : $t("future.Leader")
                }}</font>
              </span>
            </div>
            <div class="type">
              {{
                scope.row.tradeType == "1"
                  ? $t("future.全仓")
                  : $t("future.逐仓")
              }}
              <!-- {{ scope.row.merge == 0 ? $t("future.分仓") : $t("future.合仓")
              }} -->
           
              
              
              <span
                ><font>{{ scope.row.mul }}x</font></span
              >{{ column.type }}
              <div class="adl-level" v-if="column.type == '0'" @click="showAdlDialog(scope.row)">
                <i
                  v-for="(item, index) in 5"
                  :key="index"
                  :class="
                    initLevel(
                      formatNum(scope.row, 0),
                      formatNum(scope.row, 1),
                      index
                    )
                  "
                ></i>
              </div>
            </div>
          </div>

          <div
            v-else-if="
              column.prop == 'positionNum' &&
                scope.row.tradeType != 1 &&
                scope.row.couponId == ''
            "
            class="order-postion-view"
          >
            {{ Number(scope.row.positionNum) + Number(scope.row.addNum) }}
            <i class="el-icon-edit-outline" @click="setPosition(scope.row)"></i>
          </div>
          <div v-else-if="column.prop == 'ablePositionValue'">
            {{ scope.row.ablePositionValue | formatFiatNumber }}
            {{ scope.row.countUnit }}
          </div>
          <div v-else-if="column.prop == 'positionValue'">
            {{ scope.row.positionValue | formatFiatNumber }}
            {{ scope.row.countUnit }}
          </div>
          <div v-else-if="column.prop == 'delegationPrice'">
            {{ scope.row.dealWay === 'MARKET' ?$t("future.市价"): scope.row.delegationPrice }}
          </div>
          <div v-else-if="column.prop == 'positionNumRatio'">
            {{
              scope.row.tradeType == 1
                ? estimatePrice(scope.row, 1)
                : formatNum(scope.row, 3) + "%"
            }}
          </div>
          <div v-else-if="column.prop == 'liquidationPrice'">
            <!-- {{ formatNum(scope.row,2)}}{{ scope.row.priceUnit }} -->
            {{
              scope.row.tradeType == 2
                ? scope.row.liquidationPrice
                : estimatePrice(scope.row, 0)
            }}
          </div>
          <div
            v-else-if="column.prop == 'profit'"
            :class="formatNum(scope.row, 0) > 0 ? 'text up' : 'text down'"
          >
            <span
              :style="
                language == 'fa' ? 'direction:ltr;display:inline-block' : ''
              "
              >{{ formatNum(scope.row, 0) }}</span
            >
            {{ scope.row.countUnit }}
          </div>
          <div
            v-else-if="column.prop == 'profitRate'"
            :class="formatNum(scope.row, 1) > 0 ? 'text up' : 'text down'"
            :style="language == 'fa' ? 'direction:ltr' : ''"
          >
            {{ formatNum(scope.row, 1) + "%" }}
          </div>
          <div v-else-if="column.prop == 'stopProfit'" class="delSet-con">
            <!-- <span class="del-con-text"
              >{{ scope.row.stopProfit ? scope.row.stopProfit : "--" }}/{{
                scope.row.stopLoss ? scope.row.stopLoss : "--"
              }}</span
            >
            <span
              class="delSet"
              @click="delSet(scope.row)"
              v-if="scope.row.stopProfit || scope.row.stopLoss"
            ></span> -->
            <span class="del-con-text" v-if="scope.row.triggerList && scope.row.triggerList.length" @click.stop="showTriggerDialog(scope.row)">
              <i class="iconfont-new icon-poll-horizontal-square"></i>
            </span>
            <span v-else>--/--</span>
          </div>
          <div v-else-if="column.prop == 'status'">
            {{ scope.row.status | statusFormat(te) }}
          </div>
          <div v-else-if="column.prop == 'createTime'">
            {{ scope.row.createTime | ts }}
          </div>
          <div v-else>
            {{
              scope.row[scope.column.property]
                ? scope.row[scope.column.property]
                : "--"
            }}
            {{ scope.row.priceUnit }}
          </div>
        </template>
      </el-table-column>
      <!-- <template slot="empty">
      <span class="tableEmpty">no Data</span>
    </template> -->
    </el-table>
    <DialogF class="trigger-dialog" v-model="showTriggerList" v-if="showTriggerList" :width="384" @close="closeTriggerDialog">
        <template slot="header">
          {{ $t("future.TakeProfit") }}{{ $t("future.StopLoss") }}
          <span class="symbol-title">{{ currentTriggerItem.symbol }}</span>
        </template>
        <template slot="content">
          <el-table :data="currentTriggerList" style="width: 100%">
              <el-table-column prop="stopProfit" :label="$t('finance.t5')">
                <template slot-scope="scope">
                  <span>{{ scope.row.triggerType === 'TP' ? $t('future.TakeProfit') : $t('future.StopLoss') }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="triggerPrice" label="触发价格">
              </el-table-column>
              <el-table-column prop="amount" :label="$t('future.数量')">
              </el-table-column>
              <el-table-column :label="$t('future.操作')" align="center">
                <template slot-scope="scope">
                  <el-button @click="cancelTrigger(scope.row)" type="text" size="small">{{ $t('future.取消') }}</el-button>
                </template>
              </el-table-column>
        </el-table>
      </template>
    </DialogF>
  </div>
</template>
<script>
import { timestampToTimeByFormat } from "@/lib/utils/date.js";
// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";
// 加/减/乘/除 add/subtract/multiply/divide
import { mapGetters } from "vuex";
// 弹窗
import DialogF from "@/components/dialog/futures";
export default {
  name: "orderTable",
  props: {
    tableColumn: {
      type: Array,
      default: () => []
    },
    tableData: {
      type: Array,
      default: () => []
    },
    loading: {
      type: Boolean,
      default: false
    },
    loadMore: {
      type: Boolean,
      default: false
    },
    height: {
      type: Number,
      default: 310
    },
    scrollDisabled: {
      type: Boolean,
      default: false
    },
    orderListType: {
      type: String
    }
  },
  data() {
    return {
      tablewidth: 500,
      infodata: {},
      dataType0Data: [],
      dataType1Data: [],
      dataType2Data: [],
      tableDataInit: [],
      showTriggerList: false,
      currentTriggerList: [],
      currentTriggerItem: {}
    };
  },
  created() {},
  computed: {
    ...mapGetters(["language"])
  },
  methods: {
    initMarket(row) {
      // close :0|1 开仓，平仓
      //compactType：BUY|SELL 多，空
      let name = "";
      if (row.close == 0) {
        if (row.compactType == "BUY") {
          name = this.$t("future.开多");
        } else {
          name = this.$t("future.开空");
        }
      } else {
        if (row.compactType == "BUY") {
          name = this.$t("future.平空");
        } else {
          name = this.$t("future.平多");
        }
        if (row.exitType == 1) {
          name = name + "/" + this.$t("future.手动平仓");
        } else if (row.exitType == 2) {
          name = name + "/" + this.$t("future.止盈平仓");
        } else if (row.exitType == 3) {
          name = name + "/" + this.$t("future.止损平仓");
        } else if (row.exitType == 4) {
          name = name + "/" + this.$t("future.强制平仓");
        } else if (row.exitType == 5) {
          name = name + "/" + this.$t("future.ADL平仓");
        } else if (row.exitType == 6) {
          name = name + "/" + this.$t("future.跟单平仓");
        }
      }
      return name;
    },
    initLevel(profit, ratio, index) {
      let level = this.getLevel(profit, ratio);
      // let level = 1;
      if (level == 1 && index == 0) {
        return "green";
      } else if (level == 2 && index <= 1) {
        return "green";
      } else if (level == 3 && index <= 2) {
        return "yellow";
      } else if (level == 4 && index <= 3) {
        return "yellow";
      } else if (level == 5) {
        return "red";
      }
    },
    getLevel(profit, ratio) {
      // ADL
      if (profit <= 500 && ratio <= 500) {
        return 1;
      } else if (profit <= 1000 && ratio <= 1000) {
        return 2;
      } else if (profit <= 5000 && ratio <= 1200) {
        return 3;
      } else if (profit <= 10000 && ratio <= 1600) {
        return 4;
      } else if (profit > 10000 || ratio > 1600) {
        return 5;
      }
      return 0;
    },
    oneClickBackhand(row) {
      //一键反手
      // /uswap/api/oneClickBackhand
      // post
      // {
      //   "id": 0
      // }
      let params = {
        id: row.id
      };
      const h = this.$createElement;
      this.$msgbox({
        confirmButtonText: this.$t("future.确认"),
        cancelButtonText: this.$t("future.取消"),
        showCancelButton: true,
        title: this.$t("future.reverse"),
        message: h("div", null, [
          h("p", null, this.$t("future.reverseT1")),
          h("p", null, this.$t("future.reverseT2"))
        ]),
        beforeClose: (action, instance, done) => {
          if (action === "confirm") {
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = "loading...";
            setTimeout(() => {
              done();
              setTimeout(() => {
                instance.confirmButtonLoading = false;
              }, 300);
            }, 3000);
          } else {
            done();
          }
        }
      })
        .then(() => {
          this.$Server.post("/uswap/api/oneClickBackhand", params).then(res => {
            console.log(res);
            this.$message({
              type:
                res.data.code == 200
                  ? this.$t("future.成功")
                  : this.$t("future.失败"),
              message:
                res.data.code == 200
                  ? this.$t("future.成功")
                  : this.$t("future.成功")
            });
          });
        })
        .catch(() => {
          //取消
        });
    },
    delSet(row) {
      //取消止盈止损
      let params = {
        id: row.id,
        source: row.delegationPrice ? 0 : 1
      };
      this.$Server.post("/uswap/api/updateLossAndProfit", params).then(res => {
        console.log(res);
      });
    },
    loadTable() {
      if (this.scrollDisabled) return;
      this.$emit("loadMore");
    },
    te(arg) {
      const hasKey = this.$te(arg);
      if (hasKey) {
        const result = this.$t(arg);
        return result;
      }
      return arg;
    },
    formatNum(row, type) {
      let num = 0;
      // 加/减/乘/除 add/subtract/multiply/divide
      // type 0：未实现盈亏 1:收益率 2:预估强平价 3:保证金率 4:仓位维持保证金
      // 收益率计算
      // 未实现盈亏=多空系数*(最新价格-开仓均价) * 仓位价值/开仓均价
      // 收益率=未实现盈亏/仓位保证金
      // 强平价（多）= 持仓均价*[1+taker手续费率+（维持系数-1）/实际杠杆]--废弃
      // 强平价（空）= 开仓价格*[1-taker手续费率-（维持系数-1）/实际杠杆]--废弃

      // 强平价格公式(多)=持仓均价*[1+taker手续费率+(维护诗系数-1)/杠杆倍数-(追加保证金/成交数量)]
      // 强平价(空)=开仓价格*(1-taker手续费率-(维持系数-1)/杠杆倍数+(追加保证金/成交数量))

      // * 强平价格公式（多）= 持仓均价*（1+taker手续费率+维持保证金率-仓位保证金/仓位价值 -追加保证金/仓位价值）
      // * 强平价格公式（空）= 持仓均价*（1-taker手续费率-维持保证金率+仓位保证金/仓位价值+追加保证金/仓位价值)

      // 仓位维持保证金 = 维持保证金--仓位价值*维持保证金率（维持系数）；旧：仓位价值/杠杆*维持保证金率（维持系数）--i
      // 保证金率 =（未实现盈亏+仓位保证金) /（仓位维持保证金+平仓手续费） (g+row.positionNum)/((b*e)+row.exitFee)
      // 平仓手续费 = 仓位价值*taker手续费率

      let o = row.side == "LONG" ? 1 : -1;
      let a = row.takerFee; //多空
      let b = row.maintenanceCoefficient; //维持系数
      let c = row.avgPrice; //开仓均价
      let d = Number(row.markPrice); //最新价格
      let e = row.positionValue; //仓位价值
      let f = row.addNum
        ? computeFloatNum.add(row.positionNum, row.addNum)
        : row.positionNum; //仓位保证金
      let g = computeFloatNum.multiply(o, ((d - c) * e) / c, 2); //未实现盈亏
      let h = computeFloatNum.add(g, f); //未实现盈亏+仓位保证金
      let j = row.mul; //杠杆倍数
      let i = e * b; //维持保证金--新：//维持保证金--仓位价值*维持保证金率（维持系数） 旧：仓位价值/杠杆*维持保证金率（维持系数）
      let sellfee = e * row.takerFee; //平仓手续费
      if (type == 0) {
        num = g;
      } else if (type == 1) {
        num = computeFloatNum.multiply(computeFloatNum.divide(g, f, 4), 100);
      } else if (type == 3) {
        num = computeFloatNum.multiply(
          computeFloatNum.divide(h, i + sellfee, 4),
          100
        );
      } else if (type == 4) {
        num = i;
      } else {
        if (row.side == "LONG") {
          //多
          num =
            computeFloatNum.multiply(
              c,
              1 + Number(a) + Number(b - 1),
              row.priceScale
            ) -
            row.addNum / e;
        } else {
          //空
          num =
            computeFloatNum.multiply(
              c,
              1 - Number(a) - Number(b - 1),
              row.priceScale
            ) +
            row.addNum / e;
        }
        num = parseFloat(Number(num).toFixed(row.priceScale));
      }
      return num;
    },
    estimatePrice(row, type) {
      // type:0 (0:全仓预估爆仓价；)
      // *
      // *（多）全仓预估强平价 <= (∑所有仓位维持保证金 + ∑爆仓手续费 - ∑ 其他币种未实现盈亏 - 账户权益 + ∑净头寸仓位价值 ) / 当前币对净头寸仓位数量
      // *（空）全仓预估强平价 >= (开仓价 * 仓位数量 - ∑所有仓位维持保证金- ∑爆仓手续费 + ∑ 其他币种未实现盈亏+账户权益 ) / 当前币对净头寸仓位数量
      // *
      // * 净头寸仓位价值 = 开仓价 * 仓位数量
      // * 账户权益 = 全仓账户可用+∑ 所有仓位占用保证金+全仓账户冻结
      // * 仓位数量=仓位价值/开仓均价

      // type:1 (1:全仓保证金率；)
      // *
      // * 获取全仓保证金率
      // * （所有币种未实现盈亏+账户权益）/（ ∑所有仓位维持保证金+ ∑所有仓位爆仓手续费）
      // *
      // * @param pTotal         所有币种未实现盈亏
      // * @param accountAsset        账户权益 = 全仓账户可用+∑ 所有仓位占用保证金+全仓账户冻结
      // * @param maintainMarginTotal 所有仓位维持保证金
      // * @param feeTotal            所有仓位爆仓手续费

      let price = 0;
      //仓位列表
      let coinlist = this.tableData;
      // 所有币种未实现盈亏
      let pTotal = 0;
      // 所有币种维持保证金
      let iTotal = 0;
      // 所有币种爆仓手续费
      let feeTotal = 0;
      // 合约钱包
      let assets = this.$store.state.user.assetsAll.wallets[0];
      //账户权益
      let accountAsset =
        Number(assets.freeze) + Number(assets.occupy) + Number(assets.balance);

      //净头寸仓位价值
      let allPosition = 0;
      let priceLong = 0;
      let priceLoss = 0;
      //当前币对净头寸仓位数量
      let apNum = 0;

      coinlist.map(item => {
        pTotal = computeFloatNum.add(pTotal, this.formatNum(item, 0));
        iTotal = computeFloatNum.add(iTotal, this.formatNum(item, 4));
        feeTotal = computeFloatNum.add(
          feeTotal,
          item.takerFee * item.positionValue
        );

        if (item.symbol == row.symbol) {
          if (type == 0) {
            pTotal = pTotal - this.formatNum(row, 0);
          }
          if (item.side == "LONG") {
            priceLong = computeFloatNum.add(priceLong, item.positionValue);
          } else {
            priceLoss = computeFloatNum.add(priceLoss, item.positionValue);
          }
        }
      });
      if (type == 0) {
        if (priceLong > priceLoss) {
          allPosition = priceLong - priceLoss; //净头寸仓位价值差
          apNum = allPosition / row.tradePrice; //净头寸仓位数量
          price =
            (iTotal + feeTotal - pTotal - accountAsset + allPosition) / apNum;
            // console.log(`[爆仓价计算]
            //   iTotal: ${iTotal},
            //   feeTotal: ${feeTotal},
            //   pTotal: ${pTotal},
            //   accountAsset: ${accountAsset},
            //   allPosition: ${allPosition},
            //   apNum: ${apNum},
            //   price: ${price}`);
        } else if (priceLong < priceLoss) {
          allPosition = priceLoss - priceLong; //净头寸仓位价值差
          apNum = allPosition / row.tradePrice; //净头寸仓位数量
          price =
            (allPosition - iTotal - feeTotal + pTotal + accountAsset) / apNum;
            // console.log(`[爆仓价计算]
            //   iTotal: ${iTotal},
            //   feeTotal: ${feeTotal},
            //   pTotal: ${pTotal},
            //   accountAsset: ${accountAsset},
            //   allPosition: ${allPosition},
            //   apNum: ${apNum},
            //   price: ${price}`);
        } else {
          price = 0;
        }
        if (price <= 0) {
          return "--";
        } else {
          return price.toFixed(row.priceScale); //数据精度两位小数
        }
      } else {
        let marginRatio = computeFloatNum.multiply(
          computeFloatNum.divide(pTotal + accountAsset, iTotal + feeTotal),
          100,
          2
        );
        // console.log(pTotal,accountAsset,iTotal,feeTotal,marginRatio)
        return marginRatio + "%";
      }
    },
    showAdlDialog(row) {
      row.submitType = "showAdlDialog";
      console.log(row,'-----------');
      this.$emit("handleChangeSubmit", row);
    },
    addOrder(row) {
      //加仓 - 根据持仓类型推断下单类型
      row.submitType = "addOrder";
      
      // 根据持仓数据推断原始下单类型
      // 如果持仓数据中有placeType字段，优先使用
      if (!row.placeType) {
        // 根据持仓特征推断下单类型：
        // 1. 如果数量单位是币种(BTC等)，推断为币种下单(placeType=2)
        // 2. 如果有保证金相关信息，推断为保证金下单(placeType=3) 
        // 3. 默认为合约价值下单(placeType=1)
        if (row.countUnit && row.countUnit !== 'USDT') {
          row.originalPlaceType = 2; // 币种下单
        } else {
          row.originalPlaceType = 1; // 默认合约价值下单
        }
      } else {
        row.originalPlaceType = row.placeType;
      }
      
      this.$emit("handleChangeSubmit", row);
    },
    setOrder(row) {
      //止盈止损
      if (row.compactType) {
        row.side = row.compactType == "BUY" ? "LONG" : "SHORT";
      }
      row.submitType = "setOrder";
      this.$emit("handleChangeSubmit", row);
    },
    sellOrder(row) {
      //平仓
      row.submitType = "sellOrder";
      this.$emit("handleChangeSubmit", row);
    },
    channelOrder(row) {
      //撤单
      row.submitType = "channelOrder";
      this.$emit("handleChangeSubmit", row);
    },
    setPosition(row) {
      row.submitType = "setPostionOrder";
      this.$emit("handleChangeSubmit", row);
    },
    handleRowClick(row, column, event) {
      // 阻止默认的行选中行为，只保留悬浮效果
      // 可以在这里添加其他需要的行点击逻辑
      return false;
    },
    showTriggerDialog(row) {
      // 显示止盈止损列表弹窗
      if (row.triggerList && row.triggerList.length) {
        this.currentTriggerList = row.triggerList;
        this.currentTriggerItem = row;
        this.showTriggerList = true;
      }
    },
    closeTriggerDialog() {
      // 关闭弹窗时清空数据
      this.showTriggerList = false;
      this.currentTriggerList = [];
      this.currentTriggerItem = {};
    }
  },
  mounted() {
    // this.tablewidth = document.body.clientWidth-321
    // window.onresize = () => {
    //   return (() => {
    //       let screenWidth = document.body.clientWidth
    //       if(screenWidth<=1440){
    //         this.tablewidth = 1119;
    //       }else{
    //         this.tablewidth = screenWidth-321;
    //       }
    //   })()
    // }
  },
  beforeUpdate() {
    this.$nextTick(() => {
      this.$refs.orderTable.doLayout();
    });
  },
  components: {
    DialogF,
  },
  filters: {
    ts: function(num) {
      return timestampToTimeByFormat(num, "yyyy-MM-dd hh:mm:ss");
    },
    statusFormat: function(status, that) {
      if (!status) return "-";
      console.log(status);
      let name = "";
      switch (status) {
        case 1:
          name = that("future.委托中");
          break;
        case 2:
          name = that("future.部分成交");
          break;
        case 3:
          name = that("future.完全成交");
          break;
        case 5:
          name = that("bankTransfer.order.t18");
          break;
        default:
          name = that("future.已撤单");
      }
      return name;
    },
    dealWayFormat: function(row, that) {
      let name = "";
      switch (row.dealWay) {
        case "LIMIT":
          name = that("future.限价委托");
          break;
        case "MARKET":
          name = that("future.市价委托");
          break;
      }
      switch (row.exitType) {
        case 2:
          name = that("future.止盈委托");
          break;
        case 3:
          name = that("future.止损委托");
          break;
        case 4:
          name = that("future.强平委托");
          break;
        case 5:
          name = that("future.ADL委托");
          break;
      }
      return name;
    }
  },
  watch: {
    tableData: {
      handler: function(n, o) {
        let dataType0Data = [];
        let dataType1Data = [];
        let dataType2Data = [];
        n.map(item => {
          if (item.type == 0) {
            dataType0Data.push(item);
          }
          if (item.type == 1) {
            dataType1Data.push(item);
          }
          if (item.type == 2) {
            dataType2Data.push(item);
          }
        });
        this.dataType0Data = dataType0Data;
        this.dataType1Data = dataType1Data;
        this.dataType2Data = dataType2Data;
        if (this.orderListType == 0) {
          this.tableDataInit = dataType0Data;
        } else if (this.orderListType == 1) {
          this.tableDataInit = dataType1Data.length
            ? dataType1Data
            : dataType2Data;
        } else {
          this.tableDataInit = n;
        }
      },
      deep: true
    },
    orderListType: function(n) {
      console.log("切换跟单", n);
      //  this.tableDataInit = []
    }
  }
};
</script>

<style lang="less" scoped>

/deep/ .el-table {
  background-color: var(--background-secondary);
  padding-right: 10px;
  .el-table__fixed::before {
    background-color: var(--background-secondary);
  }
}
.table-inner {
  // flex el-table 宽度bug，外层增加position:relative;内层position:absolute;宽度100%
  position: absolute;
  width: 100%;
  // min-width: 1600px;
  height: 100%;
}
.fllow {
  background: var(--background-grey-color);
  border-radius: 2px;
  line-height: 12px;
  display: inline-block;
  padding: 0 2px;
  height: 12px;
  font {
    transform: scale(0.8);
    display: inline-block;
  }
}
.delSet-con {
  span {
    line-height: 16px;
  }
  .del-con-text {
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    display: inline-flex;
    cursor: pointer;
    i {
      cursor: pointer;
      &:hover {
        opacity: 0.8;
      }
    }
  }
}
.delSet {
  position: relative;
  width: 14px;
  height: 14px;
  border: 1px solid var(--border-primary-color);
  border-radius: 2px;
  display: inline-block;
  margin-left: 5px;
  top: 3px;
  &::before {
    content: "";
    height: 1px;
    width: 10px;
    background: var(--background-primary-color);
    position: absolute;
    top: 7px;
    left: 2px;
  }
}
.text.up {
  color: var(--up-color);
}
.text.down {
  color: var(--down-color);
}
.tablehead {
  display: flex;
  width: 100%;
  span {
    flex: 1;
  }
}
.adl-level {
  display: inline-flex;
  margin-left: 5px;
  i {
    width: 2px;
    height: 10px;
    background: var(--border-color);
    margin-right: 2px;
    &.green {
      background-color: var(--up-color);
    }
    &.yellow {
      background-color: var(--warning-color);
    }
    &.red {
      background-color: var(--down-color);
    }
  }
}

.el-table {
  font-size: 12px;
  font-weight: 500;
  display: block;
  // height: 100% !important;
  /deep/.el-table__fixed-right {
    box-shadow: none !important;
    &::before {
      display: none !important;
    }
  }

  .actions {
    display: flex;
    justify-content: right;
    padding-right: 6px;
    .el-button {
      padding: 0 6px;
      height: 25px;
      line-height: 25px;
      font-size: 12px;
      min-width: 46px;
      color: var(--font-black);
      &:hover,
      &:focus {
        color: var(--font-black);
      }
    }
  }
}
.el-table /deep/ .el-table__cell > .cell {
  padding: 0px;
}
.el-table /deep/ th.el-table__cell:first-child {
  padding-left: 16px;
}
.el-table /deep/ td.el-table__cell:first-child {
  padding-left: 10px;
}
.el-table /deep/ td.el-table__cell:last-child {
  padding-right: 10px;
  // padding-left: 10px;
}
.el-table /deep/ th.el-table__cell.is-right {
  padding-right: 16px;
}
.el-table /deep/th.el-table__cell {
  padding: 4px 0;
  border-bottom: none !important;
  background: var(--background-secondary);
  font-weight: 400;
  color: var(--font-secondary);
}
.el-table::before {
  display: none;
}
/deep/.el-table__body td.el-table__cell {
  padding: 10px 0;
  line-height: 16px;
  font-size: 12px;
  color: var(--font-title);
  border-bottom: none;
  background: var(--background-table-row);
}
/deep/.el-table__body-wrapper{
  background: var(--background-secondary);
}
/deep/ .el-loading-mask{
          background: var(--background-secondary) !important; 
}

// 强制覆盖所有表格行的悬浮样式
/deep/.el-table--enable-row-hover .el-table__body tr:hover > td.el-table__cell {
  background-color: var(--background-table-hover) !important;
  border: none !important;
}

/deep/.el-table__body tr:hover > td {
  background-color: var(--background-table-hover) !important;
  border: none !important;
}

// /deep/.el-table tbody tr:hover {
//   background-color: var(--background-table-hover) !important;
//   border: none !important;
// }

// 禁用当前行高亮样式
// /deep/.el-table__body tr.current-row > td.el-table__cell,
// /deep/.el-table__body tr.current-row > td {
//   background-color: var(--background-table-row) !important;
//   border: none !important;
// }

// 确保悬浮时覆盖当前行样式
// /deep/.el-table__body tr.current-row:hover > td.el-table__cell,
// /deep/.el-table__body tr.current-row:hover > td {
//   background-color: var(--background-table-hover) !important;
//   border: none !important;
// }

// 额外的样式覆盖，确保统一的悬浮效果
// /deep/.el-table tr:hover,
// /deep/.el-table__row:hover,
// /deep/.el-table__body-wrapper tr:hover {
//   background-color: var(--background-table-hover) !important;
// }

// // 禁用所有可能的选中状态样式
// /deep/.el-table tr.current-row,
// /deep/.el-table__row.current-row,
// /deep/.el-table__body tr.current-row {
//   background-color: var(--background-table-row) !important;
//   border: none !important;
//   outline: none !important;
//   box-shadow: none !important;
// }

/deep/ .el-table_body .el-table_row .hover-row td{
  background-color: var(--background-table-hover) !important;
}

/deep/.el-table__empty-block {
  width: 100% !important;
}
.el-table td.el-table__cell .name-box {
  line-height: 16px;
  padding: 4px 0;
  padding-left: 8px;
  margin-left: 6px;
  position: relative;
  .upordown {
    height: 12px;
    display: inline-block;
    line-height: 12px;
    font {
      display: inline-block;
      transform: scale(0.85);
      padding: 2px 4px;
      border-radius: 2px;
    }
  }
  .upordown.up {
    font {
      color: var(--up-color);
      background-color: var(--up-bg-color-12);
    }
  }
  .upordown.down {
    font {
      color: var(--down-color);
      background-color: var(--down-bg-color-12);
    }
  }
  .fee {
    color: var(--warning-color);
    background: var(--warning-background);
    display: inline-block;
    text-align: center;
    line-height: 12px;
    border-radius: 2px;
    font-size: 12px;
    padding: 0 2px;
    font {
      display: inline-block;
      transform: scale(0.8);
    }
  }
  .type {
    span {
      background: var(--background-grey-color);
      border-radius: 2px;
      display: inline-block;
      padding: 0;
      margin-left: 5px;
      height: 12px;
      line-height: 12px;
      font {
        display: inline-block;
        transform: scale(0.8);
      }
    }
  }
  &::before {
    content: "";
    width: 4px;
    height: 80%;
    position: absolute;
    left: 0px;
    top: 10%;
  }
  &.up::before {
    background-color: var(--up-color);
  }
  &.down::before {
    background-color: var(--down-color);
  }
}
.order-postion-view i {
  cursor: pointer;
}

.fa-style {
  .table-inner {
    direction: ltr;
    .el-table /deep/.el-table__cell {
      direction: rtl;
      text-align: right;
    }
    .el-table td.el-table__cell .name-box {
      padding-left: 0;
      margin-left: 0;
      padding-right: 8px;
    }
    .el-table td.el-table__cell .name-box::before {
      right: 0;
      left: auto;
    }
    .el-table .actions .el-button {
      margin-left: 0;
      margin-right: 10px;
      &:first-child {
        margin-right: 0;
      }
    }
    .adl-level {
      margin-left: 0;
      margin-right: 5px;
    }
    .el-table td.el-table__cell .name-box .type span {
      margin-left: 0;
      margin-right: 5px;
    }
  }
}
/deep/.hover-row{
  .el-table__cell{
    background-color: var(--background-table-hover) !important;
  }
  
}
.trigger-dialog {
  .symbol-title{
    display: inline-block;
    margin-left: 10px;
    font-size: 16px;
  }
  .el-table /deep/ th.el-table__cell:first-child {
    padding-left: 10px;
  }
  .el-table /deep/ td.el-table__cell:last-child {
    padding-right: 10px;
    padding-left: 10px;
  }
  .order-info {
    padding: 16px;
    .trigger-list {
      max-height: 400px;
      overflow-y: auto;
      .trigger-item {
        padding: 12px;
        margin-bottom: 12px;
        background: var(--background-secondary);
        border-radius: 4px;
        border: 1px solid var(--border-primary-color);
        &:last-child {
          margin-bottom: 0;
        }
        .trigger-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
          &:last-child {
            margin-bottom: 0;
          }
          .trigger-label {
            color: var(--font-secondary);
            font-size: 14px;
          }
          .trigger-value {
            color: var(--font-title);
            font-size: 14px;
            font-weight: 500;
          }
        }
      }
    }
    .empty-trigger {
      text-align: center;
      padding: 40px 0;
      color: var(--font-secondary);
      font-size: 14px;
    }
  }
}
</style>
