<template>
  <div
    class="overlay"
    v-show="show"
    :class="{ 'fa-style': $store.state.app.language === 'fa' }"
  >
    <div
      class="trade-panel bm bm-ver"
      :class="{ show: show }"
      v-loading="isLoading"
    >
      <div class="content bm-f1">
        <slot></slot>
      </div>
      <div class="line"></div>
      <div class="btns bm bm-pc bm-ac" @click="close">
        <div class="btn bm bm-ac m-pc">取消</div>
      </div>
    </div>
  </div>
</template>
<script>
//slider 滑块
import vueSlider from "vue-slider-component";
import "vue-slider-component/theme/default.css";
import { timestampToTimeByFormat } from "@/lib/utils/date.js";
// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";
// 弹窗
export default {
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    data: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      show: false,
      isLoading: false,
      checkedValue: ""
    };
  },

  watch: {
    isShow(val) {
      this.show = val;
    }
  },
  methods: {
    close() {
      this.$emit("closeSybol");
    }
  }
};
</script>
<style scoped lang="less">
* {
  box-sizing: border-box;
}
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 99;
  /*    display: flex;
    justify-content: center;
    align-items: center;*/
  opacity: 1; // 添加这一行
  transition: opacity 0.3s ease-in-out; // 添加这一行
  &.hide {
    opacity: 0; // 添加这一行
  }
  .trade-panel {
    position: fixed;
    bottom: 0;
    width: 100%;
    height: 0;
    background: white;
    display: flex;
    flex-direction: column;
    transition: height 0.3s ease-in-out;
    border-radius: 0.2133rem 0.2133rem 0rem 0rem;
  }
  .content {
    margin-top: 0.32rem;
    padding: 0 0.4rem;
    overflow-y: auto;
    .item {
      height: 1.0667rem;
      background: #ffffff;
      font-weight: 400;
      font-size: 0.3733rem;
      color: #04091a;
      line-height: 0.5333rem;
    }
    .active {
      height: 1.0667rem;
      background: #ffffff;
      font-size: 0.3733rem;
      color: #0053ff;
      line-height: 0.5333rem;
    }
  }
  .line {
    width: 100%;
    height: 0.2133rem;
    background: #f5f7fa;
  }
  .btns {
    margin-top: 0.2133rem;
    padding: 0 0.4rem;
    height: 1.0667rem;
    background: #ffffff;
    .btn {
      font-weight: 500;
      font-size: 0.3733rem;
      color: #8d93a6;
      line-height: 0.5333rem;
      text-align: left;
      font-style: normal;
      background-color: #fff;
    }
  }
  .trade-panel.show {
    min-height: 7.4667rem; /* 2/3 of the viewport height */
  }
}
.fa-style.overlay {
}
</style>
