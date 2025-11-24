<template>
  <!-- v-loading.fullscreen.lock="isLoading" -->
    <div class="maxWidth sides">
      <vue-element-loading
        :active="this.$store.state.user.vueElementLoading"
        spinner="bar-fade-scale"
        color="#07F0FF"
        size="64"
      />
      <!-- 第二屏 -->
      <!-- 买 -->
      <CreateBuyOrder
        ref="buyblock"
        v-if="buyOrSell == 1"
        :iconUrl="iconUrl"
        :leftIcon="leftIcon"
        :isMerchant="isMerchant"
        :orderData="orderDetails"
        :payDownTime="payDownTime"
        :passDownTime="passDownTime"
        :appealDownTime="appealDownTime"
        @reGetORderDetail="reGetOrderDetail"
      />
      <!-- 卖 -->
      <CreateSellOrder
        ref="sellblock"
        v-if="buyOrSell == 2"
        :payDownTime="payDownTime"
        :passDownTime="passDownTime"
        :iconUrl="iconUrl"
        :leftIcon="leftIcon"
        :isMerchant="isMerchant"
        :orderData="orderDetails"
        @reGetORderDetail="reGetOrderDetail"
      />
    </div>
</template>

<script>
import VueElementLoading from "vue-element-loading";
export default {
  components: {
    VueElementLoading,
    CreateBuyOrder: () => {
      return import("@/components/currency/quicktrade/createBuyOrder.vue");
    },
    CreateSellOrder: () => {
      return import("@/components/currency/quicktrade/createSellOrder.vue");
    }
  },
  inject: ["reload"],
  computed: {
    gImStsatus() {
      return this.$store.state.user.imStatus;
    }
  },
  watch: {
    $route(to, from) {
      // 对路由变化作出响应...
      // this.routerParms.list = to.query.list;
      this.reload();
    },
    // im推送类型
    gImStsatus(value) {
      if (value.typeu == 81) {
        // console.log('订单更新了',value)
        this.getOrderDetails(this.curId);
      }
    }
  },
  data() {
    return {
      // isLoading: true,
      iconUrl: "",
      leftIcon: "",
      buyOrSell: 0,
      orderDetails: {},
      curId: "",
      payDownTime: 0, //,买单付款倒计时
      passDownTime: 0, //放行倒计时
      payDown: null,
      passDown: null, //放行倒计时定时器
      appealDownTime: 300,
      appealDown: null,
      isMerchant: false //是否是商户单
    };
  },
  created() {
    var curId = this.$route.query.orderSn;
    if (this.$route.query.leftIcon) {
      this.leftIcon = this.$route.query.leftIcon;
    }

    // console.log("localStorage.setItem('curChartOrderId-curId')",curId)

    //  localStorage.setItem('curChartOrderId',curId)
    if (this.$route.query.isMerchant) {
      this.isMerchant = true;
    } else {
      this.isMerchant = false;
    }

    this.curId = curId;
    this.getOrderDetails(curId);
  },

  methods: {
    // 查询订单群组，不存在则创建
    // queryChartTeam(id) {
    //   $.ajax({
    //     type: "POST",
    //     url: window.$urlConfig.imUrl + "rest_post",
    //     data: sendData,
    //     // data: newData2,
    //     // contentType:"application/json",
    //     contentType: "application/json; charset=utf-8",
    //     success: function(json) {
    //       console.log("json", json);
    //     },
    //     error: function() {
    //       console.log("im查询订单群组接口失败");
    //     },
    //     dataType: "json"
    //   });
    // },
    //创建订单群组
    // createChartTeam(gid) {
    //   var userim = localStorage.getItem("userim");
    //   userim = JSON.parse(userim);

    //   var createData = {
    //     processorId: MyProcessorConst.PROCESSOR_LOGIN_4ALL,
    //     jobDispatchId: "-9999999",
    //     actionId: "27",
    //     newData: {
    //       owner_uid: userim.user_uid, // 创建者（群主）的 uid (登陆的时候返回信息里面有uid)
    //       orderId: gid, // 订单号
    //       member: userim.user_mail // 商家账户(id@BTDUex.com)
    //     }
    //   };

    //   console.log("createData", createData);

    //   $.ajax({
    //     type: "POST",
    //     url: window.$urlConfig.imUrl + "rest_post",
    //     data: createData,
    //     // data: newData2,
    //     // contentType:"application/json",
    //     contentType: "application/json; charset=utf-8",
    //     success: function(json) {},
    //     error: function() {
    //       console.log("im创建订单群组失败");
    //     },
    //     dataType: "json"
    //   });
    // },

    // 获取订单推送状态
    // getPushOrder() {
    //   var sendData = {
    //     controller: "topic",
    //     method: "sub",
    //     data: {
    //       name: "t_chat",
    //       order: this.curId,
    //       osType: "android",
    //     },
    //   };

    //   this.handdleMsg(JSON.stringify(sendData));
    // },
    // 结束订阅订单推送状态
    // unsubPushOrder() {
    //   var unsendData = {
    //     controller: "topic",
    //     method: "unsub",
    //     data: {
    //       name: "t_chat",
    //       order: this.curId,
    //       osType: "android",
    //     },
    //   };

    //   this.mySocket.ws.send(JSON.stringify(unsendData));
    // },

    // 发送和接收消息
    // handdleMsg(msg) {
    //   let that = this;
    //   that.mySocket.ws.send(msg);

    //   that.mySocket.ws.onmessage = function (res) {
    //     var resData = JSON.parse(res.data);

    //     if (resData.cmd == "order_status") {
    //       // 状态改变重新获取详情

    //       that.getOrderDetails(that.curId);
    //     }
    //   };
    // },
    reGetOrderDetail(id) {
      console.log("1111111--reGetOrderDetail--OrderDetails");
      this.getOrderDetails(id);
    },
    // 获取币种图标
    getCoinlist() {
      var that = this;
      that.$Server.post("/pass/otc/coin/list").then(res => {
        if (res.data.code == 0) {
          var resData =
            res && res.data && res.data.data && res.data.data.coin
              ? res.data.data.coin
              : [];
          resData.forEach(ele => {
            if (ele.unit == that.orderDetails.coinUnit) {
              that.iconUrl = ele.icon;
            }
          });
        }
      });
    },

    // 订单详情
    getOrderDetails(orderId) {
      console.log("orderId", orderId);
      var that = this;
      that.$store.commit("user/updateLoading", true);
      that.$Server
        .post("/pass/order/details", { orderSn: orderId })
        .then(res => {
          that.$store.commit("user/updateLoading", false);
          // setTimeout(() => {
          //   that.isLoading = false;
          // }, 1000);

          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
console.log('22-------------resData',resData)
            var newOrderDetails = resData;

            // 付款倒计时
            if (newOrderDetails.type == 0 && newOrderDetails.status == 1) {
              var canpayltime = Number(newOrderDetails.countdown);

              // 待付款时间>=0
              if (canpayltime > 0) {
                if (that.payDown) {
                  clearInterval(that.payDown);
                  that.payDown = null;
                }
                that.payDownTime = canpayltime;

                that.payDown = setInterval(() => {
                  if (that.payDownTime > 0) {
                    that.payDownTime--;
                  } else {
                    clearInterval(that.payDown);
                    that.payDown = null;
                    that.getOrderDetails(that.curId);
                  }
                }, 1000);
              } else {
                that.payDownTime = 0;
              }
              console.log("付款倒计时");
            }

            // 买方已付款,对方放行倒计时
            if (newOrderDetails.type == 0 && newOrderDetails.status == 2) {
              var passTime = Number(newOrderDetails.countdown);

              // 待付款时间>=0
              if (passTime > 0) {
                if (that.passDown) {
                  clearInterval(that.passDown);
                  that.passDown = null;
                }
                that.passDownTime = passTime;

                that.passDown = setInterval(() => {
                  if (that.passDownTime > 0) {
                    that.passDownTime--;
                  } else {
                    clearInterval(that.passDown);
                    that.passDown = null;
                    // that.getOrderDetails(that.curId);
                  }
                }, 1000);
              } else {
                that.passDownTime = 0;
              }
              console.log("放行倒计时");
            }

            // 下卖单，显示买方付款倒计时
            if (newOrderDetails.type && newOrderDetails.status == 1) {
              var sellPayTime = Number(newOrderDetails.countdown);
              console.log("yes11111111111111111");
              // 待付款时间>=0
              if (sellPayTime > 0) {
                if (that.payDown) {
                  clearInterval(that.payDown);
                  that.payDown = null;
                }
                that.payDownTime = sellPayTime;

                that.payDown = setInterval(() => {
                  if (that.payDownTime > 0) {
                    that.payDownTime--;
                  } else {
                    clearInterval(that.payDown);
                    that.payDown = null;
                    // that.getOrderDetails(that.curId);
                  }
                }, 1000);
              } else {
                that.payDownTime = 0;
              }
              console.log("放行倒计时");
            }
             if (newOrderDetails.type && newOrderDetails.status == 2) {
              var sellPayTime = Number(newOrderDetails.countdown);
              console.log("yes11111111111111111");
              // 待付款时间>=0
              if (sellPayTime > 0) {
                if (that.passDown) {
                  clearInterval(that.passDown);
                  that.passDown = null;
                }
                that.passDownTime = sellPayTime;

                that.passDown = setInterval(() => {
                  if (that.passDownTime > 0) {
                    that.passDownTime--;
                  } else {
                    clearInterval(that.passDown);
                    that.passDown = null;
                  }
                }, 1000);
              } else {
                that.passDownTime = 0;
              }
              console.log("放行倒计时");
            }

            // 计算可申诉时间
            if (newOrderDetails.status == 2) {
              var curTime = Date.parse(new Date());
              var curPayTime = Date.parse(newOrderDetails.payTime);
              var canAppealTime = Math.floor(
                (curPayTime + 900 * 1000 - curTime) / 1000
              );
              if (canAppealTime > 0) {
                if (that.appealDown) {
                  clearInterval(that.appealDown);
                  that.appealDown = null;
                }
                that.appealDownTime = canAppealTime;
                that.appealDown = setInterval(() => {
                  if (that.appealDownTime > 0) {
                    that.appealDownTime--;
                  } else {
                    clearInterval(that.appealDown);
                    that.appealDown = null;
                  }
                }, 1000);
              } else {
                that.appealDownTime = 0;
              }
              console.log("计算可申诉时间");
            }

            that.orderDetails = newOrderDetails;

            that.getCoinlist();

            console.log(" that.orderDetails", that.orderDetails);

            console.log("33333");
            // 显示买卖类型对应板块
            if (newOrderDetails.type) {
              that.buyOrSell = 2;
            } else {
              that.buyOrSell = 1;
            }
            // 触发子组件倒计时
            //付款
            if (
              newOrderDetails.type == 0 &&
              newOrderDetails.status == 1 &&
              newOrderDetails.canpayltime > 0
            ) {
              that.$refs.buyblock.startPayTimer();
            }
            //申诉
            if (
              newOrderDetails.type == 0 &&
              newOrderDetails.status == 2 &&
              newOrderDetails.canAppealTime > 0
            ) {
              // that.$refs.buyblock.startAppealTimer();
            }
          } else {
            // that.$message.error(res.data.message);
            console.log("订单详情--then-err", err);
          }
          console.log("4444");
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
          console.log("订单详情err", err);
        });
    }
  }
};
</script>
<style lang="less" scoped>
</style>
