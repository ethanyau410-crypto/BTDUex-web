<template>
  <div class="earnings-header-container">
    <div class="earnings-header">
      <div class="coin-info">
        <div class="coin-title">
          <span @click="handleBackFromEarnings">{{ $t("userasset.t21") }}</span>
          <i class="el-icon-arrow-right"></i>
          <img 
            v-if="coinIcon" 
            class="coin-icon-img" 
            :src="coinIcon" 
            :alt="selectedCoin"
          />
          <div v-else class="coin-icon-placeholder">{{ selectedCoin.charAt(0) }}</div>
          <span class="coin-symbol">{{ selectedCoin }}</span>
        </div>
        
        <div class="price-section">
          <div class="price-label">
            {{ $t('pageContent.userasset.earnings.totalAssetValue') }}({{ selectedCoin }})
            <i v-if="isDataVisible" @click="toggleDataVisibility" class="el-icon-view"></i>
            <img
              v-else
              @click="toggleDataVisibility"
              class="icon-view-close"
              src="@/assets/userasset/biyan.svg"
            />
          </div>
          <div class="current-price">
            <span v-if="isDataVisible" class="price-value">{{ coinBalance }}</span>
            <span v-else class="price-value">******</span>
            <!-- <span v-if="isDataVisible" class="price-unit">{{ selectedCoin }}</span> -->
          </div>
          <div class="equivalent-price">
            <span v-if="isDataVisible">{{ coinAmount }}</span>
            <span v-else>******</span>
            <span v-if="isDataVisible" class="price-unit">{{ selectedCoin }}</span>
          </div>
        </div>
      </div>
      
       <div class="action-buttons">
         <button class="action-btn buy-btn" @click.stop="toRouter('buyOther')">{{ $t("head.nav.maibi") }}</button>
         <button class="action-btn charge-btn" @click.stop="toRouter('charge2')">{{ $t("head.nav.chongzhi") }}</button>
         <button class="action-btn withdraw-btn" @click.stop="toRouter('withdrawal2')">{{ $t("finance.t10") }}</button>
         <button class="action-btn transfer-btn" @click.stop="toTransfer()">{{ $t("ofclient.t39") }}</button>
       </div>
    </div>
    
    <!-- 资产划转对话框组件 -->
    <AssetTransferDialog
      :visible.sync="isShowTransferDialog"
      :title="$t('userasset.t28')"
      :account1Options="account1Options"
      :account2Options="account2Options"
      :coinOptions="coinOptions"
      :initialParams="transferParams"
      :initialAcount1Active="acount1Active"
      :initialAcount2Active="acount2Active"
      :initialCurTradeCoinItem="curTradeCoinItem"
      :financeAccountVisible="financeAccountVisible"
      :globalFiat="gloablCurShowFiat"
      @transfer-success="handleTransferSuccess"
      @refresh-assets="handleRefreshAssets"
      @refresh-fiat-list="refreshFiatList"
    />
    <transferDialog :visible="transferVisible" @close="transferVisible = false" append-to-body />
  </div>
</template>

<script>
import AssetTransferDialog from "@/components/AssetTransferDialog.vue";
import transferDialog from "@/components/dialog/transfer";

export default {
  name: 'EarningsHeader',
  components: {
    AssetTransferDialog,
    transferDialog
  },
  inject: ['handleBackFromEarnings'],
  props: {
    selectedCoin: {
      type: String,
      default: 'BTC'
    },
    coinIcon: {
      type: String,
      default: ''
    },
    coinAmount: {
      type: [Number, String],
      default: 0
    },
    coinBalance: {
      type: [Number, String],
      default: 0
    },
    isDataVisible: {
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
      isShowTransferDialog: false,
      transferVisible: false,
      acount1Active: "bb",
      acount2Active: "ub",
      transferParams: {
        coin: "",
        direction: "bb_ub",
        num: ""
      },
      curTradeCoinItem: {}
    };
  },
  computed: {
    // 获取全局货币设置
    gloablCurShowFiat() {
      return this.$store.getters.curShowFiat || { name: 'USD' };
    }
  },
  methods: {
    toggleDataVisibility() {
      this.$emit('toggle-visibility');
    },
    toRouter(url) {
      this.$router.push({ name: url });
    },
    toTransfer() {
      this.transferVisible = true;
      return
      // 设置当前币种到划转参数中
      this.transferParams.coin = this.selectedCoin;
      
      // 查找当前币种的详细信息
      const coinItem = this.coinOptions.find(coin => coin.coinName === this.selectedCoin);
      if (coinItem) {
        this.curTradeCoinItem = coinItem;
      }
      
      // 显示划转对话框
      this.isShowTransferDialog = true;
    },
    handleTransferSuccess() {
      // 划转成功后通知父组件刷新数据
      this.$emit('transfer-success');
      this.$emit('refresh-assets');
    },
    handleRefreshAssets() {
      // 通知父组件刷新资产数据
      this.$emit('refresh-assets');
    },
    refreshFiatList() {
      // 通知父组件刷新法币列表
      this.$emit('refresh-fiat-list');
    }
  }
};
</script>

<style scoped>
.earnings-header-container {
  background: var(--background-dark);
}

.earnings-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px 0;
  border-bottom: 1px solid var(--border-tag-gray);
  margin-bottom: 20px;
  background: var(--background-dark);
}

.coin-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.coin-title {
  font-size: 24px;
  color: var(--font-white);
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}
.coin-title > span:first-child {
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}
.coin-title > span:first-child:hover {
  color: var(--primary-text-color);
}
.coin-title > i {
  font-size: 12px;
  font-weight: 500;
}

.coin-icon-img {
  width: 24px;
  height: 24px;
}

.coin-icon-placeholder {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--primary-color);
  color: var(--font-black);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 500;
}

.coin-symbol {
  font-size: 20px;
  color: var(--font-white);
  font-weight: 500;
}

.price-section {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

 .price-label {
   font-size: 12px;
   color: var(--font-gray);
   display: flex;
   align-items: center;
   gap: 8px;
 }
 
 .price-label i {
   cursor: pointer;
   color: var(--font-gray);
   font-size: 14px;
 }
 
 .price-label .icon-view-close {
   width: 14px;
   height: 14px;
   cursor: pointer;
 }

 /* 移除信息图标，只保留小眼睛功能 */

.current-price {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.price-value {
  font-size: 28px;
  font-weight: 600;
  color: var(--font-white);
}

.price-unit {
  font-size: 16px;
  color: var(--font-gray);
}

.equivalent-price {
  font-size: 14px;
  color: var(--font-gray);
  margin-top: 4px;
}

.action-buttons {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.action-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  min-width: 60px;
}

.buy-btn {
  background: var(--primary-color);
  color: var(--font-black);
}

.buy-btn:hover {
  background: var(--primary-color);
}

.charge-btn,
.withdraw-btn,
.transfer-btn {
  color: var(--text-primary-color);
  background-color: var(--background-input-gray);
}

.charge-btn:hover,
.withdraw-btn:hover,
.transfer-btn:hover {
  color: #141414;
  background-color: var(--primary-color);
}

@media (max-width: 768px) {
  .earnings-header {
    flex-direction: column;
    gap: 20px;
    align-items: stretch;
  }
  
  .action-buttons {
    justify-content: space-between;
  }
  
  .action-btn {
    flex: 1;
    min-width: auto;
  }
  
  .price-value {
    font-size: 24px;
  }
}
</style>
