<template>
  <div class="my-position-history" :class="language === 'fa' || language === 'ar-ae' ? 'rtl' : 'ltr'">
    <!-- <div class="bm bm-ac query">
      <el-select
        v-model="query.value"
        placeholder="全部合约"
        size="mini"
        style="width:128px"
      >
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-select>
      <el-date-picker
        class="date"
        v-model="query.value1"
        size="mini"
        type="daterange"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
      >
      </el-date-picker>
    </div> -->
    <el-table
      class="table"
      :data="tableData"
      style="width: 100%"
      v-loading="loading"
    >
      <el-table-column
        :label="$t('copyTrading.myPositionHistoryData.t1')"
        prop="symbol"
        width="200"
      >
        <template slot-scope="scope">
          <div class="bm bm-ac">
            <span class="symbol"
              >{{ scope.row.symbol }}
              {{ $t("copyTrading.positionData.t3") }}</span
            >
            <span class="sell" v-if="scope.row.compactType == 'SELL'">
              {{ $t("copyTrading.positionData.t6") }}</span
            >
            <span class="buy" v-else-if="scope.row.compactType == 'BUY'">
              {{ $t("copyTrading.positionData.t5") }}</span
            >
          </div>
        </template>
      </el-table-column>
      <el-table-column
        :label="$t('copyTrading.myPositionHistoryData.t2')"
        prop="traderMemberName"
      ></el-table-column>
      <el-table-column
        :label="$t('copyTrading.myPositionHistoryData.t3')"
        prop="avgPrice"
      >
      </el-table-column>
      <el-table-column
        :label="$t('copyTrading.myPositionHistoryData.t4')"
        prop="exitAvgPrice"
      ></el-table-column>
      <el-table-column
        :label="$t('copyTrading.myPositionHistoryData.t5')"
        prop="tradeTime"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.tradeTime | ts }}</span>
        </template>
      </el-table-column>
      <el-table-column
        :label="$t('copyTrading.myPositionHistoryData.t6')"
        prop="exitTime"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.exitTime | ts }}</span>
        </template>
      </el-table-column>
      <el-table-column
        :label="$t('copyTrading.myPositionHistoryData.t7')"
        prop="avgPrice"
        :align="getDir()"
      >
        <template slot-scope="scope">
          <span class="moreColor" v-if="scope.row.avgPrice >= 0"
            >+{{ scope.row.avgPrice }}</span
          >
          <span class="lossColor" v-else-if="scope.row.avgPrice < 0">{{
            scope.row.avgPrice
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
        followerHistory: "/uswap/follower/history"
      },
      query: {
        value: "",
        value1: "",
        pageNum: 1,
        pageSize: 10
      },
      total: 0,
      options: [
        {
          label: "全部",
          value: null
        }
      ],
      loading: false,
      tableData: []
    };
  },
  filters: {
    ts: function(num) {
      return timestampToTimeByFormat(num);
    }
  },
  computed: {
    language() {
      return this.$store.state.app.language;
    }
  },
  created() {
    this.getDataList();
  },
  methods: {
    async getDataList() {
      this.loading = true;
      let { data } = await this.$Server.get(this.url.followerHistory, {
        pageNum: this.query.pageNum,
        pageSize: this.query.pageSize
      });
      this.loading = false;
      if (data.code == 200) {
        this.tableData = data.data.list;
        this.query.pageNum = data.data.pageNum;
        this.query.pageSize = data.data.pageSize;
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
.my-position-history {
  padding-bottom: 100px;
}
.query {
  .date {
    margin-left: 12px;
  }
}
.table {
  margin-top: 16px;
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
  .buy {
    font-weight: 500;
    font-size: 10px;
    color: var(--up-color);
    line-height: 14px;
    font-style: normal;
    background: rgba(46, 175, 112, 0.12);
    border-radius: 2px;
    padding: 0 2px;
    margin-left: 6px;
  }
  .sell {
    padding: 0 2px;
    font-weight: 500;
    font-size: 10px;
    color: var(--down-color);
    line-height: 14px;
    font-style: normal;
    background: rgba(227, 73, 73, 0.12);
    border-radius: 2px;
    margin-left: 6px;
  }
  .moreColor {
    color: var(--up-color);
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
  th.el-table__cell {
    // padding: 13px 0;
    padding: 5px 0;
    height: 42px;
  }
  .el-table__cell {
    padding: 15px 0;
  }
  .cell {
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
  .query {
    .date {
      margin: 0 12px 0 0;
    }
  }
  .table {
    /deep/ .el-table__cell {
      text-align: right;
    }
    /deep/ .el-table__cell.is-left {
      text-align: left;
    }
    .buy {
      margin: 0 6px 0 0;
    }
    .sell {
      margin: 0 6px 0 0;
    }
  }
}
</style>
