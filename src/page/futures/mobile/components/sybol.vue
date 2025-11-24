<template>
  <div
    class="overlay"
    v-show="show"
    :class="{ 'fa-style': $store.state.app.language === 'fa' }"
  >
    <div class="trade-panel" :class="{ show: show }" v-loading="isLoading">
      <div class="close-button" @click.stop="closeTrade">
        <i class="el-icon-close close-img"></i>
      </div>
      <div class="content-buts">
        <div class="title">{{ $t("spotB.t10") }}</div>
      </div>
      <div class="content">
        <div class="nav bm bm-pj">
          <div class="bm">
            <div
              class="nav-li"
              @click="navIndexChange('0')"
              :class="navIndex == '0' ? 'active' : ''"
            >
              {{ $t("spot.自选") }}
            </div>
            <div
              class="nav-li"
              @click="navIndexChange('1')"
              :class="navIndex == '1' ? 'active' : ''"
            >
              {{ $t("spot.全部") }}
            </div>
          </div>
        </div>

        <el-table
          :data="data"
          class="table"
          height="9.8667rem"
          :border="false"
          :default-sort="sortDefult"
          @row-click="symbolChange"
        >
          <el-table-column
            prop="symbol"
            :label="$t('future.名称')"
            width="120"
            sortable
            :align="$store.state.app.language === 'fa' ? 'right' : 'left'"
          >
            <template slot-scope="scope">
              <div class="bm">
                <div class="bm bm-ac">
                  <img
                    @click.stop="starChange(scope.row)"
                    :src="
                      scope.row.isSelf == true
                        ? require('@/assets/mobile/score-active.png')
                        : require('@/assets/mobile/score.png')
                    "
                    style="width: 0.4267rem; height: 0.4267rem; "
                  />
                </div>
                <div class="sybol-name">
                  <div class="name">
                    {{ scope.row.symbol }} <span class="fw500"></span>
                  </div>
                  <div>{{ $t("future.永续") }}</div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="indexPrice"
            :label="$t('future.最新价')"
            sortable
            :align="$store.state.app.language === 'fa' ? 'left' : 'right'"
          >
          </el-table-column>
          <el-table-column
            prop="upRate"
            :label="$t('future.涨跌幅')"
            sortable
            :align="$store.state.app.language === 'fa' ? 'left' : 'right'"
          >
            <template slot-scope="scope">
              <div class="moreColor w100" v-if="scope.row.upRate >= 0">
                +{{ scope.row.upRate }}
              </div>
              <div class="lossColor w100" v-else-if="scope.row.upRate < 0">
                {{ scope.row.upRate }}
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    showOverlay: {
      type: Boolean,
      default: false
    },
    tableData: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      show: false,
      isLoading: false,
      data: [],
      navIndex: "1",
      sortDefult: { prop: "date", order: "indexPrice" }
    };
  },
  watch: {
    showOverlay: {
      handler(val) {
        this.show = val;
      }
    },
    tableData: {
      handler(val) {
        this.data = JSON.parse(JSON.stringify(val));
      },
      deep: true
    }
  },
  methods: {
    navIndexChange(val) {
      this.navIndex = val;
      this.$emit("handleChangeTabs", val);
    },
    closeTrade() {
      this.$emit("closeSybol");
    },
    starChange(data) {
      this.$emit("handleChangeMark", data, 1);
    },

    symbolChange(symbol) {
      this.$emit("handleChangeMark", symbol, 2);
      this.$store.commit("user/setUserOption", { nodata: true });
      localStorage.removeItem("userOption");
      this.$store.commit("user/saveCoinInfo", symbol);
    }
  }
};
</script>
<style scoped lang="less">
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
    .content-buts {
      margin-top: 0rem;
      padding: 0.4533rem 0.4267rem 0.4267rem 0.4267rem;
      // height: 1.3867rem;
      display: flex;
      align-items: center;
      .title {
        font-size: 0.4267rem;
        color: #04091a;
        line-height: 0.5067rem;
        font-weight: 500;
      }
    }
    .content {
      .nav {
        height: 0.8rem;
        padding: 0 0.32rem;
        border-bottom: 0.0267rem solid #e7e9f2;
        .nav-li {
          font-size: 0.3733rem;
          color: #8d93a6;
          line-height: 0.4533rem;
          margin-right: 0.4267rem;
          position: relative;
        }
        .active {
          font-size: 0.3733rem;
          color: #04091a;
          line-height: 0.4533rem;
          font-weight: 500;
          &::after {
            content: "";
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 100%;
            height: 0.0533rem;
            border-radius: 0.0267rem;
            background: #0053ff;
          }
        }

        .rizhi-icon {
          width: 0.4267rem;
          height: 0.4267rem;
          background: url(~@/assets/mobile/rizhi.png) no-repeat;
          background-size: 100% 100%;
        }
      }
      .el-table.table {
        width: calc(100% - 0.8533rem) !important;
        margin: 0 auto;
        color: #04091a;
        &::before {
          height: 0;
        }
        /deep/ .cell {
          padding: 0;
        }
        /deep/ td.el-table__cell,
        /deep/ th.el-table__cell {
          border-bottom: 0;
          padding: 0;
        }
        /deep/ th.el-table__cell > .cell {
          padding: 0;
          height: 0.64rem;
          font-size: 0.32rem;
          color: #8d93a6;
          line-height: 0.4rem;
          font-weight: 400;
        }
        /deep/.descending .sort-caret.descending {
          border-top-color: #000;
        }
        /deep/ .ascending .sort-caret.ascending {
          border-bottom-color: #000;
        }
        .sybol-name {
          margin-top: 0.0533rem;
          font-size: 0.32rem;
          color: #8d93a6;
          line-height: 0.4rem;
          padding: 0.16rem 0;
          .name {
            font-size: 0.32rem;
            color: #04091a;
            line-height: 0.4rem;
            font-weight: 500;
          }
        }
        .fw500 {
          font-weight: 500;
          color: #8d93a6;
          line-height: 0.4rem;
        }
      }
    }
  }
  .trade-panel.show {
    min-height: 12.9333rem; /* 2/3 of the viewport height */
    overflow-y: auto;
  }
  .close-button {
    position: absolute;
    top: 0.5333rem;
    right: 0.4267rem;
    cursor: pointer;
    .close-img {
      font-size: 0.4533rem;
      color: #8d93a6;
      font-weight: 700;
    }
  }
  img {
    margin-right: 0.2133rem;
  }
  .moreColor {
    text-align: right !important;
    padding-right: 0.1333rem;
  }
  .lossColor {
    text-align: right !important;
    padding-right: 0.1333rem;
  }
}
.fa-style {
  .trade-panel {
    .close-button {
      right: inherit;
      left: 0.4267rem;
    }
    .content {
      .nav {
        .nav-li {
          margin-right: 0 0 0 0.4267rem;
        }
      }
    }
  }
  img {
    margin: 0 0 0 0.2133rem;
  }
  .moreColor {
    text-align: left !important;
    padding-left: 0.1333rem;
  }
  .lossColor {
    text-align: left !important;
    padding-left: 0.1333rem;
  }
}
</style>
