<template>
  <div class="charge_page">
    <div class="finance_top_block ">
      <div class="finance_top_tabs">
        <el-tabs v-model="curTabNew" @tab-click="handleClick" class="custom-finance-tabs">
          <el-tab-pane
            v-for="item in filteredTabBarNew"
            :label="item.lable"
            :name="item.value"
            :key="item.value"
          />
        </el-tabs>
        <div class="search-list">
          <div class="search-item">
            <el-select
              size="small"
              v-model="params.coinId"
              :placeholder="$t('freetrade.t4')"
              @change="tabCoin"
            >
              <el-option
                v-for="item in coinList"
                :key="item.unit"
                :label="item.unit"
                :value="item.coinId"
              >
              </el-option>
            </el-select>
          </div>
          <div class="search-item">
            <el-select
              v-model="notesType"
              size="small"
              :placeholder="$t('freetrade.t4')"
              @change="notesTypeChange"
              v-if="curTabNewInt != 3"
            >
              <el-option
                v-for="(item, index) in typeList"
                :key="item.key"
                :label="item.name"
                :value="item.type"
              >
              </el-option>
            </el-select>
            <div class="item" v-else>
              <el-select
                v-model="flowType"
                size="small"
                :placeholder="$t('freetrade.t4')"
                @change="flowTypeChange"
              >
                <el-option
                  v-for="(item, index) in categoryList"
                  :key="item.value"
                  :label="item.title"
                  :value="item.value"
                >
                </el-option>
              </el-select>
              <el-date-picker
                size="small"
                popper-class="picker-popper"
                v-model="timedate"
                @change="selectChange($event, 'date')"
                value-format="timestamp"
                type="datetimerange"
                :default-time="['00:00:00', '23:59:59']"
                range-separator="-"
                :start-placeholder="this.$t('future.startDate')"
                :end-placeholder="this.$t('future.endDate')"
              >
              </el-date-picker>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="finance_bottom_block" v-loading="isLoading">
      <div class="list_container">
        <div class="list_tit_row">
          <!--时间-->
          <div class="col one">{{ $t("finance.t3") }}</div>
          <!--币种-->
          <div class="col two">
            {{ $t("finance.t4") }}
          </div>
          <!--类型-->
          <div class="col three">
            {{ $t("finance.t5") }}
          </div>
          <!--金额-->
          <div class="col four" v-if="curTabNewInt != 3">
            {{ $t("finance.t6") }}
          </div>
          <div class="col four" v-else>
            {{ $t("finance.t41") }}
          </div>
          <!--状态-->
          <div class="col five">
            {{ $t("finance.t7") }}
          </div>
        </div>
        <!-- 充/提币 -->
        <div class="list two_block" v-if="curTabNewInt != 3">
          <!-- noteList -->
          <div class="li" v-for="(item, index) in list" :key="index">
            <div class="li_top" :class="{ noborder: curDetailLi == index }">
              <div class="col one one_row">
                {{formatTimestamp(item.time )}}
              </div>

              <div class="col two one_row">
                {{ item.symbol }}
              </div>
              <div class="col two one_row">
                {{ item.typeName }}
              </div>
              <!-- 金额 -->
              <div class="col four one_row">
                {{ item.amount | formatNumber }}
              </div>
              <!-- 状态 -->
              <div class="col five one_row">
                <span v-if="item.status == 0">{{
                  $t("finance.t11")
                }}</span>
                <span v-if="item.status == 1">{{
                  $t("finance.t14")
                }}</span>
                <span v-if="item.status == 2">{{
                  $t("finance.t13")
                }}</span>
                <span v-if="item.status == 4">{{
                  $t("finance.t11")
                }}</span>
                <span v-if="item.status == 5">{{
                  $t("finance.t12")
                }}</span>
              </div>
              <!--              <div class="col five one_row">
                <span v-if="item.status == 0">{{ $t("finance.t11") }}</span>
                <span v-if="item.status == 1">{{ $t("finance.t12") }}</span>
                <span v-if="item.status == 2">{{ $t("finance.t13") }}</span>
                <span v-if="item.status == 3">{{ $t("finance.t14") }}</span>
                <span v-if="item.status == 4">{{ $t("finance.t11") }}</span>
              </div>-->
            </div>
          </div>
        </div>
        <div class="list two_block" v-else>
          <div class="li" v-for="(item, index) in list" :key="index">
            <div class="li_top" :class="{ noborder: curDetailLi == index }">
              <div class="col one one_row">
                {{formatTimestamp(item.createTime ) | globalFiltime }} 
              </div>

              <div class="col two one_row">
                {{ item.coin }}
              </div>
              <div class="col two one_row">
                <span v-if="item.flowOp == 1">{{ $t("finance.t42") }}</span>
                <span v-else>{{ $t("finance.t43") }}</span>
              </div>

              <!-- 金额 -->
              <div class="col four one_row">
                {{ item.flowPrice | formatNumber }}
              </div>
              <!-- 状态 -->
              <div class="col five one_row">
                {{ item.flowType }}
              </div>
            </div>
          </div>
        </div>

        <listNone
          v-if="!list.length && !isLoading"
          :text="$t('finance.t22') + $t('finance.t40')"
        />
      </div>

      <div class="list_tip"></div>
      <div class="pagination-wrapper">
        <el-pagination
          background
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page.sync="params.pageNo"
          :page-size="params.pageSize"
          layout="prev, pager, next"
          :total="totalNum"
        >
        </el-pagination>
      </div>
    </div>
  </div>
</template>

<script>
import { formatTimestamp } from "@/lib/utils/date";
export default {
  props: ["recordsType"],
  computed: {
    // 获取理财账户显示状态
    financeAccountVisible() {
      return this.$store.getters.financeAccountVisible;
    },
    // 过滤后的标签页选项
    filteredTabBarNew() {
      return this.tabBarNew.filter(item => {
        // 如果是理财账户(fourth)且理财账户不可见，则过滤掉
        if (item.value === 'fourth' && !this.financeAccountVisible) {
          return false;
        }
        return true;
      });
    }
  },
  data() {
    return {
      isLoading: false,
      totalPage: 10,
      totalNum: 100,
      isLast: false,
      timedate: [],
      delegateForm: {
        startTime: null,
        endTime: null
      },
      curTab: 0,
      notesType: "-1",
      curTabNew: "first",
      curTabNewInt: 1,
      tabBarNew: [
        {
          lable: this.$t("userasset.t21"),
          value: "first"
        },
        {
          lable: this.$t("userasset.t22"),
          value: "second"
        },
        {
          lable: this.$t("userasset.t35"),
          value: "third"
        },
        {
          lable: this.$t("pageContent.aiCopyAccount"),
          value: "fourth"
        }
      ],
      tabBarObj: {
        first: 1,
        second: 2,
        third: 3,
        fourth: 4
      },
      //  showDetail: false, //列表详情
      curDetailLi: -1,
      params: {
        coinId: "",
        pageNo: 1,
        pageSize: 20
      }, //获取记录参数

      coinList: [],
      categoryList: [],
      flowType: "0",
      typeList: [
        {
          key: "all",
          name: this.$t("userasset.t26"),
          type: "-1"
        }
      ],
      realCoinList: [], //所有币种，不含全部选项
      list: [] //记录列表
    };
  },
  watch: {
    // 监听理财账户显示状态变化
    financeAccountVisible(newVal) {
      if (!newVal) {
        this.handleFinanceAccountHidden();
      }
    }
  },
  created() {
    // if (this.$route.query.type && this.$route.query.type == 2) {
    //   this.curTab = 1;
    // }
    // if (this.$route.query.type && this.$route.query.type == 4) {
    //   this.curTab = 3;
    // }
    // 获取下拉币种列表
    if(this.$route.query.financialType == 'fourth'){
      this.curTabNew = 'fourth'
      this.curTabNewInt = 4
    }
    // 获取理财账户显示配置
    this.getFinanceAccountConfig();
    this.getCoinlist();
    this.getTypelist();
    this.getDepositRecord();
    this.getCategoryMsg();
  },
  methods: {
    formatTimestamp(val) {
      return formatTimestamp(val);
    },

    // 获取理财账户显示配置
    async getFinanceAccountConfig() {
      try {
        await this.$store.dispatch('app/getFinanceAccountControl');
      } catch (error) {
        console.error('获取理财账户配置失败:', error);
        // 接口调用失败时不影响正常功能，使用默认配置
      }
    },

    // 处理理财账户被隐藏的情况
    handleFinanceAccountHidden() {
      // 如果当前选中的是理财账户标签页，需要切换到其他标签页
      if (this.curTabNew === 'fourth') {
        // 切换到第一个可用的标签页
        const availableTabs = this.filteredTabBarNew;
        if (availableTabs.length > 0) {
          this.curTabNew = availableTabs[0].value;
          this.curTabNewInt = this.tabBarObj[this.curTabNew];
          // 重新加载数据
          this.reset();
          if (this.curTabNew !== "third") {
            this.getDepositRecord();
          } else {
            this.getAssetsFlow();
          }
          this.getTypelist();
        }
      }
    },

    initName(val) {
      let _that = this;
      let name = "--";
      switch (val) {
        case "ub_bb":
          name = _that.$t("finance.t35");
          break;
        case "bb_ub":
          name = _that.$t("finance.t34");
          break;
        case "ub_fb":
          name = _that.$t("finance.t39");
          break;
        case "fb_ub":
          name = _that.$t("finance.t38");
          break;
        case "bb_fb":
          name = _that.$t("finance.t36");
          break;
        case "fb_bb":
          name = _that.$t("finance.t37");
          break;
        default:
          name = "--";
      }
      return name;
    },
    reset() {
      this.list = [];
      this.params = {
        coinId: "",
        pageNo: 1,
        pageSize:20
      };
      this.delegateForm.startTime = "";
      this.delegateForm.endTime = "";
    },
    selectChange(val, type) {
      if (type == "date" && val) {
        this.delegateForm.startTime = val[0];
        this.delegateForm.endTime = val[1];
      } else {
        this.delegateForm.startTime = "";
        this.delegateForm.endTime = "";
      }
      this.params.pageNo = 1;
      this.getAssetsFlow();
    },
    handleClick(tab, event) {
      this.notesType = "-1";
      this.curTabNewInt = this.tabBarObj[this.curTabNew];
      this.params.coinId = "";
      this.reset();
      // this.notesTypeChange("");
      if (this.curTabNew != "third") {
        this.getDepositRecord();
      } else {
        this.getAssetsFlow();
      }
      this.getTypelist();
    },
    // 充提币类型切换
    notesTypeChange(value) {
      this.getDepositRecord();
    },

    //切换币种
    tabCoin() {
      this.params.pageNo = 1;
      if (this.curTabNewInt !== 3) {
        this.getDepositRecord();
      } else {
        this.getAssetsFlow();
      }
    },
    flowTypeChange() {
      this.getAssetsFlow();
    },
    // 获得币种列表
    getCoinlist() {
      const that = this;
      that.isLoading = true;
      that.$Server
        .post("/ucenter/web/coin/allowed", { type: this.curTabNewInt })
        .then(res => {
          if (res.data.code == 0) {
            var resData =
              res && res.data && res.data.data && res.data.data
                ? res.data.data
                : [];
            that.coinList = resData;
            console.log(this.coinList);
            that.realCoinList = JSON.parse(JSON.stringify(resData));
            that.coinList.unshift({
              unit: that.$t("finance.t28"),
              coinId: ""
            });
            that.params.coinId = this.coinList[0].unit;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .finally(() => {
          that.isLoading = false;
        });
    },
    // 流水记录类型
    getTypelist() {
      // type : 1-钱包，2-法币
      const sendParams = { type: this.curTabNewInt == 4 ? 3 : this.curTabNewInt};
      this.isLoading = true;
      this.$Server.get("/ucenter/web/bill/type", sendParams).then(res => {
        console.log(sendParams, "流水记录类型:", res);
        if (res.data.code == 0) {
          const resData =
            res && res.data && res.data.data && res.data.data
              ? res.data.data
              : [];
          resData.unshift({
            key: "all",
            name: this.$t("userasset.t26"),
            type: "-1"
          });
          this.typeList = resData;
        } else {
          this.$message.error(res.data.message);
        }
      })
      .finally(() => {
        this.isLoading = false;
      });
    },
    // 合约账户资产流水 3
    getAssetsFlow() {
      // type : 1-钱包，2-法币
      const sendParams = { coin: this.params.coinId };
      if (this.delegateForm.startTime) {
        sendParams.startTime = this.delegateForm.startTime;
        sendParams.endTime = this.delegateForm.endTime;
      }
      if (this.flowType === "0") {
        sendParams.flowType = "";
      } else {
        sendParams.flowType = this.flowType;
      }

      sendParams.pageNum = this.params.pageNo;
      sendParams.pageSize = this.params.pageSize;
      this.isLoading = true;
      this.$Server.get("/uswap/api/assetsFlow", sendParams).then(res => {
        console.log(sendParams, "合约账户资产流水:", res);
        if (res.data.code == 200) {
          console.log(sendParams, "合约账户资产流水:", res.data);
          const resData = res && res.data && res.data.data ? res.data.data : {};
          this.list = resData.list || [];
          this.totalNum = resData.total
          this.params.pageNo = resData.pageNum
        } else {
          this.$message.error(res.data.message);
        }
      })
      .finally(() => {
        this.isLoading = false;
      });
    },
    // 财务记录用 流水记录接口：钱包和法币用上面这个接口取记录 /ucenter/web/bill/record
    getDepositRecord() {
      var that = this;
      // 钱包1-法币2
      var sendParams = {
        type: that.curTabNewInt == 4 ? 3 : that.curTabNewInt
      };
      // sendParams.type = 1;
      // 币种名称
      sendParams.symbol = this.params.coinId || "";
      // 记录类型
      sendParams.notesType = this.notesType == "-1" ? "" : this.notesType;
      sendParams.pageSize = this.params.pageSize;
      sendParams.pageNo = this.params.pageNo;

      console.log("钱包和法币-that.params", sendParams);
      that.isLoading = true;
      that.$Server
        .post("/ucenter/web/bill/record", sendParams)
        .then(res => {
          console.log("冲res", res);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.list = resData.content || [];

            that.totalPage = resData.totalPages;
            that.totalNum = resData.totalElements;
            that.isLast = resData.last;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        })
        .finally(() => {
          that.isLoading = false;
        });
    },

    // 获取合约交易类型列表
    getCategoryMsg() {
      this.isLoading = true;
      this.$Server
        .get("/uswap/api/categoryMsg", { serviceType: "FIN_CASH_FLOW_TYPE" })
        .then(res => {
          console.log("合约交易", res);
          const list = [
            {
              title: this.$t("future.全部"),
              value: "0"
            }
          ];

          this.categoryList = list.concat(res.data.data);
        })
        .finally(() => {
          this.isLoading = false;
        });
    },

    // 分页
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      if (this.curTabNewInt !== 3) {
        this.getDepositRecord();
      } else {
        this.getAssetsFlow();
      }
    }
  }
};
</script>
<style lang="less" scoped>
::v-deep .el-tabs__nav-wrap::after {
  height: 1px;
}
/* tabs下划线高度调整 */
::v-deep .el-tabs__active-bar {
  width: 5% !important;
  height: 4px !important;
  background-color: var(--primary-color) !important;
  border-radius: 2px !important;
  left: 50% !important;
  transform: translateX(-50%) !important;
}

.charge_page {
  box-sizing: border-box;
  // padding: 0 16px;
  padding-top: 24px;
  margin: 0 auto;
  .five {
    padding-right: 10px;
    text-align: right !important;
  }

  .finance_top_block {
    width: 100%;
    // background: var(--background-dark);
    margin-bottom: 4px;

    .finance_top_tabs {
      /* 使用自定义class的精确选择器 */
      /deep/.custom-finance-tabs{
        .el-tabs__header{
          .el-tabs__nav-wrap::after{
            height: 1px;
           background-color: var(--border-tag-gray) !important;
          }
        }
      }
      ::v-deep .custom-finance-tabs.el-tabs .el-tabs__nav-wrap::after {
        height: 1px !important;
        background-color: var(--border-grey) !important;
        content: '' !important;
      }
      
      ::v-deep .custom-finance-tabs .el-tabs__nav-wrap .el-tabs__nav::after {
        height: 1px !important;
        background-color: var(--border-grey) !important;
      }
      
      /* 如果上面不行，试试这个 */
      ::v-deep .custom-finance-tabs .el-tabs__header {
        border-bottom: 1px solid var(--border-grey) !important;
      }
      
      /* 移除原有的边框线 */
      ::v-deep .custom-finance-tabs .el-tabs__nav-wrap::after {
        display: none !important;
      }
      
      .search-list {
        display: inline-flex;

        .search-item {
          margin-right: 20px;
          .item {
            display: flex;
            align-items: center;
            gap: 20px;
          }
        }
      }
    }

    .tit_row {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .right_btns {
      display: flex;
      align-items: center;

      .li {
        height: 40px;
        min-width: 104px;
        padding: 0 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        background: var(--background-color);
        border: 1px solid var(--border-color);
        font-size: 14px;
        font-weight: 400;
        color: var(--font-content);
        border-left: 0;

        &:first-child {
          border-radius: 20px 0 0 20px;
          border-left: 1px solid var(--border-color);
        }

        &:last-child {
          border-radius: 0 20px 20px 0;
        }

        &.active {
          color: var(--font-white);
          background: var(--background-primary-color);
        }
      }
    }

    .right_text {
      .select_box {
        ::v-deep .el-select {
          .el-input {
            .el-input__inner {
              width: 240px;
              height: 40px;
              background-color: var(--background-input) !important;
              border-radius: 20px;
              border-color: var(--border-color) !important;
              outline: none;
            }
          }
        }
      }
    }
  }

  .finance_bottom_block {
    padding-bottom: 18px;
    width: 100%;
    background: var(--background-dark);
    border-radius: 9px;

    .tit_row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      box-sizing: border-box;
      width: 100%;
      height: 60px;
      background: var(--background-light-blue);
      border-radius: 9px 9px 0px 0px;

      .text {
        font-size: 20px;

        font-weight: 500;
        color: var(--font-content);
      }

      .right_text {
        .select_box {
          width: 198px;
          height: 36px;
          border-radius: 6px;

          .el-select {
            height: 100%;

            .el-input {
              height: 100%;

              .el-input__inner {
                height: 100%;
                background-color: var(--background-input) !important;
                border-color: var(--border-color) !important;
                outline: none;
              }
            }
          }
        }
      }
    }

    .list_container {
      /* padding: 26px 24px; */
      box-sizing: border-box;
      width: 100%;

      .text_right {
        text-align: right;
      }

      .list_tit_row {
        width: 100%;
        height: 49px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 10px;
        background-color: var(--background-dark);

        .col {
          height: 15px;

          font-size: 12px;
          color: var(--font-hint);
          line-height: 15px;

          font-style: normal;
          /* &.one {
                width: 230px;
              }
              &.two {
                width: 178px;
                &.exchange-col {
                  width: 238px;
                }
              }
              &.three {
                width: 182px;
                &.exchange-col {
                  width: 142px;
                }
              }
              &.four {
                width: 274px;
              }
              &.five {
                width: 200px;
                &.exchange-col {
                  width: 120px;
                }
              }
              &.six {
                text-align: right;
                flex: 1;
              } */
        }
      }

      .one {
        /* width: 230px; */
        flex: 3;
      }

      .two {
        flex: 2;
        /* width: 178px; */
        /* &.exchange-col {
              width: 238px;
            } */
      }

      .three {
        flex: 2;
        /* width: 182px; */
        /* &.exchange-col {
              width: 142px;
            } */
      }

      .four {
        flex: 1.5;
        /* width: 274px; */
      }

      .five {
        flex: 1;
        text-align: right;
        /* width: 200px; */
        /* &.exchange-col {
              width: 120px;
            } */
      }

      .six {
        flex: 2;

        /* flex: 1; */
      }

      .list {
        width: 100%;

        &.two_block {
          .li {
            background: var(--background-dark);
            border-bottom: 1px solid var(--border-tag-gray);
            // &:hover{
            //   background-color: var(--button-info-bg); 
            // }
            .li_top {
              height: 60px;
              display: flex;
              align-items: center;
              box-sizing: border-box;

              div {
                font-size: 14px;
                font-weight: 400;
                color: var(--font-content);
                line-height: 17px;
              }

              &.noborder {
                border-bottom: none;
              }

              .one_row {
                font-size: 14px;
                font-weight: 400;
                color: var(--font-content);
                line-height: 17px;

                &.six {
                  /* color: #0053ff;*/
                  cursor: pointer;
                }
              }
            }

            .li_bottom {
              padding: 24px 89px 0 22px;
              box-sizing: border-box;
              width: 100%;
              height: 106px;
              background: var(--background-light-blue);
              border-radius: 6px;

              .li_bottom_second {
                margin-top: 26px;
              }

              .li_bottom_first,
              .li_bottom_second {
                display: flex;
                align-items: center;
                justify-content: space-between;

                .left,
                .right {
                  display: flex;
                  align-items: center;

                  .name {
                    margin-right: 20px;
                    font-size: 14px;
                    font-weight: 400;
                    color: var(--font-content);
                    line-height: 17px;
                  }

                  .value {
                    font-size: 14px;
                    font-weight: 400;
                    color: var(--font-content);
                    line-height: 17px;

                    span {
                      margin-left: 4px;
                    }
                  }
                }
              }
            }
          }
        }

        &.one_block {
          .li {
            height: 62px;
            background: var(--background-color);
            display: flex;
            align-items: center;
            border-bottom: 1px solid var(--border-color);
            box-sizing: border-box;

            /* .one {
                  width: 230px;
                }
                .two {
                  width: 178px;
                }
                .three {
                  width: 182px;
                }
                .four {
                  width: 274px;
                }
                .five {
                  width: 200px;
                }
                .six {
                  text-align: right;
                  flex: 1;
                } */

            .one_row {
              font-size: 14px;
              font-weight: 400;
              color: var(--font-content);
              line-height: 17px;

            }
          }
        }
      }
    }

    .list_tip {
      margin-top: 40px;
      /* margin-left: 24px; */
      font-size: 14px;

      font-weight: 500;
      color: var(--font-neutral);
    }
  }

  .pagination_row {
    width: 100%;
    text-align: right;
    // padding-right: 19px;
    box-sizing: border-box;
  }
}
.fa-style{
  .charge_page .finance_top_block .finance_top_tabs .search-list .search-item{
    margin-right: 0;
    margin-left: 20px;
  }
  .el-tabs ::v-deep .el-tabs__nav{
    float: right;
  }
  .el-tabs{
    direction: ltr;
    ::v-deep .el-tabs__item{
      padding:0 20px;
      direction: rtl;
      color: var(--font-hint) !important;
      
      &:nth-child(2){
        padding:0 !important
      }
      &:last-child{
        padding: 0;
      }
      &.is-active {
        color: var(--primary-color) !important;
      }
      &:hover {
        color: var(--primary-color) !important;
      }
    }
  }

}
/deep/.el-input__inner{
  background: var(--background-dark);
  border: 1px solid var(--border-color);
  color: var(--font-white);
}
/deep/.el-range-input{
  background: var(--background-dark);
}
/deep/ .el-loading-mask{
          background: var(--background-dark) !important; 
  }
</style>
