<template>
  <div class="quicktrade_bar">
    <div class="container maxWidth">
      <div class="left-content">
        <a
          v-for="(item, idx) in links"
          :key="idx"
          :class="{ active: $route.path.indexOf(item.url) != -1 }"
          @click="changeClass(idx, item)"
        >
          <!-- :class="{ active: isActive === idx }" -->
          <!--:href="item.path" :class="{ active: item.regExp.test($route.path) }" -->

          {{ item.label }}
        </a>
      </div>

      <div class="right-content" v-if="hasLogin">
        <div class="user-nav">
          <div
            @click.stop="toBusinessPage()"
            class="a"
            :class="{ active: $route.path.indexOf('/businessmanage') != -1 }"
          >
            {{ $t("bar.t3") }}
          </div>
          <div
            @click.stop="toAddAd()"
            class="a"
            :class="{
              active: $route.path.indexOf('/advertising') != -1
            }"
          >
            {{ $t("bar.t4") }}
          </div>
          <!-- <router-link
            to="/setting"
            :class="{ active: $route.path.indexOf('/setting') != -1 }"
          >
            {{ $t("bar.t5") }}</router-link
          > -->
          <!-- <div
            v-if="gloablUserInfo.memberLevel == 3"
            class="order_a"
            @click.stop="toOrder()"
          >
            <span
              class="click_a"
              :class="{
                active: $route.path.indexOf('/order/businessOrder') != -1
              }"
            >
              {{ $t("bar.t6") }}</span
            >
            <div class="num-icon" v-if="newOrderNum">{{ newOrderNum }}</div>
            <div class="po_list_block" @click.stop>
              <div class="list_tit_row">
                <div class="tit">{{ $t("bar.t7") }}</div>
                <div class="right_check">
                  <span
                    class="iconfont icon-yuanxingweixuanzhong"
                    v-if="!isOrderFilter"
                    @click.stop="fitGetOrderList(true)"
                  ></span>
                  <span
                    class="yes iconfont icon-yuanxingxuanzhongfill"
                    v-if="isOrderFilter"
                    @click.stop="fitGetOrderList(false)"
                  ></span>
                  {{ $t("bar.t8") }}
                </div>
              </div>

              <div class="oreder_list">
                <div
                  class="li"
                  v-for="(item, index) in orderList"
                  :key="index"
                  @click.stop="toOrderDetail(item)"
                >
                  <div class="li_top">
                    <div class="li_top_item">
                      <div class="green" v-if="item.type == 0">
                        {{ $t("bar.t9") }}{{ item.unit }}
                      </div>
                      <div class="red" v-if="item.type == 1">
                        {{ $t("bar.t10") }}{{ item.unit }}
                      </div>
                      <span>
                        {{ $t("bar.t11") }} {{ item.price }}
                        {{ item.country }}</span
                      >
                      <div class="icon"></div>
                    </div>
                    <div class="li_top_item">
                      <div class="right_icon" v-if="!item.avatar && item.name">
                        {{ item.name.slice(0, 1) }}
                      </div>
                      <img
                        class="right_icon"
                        v-if="item.avatar"
                        :src="item.avatar"
                        alt=""
                      />
                      <div class="right_text" v-if="item.otherSide">
                        {{ item.otherSide }}
                      </div>
                    </div>
                  </div>
                  <div class="li_bottom">
                    <div class="li_bottom_item">
                      {{ item.money }}{{ item.country }}
                    </div>
                    <div class="li_bottom_item">
                      <div class="right_text red" v-if="item.status == 0">
                        {{ $t("bar.t12") }}
                      </div>
                      <div class="right_text red" v-if="item.status == 1">
                        {{ $t("bar.t13") }}
                      </div>
                      <div class="right_text red" v-if="item.status == 2">
                        {{ $t("bar.t14") }}
                      </div>
                      <div class="right_text green" v-if="item.status == 3">
                        {{ $t("bar.t17") }}
                      </div>
                      <div class="right_text red" v-if="item.status == 4">
                        {{ $t("bar.t15") }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="list_more_row" @click.stop="toOrder()">
                {{ $t("bar.t16") }}
              </div>
            </div>
          </div> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      newOrderNum: 0, //新订单数量
      // getOrderTimer: null,
      isOrderFilter: false, //是否只显示请支付/请放币
      isActive: 0,
      links: [
        // {
        //   label: this.$t("bar.t1"),
        //   path: "/currency/quicktrade",
        //   url: "currency/quicktrade"
        //   //  regExp: /\/quicktrade/
        // },
        {
          label: this.$t("bar.t2"),
          path: "/currency/freetrade",
          url: "currency/freetrade"
        }
        // {
        //   label: "大宗交易",
        //   path: "/currency/blocktrade"
        // }
      ],
      orderList: []
    };
  },
  filters: {
    filDownTime(value) {
      var m = Math.floor(value / 60);
      var s = value % 60;
      if (m < 10) {
        m = "0" + m;
      }
      if (s < 10) {
        s = "0" + s;
      }
      return m + ":" + s;
    }
  },

  computed: {
    ...mapGetters(["hasLogin"]),
    newOrderStatus() {
      return this.$store.state.user.newOrderStatus;
    },
    gImStsatus() {
      return this.$store.state.user.imStatus;
    },
    lanText() {
      return this.$store.state.user.lanText;
    }
  },
  watch: {
    lanText(value) {
      console.log("value--改变了", value);
    },

    // im推送类型
    gImStsatus(value) {
      // 新单或订单状态改变
      if (value.typeu === 47 || value.typeu == 81) {
        this.getOrderList();
        // 重新获取订单数量
        this.getOrderListLength();

      }
    }
  },
  methods: {
    // handdleMsg(msg) {
    //   let that = this;

    // that.mySocket.ws.send(msg);
    // },

    toOrderDetail(item) {
      var send = {
        orderSn: item.orderSn,
        isMerchant: true
      };

      if (item.otherAvatar) {
        send.leftIcon = item.otherAvatar;
      }

      this.$router.push({
        path: "/order/detail",
        query: send
      });
    },
    fitGetOrderList(value) {
      this.isOrderFilter = value;
      this, this.getOrderList();
    },
    toOrder() {
      // this.newOrderNum = 0;
      this.$router.push({ path: "/order/businessOrder" });
    },
    changeClass(i, item) {
      this.isActive = i;
      this.$router.push({ path: item.path });
    },
    toBusinessPage() {
      if (this.gloablUserInfo && this.gloablUserInfo.memberLevel == 3) {
        this.$router.push({ path: "/businessmanage" });
      } else {
        // 非商户查询申请状态,在跳转对应页面
        this.queryStatus("/businessmanage");
        // this.$router.push({ path: "/applybusiness" });
      }
    },
    // 查询申请状态(是否已申请,及申请进度)
    queryStatus(path) {
      var that = this;
      that.$Server
        .post("/ucenter/web/approve/certified/business/status")
        .then(res => {
          console.log('aaaaa--------------------------res',res)
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            // 申请状态不为0,说明已申请
            if (
              resData.certifiedBusinessStatus &&
              Number(resData.certifiedBusinessStatus) != 2
            ) {
              localStorage.setItem("applyStatus", JSON.stringify(resData));
              that.$router.push({
                path: "/applyformdata",
                query: { type: resData }
              });
            } else if (Number(resData.certifiedBusinessStatus) == 2) {
               that.$router.push({ path:  path});
            } else {
              that.$router.push({ path: "/applybusiness" });
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    toAddAd() {
      if (this.gloablUserInfo && this.gloablUserInfo.memberLevel == 3) {
        this.$router.push({ path: "/advertising", query: {} });

      } else {
        this.queryStatus("/advertising");
        // this.$router.push({ path: "/applybusiness" });
      }
    },
    // 订单列表
    getOrderList(type) {
      var that = this;
      var newParams = {};

      if (this.isOrderFilter) {
        newParams.listStatus = "1,2";
        // 出售单对方待支付,购买单自己待支付的订单
        // newParams.status = "1";
        // 已付款--可以放行的订单
        // newParams.status = "2";
      } else {
        newParams.classify = 1;
      }

      newParams.merchant = true;

      newParams.pageModel = {
        pageNo: 1,
        pageSize: 5
      };
      // newParams.orderSn = "";

      that.$Server
        .post("/pass/order/userMerchant", newParams)
        .then(res => {
          if (res.data.code == 0) {
            // 进行中订单数量
            if (!this.isOrderFilter) {
              var listTotal =
                res && res.data && res.data.data && res.data.data.totalElements
                  ? res.data.data.totalElements
                  : 0;
              that.newOrderNum = listTotal;
            }

            var resData =
              res && res.data && res.data.data && res.data.data.content
                ? res.data.data.content
                : [];

            // if (type && type == "queryNew" && oldFirst != newFirst) {
            //   console.log("有新订单47");
            //   this.newOrderNum = this.newOrderNum + 1;
            // }

            this.orderList = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    //获取进行中订单数量-    // 进行中订单数量--推送新订单时查询
    getOrderListLength() {
      var that = this;
      var newParams = {};
      newParams.classify = 1;
      newParams.merchant = true;
      newParams.pageModel = {
        pageNo: 1,
        pageSize: 5
      };
      that.$Server
        .post("/pass/order/userMerchant", newParams)
        .then(res => {
          if (res.data.code == 0) {
            var listTotal =
              res && res.data && res.data.data && res.data.data.totalElements
                ? res.data.data.totalElements
                : 0;
            that.newOrderNum = listTotal;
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
    // 有登录,是商户,有开启长连接,获取商单
    var userInfo = localStorage.getItem("userInfo") || "{}";
    var token = JSON.parse(userInfo).token;
    var memberLevel = JSON.parse(userInfo).memberLevel;
    var merchantId = JSON.parse(userInfo).id;

    if (token && memberLevel >= 3) {
      var curFiat = localStorage.getItem("curFiatItem");

      console.log('curFiat',curFiat)
      if (curFiat) {
        curFiat = JSON.parse(curFiat);
        curFiat = curFiat.name.toLowerCase();
      } else {
        curFiat = "cny";
      }
    }

    if (token && memberLevel >= 3) {
      this.getOrderList();
    }
  }
};
</script>

<style lang="less" scoped>
div{
  box-sizing: border-box;
}
.quicktrade_bar {
  width: 100%;
  height: 50px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #F4F6F8;
  .container {
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .left-content {
      height: 48px;
      display: flex;
      justify-content: flex-start;
      padding-left: 16px;
      a+a{
        margin-left: 48px;
      }
      a {
        height: 100%;
        cursor: pointer;
        white-space: nowrap;
        line-height: normal;
        font-size: 14px;
        font-family: DIN-Regular, DIN;
        font-weight: 400;
        color: rgba(0,0,0,0.45);
        border-bottom: 2px solid transparent;
        display: flex;
        align-items: center;
        &.active {
          color: rgba(0,0,0,0.85);
          border-bottom: 2px solid var(--border-primary-color);
        }
      }
    }
    .right-content {
      display: flex;
      align-items: center;
      .user-nav {
        display: flex;
        align-items: center;
        .active {
          color:var( --font-primary-color) !important;
        }
        a,
        .a {
          margin: 0 24px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 400;
          color: #222533;
          line-height: 17px;
          &:last-child{
            margin-right: 16px;
          }
        }

        .order_a {
          position: relative;
          z-index: 8;
          top: 0;
          left: 0;
          padding: 0 10px;
          font-size: 12px;
          color: #73799a;
          cursor: pointer;
          // overflow: hidden;
          .click_a {
            height: 50px;
            display: flex;
            align-items: center;
          }

          &:hover {
            .po_list_block {
              visibility: visible;
            }
          }
          .num-icon {
            position: absolute;
            z-index: 999;
            top: 6px;
            right: -6px;
            min-width: 18px;
            height: 18px;
            line-height: 18px;
            text-align: center;
            border-radius: 9px;
            color: #fff;
            background-color: #ef5656;
          }
          .po_list_block {
            visibility: hidden;
            position: absolute;
            top: 50px;
            right: 0px;
            z-index: 999;
            width: 310px;
            // height: 402px;
            background-color: #fff;
            box-shadow: 0px 2px 4px 0px rgba(43, 70, 79, 0.28);

            border-radius: 6px;
            .list_tit_row {
              width: 100%;
              height: 47px;
              display: flex;
              align-items: center;
              justify-content: space-between;
              padding: 0 12px;
              box-sizing: border-box;
              .tit {
                font-size: 14px;

                font-weight: 500;
                color: #666666;
              }
              .right_check {
                display: flex;
                align-items: center;
                .iconfont {
                  margin-right: 4px;
                  margin-top: 2px;
                  font-size: 14px;
                  &.yes {
                    color:var(--font-primary-color);
                  }
                }
                font-size: 12px;

                font-weight: 500;
                color: #999999;
              }
            }
            .oreder_list {
              width: 100%;

              .li {
                padding: 0 12px;
                box-sizing: border-box;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                width: 100%;
                height: 60px;
                border-bottom: 1px solid #f1f1f1;
                &:hover {
                  background-color: #2b464f;
                  .li_top {
                    .li_top_item {
                      color: #fff;
                    }
                  }
                  .li_bottom {
                    .li_bottom_item {
                      color: #fff;
                    }
                  }
                }
                .li_top {
                  width: 100%;
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  .li_top_item {
                    display: flex;
                    align-items: center;
                    font-size: 10px;

                    font-weight: 500;
                    color: #333333;
                    .green {
                      margin-right: 10px;
                      font-size: 14px;

                      font-weight: 500;
                      color: #00c27a;
                    }
                    .red {
                      margin-right: 10px;
                      font-size: 14px;

                      font-weight: 500;
                      color: #e45555;
                    }
                    .right_icon {
                      margin-right: 4px;
                      width: 20px;
                      height: 20px;
                      line-height: 20px;
                      text-align: center;
                      color:var(--font-primary-color);
                      border-radius: 50%;
                      background: #dff0fe;
                    }
                    .right_text {
                      max-width: 80px;
                      box-sizing: border-box;
                      overflow: hidden;
                      text-overflow: ellipsis;
                      white-space: nowrap;
                    }
                  }
                }
                .li_bottom {
                  width: 100%;
                  margin-top: 4px;
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  .li_bottom_item {
                    font-size: 12px;

                    font-weight: 500;
                    color: #333;
                    .green {
                      margin: 0 6px;
                      color: #5cfae4;
                    }
                    .blue {
                      margin-right: 14px;
                      color:var(--font-primary-color);
                    }
                    .right_text {
                      &.red {
                        color: #e45555;
                      }
                      &.green {
                        color: #00c27a;
                      }
                    }
                  }
                }
              }
            }
            .list_more_row {
              margin: 18px 0;
              text-align: center;
              font-size: 14px;

              font-weight: 500;
              color:var(--font-primary-color);
            }
          }
        }
        .user-tip {
          position: relative;
          display: inline-block;
          line-height: normal;
        }
      }
      .divider {
        position: relative;
        display: inline-block;
        margin: 0 20px;
        background: rgb(115, 121, 154, 0.35);
        height: 30px;
        width: 1px;
      }
    }
  }
}
</style>
