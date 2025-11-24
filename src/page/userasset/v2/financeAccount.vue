<template>
  <div class="finance-account">
    <!-- 理财账户 -->
    <div class="bottom_top_block" v-loading="isLoading" v-if="!isCoinDetail">
      <div class="second">
        <div class="name">
          {{ $t("userasset.t1") }}（USDT）
          <i v-if="isOpen" @click="open" class="el-icon-view"></i>
          <img
            v-else
            @click="open"
            class="icon-view-close"
            src="@/assets/userasset/biyan.svg"
          />
        </div>
        <div class="value-all">
          <div class="value" v-show="isOpen">
            {{ curTabAssets.amountTotalUsdt | formatNumber }}
          </div>
          <div class="value" v-show="!isOpen">
            ***
          </div>

          <div class="right_btns">
            <div class="li" @click.stop="toRouter('/ai-quant')">
              <img src="@/assets/Refactor/aiQuant/ai-quant-redirect-light.svg" alt="" v-if="theme == 'default'" />
              <img src="@/assets/Refactor/aiQuant/ai-quant-redirect.svg" alt="" v-else />
              <p>{{ $t("quant.t60") }}</p>
            </div>
            <!-- <div class="li" @click.stop="toFinance()">
              <img src="@/assets/Refactor/aiQuant/apply.svg" alt="" />
              <p>{{ $t("userasset.t45") }}</p>
            </div> -->
            <div class="li" @click.stop="toTransfer()">
              <!-- <img src="@/assets/Refactor/aiQuant/transfer.svg" alt="" /> -->
              <i class="iconfont-new icon-data-switching"></i>
              <p>{{ $t("future.划转") }}</p>
            </div>
          </div>
        </div>
        <div class="income-item-block">
          <div class="income-item">
            <div class="income-item-title">
              {{ $t("userasset.t47") }} (USDT)
            </div>
            <div class="income-item-value">
              {{ curTabAssets.profitYesterday | formatFiatNumber }}
            </div>
          </div>
          <div class="income-item">
            <div class="income-item-title">
              {{ $t("userasset.t48") }} (USDT)
            </div>
            <div class="income-item-value">
              {{ curTabAssets.profitTotal30 | formatFiatNumber }}
            </div>
          </div>
        </div>
      </div>
      <div class="table-list">
        <div class="check-box-boll">
          <h3 class="earn-coin-title">{{ $t("userasset.t49") }}</h3>
          <div class="earn-coin-filter">
            <!-- <el-checkbox v-model="isHiddenAsset" @change="getAssetList">{{
              $t("userasset.t50")
            }}</el-checkbox>
            <el-input
              :placeholder="$t('userasset.t9')"
              prefix-icon="el-icon-search"
              v-model="searchKeyword"
              @input="debounceSearch"
            >
            </el-input> -->
          </div>
        </div>
        <div class="bottom_bottom_block">
          <div class="list_container">
            <div class="tit_row">
              <ul>
                <li class="col one">
                  {{ $t("userasset.t12") }}
                </li>
                <li class="col two">{{ $t("spotB.t5") }}</li>
                <li class="col three">{{ $t("userasset.t13") }}</li>
                <li class="col four">{{ $t("userasset.t14") }}</li>
                <li class="col five">
                  {{ $t("userasset.t16") }}
                </li>
              </ul>
            </div>
            <div class="list" v-if="filteredList.length">
              <div
                class="li"
                v-for="(item, index) in filteredList"
                :key="index"
              >
                <div class="col one">
                  <div v-if="!item.icon" class="icon"></div>
                  <img
                    v-if="item.icon"
                    class="icon-img"
                    :src="item.icon"
                    alt=""
                  />
                  <div class="right_box">
                    <div class="tit" v-if="curCoin == 2">USDT</div>
                    <div class="tit" v-else>{{ item.coinName }}</div>
                    <div class="desc" v-show="false">
                      {{ item.coinId }}
                    </div>
                  </div>
                </div>
                <div class="col two">
                  {{ countNum(item, curCoin) | formatNumber }}
                </div>
                <div class="col three">
                  {{ item.balance | formatNumber }}
                </div>

                <div class="col four">
                  <div class="first" v-if="curCoin == 4">
                    {{ item.usdtBalance | formatNumber }}
                  </div>
                  <div class="first" v-else>
                    {{ item.frozen | formatNumber }}
                  </div>
                </div>
                <div class="col five">
                  <router-link
                    :to="{
                      name: 'AiQuant'
                    }"
                    class="btn blue"
                    >{{ $t("userasset.t45") }}</router-link
                  >
                  <div
                    class="btn blue"
                    @click.stop="toDetail(item)"
                    v-if="curCoin != 2"
                  >
                    {{ $t("userasset.t46") }}
                  </div>
                  <div class="btn blue" v-if="curCoin != 2">
                    <!-- <Transfer> </Transfer> -->
                    <span @click="openTransfer(item)">{{
                      $t("userasset.t4")
                    }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ListNone 
            v-if="!filteredList.length"
            :text="$t('userasset.t19')" 
          />
        </div>
      </div>
    </div>
    <div v-if="isCoinDetail" class="bottom_top_block icon_detail_wrap">
      <financial-details @closeDetails="closeDetails" />
    </div>
    <Transfer
      ref="transferComponent"
      style="opacity: 0;"
      @transferSuccess="onTransferSuccess"
    />
  </div>
</template>
<script>
import myUtils from "@/lib/utils/myutils.js";
import financialDetails from "./financialDetails.vue";
import Transfer from "@/page/userasset/v2/components/transfer.vue";
import ListNone from '@/components/base/listnone.vue';
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      isLoading: false,
      isOpen: true,
      curTabAssets: {
        amountTotalUsdt: 0,
        profitYesterday: 0,
        profitTotal30: 0
      },
      curShowList: [], // 币种资产列表
      filteredList: [], // 筛选后的列表
      curCoin: 0, // tab栏当前币种
      isHiddenAsset: false, // 是否隐藏资产
      searchKeyword: "", // 搜索关键词
      assetsDataFutures: { unrealizedAmount: 0 }, // 合约未实现盈亏
      isCoinDetail: false // 是否是币种详情
    };
  },
  components: {
    financialDetails,
    Transfer,
    ListNone
  },
  computed: {
    ...mapGetters(["theme"]),
  },
  created() {
    this.init();
    this.isCoinDetail = this.$route.query.coin ? true : false;
  },
  methods: {
    // 初始化
    init() {
      // 获取资产列表
      this.financialHoldTotalFn();
      this.getAssetList();
    },
    getAssetList() {
      this.isLoading = true;
      let that = this;
      // 兑换-划转，-无需调此接口
      let sendParams = {
        type: 3,
        keywords: that.searchKeyword,
        hideSmall: that.isHiddenAsset ? 1 : 0
      };
      that.$Server
        .post("/ucenter/web/asset/query", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            that.curShowList = resData;
            // 更新过滤后的列表
            that.filteredList = that.curShowList;
            console.log(resData, "resData---ss");
          } else {
            that.$message.error(res.data.message);
          }
        })
        .finally(() => {
          this.isLoading = false;
        });
    },
    // 获取资产列表
    financialHoldTotalFn() {
      this.isLoading = true;
      var that = this;
      that.$Server
        .post("/ucenter/web/financial/financialHoldTotal")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            that.curTabAssets = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .finally(() => {
          this.isLoading = false;
        });
    },

    // 控制资产显示/隐藏
    open() {
      this.isOpen = !this.isOpen;
    },

    // 处理列表筛选
    handleFilterList() {
      if (this.isHiddenAsset) {
        this.filteredList = this.curShowList.filter(
          item => parseFloat(item.fiatBalance) >= 1
        );
      } else {
        this.filteredList = this.curShowList;
      }

      if (this.searchKeyword) {
        this.handleSearch();
      }
    },

    // 隐藏切换
    tabHide() {
      this.handleFilterList();
    },
    debounceSearch: myUtils.searchDebounce(function() {
      this.getAssetList();
    }, 500),
    // 处理搜索
    handleSearch() {
      if (!this.searchKeyword) {
        this.handleFilterList();
        return;
      }

      const keyword = this.searchKeyword.toLowerCase();
      this.filteredList = this.curShowList.filter(
        item =>
          (item.coinName && item.coinName.toLowerCase().includes(keyword)) ||
          (item.coinId && item.coinId.toLowerCase().includes(keyword))
      );
    },
    toFinance() {
      this.$router.push({
        name: "financialManagement"
      });
    },
    // 路由跳转
    toRouter(path, query = {}) {
      this.$router.push({ path: `/${this.$route.params.lang}${path}`, query });
    },

    // 划转
    toTransfer(item) {
      // 实现划转逻辑
      this.$refs.transferComponent.toTransfer(item);
    },
    // 打开划转弹窗
    openTransfer(item) {
      // 直接调用Transfer组件的方法
      this.$refs.transferComponent.toTransfer(item);
    },
    toDetail(item) {
      this.$router.push({ query: { menu: 6, coin: item.coinName } });
      this.isCoinDetail = true;
    },
    // 计算数值
    countNum(item, type) {
      if (!item) return 0;

      return (Number(item.balance) || 0) + (Number(item.frozen) || 0);
      // switch (type) {
      //   case 0: // 币币
      //     return item.balance || 0;
      //   case 1: // 法币
      //     return item.balance || 0;
      //   case 2: // 法币
      //     return item.balance || 0;
      //   case 4: // 合约
      //     return item.balance || 0;
      //   default:
      //     return 0;
      // }
    },
    closeDetails() {
      this.isCoinDetail = false;
    },
    // 处理划转成功事件
    onTransferSuccess() {
      // 划转成功后刷新资产数据
      this.financialHoldTotalFn();
      this.getAssetList();
    }
  }
};
</script>
<style lang="less" scoped>
.finance-account {
  width: 100%;
}
/deep/ .el-checkbox__input .el-checkbox__inner{
        border-radius: 50% !important;
      }
      /deep/ .el-checkbox__input.is-checked .el-checkbox__inner{
        border-radius: 50% !important;
      }
      /deep/ .el-checkbox__input.is-indeterminate .el-checkbox__inner{
        border-radius: 50% !important;
      }

.bottom_top_block {
  padding: 24px 0 0 0;
  box-sizing: border-box;
  width: 100%;
  min-height: 130px;
  // border-bottom: 1px solid #e7e9f2;

  .second {
    .name {
      font-style: normal;
      font-family: HarmonyOS Sans, HarmonyOS Sans;
      font-weight: 400;
      font-size: 14px;
      color: var(--font-subtitle);
      i {
        margin-left: 10px;
        cursor: pointer;
      }

      .icon-view-close {
        margin: 6px 0 0 10px;
        cursor: pointer;
      }
    }

    .value-all {
      display: flex;
      width: 100%;
      justify-content: space-between;

      .value {
        font-size: 24px;
        font-style: normal;
        margin-top: 10px;
        font-family: HarmonyOS Sans, HarmonyOS Sans;
        font-weight: 500;
        color: var(--font-title);
      }

      .right_btns {
        display: flex;
        align-items: center;
        gap: 12px; // 使用gap替代margin-left
        .li {
          background: var(--background-tablecell-bg); // 添加背景颜色
          font-size: 14px;
          font-weight: normal;
          color: var(--font-title);
          line-height: 22px;
          cursor: pointer;
          display: flex;
          word-break: break-word;
          white-space: nowrap;
          justify-content: center;
          align-items: center;
          height: 60px; // 增加高度以适应内容
          width: 60px; // 设置固定宽度，形成正方形
          border-radius: 12px; // 增加圆角
          padding: 8px;
          flex-direction: column;
          transition: all 0.2s ease; // 添加过渡效果
          > i {
            font-size: 24px;
            margin-bottom: 4px;
            color: var(--text-primary-color);
          }
          img {
            width: 24px; // 减小图片尺寸
            height: 24px;
            margin-bottom: 4px; // 减小间距
            display: block; // 确保图片为块级元素
            margin-left: auto; // 水平居中
            margin-right: auto; // 水平居中
          }
          p {
            font-family: PingFang SC, PingFang SC;
            font-weight: 500; // 增加字体粗细
            font-size: 11px; // 稍微减小字体
            color: var(--font-title);
            line-height: 14px;
            text-align: center;
          }
          &.active {
            background-color: var(--background-primary-color);
            color: var(--font-white);
            
            p {
              color: var(--font-white);
            }
          }

          &:hover {
            background-color: var(--background-table-hover);
            transform: translateY(-1px); // 添加悬浮效果
          }

          &.grey {
            background-color: var(--font-disabled);
          }
        }
      }
    }

    .income-item-block {
      display: flex;
      margin-top: 12px;

      .income-item {
        margin-right: 24px;

        .income-item-title {
          font-size: 14px;
          color: var(--font-subtitle);
          margin-bottom: 8px;
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          color: var(--font-subtitle);
        }

        .income-item-value {
          font-family: PingFang SC, PingFang SC;
          font-weight: 500;
          font-size: 14px;
          color: var(--font-title);
        }
      }
    }
  }
}

.table-list {
  margin-top: 30px;
  padding-top: 20px;
  .check-box-boll {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;

    .earn-coin-title {
      font-size: 18px;
      font-weight: 500;
      font-size: 20px;
      color: var(--font-title);
    }

    .earn-coin-filter {
      display: flex;
      align-items: center;

      /deep/ .el-input {
        width: 290px;
        margin-left: 16px;
      }
      /deep/ .el-input__inner {
        border: 1px solid var(--background-card-dark) !important;
        background: var(--background-input) !important;
        border-radius: 20px !important;
      
      }
    }
  }

  .bottom_bottom_block {
    background: var(--background-dark);
    padding-top: 10px;
    border-radius: 0px 0px 9px 9px;
    color: var(--font-white);

    .list_container {
      box-sizing: border-box;
      width: 100%;

      .tit_row {
        display: flex;
        align-items: center;
        ul {
          display: flex;
          padding: 0 20px;
          flex: 1;
        }
        .col {
          font-size: 12px;
          color: var(--font-subtitle);
          line-height: 15px;
          padding: 16px 0;

          &.five {
            text-align: right;
          }
          &:nth-child(1) {
            width: 20%;
          }
        }
      }

      .one {
        flex: 1;
      }

      .two {
        flex: 1;
      }

      .three {
        flex: 1;
      }

      .four {
        flex: 1;
      }

      .five {
        flex: 1;
        width: 300px;
      }

      .list {
        width: 100%;

        .li {
          height: 72px;
          // background: var(--background-color);
          display: flex;
          align-items: center;
          padding: 0 20px;
          border-radius: 8px;
          .col {
            font-size: 14px;
          }
          .one {
            display: flex;
            align-items: center;

            .icon {
              position: relative;
              margin-right: 8px;
              width: 24px;
              height: 24px;
              background: var(--background-primary-color);
              border-radius: 50%;
            }

            .icon-img {
              position: relative;
              margin-right: 8px;
              width: 24px;
              height: 24px;
              border-radius: 50%;
              overflow: hidden;
            }

            .right_box {
              .tit {
                margin-bottom: 2px;
                font-size: 16px;
                font-weight: normal;
                color: var(--font-title);
                line-height: 24px;
              }

              .desc {
                font-size: 14px;
                font-weight: 400;
                color: var(--font-subtitle);
                line-height: 17px;
              }
            }
          }

          .one_row {
            font-size: 14px;
            font-weight: 400;
            color: var(--font-title);
            line-height: 17px;
          }

          .three {
            .first {
              margin-bottom: 2px;
              font-size: 14px;
              font-weight: 400;
              color: var(--font-title);
              line-height: 17px;
            }
          }

          .value-eq {
            font-size: 14px;
            color: var(--font-subtitle);
            line-height: 17px;
            font-style: normal;
          }

          .five {
            display: flex;
            align-items: center;
            justify-content: flex-end;

            .btn + .btn {
              margin-left: 16px;
            }

            .btn {
              font-size: 14px;
              font-weight: 400;
              color: var(--font-primary-color);
              line-height: 17px;
              cursor: pointer;

              &.active {
                color: var(--status-error-light);
                cursor: not-allowed;
              }

              &.green {
                color: var(--status-success);
              }

              &.red {
                color: var(--status-error);
              }

              &.blue {
                color: var(--font-primary-color);
              }
            }
          }

          &:hover {
            background-color: var(--button-info-bg); 
          }
        }
      }
    }

    .no_list_box {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 40px 0;

      img {
        width: 95px;
      }

      .tip_text {
        margin: 24px 0;
        font-size: 14px;
        color: var(--font-neutral);
      }
    }
  }
}

.fa-style {
  .table-list /deep/.el-checkbox__label {
    padding-left: 0;
    padding-right: 10px;
  }

  .check-box-boll {
    .back_old_list {
      float: left;
    }
  }

  .bottom_bottom_block .list_container .list .li .one .icon-img {
    margin-right: 0;
    margin-left: 8px;
  }
}
</style>
