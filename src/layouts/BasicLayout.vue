<template>
  <div
    :class="
      isHome
        ? 'BasicLayout homeBg'
        : isSecurity
        ? 'BasicLayout securityBg'
        : 'BasicLayout'
    "
  >
    <div v-sticky sticky-offset="60" :class="{ 'basiclayout-header': showHeaderClass }">
      <GlobalHeader v-if="isShow" />
    </div>
    <router-view />
    <GlobalFooter v-if="isShow && !hideFooter" />
    <BottomFooter v-if="hideBottomFooter" />
  </div>
</template>

<script>
import { GlobalHeader, GlobalFooter, BottomFooter } from "@/components";

export default {
  name: "BasicLayout",
  data() {
    return {
      isShow: true,
      hideFooter: false,
      hideBottomFooter: false,
      headerRouteNames: ["userassetV2"]
    };
  },
  components: {
    GlobalHeader,
    GlobalFooter,
    BottomFooter
  },
  watch: {
    $route: {
      handler(val, oldVal) {
        if (val.name === "officialVerificationUn") {
          this.isShow = false;
        } else {
          this.isShow = true;
        }
        if (val.meta.hideFooter) {
          this.hideFooter = true;
        } else {
          this.hideFooter = false;
        }
        if (val.meta.hideBottomFooter) {
          this.hideBottomFooter = true;
        } else {
          this.hideBottomFooter = false;
        }
      },
      deep: true,
      immediate: true
    }
  },
  computed: {
    isHome() {
      return this.$route.name === "Home";
    },
    isSecurity() {
      return this.$route.name === "security";
    },
    showHeaderClass() {
      return this.headerRouteNames.includes(this.$route.name);
    }
  },
  mounted() {}
};
</script>

<style lang="less" scoped>
.BasicLayout {
  // height: 100vh;
  // overflow-x: hidden;
  // overflow-y: auto;
  .el-form-item__content {
    display: flex;
    align-items: center;
  }
  /deep/ .basiclayout-header {
    .header_page {
      background: var(--background-table-row);
      .header-wrap {
        .container {
          background-color: var(--background-table-row);
        }
      }
    }
  }
}
.homeBg {
  // background: url("~@/assets/imgsV2/hometopbg.png") top center;
  // background-size: auto 530px;
  // background-repeat: repeat-x;
  position: relative;

  @media screen and (max-width: 768px) {
    background: url("~@/assets/imgsV2/mobile-banner@2x.png") top center;
    background-size: 100% auto;
    background-repeat: no-repeat;
  }
}
.securityBg {
  background: linear-gradient(90deg, var(--background-grey-color) 0%, var(--background-pure-white) 100%);
  @media screen and (max-width: 768px) {
    background: linear-gradient(153deg, var(--background-grey-color) 0%, var(--background-pure-white) 100%);
    background-size: 100% 500px;
  }
}
</style>
