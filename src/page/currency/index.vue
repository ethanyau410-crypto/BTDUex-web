<template>
  <div class="home-wrap">
    <!-- <b-header :isLightTmeme="false" /> -->
    <!-- tab切换栏 -->
    <!-- <quickTradeBar /> -->

    <div class="main-wrap">
      <router-view />
    </div>
    <!-- <b-footer /> -->
  </div>
</template>

<script>
export default {
  // components: {
  //   quickTradeBar: () => {
  //     return import("@/components/currency/quickTradeBar.vue");
  //   }
  // }
};
</script>

<style lang="less" scoped>
.home-wrap {
  background-color: #fff;

  .main-wrap {
    /* padding-top: 40px; */
    min-height: auto;
    /* min-height: calc(100vh - 70px - 50px - 316px); */
    /* width: 1400px; */
    box-sizing: border-box;
  }
}
</style>
