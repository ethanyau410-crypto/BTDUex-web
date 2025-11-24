<template>
  <div class="charge_page ">
    <div class="charge_container maxWidth">
      <div class="content_block">
        <div class="finance_top_block ">
          <div class="tit_row">
            <!-- <div @click.stop="back()" class="back_btn">
              <div class="iconfont_back iconfont icon-arrow-left-bold"></div>
            </div> -->

            <!-- <div class="text">{{ $t("finance.t1") }}</div> -->
          </div>
        </div>
        <!-- v-loading.fullscreen.lock="isLoading" -->
        <div class="finance_bottom_block">
          <!-- tabs和select的容器 -->
          <!-- 使用 el-tabs 组件 -->
          <div style="position: relative;">
            <el-tabs v-model="curTab" @tab-click="handleTabClick" class="finance-tabs">
              <!-- 自定义tabs头部，包含选择框 -->            
              <el-tab-pane 
                v-for="(item, index) in tabBar" 
                :key="index"
                :label="item" 
                :name="index.toString()"
              >
              <div class="list_container">
            <div class="list_tit_row">
              <div class="col one">{{ $t("finance.t3") }}</div>
              <div class="col two" :class="curTab == '3' ? 'exchange-col' : ''">
                {{ $t("finance.t4") }}
              </div>
              <div class="col three" :class="curTab == '3' ? 'exchange-col' : ''">
                {{ $t("finance.t5") }}
              </div>
              <div class="col four">{{ $t("finance.t6") }}</div>
              <div
                class="col five"
                :class="curTab == '3' ? 'exchange-col' : ''"
                v-if="curTab != '2'"
              >
                {{ $t("finance.t7") }}
              </div>
              <div class="col six" v-if="curTab != '2'">
                {{ $t("finance.t8") }}
              </div>
              <div class="col six text_right" v-if="curTab == '2'">
                {{ $t("finance.t7") }}
              </div>
            </div>
            <!-- 充/提币 -->
            <div class="list two_block" v-if="curTab != '2' && curTab != '3'">
              <!-- noteList -->
              <div class="li" :class="{ 'active-li': curDetailLi == index }" v-for="(item, index) in list" :key="index">
                <div class="li_top" :class="{ noborder: curDetailLi == index }">
                  <div class="col one one_row">
                    {{  formatTimestamp(item.createTime || item.createTimestamp) }}
                  </div>

                  <div class="col two one_row" v-if="curTab == '0'">
                    {{ item.unit }}
                  </div>
                  <div class="col two one_row" v-if="curTab == '1'">
                    {{ item.currencyUnit }}
                  </div>

                  <div class="col three one_row" v-if="curTab == '0'">
                    {{ $t("finance.t9") }}
                  </div>
                  <div class="col three one_row" v-if="curTab == '1'">
                    {{ $t("finance.t10") }}
                  </div>
                  <!-- 数量 -->
                  <div class="col four one_row" v-if="curTab == '0'">
                    {{ item.amount | formatNumber }}
                  </div>
                  <div class="col four one_row" v-if="curTab == '1'">
                    {{ item.totalAmount | formatNumber }}
                  </div>
                  <!-- 状态 -->
                  <div class="col five one_row" v-if="curTab == '0'">
                    <span v-if="item.status == 0">{{ $t("finance.t14") }}</span>
                    <span v-if="item.status == 1">{{ $t("finance.t11") }}</span>

                  </div>
                  <div class="col five one_row" v-if="curTab != '0'">
                    <span v-if="item.status == 0">{{ $t("finance.t11") }}</span>
                    <span v-if="item.status == 1">{{ $t("finance.t12") }}</span>
                    <span v-if="item.status == 2">{{ $t("finance.t13") }}</span>
                    <span v-if="item.status == 3">{{ $t("finance.t14") }}</span>
                    <span v-if="item.status == 4">{{ $t("finance.t11") }}</span>
                  </div>

                  <div class="col six one_row" @click.stop="openDetail(index)">
                    {{ $t("finance.t15") }}
                  </div>
                </div>
                <div class="li_bottom">
                  <!-- 右下角箭头 -->
                  <div class="detail-panel-arrow" 
                       @click.stop="curDetailLi = -1">
                    <i class="detail-arrow">
                      <img src="@/assets/Refactor/aiQuant/arrow.svg" alt="arrow" />
                    </i>
                  </div>
                  <div class="li_bottom_first">
                    <div class="left">
                      <div class="name">{{ $t("finance.t16") }}</div>
                      <div class="value">
                        {{ item.txid }}
                      </div>
                    </div>
                    <div class="right">
                      <div class="name">{{ $t("finance.t17") }}</div>
                      <div class="value">
                        {{ formatTimestamp(item.createTime) }}
                      </div>
                    </div>
                  </div>
                  <div class="li_bottom_second">
                    <div class="left" v-if="curTab == '1'">
                      <div class="name">{{ $t("withdrawal.t13") }}</div>
                      <div class="value">{{ item.address }}</div>
                    </div>

                    <div class="left" v-if="curTab == '0'">
                      <div class="name">{{ $t("withdrawal.t41") }}</div>
                      <div class="value">{{ item.unit }}</div>
                    </div>
                    <div class="left" v-if="curTab == '1'">
                      <div class="name">{{ $t("withdrawal.t41") }}</div>
                      <div class="value">{{ item.currencyUnit }}</div>
                    </div>

                    <div class="left" v-if="curTab == '1'">
                      <div class="name">{{ $t("withdrawal.t23") }}</div>
                      <div class="value">
                        {{ item.fee | formatNumber
                        }}<span v-if="item.coin && item.coin.name">{{
                          item.coin.name
                        }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 划转 -->
            <div class="list one_block" v-if="curTab == '2'">
              <div class="li" :class="{ 'active-li': curDetailLi == index }" v-for="(item, index) in list" :key="index">
                <div class="col one one_row">
                  {{ formatTimestamp(item.createTimestamp) }}
                </div>
                <div class="col two one_row">
                  {{ item.coinUnit }}
                </div>

                <!-- <div class="col three one_row" v-if="item.direction == 'bb_fb'">
                  {{ $t("finance.t19") }}
                </div>
                <div class="col three one_row" v-else-if="item.direction == 'fb_bb'">
                  {{ $t("finance.t20") }}
                </div> -->
                <div class="col three one_row">
                  {{ initName(item.direction)}}
                </div>

                <div class="col four one_row">
                  {{ item.num | formatNumber }}
                </div>

                <div class="col six text_right one_row">
                  {{ $t("finance.t21") }}
                </div>

                <!-- <div class="col six one_row">
                  详情
                </div> -->
              </div>
            </div>
            <!-- 兑换 -->
            <div class="list two_block" v-if="curTab == '3'">
              <!-- noteList -->
              <div class="li" :class="{ 'active-li': curDetailLi == index }" v-for="(item, index) in list" :key="index">
                <div class="li_top" :class="{ noborder: curDetailLi == index }">
                  <div class="col one one_row">
                    {{ item.createTime }}
                  </div>

                  <div
                    class="col two one_row exchange-col"
                    v-if="item.type == 1"
                  >
                    {{ item.transactionType }}
                  </div>
                  <div class="col two one_row exchange-col" v-else>
                    {{ item.currencyUnit }}
                  </div>

                  <div
                    class="col three one_row  exchange-col"
                    v-if="curTab == '3'"
                  >
                    <span v-if="item.type == 1"> {{ $t("finance.t29") }}</span>
                    <span v-else> {{ $t("finance.t9") }}</span>
                  </div>

                  <div class="col four one_row">
                    {{ item.totalAmountStr }}
                  </div>
                  <div class="col five one_row exchange-col">
                    <!-- {{ item.status }} -->
                    <span v-if="item.status == 0">{{ $t("finance.t31") }}</span>
                    <span v-if="item.status == 1">{{ $t("finance.t32") }}</span>
                    <span v-if="item.status == 2">{{ $t("finance.t33") }}</span>
                  </div>
                  <div class="col six one_row" @click.stop="openDetail(index)">
                    {{ $t("finance.t15") }}
                  </div>
                </div>
                <div class="li_bottom" v-if="curDetailLi == index">
                  <div class="li_bottom_first">
                    <div class="left">
                      <div class="name">{{ $t("finance.t16") }}</div>
                      <div class="value">
                        {{ item.txHash || "--" }}
                      </div>
                    </div>
                    <div class="right">
                      <div class="name">{{ $t("finance.t30") }}</div>
                      <div class="value">
                        {{ item.transactionNumber }}
                      </div>
                    </div>
                  </div>
                  <div class="li_bottom_second">
                    <div class="left">
                      <div class="name">{{ $t("withdrawal.t23") }}:</div>
                      <div class="value">{{ item.feeStr }} USDT</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <listNone
              v-if="!list.length && !isLoading"
              :text="$t('finance.t22') + tabBar[curTab]"
            />
          </div>

          <div class="list_tip">
            <!-- *{{ $t("finance.t23") }} -->
          </div>
          <div class="pagination-wrapper" v-if="list.length">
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
            </el-tab-pane>
          </el-tabs>
          
          <!-- 绝对定位的select框 -->
          <div class="absolute-select" style="position: absolute; right: 0; top: -7px" v-if="curTab != '3'">
            <el-select
              v-model="params.coinId"
              :placeholder="$t('finance.t2')"
              @change="tabCoin()"
              style="width: 240px;"
            >
              <el-option
                v-for="item in coinList"
                :key="item.unit"
                :label="item.unit"
                :value="item.unit"
              >
              </el-option>
            </el-select>
          </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Myutils from "@/lib/utils/myutils.js";
import { formatTimestamp } from "@/lib/utils/date";
export default {
  props: ['recordsType'],
  data() {
    return {
      isLoading: false,
      totalPage: 10,
      totalNum: 100,
      isLast: false,

      curTab: '0', // el-tabs需要字符串类型
      tabBar: [
        this.$t("finance.t24"),
        this.$t("finance.t25"),
        this.$t("finance.t26"),
        this.$t("finance.t27")
      ],
      //  showDetail: false, //列表详情
      curDetailLi: -1,
      params: {
        coinId: "",
        pageNo: 1,
        pageSize: 10
      }, //获取记录参数

      coinList: [],
      realCoinList: [], //所有币种，不含全部选项
      list: [], //记录列表
      searchKeyword: '' // 搜索关键词
    };
  },
  watch: {
    recordsType(){
      this.$nextTick(()=>{
        this.tabNavbar(this.recordsType)
      });
    }
  },
  created() {
    this.getCoinlist();
    // this.getInputCoin();
  },
  mounted() {
    // 在mounted中处理tab切换，确保DOM已经准备好
    this.$nextTick(() => {
      // 根据路由参数设置默认tab
      if (this.$route.query.type) {
        const type = parseInt(this.$route.query.type);
        if (type === 2) {
          // type=2 对应提币记录 (tab index=1)
          this.curTab = '1';
          this.tabNavbar(1);
        } else if (type === 4) {
          // type=4 对应兑换记录 (tab index=3)
          this.curTab = '3'; 
          this.tabNavbar(3);
        }
      }
      // 如果通过props传递了recordsType，优先使用
      else if (this.recordsType !== undefined) {
        this.curTab = this.recordsType.toString();
        this.tabNavbar(this.recordsType);
      }
    });
  },
  methods: {
    // 格式化时间戳
    formatTimestamp(timestamp) {
      return formatTimestamp(timestamp);
    },
    initName(val){
      let _that = this;
      let name = '--'
      switch (val) {
        case "ub_bb":
          name =_that.$t("finance.t35")
          break;
        case "bb_ub":
          name = _that.$t("finance.t34")
          break;
        case "ub_fb":
          name = _that.$t("finance.t39")
          break;
        case "fb_ub":
          name = _that.$t("finance.t38")
          break;
        case "bb_fb":
          name = _that.$t("finance.t36")
          break;
        case "fb_bb":
          name = _that.$t("finance.t37")
          break;
        default:
          name = '--'
      }
      return name;
    },
    // 提币币种列表
    getInputCoin() {
      var that = this;

      that.$Server
        .post("/ucenter/web/coin/allowed", { type: 2 })
        .then(res => {
          console.log("coin/allowed", res);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            console.log("new", resData);
            resData.forEach(ele => {
              if (!ele.mainNet || ele.mainNet.length == 0) {
                ele.disabled = true;
              }
            });

            that.leftCoinList = resData;

            if (!that.$route.query.coinId) {
              that.curCoinData = resData[0];
              that.params.id = resData[0].coinId;
            } else {
              console.log("resData", resData);
              var curCoin = {};
              resData.forEach(ele => {
                if (ele.coinId == that.$route.query.coinId) {
                  console.log("yes", ele);
                  curCoin = ele;
                }
              });

              that.curCoinData = curCoin;
              that.params.id = curCoin.coinId;
            }

            that.assetParams.coin = that.curCoinData.unit;
            that.feeData = that.curCoinData.mainNet[0];

            that.getAssets();
            // that.getFee();
            that.noteParams.coinId = that.params.id;
            that.getNotes();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    back() {
      this.$router.go(-1);
    },
    // el-tabs 标签切换
    handleTabClick(tab) {
      const value = parseInt(tab.name);
      this.tabNavbar(value);
    },
    
    // tab切换
    tabNavbar(value) {
      this.curTab = value.toString(); // 确保curTab是字符串
      this.isLoading = true;
      this.params.pageNo = 1;
      this.list = [];

      if (value == 0) {
        this.getDepositRecord();
      } else if (value == 1) {
        this.getwithdrawRecord();
      } else if (value == 2) {
        this.getTransferRecord();
      } else if (value == 3) {
        this.getExchange();
      }
      this.curDetailLi = -1;
    },

    //切换币种
    tabCoin() {
      this.isLoading = true;
      this.params.pageNo = 1;
      this.list = [];
      const tabIndex = parseInt(this.curTab);
      if (tabIndex == 0) {
        this.getDepositRecord();
      } else if (tabIndex == 1) {
        this.getwithdrawRecord();
      } else if (tabIndex == 2) {
        this.getTransferRecord();
      } else if (tabIndex == 3) {
        this.getExchange();
      }
    },
    // 展开详情
    openDetail(index) {
      console.log("展开详情", index);
      if (this.curDetailLi == index) {
        this.curDetailLi = -1;
      } else {
        this.curDetailLi = index;
      }
    },
    // 获得币种列表
    getCoinlist() {
      var that = this;
      // .post("/pass/otc/coin/list")
      that.$Server
        .post("/ucenter/web/coin/allowed", { type: this.curTab + 1 })
        .then(res => {
          if (res.data.code == 0) {
            var resData =
              res && res.data && res.data.data && res.data.data
                ? res.data.data
                : [];
            that.coinList = resData;
            that.realCoinList = JSON.parse(JSON.stringify(resData));
            that.coinList.unshift({ unit: that.$t("finance.t28"), coinId: "" });

            console.log("old", that.coinList);

            that.params.coinId = this.coinList[0].unit;
            const tabIndex = parseInt(that.curTab);
            if (tabIndex == 0) {
              that.getDepositRecord();
            } else if (tabIndex == 1) {
              that.getwithdrawRecord();
            } else if (tabIndex == 2) {
              that.getTransferRecord();
            } else if (tabIndex == 3) {
              this.getExchange();
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 充币记录
    getDepositRecord() {
      var that = this;
      // this.params.coin = this.params.coinId;
      var sendParams = {};

      for (const key in this.params) {
        sendParams[key] = this.params[key];
      }

      this.coinList.forEach(ele => {
        if (ele.unit == this.params.coinId) {
          sendParams.coinId = ele.coinId;
        }
      });

      // 判断是否为全部按钮
      var isAll = true;
      that.realCoinList.forEach(ele => {
        if (
          sendParams.coinId &&
          (sendParams.coinId == ele.unit || sendParams.coinId == ele.coinId)
        ) {
          isAll = false;
        }
      });

      if (isAll) {
        sendParams.coinId = "";
      }
      //-------end--------------

      sendParams.pageNo = this.params.pageNo - 1;

      console.log("充币记录-that.params", sendParams);
      that.$Server
        .post("/ucenter/web/bill/depositRecord", sendParams)
        .then(res => {
          that.isLoading = false;
          console.log("充币记录-res", res);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.list = resData.content || [];

            that.totalPage = resData.totalPages;
            that.totalNum = resData.totalElements;
            that.isLast = resData.last;
          } else {
            console.log("冲", res);
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 提币记录
    getwithdrawRecord() {
      var that = this;

      this.coinList.forEach(ele => {
        if (ele.unit == this.params.coinId) {
          this.params.coin = ele.coinId;
          // console.log('yes---this.params.coin',this.params.coinId)
        }
      });

      var send = {};
      for (const key in this.params) {
        send[key] = this.params[key];
      }
      send.coinId = send.coin;
      // 判断是否为全部按钮
      var isAll = true;
      that.realCoinList.forEach(ele => {
        if (
          send.coinId &&
          (send.coinId == ele.unit || send.coinId == ele.coinId)
        ) {
          isAll = false;
        }
      });

      if (isAll) {
        send.coinId = "";
        send.coin = "";
      }
      //-------end--------------
      console.log(" 提币记录-send", send);
      that.$Server
        .post("/ucenter/web/withdraw/notes", send)
        .then(res => {
          that.isLoading = false;

          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            this.list = resData.content || [];

            that.totalPage = resData.totalPages;
            that.totalNum = resData.totalElements;
            that.isLast = resData.last;
          } else {
            console.log("err");
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    //划转记录
    getTransferRecord() {
      var that = this;
      this.params.coin = this.params.coinId;

      var sendParams = {};
      for (const key in this.params) {
        sendParams[key] = this.params[key];
      }

      // 判断是否为全部按钮
      var isAll = true;
      that.realCoinList.forEach(ele => {
        if (
          sendParams.coinId &&
          (sendParams.coinId == ele.unit || sendParams.coinId == ele.coinId)
        ) {
          isAll = false;
        }
      });

      if (isAll) {
        sendParams.coinId = "";
        sendParams.coin = "";
      }
      //-------end--------------
      console.log("划转记录-that.params", sendParams);
      that.$Server
        .post("/ucenter/web/asset/transfer/record", sendParams)
        .then(res => {
          that.isLoading = false;

          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            that.list = resData.content || [];

            that.totalPage = resData.totalPage;
            that.totalNum = resData.totalNum;

            that.isLast = resData.last;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    //兑换
    getExchange() {
      var that = this;
      var sendParams = {};
      sendParams.pageNo = this.params.pageNo - 1;
      sendParams.pageSize = this.params.pageSize;

      that.$Server
        .post("/ucenter/web/convert/allDetailRecord", sendParams)
        .then(res => {
          that.isLoading = false;
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            console.log("resDataresData", resData);

            that.list = resData.content;
            that.totalPage = resData.totalPages;
            that.totalNum = resData.totalElements;
            that.isLast = resData.last;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          console.log(err);
        });
    },
    // 分页
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      const tabIndex = parseInt(this.curTab);
      if (tabIndex == 0) {
        this.getDepositRecord();
      } else if (tabIndex == 1) {
        this.getwithdrawRecord();
      } else if (tabIndex == 2) {
        this.getTransferRecord();
      } else if (tabIndex == 3) {
        this.getExchange();
      }
    },
    // 处理搜索
    handleSearch() {
      console.log('搜索关键词:', this.searchKeyword);
      // 这里可以根据搜索关键词过滤数据或调用搜索接口
      if (this.searchKeyword.trim()) {
        // 重新获取数据，可以将搜索关键词作为参数传递
        this.params.pageNo = 1;
        this.list = [];
        const tabIndex = parseInt(this.curTab);
        if (tabIndex == 0) {
          this.getDepositRecord();
        } else if (tabIndex == 1) {
          this.getwithdrawRecord();
        } else if (tabIndex == 2) {
          this.getTransferRecord();
        } else if (tabIndex == 3) {
          this.getExchange();
        }
      }
    }
  }
};
</script>
<style lang="less" scoped>
.charge_page {
  box-sizing: border-box;
  // padding: 0 16px;
  padding-top: 24px;
  margin: 0 auto;
  background-color: var(--background-dark);
  min-height: calc(70vh - 120px); // 确保页面有足够高度，减去头部和底部空间
  .charge_container {
    .content_block {
      .finance_top_block {
        width: 100%;
        background: var(--background-dark);
        margin-bottom: 4px;
        .tit_row{
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        // el-tabs 黑色主题样式
        .finance-tabs {
          margin-bottom: 20px;
          
          // 自定义tabs头部样式
          .custom-tab-header {
            position: relative; // 设置相对定位作为参照
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 100%;
            border-bottom: 1px solid var(--border-color);
            
            .tab-nav-wrapper {
              display: flex;
              align-items: center;
              
              .custom-tab-item {
                color: var(--font-subtitle);
                font-size: 16px;
                font-weight: 500;
                padding: 0 20px;
                height: 40px;
                line-height: 40px;
                cursor: pointer;
                border-bottom: 2px solid transparent;
                
                &:hover {
                  color: var(--font-title);
                }
                
                &.is-active {
                  color: var(--primary-color);
                  border-bottom-color: var(--primary-color);
                }
              }
            }
          }
         
          /deep/ .el-tabs__header {
            .el-tabs__nav-wrap {
              .el-tabs__nav {
                width: 100%; // 让nav占满整个宽度
                
                .el-tabs__item {
                  color: var(--font-subtitle);
                  border-bottom: 2px solid transparent;
                  font-size: 16px;
                  font-weight: 500;
                  padding: 0 20px;
                  height: 40px;
                  line-height: 38px;
                  
                  &:hover {
                    color: var(--font-title);
                  }
                  
                  &.is-active {
                    color: var(--primary-color);
                    border-bottom-color: var(--primary-color);
                  }
                  
                }
              }
              
              &::after {
                background-color: var(--border-color);
              }
            }
          }
          
          /deep/ .el-tabs__content {
            padding-top: 0;
          }
        }
        
        // 修复tabs底部边框颜色 - 多种选择器确保兼容性
        /deep/ .el-tabs__nav-wrap::after,
        /deep/ .el-tabs__nav-wrap:after {
          background-color: var(--border-color) !important;
        }
        
        // 备选方案：直接针对finance-tabs
        &.finance-tabs {
          /deep/ .el-tabs__nav-wrap::after,
          /deep/ .el-tabs__nav-wrap:after {
            background-color: var(--border-color) !important;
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
            color: var(--font-title);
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
            height: 49px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            border-bottom: var(--border-light-gray);
            padding: 0 20px;
            .col {
              font-size: 14px;
              font-weight: 400;
              color: var(--font-hint);
              line-height: 17px;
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
            flex: 2;
            /* width: 200px; */
            /* &.exchange-col {
              width: 120px;
            } */
          }
          .six {
            flex: 2;
            text-align: right;
            /* flex: 1; */
          }
          .list {
            width: 100%;

            &.two_block {
              .li {
                box-sizing: border-box;
                border-radius: 8px;
                background: var(--background-dark);
                margin-top: 10px;
                overflow: hidden;
                max-height: 60px;
                transition: all 0.3s ease-in-out;
                &:hover {
                  background: var(--button-info-bg);
                }
                .li_top {
                  height: 60px;
                  display: flex;
                  align-items: center;
                  box-sizing: border-box;
                  padding: 0 20px;
                  div{
                    font-size: 14px;
                    font-weight: 400;
                    color: var(--font-title);
                    line-height: 17px;
                  }
                  &.noborder {
                    border-bottom: none;
                  }

                  .one_row {
                    font-size: 14px;
                    font-family: DIN-Regular, DIN;
                    font-weight: 400;
                    color: var(--font-title);
                    line-height: 17px;
                    &.six {
                      color: var(--font-primary-color);
                      cursor: pointer;
                    }
                  }
                }
                .li_bottom {
                  padding: 24px 89px 0 22px;
                  box-sizing: border-box;
                  width: 100%;
                  height: 106px;
                  border-radius: 6px;
                  position: relative;
                  .detail-panel-arrow {
                    position: absolute;
                    bottom: 24px;
                    right: 24px;
                    z-index: 1;
                    cursor: pointer;
                  }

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
                        color: var(--font-title);
                        line-height: 17px;
                      }
                      .value {
                        font-size: 14px;
                        font-weight: 400;
                        color: var(--font-title);
                        line-height: 17px;
                        span {
                          margin-left: 4px;
                        }
                      }
                    }
                  }
                }
              }
              .active-li {
                max-height: 500px;
                background-color: var(--background-tablecell-bg);
                .li_top {
                  &:hover {
                    background: unset;
                  }
                }
              }
            }
            &.one_block {
              .li {
                height: 62px;
                background: var(--background-dark);
                display: flex;
                align-items: center;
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
                  color: var(--font-title);
                  line-height: 17px;
                  &.six {
                    color: var(--font-primary-color)
                  }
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
          color: var(--font-hint);
        }
      }
      .pagination_row {
        width: 100%;
        text-align: right;
        // padding-right: 19px;
        box-sizing: border-box;
      }
    }
  }
}

// 全局样式修复 - 确保tabs底部线条颜色正确
/deep/ .el-tabs__nav-wrap::after,
/deep/ .el-tabs__nav-wrap:after {
  background: var(--border-color) !important;
  background-color: var(--border-color) !important;
}

// 绝对定位的select样式（使用原来的样式）
.absolute-select {
  /deep/ .el-select {
    .el-input {
      .el-input__inner {
        width: 240px !important;
        height: 40px !important;
        background: var(--background-input-gray) !important;
        border-radius: 20px;
        border: 1px solid var(--border-tag-gray);
        outline: none !important;
        color: var(--font-title) !important;
        font-size: 14px;
        line-height: 40px;
        padding-left: 15px;
        
        &:focus {
          border-color: var(--background-input) !important;
          box-shadow: none !important;
        }
      }
      
      .el-input__suffix {
        .el-input__suffix-inner {
          color: var(--font-title) !important;
        }
      }
    }
  }
  
  // 下拉箭头样式
  /deep/ .el-select .el-input .el-select__caret {
    color: var(--font-title) !important;
  }
}

.fa-style{
  .charge_page .charge_container .content_block .finance_top_block .right_btns .li:last-child{
    border-radius:20px 0 0 20px;
  }
  .charge_page .charge_container .content_block .finance_top_block .right_btns .li:first-child{
    border-radius: 0 20px 20px 0;
  }
}

/* 详情箭头样式 */
.detail-arrow {
  display: inline-flex;
  align-items: center;
  transition: transform 0.3s ease;
  
  img {
    width: 12px;
    height: 12px;
  }
}
</style>
