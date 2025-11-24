<template>
  <div>
    <el-table
      class="table"
      :data="tableData"
      style="width: 100%"
      v-loading="loading"
    >
      <el-table-column :label="$t('copyTrading.positionData.t1')">
        <template slot-scope="scope">
          <div>
            {{ scope.row.symbol }}
            {{
              scope.row.swapType === "DELIVERY"
                ? $t("copyTrading.positionData.t2")
                : $t("copyTrading.positionData.t3")
            }}
          </div>
        </template>
      </el-table-column>
      <el-table-column :label="$t('copyTrading.positionData.t4')" prop="side">
        <template slot-scope="scope">
          <div>
            {{
              scope.row.side == "LONG"
                ? $t("copyTrading.positionData.t5")
                : $t("copyTrading.positionData.t6")
            }}
          </div>
        </template>
      </el-table-column>
      <el-table-column :label="$t('copyTrading.positionData.t7')" prop="mul">
        <template slot-scope="scope">
          <div>{{ scope.row.mul }}X</div>
        </template>
      </el-table-column>
      <el-table-column
        :label="$t('copyTrading.positionData.t8')"
        prop="avgPrice"
      ></el-table-column>
      <el-table-column
        :label="$t('copyTrading.positionData.t9')"
        prop="positionCoinValue"
      ></el-table-column>
      <el-table-column
        :label="$t('copyTrading.positionData.t10')"
        prop="markPrice"
      ></el-table-column>
      <el-table-column
        :label="$t('copyTrading.positionData.t11')"
        prop="unrealizedProfit"
      >
        <template slot-scope="scope">
          <span class="moreColor" v-if="scope.row.unrealizedProfit >= 0"
            >+{{ scope.row.unrealizedProfit }}</span
          >
          <span class="lossColor" v-else-if="scope.row.unrealizedProfit < 0">{{
            scope.row.unrealizedProfit
          }}</span>
        </template>
      </el-table-column>
      <el-table-column
        :label="$t('copyTrading.positionData.t12')"
        prop="profit"
        :align="getDir()"
      >
        <template slot-scope="scope">
          <span class="moreColor" v-if="scope.row.profit >= 0"
            >+{{ scope.row.profit }}</span
          >
          <span class="lossColor" v-else-if="scope.row.profit < 0">{{
            scope.row.profit
          }}</span>
        </template>
      </el-table-column>
    </el-table>
    <div class="bm bm-pc pagination">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page.sync="query.pageNum"
        :page-size="query.pageSize"
        layout="prev, pager, next"
        :total="total"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
import { timestampToTimeByFormat } from "@/lib/utils/date.js";
export default {
  data() {
    return {
      url: {
        traderCurrentPosition: "/uswap/trader/currentPosition"
      },
      query: {
        pageNum: 1,
        pageSize: 10
      },
      tableData: [],
      total: 0,
      loading: false
    };
  },
  filters: {
    ts: function(num) {
      return timestampToTimeByFormat(num);
    }
  },
  created() {
    this.getDataList();
  },
  methods: {
    async getDataList() {
      this.loading = true;
      let { data } = await this.$Server.get(this.url.traderCurrentPosition, {
        memberId: this.$route.query.id,
        pageNum: this.query.pageNum,
        pageSize: this.query.pageSize
      });
      this.loading = false;
      if (data.code == 200) {
        this.tableData = data.data.list;
        this.tableData.map(v => {
          let moreNumber = v.side == "LONG" ? 1 : -1;
          let positionValue = v.positionValue / v.tradePrice;

          v.unrealizedProfit =
            moreNumber * (v.avgPrice - v.tradePrice) * positionValue;
        });
        this.query.pageNum = data.data.pageNum;
        this.query.pageSize = data.data.pagepageSizeNum;
        this.total = data.data.total;
      }
    },

    handleSizeChange(val) {
      this.query.pageSize = val;
      this.getDataList();
    },
    handleCurrentChange(val) {
      this.query.pageNum = val;
      this.getDataList();
    },
    getDir() {
      if (this.$store.state.app.language === "fa") {
        return "left";
      } else {
        return "right";
      }
    }
  }
};
</script>

<style scoped lang="less">
.table {
  .img {
    width: 32px;
    height: 32px;
    border-radius: 50%;
  }
  .remove {
    font-weight: 500;
    font-size: 14px;
    color: #ffffff;
    text-align: center;
    font-style: normal;
    font-weight: 400;
    height: 32px;
    line-height: 32px;
  }
  /deep/ td.el-table__cell,
  /deep/ th.el-table__cell.is-leaf {
    border: 0;
  }
}
.pagination {
  margin-top: 24px;
}
/deep/ .el-table::before {
  height: 0;
}
/deep/ .el-table {
  .el-table__cell {
    // padding: 13px 0;
    padding: 5px 0;
    height: 42px;
  }
  .cell {
    font-family: HarmonyOS_Sans_SC_Medium;
    font-size: 14px;
    color: #04091a;
    line-height: 17px;
    font-style: normal;
    font-weight: 500;
  }
  th.el-table__cell > .cell {
    font-size: 12px;
    color: #8d93a6;
    line-height: 16px;
    font-style: normal;
    font-weight: 400;
  }
}
.rtl {
  .table {
    /deep/ .el-table__cell {
      text-align: right;
    }
    /deep/ .el-table__cell.is-left {
      text-align: left;
    }
  }
}
</style>
