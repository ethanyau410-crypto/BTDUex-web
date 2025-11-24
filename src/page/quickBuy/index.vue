<template>
  <div class="quick-buy-container" v-loading="!widgetId">
    <iframe
      class="quick-buy-iframe"
      v-if="widgetId"
      :src="widgetId"
    ></iframe>
  </div>
</template>

<script>
export default {
  name: "quickBuy",
  data() {
    return {
      widgetId: null,
      iframeSrc: ``
    };
  },
  created() {
    this.init();
  },
  methods: {
    init() {
      this.$Server
        .get("/ucenter/thirdPartyBuyCoin/getDcPayUrl")
        .then(res => {
          if (res.data.code == 0) {
            this.widgetId = res.data.data;
          }
        });
    }
  }
};
</script>
<style lang="less" scoped>
.quick-buy-container {
  width: 100%;
  min-height: 100vh;
  .quick-buy-iframe {
    width: 100%;
    height: 100vh !important;
  }
}
</style>
