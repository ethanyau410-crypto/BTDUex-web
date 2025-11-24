<template>
  <div class="finance-account">
    <!-- 理财账户 -->
    <div class="header">
      <div class="back-button" @click="goBack">
        <i class="el-icon-arrow-left"></i> {{ $t("userasset.t51") }}
      </div>
    </div>


    <div class="account-overview">
      <div class="account-title-container">
        <div class="account-value-container">
          <div class="account-title">
            {{ accountData.totalUsdt | formatNumber }}USDT
          </div>
        </div>
      </div>

      <div class="account-info">
        <div class="info-item">
          <div class="info-label">{{ $t("userasset.t47") }}：</div>
          <div class="info-value">
            {{ accountData.profitYesterday | formatFiatNumber }}USDT
          </div>
        </div>
        <div class="info-item">
          <div class="info-label">{{ $t("userasset.t48") }}：</div>
          <div class="info-value">
            {{ accountData.profitTotal30 | formatFiatNumber }}USDT
          </div>
        </div>
      </div>
    </div>

    <div class="tab-container">
      <!-- <div
        class="tab"
        :class="{ active: activeTab === 'active' }"
        @click="switchTab('active')"
      >
        {{ $t("userasset.t52") }}
      </div>
      <div
        class="tab"
        :class="{ active: activeTab === 'fixed' }"
        @click="switchTab('fixed')"
      >
        {{ $t("userasset.t53") }}
      </div> -->
      <div
        class="tab"
        :class="{ active: activeTab === 'aiQuant' }"
        @click="switchTab('aiQuant')"
      >
        {{ $t("quant.t1") }}
      </div>
    </div>

    <div class="asset-list" v-loading="isLoading">
      <div class="asset-header">
        <div class="col product">{{ $t("userasset.t54") }}</div>
        <div class="col" v-if="activeTab === 'fixed'">
          {{ $t("userasset.t55") }}
        </div>
        <div class="col amount" v-if="activeTab !== 'aiQuant'">{{ $t("userasset.t56") }}</div>
        <div class="col amount" v-if="activeTab === 'aiQuant'">{{ $t("quant.t35") }}</div>
        <div class="col income" v-if="activeTab === 'active'">
          {{ $t("userasset.t57") }}
        </div>
        <div class="col income" v-if="activeTab === 'fixed'">
          {{ $t("userasset.t58") }}
        </div>
        <div class="col income" v-if="activeTab === 'aiQuant'">
          {{ $t("quant.t61") }}
        </div>
        <div class="col rate" v-if="activeTab !== 'aiQuant'">{{ $t("userasset.t59") }}</div>
        <div class="col rate" v-if="activeTab === 'aiQuant'">{{ $t("quant.t62") }}</div>
        <div class="col status" v-if="activeTab !== 'aiQuant'">{{ $t("userasset.t60") }}</div>
        <div class="col time" v-if="activeTab === 'aiQuant'">{{ $t("future.时间") }}</div>
        <div class="col" v-if="activeTab === 'fixed'">
          {{ $t("userasset.t61") }}
        </div>
        <div class="col" v-if="activeTab === 'fixed'">
          {{ $t("userasset.t62") }}
        </div>
        <div class="col operation">{{ $t("userasset.t16") }}</div>
      </div>

      <template v-if="assetList.length > 0">
        <div v-for="(item, index) in assetList" :key="index" class="asset-item">
          <div class="col product">
            <div class="product-icon" v-if="activeTab !== 'aiQuant'">
              <img :src="item.icon" :alt="item.coin" />
            </div>
            <span v-if="activeTab === 'aiQuant'">{{ item.productName }}</span>
            <span v-else>{{ item.coin }}</span>
          </div>
          <div class="col" v-if="activeTab === 'fixed'">
            {{ item.days }}{{ $t("userasset.t63") }}
          </div>
          <div class="col amount" v-if="activeTab !== 'aiQuant'">{{ item.price }} {{ item.coin }}</div>
          <div class="col amount income-positive" v-if="activeTab === 'aiQuant'">{{ item.effectiveAmount || '-' }} {{ item.coin }}</div>
          <div class="col income income-positive" v-if="activeTab === 'active'">
            +{{ item.totalProfit }} {{ item.coin }}
          </div>
          <div class="col income income-positive" v-if="activeTab === 'fixed'">
            +{{ item.willProfit }} {{ item.coin }}
          </div>
          <div class="col income income-positive" v-if="activeTab === 'aiQuant'">
            {{ item.incomeAmount || 0 }} {{ item.coin }}
          </div>
          <div class="col rate" v-if="activeTab !== 'aiQuant'">{{ item.rate }}%</div>
          <div class="col rate" v-if="activeTab === 'aiQuant'">{{ item.rate || '-' }}%</div>
          <div class="col status" v-if="activeTab !== 'aiQuant'">{{ getStatusText(item) }}</div>
          <div class="col time" v-if="activeTab === 'aiQuant'">
            {{ item.orderTime ? formatIncomeTime(item.orderTime) : '-' }}
          </div>
          <div class="col" v-if="activeTab === 'fixed'">
            {{ formatDate(item.endTime) }}
          </div>
          <div class="col" v-if="activeTab === 'fixed'">
            {{ formatDate(item.endTime) }}
          </div>
          <div class="col operation">
            <a
              v-if="activeTab === 'aiQuant'"
              class="operation-link"
              :class="{ 
                'loading': isOrderLoading(item.id),
              }"
              @click="!isOrderLoading(item.id) && handleAiQuantRedeem(item)"
            >
              <i v-if="isOrderLoading(item.id)" class="el-icon-loading"></i>
              {{ $t("userasset.t64")}}
            </a>
            <a
              v-else-if="shouldShowRedeemButton(item)"
              class="operation-link"
              @click="handleRedeem(item)"
              >{{ $t("userasset.t64") }}</a
            >
            <span v-else class="disabled-link">{{
              getOperationText(item)
            }}</span>
          </div>
        </div>
      </template>
      <div v-else class="no-data">
        <listnone :text="$t('userasset.t19')" />
      </div>
    </div>

    <!-- 赎回弹窗 -->
    <el-dialog
      v-if="showRedeemDialog"
      :close-on-click-modal="false"
      :visible.sync="showRedeemDialog"
      custom-class="redeem-dialog"
      width="390px"
    >
      <div slot="title" class="dialog-header">
        <img :src="currentItem.icon" alt="icon" />
        <span class="dialog-title-coin">{{ currentItem.coin }}</span>
        <p class="dialog-title-type">
          {{
            currentItem.type === 1 ? $t("userasset.t52") : $t("userasset.t53")
          }}
        </p>
      </div>
      <div class="redeem-dialog-content">
        <div class="redeem-info">
          <div class="redeem-info-item">
            <span class="label">{{ $t("userasset.t56") }}</span>
            <span class="value">{{
              currentItem ? currentItem.price + " " + currentItem.coin : ""
            }}</span>
          </div>
          <div class="redeem-info-item">
            <span class="label">{{ $t("userasset.t57") }}</span>
            <span class="value income-positive">{{
              currentItem
                ? currentItem.totalProfit + " " + currentItem.coin
                : ""
            }}</span>
          </div>
          <div class="redeem-info-item">
            <span class="label">{{ $t("userasset.t59") }}</span>
            <span class="value">{{
              currentItem ? currentItem.rate + "%" : ""
            }}</span>
          </div>
          <div class="redeem-info-item">
            <span class="label">{{ $t("userasset.t60") }}</span>
            <span class="value">{{
              currentItem ? getStatusText(currentItem) : ""
            }}</span>
          </div>
        </div>

        <div class="redeem-amount">
          <div class="redeem-amount-title">{{ $t("userasset.t65") }}</div>
          <div class="redeem-amount-input">
            <input
              type="text"
              v-model="redeemAmount"
              :placeholder="$t('userasset.t66')"
              class="amount-input"
            />
            <div class="currency">
              {{ currentItem ? currentItem.coin : "" }}
            </div>
            <div class="max-btn" @click="setMaxAmount">
              {{ $t("userasset.t67") }}
            </div>
          </div>
        </div>
        <div class="can-shu">
          <span class="label">{{ $t("userasset.t68") }}：</span>
          <span class="value"
            >{{ currentItem.price }} {{ currentItem.coin }}</span
          >
        </div>
        <div class="redeem-btn" @click="confirmRedeem">
          {{ $t("userasset.t64") }}
        </div>
      </div>
    </el-dialog>

    <!-- AI量化赎回弹窗 -->
    <el-dialog
      v-if="showAiQuantRedeemDialog"
      :close-on-click-modal="false"
      :visible.sync="showAiQuantRedeemDialog"
      custom-class="ai-quant-redeem-dialog"
      width="500px"
    >
      <div slot="title" class="dialog-header">
        <span class="dialog-title">{{ $t("quant.t37") }}</span>
      </div>
      <div class="redeem-dialog-content" v-loading="aiQuantRedeemLoading">
        <!-- 产品信息 -->
        <div class="product-info">
          <div class="product-info-item">
            <span class="label">{{ $t("quant.t38") }}</span>
            <span class="value product-name">{{ aiQuantCurrentItem ? aiQuantCurrentItem.financeProductName : '' }}</span>
          </div>
          <div class="product-info-item">
            <span class="label">{{ $t("quant.t39") }}</span>
            <span class="value">{{ aiQuantCurrentItem ? aiQuantCurrentItem.totalIncomeAmount : '0' }} {{ aiQuantCurrentItem ? aiQuantCurrentItem.coin : '' }}</span>
          </div>
          <div class="product-info-item">
            <span class="label">{{ $t("quant.t40") }}</span>
            <span class="value" v-if="aiQuantCurrentItem">{{ aiQuantCurrentItem.minMonthlyRate }}% - {{ aiQuantCurrentItem.maxMonthlyRate }}%</span>
          </div>
          <div class="product-info-item">
            <span class="label">{{ $t("quant.t41") }}</span>
            <span class="value">{{ aiQuantCurrentItem && aiQuantCurrentItem.status === 1 ? $t('quant.t42') : $t('quant.t43') }}</span>
          </div>
        </div>

        <!-- 赎回方式选择 -->
        <div class="redeem-type-selection">
          <div class="redeem-type-item"
               :class="{ active: redeemType === 'partial', disabled: isPartialRedeemDisabled }"
               @click="!isPartialRedeemDisabled && (redeemType = 'partial')">
            <span class="type-text" v-html="$t('quant.t44').replace('赎回', '<br />赎回')"></span>
            <div class="radio-icon">
              <i class="el-icon-check" v-if="redeemType === 'partial'"></i>
            </div>
          </div>
          <div class="redeem-type-item" :class="{ active: redeemType === 'full' }" @click="redeemType = 'full'">
            <span class="type-text" v-html="$t('quant.t45').replace('赎回', '<br />赎回')"></span>
            <div class="radio-icon">
              <i class="el-icon-check" v-if="redeemType === 'full'"></i>
            </div>
          </div>
        </div>

        <!-- 赎回金额 -->
        <div class="redeem-amount-section" :class="{ 'full-redeem-mode': isFullRedeemMode }">
          <div class="redeem-amount-title">{{ $t("quant.t46") }}</div>
          <div class="redeem-amount-input" :class="{ 'disabled': isFullRedeemMode }">
            <input
              type="text"
              v-model="aiQuantRedeemAmount"
              :placeholder="$t('quant.t47')"
              class="amount-input"
              :disabled="isFullRedeemMode"
              @input="onRedeemAmountInput"
            />
            <div class="currency">{{ aiQuantCurrentItem ? aiQuantCurrentItem.coin : '' }}</div>
            <div class="max-btn" :class="{ 'disabled': isFullRedeemMode }" @click="setAiQuantMaxAmount">{{ $t("quant.t48") }}</div>
          </div>
        </div>

        <!-- 限额信息 -->
        <div class="limit-info">
          <div class="limit-item" v-if="aiQuantCurrentItem.partialRedeemMax > 0 && redeemType === 'partial'">{{ $t("quant.t49", { amount: aiQuantCurrentItem.partialRedeemMax }) }}</div>
          <div class="limit-item">{{ $t("quant.t50", { amount: aiQuantCurrentItem ? aiQuantCurrentItem.effectiveAmount : 0 }) }}</div>
          <div class="limit-item">{{ $t("quant.t51", { amount: aiQuantCurrentItem ? aiQuantCurrentItem.minAmount : 0 }) }}</div>
        </div>

        <!-- 提示信息 -->
        <div class="notice">
          <span class="notice-text">{{ redeemType === 'partial' ? $t('pageContent.aiQuant.redeem.partialNotice') : $t('pageContent.aiQuant.redeem.fullNotice') }}</span>
          <!-- <span class="notice-text" v-if="redeemType === 'partial'">{{ $t("quant.t52") }}</span>
          <span class="notice-text" v-else>{{ $t("quant.t56") }}</span> -->
        </div>

        <!-- 赎回按钮 -->
        <div class="redeem-btn" @click="confirmAiQuantRedeem" :class="{ 'loading': aiQuantRedeemLoading, 'disabled': !aiQuantRedeemAmount }">
          {{ $t("quant.t37") }}
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import moment from "moment";
import listnone from "@/components/base/listnone.vue";

export default {
  name: "FinancialAccount",
  components: {
    listnone
  },
  data() {
    return {
      isLoading: false,
      accountData: {
        totalUsdt: "0.0000000",
        profitYesterday: "0.0",
        profitTotal30: "0.0",
        currency: "USDT"
      },
      activeTab: "aiQuant", // 'active' 活期, 'fixed' 定期
      assetList: [],
      allProducts: [],
      showRedeemDialog: false,
      showAiQuantRedeemDialog: false,
      currentItem: null,
      aiQuantCurrentItem: null,
      redeemAmount: "",
      aiQuantRedeemAmount: "",
      aiQuantRedeemLoading: false,
      loadingOrderIds: [], // 存储正在加载订单详情的订单ID
      redeemType: 'partial' // 赎回类型：'partial' 部分赎回, 'full' 全部赎回
    };
  },
  filters: {
    formatNumber(value) {
      if (!value) return "0.0000000";
      return parseFloat(value).toFixed(7);
    },
    formatFiatNumber(value) {
      if (!value) return "0.0";
        const num = parseFloat(value) || 0;
        const floored = Math.floor(num * 100) / 100; // 保留两位小数向下取整
        return floored.toFixed(2);
    }
  },
  computed: {
    // 是否禁用部分赎回
    isPartialRedeemDisabled() {
      if (!this.aiQuantCurrentItem) return false;
      const effectiveAmount = this.aiQuantCurrentItem.effectiveAmount || this.aiQuantCurrentItem.totalAmount;
      const minAmount = this.aiQuantCurrentItem.minAmount || 0;
      return effectiveAmount <= minAmount;
    },

    // 是否为全部赎回模式
    isFullRedeemMode() {
      return this.redeemType === 'full';
    },

    // 最大可部分赎回金额
    maxPartialRedeemAmount() {
      if (!this.aiQuantCurrentItem) return 0;
      const effectiveAmount = this.aiQuantCurrentItem.effectiveAmount || this.aiQuantCurrentItem.totalAmount;
      const minAmount = this.aiQuantCurrentItem.minAmount || 0;
      return Math.max(0, effectiveAmount - minAmount);
    }
  },
  created() {
    this.fetchProductData();
  },
  watch: {
    // 监听赎回类型变化
    redeemType(newType) {
      if (newType === 'full' && this.aiQuantCurrentItem) {
        this.aiQuantRedeemAmount = this.aiQuantCurrentItem.effectiveAmount || this.aiQuantCurrentItem.totalAmount;
      } else if (newType === 'partial') {
        this.aiQuantRedeemAmount = '';
      }
    }
  },
  methods: {
    // fetchProductData() {
    //   this.isLoading = true;
    //   this.$Server
    //     .post("/ucenter/web/financial/productInfoList", {
    //       coin: this.$route.query.coin
    //     })
    //     .then(res => {
    //       if (res.data.code == 0) {
    //         this.allProducts = res.data.data || [];
    //         console.log(this.allProducts, "this.allProducts---");

    //         this.processProducts();
    //       } else {
    //         this.$message.error(res.data.message);
    //       }
    //     })
    //     .finally(() => {
    //       this.isLoading = false;
    //     });
    // },
    fetchProductData() {
      this.isLoading = true;
      this.$Server
        .get("/ucenter/web/financial/financialHoldDetail", {
          coin: this.$route.query.coin
        })
        .then(res => {
          if (res.data.code == 0) {
            let resData = res.data.data;
            this.accountData = resData;
            console.log("nick   ::::::",resData)
            this.allProducts = [];
            if (resData.currentAccount && resData.currentAccount.length > 0) {
              resData.currentAccount.map(item => {
                this.allProducts.push(item);
              });
            }
            if (resData.regularly && resData.regularly.length > 0) {
              resData.regularly.map(item => {
                this.allProducts.push(item);
              });
            }
            console.log(resData, "resData初始化");

            this.processProducts();
          } else {
            this.$message.error(res.data.message);
          }
        })
        .finally(() => {
          this.isLoading = false;
        });
    },

    processProducts() {
      console.log(this.activeTab, "this.activeTab---");
      console.log(this.allProducts, "this.allProducts----xxx");

      if (this.activeTab === "active") {
        // 筛选活期产品 (type=1)
        this.assetList = this.allProducts.filter(item => item.type === 1);
      } else if (this.activeTab === "fixed") {
        // 筛选定期产品 (type=2)
        this.assetList = this.allProducts.filter(item => item.type === 2);
      } else if (this.activeTab === "aiQuant") {
        // AI量化tab获取收益明细数据
        this.getIncomeDetail();
      }
      console.log(this.assetList, "assetList---");
    },
    getStatusText(item) {
      if (item.status === "1") {
        return this.$t("userasset.t69");
      } else if (item.status === "2") {
        return this.$t("userasset.t70");
      } else {
        return "-";
      }
    },
    formatDate(timestamp) {
      if (!timestamp) return "-";

      const date = new Date(timestamp);
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const day = date
        .getDate()
        .toString()
        .padStart(2, "0");

      return `${year}-${month}-${day}`;
    },
    formatIncomeTime(timestamp) {
      if (!timestamp) return "-";

      const date = new Date(timestamp);
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const day = date.getDate().toString().padStart(2, "0");
      const hours = date.getHours().toString().padStart(2, "0");
      const minutes = date.getMinutes().toString().padStart(2, "0");
      const seconds = date.getSeconds().toString().padStart(2, "0");

      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    },
    getExpectedArrivalTime(item) {
      // 预计到账时间通常是到期日后的1天（这里可以根据实际业务调整）
      if (!item.endTime) return null;

      const endDate = new Date(item.endTime);
      const arrivalDate = new Date(endDate.getTime() + 24 * 60 * 60 * 1000); // 加一天

      return arrivalDate.getTime();
    },
    shouldShowRedeemButton(item) {
      // 活期产品随时可以赎回
      if (item.type === 1) {
        return true;
      }
      // 定期产品只有在到期后才能赎回
      if (item.type === 2) {
        return Date.now() >= item.endTime;
      }
      return false;
    },
    getOperationText(item) {
      if (item.type === 2) {
        const now = Date.now();
        if (now < item.endTime) {
          // 计算剩余时间
          const remainingTime = item.endTime - now;
          const remainingDays = Math.ceil(
            remainingTime / (24 * 60 * 60 * 1000)
          );
          return "";
        }
      }
      return "";
    },
    goBack() {
      this.$router.go(-1);
      this.$emit("closeDetails");
    },
    switchTab(tab) {
      this.activeTab = tab;
      this.processProducts();
    },
    handleRedeem(item) {
      this.currentItem = item;
      this.redeemAmount = "";
      this.showRedeemDialog = true;
    },
    setMaxAmount() {
      if (this.currentItem) {
        this.redeemAmount = this.currentItem.price;
      }
    },
    confirmRedeem() {
      if (!this.redeemAmount) {
        this.$message.warning(this.$t("userasset.t66"));
        return;
      }

      const amount = parseFloat(this.redeemAmount);
      const maxAmount = parseFloat(this.currentItem.price);

      if (isNaN(amount) || amount <= 0) {
        this.$message.warning(this.$t("userasset.t71"));
        return;
      }

      if (amount > maxAmount) {
        this.$message.warning(this.$t("userasset.t72"));
        return;
      }

      // 根据产品类型选择不同的赎回接口
      let redeemEndpoint = "/ucenter/web/financial/sellProduct";
      let redeemParams = {
        financialRecordId: this.currentItem.id,
        num: this.redeemAmount
      };

      // 如果是AI量化产品，使用专门的赎回接口
      if (this.currentItem.isAiQuant) {
        redeemEndpoint = "/ucenter/app/financeProduct/redeem";
        redeemParams = {
          financeProductId: this.currentItem.financeProductId,
          redeemAmount: parseFloat(this.redeemAmount)
        };
      }

      this.$Server
        .post(redeemEndpoint, redeemParams)
        .then(res => {
          if (res.data.code == 0) {
            this.$message.success(
              `${this.$t("userasset.t64")} ${this.currentItem.coin}`
            );
            this.showRedeemDialog = false;
            this.fetchProductData(); // 刷新数据
            if (this.activeTab === "aiQuant") {
              this.getIncomeDetail(); // 刷新AI量化数据
            }
          } else {
            this.$message.error(res.data.message);
          }
        });
    },

    // AI量化订单列表获取方法
    async getIncomeDetail() {
      if (this.$route.query.coin !== 'USDT') {
        return;
      }
      this.isLoading = true;
      try {
        const { data } = await this.$Server.get("/ucenter/app/financeProduct/orders", {
          current: 1,
          pageSize: 1000
        });

        if (data.code === 0 && data.data && data.data.financeProductOrders) {
          // 格式化订单数据以适配表格显示
          console.log(data.data.financeProductOrders, "data.data.financeProductOrders");
          this.assetList = data.data.financeProductOrders.map(item => ({
            id: item.id,
            coin: item.coin,
            productName: item.financeProductName,
            partialRedeemMax: item.partialRedeemMax,
            icon: '',
            price: item.totalAmount || 0, // 使用总投资金额作为显示金额
            amount: item.totalAmount || 0, // 总投资金额
            incomeAmount: item.totalIncomeAmount || 0, // 总收益金额
            totalProfit: item.totalIncomeAmount || 0, // 总收益
            rate: `${item.minMonthlyRate || 0}-${item.maxMonthlyRate || 0}`, // 月化利率范围
            status: item.status || 1, // 订单状态
            type: 1, // 设置为活期类型以便显示
            incomeTime: item.lastIncomeTime || item.createTime || Date.now(), // 使用最后收益时间
            orderTime: item.createTime || Date.now(), // 订单创建时间
            financeProductId: item.financeProductId,
            orderId: item.id,
            orderNo: item.orderNo,
            effectiveAmount: item.effectiveAmount || 0, // 有效金额
            lastIncomeAmount: item.lastIncomeAmount || 0, // 最后收益金额
            ransomAmount: item.ransomAmount || 0, // 赎回金额
            isAiQuant: true // 标记为AI量化产品
          }));
        }
      } catch (error) {
        console.error("获取AI量化订单列表失败:", error);
      } finally {
        this.isLoading = false;
      }
    },

    // 检查订单是否正在加载
    isOrderLoading(orderId) {
      return this.loadingOrderIds.includes(orderId);
    },

    // AI量化产品赎回处理
    async handleAiQuantRedeem(item) {
      // 防止重复点击
      if (this.isOrderLoading(item.id)) {
        return;
      }

      try {
        // 添加到加载列表
        this.loadingOrderIds.push(item.id);

        // 先获取订单详情
        const { data } = await this.$Server.get("/ucenter/app/financeProduct/order", {
          orderId: item.id
        });

        if (data.code === 0 && data.data) {
          // 设置详细订单信息
          this.aiQuantCurrentItem = {
            ...item,
            ...data.data,
            effectiveAmount: data.data.effectiveAmount || 0, // 有效金额
            totalAmount: data.data.totalAmount || 0, // 总投资金额
            lastIncomeAmount: data.data.lastIncomeAmount || 0, // 最后收益金额
          };
          this.aiQuantRedeemAmount = "";

          // 判断赎回类型逻辑
          const effectiveAmount = data.data.totalAmount  || 0;
          const minAmount = data.data.minAmount  || 0;

          if (effectiveAmount <= minAmount) {
            // 如果有效金额等于最低限额，只能全部赎回
            this.redeemType = 'full';
            this.aiQuantRedeemAmount = effectiveAmount;
          } else {
            // 如果大于最低限额，默认选择部分赎回，但不自动填入金额，让用户自己输入
            this.redeemType = 'partial';
            this.aiQuantRedeemAmount = ''; // 不自动填入，让用户自己输入
          }

          this.showAiQuantRedeemDialog = true;
        } else {
          this.$message.error(data.message || this.$t('quant.t55'));
        }
      } catch (error) {
        console.error('获取订单详情失败:', error);
        this.$message.error(this.$t('quant.t55'));
      } finally {
        // 从加载列表中移除
        const index = this.loadingOrderIds.indexOf(item.id);
        if (index > -1) {
          this.loadingOrderIds.splice(index, 1);
        }
      }
    },

    // 设置AI量化赎回最大金额
    setAiQuantMaxAmount() {
      if (this.aiQuantCurrentItem) {
        if (this.redeemType === 'partial') {
          // 部分赎回模式：设置最大可部分赎回金额（当前投入金额 - 最小投资额）
          const effectiveAmount = this.aiQuantCurrentItem.effectiveAmount || this.aiQuantCurrentItem.totalAmount;
          const minAmount = this.aiQuantCurrentItem.minAmount || 0;
          const partialAmount = Math.max(0, effectiveAmount - minAmount);
          // 应用与全部赎回相同的精度格式化
          this.aiQuantRedeemAmount = parseFloat(partialAmount.toFixed(7));
          // 保持在部分赎回模式，不切换到全部赎回
        } else {
          // 全部赎回模式：设置全部金额，确保精度一致
          const fullAmount = this.aiQuantCurrentItem.effectiveAmount || this.aiQuantCurrentItem.totalAmount;
          this.aiQuantRedeemAmount = parseFloat(fullAmount.toFixed(7));
        }
      }
    },

    // 处理赎回金额输入
    onRedeemAmountInput() {
      // 如果是部分赎回模式，检查输入是否超过最大可赎回金额
      if (this.redeemType === 'partial' && this.aiQuantRedeemAmount) {
        const amount = parseFloat(this.aiQuantRedeemAmount);
        if (!isNaN(amount) && amount > this.maxPartialRedeemAmount) {
          // 如果超过最大值，自动设置为最大可部分赎回金额
          this.aiQuantRedeemAmount = this.maxPartialRedeemAmount.toFixed(7);
        }
      }
    },

    // 确认AI量化赎回
    confirmAiQuantRedeem() {
      // 如果按钮被禁用或正在加载，直接返回
      if (!this.aiQuantRedeemAmount || this.aiQuantRedeemLoading) {
        return;
      }

      const amount = parseFloat(this.aiQuantRedeemAmount);
      const totalAmount = parseFloat(this.aiQuantCurrentItem.totalAmount);

      if (isNaN(amount) || amount <= 0) {
        this.$message.warning(this.$t("userasset.t71"));
        return;
      }

      // 部分赎回模式下的验证
      if (this.redeemType === 'partial') {
        const effectiveAmount = this.aiQuantCurrentItem.effectiveAmount || this.aiQuantCurrentItem.totalAmount;
        const minAmount = this.aiQuantCurrentItem.minAmount || 0;
        const maxPartialAmount = effectiveAmount - minAmount;

        if (amount > maxPartialAmount) {
          this.$message.warning(this.$t("pageContent.aiQuant.redeem.maxRedeemError") + `：${maxPartialAmount.toFixed(7)} ${this.aiQuantCurrentItem.coin}`);
          return;
        }
      } else {
        // 全部赎回模式下的验证
        if (amount > totalAmount) {
          this.$message.warning(this.$t("userasset.t72"));
          return;
        }
      }

      this.aiQuantRedeemLoading = true;
      console.log('aiQuantCurrentItem', this.aiQuantCurrentItem, amount)
      this.$Server.post("/ucenter/app/financeProduct/redeem", {
        financeProductId: this.aiQuantCurrentItem.financeProductId,
        financeProductOrderId: this.aiQuantCurrentItem.id,
        redeemAmount: amount
      }).then(res => {
        if (res.data.code === 0) {
          this.$message.success(this.$t('quant.t53'));
          this.showAiQuantRedeemDialog = false;
          this.getIncomeDetail(); // 刷新订单数据
        } else {
          this.$message.error(res.data.message || this.$t('quant.t54'));
        }
      }).catch(error => {
        this.$message.error(this.$t('quant.t54'));
        console.error('赎回失败:', error);
      }).finally(() => {
        this.aiQuantRedeemLoading = false;
      });
    }
  }
};
</script>

<style lang="less" scoped>
.finance-account {
  width: 100%;
  background-color: var(--background-primary);
  min-height: 100vh;
}

.header {
  padding: 16px;

  .back-button {
    font-size: 14px;
    color: var(--font-title);
    cursor: pointer;
    display: flex;
    align-items: center;

    i {
      margin-right: 4px;
    }
  }
}

.account-overview {
  padding: 24px 16px;

  .account-title-container {
    margin-bottom: 16px;

    .account-label {
      font-size: 14px;
      color: var(--font-subtitle);
      margin-bottom: 8px;
      display: flex;
      align-items: center;

      i {
        margin-left: 10px;
        cursor: pointer;
        color: var(--font-subtitle);
      }

      .icon-view-close {
        width: 16px;
        height: 16px;
        margin-left: 10px;
        cursor: pointer;
      }
    }

    .account-value-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .account-title {
      font-size: 24px;
      font-weight: 500;
      color: var(--font-title);
    }
  }

  .account-info {
    display: flex;
    align-items: flex-start;

    .info-item {
      margin-right: 24px;
      display: flex;

      .info-label {
        font-size: 14px;
        color: var(--font-subtitle);
        margin-bottom: 8px;
      }

      .info-value {
        font-size: 14px;
        color: var(--font-title);
        font-weight: 500;
      }
    }
  }
}

.tab-container {
  display: flex;
  border-bottom: 1px solid var(--border-color);

  .tab {
    padding: 12px 24px;
    font-size: 14px;
    color: var(--font-subtitle);
    cursor: pointer;
    position: relative;

    &.active {
      color: var(--primary-color);
      font-weight: 500;

      &:after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 2px;
        background-color: var(--primary-color);
      }
    }
  }
}

.asset-list {
  padding: 16px;
  position: relative;
  min-height: 200px;

  .asset-header {
    display: flex;
    padding: 12px 0;
    // border-bottom: 1px solid var(--border-light);

    .col {
      font-size: 12px;
      color: var(--font-subtitle);
      flex: 1;
      min-width: 80px;
    }
  }

  .asset-item {
    display: flex;
    padding: 16px 0;
    // border-bottom: 1px solid var(--border-light);
    align-items: center;

    .col {
      font-size: 14px;
      color: var(--font-title);
      flex: 1;
      min-width: 80px;
    }

    // &:hover {
    //   background-color: #f8f9fc;
    // }
  }

  .col {
    &.product {
      flex: 1;
      display: flex;
      align-items: center;

      .product-icon {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        overflow: hidden;
        margin-right: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: var(--background-input);

        img {
          width: 16px;
          height: 16px;
        }
      }
    }

    &.amount {
      flex: 1;
    }

    &.income {
      flex: 1;

      &.income-positive {
        color: var(--status-success);
      }

      &.income-negative {
        color: var(--status-error);
      }
    }

    &.rate {
      flex: 1;
    }

    &.status {
      flex: 1;
    }

    &.time {
      flex: 0.8;
      font-size: 14px;
      color: var(--font-subtitle);
    }

    &.operation {
      flex: 0.8;
      text-align: right;

      .operation-link {
        color: var(--primary-color);
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 4px;

        &:hover {
          color: var(--primary-color-hover);
        }

        &.loading {
          opacity: 0.6;
          cursor: not-allowed;

          &:hover {
            color: var(--primary-color);
          }

          .el-icon-loading {
            font-size: 12px;
            animation: rotating 2s linear infinite;
          }
        }
      }

      .disabled-link {
        color: var(--font-subtitle);
        font-size: 12px;
      }
    }
  }

  .no-data {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 60px 0;
    width: 100%;
  }
}

/* 赎回弹窗样式 */
/deep/ .redeem-dialog {
  border-radius: 8px;
  overflow: hidden;
  background-color: var(--background-secondary);

  .el-dialog__header {
    background-color: var(--background-secondary);
    padding: 16px 20px;

    .el-dialog__title {
      font-size: 16px;
      font-weight: 500;
      color: var(--font-title);
    }
  }

  .el-dialog__body {
    padding: 0;
    background-color: var(--background-secondary);
  }
}

.redeem-dialog-content {
  padding: 0;

  .redeem-info {
    padding: 0 20px;

    .redeem-info-item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 14px;

      .label {
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        font-size: 12px;
        color: var(--font-subtitle);
      }

      .value {
        font-family: DINPro, DINPro;
        font-weight: 500;
        font-size: 14px;
        color: var(--font-title);
      }
    }
  }

  .redeem-amount {
    margin-top: 16px;
    padding: 0 20px;

    .redeem-amount-title {
      font-family: PingFang SC, PingFang SC;
      font-weight: 500;
      font-size: 16px;
      color: var(--font-title);
      margin-bottom: 14px;
    }

    .redeem-amount-input {
      position: relative;
      display: flex;
      align-items: center;
      height: 44px;
      border: 1px solid var(--background-input);
      border-radius: 25px;
      padding: 0 10px;
      background: var(--background-input);

      .amount-input {
        flex: 1;
        height: calc(100% - 2px);
        border: none;
        outline: none;
        font-size: 14px;
        font-weight: 500;
        background: var(--background-input);
        border-radius: 25px;
        color: var(--font-white);
      }

      .currency {
        margin: 0 10px;
        font-size: 14px;
        color: var(--font-title);
        border-right: 1px solid var(--border-color);
        padding-right: 8px;
      }

      .max-btn {
        color: var(--primary-color);
        font-size: 12px;
        border-radius: 2px;
        cursor: pointer;
      }
    }
  }

  .redeem-btn {
    margin: 15px 24px 24px 24px;
    height: 40px;
    line-height: 44px;
    text-align: center;
    cursor: pointer;
    font-weight: 500;
    font-size: 14px;
    color: var(--font-black);
    background: var(--background-primary-color);
    border-radius: 20px;
  }
}

.can-shu {
  padding: 10px 20px;

  .label {
    font-family: HarmonyOS Sans, HarmonyOS Sans;
    font-weight: 400;
    font-size: 12px;
    color: var(--font-subtitle);
  }

  .value {
    font-family: HONOR Sans CN, HONOR Sans CN;
    font-weight: 500;
    font-size: 14px;
    color: var(--font-title);
  }
}

.dialog-header {
  display: flex;
  align-items: center;
  gap: 10px;

  img {
    width: 24px;
    height: 24px;
  }

  .dialog-title-type {
    background: var(--background-light-blue);
    border-radius: 12px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 12px;
    color: var(--primary-color);
    padding: 4px 10px;
  }

  .dialog-title-coin {
    font-weight: 500;
    font-size: 16px;
    color: var(--font-title);
  }
}

/* AI量化赎回弹窗样式 */
/deep/ .ai-quant-redeem-dialog {
  border-radius: 8px;
  overflow: hidden;
  background-color: var(--background-secondary);

  .el-dialog__header {
    background-color: var(--background-secondary);
    padding: 20px 20px 0 20px;
    border-bottom: none;

    .el-dialog__title {
      font-size: 18px;
      font-weight: 500;
      color: var(--font-title);
      text-align: center;
    }

    .dialog-title {
      font-size: 18px;
      font-weight: 500;
      color: var(--font-title);
    }
  }

  .el-dialog__body {
    background-color: var(--background-secondary);
    padding: 20px;
  }

  .redeem-dialog-content {
    .product-info {
      .product-info-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
        gap: 20px;
        align-items: flex-start;

        .label {
          font-size: 12px;
          color: var(--font-subtitle);
          flex-shrink: 0;
        }

        .value {
          font-size: 14px;
          color: var(--font-title);
          font-weight: 500;

          &.product-name {
            color: var(--primary-color);
          }
        }
      }
    }

    .redeem-type-selection {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin: 16px 0 12px 0;

      .redeem-type-item {
        width: 100%;
        height: 44px;
        min-height: 44px;
        max-height: 44px;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        padding: 0 16px;
        box-sizing: border-box;
        border: 1px solid var(--border-light-gray);
        border-radius: 25px;
        background-color: var(--background-input-dark);
        color: var(--font-hint);
        cursor: pointer;
        font-size: 14px;
        font-weight: 400;
        transition: all 0.3s ease;

        &.active {
          border-color: var(--primary-color);
          background-color: var(--background-input-dark);
          color: var(--font-white);
          // border-width: 2px;
        }

        &.disabled {
          opacity: 0.5;
          cursor: not-allowed;
          color: var(--font-disabled);
        }

        &:hover:not(.active):not(.disabled) {
          border-color: var(--primary-color);
          opacity: 0.8;
        }

        .type-text {
          color: inherit;
          font-family: "PingFang SC";
          font-size: 14px;
          font-style: normal;
          font-weight: 400;
          line-height: normal;
        }

        .radio-icon {
          position: absolute;
          top: 50%;
          right: 12px;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          transition: all 0.3s ease;

          .el-icon-check {
            font-size: 10px;
            font-weight: bold;
          }
        }

        &.active .radio-icon {
          background-color: var(--primary-color);
          
          .el-icon-check {
            color: var(--font-black);
          }
        }

        &:not(.active) .radio-icon {
          border: 1px solid var(--border-light-gray);
          background-color: transparent;
          
          .el-icon-check {
            display: none;
          }
        }

        &.disabled .radio-icon {
          opacity: 0.5;
        }
      }
    }

    .redeem-amount-section {
      margin: 20px 0;

      .redeem-amount-title {
        font-size: 16px;
        font-weight: 500;
        color: var(--font-title);
        margin-bottom: 12px;
      }

      .redeem-amount-input {
        position: relative;
        display: flex;
        align-items: center;
        height: 44px;
        border: 1px solid var(--border-light-gray);
        border-radius: 25px;
        background-color: var(--background-input-dark);
        padding: 0 12px;
        border-radius: 25px;

        &.disabled {
          background-color: var(--background-input);
          border-color: var(--background-input);
        }
      }

      .redeem-amount-input {
        .amount-input {
          flex: 1;
          border: none;
          background: transparent;
          outline: none;
          font-size: 14px;
          color: var(--font-title);

          &::placeholder {
            color: var(--font-placeholder);
          }

          &:disabled {
            background-color: transparent;
            color: var(--font-subtitle);
          }
        }

        .currency {
          font-size: 14px;
          color: var(--font-subtitle);
          margin-right: 8px;
        }

        .max-btn {
          padding: 4px 8px;
          // background-color: var(--primary-color);
          color: var(--primary-color);
          border-radius: 4px;
          font-size: 12px;
          cursor: pointer;

          &.disabled {
            background-color: var(--background-input);
            cursor: not-allowed;

            &:hover {
              background-color: var(--background-input);
            }
          }
        }
      }

      &.full-redeem-mode {
        .redeem-amount-input {
          .amount-input {
            color: var(--font-subtitle);
            cursor: not-allowed;
          }
        }
      }
    }

    .limit-info {
      margin: 12px 0 16px;
      color: var(--font-subtitle);
      font-family: "HarmonyOS Sans";
      font-size: 12px;
      font-style: normal;
      font-weight: 400;
      line-height: 18px;

      .limit-item {
        margin-bottom: 4px;
      }
    }

    .notice {
      margin-bottom: 24px;

      .notice-text {
        color: var(--font-title);
        font-family: "HarmonyOS Sans";
        font-size: 12px;
        font-style: normal;
        font-weight: 400;
        line-height: 18px;
      }
    }

    .redeem-btn {
      width: 100%;
      height: 40px;
      border-radius: 4px;
      color: var(--font-black);
      text-align: center;
      font-family: "PingFang SC";
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: normal;
      cursor: pointer;
      display: flex;
      align-items: center;
      background: var(--background-primary-color);
      border-radius: 20px;

      justify-content: center;
      margin: 0;

      &:hover {
        opacity: 0.8;
      }

      &.loading {
        opacity: 0.6;
        cursor: not-allowed;
      }

      &.disabled {
        background-color: var(--background-disabled);
        cursor: not-allowed;
        color: var(--font-white);
      }
    }
  }
}

@keyframes rotating {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
