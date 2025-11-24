<template>
  <div class="earnings-wallet-details">
    <!-- 使用重构后的 EarningsTable 组件 -->
    <EarningsTable
      :title="$t('pageContent.userasset.earnings.spotDetails')"
      :isDataVisible="isDataVisible"
      :showFilters="true"
      :showCoinFilter="true"
      :showTypeFilter="true"
      :showPagination="true"
      :useApi="true"
      :accountType="1"
      @coin-change="onCoinChange"
      @type-change="onTypeChange"
      @cell-click="onCellClick"
    />
  </div>
</template>

<script>
import EarningsTable from './EarningsTable.vue';

export default {
  name: 'EarningsWalletDetails',
  components: {
    EarningsTable
  },
  props: {
    isDataVisible: {
      type: Boolean,
      default: true
    },
    walletDetails: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    // 币种选择变化
    onCoinChange(selectedCoin) {
      console.log('🔄 [EarningsWalletDetails] 币种选择变化:', selectedCoin);
      this.$emit('coin-change', selectedCoin);
    },
    
    // 类型选择变化
    onTypeChange(selectedType) {
      console.log('🔄 [EarningsWalletDetails] 类型选择变化:', selectedType);
      this.$emit('type-change', selectedType);
    },
    
    // 单元格点击
    onCellClick(data) {
      console.log('🔄 [EarningsWalletDetails] 单元格点击:', data);
      this.$emit('cell-click', data);
    }
  }
};
</script>

<!-- 样式已由 EarningsTable 组件提供 -->





