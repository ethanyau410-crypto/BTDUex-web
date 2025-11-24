<template>
  <div>
    <div class="delegate-form-inline">
      <el-form :inline="true" :model="delegateForm">
        <el-form-item>
          <el-select
            v-model="delegateForm.symbols"
            :placeholder="$t('future.全部合约')"
            clearable
            size="small"
            @change="selectChange($event, 'symbol')"
          >
            <el-option
              :label="item"
              :value="item"
              v-for="(item, index) in symbolData"
              :key="item + index"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item prop="side">
          <el-select
            v-model="delegateForm.side"
            :placeholder="$t('future.方向')"
            size="small"
            @change="selectChange($event, 'side')"
          >
            <el-option
              :label="item.label"
              :value="item.id"
              v-for="(item, index) in sideType"
              :key="item.id + index + index"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item prop="status">
          <el-select
            v-model="delegateForm.status"
            :placeholder="$t('future.状态')"
            size="small"
            @change="selectChange($event, 'date')"
          >
            <el-option
              :label="item.label"
              :value="item.id"
              v-for="(item, index) in statusType"
              :key="item.id + index"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-date-picker
            popper-class="picker-popper"
            size="small"
            v-model="timedate"
            @change="selectChange($event, 'startTime')"
            value-format="timestamp"
            type="datetimerange"
            :default-time="['00:00:00', '23:59:59']"
            range-separator="-"
            :start-placeholder="$t('future.startDate')"
            :end-placeholder="$t('future.endDate')"
          >
          </el-date-picker>
        </el-form-item>
      </el-form>
    </div>
    <OrderTable
      :tableColumn="tableColumn"
      :tableData="tableData"
      :loading="loading"
      :scrollDisabled="scrollDisabled"
      :height="275"
      @loadMore="loadMore"
      :orderListType="orderListType"
    ></OrderTable>
  </div>
</template>

<script>
import OrderTable from "./orderTable.vue";
// 委托纪录
export default {
  name: "delegateList",
  data() {
    return {
      tableColumn: [
        {
          prop: "symbol",
          label: this.$t("future.合约"),
          width: "220"
        },
        {
          prop: "dealWay",
          label: this.$t("future.委托类型")
        },
        {
          prop: "numbers",
          label: this.$t("future.委托数量")
        },
        {
          prop: "filledNums",
          label: this.$t("future.成交数量")
        },
        {
          prop: "delegationPrice",
          label: this.$t("future.委托价")
        },
        {
          prop: "status",
          label: this.$t("future.状态")
        },
        {
          prop: "createTime",
          label: this.$t("future.委托时间")
        }
      ],
      tableData: [],
      pagedata: {
        pageNum: 1,
        pageSize: 6,
        total: null,
        totalPage: null
      },
      delegateForm: {
        side: 0, //0全部；1开多；2开空；3平多；4平空
        status: 0, //状态（0:全部、1:委托中、2:部分成交、3:完全成交、4:已撤单）
        startTime: null,
        endTime: null,
        symbols: null
      },
      symbolData: this.$store.state.user.coinList,
      sideType: [
        { label: this.$t("future.全部"), id: 0 },
        { label: this.$t("future.开多"), id: 1 },
        { label: this.$t("future.开空"), id: 2 },
        { label: this.$t("future.平多"), id: 3 },
        { label: this.$t("future.平空"), id: 4 }
      ],
      statusType: [
        { label: this.$t("future.全部"), id: 0 },
        { label: this.$t("future.委托中"), id: 1 },
        { label: this.$t("future.部分成交"), id: 2 },
        { label: this.$t("future.完全成交"), id: 3 },
        { label: this.$t("future.已撤单"), id: 4 },
        { label: this.$t("bankTransfer.order.t18"), id: 5 }
      ],
      timedate: [],
      loading: false,
      count: 0,
      scrollDisabled: false
    };
  },
  props: {
    socketTableData: {
      type: Object,
      default: () => []
    },
    orderListType: {
      type: String,
      default: "3"
    }
  },
  components: {
    OrderTable
  },
  created() {
    this.getList();
  },
  methods: {
    loadMore() {
      if (this.pagedata.total && this.tableData.length == this.pagedata.total) {
        return false;
      }
      this.count += 1;
      this.pagedata.pageNum = this.count;
      this.getList();
    },
    selectChange(val, type) {
      if (val && type == "startTime") {
        this.delegateForm.startTime = val[0];
        this.delegateForm.endTime = val[1];
      }
      if (!val && type == "startTime") {
        // 清空时执行的操作
        this.delegateForm.startTime = null;
        this.delegateForm.endTime = null;
      }
      this.tableData = [];
      this.pagedata.pageNum = 1;
      this.count = 1;
      this.getList();
    },
    getList() {
      if (this.loading == true) return false;
      this.loading = true;
      let _that = this;
      let postParams = {
        pageNum: _that.pagedata.pageNum,
        ..._that.delegateForm
      };
      _that.$Server
        .get("/uswap/api/historyDelegation", postParams)
        .then(res => {
          // 检查响应状态
          if (res.data.code === 200) {
            _that.tableData.push(...res.data.data.list);
            _that.pagedata.pageNum = res.data.data.pageNum;
            _that.pagedata.pageSize = res.data.data.pageSize;
            _that.pagedata.total = res.data.data.total;
            _that.pagedata.totalPage = res.data.data.totalPage;
            _that.loading = false;

            res.data.data.total == 0
              ? (_that.scrollDisabled = true)
              : (_that.scrollDisabled = false);
          } else {
            // 后端返回错误码时显示错误信息
            _that.$message.error(res.data.message);
            _that.loading = false;
          }
        })
        .catch(err => {
          _that.loading = false;
          // 显示网络错误或其他异常
          if (err.response && err.response.data && err.response.data.message) {
            _that.$message.error(err.response.data.message);
          }
          console.error('期货委托记录接口错误:', err);
        });
    }
  },
  watch: {
    socketTableData: {
      handler: function(n, o) {
        if (n.channel == "delegation") {
          this.tableData = n.data;
        }
      },
      deep: true
    }
  }
};
</script>

<style lang="less" scoped>
.delegate-form-inline {
  background: var(--background-secondary);
  padding: 10px 16px;
  .el-form--inline .el-form-item {
    margin-bottom: 0;
  }
  /deep/.el-form-item__content {
    line-height: 28px;
    font-size: 12px;
  }
  /deep/.el-input__icon {
    line-height: 28px;
    height: 28px;
  }
  /deep/.el-input__inner {
    background: var(--background-input);
    border: 1px solid var(--border-color);
    color: var(--font-white);
   
  }
  /deep/.el-range-input{
    background: var(--background-input);
  }
}
/deep/.el-select-dropdown__item {
  font-size: 12px !important;
}
</style>
