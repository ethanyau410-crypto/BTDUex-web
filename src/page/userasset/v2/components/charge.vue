<template>
  <div class="charge_page_content">
    <div class="charge_container">
      <div class="content_block">
        <div class="charge_top_block">
          <vue-element-loading
            :active="this.$store.state.user.vueElementLoading"
            spinner="bar-fade-scale"
            color="#07F0FF"
            size="64"
            :is-full-screen="true"
          />
          <div class="tit_row">
            <div @click.stop="back()" class="back_btn">
              <div class="iconfont_back iconfont icon-arrow-left-bold"></div>
            </div>
            <div class="text">{{ $t("finance.t9") }}</div>
          </div>
          <div class="charge-content">
            <div class="steps-list">
              <el-steps direction="vertical" :active="3">
                <el-step :title="$t('charge.t36')">
                  <template slot="description">
                    <el-select
                      @change="tabCoin"
                      v-model="params.coinId"
                      filterable
                      :placeholder="$t('charge.t4')"
                      :disabled="isSelect"
                    >
                      <el-option
                        v-for="item in leftCoinList"
                        :key="item.coinId"
                        :label="item.unit"
                        :value="item.coinId"
                        :disabled="!item.mainNet || !item.mainNet.length"
                      >
                      </el-option>
                    </el-select>
                  </template>
                </el-step>
                <el-step :title="$t('charge.t38')">
                  <template slot="description">
                    <el-select
                      @change="selectChargeCoin"
                      v-model="curChargeCoin"
                      filterable
                      :placeholder="$t('charge.t4')"
                      :disabled="isSelect"
                    >
                      <el-option
                        v-for="(item, index) in curCoinData.mainNet"
                        :key="item.mainNetId"
                        :label="item.mainNetId"
                        :value="index"
                      >
                      </el-option>
                    </el-select>

                    <!-- 最小充值金额和合约地址信息 -->
                    <div class="charge-info-wrapper">
                      <div class="min-charge-info-section">
                      
                      <div class="min-charge-amount horizontal">
                          <div class="min-charge-amount-title">
                            {{ $t('pageContent.userasset.charge.minChargeAmountLabel') }}
                          </div>
                        <div class="min-charge-amount-value">
                          <span class="min-charge-text">>{{ `${minChargeAmount}${curCoinData.unit}` }}</span>
                        </div>
                      </div>
                      
                      <div class="min-charge-amount">
                          <div class="min-charge-amount-title">
                            {{ $t('pageContent.userasset.charge.contractAddress') }}
                          </div>
                            <div class="min-charge-amount-value">
                              <div class="contract-address-input-group">
                                <el-input 
                                  :value="getContractAddress()" 
                                  readonly 
                                  class="contract-address-input"
                                  :placeholder="$t('pageContent.userasset.charge.contractAddress')"
                                >
                                  <template slot="suffix">
                                    <div class="copy-btn" @click.stop="copy(getContractAddress())" :title="$t('pageContent.userasset.charge.copyContractAddress')">
                                      <img src="@/assets/Refactor/currency/Copy.png" alt="复制" class="copy-icon">
                                    </div>
                                  </template>
                                </el-input>
                              </div>
                            </div>
                      </div>
                      </div>
                    </div>
                  </template>
                </el-step>
                <el-step :title="$t('charge.t39')">
                  <template slot="description">
                    <div class="memoTag" v-if="addressData.memoTag">
                      <span>Tag/Memo</span>
                      <el-input v-model="addressData.memoTag" disabled placeholder="Tag/Memo"></el-input>
                    </div>
                    <div class="address-all">
                      <div
                        class="qr_box"
                        v-if="curCoinData.mainNet && curCoinData.mainNet.length"
                      >
                        <div class="qr-box">
                          <vue-qr
                            v-if="addressData.address"
                            :text="addressData.address"
                            :margin="0"
                          ></vue-qr>
                        </div>
                      </div>
                      <div
                        class="tip_text"
                        v-if="curCoinData.mainNet && curCoinData.mainNet.length"
                      >
                        <div
                          class="left_text"
                          v-if="
                            curCoinData.mainNet && curCoinData.mainNet.length
                          "
                        >
                          {{$t('charge.t39')}}
                          {{ curCoinData.unit }}({{
                            curCoinData.mainNet[curChargeCoin].mainNetId
                          }})：
                        </div>
                        <div class="address-copy">
                          <div class="center_text">
                            {{ addressData.address }}
                          </div>
                          <!-- <img
                            class="copy"
                            src="@/assets/Refactor/currency/Copy.png"
                            alt=""
                            @click.stop="copy(addressData.address)"
                          /> -->
                        </div>
                      </div>
                    </div>
                  </template>
                </el-step>
              </el-steps>
              
            </div>
            <div class="tips-all">
              <div class="tips-text">
                <div class="tips-title">
                  {{$t('charge.t37')}}：
                </div>
                <ul>
                  <div class="li">
                    <div class="dian"></div>
                     <div class="text">
                       {{ $t('pageContent.userasset.charge.contractWarning') }}
                     </div>
                  </div>
                  <div class="li">
                    <div class="dian"></div>
                    <div class="text">
                      {{ $t("charge.t7") }}{{ curMainNet.mainNetId }}_{{
                        curCoinData.unit
                      }}
                      {{ $t("charge.t33") }}
                    </div>
                  </div>

                  <div class="li">
                    <div class="dian"></div>
                    <div class="text">
                      {{ $t("charge.t8") }}
                    </div>
                  </div>

                  <div class="li">
                    <div class="dian"></div>
                    <div class="text">
                      {{ $t("charge.t9") }}
                    </div>
                  </div>

                  <div class="li">
                    <div class="dian"></div>
                    <div class="text">
                      {{ $t("charge.t10") }}
                    </div>
                  </div>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        
        
        <div class="charge_bottom_block">
          <div class="tit_row">
            <div class="text">{{ listTitCion }} {{ $t("charge.t16") }}</div>
            <div class="right_text" @click.stop="toChargePage()">
              {{ $t("home.more") }}
              <i class="iconfont-new icon-Arrow-Next-1"></i>
            </div>
          </div>
          <div class="list_container">
            <div class="list_tit_row">
              <div class="col one">{{ $t("charge.t18") }}</div>
              <div class="col two">{{ $t("charge.t3") }}</div>
              <div class="col three">{{ $t("charge.t19") }}</div>
              <div class="col four">{{ $t("charge.t20") }}</div>
              <div class="col five">{{ $t("charge.t21") }}</div>
            </div>
            <div class="list" v-if="list.length">
              <div
                class="li"
                :class="{ noborder: curDetailLi == index }"
                v-for="(item, index) in list"
                :key="index"
              >
                <div class="li_top">
                  <div class="col one one_row">
                    {{ formatTimestamp(item.createTimestamp) }}
                  </div>

                  <div class="col two one_row">
                    {{ item.unit }}
                  </div>

                  <div class="col three one_row">
                    {{ $t("charge.t23") }}
                  </div>

                  <div class="col four one_row">
                    {{ item.amount | formatNumber }}
                  </div>

                  <div class="col five one_row">
                    <span v-if="!item.status">{{ $t("charge.t24") }}</span>
                    <span v-if="item.status">{{ $t("charge.t25") }}</span>
                  </div>
                </div>
                <div class="li_bottom" v-if="curDetailLi == index">
                  <div class="first_row">
                    <div class="left">
                      <div class="tit">{{ $t("charge.t27") }}</div>
                      <div class="desc">{{ item.txid }}</div>
                    </div>
                    <div class="right">
                      <div class="tit">{{ $t("charge.t28") }}</div>
                      <div class="desc">{{ formatTimestamp(item.createTimestamp) }}</div>
                    </div>
                  </div>
                  <div class="second_row">
                    <div class="tit">{{ $t("charge.t29") }}</div>
                    <div
                      class="desc"
                      v-if="curCoinData.mainNet && curCoinData.mainNet.length"
                    >
                      {{ item.unit }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <listNone
              v-if="!list.length && !isLoading"
              :text="$t('pageContent.finance.noData')"
            />
            <div class="list_tip">* {{ $t("charge.t30") }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import vueQr from "vue-qr";

import Myutils from "@/lib/utils/myutils.js";
import VueElementLoading from "vue-element-loading";
import { formatTimestamp as utilFormatTimestamp } from "@/lib/utils/date";

export default {
  components: {
    vueQr,
    VueElementLoading
  },
  data() {
    return {
      curDetailLi: -1, //当前展开的li标签
      params: {
        coinId: "",
        type: ""
      },
      isLoading: true,
      isSelect: false,
      listTitCion: "", //列表币种名称

      listParams: {
        coinId: 1,
        pageNo: 1,
        pageSize: 10
      },
      leftCoinList: [],
      curCoinData: [], //当前币种信息,含trc20列表
      curMainNet: {},

      curChargeCoin: 0,
      addressData: {}, //地址信息
      list: [], //记录列表
      minChargeAmount: null, //最小充值金额
      chargeAmountParams: {
        amount: '' //充值金额
      }
    };
  },
  created() {
    this.getOutCoin();
  },
  methods: {
    // 将导入的时间格式化函数映射到组件实例
    formatTimestamp(timestamp) {
      return utilFormatTimestamp(timestamp);
    },
    
    toChargePage() {
      // 从当前URL中提取语言参数
      const currentPath = window.location.pathname;
      const langMatch = currentPath.match(/^\/([a-z]{2}-[a-z]{2})\//);
      
      if (!langMatch) {
        // console.error('无法获取语言参数');
        return;
      }
      
      const currentLang = langMatch[1];
      this.$router.push(`/${currentLang}/finance?type=0`);
    },
    // 底部对应币种-充币记录    
    getDepositRecord() {
      var that = this;
      var sendParams = {
        pageNo: 0,
        pageSize: 10,
        coinId: that.params.coinId
      };
      that.isSelect = true;
      that.$Server
        .post("/ucenter/web/bill/depositRecord", sendParams)
        .then(res => {
          that.isLoading = false;
          if (res.data.code == 0) {
            var resData =
              res && res.data && res.data.data && res.data.data.content
                ? res.data.data.content
                : [];

            that.list = resData;
          } else {
            that.$message.error(res.data.message);
          }
          that.isSelect = false;
        })
        .catch(err => {
          that.isSelect = false;
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 展开详情
    openDetail(index) {
      if (this.curDetailLi == index) {
        this.curDetailLi = -1;
      } else {
        this.curDetailLi = index;
      }
    },
    back() {
      this.$router.go(-1);
    },
    // 选择链地址
    selectChargeCoin(value) {
      // if (this.curChargeCoin == value) {
      //   // 已是当前链地址
      //   return;
      // }
      this.curChargeCoin = value;
      this.curMainNet = this.curCoinData.mainNet[value] || {};
      // 更新最小充值金额
      this.setMinChargeAmount();
      this.addressData.address = "";
      this.getDepositAddress();
    },
    async copy(value) {
      try {
        const copyMsg = await Myutils.h5Copy(value);
        this.$message({
          type: copyMsg == 1 ? "success" : "error",
          message: copyMsg == 1 ? this.$t("charge.t31") : this.$t("charge.t32")
        });
      } catch (error) {
        console.error('复制失败:', error);
        this.$message({
          type: "error",
          message: this.$t("charge.t32")
        });
      }
    },
    // 切换左侧币种
    tabCoin() {
      this.leftCoinList.forEach(ele => {
        if (ele.coinId == this.params.coinId) {
          this.curCoinData = ele;
          console.log("=================this.curCoinData:", this.curCoinData);
          this.listTitCion = ele.unit;
          this.curMainNet = this.curCoinData.mainNet[0] || {};
          // 设置最小充值金额
          this.setMinChargeAmount();
        }
      });
      this.curChargeCoin = 0;
      this.addressData.address = "";
      this.getDepositRecord();
      this.getDepositAddress();
    },
    // 左充币币种列表
    getOutCoin() {
      var that = this;
      that.$store.commit("user/updateLoading", true);
      that.$Server
        .post("/ucenter/web/coin/allowed", { type: 1 })
        .then(res => {
          that.$store.commit("user/updateLoading", false);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];

            that.leftCoinList = resData;
            //添加暂停充币文本
            that.leftCoinList.forEach(ele => {
              if (!ele.mainNet || !ele.mainNet.length) {
                ele.unit += " (" + this.$t("charge.t34") + ")";
              }
            });
            //非币种页跳转过来
            if (!that.$route.query.coinId) {
              var isSelect = false;
              for (let i = 0; i < that.leftCoinList.length; i += 1) {
                if (
                  !isSelect &&
                  that.leftCoinList[i].mainNet &&
                  that.leftCoinList[i].mainNet.length
                ) {
                  isSelect = true;
                  that.params.coinId = that.leftCoinList[i].coinId;
                  that.listTitCion = that.leftCoinList[i].unit;
                  that.curCoinData = that.leftCoinList[i];
                  // break; //跳出循环, [1, 2, 3]
                }
              }
            } else {
              var curCoin = {};
              resData.forEach(ele => {
                if (ele.coinId == that.$route.query.coinId) {
                  curCoin = ele;
                }
              });
              that.params.coinId = curCoin.coinId;
              that.listTitCion = curCoin.unit;
              that.curCoinData = curCoin;
            }

            if (that.curCoinData.mainNet && that.curCoinData.mainNet.length) {
              that.curMainNet = that.curCoinData.mainNet[0] || {};
              console.log(" that.curMainNet", that.curMainNet);
            }
            // 设置最小充值金额
            that.setMinChargeAmount();
            that.getDepositAddress();
            that.getDepositRecord();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 充值金额输入处理
    inputChargeAmount() {
      // 可以在这里添加金额验证逻辑
      const amount = parseFloat(this.chargeAmountParams.amount);
      if (amount && this.minChargeAmount && amount < this.minChargeAmount) {
        // 可以显示警告提示
        console.log('充值金额低于最小金额');
      }
    },
    
    // 设置最小充值金额
    setMinChargeAmount() {
      // 尝试从当前网络配置中获取最小充值金额
      if (this.curMainNet && this.curMainNet.minRechargeAmount) {
        this.minChargeAmount = this.curMainNet.minRechargeAmount;
      } else if (this.curCoinData && this.curCoinData.minRechargeAmount) {
        // 或者从币种数据中获取
        this.minChargeAmount = this.curCoinData.minRechargeAmount;
      } else if (this.curCoinData && this.curCoinData.mainNet && this.curCoinData.mainNet[this.curChargeCoin]) {
        // 或者从当前选择的网络中获取
        const currentNetwork = this.curCoinData.mainNet[this.curChargeCoin];
        this.minChargeAmount = currentNetwork.minRechargeAmount || currentNetwork.minAmount;
      } else {
        // 默认值，可以根据币种设置
        this.minChargeAmount = this.curCoinData && this.curCoinData.unit === 'USDT' ? 5 : 0.001;
      }
    },
    
    // 获取合约地址
    getContractAddress() {
      return (this.curMainNet && this.curMainNet.contractAddress) || '';
    },
    
    // 获取地址详情
    getDepositAddress() {
      var that = this;
      if (this.curCoinData.mainNet && this.curCoinData.mainNet.length) {
        this.params.type = this.curCoinData.mainNet[
          this.curChargeCoin
        ].mainNetId;
      } else {
        return;
      }
      that.isSelect = true;
      that.$Server
        .post("/ucenter/web/wallet/getDepositAddress", this.params)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];

            that.addressData = resData;
          } else {
            that.$message.error(res.data.message);
          }
          that.isSelect = false;
        })
        .catch(err => {
          that.isSelect = false;
          // that.$message.error(that.$t("http.t1"));
        });
    }
  }
};
</script>
<style lang="less" scoped>
/deep/ .el-step__title.is-finish {
  height: 19px;
  
  font-size: 16px;
  color: var(--font-title);
  line-height: 19px;
  font-style: normal;
  font-weight: 500;
}

/deep/ .el-step__main {
  margin-bottom: 30px;
}

/deep/ .el-step__description {
  margin-top: 10px;
  padding-right: 0;
}

/deep/ .el-select {
  width: 100%;
}
/deep/ .el-input--suffix .el-input__inner{
  background-color: var(--background-dark) !important;
  border:solid 1px var(--border-color) !important;
  color: var(--font-white) !important;
}

/deep/ .el-step__head.is-finish {
  color: var(--font-primary-color);
  border-color: var(---border-grey);
}

/deep/ .el-step__head.is-finish, /deep/ .el-step__head.is-process {
  color: var(--font-primary-color);
  border-color: var(--border-primary-color);
  .el-step__line {
    background-color: var(--border-primary-color);
  }
}
/deep/ .el-step.is-vertical .el-step__title {
  color: var(--text-primary-color);
}

/deep/ .el-step__icon {
  color: var(--font-black);
  border-color: var(--background-primary-color);
  background: var(--background-primary-color);
}

.charge_page_content {
  box-sizing: border-box;
  background-color: var(--background-dark);

  .charge-content {
    display: inline-flex;

    .steps-list {
      flex: 1;
      min-width: 480px;

      .select_list {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        width: 100%;

        .li {
          margin-bottom: 15px;
          padding: 0 18px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          width: 304px;
          height: 50px;
          border-radius: 6px;
          border: 1px solid var(--border-grey);
          cursor: pointer;

          &.active {
            border-color: var(--border-primary-color);

            .icon {
              border-color: var(--border-primary-color);

              .small_dian {
                background: var(--background-primary-color);
              }
            }
          }

          .icon {
            margin-right: 18px;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            border: 2px solid var(--border-greyr);
            display: flex;
            align-items: center;
            justify-content: center;

            .small_dian {
              width: 12px;
              height: 12px;
              background: var(--background-color);
              border-radius: 6px;
            }
          }

          .text {
            flex: 1;
            font-size: 16px;

            font-weight: 500;
            color: var(--font-content);
          }
        }
      }

      .address-all {
        width: 480px;
        height: 120px;
        border-radius: 6px;
        border: 1px solid var(--border-grey);
        display: inline-flex;

        .qr_box {
          width: 80px;
          height: 80px;
          margin: 20px;

          img {
            width: 100%;
          }
        }

        .left_text {
          margin-top: 40px;
          color: var(--font-subtitle);
        }

        .address-copy {
          display: inline-flex;

          .center_text {
            height: 17px;
            
            font-size: 14px;
            color: var(--font-title);
            line-height: 17px;
            font-style: normal;
          }

          .copy {
            width: 17px;
            height: 17px;
          }
        }
      }
    }

    .tips-all {
      flex: 1;
      padding-left: 150px;

      .tips-text {
        width: 460px;
        border-radius: 8px;
        border: 1px solid var(--border-grey);
        padding: 20px;

        .tips-title {
          height: 17px;
          
          font-size: 14px;
          color: var(--font-title);
          line-height: 17px;
          font-style: normal;
        }

        ul {
          margin-top: 15px;
          
          font-size: 12px;
          color: var(--font-lang);
          line-height: 18px;
          font-style: normal;
        }

        .li {
          margin-bottom: 7px;
          width: 100%;
          line-height: 20px;
          display: flex;

          .dian {
            margin-top: 8px;
            margin-right: 8px;
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background: var(--font-subtitle);
          }
        }
      }
    }
  }

  .charge_container {
    width: 1200px;
    margin: 0 auto;

    .content_block {
      box-sizing: border-box;
      width: 100%;
      border-radius: 9px;

      .charge_top_block {
        margin-bottom: 20px;
        width: 100%;
        border-radius: 9px;
        overflow: hidden;

        .tit_row {
          display: flex;
          align-items: center;
          box-sizing: border-box;
          width: 100%;
          height: 60px;
          border-radius: 9px 9px 0px 0px;

          .back_btn {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;

            .iconfont_back {
              margin-right: 1px;
              color: var(--text-primary-color);
              font-weight: bold;
            }
          }

          .text {
            font-size: 20px;

            font-weight: 500;
            color: var(--font-title);
          }
        }
      }

      .charge_bottom_block {
        width: 100%;
        // height: 310px;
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
          border-radius: 9px 9px 0px 0px;

          .text {
            font-size: 20px;

            font-weight: 500;
            color: var(--font-title);
          }

          .right_text {
            display: flex;
            align-items: center;
            font-weight: 500;
            font-size: 14px;
            color: var(--font-lang);
            cursor: pointer;
          }
        }

        .list_container {
          padding: 26px 24px;
          box-sizing: border-box;
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 10px;

          .list_tit_row {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 20px;
            .col {
              font-size: 14px;

              font-weight: 500;
              color: var(--font-neutral);

              &.one {
                width: 242px;
              }

              &.two {
                width: 168px;
              }

              &.three {
                width: 166px;
              }

              &.four {
                width: 268px;
              }

              &.five {
                width: 220px;
              }

              &.six {
                text-align: right;
                flex: 1;
              }
            }
          }

          .list {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 10px;
            .li {
              // border-bottom: 1px solid var(--border-color);
              box-sizing: border-box;
              border-radius: 8px;
              background: var(--background-dark);
              &:hover{
                background: var(--background-tablecell-bg);
              }
              &.noborder {
                border-bottom: none;
              }

              .li_top {
                width: 100%;
                height: 60px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 0 20px;
              }

              .li_bottom {
                padding: 24px 89px 24px 22px;
                box-sizing: border-box;
                background-color: var(--background-light-blue);
                border-radius: 6px;
                width: 100%;
                padding: 0 20px;

                .first_row {
                  margin-bottom: 24px;
                  display: flex;
                  align-items: center;
                  justify-content: space-between;

                  .left,
                  .right {
                    display: flex;
                    align-items: center;

                    .tit {
                      margin-right: 28px;
                      font-size: 14px;

                      font-weight: 500;
                      color: var(--font-dark-gray);
                    }

                    .desc {
                      font-size: 14px;

                      font-weight: 500;
                      color: var(--font-content);
                    }
                  }
                }

                .second_row {
                  display: flex;
                  align-items: center;

                  .tit {
                    margin-right: 70px;
                    font-size: 14px;

                    font-weight: 500;
                    color: var(--font-dark-gray);
                  }

                  .desc {
                    font-size: 14px;

                    font-weight: 500;
                    color: var(--font-content);
                  }
                }
              }

              .one {
                width: 242px;
              }

              .two {
                width: 168px;
              }

              .three {
                width: 166px;
              }

              .four {
                width: 268px;
              }

              .five {
                width: 220px;
              }

              .six {
                text-align: right;
                flex: 1;
              }

              .one_row {
                font-size: 14px;

                font-weight: 500;
                color: var(--font-white);

                &.six {
                  color:var(--font-primary-color);
                  cursor: pointer;
                }
              }
            }
          }

          .list_tip {
            margin-top: 62px;
            font-size: 14px;

            font-weight: 500;
            color: var(--font-neutral);
          }
        }
      }
    }
  }
}
.memoTag{
  margin: 10px 0;
  margin-bottom: 15px;
  span{
    font-size: 14px;
    color: var(--font-title);
  }

  .el-input{
    width: 100%;
    margin-top: 4px;
  }
}

// 充值信息区域包装器
.charge-info-wrapper {
  display: flex;
  justify-content: flex-start;
  width: 100%;
}

// 最小充值金额和合约地址信息样式
.min-charge-info-section {
  width: 100%;
  background: var(--background-dark);
  border-radius: 9px;
  padding: 20px 0;
  margin-bottom: 20px;
  margin-right: auto;
  
  .charge-amount-input {
    // padding: 12px 0;
    // border-bottom: 1px solid var(--border-light);
    
    .charge-amount-title {
      font-size: 14px;
      color: var(--font-subtitle);
      font-weight: 400;
      margin-bottom: 8px;
    }
    
    .charge-amount-input-wrapper {
      margin-right: 12px;
      
      input {
        width: 100%;
        height: 25px;
        padding: 6px 5px;
        border: 1px solid var(--border-grey);
        border-radius: 4px;
        background: var(--background-light);
        color: var(--font-title);
        font-size: 14px;
        
        &::placeholder {
          color: var(--font-placeholder);
          font-size: 12px;
        }
        
        &:focus {
          outline: none;
          border-color: var(--primary-color);
        }
      }
    }
  }
  
  .min-charge-amount {
    display: flex;
    flex-direction: column;
    padding: 12px 0;
    // border-bottom: 1px solid var(--border-light);
    
    &:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
    
    // 水平布局的特殊样式（用于最小充值金额）
    &.horizontal {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      
      .min-charge-amount-title {
        margin-bottom: 0;
        margin-right: 20px;
        flex-shrink: 0;
      }
      
      .min-charge-amount-value {
        justify-content: flex-end;
      }
    }
    
    .min-charge-amount-title {
      font-size: 14px;
      color: var(--font-subtitle);
      font-weight: 400;
      margin-bottom: 8px;
    }
    
    .min-charge-amount-value {
      font-size: 14px;
      color: var(--font-title);
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      
      
      .contract-address-input-group {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
        
        .contract-address-input {
          flex: 1;
          
          /deep/ .el-input__inner {
            font-family: 'Courier New', monospace;
            font-size: 14px;
            background-color: var(--background-dark);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            color: var(--font-title);
            cursor: text;
            user-select: all;
            padding: 12px 50px 12px 16px; // 右侧留出空间给复制按钮
            height: 44px;
            line-height: 20px;
            
            &:focus {
              border-color: var(--primary-color);
              box-shadow: 0 0 0 2px rgba(42, 230, 152, 0.1);
            }
            
            &[readonly] {
              cursor: text;
              background-color: var(--background-dark);
              color: var(--font-title);
            }
            
            &:hover {
              border-color: var(--border-hover);
            }
          }
          
          /deep/ .el-input__suffix {
            right: 12px;
            top: 50%;
            transform: translateY(-50%);
            
            .el-input__suffix-inner {
              display: flex;
              align-items: center;
              height: 100%;
            }
          }
          
          .copy-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            padding: 4px;
            border-radius: 4px;
            transition: all 0.2s ease;
            
            &:hover {
              background-color: var(--background-hover);
            }
            
            .copy-icon {
              width: 16px;
              height: 16px;
              opacity: 0.6;
              
              &:hover {
                opacity: 1;
              }
            }
          }
        }
      }
    }
  }
}
</style>
