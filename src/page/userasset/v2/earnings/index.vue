<template>
  <div class="spot-earnings-container">
    <!-- 加载状态 -->
    <div v-if="loading" class="loading-container">
      <div class="loading-spinner"></div>
      <!-- <div class="loading-text">加载中...</div> -->
    </div>
    
    <!-- 主要内容 -->
    <div v-else>
      <!-- 币种头部信息 -->
      <earnings-header 
        :selected-coin="selectedCoin"
        :coin-icon="coinInfo && coinInfo.icon ? coinInfo.icon : ''"
        :coin-amount="assetsData.coinAmount || 0"
        :coin-balance="assetsData.coinBalance || 0"
        :is-data-visible="isDataVisible"
        :account1-options="account1Options"
        :account2-options="account2Options"
        :coin-options="coinOptions"
        :finance-account-visible="financeAccountVisible"
        @toggle-visibility="toggleDataVisibility"
        @transfer-success="handleTransferSuccess"
        @refresh-assets="handleRefreshAssets"
        @refresh-fiat-list="refreshFiatList"
      />
    
    <!-- 收益图表区域 -->
    <earnings-chart
      ref="earningsChart"
      :selected-period="selectedPeriod"
      :chart-data="chartData"
      @period-change="periodChange"
    />

    <!-- 现货交易表现 -->
    <earnings-trading-record 
      :is-data-visible="isDataVisible"
      :trading-data="coinWalletAssetDetail"
      :selected-coin="selectedCoin"
    />

    <!-- 现货推荐区域 -->
    <!-- <earnings-action-buttons 
      :selected-coin="selectedCoin"
      @buy-action="handleBuyAction"
      @sell-action="handleSellAction"
    /> -->

    <!-- 钱包配置明细 -->
    <earnings-wallet-details 
      :is-data-visible="isDataVisible"
      :wallet-details="walletDetails"
    />

    
    </div>
  </div>
</template>

<script>
import EarningsHeader from './components/EarningsHeader.vue';
import EarningsChart from './components/EarningsChart.vue';
import EarningsTradingRecord from './components/EarningsTradingRecord.vue';
import EarningsActionButtons from './components/EarningsActionButtons.vue';
import EarningsWalletDetails from './components/EarningsWalletDetails.vue';


export default {
  name: 'UserAssetEarnings',
  components: {
    EarningsHeader,
    EarningsChart,
    EarningsTradingRecord,
    EarningsActionButtons,
    EarningsWalletDetails,
  
  },
  props: {
    selectedCoinInfo: {
      type: Object,
      default: () => ({})
    },
    coinList: {
      type: Array,
      default: () => []
    },
    isOpen: {
      type: Boolean,
      default: true
    },
    // 划转对话框相关props
    account1Options: {
      type: Array,
      default: () => []
    },
    account2Options: {
      type: Array,
      default: () => []
    },
    coinOptions: {
      type: Array,
      default: () => []
    },
    financeAccountVisible: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      isDataVisible: this.isOpen,
      selectedPeriod: '1日',
      periods: [
        { label: '1日', value: 1 },
        { label: '1周', value: 2 },
        { label: '1月', value: 3 },
        { label: '半年', value: 4 },
      ],
      selectedCoin: (this.selectedCoinInfo && this.selectedCoinInfo.coin) || 'BTC',
      showComingSoon: true,
      loading: false,
      
      // 币种价格信息（从接口获取）
      coinPrice: 0,
      priceChange: 0,
      priceChangePercent: 0,
      
      // 图表数据（从接口获取）
      chartData: [],
      
      // 交易记录数据（从接口获取）
      tradingData: {
        investment: 0,
        cost: 0,
        profit: 0,
        profitPercent: 0
      },
      
      // 钱包明细数据（从接口获取）
      walletDetails: [],
      
      // 币种信息
      coinInfo: {},
      coinWalletAssetDetail: {
        incomeRate: '',
        avgPrice: '',
        newPrice: '',
        buyAmount: '--',
      },
      
      // 资产数据
      assetsData: {}
    };
  },
  created() {
    console.log('🎯 [UserAssetEarnings] 现货收益页面已加载');
    console.log('📋 [UserAssetEarnings] Props:', {
      selectedCoinInfo: this.selectedCoinInfo,
      coinList: this.coinList && this.coinList.length,
      isOpen: this.isOpen
    });
    
    // 从 props 或路由参数获取币种信息
    if (this.selectedCoinInfo && this.selectedCoinInfo.coin) {
      this.selectedCoin = this.selectedCoinInfo.coin;
      console.log('🪙 [UserAssetEarnings] 从 props 选中币种:', this.selectedCoinInfo.coin);
    } else if (this.$route.query.coin) {
      this.selectedCoin = this.$route.query.coin;
      console.log('🪙 [UserAssetEarnings] 从路由选中币种:11111', this.$route.query.coin);
    }
    
    // 同步父组件的显示状态
    this.isDataVisible = this.isOpen;
    
    // 加载真实数据
    this.initEarningsData();
  },
  computed: {
    // 获取全局货币设置
    gloablCurShowFiat() {
      return this.$store.getters.curShowFiat || { name: 'USD' };
    }
  },
  methods: {
    // 初始化收益数据
    async initEarningsData() {
      this.loading = true;
      try {
        // 并行获取多个数据
        await Promise.all([
          // this.getAssets(),
          // this.getCoinInfo(),

          // 2025-11-12上线版本暂时注释
          this.initChartData(),
          this.initCoinAssetDetail(),
        ]);
        console.log('📡 [UserAssetEarnings] 所有数据加载完成');
      } catch (error) {
        console.error('😱 [UserAssetEarnings] 数据加载失败:', error);
        this.$message && this.$message.error('数据加载失败，请稍后重试');
      } finally {
        this.loading = false;
      }
    },
    // 获取图表信息
    async initChartData() {
      const earningsChart = this.$refs.earningsChart;
      try {
        if (earningsChart) {
          earningsChart.loading = true;
        }
        const period = this.periods.find(item => item.label === this.selectedPeriod);
        const { data } = await this.$Server.get('/ucenter/api/member/wallet/hour/assetChart', {
          timeType: period.value || 4,
          coinName: this.selectedCoinInfo.coin,
          coinId: this.selectedCoinInfo.coinId
        });
        if (data.code === 0) {
          this.chartData = data.data
        } else {
          throw new Error(data.message || '获取资产数据失败');
        }
      } catch (error) {
        console.error('获取资产数据失败123:', error);
        throw error;
      } finally{
        if (earningsChart) {
          earningsChart.loading = false;
        }
      }
    },
    // 获取币种收益额信息
    async initCoinAssetDetail() {
      try {
        const res = await this.$Server.get('/ucenter/coin/wallet/asset/detail', {
          coinName: this.selectedCoinInfo.coin,
          coinId: this.selectedCoinInfo.coinId
        });
        const { data: resData } = res || {};
        if (resData.code === 0 && resData.data) {
          const asset = resData.data;

          this.coinWalletAssetDetail = {
            incomeRate: asset.incomeRate || 0,
            avgPrice: asset.avgPrice || 0,
            newPrice: asset.newPrice || 0,
            buyAmount: asset.buyAmount || '--',
          };

          this.assetsData = {
            coinAmount: asset.coinAmount || 0,
            coinBalance: asset.coinBalance || 0,
          };

          this.coinInfo = {
            icon: asset.icon || '',
          };
        } else {
          const message = resData.message || '获取币种收益额信息失败';
          console.error('[资产接口错误]', message);
          throw new Error(message);
        }
      } catch (error) {
        console.error('币种收益额信息失败123:', error);
        throw error;
      }
    },

    // 切换图表时间周期
    periodChange(e) {
      this.selectedPeriod = e;
      this.initChartData();
    },
    
    // 获取资产数据（复用父组件的逻辑）
    async getAssets() {
      try {
        const sendParams = {
          type: 0,
          fiat: this.gloablCurShowFiat.name.toUpperCase(),
          coin: this.selectedCoinInfo.coinId
        };
        const { data } = await this.$Server.post('/ucenter/web/asset/convert', sendParams);
        if (data.code === 0) {
          this.assetsData = data.data || {};
          console.log('💱 [UserAssetEarnings] 资产数据:', this.assetsData);
          this.coinPrice = parseFloat(this.assetsData.fiatAmount || 0);
        } else {
          throw new Error(data.message || '获取资产数据失败');
        }
      } catch (error) {
        console.error('获取资产数据失败:', error);
        throw error;
      }
    },
    
    // 获取币种信息
    async getCoinInfo() {
      try {
        // 如果已经从父组件获取了币种信息，跳过API调用
        if (this.coinInfo && this.coinInfo.coinName) {
          console.log('🪙 [UserAssetEarnings] 使用已有币种信息:', this.coinInfo);
          return;
        }
        
        const sendParams = {
          type: 0, // 币币账户
          hideSmall: 0
        };
        
        const { data } = await this.$Server.post('/ucenter/web/asset/query', sendParams);
        if (data.code === 0) {
          const coinList = data.data || [];
          this.coinInfo = coinList.find(item => item.coinName === this.selectedCoin) || {};
          console.log(333, this.coinInfo);
        } else {
          throw new Error(data.message || '获取币种信息失败');
        }
      } catch (error) {
        console.error('获取币种信息失败:', error);
        // 币种信息失败不阻断整个流程
      }
    },
    
    // 刷新数据
    async refreshData() {
      await this.initEarningsData();
    },
    handleBuyAction() {
      console.log('💰 [UserAssetEarnings] 执行买入操作');
      // TODO: 实现买入逻辑
    },
    handleSellAction() {
      console.log('💸 [UserAssetEarnings] 执行卖出操作');
      // TODO: 实现卖出逻辑
    },
    toggleDataVisibility() {
      // 同步父组件的显示状态
      if (this.$parent && this.$parent.open) {
        this.$parent.open();
        // 同步更新本地状态
        this.$nextTick(() => {
          this.isDataVisible = this.$parent.isOpen;
        });
      } else {
        this.isDataVisible = !this.isDataVisible;
      }
    },
    
    // 处理划转成功事件
    handleTransferSuccess() {
      console.log('💰 [UserAssetEarnings] 划转成功，刷新数据');
      this.refreshData();
      this.$emit('transfer-success');
    },
    
    // 处理刷新资产事件
    handleRefreshAssets() {
      console.log('🔄 [UserAssetEarnings] 刷新资产数据');
      this.refreshData();
      this.$emit('refresh-assets');
    },
    
    // 处理刷新法币列表事件
    refreshFiatList() {
      console.log('💱 [UserAssetEarnings] 刷新法币列表');
      this.$emit('refresh-fiat-list');
    }
  }
};
</script>

<style scoped>
.spot-earnings-container {
  padding: 20px 30px 20px 30px;
  background-color: var(--background-dark);
  min-height: 100vh;
  color: var(--font-white);
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

/* 简单布局：所有组件正常显示，不做特殊处理 */

/* 加载状态样式 */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  color: var(--font-white);
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--border-color);
  border-top: 3px solid var(--primary-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
}

.loading-text {
  font-size: 14px;
  color: var(--font-gray);
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

</style>
