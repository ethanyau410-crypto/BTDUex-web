<template>
  <div class="quick_trade">
    大宗交易
    <!-- 第一屏 -->
  </div>
</template>
<script>
export default {
  components: {
    CreateBuyOrder: () => {
      return import("@/components/currency/quicktrade/createBuyOrder.vue");
    },
    CreateSellOrder: () => {
      return import("@/components/currency/quicktrade/createSellOrder.vue");
    },
    StartTrade: () => {
      return import("@/components/currency/quicktrade/startTrade.vue");
    }
  },
  data() {
    return {
      // 第一屏
      isCreatePrder: false, //点击买卖按钮

      buyOrSell: 1 //1买2卖
    };
  },

  methods: {
    showCreateOrder(value) {
      this.isCreatePrder = value;
    },
    //买卖切换
    tabOrderType(value) {
      this.buyOrSell = value;
    }
  }
};
</script>
<style lang="less" scoped>
.quick_trade {
  width: 100%;
}
</style>
