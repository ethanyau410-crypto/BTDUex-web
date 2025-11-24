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
              @click.native.prevent="channelOrder(scope.row)"
              type="primary"
            >
            {{ $t("spot.撤单") }}
            </el-button>
          </div>
          <div
            v-else-if="column.prop == 'coinName'"
          >
            <div class="name-box ">
              <span>{{ scope.row.coinName||scope.row.unit}}</span>
            </div>
          </div>
          <div
            v-else-if="column.prop == 'symbol'"
          >
            <div class="name-box ">
              <span>{{ scope.row.symbol?scope.row.symbol:'--'}}</span>
            </div>
          </div>
          <div
            v-else-if="column.prop == 'type'"
          >
              <span :class="scope.row.type=='1'?'up':'down'">{{ scope.row.type=='1'?$t('spot.买入'):$t('spot.卖出')}}</span>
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
            {{ formatNum(scope.row, 0) }}{{ scope.row.countUnit }}
          </div>
          <div
            v-else-if="column.prop == 'profitRate'"
            :class="formatNum(scope.row, 1) > 0 ? 'text up' : 'text down'"
          >
            {{ formatNum(scope.row, 1) }}%
          </div>
          <div
            v-else-if="column.prop == 'incomeRate'"
            :class="getIncomeRateClass(scope.row.incomeRate)"
          >
            {{ scope.row.incomeRate || '--' }}
          </div>
          <div
            v-else-if="column.prop == 'usdtAvgPrice'"
          >
            {{ scope.row.usdtAvgPrice || '--' }}
          </div>
          <div v-else-if="column.prop == 'stopProfit'" class="delSet-con">
            <span class="del-con-text"
              >{{ scope.row.stopProfit ? scope.row.stopProfit : "--" }}/{{
                scope.row.stopLoss ? scope.row.stopLoss : "--"
              }}</span
            >
            <span
              class="delSet"
              @click="delSet(scope.row)"
              v-if="scope.row.stopProfit || scope.row.stopLoss"
            ></span>
          </div>
          <div v-else-if="column.prop == 'status'">
            {{ scope.row.status | statusFormat(te) }}
          </div>
          <div v-else-if="column.prop == 'createTime'">
            {{ scope.row.createTime | ts }}
          </div>
          <div v-else-if="column.prop == 'dealTime'">
            {{ scope.row.dealTime | ts }}
          </div>
          <div v-else-if="column.prop == 'fee'">
            {{ scope.row.fee }} <span style="color: #ccc;">({{ scope.row.type == '1'?scope.row.coinName:scope.row.payCoinName }})</span>
          </div>
          <div v-else-if="column.prop == 'dealTotalTransaction'">
            <!-- 委托记录scope.row.dealTotalTransaction 当前委托 initAllTotal(scope.row)-->
            <span v-if="orderListType == '3'">
              {{scope.row.dealTotalTransaction}}
            </span>
            <span v-else>
              {{initAllTotal(scope.row)}}
            </span>
          </div>
          <div v-else-if="column.prop == 'entrustPrice'">
            <span v-if="orderListType == '3'&& scope.row.orderType == '2'">
              {{ $t('spot.市价') }}
            </span>
            <span v-else>
              {{scope.row.entrustPrice}}
            </span>
          </div>

          <div v-else>
            {{
              scope.row[scope.column.property]
                ? scope.row[scope.column.property]
                : "--"
            }}{{ scope.row.priceUnit }}
          </div>
        </template>
      </el-table-column>
      <!-- <template slot="empty">
      <span class="tableEmpty">no Data</span>
    </template> -->
    </el-table>
  </div>
</template>
<script>
import { timestampToTimeByFormat } from "@/lib/utils/date.js";
// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";
// 加/减/乘/除 add/subtract/multiply/divide
export default {
  name: "orderTable",
  props: {
    tableColumn: {
      type: Array,
      default: () => [],
    },
    tableData: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
    loadMore: {
      type: Boolean,
      default: false,
    },
    height: {
      type: Number,
      default: 310,
    },
    scrollDisabled: {
      type: Boolean,
      default: false,
    },
    orderListType: {
      type: String,
    },
  },
  data() {
    return {
      tablewidth: 500,
      infodata: {},
      dataType0Data: [],
      dataType1Data: [],
      dataType2Data: [],
      tableDataInit: [],
    };
  },
  created() {},
  methods: {
    // 获取收益率颜色类名
    getIncomeRateClass(incomeRate) {
      if (!incomeRate || incomeRate === '--') {
        return '';
      }
      
      // 检查字符串是否以 + 或 - 开头
      const firstChar = incomeRate.toString().charAt(0);
      if (firstChar === '+') {
        return 'text up';
      } else if (firstChar === '-') {
        return 'text down';
      }
      
      return '';
    },
    initAllTotal(row){
      return computeFloatNum.multiply(Number(row.amount),Number(row.entrustPrice),2);
    },
    initMarket(row){
      // close :0|1 开仓，平仓
      //compactType：BUY|SELL 多，空
      let name = '';
      if(row.close == 0){
        if(row.compactType == 'BUY'){
          name =this.$t("spot.开多")
        }else{
          name =this.$t("spot.开空")
        }
      }else{
        if(row.compactType == 'BUY'){
          name =this.$t("spot.平空")
        }else{
          name =this.$t("spot.平多")
        }
        if(row.exitType==1){
          name=name+"/"+this.$t("spot.手动平仓")
        }else if(row.exitType==2){
          name=name+"/"+this.$t("spot.止盈平仓")
        }else if(row.exitType==3){
          name=name+"/"+this.$t("spot.止损平仓")
        }else if(row.exitType==4){
          name=name+"/"+this.$t("spot.强制平仓")
        }else if(row.exitType==5){
          name=name+"/"+this.$t("spot.ADL平仓")
        }else if(row.exitType==6){
          name=name+"/"+this.$t("spot.跟单平仓")
        }
      }
      return name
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
        id: row.id,
      };
      const h = this.$createElement;
      this.$msgbox({
        confirmButtonText: this.$t("spot.确认"),
        cancelButtonText: this.$t("spot.取消"),
        showCancelButton: true,
        title: this.$t("spot.reverse"),
        message: h("div", null, [
          h("p", null, this.$t("spot.reverseT1")),
          h("p", null, this.$t("spot.reverseT2")),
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
        },
      })
        .then(() => {
          this.$Server
            .post("/uswap/api/oneClickBackhand", params)
            .then((res) => {
              console.log(res);
              this.$message({
                type: res.data.code == 200 ? "success" : "error",
                message: res.data.code == 200 ? "success" : "error",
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
        source: row.delegationPrice ? 0 : 1,
      };
      this.$Server
        .post("/uswap/api/updateLossAndProfit", params)
        .then((res) => {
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

      // 仓位维持保证金 = 仓位价值/杠杆*维持保证金率（维持系数）--i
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
      let i = (e / j) * b; //维持保证金--仓位价值/杠杆*维持保证金率（维持系数）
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
        j = e / f;
        num = (e / j) * b;
      } else {
        if (row.side == "LONG") {
          //多
          num =
            computeFloatNum.multiply(
              c,
              1 + Number(a) + Number(b - 1) / j,
              row.priceScale
            ) -
            row.addNum / e;
        } else {
          //空
          num =
            computeFloatNum.multiply(
              c,
              1 - Number(a) - Number(b - 1) / j,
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
      // * @param profitTotal         所有币种未实现盈亏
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

      coinlist.map((item) => {
        pTotal =
          type == 0
            ? computeFloatNum.add(pTotal, this.formatNum(item, 0)) -
              this.formatNum(row, 0)
            : computeFloatNum.add(pTotal, this.formatNum(item, 0));
        iTotal = computeFloatNum.add(iTotal, this.formatNum(item, 4));
        feeTotal = computeFloatNum.add(
          feeTotal,
          item.takerFee * item.positionValue
        );

        if (item.symbol == row.symbol) {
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
        } else if (priceLong < priceLoss) {
          allPosition = priceLoss - priceLong; //净头寸仓位价值差
          apNum = allPosition / row.tradePrice; //净头寸仓位数量
          price =
            (allPosition - iTotal - feeTotal + pTotal + accountAsset) / apNum;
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
        return marginRatio + "%";
      }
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
  filters: {
    ts: function (num) {
      return timestampToTimeByFormat(num, "yyyy-MM-dd hh:mm:ss");
    },
    statusFormat: function (status, that) {
      if (!status) return "-";
      let name = "";
      switch (status) {
        case 0:
          name = '提交中';
          break;
        case 1:
          name =  that("spot.委托中");
          break;
        case 2:
          name = that("spot.部分成交");
          break;
        case 3:
          name = that("spot.完全成交");
          break;
        default:
          name = that("spot.撤单");
      }
      return name;
    },
  },
  watch: {
    tableData: {
      handler: function (n, o) {
        let dataType0Data = [];
        let dataType1Data = [];
        let dataType2Data = [];
        n.map((item) => {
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
      deep: true,
    },
    orderListType: function (n) {
      console.log("切换跟单", n);
      //  this.tableDataInit = []
    },
  },
};
</script>

<style lang="less" scoped>
.up{
  color:var(--up-color);
}
.down{
  color:var(--down-color);
}
.table-inner {
  // flex el-table 宽度bug，外层增加position:relative;内层position:absolute;宽度100%
  position: absolute;
  width: 100%;
  // min-width: 1600px;
  height: 100%;
}
.fllow {
  background: var(--background-input);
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
  }
}
.delSet {
  position: relative;
  width: 14px;
  height: 14px;
  border: 1px solid var(--background-primary-color);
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
    background: var(--background-input);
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
  background: var(--background-secondary);
  // height: 100% !important;
  /deep/tr {
    background: var(--background-table-row);
  }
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
      &:hover,
      &:focus {
        color: var(--font-white);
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
/deep/ .el-loading-mask{
        background: var(--background-secondary) !important; 
}
/deep/.el-table--enable-row-hover .el-table__body tr:hover > td.el-table__cell {
  // background-color:#F2F5FA
}
/deep/.el-table__empty-block {
  width: 100% !important;
}
.el-table td.el-table__cell .name-box {
  line-height: 16px;
  padding: 4px 0;
  margin-left: 6px;
  position: relative;
  .upordown {
    height: 12px;
    display: inline-block;
    line-height: 12px;
    font {
      display: inline-block;
      transform: scale(0.85);
      padding:2px 4px;
      border-radius: 2px;
    }
  }
  .upordown.up {

    font{
      color: var(--up-color);
      background-color: var(--up-bg-color-12);
    }
  }
  .upordown.down {
    font{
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
      background: var(--background-input);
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
.fa-style{
  .el-table /deep/.el-table__cell{
     text-align: right;
     padding-right: 16px;
  }
  .el-table /deep/ th.el-table__cell:first-child{
    padding-left: 0;
  }
}
</style>