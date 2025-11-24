<template>
  <el-table
    :data="tableData"
    ref="coinlist"
    class="coin-list-table"
    height="458"
    :default-sort="sortDefult"
    @row-click="symbolChange"
  >
    <el-table-column
      :label="$t('future.名称')"
      prop="symbol"
      sortable
      width="150"
    >
      <template slot-scope="scope">
        <div class="symbol-box">
          <i
            class="iconfont-new icon-bianzu-14 icon-star"
            :class="scope.row.isSelf == true ? 'on' : ''"
            @click.stop="addList(scope.row)"
          ></i>
          <div>
            {{ scope.row.symbol }}<span>{{ $t("future.永续") }}</span>
          </div>
        </div>
      </template>
    </el-table-column>
    <el-table-column
      :label="$t('future.最新价')"
      prop="indexPrice"
      sortable
    ></el-table-column>
    <el-table-column :label="$t('future.涨跌幅')" prop="upRate" sortable>
      <template slot-scope="scope">
        <span :class="scope.row.upRate >= 0 ? 'up' : 'down'"
          >{{ scope.row.upRate }}%</span
        >
      </template>
    </el-table-column>
    <el-table-column
      :label="$t('future.成交量')"
      prop="vol"
      align="right"
      width="130"
      sortable
    >
      <template slot-scope="scope">
        {{ scope.row.vol | formatFiatNumber }}
      </template>
    </el-table-column>
  </el-table>
</template>
<script>
export default {
  name: "coinList",
  props: {
    tableData: {
      type: Array,
      default: () => []
    },
    dataType: {
      default: () => []
    }
  },
  data() {
    return {
      sortDefult: { prop: "date", order: "indexPrice" }
    };
  },
  methods: {
    sortByDate(obj1, obj2) {
      let val1 = Number(obj1.deadline);
      let val2 = Number(obj2.deadline);
      return val2 - val1;
    },
    addList(mdata) {
      this.$emit("handleChangeMark", mdata, 1);
    },
    symbolChange(symbol) {
      this.$emit("handleChangeMark", symbol, 2);
      this.$store.commit("user/setUserOption", { nodata: true });
      localStorage.removeItem("userOption");
      this.$store.commit("user/saveCoinInfo", symbol);
    }
  },
  watch: {
    dataType: function() {
      this.$refs.coinlist.clearSort();
    }
  }
};
</script>

<style lang="less" scoped>
.coin-list-table{
  font-size:12px;
  color: var(--font-title);
  font-weight: 500;
  margin-right:0;
  padding-right:0;
  width: 100% !important;
  background: var(--modal-background);
  overflow: hidden;
}

.coin-list-table /deep/th.el-table__cell{
  height: 16px;
  padding:0px 6px;
  line-height: 16px;
  font-size: 12px;
  color: var(--font-lang);
  border-bottom:none !important;
  padding-right:0px;
  background: var(--background-secondary);
}
.el-table--border::after, .el-table--group::after, .el-table::before{
  background-color: transparent !important;
}
.coin-list-table /deep/.el-table{
  background: var(--background-secondary);
  border: none;
  .el-table--enable-row-hover .el-table__body tr:hover>td.el-table__cell{
    background-color: var(--background-hover) !important
  }
  // 添加鼠标悬浮手型指针样式
  .el-table__body tr{
    cursor: pointer;
  }
}
.coin-list-table /deep/.el-table::before{
  height: 0 !important;
  background-color: transparent !important;
}
.coin-list-table /deep/.el-table::after{
  height: 0 !important;
  background-color: transparent !important;
}
.coin-list-table /deep/.el-table__body{
  border: none !important;
}
.coin-list-table /deep/.el-table__header{
  border: none !important;
}
.coin-list-table /deep/.el-table--border{
  border: none !important;
}
.coin-list-table /deep/.el-table--border::after{
  display: none !important;
}
.coin-list-table /deep/.el-table--border::before{
  display: none !important;
}
.coin-list-table /deep/td.el-table__cell{
  padding: 2px 0;
  height: 32px;
  padding-left: 6px;
  border-bottom:none;
  background: var(--background-secondary);
  color: var(--font-title);
}
/deep/.el-table__body-wrapper {
  // 确保滚动条可见
  overflow-y: auto !important;
  scrollbar-width: thin; // Firefox 支持
  scrollbar-color: var(--primary-color) transparent; // Firefox 支持 - 使用主题色和透明轨道
}

/deep/.el-table__body-wrapper::-webkit-scrollbar-track{
  width: 8px; // 增加滚动条轨道宽度
  background-color: rgba(0, 0, 0, 0.05); // 使用半透明黑色作为轨道背景
  border-radius: 4px;
}
/deep/.el-table__body-wrapper::-webkit-scrollbar-track-piece {
  //滚动条凹槽的颜色，还可以设置边框属性
  background-color: transparent; // 透明背景
}
/deep/.el-table__body-wrapper::-webkit-scrollbar {
  //滚动条的宽度
  width: 8px; // 增加滚动条宽度使其更容易看到
  height: 8px; // 纵向滚动条 必写
}
/deep/.el-table__body-wrapper::-webkit-scrollbar-thumb {
  //滚动条的设置
  background-color: var(--primary-color); // 使用主题色
  background-clip: padding-box;
  min-height: 28px;
  border-radius: 4px;
  opacity: 0.6; // 添加透明度使其不会过于突出
}
/deep/.el-table__body-wrapper::-webkit-scrollbar-thumb:hover {
  background-color: var(--primary-color);
  opacity: 0.8; // 悬停时增加不透明度
}
/deep/.el-table__body-wrapper::-webkit-scrollbar-corner {
  background-color: transparent; // 角落透明
}


.symbol-box{
  display: flex;
  justify-content: left;
  align-items: center;
  span{
    color: var(--font-secondary);
    display: block;
    line-height: 12px;
    margin-bottom: 5px;
  }
}
.icon-star{
  cursor: pointer;
  font-size: 16px;
  margin-right:8px;
  color: #B3B3B3;
}
.icon-star.on{
  color: var(--font-primary-color);
}
.up{ color:var(--up-color)}
.down{ color:var(--down-color)}

.coin-list-table.el-table /deep/.ascending .sort-caret.ascending{
  border-bottom-color: var(--font-title);
}
.coin-list-table.el-table /deep/.descending .sort-caret.descending{
  border-top-color: var(--font-title);
}
.coin-list-table.el-table /deep/.sort-caret{
  border:4px solid transparent;
  left:3px;
}
.coin-list-table.el-table /deep/.sort-caret.ascending{
  border-bottom-color: var(--font-secondary);
  top:7px;
}
.coin-list-table.el-table /deep/.sort-caret.descending{
  border-top-color: var(--font-secondary);
  bottom:9px;
  
}
.coin-list-table  /deep/ .caret-wrapper{
  width: 14px;
}
.fa-style {
  .coin-list-table /deep/.el-table__cell{
    text-align: right;
    .down,.up{
      direction: ltr;
      display: inline-block;
    }
  }
  .symbol-box{
    justify-content: right;
  }
  .icon-star{
    margin-right: 0;
    margin-left: 8px;
  }
}
</style>
