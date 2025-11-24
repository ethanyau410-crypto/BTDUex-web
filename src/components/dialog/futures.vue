<template>
  <div class="popUps">
    <div
      class="pMask"
      :style="{ 'z-index': 100 + zIndex}"
    ></div>
    <div class="pMain" :style="{ 'z-index': 100 + zIndex ,'max-width': maxWidth }" v-loading="loading">
      <div class="pHeader">
        <slot name="header"></slot>
        <div class="pClose" :class="{'closeActive': hasSlot}" @click="onClose()">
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
import { mapGetters } from 'vuex';
export default {
  props: ["value", "loading","width"],
  computed: {
    ...mapGetters(['language']),
    hasSlot() {
      return Boolean(this.$slots.pClose)
    },
    maxWidth() {
      const { width = 404 } = this
      const uzatmas = ['de-de', 'fr-fr', 'pt-br', 'es-mx', 'tr-tr']
      if (uzatmas.includes(this.language)) {
        return `${width + 220}px`
      } else {
        return `${width}px`
      }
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
  background-color: transparent;
}
.popUps {
  .pMask {
    position: fixed;
    left: 0;
    top: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, .45);
    // z-index: 2002 !important;
  }
  .pMain {
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100vw;
    max-width: 404px;
    z-index: 2003 !important;
    background: var(--background-secondary);
    border-radius: 0 0;
    overflow: hidden;
    border-radius: 20px;
    box-shadow: var(--box-shadow-medium);
    @media screen and (min-width: 767px) {
      & {
        bottom: auto;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      }
    }
    .pHeader {
      position: relative;
      display: flex;
      align-items: center;
      font-size: 20px;
      font-weight: 500;
      color: var(--text-primary-color);
      line-height: 28px;
      padding:22px 0;
      padding-left: 24px;
      .header-type{
        margin-right: 15px;
        cursor: pointer;
        &.active{
          color: var(--font-primary-color);
        }
      }
      .pClose{
        position: absolute;
        right: 24px;
        color: var(--icon-color);
        cursor: pointer;
        &.closeActive{
          font-size: 14px;
         color: var(--font-primary-color);
          i{
            display: none !important;
            margin-left: 4px;
            display: flex;
            align-items: center;
          }
        }
        i{
          color: var(--icon-color);
        }
        &:hover{
          i{
            color: var(--font-primary-color);
          }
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
      max-height: 400px;
      overflow-y: scroll;
    }
    .pFooter{
      padding:10px 24px 24px;
      text-align: center;
      display: flex;
      justify-content: center;
      .el-button{
        height: 40px;
        flex: 1;
        border-radius: 20px;
        color: var(--font-lang);
        background-color: var(--background-input-gray);
        &.large{
          width: 100%;
          color: var(--font-default-color);
          background: var(--background-card-dark)  ;
        }
        &.medium{
          width: 47%;
        }
        &.el-button--primary:hover{
            color: var(--font-white);
          }
      }
    }
  }
}.fa-style{
  .popUps .pMain .pHeader .pClose{
    right: auto;
    left: 24px;
  }
  .popUps .pMain .pHeader{
    padding-right: 24px;
  }
}
</style>
