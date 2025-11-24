<template>
<div class="box-wrap-bg">
  <div class="box-wrap">
    <slot name="title">
      <p v-if="title" class="title">{{ title }}</p>
    </slot>
    <slot></slot>
  </div>
</div>
</template>

<script>
export default {
  props: ["title"]
};
</script>
<style lang="less" scoped>
.box-wrap-bg{
  background: var(--background-pure-white);
  padding: 120px 0 80px 0;
  min-height: calc(100vh - 493px);
  box-sizing: border-box;
}
.box-wrap {
  max-width: 448px;
  padding: 0 24px 24px 24px;
  background: var(--background-secondary);
  // box-shadow: 0px 2px 34px 0px rgba(117, 138, 164, 0.18);?
  border-radius: 4px;
  margin: 0px auto;
  box-sizing: border-box;
  position: relative;
  border-radius: 12px;
  .title {
    position: absolute;
    top: -74px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 32px;
    font-weight: bold;
    color: var(--font-lv2-color);
    line-height: 39px;
    white-space: nowrap;
    text-transform:capitalize
  }
}
</style>
