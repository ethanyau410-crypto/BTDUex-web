<template>
  <div class="list_none_page">
    <img class="none_img" src="@/assets/Refactor/currency/no_list.png" alt="" v-if="theme === 'dark'" />
    <img class="none_img" src="@/assets/Refactor/currency/no_list_default.png" alt="" v-else />
    <div class="none_text">{{ text }}</div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
export default {
  props: {
    text: {
      type: String,
      default: ""
    }
  },
  computed: {
    ...mapGetters(["theme"])
  },
  data() {
    return {

    };
  }
};
</script>
<style lang="less" scoped>
.list_none_page {
  width: 100%;
  padding-top: 90px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .none_img {
    margin-bottom: 0px;
    width: 80px;
  }
  .none_text {
    // width: 100%;
    line-height: 50px;
    // text-align: center;
    font-size: 14px;

    font-weight: 500;
    color: #999999;
  }
}
</style>
