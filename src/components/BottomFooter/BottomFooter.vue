<template>
  <div class="bottom-footer">
    <div class="bottom-footer-content maxWidth">
      <div class="footer-copyright">
        <span>© {{ currentYear }} SAILRICH UAB.</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "BottomFooter",
  computed: {
    currentYear() {
      return new Date().getFullYear();
    }
  }
};
</script>

<style lang="less" scoped>
.bottom-footer {
  background: var(--background-meun-bg);
  padding: 20px 0;
  margin-top: auto;

  .bottom-footer-content {
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;

    .footer-copyright {
      font-size: 14px;
      font-weight: 500;
      color: var(--text-primary-color);
    }
  }
}
</style>
