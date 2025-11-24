<template>
  <div class="my-order-tracking" :class="language === 'fa' ? 'rtl' : 'ltr'">
    <div class="follower_nav maxWidth">
      <el-tabs v-model="follower_nav_index" :class="follower_nav_index">
        <el-tab-pane
          :label="item.label"
          :name="item.name"
          v-for="item in follower_nav"
          :key="item.name"
        >
          <component :is="item.name"></component>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import myFollower from "./components/myFollow";
import myPostionHistory from "./components/myPostionHistory";

export default {
  data() {
    return {
      url: {
        myTrader: "/uswap/follower//uswap/follower/myTrader" //达人列表
      },
      follower_nav_index: "myFollower",
      follower_nav: [
        {
          label: this.$t("copyTrading.myFollower"),
          name: "myFollower"
        },
        {
          label: this.$t("copyTrading.myPostionHistory"),
          name: "myPostionHistory"
        }
      ]
    };
  },
  components: {
    myFollower,
    myPostionHistory
  },
  computed: {
    language() {
      return this.$store.state.app.language;
    }
  },
  created() {},
  methods: {}
};
</script>

<style lang="less" scoped>
.my-order-tracking {
  padding-top: 48px;
  border-top: 1px solid #e7e9f2;
}
.follower_nav {
  // margin-top: 40px;
  // padding: 16px 20px;
  background: rgba(245, 247, 250, 0);
  // border-radius: 8px;
  // border: 1px solid #e7e9f2;
  /deep/.el-tabs__nav-wrap::after {
    // display: none;
    height: 1px;
    background: #e7e9f2;
    border-radius: 1px;
  }
  /deep/ .el-tabs__item {
    padding: 0 14px;
    font-size: 20px;
    color: #8d93a6;
    line-height: 24px;
    font-style: normal;
    font-weight: 500;
  }
  /deep/ .el-tabs__item.is-active {
    font-size: 20px;
    color: #04091a;
    line-height: 24px;
    font-style: normal;
    font-weight: 500;
  }
}
.rtl {
  /deep/ .el-tabs__nav {
    float: right;
    .el-tabs__active-bar {
      right: 0;
    }
    #tab-myFollower {
      padding-right: 0;
    }
    #tab-myPostionHistory {
      padding: 0 14px;
    }
  }
  .myFollower {
    /deep/ .el-tabs__active-bar.is-top {
      transform: translateX(0px) !important;
    }
  }
  .myPostionHistory {
    /deep/ .el-tabs__active-bar.is-top {
      transform: translateX(-65px) !important;
    }
  }
}
</style>
