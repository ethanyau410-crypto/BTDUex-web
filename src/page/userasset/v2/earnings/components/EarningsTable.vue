<template>
  <div class="earnings-table">
    <div class="table-header">
      <div class="table-title">{{ title }}</div>
    </div>
    
    <!-- 筛选器移到标题下方 -->
    <div class="table-filters" v-if="showFilters">
      <div class="search-item" v-if="showTypeFilter">
        <span class="search-item-label">{{ $t('finance.t5') }}</span>
        <el-select
          v-model="selectedType"
          size="small"
          :placeholder="$t('freetrade.t4')"
          @change="onTypeChange"
        >
          <el-option
            v-for="type in typeList"
            :key="type.key"
            :label="type.name"
            :value="type.type"
          >
          </el-option>
        </el-select>
      </div>
      <div class="search-item" v-if="showCoinFilter">
        <span class="search-item-label">{{ $t('finance.t4') }}</span>
        <el-select
          size="small"
          v-model="selectedCoin"
          :placeholder="$t('freetrade.t4')"
          @change="onCoinChange"
        >
          <el-option
            v-for="coin in coinList"
            :key="coin.unit"
            :label="coin.unit"
            :value="coin.coinId"
          >
          </el-option>
        </el-select>
      </div>
    </div>
    
    <!-- 加载状态 -->
    <div v-if="loading" class="loading-container">
      <div class="loading-spinner"></div>
      <!-- <div class="loading-text">加载中...</div> -->
    </div>
    
    <!-- 数据表格 -->
    <div v-else class="table-container">
      <table class="earnings-table-content">
        <thead>
          <tr>
            <th v-for="column in visibleColumns" :key="column.key">
              {{ column.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in tableData" :key="index" @click="handleRowClick(item)">
            <td v-for="column in visibleColumns" :key="column.key" :class="column.className">
              <!-- 时间字段 -->
              <span v-if="column.key === 'time'">{{ formatTimestamp(item.time) }}</span>
              <!-- 币种字段 -->
              <span v-else-if="column.key === 'symbol'">{{ item.symbol }}</span>
              <!-- 类型字段 -->
              <span v-else-if="column.key === 'typeName'" class="type-badge">{{ item.typeName }}</span>
              <!-- 数量字段 -->
              <span v-else-if="column.key === 'amount'">
                <span v-if="isDataVisible">{{ item.amount | formatNumber }}</span>
                <span v-else>***</span>
              </span>
              <!-- 状态字段 -->
              <span v-else-if="column.key === 'status'" :class="getStatusClass(item.status)">
                {{ getStatusText(item.status) }}
              </span>
              <!-- 默认字段 -->
              <span v-else>{{ item[column.key] || '--' }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <!-- 空数据状态 -->
    <ListNone v-if="!loading && !tableData.length" :text="$t('spot.暂无数据')" />
    
    <!-- 分页组件 -->
    <div v-if="showPagination && tableData.length > 0" class="pagination-wrapper">
      <el-pagination
        background
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page.sync="pagination.pageNo"
        :page-size="pagination.pageSize"
        layout="prev, pager, next"
        :total="pagination.totalElements"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
import ListNone from '@/components/base/listnone.vue';
import { mapGetters, mapActions } from 'vuex';

export default {
  name: 'EarningsTable',
  components: {
    ListNone
  },
  props: {
    // 基础配置
    title: {
      type: String,
      default: () => ''
    },
    // tableType 移除，组件专门用于钱包类型
    
    // 显示控制
    isDataVisible: {
      type: Boolean,
      default: true
    },
    showFilters: {
      type: Boolean,
      default: true
    },
    showCoinFilter: {
      type: Boolean,
      default: true
    },
    showTypeFilter: {
      type: Boolean,
      default: true
    },
    showPagination: {
      type: Boolean,
      default: true
    },
    
    // 列配置
    columns: {
      type: Array,
      default: () => []
    },
    
    // 外部数据（用于非API模式）
    externalData: {
      type: Array,
      default: () => []
    },
    
    // API配置
    useApi: {
      type: Boolean,
      default: true
    },
    accountType: {
      type: Number,
      default: 1 // 钱包账户
    }
  },
  
  data() {
    return {
      selectedCoin: '',
      selectedType: '',
      tableData: [],
      loading: true,
      pagination: {
        pageNo: 1,
        pageSize: 20,
        totalElements: 0,
        totalPages: 0
      }
    };
  },
  
  computed: {
    ...mapGetters('finance', [
      'getCoinList',
      'getTypeList',
      'isCoinListLoading',
      'isTypeListLoading'
    ]),
    
    coinList() {
      return this.getCoinList;
    },
    
    typeList() {
      return this.getTypeList;
    },
    
    // 根据表格类型返回可见的列配置
    visibleColumns() {
      if (this.columns.length > 0) {
        return this.columns;
      }
      // 默认列配置（只支持钱包类型）
      return [
        { key: 'time', label: this.$t("finance.t3"), component: 'TimeCell', className: 'date-cell' },
        { key: 'symbol', label: this.$t("finance.t4"), component: 'CoinCell', className: 'coin-cell' },
        { key: 'typeName', label: this.$t("finance.t5"), component: 'TypeCell', className: 'type-cell' },
        { key: 'amount', label: this.$t("finance.t6"), component: 'AmountCell', className: 'amount-cell' },
        { key: 'status', label: this.$t("finance.t7"), component: 'StatusCell', className: 'status-cell' }
      ];
    }
  },
  
  created() {
    if (this.useApi) {
      this.initSelectOptions();
    } else {
      this.tableData = this.externalData;
    }
  },
  
  watch: {
    externalData: {
      handler(newData) {
        if (!this.useApi) {
          this.tableData = newData;
        }
      },
      immediate: true
    }
  },
  
  methods: {
    ...mapActions('finance', [
      'fetchCoinList',
      'fetchTypeList',
      'fetchWalletRecords'
    ]),
    
    // 初始化下拉选项数据
    async initSelectOptions() {
      try {
        console.log('🔄 [EarningsTable] 开始初始化下拉选项数据...');
        
        // 获取币种列表
        const coinResult = await this.fetchCoinList(this.accountType);
        console.log('💰 [EarningsTable] 币种列表请求结果:', coinResult);
        
        // 获取类型列表
        const typeForApi = this.accountType === 4 ? 3 : this.accountType;
        const typeResult = await this.fetchTypeList(typeForApi);
        console.log('📋 [EarningsTable] 类型列表请求结果:', typeResult);
        
        // 等待数据更新
        await this.$nextTick();
        
        // 设置默认选中值
        if (this.coinList.length > 0) {
          this.selectedCoin = this.coinList[0].coinId;
        }
        if (this.typeList.length > 0) {
          this.selectedType = this.typeList[0].type;
        }
        
        // 初始化完成后获取数据
        await this.fetchTableData();
      } catch (error) {
        console.error('❌ [EarningsTable] 初始化下拉选项失败:', error);
      }
    },
    
    // 获取表格数据
    async fetchTableData() {
      if (!this.useApi) return;
      
      try {
        this.loading = true;
        console.log('🔄 [EarningsTable] 开始获取表格数据...');
        
        const params = {
          accountType: this.accountType,
          coinId: this.selectedCoin,
          notesType: this.selectedType,
          pageNo: this.pagination.pageNo,
          pageSize: this.pagination.pageSize
        };
        
        const result = await this.fetchWalletRecords(params);
        console.log('📋 [EarningsTable] 表格数据获取结果:', result);
        
        if (result.success) {
          this.tableData = result.data.list;
          this.pagination.totalElements = result.data.totalElements;
          this.pagination.totalPages = result.data.totalPages;
          console.log('✅ [EarningsTable] 表格数据更新完成:', this.tableData);
        } else {
          console.error('❌ [EarningsTable] 获取表格数据失败:', result.error);
        }
      } catch (error) {
        console.error('❌ [EarningsTable] 获取表格数据异常:', error);
      } finally {
        this.loading = false;
      }
    },
    
    // 获取单元格组件
    getCellComponent(column) {
      // 简化版本：直接返回字符串内容，不使用动态组件
      return 'span';
    },
    
    // 处理单元格点击
    handleCellClick(data) {
      this.$emit('cell-click', data);
    },
    
    // 处理行点击
    handleRowClick(item) {
      console.log('🔄 [EarningsTable] 行点击:', item);
      this.$emit('row-click', item);
    },
    
    // 时间格式化方法
    formatTimestamp(timestamp) {
      if (!timestamp) return '--';
      const date = new Date(timestamp);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      const seconds = String(date.getSeconds()).padStart(2, '0');
      return `${year}/${month}/${day} ${hours}:${minutes}:${seconds}`;
    },
    
    // 币种选择变化
    onCoinChange() {
      console.log('🔄 [EarningsTable] 币种选择变化:', this.selectedCoin);
      this.pagination.pageNo = 1;
      this.fetchTableData();
      this.$emit('coin-change', this.selectedCoin);
    },
    
    // 类型选择变化
    onTypeChange() {
      console.log('🔄 [EarningsTable] 类型选择变化:', this.selectedType);
      this.pagination.pageNo = 1;
      this.fetchTableData();
      this.$emit('type-change', this.selectedType);
    },
    
    // 分页大小变化
    handleSizeChange(val) {
      console.log('📄 [EarningsTable] 每页条数变化:', val);
      this.pagination.pageSize = val;
      this.pagination.pageNo = 1;
      this.fetchTableData();
    },
    
    // 当前页变化
    handleCurrentChange(val) {
      console.log('📄 [EarningsTable] 当前页变化:', val);
      this.pagination.pageNo = val;
      this.fetchTableData();
    },
    
    // 获取状态样式类
    getStatusClass(status) {
      const statusMap = {
        0: 'status-pending',
        1: 'status-success', 
        2: 'status-failed',
        4: 'status-pending',
        5: 'status-cancelled'
      };
      return statusMap[status] || '';
    },
    
    // 获取状态文本
    getStatusText(status) {
      const statusMap = {
        0: this.$t("finance.t11"), // 待审核
        1: this.$t("finance.t14"), // 成功/已完成
        2: this.$t("finance.t13"), // 失败
        4: this.$t("finance.t11"), // 待审核
        5: this.$t("finance.t12")  // 取消
      };
      return statusMap[status] || status;
    }
  }
};
</script>

<style lang="less" scoped>
.earnings-table {
  background: var(--background-dark);
  border-radius: var(--border-radius-lg);
  padding: 24px 0 0 0;
  border: none;
  box-shadow: var(--shadow-card);
}

.earnings-table .table-header {
  margin-bottom: 16px;
}

.earnings-table .table-header .table-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--font-white);
}

.earnings-table .table-filters {
  display: flex;
  gap: 30px;
  margin-bottom: 20px;
  justify-content: flex-start;
}
.table-filters{
  /deep/ .el-select .el-input__inner{
    background: var(--background-dark) !important;
    border: 1px solid var(--border-grey) !important;
    color: var(--font-white) !important;
  }
  
  // /deep/ .el-select .el-input__inner:focus{
  //   border-color: var(--primary-color) !important;
  // }
  
  // /deep/ .el-select .el-input__inner:hover{
  //   border-color: var(--border-color-light) !important;
  // }
}

/* 下拉框选项样式 */
/deep/ .el-select-dropdown{
  background: var(--background-card-dark) !important;
  border: 1px solid var(--border-grey) !important;
}

/deep/ .el-select-dropdown .el-option{
  background: var(--background-card-dark) !important;
  color: var(--font-white) !important;
}

/deep/ .el-select-dropdown .el-option:hover{
  background: var(--background-hover) !important;
}

/deep/ .el-select-dropdown .el-option.selected{
  background: var(--primary-color) !important;
  color: var(--font-white) !important;
}

.earnings-table .search-item {
  min-width: 120px;
  gap: 20px;
  display: flex;
  align-items: center;
}

.loading-container {
  text-align: center;
  padding: 40px 20px;
}

.loading-spinner {
  width: 30px;
  height: 30px;
  border: 3px solid var(--border-color);
  border-top: 3px solid var(--primary-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}

.loading-text {
  color: var(--font-gray);
  font-size: 14px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.earnings-table .table-container {
  overflow-x: auto;
}

.earnings-table .earnings-table-content {
  width: 100%;
  border-collapse: collapse;
}

.earnings-table .earnings-table-content th {
  text-align: left;
  padding: 12px;
  font-weight: 600;
  color: var(--font-gray);
  font-size: 12px;
  /* border-bottom: 1px solid var(--border-color); */
}

.earnings-table .earnings-table-content td {
  /* padding: 16px 12px; */
  /* border-bottom: 1px solid var(--border-color); */
  color: var(--font-white);
  height: 60px;
  vertical-align: middle;
  padding: 0 12px;
  font-size: 14px;
}

.earnings-table .earnings-table-content tbody tr td {
  text-align: left;
  &:first-child {
    border-top-left-radius: 8px;
    border-bottom-left-radius: 8px;
  }
  &:last-child {
    border-top-right-radius: 8px;
    border-bottom-right-radius: 8px;
  }
}

.earnings-table .earnings-table-content tbody tr:hover {
  background-color: var(--button-info-bg); 
  cursor: pointer;
}

.earnings-table .earnings-table-content td.no-data {
  text-align: center;
  color: var(--font-gray);
  font-style: italic;
}

.earnings-table .coin-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.earnings-table .coin-info .coin-icon {
  width: 24px;
  height: 24px;
  border-radius: 50%;
}

.earnings-table .transaction-type {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

.earnings-table .transaction-type.buy {
  background: var(--primary-cyan-alpha-10);
  color: var(--primary-color);
}

.earnings-table .transaction-type.sell {
  background: var(--status-error-alpha-10);
  color: var(--status-error);
}

.earnings-table .profit-loss {
  font-weight: 600;
}

.earnings-table .profit-loss.positive {
  color: var(--primary-color);
}

.earnings-table .profit-loss.negative {
  color: var(--status-error);
}

.earnings-table .currency {
  color: var(--font-gray);
  font-size: 14px;
  margin-left: 4px;
}

.type-badge {
  background: var(--info-color);
  color: var(--font-white);
  border-radius: var(--border-radius-sm);
  font-size: 14px;
  font-weight: 500;
}

.status-pending {
  color: var(--warning-color);
}

.status-success {
  color: var(--primary-color); /* 青蓝色，表示已完成 */
}

.status-failed {
  color: var(--error-color);
}

.status-cancelled {
  color: var(--font-gray);
}

.pagination-wrapper {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  padding: 16px 0;
}

@media (max-width: 768px) {
  .earnings-table .table-header {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }
}
</style>
