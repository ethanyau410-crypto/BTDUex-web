<template>
  <div class="popUps">
    <div
      class="pMask"
      :style="{ 'z-index': 100 + zIndex }"
      @click="onClose()"
    ></div>
    <div class="pMain" :style="{ 'z-index': 100 + zIndex }" v-loading="loading">
      <div class="pHeader">
        <slot name="header"></slot>
        <div class="pClose" :class="{'closeActive': hasSlot}">
          <slot name="pClose"></slot>
          <i class="el-icon-close" @click="onClose()"></i>
        </div>
      </div>
      <div class="pContent">
        <slot name="content"></slot>
      </div>
      <div class="pContent-full">
        <slot name="content-full"></slot>
      </div>
      <div class="pFooter">
        <slot name="footer"> </slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["value", "loading"],
  computed: {
    hasSlot() {
      return Boolean(this.$slots.pClose)
    }
  },
  data() {
    return {
      isHide: true,
      zIndex: 1,
    };
  },
  mounted() {
    this.zIndex = document.getElementsByClassName("popUps").length + 1;
  },
  methods: {
    onClose() {
      this.$emit("input", false);
    },
  },
};
</script>

<style lang="less" scoped>
/deep/.el-loading-mask {
  background-color: var(--loading-mask);
  
}
.popUps {
  .pMask {
    position: fixed;
    left: 0;
    top: 0;
    width: 100vw;
    height: 100vh;
    background: var(--mask-background);
    z-index: 998;
  }
  .pMain {
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100vw;
    max-width: 480px;
    z-index: 999;
    background: var(--modal-background);
    border-radius: 20px !important;
    overflow: hidden;
    @media screen and (min-width: 767px) {
      & {
        bottom: auto;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        border-radius: 0;
      }
    }
    .pHeader {
      position: relative;
      display: flex;
      align-items: center;
      font-size: 16px;
      font-weight: 400;
      color: var(--font-title);
      line-height: 24px;
      height: 56px;
      padding-left: 24px;
      .pClose{
        position: absolute;
        right: 20px;
        color: var(--font-title);
        cursor: pointer;
        &.closeActive{
          padding: 0 13px;
          height: 32px;
          background: var(--background-hover-light);
          border-radius: 16px;
          font-size: 14px;
          font-weight: 400;
          color: var(--font-title);
          line-height: 32px;
          display: flex;
          i{
            margin-left: 4px;
            display: flex;
            align-items: center;
          }
        }
        i{
          color: var(--font-title);
        }
      }
    }
    .PupTitle {
      width: 100%;
      padding: 0 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      & > i:nth-child(1) {
        cursor: pointer;
      }
      i {
        font-size: 20px;
      }
      & > :last-child {
        visibility: hidden;
      }
    }
    .pContent {
      padding:0 24px;
    }
    .pFooter{
      padding:10px 16px 10px;
      text-align: right;
    }
  }
}
.fa-style{
  .popUps .pMain .pHeader .pClose{
    right: auto;
    left: 20px;
  }
  .popUps .pMain .pHeader{
    padding-right: 24px;
  }
  .headerLink{
    margin-right: 17px;
  }
  
}
</style>
