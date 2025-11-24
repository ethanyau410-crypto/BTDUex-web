<template>
  <div class="headCtx">
    <div class="head maxWidth sides">
      <div class="title">{{ title }}</div>
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String
    }
  }
}
</script>

<style lang="less" scoped>
.headCtx {
  border-bottom: 1px solid var(--border-tag-gray);
  margin-top: 24px;
}

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 71px;

  .title {
    font-size: 32px;
    font-weight: bold;
    color: var(--text-primary-color);
  }
}
</style>