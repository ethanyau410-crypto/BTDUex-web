<template>
  <div>
    <OrderTable
      :tableColumn="tableColumn"
      :tableData="tableData"
      @handleChangeSubmit="submitCallback"
      :orderListType="orderListType"
    ></OrderTable>
    <DialogF v-model="isSetOrder" v-if="isSetOrder" :width="384">
      <template slot="header">
        {{ $t("future.TakeProfit") }}{{ $t("future.StopLoss") }}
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
              <div>{{ $t("future.委托价格") }}</div>
              <b>{{ orderInfo.delegationPrice }}</b>
            </div>
            <div class="price-view">
              <div>{{ $t("future.当前价格") }}</div>
              <b>{{ orderInfo.markPrice ? orderInfo.markPrice : "--" }}</b>
            </div>
          </div>
          <el-form :model="setform" ref="setform" class="form-box">
            <el-form-item :label="$t('future.TakeProfit')" prop="stopProfit">
              <el-input
                v-model.number="setform.stopProfit"
                autocomplete="true"
                :placeholder="$t('future.止盈价格')"
                @input="numberChangeTwo($event, 'stopProfit')"
              ></el-input>
              <div class="percent">
                {{ $t("future.预期收益")
                }}<span
                  :class="
                    calculation(orderInfo, setform.stopProfit) > 0
                      ? 'up'
                      : 'down'
                  "
                  >{{ calculation(orderInfo, setform.stopProfit) }}USDT</span
                >，{{ $t("future.收益率")
                }}<span
                  :class="
                    calculation(orderInfo, setform.stopProfit, 'percent') > 0
                      ? 'up'
                      : 'down'
                  "
                  >{{
                    calculation(orderInfo, setform.stopProfit, "percent")
                  }}%</span
                >
              </div>
            </el-form-item>
            <el-form-item :label="$t('future.StopLoss')" prop="stopLoss">
              <el-input
                v-model.number="setform.stopLoss"
                autocomplete="off"
                :placeholder="$t('future.止损价格')"
                @input="numberChangeTwo($event, 'stopLoss')"
              ></el-input>
              <div class="percent">
                {{ $t("future.预期收益")
                }}<span
                  :class="
                    calculation(orderInfo, setform.stopLoss) > 0 ? 'up' : 'down'
                  "
                  >{{ calculation(orderInfo, setform.stopLoss) }}USDT</span
                >，{{ $t("future.收益率")
                }}<span
                  :class="
                    calculation(orderInfo, setform.stopLoss, 'percent') > 0
                      ? 'up'
                      : 'down'
                  "
                  >{{
                    calculation(orderInfo, setform.stopLoss, "percent")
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
  </div>
</template>

<script>
// 弹窗
import DialogF from "@/components/dialog/futures";
import OrderTable from "./orderTable.vue";
import { mapGetters } from "vuex";
// 当前委托
export default {
  name: "delegate",
  props: {
    isSingle: {
      type: Boolean,
      default: false
    },
    symbol: {
      type: String
    },
    isChannelAll: {
      type: Boolean,
      default: false
    },
    orderListType: {
      type: String,
      default: "2"
    }
  },
  data() {
    return {
      isSetOrder: false, //止盈止损弹窗
      setform: {},
      tableColumn: [
        {
          prop: "symbol",
          label: this.$t("future.合约"),
          width: "200"
        },
        {
          prop: "dealWay",
          label: this.$t("future.委托类型")
        },
        {
          prop: "numbers",
          label: this.$t("future.委托数量")
        },
        {
          prop: "filledNums",
          label: this.$t("future.成交数量")
        },
        {
          prop: "delegationPrice",
          label: this.$t("future.委托价")
        },
        {
          prop: "createTime",
          label: this.$t("future.委托时间")
        },
        {
          prop: "stopProfit",
          label: this.$t("future.TPSL")
        },
        {
          prop: "action",
          label: this.$t("future.操作"),
          align: "right",
          width: this.actionWidth,
          type: "1"
        }
      ],
      tableData: [],
      infodata: {},
      orderInfo: {},
      channelform: {},
      symbolName: "",
      loading: false,
      tableLoading: false,
      timer: null
    };
  },
  components: {
    OrderTable,
    DialogF
  },
  computed: {
    ...mapGetters(["language"])
  },
  created() {
    let isHasCoinInfo = localStorage.getItem("coinInfo");
    if (isHasCoinInfo) {
      this.infodata = JSON.parse(isHasCoinInfo);
    }
    this.getList(this.isSingle);
    this.timeFn();
  },
  beforeDestroy() {
    clearInterval(this.timer);
  },
  methods: {
    timeFn() {
      let _that = this;
      this.timer = setInterval(() => {
        _that.getList(_that.isSingle);
      }, 2000);
    },
    calculation(orderInfo, val, percent) {
      if (!val) return "--";
      let type = orderInfo.compactType;
      let open = orderInfo.delegationPrice;
      let close = val ? val : 0;
      let allprice = Number(orderInfo.numbers);
      let bzj = allprice / orderInfo.mul;
      let number = 0;
      // 收益率计算
      // 多：预期收益 =（平仓价-开仓价）* 仓位价值/开仓价
      // 空：预期收益 =（开仓价-平仓价）* 仓位价值/开仓价
      // 预期收益率= 预期收益/保证金
      if (type == "BUY") {
        number = ((close - open) * allprice) / open;
      }
      if (type == "SELL") {
        number = ((open - close) * allprice) / open;
      }
      if (percent) {
        number = (number / bzj) * 100;
      }
      number = parseFloat(number.toFixed(2));
      return number;
    },
    submitCallback(row) {
      this.orderInfo = row;
      if (row.submitType == "channelOrder") {
        this.channelform = {
          orderNo: row.orderNo //来源订单(针对平仓订单)
        };
        this.channelOrderSingle();
      }
      if (row.submitType == "setOrder") {
        this.isSetOrder = true;
        this.setform = {
          from: 2, //来源订单(仓位：1，订单：2)
          orderNo: row.orderNo, //来源订单(针对平仓订单)
          stopLoss: row.stopLoss ? row.stopLoss : null, //止损价
          stopProfit: row.stopProfit ? row.stopProfit : null //止盈价
        };
      }
    },
    numberChangeTwo(value, name) {
      this.setform[name] =
        value // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全|| "";
          .match(/^\d*(\.?\d{0,6})/g)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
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
                message: "设置成功",
                type: "success"
              });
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
    async channelOrder() {
      //一键撤单
      await this.$Server
        .post("/uswap/api/cancelAll")
        .then(res => {
          if (res.data.code == 200) {
            this.$notify({
              title: this.$t("future.成功"),
              message: this.$t("future.撤销成功"),
              type: "success"
            });
            let _that = this;
            setTimeout(() => {
              _that.getList(this.isSingle);
              _that.$emit("submitCallback");
            }, 500);
          } else {
            this.$notify.error({
              title: this.$t("future.错误"),
              message: res.data.message
            });
          }
        })
        .catch(err => {
          this.$notify.error({
            title: this.$t("future.错误"),
            message: err.status
          });
        });
    },
    channelOrderSingle() {
      //单个撤单
      this.$confirm(
        this.$t("future.请确认是否撤销委托单"),
        this.$t("future.撤销"),
        {
          confirmButtonText: this.$t("future.确认"),
          cancelButtonText: this.$t("future.取消")
        }
      )
        .then(() => {
          this.$Server
            .post("/uswap/api/cancelContract", this.channelform)
            .then(res => {
              if (res.data.code == 200) {
                this.$notify({
                  title: this.$t("future.成功"),
                  message: this.$t("future.撤销成功"),
                  type: "success"
                });
                let _that = this;
                setTimeout(() => {
                  _that.getList(this.isSingle);
                  _that.$emit("submitCallback");
                }, 500);
              } else {
                this.$notify.error({
                  title: this.$t("future.错误"),
                  message: res.data.message
                });
              }
            });
        })
        .catch(err => {
          console.log(err);
        });
    },
    getList(isSingle) {
      let params = {};
      if (isSingle == true) {
        params = {
          symbol: this.symbol
        };
      } else {
        params = {};
      }
      let that = this;
      that.$Server
        .get("/uswap/api/currentDelegation", params)
        .then(res => {
          that.tableData = res.data.data;
          let len = res.data.data.length ? res.data.data.length : 0;
          that.$store.commit("user/setDelegationLen", len);
        })
        .catch(res => {});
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
    },
    symbol: function(n) {
      this.getList(this.isSingle);
    },
    isChannelAll: function(n) {
      if (n == true) {
        this.channelOrder();
      }
    },
    language: {
      handler(val) {
        const lang = val.toLowerCase();
        // 语言宽度映射表
        const widthMap = {
          'zh-cn': 150,
          'zh-tw': 150,
        };
        // 默认宽度
        const defaultWidth = 200;
        // 设置列宽
        this.tableColumn[this.tableColumn.length - 1].width = widthMap[lang] || defaultWidth;
      },
      immediate: true
    }
  }
};
</script>

<style lang="less" scoped>
.order-info {
  .percent {
    font-size: 12px;
    line-height: 16px;
    padding-top: 8px;
    color: var(--font-default-color);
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
      height: 16px;
      line-height: 16px;
      margin-right: 8px;
      font-size: 10px;
      font-style: normal;
      text-align: center;
      border-radius: 2px;
      padding: 0 3px;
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
    }
  }
  .price {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    b {
      font-size: 14px;
      line-height: 18px;
      color: var(--font-white);
    }
    .price-view div {
      color: var(--font-default-color);
      font-size: 12px;
      line-height: 16px;
      margin-bottom: 4px;
    }
  }
  /deep/.el-form-item__label {
    line-height: 20px;
    margin-bottom: 8px;
    color: var(--font-dark-black);
    font-weight: 500;
  }
  .el-form-item {
    margin-bottom: 16px;
  
  }
 /deep/.el-input__inner{
  background: var(--background-input);
  border: 1px solid var(--background-input);
  color: var(--font-white);
  border-radius: 20px;
 }
}
</style>
