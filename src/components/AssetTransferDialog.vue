<template>
  <!-- 资产划转对话框组件 -->
  <el-dialog
    :close-on-click-modal="false"
    :title="title"
    :visible.sync="dialogVisible"
    custom-class="option_mask_card"
    width="484px"
    center
    @closed="handleDialogClosed"
  >
    <div class="asset_card_block">
      <div class="first_row">{{ $t("userasset.t20") }}</div>

      <div class="second_row">
        <div class="right_section">
          <div class="select_item">
            <div class="text">{{ $t("userasset.t29") }}</div>
            <el-select
              v-model="acount1Active"
              :placeholder="$t('admanage.t3')"
              @change="acount1Change"
            >
              <div v-for="item in filteredAcount1" :key="item.id">
                <el-option
                  :key="item.id"
                  :label="item.label"
                  :value="item.value"
                  v-if="item.active == false"
                >
                </el-option>
              </div>
            </el-select>
          </div>
          <div class="rightTab">
            <div class="text"></div>
            <img
              @click.stop="tabTradeTypeNew()"
              class="transfer_icon"
              src="@/assets/Refactor/currency/icon-switch@2x.svg"
              alt=""
            />
          </div>
          <div class="select_item">
            <div class="text">{{ $t("userasset.t23") }}</div>
            <el-select
              v-model="acount2Active"
              :placeholder="$t('admanage.t3')"
              @change="acount2Change"
            >
              <div v-for="item in filteredAcount2" :key="item.id">
                <el-option
                  :key="item.id"
                  :label="item.label"
                  :value="item.value"
                  v-if="item.active == false"
                >
                </el-option>
              </div>
            </el-select>
          </div>
        </div>
      </div>

      <div class="three_row_inputs">
        <div class="select_item">
          <div class="first">{{ $t("userasset.t12") }}</div>
          <div class="second">
            <el-select
              v-model="params.coin"
              @change="tabTradeCoin"
              :placeholder="$t('userasset.t24')"
              :disabled="isCoinDisabled"
            >
              <el-option
                v-for="item in coinOptions"
                :key="item.coinName"
                :label="item.coinName"
                :value="item.coinName"
              >
              </el-option>
            </el-select>
          </div>
        </div>
        <div class="select_item">
          <div class="first flex">
            {{ $t("userasset.t25") }}
          </div>
          <div class="second">
            <div
              class="border_input"
              :class="{ red: checkForm && !Number(params.num) }"
            >
              <input
                type="text"
                @input="inputTradeNum()"
                v-model.trim="params.num"
              />
              <div class="all_btn" @click.stop="allTrade()">
                {{ $t("userasset.t26") }}
              </div>
            </div>
          </div>
        </div>
        <!-- 划转余额 -->
        <div class="select_item isblance">
          <div class="first">
            {{ $t("userasset.t13") }}
            <span
              ><b>{{ tradeBalance }}</b>
              {{
                acount1Active != "ub" ? curTradeCoinItem.coinName : "USDT"
              }}</span
            >
          </div>
        </div>
      </div>
      <div class="bottom">
        <div
          class="three_btn"
          v-if="params.num > 0 && tradeBalance > 0"
          @click.stop="transferFunc()"
        >
          {{ $t("userasset.t27") }}
        </div>
        <div class="three_btn desible" v-else>
          {{ $t("userasset.t27") }}
        </div>
      </div>
    </div>
    <vue-element-loading
      :active="loading"
      spinner="bar-fade-scale"
      color="#07F0FF"
      size="64"
      :is-full-screen="false"
      zIndex="99"
    />
  </el-dialog>
</template>

<script>
import VueElementLoading from "vue-element-loading";
import myUtils from "@/lib/utils/myutils.js";

export default {
  name: "AssetTransferDialog",
  components: {
    VueElementLoading
  },
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ""
    },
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
    initialParams: {
      type: Object,
      default: () => ({
        coin: "",
        direction: "bb_ub",
        num: ""
      })
    },
    initialAcount1Active: {
      type: String,
      default: "bb"
    },
    initialAcount2Active: {
      type: String,
      default: "ub"
    },
    initialCurTradeCoinItem: {
      type: Object,
      default: () => ({})
    },
    financeAccountVisible: {
      type: Boolean,
      default: true
    },
    globalFiat: {
      type: Object,
      default: () => ({ name: "USD" })
    }
  },
  emits: [
    "update:visible",
    "transfer-success",
    "refresh-assets",
    "refresh-fiat-list"
  ],
  data() {
    return {
      loading: false,
      checkForm: false,
      acount1Active: this.initialAcount1Active,
      acount2Active: this.initialAcount2Active,
      params: { ...this.initialParams },
      tradeBalance: "",
      curTradeCoinItem: { ...this.initialCurTradeCoinItem },
      acount1: [...this.account1Options],
      acount2: [...this.account2Options]
    };
  },
  computed: {
    dialogVisible: {
      get() {
        return this.visible;
      },
      set(value) {
        this.$emit("update:visible", value);
      }
    },
    isCoinDisabled() {
      return this.acount2Active == "ub" || this.acount1Active == "ub";
    },
    // 过滤后的账户1选项
    filteredAcount1() {
      return this.acount1.filter(item => {
        // 如果是理财账户(wb)且理财账户不可见，则过滤掉
        if (item.value === 'wb' && !this.financeAccountVisible) {
          return false;
        }
        return true;
      });
    },
    // 过滤后的账户2选项
    filteredAcount2() {
      return this.acount2.filter(item => {
        // 如果是理财账户(wb)且理财账户不可见，则过滤掉
        if (item.value === 'wb' && !this.financeAccountVisible) {
          return false;
        }
        return true;
      });
    }
  },
  watch: {
    visible(newVal) {
      if (!newVal) {
        this.resetForm();
      }
    },
    account1Options: {
      handler(newVal) {
        this.acount1 = [...newVal];
      },
      immediate: true
    },
    account2Options: {
      handler(newVal) {
        this.acount2 = [...newVal];
      },
      immediate: true
    },
    initialParams: {
      handler(newVal) {
        this.params = { ...newVal };
      },
      deep: true,
      immediate: true
    },
    initialAcount1Active(newVal) {
      this.acount1Active = newVal;
    },
    initialAcount2Active(newVal) {
      this.acount2Active = newVal;
    },
    initialCurTradeCoinItem: {
      handler(newVal) {
        this.curTradeCoinItem = { ...newVal };
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    handleDialogClosed() {
      this.resetForm();
    },
    resetForm() {
      this.checkForm = false;
      this.params.num = "";
    },
    // 账户1变更
    acount1Change(value) {
      this.acount1Active = value;
      let activeId = 0;
      this.acount2.map(item => {
        if (item.value == value) {
          activeId = item.id;
          item.active = true;
        } else {
          item.active = false;
        }
      });
      this.acount2Active = value;
      if (this.acount2Active == value) {
        this.acount2Active =
          activeId >= 2
            ? this.acount2[activeId - 1].value
            : this.acount2[activeId + 1].value;
      }
      this.params.direction = value + "_" + this.acount2Active;
      this.queryTradeBalance();
    },
    // 账户2变更
    acount2Change(value) {
      this.acount2Active = value;
      let activeId = 0;
      this.acount1.map(item => {
        if (item.value == value) {
          activeId = item.id;
          item.active = true;
        } else {
          item.active = false;
        }
      });
      if (this.acount1Active == value) {
        this.acount1Active =
          activeId >= 2
            ? this.acount1[activeId - 1].value
            : this.acount1[activeId + 1].value;
      }
      this.params.direction = this.acount1Active + "_" + value;
      this.queryTradeBalance();
    },
    // 划转方式切换
    tabTradeTypeNew() {
      this.params.num = null;
      if (this.acount1Active == "ub") {
        this.coinOptions.forEach(ele => {
          if (ele.coinName == "USDT") {
            this.curTradeCoinItem = ele;
          }
        });
      }
      let getA = this.acount1Active;
      let getB = this.acount2Active;
      let getAData = this.acount1;
      let getBData = this.acount2;
      this.acount1Active = getB;
      this.acount1 = getBData;
      this.acount2Active = getA;
      this.acount2 = getAData;
      this.params.direction = this.acount1Active + "_" + this.acount2Active;
      this.queryTradeBalance();
      if (this.acount1Active != "ub") {
        this.$emit("refresh-fiat-list");
      }
    },
    // 划转输入
    inputTradeNum() {
      var reg = /^(\.*)(\d+)(\.?)(\d{0,8}).*$/g;
      if (reg.test(this.params.num)) {
        //正则匹配通过，提取有效文本
        this.params.num = this.params.num.replace(reg, "$2$3$4");
      } else {
        //正则匹配不通过，直接清空
        this.params.num = "";
      }
      if (Number(this.params.num) > Number(this.tradeBalance)) {
        this.params.num = this.tradeBalance;
      }
      return this.params.num; //返回符合要求的文本（为数字且最多有带2位小数）
    },
    // 全部划转
    allTrade() {
      this.params.num = this.tradeBalance;
    },
    // 切换划转币种
    tabTradeCoin(val) {
      this.coinOptions.forEach(ele => {
        if (ele.coinName == val) {
          this.curTradeCoinItem = ele;
        }
      });
      this.params.num = "";
      this.queryTradeBalance();
    },
    // 查询划转余额
    queryTradeBalance() {
      var that = this;
      console.log("划转方向:", this.params.direction);
      var sendParams = {};
      
      // 根据划转方向设置账户类型
      if (
        this.params.direction == "fb_bb" ||
        this.params.direction == "fb_ub" ||
        this.params.direction == "fb_wb"
      ) {
        //法币
        sendParams.type = 1;
      } else if (
        this.params.direction == "bb_fb" ||
        this.params.direction == "bb_ub" ||
        this.params.direction == "bb_wb"
      ) {
        //币币
        sendParams.type = 0;
      } else if (
        this.params.direction == "ub_fb" ||
        this.params.direction == "ub_bb" ||
        this.params.direction == "ub_wb"
      ) {
        //ub
        sendParams.type = 4;
      } else if (
        this.params.direction == "wb_bb" ||
        this.params.direction == "wb_fb" ||
        this.params.direction == "wb_ub"
      ) {
        //AICOPY/理财账户
        sendParams.type = 3;
      } else {
        // 默认使用币币账户类型
        sendParams.type = 0;
        console.warn("未知的划转方向:", this.params.direction);
      }
      
      // 如果目标账户是 ub，确保币种设置为 USDT
      if (this.acount2Active === 'ub') {
        this.params.coin = 'USDT';
        this.coinOptions.forEach(ele => {
          if (ele.coinName === 'USDT') {
            this.curTradeCoinItem = ele;
          }
        });
      }

      sendParams.coin = this.params.coin;
      sendParams.fiat = this.globalFiat.name.toLowerCase();
      
      console.log("查询余额参数:", {
        direction: this.params.direction,
        type: sendParams.type,
        coin: sendParams.coin,
        fiat: sendParams.fiat,
        acount1Active: this.acount1Active,
        acount2Active: this.acount2Active
      });
      
      if (this.acount1Active == "ub") {
        this.getAssetInfoData();
      } else {
        this.loading = true;
        this.$Server
          .post("/ucenter/web/asset/balance", sendParams)
          .then(res => {
            this.loading = false;
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : {};
              console.log("余额查询结果:", resData);
              console.log("可用余额:", resData.balance);
              this.tradeBalance = resData.balance;
            } else {
              console.error("余额查询失败:", res.data.message);
              this.$message.error(res.data.message);
            }
          })
          .catch(err => {
            this.loading = false;
            console.error("余额查询请求失败:", err);
          });
      }
    },
    async getAssetInfoData() {
      this.loading = true;

      let { data } = await this.$Server.post("/uswap/api/swapAvailableAsset");
      this.tradeBalance = data.data.balance;
      this.params.coin = data.data.balanceUnit;
      this.$store.commit("user/saveAssets", data.data);
      this.loading = false;
    },
    // 划转接口
    transferFunc: myUtils.throttle(async function () {
      if (this.acount1Active != "bb") {
        this.transferFace();
        return;
      }
      let { data } = await this.$Server.get(
        "/ucenter/web/tradingContest/participateSpotTradingCompetition"
      );
      if (data.code === 0 && data.data.spotCompete) {
        // 判断是否在交易大赛比赛期间
        this.$confirm(
          data.data.tradingContestTips,
          this.$t("charge.t37"),
          {
            confirmButtonText: this.$t("TradingCompetitionDialog.t26"),
            cancelButtonText: this.$t("express.t19"),
            center: true,
            showClose: false
          }
        )
        .then(() => {
            this.$Server.post("/ucenter/web/tradingContest/asset/spotRemoval").then(res => {
              if (res.data.code == 0) {
                this.transferFace();
              } else{
                this.$message.error(res.data.message);
              }
            });
          })
          .catch(() => { });
      } else {
        this.transferFace();
      }
    }),
    transferFace() {
      var that = this;
      that.loading = true;
      console.log("this.params", this.params);
      if (!this.params.coin) {
        this.$message.error(this.$t("userasset.t345"));
        that.loading = false;
        return;
      }
      if (!Number(this.params.num)) {
        this.checkForm = true;
        that.loading = false;
        return;
      }
      this.params.num = Number(this.params.num);
      that.$Server
        .post("/ucenter/web/asset/transfer", this.params)
        .then(res => {
          that.loading = false;
          if (res.data.code == 0) {
            that.$message.success(this.$t("userasset.t37"));
            that.dialogVisible = false;
            
            // 通知父组件刷新数据
            this.$emit("transfer-success");
            this.$emit("refresh-assets");
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          that.loading = false;
        });
    }
  }
};
</script>

<style lang="less" scoped>
/* 资产划转对话框样式 */

/* 对话框全局样式 */
::v-deep .option_mask_card {
  border-radius: 12px;
  background-color: var(--background-secondary);
  
  .el-dialog__header {
    padding: 22px 24px;
    padding-bottom: 0;

    .el-dialog__title {
      font-size: 20px;
      font-weight: 500;
      color: var(--font-white);
      line-height: 28px;
      text-align: left !important;
    }
    
    .el-dialog__headerbtn {
      top: 26px;
      .el-dialog__close {
        font-weight: bold;
        color: var(--font-hint);
      }
    }
  }
  
  .el-dialog__body {
    padding: 24px;
  }
}

/* 资产卡片主体样式 */
.asset_card_block {
  width: 100%;
  background-color: var(--background-secondary);

  .first_row {
    font-size: 14px;
    font-weight: 400;
    color: var(--font-white);
    line-height: 17px;
    
    &.margin {
      margin: 48px 0 82px;
      font-size: 14px;
      text-align: center;
    }
  }

  .second_row {
    margin: 24px 0 24px;
    background: var(--background-secondary);
    border-radius: 8px;
    
    .right_section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      
      .select_item {
        width: 42%;
        .text {
          font-size: 14px;
          font-weight: 500;
          color: var(--font-white);
          line-height: 20px;
          width: 100%;
          margin-bottom: 8px;
        }
      }
    }
    
    .rightTab {
      width: 20px;
      .text {
        height: 20px;
        margin-bottom: 8px;
      }
      img {
        width: 16px;
        height: 16px;
        cursor: pointer;
      }
    }
  }

  .three_row_inputs {
    flex: 1;
    .select_item {
      margin-top: 16px;
      &:first-child {
        margin-top: 0;
      }
      .first {
        margin-bottom: 8px;
        font-size: 14px;
        font-weight: 500;
        color: var(--font-white);
        line-height: 20px;
        &.flex {
          display: flex;
          align-items: center;
          justify-content: space-between;
          .right {
            font-size: 14px;
            font-weight: 400;
            color: var(--font-white);
            line-height: 17px;
          }
        }
      }
      .second {
        width: 100%;
        height: 40px;
        background: var(--background-secondary);
      }
    }
  }

  /* 余额显示样式 */
  .isblance .first {
    display: flex;
    justify-content: space-between;
    color: var(--font-hint) !important;
    font-weight: 400;
    b {
      color: var(--font-primary);
    }
  }
  
  /* 底部按钮区域 */
  .bottom {
    margin-top: 14px;
    padding-top: 10px;
    display: flex;
    justify-content: flex-end;
  }
  
  .three_btn {
    width: 100%;
    height: 40px;
    background: var(--background-primary-color);
    border-radius: 20px;
    text-align: center;
    font-size: 14px;
    font-weight: 400;
    color: var(--font-black);
    line-height: 40px;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    &.desible {
      background: var(--background-card-dark);
      cursor: default;
      color: var(--font-default-color);
    }
    &.convert {
      width: 342px;
    }
  }
}

/* 输入框样式 */
.border_input {
  display: flex;
  align-items: center;
  width: 100%;
  height: 40px;
  border-radius: 20px;
  border: 1px solid var(--background-input);
  box-sizing: border-box;
  background-color: var(--background-input);
  &.red {
    border-color: var(--status-error);
  }
  input {
    box-sizing: border-box;
    flex: 1;
    padding-left: 12px;
    line-height: 30px;
    height: 100%;
    outline: none;
    border: none;
    font-size: 16px;
    border-radius: 20px;
    font-weight: 500;
    background: var(--background-input);
    color: var(--font-white);
  }
}

.all_btn {
  cursor: pointer;
  margin: 0 16px;
  box-sizing: border-box;
  font-size: 14px;
  font-weight: 500;
  font-weight: normal;
  color: var(--font-primary-color);
  line-height: 18px;
}

/* Element UI 选择器样式 */
::v-deep .el-select {
  width: 100%;
  height: 40px;
  .el-input {
    width: 100%;
    height: 40px;
    input {
      padding-left: 12px;
      box-sizing: border-box;
      width: 100%;
      height: 40px;
      outline: none;
      border-radius: 20px;
      border: none;
      background: var(--background-input);
      font-size: 16px;
      font-weight: 500;
      line-height: 32px;
      color: var(--font-white);
    }
    .el-select__caret {
      line-height: 32px;
      color: var(--font-primary-color);
    }
  }
}

::v-deep .el-input__inner {
  border: none;
  background: var(--background-input);
  border-radius: 20px;
  color: var(--font-white);
}

::v-deep .border_input input {
  border-radius: 20px !important;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .asset_card_block {
    .second_row {
      .right_section {
        flex-direction: column;
        gap: 16px;
        .select_item {
          width: 100%;
        }
      }
      
      .rightTab {
        width: 100%;
        display: flex;
        justify-content: center;
        margin: 16px 0;
      }
    }
  }
}
</style>
