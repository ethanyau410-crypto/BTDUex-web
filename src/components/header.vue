<template>
  <div
    class="BTDUex-top"
    :class="{ 'fa-style': $store.state.app.language === 'fa' }"
  >
    <div class="BTDUex-back">
      <div class="back-img" @click="goBack">
        <img src="@/assets/mobile/back.png" alt="" />
      </div>
      <div class="sub-title">{{ $t("title." + $route.meta.title) }}</div>
    </div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      isOpen: false
    };
  },
  computed: {
    ...mapGetters(["userInfo", "hasLogin"])
  },
  created() {},
  methods: {
    goBack() {
      this.$router.go(-1);
    }
  }
};
</script>

<style lang="less" scoped>
* {
  box-sizing: border-box;
}
.BTDUex-top {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: #ffffff;
  z-index: 79;
  height: 48px;
  // border-bottom: 1px solid #e7e9f2;
  padding: 15px;
  .BTDUex-back {
    display: flex;
    .back-img {
      width: 20px;
      height: 20px;
      img {
        width: 100%;
        height: 100%;
      }
    }
    .sub-title {
      width: 100%;
      text-align: center;
      font-family: PingFangSC, PingFang SC;
      font-weight: 500;
      font-size: 16px;
      color: #04091a;
      line-height: 22px;
      text-align: center;
      font-style: normal;
    }
  }
}
.fa-style {
  img {
    transform: rotate(180deg) !important;
  }
}
</style>
