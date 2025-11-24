<template>
  <div class="quick_trade_page maxWidth sides">
    <!-- 第一屏 -->
    <StartTrade @toCreateOrder="showCreateOrder" @tabtype="tabOrderType" />
  </div>
</template>
<script>
export default {
  components: {
    // CreateBuyOrder: () => {
    //   return import("@/components/currency/quicktrade/createBuyOrder.vue");
    // },
    // CreateSellOrder: () => {
    //   return import("@/components/currency/quicktrade/createSellOrder.vue");
    // },
    StartTrade: () => {
      return import("@/components/currency/quicktrade/startTrade.vue");
    }
  },
  data() {
    return {
      // 第一屏
      // isCreatePrder: false, //订单详情显示

      buyOrSell: 1, //1买2卖
      orderDetails: {}
    };
  },

  methods: {
    showCreateOrder(value) {
      var sendParams = {};
      sendParams.amount = value.amount;
      sendParams.buyType = value.buyType;
      sendParams.id = value.id;
      sendParams.payModeId = value.payModeId;

      this.toTrade(sendParams);
    },

    //买卖切换
    tabOrderType(value) {
      this.buyOrSell = value;
    },

    //购买/出售按钮
    toTrade(params) {
      var that = this;

      that.$Server
        .post("/pass/order/opt", params)
        .then(res => {
          console.log("------------res", res);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.orderData = resData;
            that.$router.push({
              path: "/order/detail",
              query: { orderSn: that.orderData }
            });
            // that.getOrderDetails(that.orderData.orderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          //   that.$message.error(this.$t('http.t1'));
        });
    }
  },
  created() {
    var sendParams = this.$route.query;

    if (sendParams.buyOrSell) {
      this.buyOrSell = sendParams.buyOrSell;
      if (sendParams.orderSn) {
        this.getOrderDetails(sendParams.orderSn);
      }
    }
  }
};
</script>
<style lang="less" scoped>
.quick_trade_page {
  padding-top: 40px;
}
</style>
