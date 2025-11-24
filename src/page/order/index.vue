<template>
  <div class="ad_manage_page">
    <!-- <vue-element-loading
      :active="this.$store.state.user.vueElementLoading"
      spinner="bar-fade-scale"
      color="#3967f1"
      size="64"
      :is-full-screen="true"
    /> -->
    <div class="page_container maxWidth sides">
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
            <div class="name">{{ $t("orderlist.t1") }}</div>
            <div class="select_box">
              <el-select
                v-model="curType"
                :placeholder="$t('orderlist.t2')"
                @change="tabType()"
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

          <div class="li">
            <div class="name">{{ $t("orderlist.t3") }}</div>
            <div class="select_box">
              <el-select
                v-model="params.coin"
                :placeholder="$t('orderlist.t2')"
                @change="tabParams()"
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
            <div class="name">{{ $t("orderlist.t4") }}</div>
            <div class="select_box">
              <el-select
                v-model="params.fiat"
                :placeholder="$t('orderlist.t2')"
                @change="tabParams('fiat')"
              >
                <el-option
                  v-for="item in fiatCoinList"
                  :key="item.name"
                  :label="item.name"
                  :value="item.name"
                >
                </el-option>
              </el-select>
            </div>
          </div>

          <div class="li" v-if="params.classify == 1 || params.classify == 4">
            <div class="name">{{ $t("orderlist.t5") }}</div>
            <div class="select_box">
              <el-select
                v-model="params.status"
                :placeholder="$t('orderlist.t2')"
                @change="tabParams()"
              >
                <el-option
                  v-for="item in rightStatusList"
                  :key="item.id"
                  :label="item.name"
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
            <div class="col one">{{ $t("orderlist.t6") }}</div>
            <div class="col two">{{ $t("orderlist.t7") }}</div>
            <div class="col three">{{ $t("orderlist.t8") }}</div>
            <div class="col foure">{{ $t("orderlist.t9") }}</div>
            <div class="col five">{{ $t("orderlist.t10") }}</div>
            <div class="col six">{{ $t("orderlist.t11") }}</div>
            <div class="col seven">{{ $t("orderlist.t12") }}</div>
            <div class="col eight">{{ $t("orderlist.t13") }}</div>
          </div>
          <div class="list">
            <div class="li" v-for="(item, index) in orderList" :key="index">
              <div class="col one two_row" @click.stop="toOrderDetail(item)">
                {{ item.orderSn }}
              </div>

              <div class="col two">
                <div class="first" style="margin-bottom: 0px">
                  <span class="tit" v-if="item.type == 0">{{
                    $t("orderlist.t14")
                  }}</span>
                  <span
                    class="tit"
                    v-if="item.type == 1"
                    >{{ $t("orderlist.t15") }}</span
                  >
                  <span class="desc"> {{ item.unit }}</span>
                </div>
              </div>

              <div class="col three color-a" v-if="item.status == 0">
                {{ $t("orderlist.t16") }}
              </div>
              <div class="col three color-a" v-if="item.status == 1">
                {{ $t("orderlist.t17") }}
              </div>
              <div class="col three color-a" v-if="item.status == 2">
                {{ $t("orderlist.t18") }}
              </div>
              <div class="col three color-a" v-if="item.status == 3">
                {{ $t("orderlist.t19") }}
              </div>
              <div class="col three color-a" v-if="item.status == 4">
                {{ $t("orderlist.t20") }}
              </div>

              <div class="col foure">
                <div class="first color-b">
                  {{ item.money | formatFiatNumber }} {{ item.country }}
                  <!-- {{ 10.1000000|formatFiatNumber }} {{ item.country }} -->
                </div>
              </div>

              <div class="col five">
                {{ item.price | formatFiatNumber }} {{ item.country }}
              </div>

              <div class="col six two_row">
                <div class="first">
                  {{ item.amount | formatNumber }} {{ item.unit }}
                </div>
                <div
                  class="second"
                  v-if="item.commission || item.commission === 0"
                >
                  {{ item.commission | formatNumber }} {{ item.unit }}
                </div>
              </div>

              <div class="col seven two_row">
                <div class="first">{{ item.otherSide }}</div>
                <div
                  class="second"
                  style="color:#999;"
                  v-if="
                    !item.otherRealName || item.otherRealName === 'nullnull'
                  "
                >
                  --
                </div>
                <div class="second" v-else>{{ item.otherRealName }}</div>
              </div>

              <div class="col eight">{{ item.createTime|globalFiltime }}</div>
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
              :current-page.sync="params.pageModel.pageNo"
              :page-size="params.pageModel.pageSize"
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
// import VueElementLoading from "vue-element-loading";
export default {
  // components: { VueElementLoading },
  data() {
    return {
      totalPage: 10,
      totalNum: 10,
      isLast: false,
      loading: false,

      curCoin: 0, //tab栏当前币种
      orderStatusList: [
        { id: 1, name: this.$t("orderlist.t22") },
        { id: 2, name: this.$t("orderlist.t23") },
        { id: 3, name: this.$t("orderlist.t24") },
        { id: 4, name: this.$t("orderlist.t25") }
      ],
      rightStatusList: [
        { id: -1, name: this.$t("orderlist.t25") },
        // { id: 0, name: "已取消" },
        { id: 1, name: this.$t("orderlist.t17") },
        { id: 2, name: this.$t("orderlist.t18") },
        //{ id: 3, name: "已完成" },
        { id: 4, name: this.$t("orderlist.t20") }
      ],
      curBtn: 1, //当前按钮,0全部下架,1,发布
      params: {
        merchant: false,
        type: "-1",
        status: -1,
        classify: 1,
        // orderSn: "",
        pageModel: {
          pageNo: 1,
          pageSize: 10
        }
      },
      fiatCoinList: [],
      curFiatItem: {}, //当前法币,符号等信息
      coinList: [],
      orderList: [],
      curType: "-1",
      typeList: [
        {
          id: "-1",
          label: this.$t("orderlist.t25")
        },
        {
          id: "0",
          label: this.$t("orderlist.t14")
        },
        {
          id: "1",
          label: this.$t("orderlist.t15")
        }
      ],

      currentPage: 3
    };
  },
  created() {
    // this.$store.commit("user/updateLoading", true);
    if (this.$route.query.from && this.$route.query.from == "finish") {
      this.tabStatus(1);
    }

    // if (this.gloablUserInfo.memberLevel == 3) {
    //   this.params.merchant = true;
    // } else {
    //   this.params.merchant = false;
    // }

    this.getCoinAndFiat();
  },
  methods: {
    //顶部状态切换
    tabStatus(index) {
      this.curCoin = index;
      this.params.pageModel.pageNo = 1;
      this.params.classify = this.orderStatusList[index].id;
      this.params.status = -1;
      this.getOrderList();
    },
    // 跳转订单详情页
    toOrderDetail(item) {
      var send = {
        orderSn: item.orderSn
      };
      if (item.otherAvatar) {
        send.leftIcon = item.otherAvatar;
      }
      this.$router.push({
        path: "/order/detail",
        query: send
      });
    },
    //买卖切换
    tabType() {
      this.params.pageModel.pageNo = 1;
      this.params.type = this.curType;


      this.tabParams();
    },
    //下拉框切换
    tabParams(value) {
      if (value == "fiat") {
        this.fiatCoinList.forEach(ele => {
          if (ele.name == this.params.fiat) {
            this.curFiatItem = ele;
          }
        });
      }
      this.params.pageModel.pageNo = 1;
      this.params.pageModel.pageNo = 1;
      this.getOrderList();
    },

    // 订单列表
    getOrderList() {
      var that = this;
      var newParams = {};
      //newParams.merchant = this.params.merchant;
      newParams.merchant = false;

      if (this.params.coin != -1) {
        newParams.coinId = this.params.coin;
      }
      if (this.params.fiat != this.$t("orderlist.t25")) {
        newParams.fiat = this.params.fiat;
      }

      newParams.pageModel = this.params.pageModel;
      // newParams.orderSn = this.params.orderSn;

      if (this.params.classify != 4) {
        newParams.classify = this.params.classify;
      }
      if (this.curType != -1) {
        newParams.type = this.curType;
      }
      if (this.params.status != -1) {
        newParams.status = this.params.status;
      }
      that.$Server
        .post("/pass/order/userMerchant", newParams)
        .then(res => {
          // that.$store.commit("user/updateLoading", false);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.totalPage = resData.totalPages;
            that.totalNum = resData.totalElements;
            that.isLast = resData.last;

            that.orderList = resData.content || [];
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
    // 获取币种列表,及参考价
    getCoinAndFiat() {
      var that = this;
      Promise.all([this.getFiatlist(), this.getCoinlist()])
        .then(res => {
          if (res[0].data.code == 0) {
            var resData =
              res[0] && res[0].data && res[0].data.data && res[0].data.data.fiat
                ? res[0].data.data.fiat
                : [];
            that.fiatCoinList = resData;
            var all = {
              name: this.$t("orderlist.t25"),
              id: -1
            };
            that.fiatCoinList.unshift(all);
            that.curFiatItem = that.fiatCoinList[0];
            that.params.fiat = that.fiatCoinList[0].name;
          } else {
            that.$message.error(res[0].data.message);
          }

          if (res[1].data.code == 0) {
            var resData =
              res[1] && res[1].data && res[1].data.data && res[1].data.data.coin
                ? res[1].data.data.coin
                : [];
            that.coinList = resData;
            var all = {
              unit: this.$t("orderlist.t25"),
              id: -1
            };
            that.coinList.unshift(all);
            that.params.coin = that.coinList[0].id;

          } else {
            that.$message.error(res[1].data.message);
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
.ad_manage_page {
  width: 100%;
  padding: 20px 0 76px;
  box-sizing: border-box;
  // background: linear-gradient(270deg, #5cfae4 0%, #4b5aff 100%);
  background-color: #fff;
  .page_container {
    

    .top_block {
      width: 100%;
      .top_row {
        display: flex;
        align-items: center;
        padding: 0 24px;
        box-sizing: border-box;
        width: 100%;
        border-bottom: 1px solid #F4F6F8;
        // height: 54px;
        // background: rgba(8, 11, 122, 0.51);
        // background-color: #6883e3;
        border-radius: 9px 9px 0px 0px;
        .trade_cate {
          flex: 1;
          height: 100%;
          display: flex;
          align-items: center;
          .li {
            margin-right: 41px;
            padding: 17px 0 17px;
            box-sizing: border-box;
            border-bottom: 3px solid transparent;
            cursor: pointer;
            font-size: 14px;
            font-family: DIN-Regular, DIN;
            font-weight: 400;
            color: rgba(0,0,0,0.45);
            &.active {
              color: rgba(0,0,0,0.85);;
              border-color: var(--border-primary-color);;;
              transition: all 0.5s ease;
            }
          }
        }
      }
      .bottom_row {
        display: flex;
        align-items: center;
        padding: 24px 24px 0;
        box-sizing: border-box;
        width: 100%;
        // background: rgba(255, 255, 255, 0.51);
        // background-color: #bfcbf3;
        // border-radius: 0px 0px 9px 9px;
        .li {
          margin-right: 24px;
          display: flex;
          align-items: flex-start;
          flex-direction: column;
          .name {
            height: 17px;
            font-size: 14px;
            font-family: DIN-Regular, DIN;
            font-weight: 400;
            color: rgba(0,0,0,0.45);
            line-height: 17px;
          }
          .select_box {
            width: 160px;
            height: 40px;
            background:  rgba(0,0,0,0.04);;
            border-radius: 20px;
            margin-top: 8px;
            /deep/ .el-select {
              // width: 100%;
              height: 100%;
              .el-input {
                height: 100%;
                background-color:transparent;
                input {
                  padding-left: 10px;
                  background-color:transparent;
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
      /* height: 824px; */
      background: #ffffff;
      border-radius: 9px;
      min-height: 400px;
      .list_container {
        // margin-top: 20px;
        padding: 20px 24px;
        box-sizing: border-box;
        width: 100%;
        .tit_row {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          .col {
            font-size: 14px;

            font-weight: 500;
            color: #999999;
            &.one {
              width: 170px;
            }
            &.two {
              width: 110px;
            }
            &.three {
              width: 105px;
            }
            &.foure {
              width: 140px;
            }
            &.five {
              width: 155px;
            }
            &.six {
              width: 160px;
            }
            &.seven {
              width: 130px;
              /* text-align: center; */
            }
            &.eight {
              width: 180px;
              text-align: right;
            }
            &.nine {
              flex: 1;
            }
          }
        }
        .list {
          width: 100%;
          font-size: 14px;
          .li {
            height: 68px;
            background: #ffffff;
            display: flex;
            align-items: center;
            border-bottom: 1px solid #F4F6F8;
            box-sizing: border-box;
            justify-content: space-between;
            font-size: 14px;
            font-weight: 400;
            color: rgba(0,0,0,0.85);
            line-height: 18px;
            .two_row {
              .first {
                margin-bottom: 4px;
                font-size: 14px;

                font-weight: 500;
                /* color: #333333; */
              }
              .second {
                /* font-size: 12px;

                font-weight: 500;
                color: #999999; */
              }
            }
            .one {
              width: 170px;
              cursor: pointer;
              &:hover {
                color: #0f44e4;
              }
            }
            .two {
              width: 110px;
            }
            .three {
              width: 105px;
            }
            .foure {
              width: 140px;
            }
            .five {
              width: 155px;
            }
            .six {
              width: 160px;
            }
            .seven {
              width: 130px;
              /* text-align: center; */
              .second {
                color: var(--font-primary-color);
              }
            }
            .eight {
              width: 180px;
              text-align: right;
            }
            .nine {
              flex: 1;
            }
            .two {
              .first {
                margin-bottom: 10px;
                .tit {
                  font-size: 14px;

                  font-weight: 500;
                  /* color: #00c27a; */
                }
                .desc {
                  font-size: 14px;

                  font-weight: 500;
                  /* color: #333333; */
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
            .eight {
              font-size: 14px;

              font-weight: 500;
            }
            .nine {
              flex: 1;
            }
            .color-a {
              font-size: 14px;

              font-weight: 500;
              /* color: #e45555; */
            }
            .color-b {
              font-size: 14px;

              font-weight: 500;
              /* color:var(--font-primary-color); */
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
