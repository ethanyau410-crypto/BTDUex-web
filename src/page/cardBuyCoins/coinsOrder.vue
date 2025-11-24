<template>
  <div class="card_manage_page">
    <div class="page_container">
      <div class="top_block">
        <div class="top_row">
          <div class="trade_cate">
            <div
              class="li"
              :class="{ active: curCoin == index }"
              v-for="(item, index) in orderStatusList"
              :key="index"
              @click.stop="tabStatus(index)"
            >
              {{ item.name }}
            </div>
          </div>
        </div>
        <div class="bottom_row">
          <div class="li">
            <div class="name">币种</div>
            <div class="select_box">
              <el-select
                v-model="params.unitUrl"
                :placeholder="$t('orderlist.t2')"
                @change="tabParams(params.unitUrl)"
              >
                <el-option
                  v-for="item in coinList"
                  :key="item.id"
                  :label="item.unit"
                  :value="item.id"
                >
                </el-option>
              </el-select>
            </div>
          </div>
          <div class="li">
            <div class="name">服务商</div>
            <div class="select_box">
              <el-select
                v-model="params.type"
                :placeholder="$t('orderlist.t2')"
                @change="tabType(params.type)"
              >
                <el-option
                  v-for="item in typeList"
                  :key="item.id"
                  :label="item.label"
                  :value="item.id"
                >
                </el-option>
              </el-select>
            </div>
          </div>
        </div>
      </div>

      <div class="bottom_block">
        <div class="list_container">
          <div class="tit_row">
            <div class="col one">类型/编号</div>
            <div class="col two">法币金额</div>
            <div class="col three">数字货币金额</div>
            <div class="col foure">接收地址</div>
            <div class="col five">付款方式</div>
            <div class="col six">手续费</div>
            <div class="col seven">状态</div>
            <!-- <div class="col eight">{{ $t("orderlist.t13") }}</div> -->
          </div>
          <div class="list">
            <div v-for="(item, index) in orderList" :key="index">
              <div class="defrayType">
                <div class="one">
                  <img
                    class="adv"
                    v-if="item.providerNum == 1"
                    src="@/assets/imgs/cardBuyCoins/adv.png"
                    alt=""
                  />
                  <img
                    class="banxa"
                    v-if="item.providerNum == 2"
                    src="@/assets/imgs/cardBuyCoins/banxa.png"
                    alt=""
                  />
                </div>
                <div class="two">
                  {{ item.createTime }}
                </div>
                <div class="three">
                  {{ item.address }}
                  <img
                    class="copy"
                    src="@/assets/imgs/cardBuyCoins/copy.png"
                    alt=""
                    @click.stop="copy(item.address)"
                  />
                </div>
              </div>
              <div class="li">
                <div class="col one two_row">
                  <img class="unitImg" :src="item.unitUrl" alt="" />
                  {{ item.unit }}
                </div>
                <div class="col two">{{ item.fiatAmount }}{{ item.fiat }}</div>
                <div class="col three">
                  {{ item.unitAmount }}
                </div>

                <div class="col foure">
                  {{ item.address }}
                </div>

                <div class="col five">
                  <div v-if="item.paymentMethod == 1">
                    <img
                      class="visa"
                      src="@/assets/imgs/cardBuyCoins/visa.png"
                      alt=""
                    />
                    <img
                      class="wsd"
                      src="@/assets/imgs/cardBuyCoins/wsd.png"
                      alt=""
                    />
                  </div>
                  <div v-if="item.paymentMethod == 2">
                    <img
                      class="iPhone"
                      src="@/assets/imgs/cardBuyCoins/apple_pay.png"
                      alt=""
                    />
                  </div>
                </div>

                <div class="col six two_row">
                  {{ item.fee }}{{ item.feeUnit }}
                </div>
                <div class="col seven two_row" v-if="item.status == 1">
                  {{ $t("cardBuyCoins.t27") }}
                </div>
                <div class="col seven two_row" v-if="item.status == 2">
                  {{ $t("cardBuyCoins.t28") }}
                </div>
                <div class="col seven two_row" v-if="item.status == 3">
                  {{ $t("cardBuyCoins.t29") }}
                </div>
                <div class="col seven two_row" v-if="item.status == 4">
                  {{ $t("cardBuyCoins.t30") }}
                </div>
                <div class="col seven two_row" v-if="item.status == 5">
                  {{ $t("cardBuyCoins.t31") }}
                </div>

                <!-- <div class="col eight">{{ item.createTime }}</div> -->
              </div>
            </div>
          </div>
          <listNone
            v-if="!orderList.length && loading"
            :text="$t('orderlist.t21')"
          />
          <div class="pagination_row" v-if="orderList.length">
            <el-pagination
              background
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              :current-page.sync="params.pageNo"
              :page-size="params.pageSize"
              layout="prev, pager, next"
              :total="totalNum"
            >
            </el-pagination>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import myutils from "@/lib/utils/myutils.js";
export default {
  data() {
    return {
      totalPage: 10,
      totalNum: 10,
      loading: false,

      curCoin: 0, //tab栏当前币种
      orderStatusList: [
        { id: 1, name: "进行中" },
        { id: 2, name: "全部订单" }
      ],
      params: {
        type: "-1",
        unitUrl: "-1",
        pageNo: 1,
        pageSize: 6
      },
      coinList: [],
      orderList: [],
      typeList: [
        {
          id: "-1",
          label: this.$t("orderlist.t25")
        },
        {
          id: "1",
          label: "BANXA"
        },
        {
          id: "2",
          label: "ADVcash"
        }
      ]
    };
  },
  created() {
    this.getCoinlist();
  },
  methods: {
    // 复制
    copy(value) {
      const copyMsg = myutils.h5Copy(value);
      this.$message({
        type: copyMsg == 1 ? "success" : "error",
        message:
          copyMsg == 1 ? this.$t("orderdetail.t70") : this.$t("orderdetail.t71")
      });
    },
    //顶部状态切换
    tabStatus(index) {
      this.curCoin = index;
      console.log("顶部", this.curCoin);
      this.params.pageNo = 1;
      this.getOrderList();
    },

    //服务商切换
    tabType(value) {
      this.params.pageNo = 1;
      this.params.type = value;

      this.tabParams();
    },
    //下拉框切换
    tabParams(value) {
      console.log("币种切换", value);
      this.coinList.forEach(ele => {
        if (ele.id == value) {
          this.params.unitUrl = ele.unit;
        }
      });

      this.params.pageNo = 1;
      this.params.pageNo = 1;
      this.getOrderList();
    },

    // 订单列表
    getOrderList() {
      var that = this;
      var newParams = {};

      if (this.params.unitUrl != -1) {
        newParams.unitUrl = this.params.unitUrl;
      }
      newParams.pageNo = this.params.pageNo;
      newParams.pageSize = this.params.pageSize;
      // newParams.orderSn = this.params.orderSn;

      if (this.params.type != -1) {
        newParams.type = this.params.type;
      }
      console.log(newParams);
      that.$Server
        .post("/ucenter/web/creditCard/orderList", newParams)
        .then(res => {
          // that.$store.commit("user/updateLoading", false);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            console.log("列表-----------", resData);

            that.totalPage = resData.totalPages;
            that.totalNum = resData.totalElements;

            that.orderList = resData.content || [];
            console.log(" that.orderList", that.orderList);
            // that.orderList = [
            //   {
            //     address: "09380jkjlj…0395jj",
            //     createTime: "2021-12-22",

            //     fee: "14,389,298 ",

            //     feeUnit: "CNY",

            //     fiat: " CNY",

            //     fiatAmount: "100,000,000",

            //     id: 1,
            //     num: "1111",

            //     paymentMethod: 2,

            //     providerNum: 1,

            //     status: 1,

            //     uid: 2,

            //     unit: "USDT",

            //     unitAmount: "14,389,298 USDT"
            //   },
            //   {
            //     address: "09380jkjlj…0395jj",
            //     createTime: "2021-12-22",

            //     fee: "14,389,298 ",

            //     feeUnit: "CNY",

            //     fiat: " CNY",

            //     fiatAmount: "100,000,000",

            //     id: 2,
            //     num: "1111",

            //     paymentMethod: 1,

            //     providerNum: 2,

            //     status: 1,

            //     uid: 2,

            //     unit: "USDT",

            //     unitAmount: "14,389,298 USDT"
            //   }
            // ];
            console.log(" that.orderList", that.orderList);
            console.log("resData", resData);
            that.loading = true;
          } else {
            console.log("res.data.message", res.data.message);
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 获取币种列表
    getCoinlist() {
      var that = this;
      that.$Server
        .post("/pass/otc/coin/list")
        .then(res => {
          if (res.data.code == 0) {
            var resData =
              res && res.data && res.data.data && res.data.data.coin
                ? res.data.data.coin
                : [];
            that.coinList = resData;
            var all = {
              unit: this.$t("orderlist.t25"),
              id: -1
            };
            that.coinList.unshift(all);
            that.params.unitUrl = that.coinList[0].id;
          } else {
            that.$message.error(res.data.message);
          }

          that.getOrderList();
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
  }
};
</script>
<style lang="less" scoped>
.card_manage_page {
  width: 100%;
  padding: 20px 0 76px;
  box-sizing: border-box;
  // background: linear-gradient(270deg, #5cfae4 0%, #4b5aff 100%);
  background-color: #eef7fe;
  .page_container {
    margin: 0 auto;
    width: 1200px;

    .top_block {
      width: 100%;
      .top_row {
        display: flex;
        align-items: center;
        padding: 0 24px;
        box-sizing: border-box;
        width: 100%;
        height: 54px;
        // background: rgba(8, 11, 122, 0.51);
        background-color: #6883e3;
        border-radius: 9px 9px 0px 0px;
        .trade_cate {
          flex: 1;
          height: 100%;
          display: flex;
          align-items: center;
          .li {
            margin-right: 66px;
            padding: 4px 0 4px;
            box-sizing: border-box;
            border-bottom: 3px solid transparent;
            cursor: pointer;

            font-size: 14px;

            font-weight: 500;
            color: #bdcdff;
            &.active {
              color: #ffffff;
              border-color: #5cfae4;
              transition: all 0.5s ease;
            }
          }
        }
      }
      .bottom_row {
        display: flex;
        align-items: center;
        padding: 0 24px;
        box-sizing: border-box;
        width: 100%;
        height: 52px;
        // background: rgba(255, 255, 255, 0.51);
        background-color: #bfcbf3;
        border-radius: 0px 0px 9px 9px;
        .li {
          margin-right: 48px;
          display: flex;
          align-items: center;
          .name {
            margin-right: 10px;
            font-size: 14px;

            font-weight: 500;
            color: #ffffff;
          }
          .select_box {
            width: 120px;
            height: 32px;
            .el-select {
              // width: 100%;
              height: 100%;
              .el-input {
                height: 100%;
                input {
                  padding-left: 10px;
                  height: 100%;
                  outline: none;
                  border: none;
                }

                .el-select__caret {
                  line-height: 32px;
                }
              }
            }
          }
        }
      }
    }
    .bottom_block {
      height: 824px;
      background: #ffffff;
      border-radius: 9px;
      .list_container {
        margin-top: 20px;
        padding: 26px 24px;
        box-sizing: border-box;
        width: 100%;
        .tit_row {
          width: 100%;
          display: flex;
          align-items: center;
          // justify-content: space-between;
          padding-bottom: 20px;
          padding-left: 10px;
          .col {
            font-size: 14px;

            font-weight: 500;
            color: #999999;
            &.one {
              // padding-left: 10px;
              width: 170px;
            }
            &.two {
              width: 170px;
            }
            &.three {
              width: 150px;
            }
            &.foure {
              width: 170px;
            }
            &.five {
              width: 155px;
            }
            &.six {
              width: 160px;
            }
            &.seven {
              width: 177px;
              // text-align: center;
            }
            // &.eight {
            //   width: 180px;
            //   text-align: right;
            // }
            &.nine {
              flex: 1;
            }
          }
        }
        .list {
          width: 100%;
          font-size: 14px;

          .defrayType {
            display: flex;
            align-items: center;
            height: 42px;
            padding-left: 10px;
            // background: #f1f4f6;
            border-radius: 6px;
            background: rgba(#f1f4f6, 0.35);
            .one {
              // padding-left: 10px;
              width: 170px;
              .adv {
                width: 86px;
                height: 16px;
              }
              .banxa {
                width: 72px;
                height: 12px;
              }
            }
            .two {
              font-size: 12px;
              font-family: PingFangSC-Medium, PingFang SC;
              font-weight: 500;
              color: #505050;
              line-height: 12px;
              width: 170px;
            }
            .three {
              width: 770px;
              text-align: end;
              .copy {
                width: 14px;
                height: 14px;
              }
            }
          }
          .li {
            padding-left: 10px;
            height: 56px;
            background: #ffffff;
            display: flex;
            align-items: center;
            // border-bottom: 1px solid #e0e0e0;
            box-sizing: border-box;

            font-family: PingFangSC-Medium, PingFang SC;
            font-weight: 500;
            color: #333333;
            line-height: 14px;
            .two_row {
              .first {
                margin-bottom: 4px;
                font-size: 14px;

                font-weight: 500;
                color: #333333;
              }
              .second {
                font-size: 12px;

                font-weight: 500;
                color: #999999;
              }
            }
            .one {
              // padding-left: 10px;
              width: 170px;
              font-size: 16px;
              cursor: pointer;
              &:hover {
                color: #0f44e4;
              }
              display: flex;
              justify-content: flex-start;
              align-items: center;
              .unitImg {
                width: 24px;
                height: 24px;
                padding-right: 8px;
              }
            }
            .two {
              width: 170px;
              font-size: 14px;
            }
            .three {
              width: 150px;
              font-size: 14px;
            }
            .foure {
              width: 170px;
              font-size: 14px;
            }
            .five {
              width: 155px;
              font-size: 14px;
              .visa {
                width: 34px;
                height: 11px;
              }
              .wsd {
                width: 17px;
                height: 14px;
              }
              .iPhone {
                width: 34px;
                height: 15px;
              }
            }
            .six {
              width: 160px;
              font-size: 14px;
            }
            .seven {
              width: 177px;
              font-size: 14px;
              // text-align: center;
              .second {
                color:var(--font-primary-color);
              }
            }
            // .eight {
            //   width: 180px;
            //   text-align: right;
            // }
            .nine {
              flex: 1;
            }
            .two {
              .first {
                margin-bottom: 10px;
                .tit {
                  font-size: 14px;

                  font-weight: 500;
                  color: #00c27a;
                }
                .desc {
                  font-size: 14px;

                  font-weight: 500;
                  color: #333333;
                }
              }
              .second {
                font-size: 12px;

                font-weight: 500;
                color: #999999;
              }
            }

            .three {
              display: flex;
              align-items: center;
            }
            .six {
              font-size: 14px;

              font-weight: 500;
              color: #333333;
            }
            .seven {
              .el-switch {
                width: 34px;
                height: 20px;
              }
            }
            // .eight {
            //   font-size: 14px;

            //   font-weight: 500;
            // }
            .nine {
              flex: 1;
            }
            .color-a {
              font-size: 14px;

              font-weight: 500;
              color: #e45555;
            }
            .color-b {
              font-size: 14px;

              font-weight: 500;
              color:var(--font-primary-color);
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
  }
}
</style>
