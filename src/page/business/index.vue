<template>
  <div class="business_page">
    <vue-element-loading
      :active="this.$store.state.user.vueElementLoading"
      spinner="bar-fade-scale"
      color="#07F0FF"
      size="64"
      :is-full-screen="true"
    />
    <!-- 总余额 -->
    <div class="business_Balance maxWidth">
      <div class="asset">
        <div class="first">
          <div class="text">{{ $t("business.t1") }}</div>
          <img
            v-if="showAmount"
            @click.stop="showAmount = false"
            src="@/assets/imgs/currency/eyes.png"
            alt=""
          />
          <img
            v-if="!showAmount"
            @click.stop="showAmount = true"
            src="@/assets/imgs/currency/close_eyes.png"
            alt=""
          />
        </div>
        <div class="second">
          <div class="tit" v-if="showAmount">
            {{ assetsData.coinAmount | formatNumber }} BTC
          </div>
          <div class="tit" v-if="!showAmount">***</div>
          <div class="desc" v-if="showAmount">
            ≈ {{ assetsData.fiatAmount | formatFiatNumber }}
            {{ curFiat.name }}
          </div>
          <div class="desc" v-if="!showAmount">≈ ***</div>
        </div>
        <div class="three">
        </div>
      </div>
    </div>
    <!-- 总余额/ -->

    <div class="business_container maxWidth sides">
      <!-- 列表 -->
      <div class="bottom_section_page">
        <div class="left_section">
          <div class="block_tit_row">
            <div class="block_tit">{{ $t("admanage.t22") }}</div>
            <!-- <router-link to="/admanage" class="right_all">{{
              $t("business.t36")
            }}</router-link> -->
            <router-link v-if="adList.length" to="/admanage" class="right_all">{{
              $t("business.t24")
            }}</router-link>
          </div>
          <div class="list_box">
            <div class="tit_row">
              <div class="col one">{{ $t("business.t14") }}</div>
              <div class="col two">{{ $t("business.t15") }}</div>
              <div class="col three">{{ $t("business.t16") }}</div>
              <!-- <div class="col foure">支付方式</div> -->
              <!-- <div class="col five">操作</div> -->
              <div class="col foure">{{ $t("business.t17") }}</div>
            </div>
            <div class="list" v-if="adList.length">
              <div class="li" v-for="(item, index) in adList" :key="index">
                <div class="col one">
                  <!-- <div class="first">
                    {{ item.createTime.toString().slice(11) }}
                  </div>
                  <div class="second">
                    {{ item.createTime.toString().slice(0, 10) }}
                  </div> -->

                  <div class="first">
                    {{ item.createTime | globalFiltimeDay }}
                    {{ item.createTime | globalFiltimeS }}
                  </div>
                  <!-- <div class="second">
                      {{ item.createTime | globalFiltimeS }}
                  </div> -->
                </div>

                <div class="col two">
                  <div class="first">
                    <span class="tit" v-if="item.advertiseType == 0">{{
                      $t("business.t18")
                    }}</span>
                    <span class="tit red" v-if="item.advertiseType == 1">{{
                      $t("business.t19")
                    }}</span>
                    <span class="desc">{{ item.coinUnit }}</span>
                  </div>
                  <div class="second">
                    {{ item.price | formatFiatNumber }} {{ item.fiat }}
                  </div>
                </div>

                <div class="col three">{{ item.quantity | formatNumber }}</div>

                <div class="col foure">
                  <div class="status_icon green" v-if="item.status == 0"></div>
                  <div class="status_icon yellow" v-if="item.status == 1"></div>
                  <div class="status_icon red" v-if="item.status == 2"></div>
                  <div class="status_icon grey" v-if="item.status == 4"></div>
                  <div class="text" v-if="item.status == 0">
                    {{ $t("business.t20") }}
                  </div>
                  <div class="text" v-if="item.status == 1">
                    {{ $t("business.t21") }}
                  </div>
                  <div class="text" v-if="item.status == 2">
                    {{ $t("business.t22") }}
                  </div>
                  <div class="text" v-if="item.status == 4">
                    {{ $t("business.t23") }}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <listNone v-if="!adList.length" :text="$t('admanage.t21')" />
          <!-- <router-link v-if="adList.length" to="/admanage" class="read_more">{{
            $t("business.t24")
          }}</router-link> -->
        </div>
        <div class="right_section">
          <div class="block_tit">
            {{ $t("business.t25") }}
            <router-link
            v-if="orderList.length"
            to="/order/index"
            class="read_more"
            >{{ $t("business.t35") }}</router-link
          >
          </div>
          <div class="list_box">
            <div class="tit_row">
              <div class="col one">{{ $t("business.t14") }}</div>
              <div class="col two">{{ $t("business.t15") }}</div>
              <div class="col sell_three">{{ $t("business.t26") }}</div>
              <div class="col sell_foure">{{ $t("business.t27") }}</div>
              <div class="col sell_five">{{ $t("business.t28") }}</div>
            </div>
            <div class="list" v-if="orderList">
              <div class="li" v-for="(item, index) in orderList" :key="index">
                <div class="col one">
                  <!-- <div class="first">
                    {{ item.createTime.toString().slice(11) }}
                  </div>
                  <div class="second">
                    {{ item.createTime.toString().slice(0, 10) }}
                  </div> -->

                  <div class="first" v-if="item.createTime">
                    {{ item.createTime | globalFiltimeDay }}
                    {{ item.createTime | globalFiltimeS }}
                  </div>
                  <!-- <div class="second" v-if="item.createTime">
                    {{ item.createTime | globalFiltimeS }}
                  </div> -->
                </div>

                <div class="col two">
                  <div class="first">
                    <span class="tit" v-if="item.type == 0">{{
                      $t("business.t18")
                    }}</span>
                    <span class="tit" v-if="item.type == 1">{{
                      $t("business.t19")
                    }}</span>
                    <span class="desc">{{ item.unit }}</span>
                  </div>
                  <div class="second">
                    {{ item.price | formatFiatNumber }}{{ item.country }}
                  </div>
                </div>
                <div class="col sell_three">
                  <div class="first">{{ item.otherSide }}</div>
                  <div class="second">{{ item.otherRealName }}</div>
                </div>
                <div class="col sell_foure">
                  <div class="first">
                    {{ item.amount | formatNumber }} {{ item.unit }}
                  </div>
                  <div
                    class="second"
                    v-if="item.commission || item.commission === 0"
                  >
                    {{ item.commission | formatNumber }}{{ item.unit }}
                  </div>
                </div>
                <div class="col sell_five">
                  <div class="first">
                    {{ item.money | formatFiatNumber }} {{ item.country }}
                  </div>
                  <div class="second grey" v-if="item.status == 0">
                    {{ $t("business.t29") }}
                  </div>
                  <div class="second" v-if="item.status == 1">
                    {{ $t("business.t30") }}
                  </div>
                  <div class="second" v-if="item.status == 2">
                    {{ $t("business.t31") }}
                  </div>
                  <div class="second" v-if="item.status == 3">
                    {{ $t("business.t32") }}
                  </div>
                  <div class="second red" v-if="item.status == 4">
                    {{ $t("business.t33") }}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <listNone v-if="!orderList.length" :text="$t('business.t34')" />

        </div>
      </div>
      <!-- 列表/ -->
      <!-- 图表 -->
      <div class="top_section_page">
        <!-- <div class="left">
          <div class="asset">
            <div class="first">
              <div class="text">{{ $t("business.t1") }}</div>
              <img
                v-if="showAmount"
                @click.stop="showAmount = false"
                src="@/assets/imgs/currency/eyes.png"
                alt=""
              />
              <img
                v-if="!showAmount"
                @click.stop="showAmount = true"
                src="@/assets/imgs/currency/close_eyes.png"
                alt=""
              />
            </div>
            <div class="second">
              <div class="tit" v-if="showAmount">
                {{ assetsData.coinAmount | formatNumber }} BTC
              </div>
              <div class="tit" v-if="!showAmount">***</div>
              <div class="desc" v-if="showAmount">
                ≈ {{ assetsData.fiatAmount | formatFiatNumber }}
                {{ curFiat.name }}
              </div>
              <div class="desc" v-if="!showAmount">≈ ***</div>
            </div>
            <div class="three">
            </div>
          </div>
          <div class="coin_list">
            <div class="li" v-for="(item, index) in allCoinList" :key="index">
              <div v-if="!item.icon" class="coin_left blue"></div>
              <img v-if="item.icon" class="coin_left" :src="item.icon" alt="" />
              <div class="coin_center">
                <div class="coin_name">{{ item.coinName }}</div>
                <div class="coin_value" v-if="showAmount">
                  {{ curFiat.symbol }}{{ item.fiatBalance | formatFiatNumber }}
                </div>
                <div class="coin_value" v-else>***</div>
              </div>
              <div class="coin_right" v-if="showAmount">
                {{ item.balance }}
              </div>
              <div class="coin_right" v-else>***</div>
            </div>
          </div>
        </div> -->
        <div class="right">
          <div class="bottom_block">
            <div class="right_new">
              <div class="top_block">
              <!-- <div class="tit">{{ $t("business.t3") }}</div> -->
              <!-- 币种分类 -->
                <div class="trade_cate">
                  <div
                    class="li"
                    :class="{ active: curCoin == index }"
                    v-for="(item, index) in coinList"
                    :key="index"
                    @click.stop="curCoin = index"
                  >
                    {{ item.name }}
                  </div>
                </div>
              </div>
              <div class="left_kline">
                <div class="top_row">
                  <div class="price one">￥--</div>
                  <div class="wave two">--%</div>
                  <div class="high three">{{ $t("business.t4") }} --</div>
                  <div class="low three">{{ $t("business.t5") }} --</div>
                  <div class="day three">24H{{ $t("business.t6") }}</div>
                  <div class="all three">--</div>
                </div>
                <div class="content_box">
                  <img
                    class="k_line"
                    src="@/assets/imgs/business/k_line1.png"
                    alt=""
                  />
                </div>
              </div>
            </div>
            <div class="right_trade">
              <!-- <div class="top_row">{{ $t("business.t7") }}</div> -->
              <div class="content_box">
                <!-- 卖出价格 -->
                <div class="sell_list list_style">
                  <div class="li tit_row">
                    <div class="price_col">{{ $t("business.t8") }}(￥)</div>
                    <div class="number_col">{{ $t("business.t9") }}(USDT)</div>
                    <div class="ad_col">{{ $t("business.t10") }}</div>
                  </div>

                  <div class="li" v-for="(item, index) in 8" :key="index">
                    <div class="price_col">
                      <span class="red">
                        <!-- {{$t('business.t11')}} -->
                        --</span
                      >
                      <!-- <span>--</span> -->
                    </div>
                    <div class="number_col number_col_c">--</div>
                    <div class="ad_col ad_col_c">--</div>
                  </div>
                </div>
                <!-- 买入 -->
                <div class="buy_list list_style">
                  <div class="li" v-for="(item, index) in 7" :key="index">
                    <div class="price_col">
                      <span class="green number_col_c">
                        <!-- {{$t('business.t12')}} -->
                        --</span
                      >
                      <!-- <span> --</span> -->
                    </div>
                    <div class="number_col">--</div>
                    <div class="ad_col">--</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 图表/ -->
    </div>
  </div>
</template>

<script>
import VueElementLoading from "vue-element-loading";
export default {
  components: { VueElementLoading },
  data() {
    return {
      curFiat: {
        name: "",
        symbol: ""
      },
      showAmount: true, //资产显示隐藏
      curCoin: 0, //tab栏当前币种
      coinList: [
        { id: 1, name: "BTC" },
        { id: 2, name: "USDT" },
        { id: 3, name: "ETH" },
        { id: 4, name: "EOS" },
        { id: 5, name: "XRP" },
        { id: 6, name: "LTC" }
      ],
      allCoinList: [], //币种列表
      adList: [],
      orderList: [],
      assetsData: {}
    };
  },
  methods: {
    toAssetPage() {
      this.$router.push({ path: "/userasset" });
    },

    // 法币资产
    getFiatAssets() {
      var that = this;
      var sendParams = {};

      sendParams.coin = "BTC";
      sendParams.type = 1;

      sendParams.fiat = this.gloablCurShowFiat.name.toUpperCase();

      console.log(2233, sendParams);
      that.$store.commit("user/updateLoading", true);
      that.$Server
        .post("/ucenter/web/asset/convert", sendParams)
        .then(res => {
          that.$store.commit("user/updateLoading", false);
          console.log("res.data.", res.data);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            this.assetsData = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 资产
    getAssets(value) {
      var that = this;

      var sendParams = {};
      sendParams.type = 1;
      // sendParams.fiat = "cny";
      sendParams.fiat = this.gloablCurShowFiat.name.toLowerCase();

      if (value == "fiat") {
        that.$store.commit("user/updateLoading", true);
      }
      that.$Server
        .post("/ucenter/web/asset/balance", sendParams)
        .then(res => {
          if (value == "fiat") {
            that.$store.commit("user/updateLoading", false);
          }
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            this.assetsData = resData;
            console.log("this.assetsData ", this.assetsData);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 所有币种资产列表
    getAllAssets() {
      var that = this;

      var sendParams = { type: 1, hideSmall: 0 };

      // sendParams.type = 1;
      // sendParams.hideSmall = 0;
      console.log("sendParams", sendParams);
      that.$Server.post("/ucenter/web/asset/query", sendParams).then(res => {
        if (res.data.code == 0) {
          var resData = res && res.data && res.data.data ? res.data.data : [];
          console.log("web/asset/query", resData);
          that.allCoinList = resData;
        } else {
          // this.$message.error(res.data.message);
        }
      });
    },
    // 广告列表
    getAdList() {
      var that = this;
      var newParams = {
        pageModel: {
          pageNo: 1,
          pageSize: 5
        },
        coin: 0,
        fiat: 0,
        status: 0
      };
      that.$Server
        .post("/pass/advertise/manage/list", newParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData =
              res && res.data && res.data.data && res.data.data.content
                ? res.data.data.content
                : [];

            that.adList = resData;
            console.log("that.adList", that.adList);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 订单列表
    getOrderList() {
      var that = this;
      var newParams = {
        merchant: true, //非商户
        pageModel: {
          pageNo: 1,
          pageSize: 5
        },
        classify: 1
        // orderSn: ""

        // classify: 1,
        // orderSn: "",
        // status: 0,
        // type: 0
      };
      that.$Server
        .post("/pass/order/userMerchant", newParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData =
              res && res.data && res.data.data && res.data.data.content
                ? res.data.data.content
                : [];

            this.orderList = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    }

    // 右侧通知
    // orderMsg() {
    //   this.$notify.info({
    //     title: "新订单消息",
    //     iconClass: "msg_blue",
    //     customClass: "msg_style",
    //     // message: '您的广告有一笔新的法币订单（1048346723624389），请及时处理！'
    //     dangerouslyUseHTMLString: true,
    //     message:
    //       '<p style="font-size: 12px;color:#666;letter-spacing: 0px;">您的广告有一笔新的法币订单<span style="color:#1969F6">(1048346723624389)</span>，请及时处理！</p>'
    //   });
    // }
  },
  created() {
    var localCurFiat =
      localStorage.getItem("curFiatItem") || JSON.stringify("{}");
    localCurFiat = JSON.parse(localCurFiat);

    this.curFiat.name = localCurFiat.name;
    this.curFiat.symbol = localCurFiat.symbol;

    this.getFiatAssets();
    // this.getAssets("fiat");
    // 币种
    this.getAllAssets();
    // 广告
    this.getAdList();
    // 订单
    this.getOrderList();
  }
};
</script>
<style lang="less" scoped>
.msg_blue {
  color:var(--font-primary-color) !important;
}
.msg_style {
  letter-spacing: 0px;
  color: #666;
}
.business_page {
  box-sizing: border-box;
  width: 100%;
  padding: 0 24px;

  // background: linear-gradient(270deg, #5cfae4 0%, #4b5aff 100%);
  background-color: #fff;

  .business_container {
    padding-bottom: 76px;
    .top_section_page {
      display: flex;
      // align-items: center;
      // justify-content: space-between;
      width: 100%;
      min-height: 534px;
      padding-top: 24px;
      .left {
        display: flex;
        flex-direction: column;
        width: 288px;
        height: 100%;
        border-radius: 9px 9px 10px 10px;
        background-color: #6883e3;

        .asset {
          padding: 20px 18px;
          box-sizing: border-box;
          width: 100%;
          // height: 240px;
          flex: 1;
          border-radius: 9px 9px 0px 0px;
          .first {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            .text {
              font-size: 14px;
              font-family: PingFangSC-Semibold, PingFang SC;
              font-weight: 600;
              color: #bdcdff;
            }
            img {
              width: 20px;
              height: 20px;
              cursor: pointer;
            }
          }
          .second {
            margin-top: 20px;
            .tit {
              margin-bottom: 8px;
              font-size: 20px;
              font-family: PingFangSC-Semibold, PingFang SC;
              font-weight: 600;
              color: #ffffff;
            }
            .desc {
              font-size: 14px;
              font-family: PingFangSC-Semibold, PingFang SC;
              font-weight: 600;
              color: #bdcdff;
            }
          }
          .three {
            margin-top: 36px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            .left_text {
              .tit {
                margin-bottom: 14px;
                font-size: 14px;
                font-family: PingFangSC-Semibold, PingFang SC;
                font-weight: 600;
                color: #bdcdff;
              }
              .desc {
                font-size: 20px;
                font-family: PingFangSC-Semibold, PingFang SC;
                font-weight: 600;
                color: #ffffff;
              }
            }
            .right_icon {
              width: 30px;
              height: 30px;
              cursor: pointer;
            }
          }
        }
        .coin_list {
          min-height: 334px;
          background: #fff;
          border-radius: 9px;
          .li {
            height: 64px;
            // padding: 16px 18px;
            padding: 0 18px;
            box-sizing: border-box;
            width: 100%;
            display: flex;
            align-items: center;
            border-bottom: 1px solid #F4F6F8;
            &:last-child {
              border-bottom: none;
            }

            .coin_left {
              margin-right: 8px;
              width: 34px;
              height: 34px;
              border-radius: 50%;
              &.blue {
                background-color:var(--font-primary-color);
              }
            }
            .coin_center {
              .coin_name {
                margin-bottom: 6px;
                font-size: 16px;
                font-family: PingFangSC-Semibold, PingFang SC;
                font-weight: 600;
                color: #333333;
              }
              .coin_value {
                font-size: 12px;

                font-weight: 500;
                color: #666666;
              }
            }
            .coin_right {
              flex: 1;
              // height: 100%;
              text-align: right;
              font-size: 14px;

              font-weight: 500;
              color: #666666;
              word-wrap: break-word;
              word-break: break-all;
              overflow: hidden;
            }
          }
        }
      }

      .right {
        display: flex;
        flex-direction: column;
        width: 100%;
        .top_block {
          margin-bottom: 24px;
          // margin-bottom: 10px;
          // padding: 0 18px;
          // box-sizing: border-box;
          // width: 894px;
          // height: 50px;
          // background-color: #6883e3;
          // border-radius: 9px;
          // display: flex;
          // align-items: center;
          .tit {
            margin-right: 26px;
            font-size: 16px;
            font-family: PingFangSC-Semibold, PingFang SC;
            font-weight: 600;
            color: #ffffff;
          }
          .trade_cate {
            display: flex;
            align-items: center;
            .li {
              height: 22px;
              font-size: 14px;
              font-family: DIN-Regular, DIN;
              font-weight: 400;
              color: rgba(0,0,0,0.85);
              line-height: 22px;
              padding: 5px 16px;
              border-radius: 20px;
              background: rgba(0,0,0,0.04);
              margin-right: 8px;
              // margin-right: 30px;
              // padding: 4px 0 4px;
              // box-sizing: border-box;
              // font-size: 14px;
              // font-family: PingFangSC-Semibold, PingFang SC;
              // font-weight: 600;
              // color: #bdcdff;
              // border-bottom: 3px solid transparent;
              cursor: pointer;
              &.active {
                color: #ffffff;
                transition: all 0.5s ease;
                background-color: #222533;;
              }
            }
          }
        }
        .bottom_block {
          flex: 1;
          display: flex;
          align-items: flex-start;
          width: 100%;
          height: 474px;
          background: #ffffff;
          border-radius: 9px;
          overflow: hidden;
          .left_kline {

            height: 100%;
            /* border-right: 1px solid #F4F6F8; */
            box-sizing: border-box;

            .top_row {
              // padding: 0 60px 0 16px;
              box-sizing: border-box;
              // width: 100%;
              // height: 54px;
              // background: #bfcbf3;
              display: flex;
              align-items: center;
              // justify-content: space-between;
              // color: #ffffff;
              .one {
                height: 30px;
                font-size: 30px;
                font-family: DIN-Medium, DIN;
                font-weight: 500;
                color: #14B298;
                line-height: 30px;
              }
              .two {
                font-size: 12px;
                font-family: DIN-Medium, DIN;
                font-weight: 500;
                color: #14B298;
                line-height: 1;
                margin: 0 50px 0 16px;
              }
              .three {
                font-size: 10px;
                font-family: DIN-Regular, DIN;
                font-weight: 400;
                color: rgba(0,0,0,0.45);
              }
            }
            .content_box {
              width: 100%;
              .k_line {
                width: 100%;
                height: auto;
              }
            }
          }
          .right_trade {
            height: 100%;
            display: flex;
            flex-direction: column;
            margin-left: 20px;

            .top_row {
              // padding: 0 60px 0 16px;
              // box-sizing: border-box;
              // width: 100%;
              // height: 54px;
              // background: #bfcbf3;
              // display: flex;
              // align-items: center;
              // justify-content: space-between;
              // font-size: 16px;
              // font-family: PingFangSC-Semibold, PingFang SC;
              // font-weight: 600;
              // color: #fff;
            }
            .content_box {
              width: 100%;
              flex: 1;
              .list_style {
                padding: 12px 16px;
                box-sizing: border-box;
                &:first-child{
                  padding-top: 0;
                }
                .li {
                  margin-top: 10px;
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  font-size: 12px;

                  font-weight: 500;
                  color: #666666;
                  .price_col {
                    width: 60px;
                    font-size: 12px;
                    font-family: DIN-Regular, DIN;
                    font-weight: 400;
                    color: rgba(0,0,0,0.45);
                    .red {
                      font-size: 12px;
                      font-family: DIN-Regular, DIN;
                      font-weight: 400;
                      color: #F95A50!important;
                    }
                  }
                  .number_col {
                    width: 104px;
                    font-size: 12px;
                    font-family: DIN-Regular, DIN;
                    font-weight: 400;
                    color: rgba(0,0,0,0.45);
                  }
                  .number_col_c {
                    font-size: 12px;
                    font-family: DIN-Regular, DIN;
                    font-weight: 400;
                    color: rgba(0,0,0,0.85);
                  }
                  .ad_col {
                    text-align: right;
                    width: 65px;
                    font-size: 12px;
                    font-family: DIN-Regular, DIN;
                    font-weight: 400;
                    color: rgba(0,0,0,0.45);
                  }
                  .ad_col_c {
                    font-size: 12px;
                    font-family: DIN-Regular, DIN;
                    font-weight: 400;
                    color: rgba(0,0,0,0.85);
                  }

                  &:first-child {
                    margin-top: 0;
                  }
                  & .tit_row {
                    font-size: 12px;

                    font-weight: 500;
                    color: #666666;
                  }
                  .red {
                    margin-right: 14px;
                    color: #e45555;
                  }
                  .green {
                    margin-right: 14px;
                    height: 18px;
                    font-size: 12px;
                    font-family: DIN-Regular, DIN;
                    font-weight: 400;
                    color: #14B298;
                  }
                }
              }
              .buy_list {
                border-top: 1px solid #F4F6F8;
              }
            }
          }
        }
      }
    }
    .right_new {
      width: 84.6%;
      border-right: 1px solid #F4F6F8;
      padding-right: 20px;
    }
    .bottom_section_page {
      display: flex;
      // align-items: center;
      justify-content: space-between;
      width: 100%;
      max-height: 460px;
      /* padding-bottom: 24px; */
      border-bottom: 1px solid rgba(0,0,0,0.06);;
      .block_tit {
        margin-bottom: 30px;
        padding: 0 24px;
        box-sizing: border-box;
        font-size: 24px;

        font-weight: 600;
        color: #000000;
      }
      .left_section {
        flex: 1;
        padding-top: 24px;
        // border-right:1px solid rgba(0,0,0,0.06);
        box-sizing: border-box;
        width: 44%;
        height: 100%;
        background: #ffffff;
        border-radius: 9px;
        display: flex;
        flex-direction: column;
        .block_tit_row {
          margin-bottom: 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 24px;
          font-family: DIN-Bold, DIN;
          font-weight: bold;
          color: rgba(0,0,0,0.85);
          .block_tit {
            margin-bottom: 0;
            padding-left: 0!important;
          }
          .right_all {
            margin-right: 18px;
            font-size: 14px;
            font-weight: 400;
            color: var(--font-primary-color);
          }
        }
        .list_box {
          .tit_row, .list {
            padding-left: 0!important;
          }
        }
        .read_more{
          display: flex;
          box-sizing: border-box;
          margin-top: 8px;
          padding-right: 20px;
        }
      }
      .right_section {
        padding-top: 24px;
        border-left: 1px solid rgba(0,0,0,0.06);
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        width: 56%;
        height: 100%;
        min-height: 400px;
        background: #ffffff;
        .block_tit {
          display: flex;
          justify-content: space-between;
        }
      }
      .list_box {
        width: 100%;
        .tit_row {
          padding: 0 24px;
          box-sizing: border-box;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          .col {
            white-space: nowrap;
            font-size: 14px;

            font-weight: 500;
            color: #999999;
            &.one {
              width: 153px;
            }
            &.two {
              width: 150px;
            }
            &.three {
              width: 176px;
            }
            &.sell_three {
              width: 141px;
            }
            &.foure {
              flex: 1;
              text-align: right;
            }
            &.sell_foure {
              width: 151px;
            }
            &.sell_five {
              flex: 1;
              text-align: right;
            }
            // &.five {
            // width: 56px;
            //  flex: 1;
            // }
            // &.six {
            //   flex: 1;
            // }
          }
        }
        .list {
          display: flex;
          flex-direction: column;
          width: 100%;
          padding: 0 24px;
          box-sizing: border-box;
          .li {
            // padding: 0 18px;
            box-sizing: border-box;
            height: 66px;
            background: #ffffff;
            display: flex;
            align-items: center;
            border-bottom: 1px solid #F4F6F8;
            // &:last-child {
            //   border-bottom: none;
            // }

            .one {
              width: 153px;
              .first {
                margin-bottom: 2px;
                font-size: 14px;

                font-weight: 500;
                /* color: #333333; */
              }
              .second {
                font-size: 10px;

                font-weight: 500;
                /* color: #666666; */
              }
            }
            .two {
              width: 150px;
              .first {
                margin-bottom: 10px;
              }
              .first {
                .tit {
                  margin-right: 4px;
                  font-size: 14px;

                  font-weight: 500;
                  /* color: #00c27a; */
                  &.red {
                    /* color: #e45555; */
                  }
                }
                .desc {
                  font-size: 14px;

                  font-weight: 500;
                  color: #333333;
                }
              }
              .second {
                font-size: 10px;

                font-weight: 500;
                color: #666666;
              }
            }
            .three {
              // width: 206px;
              width: 176px;
              font-size: 14px;

              font-weight: 500;
              color: #333333;
            }
            .sell_three {
              width: 141px;
              .first {
                margin-bottom: 2px;
                font-size: 14px;

                font-weight: 500;
                color: #333333;

                width: 100%;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
              }
              .second {
                font-size: 10px;

                font-weight: 500;
                color:var(--font-primary-color);
              }
            }
            .sell_foure {
              width: 151px;
              .first {
                margin-bottom: 2px;
                font-size: 14px;

                font-weight: 500;
                color: rgba(0,0,0,0.85);
              }
              .second {
                font-size: 10px;

                font-weight: 500;
                color: rgba(0,0,0,0.85);
              }
            }
            .sell_five {
              flex: 1;
              .first {
                width: 100%;
                text-align: right;
                margin-bottom: 2px;
                font-size: 14px;
                white-space: nowrap;

                font-weight: 500;
                color: rgba(0,0,0,0.85);
              }
              .second {
                width: 100%;
                text-align: right;
                font-size: 14px;
                font-weight: 400;
                color: rgba(0,0,0,0.85);
                line-height: 18px;
                /* &.red {
                  color: #e45555;
                }
                &.grey {
                  color: #666666;
                } */
              }
            }
            .foure {
              flex: 1;
              display: flex;
              align-items: center;
              justify-content: flex-end;
              .status_icon {
                margin-right: 6px;
                width: 8px;
                height: 8px;
                border-radius: 50%;

                &.green {
                  background: #00c27a;
                }

                &.yellow {
                  background: #ffc45c;
                }

                &.red {
                  background: #e45555;
                }
                &.grey {
                  background: #999;
                }
              }
              .text {
                font-size: 14px;
                font-weight: 500;
                color: #333333;
                white-space: nowrap;
              }
            }
            // .five {
            //   flex: 1;
            //   .btn {
            //     width: 142px;
            //     height: 32px;
            //     line-height: 32px;
            //     border-radius: 4px;
            //     color: #fff;
            //     text-align: center;
            //     &.green {
            //       background: #00c27a;
            //     }
            //     &.red {
            //       background: #e45555;
            //     }
            //   }
            // }
            // &.active {
            //   .five {
            //     .btn {
            //       background: #b9b9b9;
            //     }
            //   }
            // }
          }
        }
      }
      .read_more {
        flex: 1;
        text-align: right;
        // line-height: 60px;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        width: 100%;
        text-align: center;
        font-size: 14px;

        font-weight: 500;
        color:var(--font-primary-color);
      }
    }
  }
}

// 总余额
.business_Balance {
  padding: 40px 16px;
  box-sizing: border-box;
  border-bottom: 1px solid rgba(0,0,0,0.06);
  .asset {
    display: flex;
    flex-direction: column;
    .first {
      display: flex;
      align-items: center;
      .text {
        font-size: 14px;
        font-family: DIN-Regular, DIN;
        font-weight: 400;
        color: rgba(0,0,0,0.85);
      }
      img{
        width: 17px;
        height: 17px;
        margin-left: 15px;
        margin-right: 27px;
      }
    }
    .second {
      display: flex;
      align-items: flex-end;
      .tit {
        height: 60px;
        font-size: 40px;
        font-family: DIN-Bold, DIN;
        font-weight: bold;
        color: rgba(0,0,0,0.85);
        line-height: 60px;
      }
      .desc {
        font-size: 24px;
        font-family: DIN-Regular, DIN;
        font-weight: 400;
        color: rgba(0,0,0,0.85);
        margin-left: 8px;
        padding-bottom: 10px;
      }
    }
  }
}
</style>
