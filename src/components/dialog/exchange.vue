<template>
  <div>
    <pop v-model="isShow" v-if="isShow">
      <template slot="header">
        {{ $t("exchange.t11") }}
        <!-- <router-link
          :to="{ path: '/userasset', query: { type: 3 } }"
          class="headerLink"
        >
        {{ $t("exchange.t5") }}
        </router-link> -->
        <div class="headerLink" @click="recordsType()">
          {{ $t("exchange.t5") }}
        </div>
      </template>

      <template slot="content">
        <div class="exchange_page">
          <div class="charge_container">
            <div class="content_block">
              <div class="withdrawal_top_block">
                <!-- <div class="tit_row">
                  <div @click.stop="back()" class="back_btn">
                    <div class="iconfont_back iconfont icon-arrow-left-bold"></div>
                  </div>
                  <div class="text">{{ $t("exchange.t11") }}</div>
                </div> -->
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
                      <div class="qr-box">
                        <vue-qr
                          v-if="curAddress"
                          :text="curAddress"
                          :margin="0"
                        ></vue-qr>
                        <div v-else class="no-address"></div>
                      </div>
                      <div class="addr_row">
                        <div class="addr_tit">
                          <!-- {{ $t("exchange.t7") }} -->
                          {{ cuQqrCoin }}
                        </div>
                        <div class="code" v-if="curAddress">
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
                  </div>
                  <div class="desc_right">
                    <div class="three">
                      <div class="li">
                        <div class="input_to_address">
                          <div class="first">
                            <div class="text">{{ $t("exchange.t3") }}</div>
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
                            <div class="active">{{ curBalance }} USDT</div>
                          </div>
                          <div>
                            <div class="fee-tit">{{ $t("withdrawal.t23") }}</div>
                            <div>{{ curFee }}</div>
                          </div>
                        </div>

                        <div class="input_to_address">
                          <div class="right_box">
                            <div class="tip_li one">
                              <div class="li_text">
                                1.{{ $t("exchange.t18") }}：{{
                                  curCoinData.lastConvertBalance
                                }}/{{ curCoinData.totalConvertBalance }} USDT
                              </div>
                            </div>
                            <div class="tip_li">
                              <div class="li_text">
                                2.{{ $t("exchange.t19") }}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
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
      <template slot="footer">
        <div class="footer_four">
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
      </template>
    </pop>
  </div>
</template>

<script>
import pop from "@/components/dialog/index.vue";
import vueQr from "vue-qr";
import moment from "moment";
import myUtils from "@/lib/utils/myutils.js";
export default {
  components: {
    pop,
    vueQr,
    exchangeVerify: () => {
      return import("@/page/userasset/exchangeVerify.vue");
    }
  },
  data() {
    return {
      isShow: false,
      // coinId: "",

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
  created() {
    // this.getOutCoin();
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
    recordsType(){
      this.$emit("onRecordsType", 3)
      this.isShow = false;
    },
    show(item){
      // this.coinId = item ? item.coinId : '';
      this.isShow = true;
      // this.getOutCoin()
    },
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
.footer_four{
  display: flex;
  justify-content: flex-end;
  align-items: center;
  border-top: 1px solid rgba(0,0,0,0.06);
  padding: 8px 24px;
  .first_row{
    display: flex;
    align-items: center;
    .name{
      font-size: 12px;
      font-weight: 400;
      color: rgba(0,0,0,0.45);
      line-height: 15px;
    }
    .value{
      font-size: 12px;
      font-weight: 400;
      color: rgba(0,0,0,0.85);
      line-height: 15px;
      margin-left: 4px;
    }
    .second{
      font-size: 14px;
      font-weight: bold;
      color: rgba(0,0,0,0.85);
      line-height: 21px;
    }
  }
  .three_row{
    box-sizing: border-box;
    padding: 5px 21px;
    height: 32px;
    background: var(--background-primary-color);
    border-radius: 16px;
    font-size: 14px;
    font-weight: 400;
    color: #FFFFFF;
    line-height: 22px;
  }
}
.headerLink{
  margin-left: 17px;
  font-size: 14px;
  font-weight: 400;
  color: var(--font-primary-color);
  line-height: 17px;
  cursor: pointer;
}
.exchange_page {
  box-sizing: border-box;
  background-color: #fff;
  .charge_container {
    margin: 0 auto;
    .content_block {
      box-sizing: border-box;
      width: 100%;
      border-radius: 9px;
      .withdrawal_top_block {
        width: 100%;
        background: #ffffff;
        border-radius: 9px;
        .desc_block {
          width: 100%;
          justify-content: center;
          align-items: center;
          display: grid;

          .desc_left {
            box-sizing: border-box;
            height: 100%;
            .selectCurrency {
              .first {
                display: flex;
                align-items: center;
                width: 130px;
                .text {
                  font-size: 14px;
                  font-weight: 400;
                  color: rgba(0,0,0,0.45);
                  line-height: 17px;
                  margin-bottom: 8px;
                }
              }
              .second {
                .tit {
                  margin-bottom: 10px;
                  font-size: 14px;

                  font-weight: 500;
                  color: #999999;
                }
                .withdrawal_select {
                  display: flex;
                  align-items: center;
                  width: 100%;
                  height: 40px;
                  background: #FFFFFF;
                  border-radius: 20px;
                  border: 1px solid rgba(0,0,0,0.15);
                  .left_icon {
                    margin-left: 12px;
                    width: 16px;
                    height: 16px;
                    border-radius: 50%;
                  }
                  /deep/ .el-select {
                    flex: 1;
                    .el-input {
                      input {
                        height: 40px;
                        border-radius: 20px;
                        border: none;
                        outline: none;
                        font-size: 16px;
                        font-weight: 400;
                        color: rgba(0,0,0,0.85);
                        line-height: 24px;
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
              margin-top: 24px;
              margin-bottom: 24px;
              width: 100%;
              box-sizing: border-box;
              background: rgba(0,0,0,0.02);
              border-radius: 8px;
              padding: 8px;
              display: flex;
              align-items: flex-start;
              .addr_row {
                width: 100%;
                .addr_tit {
                  margin-bottom: 8px;
                  font-size: 16px;
                  font-weight: 400;
                  color: rgba(0,0,0,0.65);
                  line-height: 24px;
                }
                .code{
                  display: flex;
                }
                .addr_text {
                  font-size: 12px;
                  font-weight: 400;
                  color: rgba(0,0,0,0.85);
                  line-height: 18px;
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
                box-sizing: border-box;
                margin-right: 12px;
                background-color: #fff;
                img, .no-address {
                  width: 104px;
                  height: 104px;
                }
              }
            }
          }
          .desc_right {
            box-sizing: border-box;
            flex: 1;
            height: 100%;
            .first {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 8px;
              .text {
                font-size: 14px;
                font-weight: 400;
                color: rgba(0,0,0,0.45);
                line-height: 17px;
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
                .three_tit_row {
                  .right {
                    font-size: 14px;
                    font-weight: 400;
                    color: var(--font-primary-color);
                    line-height: 17px;
                  }
                }
                .input_to_address {
                  &.num {
                    margin-top: 26px;
                  }
                  .input_row {
                    position: relative;
                    padding: 0 10px;
                    box-sizing: border-box;
                    width: 100%;
                    height: 40px;
                    background: #FFFFFF;
                    border-radius: 20px;
                    border: 1px solid rgba(0,0,0,0.15);
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    .first{
                      width: 100%;
                      display: flex;
                      justify-content: space-between;
                      align-items: center;
                      font-size: 14px;
                      font-weight: 400;
                      color: rgba(0,0,0,0.45);
                      line-height: 17px;
                    }
                    &.red {
                      border-color: #e45555;
                    }
                    /deep/ input {
                      padding: 0 10px;
                      box-sizing: border-box;
                      border: none;
                      flex: 1;
                      height: 38px;
                      border-radius: 19px;
                      outline: none;
                      font-weight: 500;
                      font-size: 14px;
                      font-weight: 400;
                      color: rgba(0,0,0,0.85);
                      line-height: 17px;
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
                    box-sizing: border-box;
                    width: 100%;

                    .tip_li {
                      width: 100%;
                      display: flex;
                      &.one {
                        /* margin-bottom: 8px; */
                      }
                      .li_text {
                        font-size: 14px;
                        font-weight: 400;
                        color: rgba(0,0,0,0.25);
                        line-height: 21px;
                      }
                    }
                  }
                  .down-list {
                    position: absolute;
                    z-index: 99;
                    top: 40px;
                    left: -1px;
                    box-sizing: border-box;
                    width: 100%;

                    max-height: 208px;
                    background: #ffffff;
                    box-shadow: 0px 2px 4px 0px rgba(43, 70, 79, 0.5);
                    border-radius: 0px 0px 6px 6px;
                    overflow: hidden;
                    .add_btn {
                      width: 100%;
                      height: 40px;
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
                  padding: 8px 0 24px 0;
                  font-size: 14px;
                  font-weight: 400;
                  color: rgba(0,0,0,0.85);
                  line-height: 17px;
                  &>div{
                    display: flex;
                    align-items: center;
                    .fee-tit{
                      margin-right: 12px;
                    }
                    &:last-child{
                      margin-top: 8px;
                    }
                  }

                  .feeClass {
                    .active {
                      font-size: 14px;
                      font-weight: bold;
                      color: rgba(0,0,0,0.85);
                      line-height: 17px;
                    }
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
    }
  }
}
</style>
