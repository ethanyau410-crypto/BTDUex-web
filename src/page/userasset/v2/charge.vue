<template>
  <div class="charge_page">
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
            <div class="text">{{ $t("charge.t1") }}</div>
          </div>
          <div class="desc_block">
            <div class="desc_left">
              <div class="first">
                <div class="step">1</div>
                <div class="text">{{ $t("charge.t2") }}</div>
              </div>
              <div class="second">
                <div class="tit">{{ $t("charge.t3") }}</div>
                <div class="select">
                  <!-- <div class="icon"></div> -->
                  <img class="icon" :src="curCoinData.icon" alt="" />
                  <el-select
                    @change="tabCoin()"
                    v-model="params.coinId"
                    filterable
                    :placeholder="$t('charge.t4')"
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
                </div>
              </div>
              <div class="three">
                <img src="@/assets/imgs/currency/tip.png" alt="" />
                <div class="right_text">
                  <div class="text_one" v-if="curMainNet.minRechargeAmount">
                    {{ $t("charge.t5") }}：
                    {{ curMainNet.minRechargeAmount | formatNumber }}
                    {{ curCoinData.unit }}
                  </div>
                  <div class="text_two">
                    {{ $t("charge.t6") }}
                  </div>
                </div>
              </div>
              <div class="four">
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
              </div>
            </div>
            <!-- 右侧步骤2 -->
            <div class="desc_right">
              <div class="first">
                <div class="step">2</div>
                <div class="text">{{ $t("charge.t11") }}</div>
              </div>
              <div class="second">
                <div class="tit">{{ $t("charge.t12") }}</div>
                <div class="select_list">
                  <div
                    class="li"
                    :class="{ active: curChargeCoin == index }"
                    v-for="(item, index) in curCoinData.mainNet"
                    :key="index"
                    @click.stop="selectChargeCoin(index)"
                  >
                    <div class="icon">
                      <div class="small_dian"></div>
                    </div>
                    <div class="text" v-if="item.mainNetId">
                      {{ item.mainNetId }}
                    </div>
                  </div>
                </div>
              </div>
              <div class="three">
                <div
                  class="tit_text"
                  v-if="curCoinData.mainNet && curCoinData.mainNet.length"
                >
                  {{ $t("charge.t13") }}
                </div>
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
                    v-if="curCoinData.mainNet && curCoinData.mainNet.length"
                  >
                    {{ curCoinData.unit }}({{
                      curCoinData.mainNet[curChargeCoin].mainNetId
                    }})
                  </div>
                  <div class="center_text">
                    {{ addressData.address }}
                  </div>

                  <!-- <img
                    class="copy"
                    src="@/assets/imgs/currency/copy.png"
                    alt=""
                    @click.stop="copy(addressData.address)"
                  /> -->
                </div>

                <div class="more_tip">
                  <img
                    class="icon"
                    src="@/assets/imgs/currency/tip.png"
                    alt=""
                  />

                  <div
                    class="text"
                    v-if="curCoinData.mainNet && curCoinData.mainNet.length"
                  >
                    {{ $t("charge.t15") }}
                    {{ curCoinData.unit }}({{
                      curCoinData.mainNet[curChargeCoin].mainNetId
                    }}) {{ $t("charge.t35") }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="charge_bottom_block">
          <div class="tit_row">
            <div class="text">{{ listTitCion }} {{ $t("charge.t16") }}</div>
            <div class="right_text" @click.stop="toChargePage()">
              {{ $t("charge.t17") }}
            </div>
          </div>
          <div class="list_container">
            <div class="list_tit_row">
              <div class="col one">{{ $t("charge.t18") }}</div>
              <div class="col two">{{ $t("charge.t3") }}</div>
              <div class="col three">{{ $t("charge.t19") }}</div>
              <div class="col four">{{ $t("charge.t20") }}</div>
              <div class="col five">{{ $t("charge.t21") }}</div>
              <div class="col six">{{ $t("charge.t22") }}</div>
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

                  <div class="col six one_row" @click.stop="openDetail(index)">
                    {{ $t("charge.t26") }}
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
              :text="$t('finance.t22') + $t('charge.t16')"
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
import { formatTimestamp } from "@/lib/utils/date";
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
      list: [] //记录列表
    };
  },
  created() {
    this.getOutCoin();
  },
  methods: {
    formatTimestamp(timestamp) {
      return formatTimestamp(timestamp);
    },
    toChargePage() {
      this.$router.push("/finance");
    },
    // 底部对应币种-充币记录
    getDepositRecord() {
      var that = this;
      var sendParams = {
        pageNo: 0,
        pageSize: 10,
        coinId: that.params.coinId
      };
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
        })
        .catch(err => {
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
      if (this.curChargeCoin == value) {
        // 已是当前链地址
        return;
      }
      this.curChargeCoin = value;
      this.curMainNet = this.curCoinData.mainNet[value] || {};
      this.addressData.address = "";
      this.getDepositAddress();
    },
    copy(value) {
      const copyMsg = Myutils.h5Copy(value);
      this.$message({
        type: copyMsg == 1 ? "success" : "error",
        message: copyMsg == 1 ? this.$t("charge.t31") : this.$t("charge.t32")
      });
    },
    // 切换左侧币种
    tabCoin() {
      this.leftCoinList.forEach(ele => {
        if (ele.coinId == this.params.coinId) {
          this.curCoinData = ele;
          this.listTitCion = ele.unit;
          this.curMainNet = this.curCoinData.mainNet[0] || {};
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
      that.$Server
        .post("/ucenter/web/wallet/getDepositAddress", this.params)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];

            that.addressData = resData;
          } else {
            that.$message.error(res.data.message);
            console.log(' // 获取地址详情：',res.data)
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    }
  }
};
</script>
<style lang="less" scoped>
.charge_page {
  padding: 70px 0 76px;
  box-sizing: border-box;
  background-color: #eef7fe;
  .charge_container {
    width: 1200px;
    margin: 0 auto;
    .content_block {
      padding: 20px 20px 60px;
      box-sizing: border-box;
      width: 100%;
      background: #dff0fe;
      border-radius: 9px;
      .charge_top_block {
        margin-bottom: 20px;
        width: 100%;
        background: #ffffff;
        border-radius: 9px;
        overflow: hidden;
        .tit_row {
          display: flex;
          align-items: center;
          padding: 0 24px;
          box-sizing: border-box;
          width: 100%;
          height: 60px;
          background: #6883e3;
          border-radius: 9px 9px 0px 0px;
          // img {
          //   margin-right: 20px;
          //   width: 24px;
          //   height: 24px;
          // }
          .back_btn {
            margin-right: 20px;
            width: 24px;
            height: 24px;
            background-color: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            .iconfont_back {
              margin-right: 1px;
              color: #6883e3;
              font-weight: bold;
            }
          }
          .text {
            font-size: 20px;

            font-weight: 500;
            color: #fff;
          }
        }
        .desc_block {
          width: 100%;
          //   height: 520px;
          display: flex;
          // align-items: center;
          .desc_left {
            padding: 42px 68px;
            box-sizing: border-box;
            width: 470px;
            height: 100%;
            .first {
              display: flex;
              align-items: center;
              .step {
                margin-right: 18px;
                width: 24px;
                height: 24px;
                line-height: 24px;
                text-align: center;
                border-radius: 50%;
                background: #2973fb;
                font-size: 16px;

                font-weight: 500;
                color: #ffffff;
              }
              .text {
                font-size: 16px;

                font-weight: 500;
                color: #333333;
              }
            }
            .second {
              margin-top: 12px;
              .tit {
                margin-bottom: 10px;
                font-size: 14px;

                font-weight: 500;
                color: #999999;
              }
              .select {
                display: flex;
                align-items: center;
                width: 334px;
                height: 56px;
                border-radius: 6px;
                border: 1px solid #e0e0e0;
                .icon {
                  margin-left: 10px;
                  width: 28px;
                  height: 28px;
                  border-radius: 50%;
                  // background-color: #f9934a;
                }
                .el-select {
                  flex: 1;
                  .el-input {
                    input {
                      height: 54px;
                      border: none;
                      outline: none;
                    }
                    .el-select__caret {
                      color: #2973fb;
                      font-weight: bold;
                      font-size: 16px;
                    }
                  }
                }
              }
            }
            .three {
              margin-top: 18px;
              padding: 10px 14px;
              box-sizing: border-box;
              width: 100%;
              min-height: 62px;
              background: #fff7ec;
              border-radius: 6px;
              display: flex;
              img {
                margin-right: 12px;
                width: 20px;
                height: 20px;
              }
              .right_text {
                .text_one {
                  margin-bottom: 6px;
                }

                font-size: 14px;

                font-weight: 500;
                color: #666666;
              }
            }
            .four {
              margin-top: 25px;
              width: 100%;
              .li {
                margin-bottom: 10px;
                width: 100%;
                line-height: 20px;
                display: flex;
                .dian {
                  margin-top: 8px;
                  margin-right: 8px;
                  width: 4px;
                  height: 4px;
                  border-radius: 50%;
                  background: #f19d30;
                }
                .text {
                  flex: 1;
                  font-size: 12px;

                  font-weight: 500;
                  color: #999999;
                }
              }
            }
          }
          .desc_right {
            padding: 42px 68px 42px 0;
            box-sizing: border-box;
            flex: 1;
            height: 100%;
            .first {
              display: flex;
              align-items: center;
              .step {
                margin-right: 18px;
                width: 24px;
                height: 24px;
                line-height: 24px;
                text-align: center;
                border-radius: 50%;
                background: #2973fb;
                font-size: 16px;

                font-weight: 500;
                color: #ffffff;
              }
              .text {
                font-size: 16px;

                font-weight: 500;
                color: #333333;
              }
            }
            .second {
              margin-top: 12px;
              .tit {
                margin-bottom: 10px;
                font-size: 14px;

                font-weight: 500;
                color: #999999;
              }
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
                  border: 1px solid #e0e0e0;
                  cursor: pointer;
                  &.active {
                    border-color: #2973fb;
                    .icon {
                      border-color: #2973fb;
                      .small_dian {
                        background: #2973fb;
                      }
                    }
                  }
                  .icon {
                    margin-right: 18px;
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    border: 2px solid #e0e0e0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    .small_dian {
                      width: 12px;
                      height: 12px;
                      background: #fff;
                      border-radius: 6px;
                    }
                  }
                  .text {
                    flex: 1;
                    font-size: 16px;

                    font-weight: 500;
                    color: #333333;
                  }
                }
              }
            }
            .three {
              padding: 18px 76px;
              box-sizing: border-box;
              width: 100%;
              //   height: 232px;
              border-radius: 6px;
              border: 1px solid #e0e0e0;
              display: flex;
              flex-direction: column;
              //   justify-content: center;
              //   align-items: center;
              .tit_text {
                width: 100%;
                text-align: center;
                font-size: 16px;

                font-weight: 500;
                color: #333333;
              }
              .qr_box {
                width: 100%;

                .qr-box {
                  padding: 10px;
                  box-sizing: border-box;
                  display: flex;
                  justify-content: center;
                  img {
                    width: 122px;
                    height: 122px;
                  }
                }
              }
              .tip_text {
                display: flex;
                align-items: center;
                font-size: 14px;

                font-weight: 500;
                color: #333333;
                .center_text {
                  margin: 0 16px;
                }
                .left_text {
                  color: #2973fb;
                }
                .copy {
                  width: 20px;
                  height: 20px;
                  cursor: pointer;
                }
              }
              .more_addr {
                margin-top: 10px;
                display: flex;
                align-items: center;
                .name {
                  margin-right: 54px;
                  font-size: 14px;

                  font-weight: 500;
                  color: #333333;
                }
                .value {
                  display: flex;
                  align-items: center;
                  .value_text {
                    margin-right: 14px;
                    font-size: 14px;

                    font-weight: 500;
                    color: #333333;
                  }
                  .copy {
                    width: 20px;
                    height: 20px;
                  }
                }
              }
              .more_tip {
                margin-top: 24px;
                display: flex;
                .icon {
                  margin-top: 4px;
                  margin-right: 14px;
                  width: 18px;
                  height: 18px;
                }
                .text {
                  font-size: 14px;
                  line-height: 20px;

                  font-weight: 500;
                  color: #999999;
                }
              }
            }
          }
        }
      }
      .charge_bottom_block {
        width: 100%;
        // height: 310px;
        background: #ffffff;
        border-radius: 9px;
        .tit_row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          box-sizing: border-box;
          width: 100%;
          height: 60px;
          background: #6883e3;
          border-radius: 9px 9px 0px 0px;

          .text {
            font-size: 20px;

            font-weight: 500;
            color: #fff;
          }
          .right_text {
            font-size: 18px;

            font-weight: 500;
            color: #fff;
            cursor: pointer;
            &:hover {
              text-decoration: underline;
            }
          }
        }
        .list_container {
          padding: 26px 24px;
          box-sizing: border-box;
          width: 100%;
          .list_tit_row {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            .col {
              font-size: 14px;

              font-weight: 500;
              color: #999999;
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
            .li {
              border-bottom: 1px solid #e0e0e0;
              box-sizing: border-box;
              &.noborder {
                border-bottom: none;
              }
              .li_top {
                width: 100%;
                height: 60px;
                background: #ffffff;
                display: flex;
                align-items: center;
              }
              .li_bottom {
                padding: 24px 89px 24px 22px;
                box-sizing: border-box;
                background-color: #e7eeff;
                border-radius: 6px;
                width: 100%;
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
                      color: #666666;
                    }
                    .desc {
                      font-size: 14px;

                      font-weight: 500;
                      color: #333333;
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
                    color: #666666;
                  }
                  .desc {
                    font-size: 14px;

                    font-weight: 500;
                    color: #333333;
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
                font-size: 16px;

                font-weight: 500;
                color: #666666;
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
            color: #999999;
          }
        }
      }
    }
  }
}
</style>
