<template>
  <div class="spot-trading-container">
    <!-- 第一部分：标题 -->
    <div class="title-section">
      <div class="section-title">
        {{ $t('pageContent.userasset.earnings.spotTradingPerformance') }}
        <img class="info-icon" src="@/assets/Refactor/userinfo/info-icon.svg" alt="info" @click="showInfoDialog = true" />
      </div>
    </div>
    
    <!-- 第二部分：描述 -->
    <div class="description-section">
      <div class="subtitle">{{ $t('pageContent.userasset.earnings.tradingDescription') }}</div>
    </div>
    
    <!-- 第三部分：数据指标 -->
    <div class="metrics-section">
      <div class="trading-data">
        <div class="data-item">
          <div class="label">{{ $t('pageContent.profitAmount') }}</div>
          <div :class="`value num-${getNumberSign(tradingData.incomeRate)}`">
            <!-- <span v-if="isDataVisible">-$9321.99(-5.24%)</span> -->
            <span v-if="isDataVisible">{{ tradingData.incomeRate || '--' }}</span>
            <span v-else>***</span>
          </div>
        </div>
        
        <div class="data-item">
          <div class="label">{{ $t('spot.成交均价') }}</div>
          <div class="value">
            <!-- <span v-if="isDataVisible">$9999.00</span> -->
            <span v-if="isDataVisible">{{ tradingData.avgPrice || '--' }}</span>
            <span v-else>***</span>
          </div>
        </div>
        
        <div class="data-item">
          <div class="label">{{ $t('spot.最新价') }}</div>
          <div class="value">
            <!-- <span v-if="isDataVisible">$9999.00</span> -->
            <span v-if="isDataVisible">{{ tradingData.newPrice || '--' }}</span>
            <span v-else>***</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 信息弹窗 -->
    <el-dialog
      :title="$t('pageContent.userasset.earnings.spotTradingProfit')"
      :visible.sync="showInfoDialog"
      width="420px"
      custom-class="earnings-info-dialog"
      center
      :show-close="true"
    >
      <div class="earnings-info-content">
        <div class="earnings-info-main-desc">
          {{ $t('pageContent.userasset.earnings.profitCalculationDesc') }}
        </div>
        
        <div class="earnings-info-sections">
          <div class="earnings-info-item">
            <div class="item-title">{{ $t('spot.成交均价') }}</div>
            <div class="item-desc">{{ $t('pageContent.userasset.earnings.avgPriceFormula') }}</div>
          </div>
          
          <div class="earnings-info-item">
            <div class="item-title">{{ $t('pageContent.profitAmount') }}</div>
            <div class="item-desc">{{ $t('pageContent.userasset.earnings.profitAmountFormula') }}</div>
            <div class="item-desc sub-item-desc" v-if="selectedCoin != 'USDT'">
              <span>{{ $t('pageContent.userasset.earnings.netpurchaseQuantity').replace('%s', tradingData.buyAmount) }}</span>
              <span v-if="tradingData.buyAmount && tradingData.buyAmount != '--'">{{ selectedCoin }}</span>
            </div>
          </div>
          
          <div class="earnings-info-item">
            <div class="item-title">{{ $t('spot.收益率') }}</div>
            <div class="item-desc">{{ $t('pageContent.userasset.earnings.profitRateFormula') }}</div>
          </div>
        </div>
      </div>
      
      <span slot="footer" class="earnings-dialog-footer">
        <el-button type="primary" class="earnings-confirm-btn" @click="showInfoDialog = false">{{ $t('pageContent.userasset.earnings.okay') }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'EarningsTradingRecord',
  props: {
    isDataVisible: {
      type: Boolean,
      default: true
    },
    tradingData: {
      type: Object,
      default: () => ({
        incomeRate: '',
        avgPrice: '',
        newPrice: '',
        buyAmount: '--',
      })
    },
    selectedCoin: {
      type: String,
      default: 'BTC'
    },
  },
  data() {
    return {
      showInfoDialog: false // 控制信息弹窗显示
    };
  },
  methods: {
    getNumberSign(value) {
      if (value === null || value === undefined) return null

      // 转字符串并清理空格
      let str = String(value).trim()

      if (!str) return null

      // 提取第一个正负号（若存在）
      const firstSignMatch = str.match(/[+-]/)
      let firstSign = firstSignMatch ? firstSignMatch[0] : null

      // 去掉货币符号、百分号、逗号、括号等无关字符
      let cleaned = str.replace(/[$¥€₩£,%\(\)]/g, '')

      // 提取数值部分
      const num = parseFloat(cleaned)
      if (isNaN(num)) return null

      // 以第一个出现的正负号为准
      if (firstSign === '+') return 1
      if (firstSign === '-') return -1

      // 否则用数值本身判断
      if (num > 0) return 1
      if (num < 0) return -1
      if (num === 0) return 0

      return null
    }
  }
};
</script>

<style lang="less" scoped>
.spot-trading-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 第一部分：标题 */
.title-section {
  /* background: var(--background-secondary); */
  border-radius: 12px;
  padding: 20px 0 0 0;
  border: none;
  box-shadow: var(--shadow-card);
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--font-white);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-icon {
  width: 16px;
  height: 16px;
  cursor: help;
  opacity: 0.6;
  transition: opacity 0.2s ease;
}

.info-icon:hover {
  opacity: 1;
}

/* 信息弹窗样式 - 深色主题 */
/deep/ .el-dialog{
  background-color: var(--background-secondary);
  border-radius: 12px;
  .el-dialog__header{
    color: var(--font-white);
    border-bottom: none;
    text-align: left !important;
  }
  .el-dialog__body{
    padding: 0px 25px 0px 25px !important;
  }
  .el-dialog__title{
    color: var(--font-white) !important;
  }
  .el-dialog__close{
    color: var(--font-white) !important;
  }
}

::v-deep .earnings-info-dialog .el-dialog__body {
  padding: 0 20px 20px 20px;
}

.earnings-info-content {
  color: var(--font-white);
}

.earnings-info-main-desc {
  font-size: 13px;
  color: var(--font-lang);
  line-height: 1.6;
  margin-bottom: 20px;
  font-weight: 400;
  white-space: pre-line;
}

.earnings-info-sections {
  margin-top: 20px;
}

.earnings-info-item {
  margin-bottom: 16px;
}

.item-title {
  font-size: 14px;
  color: var(--font-white);
  font-weight: 500;
  margin-bottom: 6px;
}

.item-desc {
  font-size: 13px;
  color: var(--font-lang);
  line-height: 1.5;
  font-weight: 400;
}

.sub-item-desc {
  margin-top: 12px;
}

::v-deep .earnings-info-dialog .el-dialog__footer {
  padding: 20px 20px 24px 20px;
  text-align: center;
  border-top: none;
}

.earnings-confirm-btn {
  background: var(--primary-color) !important;
  border: none !important;
  color: var(--font-black) !important;
  border-radius: 20px !important;
  padding: 12px 0 !important;
  font-size: 14px !important;
  font-weight: 500 !important;
  width: 100% !important;
  height: 40px !important;
  box-shadow: none !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}


/* 第二部分：描述 */
.description-section {
  width: max-content;
  background: var(--background-input-gray);
  border-radius: 12px;
  padding: 10px;
  border: none;
}

.subtitle {
  font-size: 14px;
  color: var(--font-gray);
  margin: 0;
  line-height: 1.5;
}

/* 第三部分：数据指标 */
.metrics-section {
  background: var(--button-info-bg);
  border-radius: 16px;
  padding: 20px 30px;
  border: none;
  border: 1px solid var(--border-card-gray);
}

.trading-data {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}

.data-item {
  text-align: left;
  &:last-child {
    text-align: right;
  }
}

.label {
  font-size: 14px;
  color: var(--font-gray);
  margin-bottom: 8px;
}

.value {
  font-size: 18px;
  font-weight: 600;
  color: var(--font-white);
}

.value.num--1 {
  color: var(--status-error);
}

.value.num-1 {
  color: var(--security-level-3);
}


/* 响应式设计 */
@media (max-width: 768px) {
  .spot-trading-container {
    gap: 12px;
  }
  
  .title-section,
  .description-section,
  .metrics-section {
    padding: 16px;
  }
  
  .trading-data {
    flex-direction: column;
    gap: 16px;
  }
  
  .data-item {
    text-align: left;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .label {
    margin-bottom: 0;
  }
  
  .section-title,
  .recommendation-title {
    font-size: 14px;
  }
}
</style>
