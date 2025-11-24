<template>
  <div class="follow_content" v-loading="loading">
    <traderIndexVue v-if="!loading && isTraderMember" />
    <followerIndexVue v-else-if="!loading && !isTraderMember" />
  </div>
</template>

<script>
import followerIndexVue from "./followerIndex.vue";
import traderIndexVue from "./traderIndex.vue";

export default {
  name: "copy-trading-index",
  components: {
    followerIndexVue,
    traderIndexVue
  },
  data() {
    return {
      url: {
        followerTraderMember: "/uswap/follower/isTraderMember" //判断是否是交易达人
      },
      loading: false,
      isTraderMember: false
    };
  },
  created() {
    this.getTraderMember();
  },
  methods: {
    async getTraderMember() {
      this.loading = true;
      let { data } = await this.$Server.get(this.url.followerTraderMember, {
        content: this.searchInfo
      });
      this.loading = false;
      if (data.code == 200) {
        this.isTraderMember = data.data.isTraderMember;
      }
    }
  }
};
</script>

<style lang="less" scoped></style>
