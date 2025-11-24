<template>
  <div class="exchange_page">
    <div class="charge_container">
      <div class="content_block">
        <div class="withdrawal_top_block">
          <div class="tit_row">
            <div @click.stop="back()" class="back_btn">
              <div class="iconfont_back iconfont icon-arrow-left-bold"></div>
            </div>
            <div class="text">{{ $t("exchange.t11") }}</div>
          </div>
          <div class="desc_block">
            <div class="desc_left">
              <div class="selectCurrency">
                <div class="first">
                  <!-- <div class="step">1</div> -->
                  <div class="text">{{ $t("exchange.t2") }}</div>
                </div>
                <div class="second">
                  <!-- <div class="tit">{{ $t("withdrawal.t3") }}</div> -->
                  <div class="withdrawal_select">
                    <!-- <div class="left_icon"></div> -->
                    <img
                      class="left_icon"
                      src="@/assets/imgs/userinfo/usdt.png"
                      alt=""
                    />
                    <el-select
                      v-model="params.mainNetId"
                      filterable
                      :placeholder="$t('withdrawal.t4')"
                      @change="tabCoin()"
                    >
                      <el-option
                        v-for="item in leftCoinList"
                        :key="item.mainNetId"
                        :label="item.coinId"
                        :value="item.mainNetId"
                        :disabled="item.disabled"
                      >
                      </el-option>
                    </el-select>
                  </div>
                </div>
              </div>
              <div class="qr_box">
                <div class="addr_tit">
                  {{ $t("exchange.t7")
                  }}<span class="blue"> {{ cuQqrCoin }}</span>
                </div>
                <div class="qr-box">
                  <vue-qr
                    v-if="curAddress"
                    :text="curAddress"
                    :margin="0"
                  ></vue-qr>
                  <div v-else class="no-address"></div>
                </div>
                <div class="addr_row" v-if="curAddress">
                  <span class="addr_text">
                    {{ curAddress }}
                  </span>
                  <img
                    class="copy"
                    src="@/assets/imgs/currency/copy.png"
                    alt=""
                    @click.stop="copy(curAddress)"
                  />
                </div>
              </div>
            </div>
            <div class="desc_right">
              <div class="three">
                <div class="li">
                  <div class="three_tit_row">
                    <!-- <div class="left">{{ $t("exchange.t7") }}</div> -->
                    <router-link
                      :to="{
                        path: '/addrmanage',
                        query: {
                          couponId: 'USDT',
                          curChargeCoin: params.mainNetId == 1 ? 0 : 1
                        }
                      }"
                      class="right"
                      >{{ $t("exchange.t8") }}</router-link
                    >
                  </div>

                  <div class="input_to_address">
                    <div class="first">
                      <div class="text">{{ $t("exchange.t3") }}</div>
                    </div>

                    <div class="input_row" @click.stop>
                      <el-input
                        :placeholder="
                          $t('exchange.t9') + toCoin + $t('exchange.t10')
                        "
                        v-model.trim="params.address"
                        @input="inputToAddress"
                        @focus="focusAddressInput"
                      />
                      <div class="right_coin" @click.stop="openDownList()">
                        <span
                          v-if="!showDownList"
                          class="iconfont icon-arrow-down-bold"
                        ></span
                        ><span
                          v-if="showDownList"
                          class="iconfont icon-arrow-up-bold"
                        ></span>
                      </div>
                      <!-- 下拉列表 -->
                      <div class="down-list" v-if="showDownList">
                        <div
                          class="address_list"
                          :class="filAddrList.length > 3 ? 'over' : 'noover'"
                        >
                          <div
                            class="li"
                            v-for="(item, index) in filAddrList"
                            :key="index"
                            @click.stop="selectCoin(item.address)"
                          >
                            <div class="left_box">
                              <div class="text">{{ item.address }}</div>
                            </div>
                          </div>
                        </div>
                        <div
                          class="add_btn"
                          :class="filAddrList.length > 0 ? 'border' : ''"
                          @click.stop="showShipTemplate"
                        >
                          <span class="iconfont icon-jiahao1"></span>
                          <span>{{ $t("exchange.t12") }}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="input_to_address num">
                    <div class="first">
                      <div class="text">{{ $t("exchange.t15") }}</div>
                    </div>

                    <div class="input_row">
                      <el-input
                        :placeholder="
                          $t('exchange.t16') + curCoinData.minConvertBalance
                        "
                        v-model.trim="params.amount"
                        @input="inputNum"
                      />
                      <div
                        class="right_coin all_btn"
                        @click.stop="allExchange()"
                      >
                        <div class="all_coin">USDT</div>
                        <div class="all_click">{{ $t("exchange.t17") }}</div>
                      </div>
                    </div>
                  </div>

                  <!-- end -->
                  <div class="exchangeFee">
                    <div class="feeClass">
                      <div class="fee-tit">
                        {{ convertchainType }}{{ $t("exchange.t13") }}
                      </div>
                      <div>{{ curBalance }} USDT</div>
                    </div>
                    <div>
                      <div class="fee-tit">{{ $t("withdrawal.t23") }}</div>
                      <div>{{ curFee }}</div>
                    </div>
                  </div>

                  <div class="input_to_address">
                    <div class="first"></div>

                    <div class="right_box">
                      <div class="tip_li one">
                        <div class="li_dian"></div>
                        <div class="li_text">
                          {{ $t("exchange.t18") }}：{{
                            curCoinData.lastConvertBalance
                          }}/{{ curCoinData.totalConvertBalance }} USDT
                        </div>
                      </div>
                      <div class="tip_li">
                        <div class="li_dian"></div>
                        <div class="li_text">
                          {{ $t("exchange.t19") }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <!-- 兑换按钮，不可点击 -->
                <div class="four grey" v-if="!params.address || !params.amount">
                  <div class="three_row">
                    {{ $t("exchange.t1") }}
                  </div>
                </div>
                <!-- 可点击 -->
                <div class="four" v-if="params.address && params.amount">
                  <div
                    class="three_row"
                    @click.stop="toConvertOrder(params.address)"
                  >
                    {{ $t("exchange.t1") }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="withdrawal_bottom_block">
          <div class="tit_row">
            <div class="text">
              {{ $t("exchange.t5") }}
              <!-- 兑换记录 -->
            </div>
            <div class="right_text" @click.stop="toFinancePage()">
              {{ $t("withdrawal.t27") }}
            </div>
          </div>
          <div class="list_container">
            <div class="list_tit_row">
              <div class="col one">{{ $t("withdrawal.t28") }}</div>
              <div class="col two">{{ $t("withdrawal.t29") }}</div>
              <div class="col three">{{ $t("withdrawal.t30") }}</div>
              <div class="col four">{{ $t("withdrawal.t31") }}</div>
              <div class="col five">{{ $t("withdrawal.t32") }}</div>
              <div class="col six">{{ $t("withdrawal.t33") }}</div>
            </div>
            <div class="list" v-if="exchangeList.length">
              <div
                class="li"
                v-for="(item, index) in exchangeList"
                :key="index"
              >
                <div class="li_top" :class="{ noborder: showDetail == index }">
                  <div class="col one one_row">
                    {{ item.createTime }}
                  </div>

                  <div class="col two one_row">
                    {{ item.transactionType }}
                  </div>

                  <div class="col three one_row">
                    <span v-if="item.type == 1">{{ $t("exchange.t1") }}</span>
                    <span v-if="item.type == 0">{{ $t("charge.t23") }}</span>
                  </div>

                  <div class="col four one_row">
                    {{ item.totalAmountStr }}
                  </div>

                  <div class="col five one_row">
                    <span v-if="item.status == 0">{{ $t("finance.t31") }}</span
                    ><!--0待兑换-->
                    <span v-if="item.status == 1">{{ $t("finance.t32") }}</span>

                    <span v-if="item.status == 2">{{ $t("finance.t33") }}</span>
                  </div>

                  <div
                    class="col six one_row"
                    @click.stop="
                      showDetail == index
                        ? (showDetail = -1)
                        : (showDetail = index)
                    "
                  >
                    {{ $t("withdrawal.t38") }}
                  </div>
                </div>
                <div class="li_bottom" v-if="showDetail == index">
                  <div class="li_bottom_first">
                    <div class="left">
                      <div class="name">{{ $t("withdrawal.t39") }}</div>
                      <div class="value">
                        {{ item.txHash || "--" }}
                      </div>
                    </div>
                    <div class="right">
                      <div class="name">{{ $t("finance.t30") }}</div>
                      <div class="value">{{ item.transactionNumber }}</div>
                    </div>
                  </div>
                  <div class="li_bottom_second">
                    <div class="left">
                      <div class="name">{{ $t("withdrawal.t23") }}</div>
                      <div class="value">{{ item.feeStr }} USDT</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <listNone
              v-if="!exchangeList.length && !isLoading"
              :text="$t('finance.t22') + $t('finance.t27')"
            />
            <div class="list_tip">* {{ $t("exchange.t6") }}</div>
          </div>
        </div>
      </div>
    </div>

    <exchangeVerify
      ref="exchangeVerify"
      :verifyTypeData="verifyTypeData"
      @regetlist="getMainNetDetailRecord"
    />
  </div>
</template>

<script>
import vueQr from "vue-qr";
import moment from "moment";
import myUtils from "@/lib/utils/myutils.js";

export default {
  components: {
    vueQr,
    exchangeVerify: () => {
      return import("./exchangeVerify.vue");
    }
  },
  data() {
    return {
      isLoading: true,
      addrList: [], //下拉框获取地址数据
      filAddrList: [], //下拉框获取地址数据

      params: {
        mainNetId: "", //左侧币种
        address: "",
        amount: "",
        phoneCode: "",
        emailCode: "",
        googleCode: ""
      },

      exchangeList: [], //兑换记录

      showDetail: -1, //列表详情索引
      labeltext: "",
      checkLable: false,
      leftCoinList: [], //左侧币种
      rightCoin: "",
      curBalance: "", //右侧可用余额
      convertchainType: "",
      curFee: "", //右侧手续费
      curAddress: "",
      verifyTypeData: {},

      curCoinData: {}, //当前选择币种信息
      feeData: {},
      assetsData: {}, //当前币种资产
      realAmount: "", //实际数量
      showDownList: false //是否显示下拉框
    };
  },
  filters: {
    fliPhone(value) {
      if (value && value.length >= 11) {
        return value.slice(0, 3) + "****" + value.slice(-4);
      } else {
        return value;
      }
    }
  },
  computed: {
    cuQqrCoin() {
      return this.params.mainNetId == 1 ? "USDT-TRC20" : "USDT-ERC20";
    },
    toCoin() {
      return this.rightCoin.split("/")[1];
    }
  },

  created() {
    this.getUserMember();

    if (this.$route.query.id) {
      this.params.id = this.$route.query.id;
    }
    // 获取兑换币种列表
    // 只有在兑换相关页面才调用此接口，避免理财账户等页面报错
    // if (!this.$route.query.menu || this.$route.query.menu == 2) {
    //   this.getConvertAssetList();
    // }
    // 底部兑换记录
    // this.getMainNetDetailRecord();
  },
  mounted() {
    // 地址框外点击关闭
    document.addEventListener("click", () => {
      this.showDownList = false;
    });
  },
  methods: {
    inputNum() {
      var reg = /^(\.*)(\d+)(\.?)(\d{0,8}).*$/g;
      if (reg.test(this.params.amount)) {
        //正则匹配通过，提取有效文本
        this.params.amount = this.params.amount.replace(reg, "$2$3$4");
      } else {
        //正则匹配不通过，直接清空
        this.params.amount = "";
        return;
      }
    },
    // 全部兑换按钮
    allExchange() {
      if (Number(this.curBalance)>Number(this.curCoinData.lastConvertBalance)) {
      this.params.amount = this.curCoinData.lastConvertBalance;

      }else {

        this.params.amount = this.curBalance;
      }
    },
    // 检查地址是否存在
    checkAddress() {
      var that = this;
      var sendParams = {};

      sendParams.address = this.params.address;
      sendParams.chainType = this.params.mainNetId == 1 ? "ERC20" : "TRC20";
      sendParams.unit = "USDT";
      sendParams.amount = this.params.amount;
      //   this.coinList.forEach(ele => {
      //   if (ele.coinId == this.addParams.coinId) {
      //     sendParams.unit = ele.unit;
      //   }
      // });

      that.$Server.post("/ucenter/web/address/checkAddress", sendParams).then(res => {
        if (res.data.code == 0) {
          if (res.data.data) {
            that.$refs.exchangeVerify.showPop(this.params);
          } else {
            that.$message.error(res.data.message);
          }
        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    //跳转到添加地址
    showShipTemplate() {
      this.$router.push({
        path: "/addrmanage",
        query: {
          couponId: "USDT",
          curChargeCoin: this.params.mainNetId == 1 ? 0 : 1
        }
      });
    },
    // 获取当前to-链地址的-可用兑换地址列表（确认兑换地址列表）
    getAddrList(chainType) {
      console.log("下方地址列表");
      var that = this;
      var type;
      if (chainType == "ERC20") {
        type = "TRC20";
      } else {
        type = "ERC20";
      }
      var sendParams = {
        coinId: "USDT",
        mainNetId: type,
        pageSize: 15
      };

      console.log(sendParams);
      that.$Server
        .post("/ucenter/web/address/notes", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData =
              res && res.data && res.data.data && res.data.data.content
                ? res.data.data.content
                : [];

            // if (resData.length == 0) {
            // resData.push({ address: "", disabled: true });
            // }
            console.log("to adress-----1resData", resData);
            that.addrList = resData;

            if (that.addrList.length > 0) {
              var arr = [];
              resData.forEach(ele => {
                arr.push(ele);
              });

              that.filAddrList = arr;
            } else {
              that.filAddrList = [];
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          that.$message.error(that.$t("http.t1"));
        });
    },
    // to-兑换地址输入事件
    inputToAddress() {
      console.log("params.address", this.params.address);
      //模糊查询
      if (!this.params.address) {
        this.filAddrList = this.addrList;
      } else {
        var newList = [];
        this.addrList.forEach(ele => {
          if (
            ele.address
              .toUpperCase()
              .indexOf(this.params.address.toUpperCase()) != -1
          ) {
            newList.push(ele);
          }
        });
        this.filAddrList = newList;
      }
    },

    // to-兑换地址获取焦点事件
    focusAddressInput() {
      this.openDownList(1);
    },

    // 展开to地址下拉框
    openDownList(value) {
      if (value == 1) {
        this.showDownList = true;
      } else if (value == 2) {
        this.showDownList = false;
      } else {
        this.showDownList = !this.showDownList;
      }
    },
    // 下拉框选择to地址
    selectCoin(address) {
      this.params.address = address;
      this.showDownList = false;
    },

    copy(value) {
      const copyMsg = myUtils.h5Copy(value);
      this.$message({
        type: copyMsg == 1 ? "success" : "error",
        message:
          copyMsg == 1 ? this.$t("withdrawal.t53") : this.$t("withdrawal.t54")
      });
    },
    // 跳转更多记录
    toFinancePage() {
      this.$router.push({ path: "/userasset", query: { type: 3 } });
    },
    //用户信息
    getUserMember() {
      var that = this;
      that.$Server
        .post("/ucenter/web/member/detail")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.$store.commit("user/setUserInfo", resData);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    back() {
      this.$router.push("/userasset");
    },
    // 币种切换
    tabCoin() {
      this.leftCoinList.forEach(ele => {
        if (ele.mainNetId == this.params.mainNetId) {
          this.rightCoin = ele.coinId;
        }
      });
      // 清除qr地址
      this.curAddress = "";
      this.params.address = "";
      this.params.amount = "";
      this.showDownList = false;
      this.getConvertInfo();
    },

    //
    // 获取头部兑换币种列表
    getConvertAssetList() {
      var that = this;
      that.$Server
        .post("/ucenter/web/convert/convertAssetList", { hideSmall: 0 })
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            console.log("兑换资产列表---------convertAssetList", resData);
            // var downList = [];
            resData.forEach(ele => {
              ele.coinId =
                ele.coinId == "USDT-ERC20" ? "ERC20/TRC20" : "TRC20/ERC20";

              if (ele.canConvert != 1) {
                ele.coinId = ele.coinId + " (" + this.$t("exchange.t14") + ")";
              }
              ele.disabled = ele.canConvert == 1 ? false : true;
            });

            console.log("兑换资产列表2---resData", resData);

            that.leftCoinList = resData;

            var canSelectArr = that.leftCoinList.filter(ele => {
              return ele.disabled == false;
            });

            that.params.mainNetId = canSelectArr[0].mainNetId;
            that.rightCoin = canSelectArr[0].coinId;

            that.getConvertInfo();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 获取兑换地址及资产,手续费
    getConvertInfo() {
      var that = this;
      that.$Server
        .post("/ucenter/web/convert/queryConvertAddress", {
          mainNetId: this.params.mainNetId
        })
        .then(res => {
          console.log("获取兑换地址-------------queryConvertAddress", res.data);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            console.log("获取兑换地址-resData", resData);
            that.curAddress = resData.address;
            this.curBalance = resData.balanceStr;
            this.convertchainType = resData.chainType;
            //兑换金额
            this.curCoinData = resData;

            if (resData.feeType == 1) {
              this.curFee = resData.feeStr + "%";
            } else {
              this.curFee = resData.feeStr + " " + resData.coinId;
            }

            this.getAddrList(resData.chainType);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 兑换按钮
    toConvertOrder(address) {
      var that = this;
      if (address) {
        if (!this.params.amount) {
          that.$message.error(this.$t("exchange.t21"));
          return;
        }
        if (Number(this.params.amount) > Number(this.curBalance)) {
          that.$message.error(
            this.$t("exchange.t21") + this.curBalance + " USDT"
          );
          return;
        }
        // 小于最小数量
        if (
          Number(this.params.amount) <
          Number(this.curCoinData.minConvertBalance)
        ) {
          that.$message.error(
            this.$t("exchange.t16") +
              this.curCoinData.minConvertBalance +
              " USDT"
          );
          return;
        }

        // 超过剩余额度
        if (
          Number(this.params.amount) >
          Number(this.curCoinData.lastConvertBalance)
        ) {
          that.$message.error(
            this.$t("exchange.t20") +
              this.curCoinData.lastConvertBalance +
              " USDT"
          );
          return;
        }

        this.checkAddress();

        // that.$refs.exchangeVerify.showPop(this.params);
      } else {
        that.$message.error(that.$t("exchange.t9") + that.$t("exchange.t10"));
      }
    },

    //  获取兑换记录
    getMainNetDetailRecord() {
      var that = this;
      that.$Server
        .post("/ucenter/web/convert/allDetailRecord", {
          pageNo: 0,
          pageSize: 10
        })
        .then(res => {
          that.isLoading = false;
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            this.exchangeList = resData.content;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          console.log(err);
        });
    }
  }
};
</script>
<style lang="less" scoped>
.exchange_page {
  padding: 40px 0 76px;
  box-sizing: border-box;
  background-color: #fff;
  .charge_container {
    width: 1400px;
    margin: 0 auto;
    .content_block {
      /* padding: 20px 20px 60px; */
      box-sizing: border-box;
      width: 100%;
      /* background: #dff0fe; */
      border-radius: 9px;
      .withdrawal_top_block {
        margin-bottom: 20px;
        width: 100%;
        background: #ffffff;
        border-radius: 9px;
        .tit_row {
          display: flex;
          align-items: center;
          padding: 0 24px;
          box-sizing: border-box;
          width: 100%;
          height: 60px;
          background: #6883e3;
          border-radius: 9px 9px 0px 0px;
          .back_btn {
            margin-right: 20px;
            width: 24px;
            height: 24px;
            background-color: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer !important;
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
          justify-content: center;
          align-items: center;
          display: grid;

          .desc_left {
            box-sizing: border-box;
            width: 568px;
            height: 100%;
            .selectCurrency {
              display: flex;
              .first {
                display: flex;
                align-items: center;
                width: 130px;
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
                .withdrawal_select {
                  display: flex;
                  align-items: center;
                  width: 334px;
                  height: 56px;
                  border-radius: 6px;
                  border: 1px solid #e0e0e0;
                  .left_icon {
                    margin-left: 10px;
                    width: 28px;
                    height: 28px;
                    border-radius: 50%;
                    // background-color: #f9934a;
                  }
                  /deep/ .el-select {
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
            }

            .qr_box {
              margin-left: 130px;
              margin-top: 20px;
              width: 100%;
              padding: 20px;
              box-sizing: border-box;
              border: 1px solid #e0e0e0;
              border-radius: 9px;
              .addr_tit {
                width: 100%;
                text-align: center;
                font-size: 14px;

                font-weight: 500;
                color: #333333;

                .blue {
                  color: #2973fb;
                }
              }
              .addr_row {
                width: 100%;
                display: flex;
                justify-content: center;
                align-items: center;
                .addr_text {
                  font-size: 14px;

                  font-weight: 500;
                  color: #333333;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
                .copy {
                  width: 20px;
                  height: 20px;
                  cursor: pointer;
                }
              }
              .qr-box {
                padding: 20px 0;
                box-sizing: border-box;
                display: flex;
                justify-content: center;
                img,
                .no-address {
                  width: 110px;
                  height: 110px;
                }
              }
            }
          }
          .desc_right {
            padding: 42px 0px 42px 0;
            box-sizing: border-box;
            flex: 1;
            height: 100%;
            .first {
              display: flex;
              align-items: center;
              width: 165px;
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
              margin-top: 38px;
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
              .li {
                margin-bottom: 22px;
                .three_tit_row {
                  text-align: end;
                  margin-bottom: 10px;
                  //   display: flex;
                  //   align-items: center;
                  //   justify-content: space-between;

                  .left {
                    position: relative;
                    top: 0;
                    left: 0;
                    font-size: 14px;

                    font-weight: 500;
                    color: #999999;
                    .po_tip {
                      position: absolute;
                      top: -98px;
                      left: -40px;
                      width: 206px;
                      height: 98px;
                      background-image: url("../../assets/imgs/currency/black_bg.png");
                      background-size: 100% 100%;
                      display: flex;
                      align-items: center;
                      justify-content: center;

                      .po_tip_box {
                        width: 180px;
                        height: 72px;
                        font-size: 10px;
                        font-family: PingFangSC-Regular, PingFang SC;
                        font-weight: 400;
                        color: #ffffff;
                        // line-height: 18px;
                      }
                    }
                  }
                  .right {
                    font-size: 14px;

                    font-weight: 500;
                    color: #2973fb;
                  }
                }
                .input_to_address {
                  &.num {
                    margin-top: 26px;
                  }
                  display: flex;
                  width: 700px;
                  .input_row {
                    position: relative;
                    padding: 0 10px;
                    box-sizing: border-box;
                    width: 100%;
                    height: 54px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    border-radius: 6px;
                    border: 1px solid #e0e0e0;
                    &.red {
                      border-color: #e45555;
                    }

                    /deep/ input {
                      padding: 0 10px;
                      box-sizing: border-box;
                      border: none;
                      flex: 1;
                      height: 52px;
                      outline: none;
                      font-weight: 500;
                      color: #333333;
                    }
                    .right_coin {
                      display: flex;
                      margin-right: 10px;
                      height: 52px;
                      font-size: 16px;
                      font-weight: 500;
                      color: #666666;
                      line-height: 52px;
                      cursor: pointer;
                      &.all_btn {
                        width: 80px;
                        justify-content: space-between;
                        .all_coin {
                          font-size: 12px;
                          font-family: PingFangSC-Medium, PingFang SC;
                          font-weight: 500;
                          color: #999999;
                        }
                        .all_click {
                          font-size: 12px;
                          font-family: PingFangSC-Medium, PingFang SC;
                          font-weight: 500;
                          color: #2973fb;
                        }
                      }
                      span {
                        margin-left: 6px;
                        color:var(--font-primary-color);
                      }
                    }
                  }
                  .right_box {
                    // position: relative;
                    // padding: 0 10px;
                    box-sizing: border-box;
                    width: 100%;

                    // justify-content: space-between;
                    .tip_li {
                      width: 100%;
                      display: flex;
                      // align-items: center;
                      &.one {
                        margin-bottom: 8px;
                      }
                      .li_dian {
                        margin: 8px 14px 0 0;
                        width: 4px;
                        height: 4px;
                        background: #2973fb;
                        border-radius: 50%;
                      }
                      .li_text {
                        flex: 1;
                        font-size: 12px;
                        font-family: PingFangSC-Medium, PingFang SC;
                        font-weight: 500;
                        color: #999999;
                        line-height: 20px;
                      }
                    }
                  }
                  .down-list {
                    position: absolute;
                    z-index: 99;
                    top: 54px;
                    left: -1px;
                    // padding-top: 16px;
                    // padding-top: 6px;
                    box-sizing: border-box;
                    // width: 404px;
                    width: 100%;

                    // height: 270px;
                    max-height: 208px;
                    background: #ffffff;
                    box-shadow: 0px 2px 4px 0px rgba(43, 70, 79, 0.5);
                    border-radius: 0px 0px 6px 6px;
                    overflow: hidden;
                    .add_btn {
                      // position: absolute;
                      // top: 160px;
                      // bottom: -48px;
                      // left: 0;
                      width: 100%;
                      height: 48px;
                      display: flex;
                      justify-content: center;
                      align-items: center;
                      font-size: 14px;

                      font-weight: 500;
                      color: #2973fb;

                      box-sizing: border-box;
                      border-radius: 0px 0px 6px 6px;
                      cursor: pointer;

                      &.border {
                        border-top: 1px solid #e0e0e0;
                      }
                    }

                    .address_list {
                      // margin-top: 14px;
                      // padding-left: 10px;
                      // box-sizing: border-box;
                      width: 100%;
                      max-height: 144px;
                      &.over {
                        overflow-y: scroll;
                      }
                      &.noover {
                        overflow-y: hidden;
                      }

                      .li {
                        margin: 0px;
                        width: 100%;
                        height: 48px;
                        line-height: 48px;
                        padding: 0 10px;
                        box-sizing: border-box;
                        // display: flex;
                        // align-items: center;
                        // justify-content: space-between;
                        font-size: 14px;

                        font-weight: 500;
                        color: #666666;
                        cursor: pointer;

                        &:hover {
                          color: #ffffff;
                          background: #2b464f;
                          .right_unit {
                            color: #ffffff;
                          }
                        }
                        .left_box {
                          display: flex;
                          align-items: center;
                          // img {
                          //   margin-right: 10px;
                          //   width: 22px;
                          //   height: 22px;
                          // }
                        }
                        .right_unit {
                          font-size: 12px;
                          font-family: PingFangSC-Regular, PingFang SC;
                          font-weight: 400;
                          color: #999999;
                        }
                      }
                    }
                  }

                  .input_box {
                    display: flex;
                    align-items: center;
                    padding: 2px;
                    box-sizing: border-box;
                    width: 100%;
                    height: 50px;
                    border-radius: 6px;
                    border: 1px solid #e0e0e0;
                    .right_btn {
                      display: flex;
                      align-items: center;
                      font-size: 14px;

                      font-weight: 500;
                      color: #2973fb;
                      span {
                        margin: 0 20px;
                        cursor: pointer;
                      }
                    }
                    .seleAdd {
                      width: 100%;
                    }
                  }
                  input {
                    flex: 1;
                    height: 100%;
                    box-sizing: border-box;
                    border: none;
                    outline: none;
                    padding: 0 10px;
                    box-sizing: border-box;
                  }
                }
                .exchangeFee {
                  display: flex;
                  margin-left: 130px;
                  padding: 11px;
                  .feeClass {
                    padding-right: 120px;
                  }
                  .fee-tit {
                    margin-bottom: 8px;
                    font-size: 12px;

                    font-weight: 500;
                    color: #999999;
                    line-height: 14px;
                  }
                }
              }
            }
            .four {
              margin-top: 100px;
              width: 100%;
              display: flex;
              justify-content: flex-end;
              .first_row {
                margin-bottom: 22px;
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: space-between;
                .name {
                  font-size: 12px;

                  font-weight: 500;
                  color: #999999;
                }
                .value {
                  font-size: 12px;

                  font-weight: 500;
                  color: #333333;
                  &.second {
                    font-size: 16px;
                  }
                }
              }
              &.grey {
                .three_row {
                  cursor: not-allowed;
                  color: #fff;
                  background: #a7b0be;
                }
              }

              .three_row {
                // width: 100%;
                width: 568px;
                height: 50px;
                line-height: 50px;
                text-align: center;
                background: #2572ef;
                border-radius: 6px;
                font-size: 18px;

                font-weight: 500;
                color: #fff;
                cursor: pointer;
              }
            }
          }
        }
      }
      .withdrawal_bottom_block {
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
                // width: 168px;
                width: 238px;
              }
              &.three {
                // width: 166px;
                width: 142px;
              }
              &.four {
                width: 268px;
              }
              &.five {
                width: 120px;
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
              .li_top {
                height: 60px;
                background: #ffffff;
                display: flex;
                align-items: center;
                border-bottom: 1px solid #e0e0e0;
                box-sizing: border-box;
                &.noborder {
                  border-bottom: none;
                }
                .one {
                  width: 242px;
                }
                .two {
                  // width: 168px;
                  width: 238px;
                }
                .three {
                  // width: 166px;
                  width: 142px;
                }
                .four {
                  width: 268px;
                }
                .five {
                  // width: 220px;
                  width: 120px;
                }
                .six {
                  text-align: right;
                  flex: 1;
                  cursor: pointer;
                }

                .one_row {
                  font-size: 16px;

                  font-weight: 500;
                  color: #666666;
                  &.six {
                    color:var(--font-primary-color);
                  }
                }
              }
              .li_bottom {
                padding: 24px 89px 0 22px;
                box-sizing: border-box;
                width: 1112px;
                height: 106px;
                background: #e7eeff;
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
                      // width: 112px;
                      margin-right: 20px;
                      font-size: 14px;

                      font-weight: 500;
                      color: #666666;
                    }
                    .value {
                      font-size: 14px;

                      font-weight: 500;
                      color: #333333;
                      span {
                        margin-left: 4px;
                      }
                    }
                  }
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
  /deep/ .account_mask_card {
    border-radius: 12px;
    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: #333333;
      }
      .el-dialog__headerbtn {
        .el-dialog__close {
          color: #b2c9db;
        }
      }
    }
    .el-dialog__body {
      padding-top: 14px;

      // 内容区
      .center_card_block {
        width: 100%;
        background-color: #ffffff;
        .first_row {
          margin-bottom: 40px;
          padding: 0 10px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          height: 30px;
          background: #fff7ee;
          border-radius: 6px;
          border: 1px solid #ffcb9b;

          font-size: 12px;

          font-weight: 500;
          color: #666666;
          img {
            margin-right: 10px;
            width: 16px;
            height: 16px;
          }
        }
        .three_row_inputs {
          margin-bottom: 38px;
          flex: 1;
          .select_item {
            &.login,
            &.paypass {
              margin-top: 24px;
            }
            margin-top: 16px;
            &:first-child {
              margin-top: 0;
            }
            .first {
              margin-bottom: 8px;
              font-size: 12px;

              font-weight: 500;
              color: #666666;
              &.flex {
                display: flex;
                align-items: center;
                justify-content: space-between;
                .right {
                  font-size: 10px;

                  font-weight: 500;
                  color: #666666;
                }
              }
            }
            .second {
              width: 100%;
              height: 32px;
              border-radius: 6px;

              .border_input {
                display: flex;
                align-items: center;
                width: 100%;
                height: 32px;
                border: 1px solid #f1f1f1;
                box-sizing: border-box;
                border-radius: 6px;
                .green {
                  color: #ccc;
                }
                &.no_border {
                  border: none;
                  input {
                    margin-left: 10px;
                    flex: 1;
                    height: 32px;
                    border: 1px solid #f1f1f1;
                  }
                }
                .el-dropdown {
                  width: 84px;
                  height: 32px;
                  border-radius: 6px;
                  border: 1px solid #f1f1f1;
                  box-sizing: border-box;
                  // text-align: center;
                  .el-dropdown-link {
                    padding: 0 10px;
                    box-sizing: border-box;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    width: 100%;
                    line-height: 32px;
                    font-size: 12px;

                    font-weight: 500;
                    color: #666666;
                  }
                }
                input {
                  border-radius: 8px;
                  box-sizing: border-box;
                  flex: 1;
                  padding-left: 12px;
                  line-height: 30px;
                  height: 30px;
                  outline: none;
                  border: none;
                  font-size: 12px;

                  font-weight: 500;
                  color: #999999;
                }
                // .all_btn {
                //   cursor: pointer;
                //   margin: 0 16px;
                //   box-sizing: border-box;
                //   font-size: 12px;
                //
                //   font-weight: 500;
                //   color: #999999;
                // }
                .all_btn {
                  cursor: pointer;
                  margin: 0 16px;
                  box-sizing: border-box;
                  font-size: 12px;

                  font-weight: 500;
                  // color: #999999;
                  color:var(--font-primary-color);
                }
              }
              .el-select {
                width: 100%;
                height: 32px;
                .el-input {
                  width: 100%;
                  height: 32px;
                  input {
                    padding-left: 12px;
                    box-sizing: border-box;
                    width: 100%;
                    height: 32px;
                    // border: none;
                    outline: none;
                    border: 1px solid #f1f1f1;
                    font-size: 12px;

                    font-weight: 500;
                    color: #999999;
                    border-radius: 6px;
                  }
                  .el-select__caret {
                    line-height: 32px;
                    color:var(--font-primary-color);
                  }
                }
              }
            }
            .pass_tip {
              margin-top: 4px;
              font-size: 10px;

              font-weight: 500;
              color: #666666;
            }
            .three_tip {
              margin-top: 2px;
              font-size: 10px;

              font-weight: 500;
              color: #e45555;
            }
          }
        }

        .three_btn {
          &.conversion {
            margin-top: 136px;
          }
          width: 370px;
          height: 40px;
          line-height: 40px;
          text-align: center;
          color: #ffffff;
          background: var( --background-primary-color);
          border-radius: 6px;
          cursor: pointer;
        }
        .author_first {
          margin-bottom: 12px;
          font-size: 12px;

          font-weight: 500;
          color: #666666;
        }
        .author_second {
          font-size: 12px;

          font-weight: 500;
          color: #666666;
        }
        .author_three {
          margin-top: 42px;
          width: 100%;
          display: flex;
          justify-content: center;
          .img {
            width: 150px;
            height: 150px;
            background-color: #ccc;
          }
        }
      }
    }
  }
}
</style>
