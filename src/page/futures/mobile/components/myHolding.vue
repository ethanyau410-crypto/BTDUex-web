<template>
  <div :class="{ 'fa-style': $store.state.app.language === 'fa' }">
    <div class="holding" v-for="orderInfo in tableData" :key="orderInfo.id">
      <div class="header bm bm-ac">
        <div class="sybol">{{ orderInfo.symbol }}{{ $t("future.永续") }}</div>
        <div :class="orderInfo.side == 'LONG' ? 'buy' : 'sell'">
          {{ orderInfo.side == "LONG" ? $t("future.多") : $t("future.空") }}
        </div>
        <div class="type">
          {{ $t("future.全仓") }}
        </div>
        <div class="font">{{ orderInfo.mul }}X</div>
        <div class="adl-level">
          <i
            v-for="(item, index) in 5"
            :key="index"
            :class="
              initLevel(formatNum(orderInfo, 0), formatNum(orderInfo, 1), index)
            "
          ></i>
        </div>
      </div>
      <div class="content">
        <div class="row bm bm-pj">
          <div class="bm bm-ver">
            <div class="label">
              {{ $t("spot.未实现盈亏") }}({{ orderInfo.priceUnit }})
            </div>
            <div
              class="value"
              :class="formatNum(orderInfo, 1) >= 0 ? 'moreColor' : 'lossColor'"
            >
              {{ formatNum(orderInfo, 0) }}
            </div>
          </div>
          <div class="bm bm-ver">
            <div class="label right">{{ $t("spot.收益率") }}</div>
            <div
              :class="formatNum(orderInfo, 1) >= 0 ? 'moreColor' : 'lossColor'"
              class="value right"
            >
              {{ formatNum(orderInfo, 1) + "%" }}
            </div>
          </div>
        </div>
        <div class="row bm bm-pj">
          <div class="bm bm-ver">
            <div class="label">
              {{ $t("spot.持仓数量") }}({{ orderInfo.priceUnit }})
            </div>
            <div class="value">
              {{ orderInfo.positionValue }}
            </div>
          </div>
          <div class="bm bm-ver">
            <div class="label">
              {{ $t("spot.Margin") }}({{ orderInfo.priceUnit }})
            </div>
            <div class="value">
              {{ orderInfo.positionNum }}
            </div>
          </div>
          <div class="bm bm-ver">
            <div class="label right">{{ $t("spot.保证金率") }}</div>
            <div class="value right">
              {{
                orderInfo.tradeType == 1
                  ? estimatePrice(orderInfo, 1)
                  : formatNum(orderInfo, 3) + "%"
              }}
            </div>
          </div>
        </div>
        <div class="row bm bm-pj">
          <div class="bm bm-ver">
            <div class="label">
              {{ $t("spot.开仓价格") }}({{ orderInfo.priceUnit }})
            </div>
            <div class="value">
              {{ orderInfo.tradePrice }}
            </div>
          </div>
          <div class="bm bm-ver">
            <div class="label">
              {{ $t("spot.标记价格") }}({{ orderInfo.priceUnit }})
            </div>
            <div class="value">
              {{ orderInfo.markPrice }}
            </div>
          </div>
          <div class="bm bm-ver">
            <div class="label right">
              {{ $t("futurePhone.强平价格") }}({{ orderInfo.priceUnit }})
            </div>
            <div class="value right">
              {{
                orderInfo.tradeType == 2
                  ? orderInfo.liquidationPrice
                  : estimatePrice(orderInfo, 0)
              }}
            </div>
          </div>
        </div>
      </div>
      <div class="btns bm bm-pj bm-ac">
        <div @click="openProfitLoss(orderInfo)">
          {{ $t("spot.TPSL") }}
        </div>
        <div @click="oneClickBackhand(orderInfo)">
          {{ $t("spot.reverse") }}
        </div>
        <div @click="openclosePosition(orderInfo)">{{ $t("spot.平仓") }}</div>
      </div>
      <div class="line"></div>
    </div>
    <!-- 止盈、止损 -->
    <profitLoss
      :isShow="profitLossData.isShow"
      :data="profitLossData.data"
      @close="profitLossClose"
      @sure="profitLossSure"
    >
    </profitLoss>
    <!-- 平仓 -->
    <closePosition
      :isShow="closePositionData.isShow"
      :data="closePositionData.data"
      @close="closePositionClose"
      @sure="closePositionSure"
    >
    </closePosition>
  </div>
</template>
<script>
// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";
import profitLoss from "./profit-loss.vue";
import closePosition from "./closePosition.vue";
export default {
  props: {
    tableData: {
      type: Array,
      default: () => {
        return [];
      }
    }
  },
  components: {
    profitLoss,
    closePosition
  },
  data() {
    return {
      symbol: "BTC/USDT",
      symbols: {
        BTC: "BTC",
        USDT: "USDT"
      },
      profitLossData: {
        data: {},
        isShow: false
      },
      closePositionData: {
        data: {},
        isShow: false
      }
    };
  },

  methods: {
    formatTooltip(val) {
      if (!val) return 0 + "%";
      val = parseFloat(val.toFixed(2));
      return val + "%";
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
    // 止盈、止损
    openProfitLoss(row) {
      this.profitLossData.data = row;
      this.profitLossData.isShow = true;
    },
    profitLossClose() {
      this.profitLossData.isShow = false;
    },
    profitLossSure() {
      this.$emit("sure");
      this.profitLossData.isShow = false;
    },
    // 平仓
    openclosePosition(row) {
      this.closePositionData.data = row;
      this.closePositionData.isShow = true;
    },
    closePositionClose() {
      this.closePositionData.isShow = false;
    },
    closePositionSure() {
      this.$emit("sure");
      this.closePositionData.isShow = false;
    },
    // 平仓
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
        customClass: "back-hand-msgbox",
        showClose: false,
        confirmButtonText: this.$t("future.确认"),
        cancelButtonText: this.$t("future.取消"),
        showCancelButton: true,
        title: this.$t("future.reverse"),
        message: h("div", { class: "p" }, [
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
            this.$message({
              type: res.data.code == 200 ? "success" : "error",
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
        // console.log(pTotal,accountAsset,iTotal,feeTotal,marginRatio)
        return marginRatio + "%";
      }
    }
  }
};
</script>
<style scoped lang="less">
.holding {
  padding: 0.4rem 0.32rem 0 0.32rem;
  .header {
    .sybol {
      font-size: 0.4267rem;
      color: #04091a;
      line-height: 0.5067rem;
      font-weight: 500;
    }
    .buy {
      font-weight: 500;
      font-size: 0.2667rem;
      color: var(--up-color);
      line-height: 0.3733rem;
      font-style: normal;
      background: rgba(46, 175, 112, 0.12);
      border-radius: 0.0533rem;
      padding: 0 0.0533rem;
      margin-left: 0.1867rem;
    }
    .sell {
      padding: 0 0.0533rem;
      font-weight: 500;
      font-size: 0.2667rem;
      color: var(--down-color);
      line-height: 0.3733rem;
      font-style: normal;
      background: rgba(227, 73, 73, 0.12);
      border-radius: 0.0533rem;
      margin-left: 0.1867rem;
    }
    .type {
      font-weight: 400;
      font-size: 0.2667rem;
      color: #8d93a6;
      line-height: 0.3733rem;
      background: #eef1f8;
      border-radius: 0.0533rem;
      padding: 0.0267rem 0.1067rem;
      margin-left: 0.16rem;
      // transform: scale(0.8);
    }
    .font {
      font-weight: 400;
      font-size: 0.2667rem;
      color: #8d93a6;
      line-height: 0.3733rem;
      background: #eef1f8;
      border-radius: 0.0533rem;
      padding: 0.0267rem 0.1067rem;
      margin-left: 0.16rem;
      // transform: scale(0.8);
    }
  }
  .content {
    .row {
      margin-top: 0.32rem;
      > div {
        flex: 0 0 calc(33.33%);
        // margin-left: 0.2667rem;
        &:first-of-type {
          margin-left: 0;
        }
      }
    }
    .label {
      font-size: 0.32rem;
      color: #8d93a6;
      line-height: 0.4rem;
    }
    .value {
      margin-top: 0.1067rem;
      font-size: 0.3733rem;
      color: #04091a;
      line-height: 0.4533rem;
      font-weight: 500;
    }
    .right {
      text-align: right;
    }
    .left {
      text-align: left;
    }
  }
  .btns {
    margin-top: 0.4267rem;
    > div {
      background: #ffffff;
      height: 0.7467rem;
      border-radius: 0.1067rem;
      border: 0.0267rem solid #e7e9f2;
      font-weight: 500;
      font-size: 0.32rem;
      color: #04091a;
      line-height: 0.4267rem;
      text-align: center;
      font-style: normal;
      margin-left: 0.2667rem;
      line-height: 0.7467rem;
      flex: 1;
      &:first-of-type {
        margin-left: 0;
      }
    }
  }
  .line {
    margin-top: 0.5333rem;
    height: 0.0267rem;
    background: #e7e9f2;
  }
}
.adl-level {
  display: inline-flex;
  margin-left: 0.1333rem;
  i {
    width: 0.0533rem;
    height: 0.2667rem;
    background: #e7e9f2;
    margin-right: 0.0533rem;
    &.green {
      background-color: var(--up-color);
    }
    &.yellow {
      background-color: #febc2e;
    }
    &.red {
      background-color: var(--down-color);
    }
  }
}
.fa-style {
  .holding {
    .header {
      .buy {
        margin: 0 0.1867rem 0 0;
      }
      .sell {
        margin: 0 0.1867rem 0 0;
      }
      .type {
        margin: 0 0.1867rem 0 0;
      }
      .font {
        margin: 0 0.16rem 0 0;
      }
    }
    .content {
      .row {
        > div {
          // margin: 0 0.2667rem 0 0;
          &:first-of-type {
            margin-right: 0;
          }
        }
        .right {
          text-align: left;
        }
        .left {
          text-align: right;
        }
      }
    }
    .btns {
      > div {
        margin: 0 0.2667rem 0 0;
        &:first-of-type {
          margin-right: 0;
        }
      }
    }
  }
  .adl-level {
    margin: 0 0.1333rem 0 0;
  }
}
</style>
<style lang="less">
.back-hand-msgbox {
  width: 8rem;
  position: absolute;
  // height: 6.2933rem;
  background: #ffffff;
  border-radius: 0.2133rem;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  margin-bottom: 0;
  p {
    font-weight: 400;
    font-size: 0.32rem;
    color: #04091a;
    line-height: 0.48rem;
  }
  .el-message-box__header {
    padding: 0.64rem 0.5333rem 0.16rem 0.5333rem !important;
  }
  .el-message-box__content {
    padding: 0.2667rem 0.5333rem !important;
  }
  .el-message-box__title {
    text-align: center;
    font-weight: 500;
    font-size: 0.4267rem;
    color: #04091a;
    line-height: 0.5867rem;
    text-align: center;
  }
  .el-message-box__btns {
    padding: 0.2667rem 0.5333rem !important;
    .el-button {
      height: 1.0667rem;
      background: #eef1f8;
      border-radius: 0.16rem;
    }
  }
}
</style>
