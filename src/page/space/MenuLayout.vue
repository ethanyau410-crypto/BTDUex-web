<template>
  <div class="space-layout">
    <div class="space-meuns">
      <el-menu :default-active="active" class="el-menu-vertical-demo">
        <el-menu-item index="rules" @click="$router.push('/trading-rules')">交易规则</el-menu-item>
        <el-menu-item index="stalls" @click="$router.push('/warehouse-stalls')">仓位档位</el-menu-item>
      </el-menu>
    </div>
   <div class="space-content">
     <slot/>
   </div>

  </div>
</template>
<script>
export default {
  props: {
    active: {
      type: String,
      default: "rules"
    }
  },
  data() {
    return {
    };
  },
  methods: {

  }
}
</script>
<style scoped lang="less">
.space-layout{
  display: flex;
  overflow-x: auto;
  width: 100%;
  border-top: solid 1px #e6e6e6;
  .space-meuns{
    width: 296px;
    background: #FBFBFB;
    padding-top: 5px;
    border-right: solid 1px #e6e6e6;
    overflow: auto;
    position: relative;
    .el-menu{
      position: sticky;
      top: 0;
      background-color: #FBFBFB;
      border-right: none;
      font-size: 14px;
      
      color: #04091A;
      line-height: 17px;
      color:#04091A;
      overflow-x: auto;
      scrollbar-width: none; /* firefox /-ms-overflow-style: none; / IE 10+ */
    }
    .el-menu::-webkit-scrollbar {
      display: none; /* Chrome Safari */
    }
  }
  .space-content{
    width: calc(100% - 296px);
    padding: 30px 24px 80px 24px;
    overflow-y: auto;
    scrollbar-width: none; /* firefox /-ms-overflow-style: none; / IE 10+ */
    overflow-x: hidden;
    overflow-y: auto;
  }
  .space-content::-webkit-scrollbar {
    display: none; /* Chrome Safari */
  }
  .el-menu-item{
    height: 40px;
    line-height: 40px;
  }
  .el-menu-item.is-active{
    background: #EEF1F8;
    color:#04091A;
    border-radius: 4px;
    position: sticky;
    top: 0;
    z-index: 9990;
  }
}
</style>
