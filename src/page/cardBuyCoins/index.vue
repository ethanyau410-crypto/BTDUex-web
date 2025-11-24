<template>
  <div class="home-wrap">
    <div class="main-wrap">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {};
</script>

<style lang="less" scoped>
.home-wrap {
  background-color: #fff;
  // background: linear-gradient(270deg, #5cfae4 0%, #4b5aff 100%);

  .main-wrap {
    min-height: calc(100vh - 70px - 50px - 316px);
    // min-height: 834px;
    // padding: 142px 0 160px 0;
    width: 1200px;
    margin: 0 auto;
    // padding-top: 30px;
    box-sizing: border-box;

    // background: #f6f6f6;

    // opacity: 0.73;
  }
}
</style>
