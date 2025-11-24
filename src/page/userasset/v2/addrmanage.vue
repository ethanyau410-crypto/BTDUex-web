<template>
  <div class="charge_page">
    <div class="charge_container">
      <div class="content_block">
        <!-- <div class="addr_top_block">
          <div class="tit_row">
            <div @click.stop="back()" class="back_btn">
              <div class="iconfont_back iconfont icon-arrow-left-bold"></div>
            </div>
            <div class="text">{{ $t("addrmanage.t1") }}</div>
          </div>
        </div> -->
        <div class="addr_bottom_block">
          <div class="tit_row">
            <!-- <div class="text">{{ $t("addrmanage.t9") }}</div> -->
            <div class="text">{{ $t("addrmanage.t1") }}</div>
            <div class="right_text">
              <div class="select_box">
                <el-select
                  v-model="params.coinId"
                  @change="tabListCoin()"
                  :placeholder="$t('addrmanage.t7')"
                >
                  <el-option
                    v-for="item in rightCoinList"
                    :key="item.coinId"
                    :label="item.unit"
                    :value="item.coinId"
                  >
                  </el-option>
                </el-select>
              </div>
              <div class="addShow" @click="showAddPop=true;">
                {{ $t("addrmanage.t8") }}
              </div>
            </div>
          </div>
          <div class="list_container">
            <div class="list_tit_row">
              <div class="col one">{{ $t("addrmanage.t2") }}</div>
              <div class="col two">{{ $t("addrmanage.t10") }}</div>
              <div class="col three">{{ $t("addrmanage.t6") }}</div>
              <div class="col four">{{ $t("addrmanage.t11") }}</div>
            </div>
            <div class="list" v-if="addrList.length">
              <template v-for="(item, index) in addrList">
                <div class="li" v-for="(item2, index2) in item.addressLists" :key="'a'+index+index2">
                  <div class="col one one_row">
                    {{ item.unit }}({{ item.chainType }})
                  </div>
                  <div class="col two one_row">
                    <div class="left_qr_box">
                      <img
                        class="min_qr"
                        src="@/assets/imgs/currency/min_qr.png"
                        alt=""
                      />
                      <div class="max_qr">
                        <vue-qr
                          v-if="item2.address"
                          :text="item2.address"
                        ></vue-qr>
                      </div>
                      <!-- <img
                        class="max_qr"
                        src="@/assets/imgs/currency/min_qr.png"
                        alt=""
                      /> -->
                    </div>

                    <el-tooltip :content="$t('addrmanage.t30')" placement="top">
                      <el-button
                        class="nostyle"
                        @click.stop="copeAddress(item2.address)"
                      >
                        {{ item2.address }}</el-button
                      >
                    </el-tooltip>
                    <!-- <span style="cursor:pointer"> {{ item.address }}</span> -->

                    <!-- <span style="margin: 0 10px 0 20px; color:var(--font-primary-color)">{{
                      $t("addrmanage.t29")
                    }}</span
                    > -->
                    <!-- <span
                      style="
                        width: 100px;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                      "
                      >{{ item.label }}</span
                    > -->
                  </div>

                  <div class="col three one_row">
                    {{ item2.remark || "--" }}
                  </div>

                  <div
                    class="col four one_row"
                    @click.stop="toDel(item2.id)"
                  >
                    {{ $t("addrmanage.t12") }}
                  </div>
                </div>
              </template>

              <div class="pagination_row" v-if="addrList.length">
                <!-- <el-pagination
                  background
                  @size-change="handleSizeChange"
                  @current-change="handleCurrentChange"
                  :current-page.sync="params.pageNo"
                  :page-size="params.pageSize"
                  layout="prev, pager, next"
                  :total="totalNum"
                >
                </el-pagination> -->
              </div>
            </div>
            <listNone v-if="!addrList.length" :text="$t('addrmanage.t27')" />
          </div>
        </div>
      </div>
    </div>
    <check-pay-pass ref="checkPayPass" @checkPassDone="confirmAdd" />
    <pop v-if="showAddPop" @input="showAddPop=false;">
      <template slot="header">{{ $t("addrmanage.t8") }}111</template>
      <template slot="content">
        <div class="list_container">
          <div class="item_col">
            <div class="name">{{ $t("addrmanage.t2") }}</div>
            <div class="col">
              <div class="select_box">
                <el-select
                  v-model="addParams.coinId"
                  :placeholder="$t('addrmanage.t7')"
                  @change="tabCoin()"
                >
                  <el-option
                    v-for="item in coinList"
                    :key="item.coinId"
                    :label="item.unit"
                    :value="item.coinId"
                    :disabled="item.disabled"
                  >
                  </el-option>
                </el-select>
              </div>
            </div>
          </div>
          <div class="item_col">
            <div class="name">{{ $t("addrmanage.t3") }}</div>
            <div class="col">
              <div class="select_box">
                <el-select
                  v-model="addParams.mainNetId"
                  :placeholder="$t('addrmanage.t7')"
                >
                  <el-option
                    v-for="item in curCoinData.mainNet"
                    :key="item.mainNetId"
                    :label="item.mainNetId"
                    :value="item.mainNetId"
                  >
                  </el-option>
                </el-select>
              </div>
            </div>
          </div>
          <div class="item_col">
            <div class="name">{{ $t("addrmanage.t4") }}</div>
            <div class="col three">
              <input
                class="col border three_input"
                v-model.trim="addParams.address"
                type="text"
              />
            </div>
          </div>
          <div class="item_col">
            <div class="name">{{ $t("addrmanage.t6") }}</div>
            <div class="col five">
              <input
                maxlength="20"
                class="col border five_input"
                v-model.trim="addParams.remark"
                type="text"
              />
            </div>
          </div>
        </div>
        <!-- <div
          class="add_addr_btn"
          :class="addParams.address && addParams.remark ? 'blue' : ''"
          @click.stop="toAdd()"
        >
          {{ $t("addrmanage.t8") }}
        </div> -->
      </template>
      <template slot="footer">
        <div class="popBtn">
          <div
            class="foure_block"
            :class="addParams.address && addParams.remark ? 'blue' : ''"
            @click.stop="toAdd()"
          >
            {{ $t("addrmanage.t8") }}
          </div>
        </div>
      </template>
    </pop>
    <!-- <confirm-pop
      ref="confirmPop"
      :tipText="$t('addrmanage.t38')"
      :cancelText="$t('addrmanage.t36')"
      :confirmText="$t('addrmanage.t37')"
      @toConfirm="toDel"
    /> -->

    <!-- 未设置资金密码提示框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="$t('express.t33')"
      :visible.sync="showAddPayPop"
      custom-class="addr_mask_card"
      width="418px"
      center
    >
      <div class="ad_card_block">
        <div class="no_payment_tip">
          {{ $t("addrmanage.t33") }}
        </div>
        <div class="three_btn" @click.stop="toSetPayPass()">
          {{ $t("addrmanage.t34") }}
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import vueQr from "vue-qr";
import Myutils from "@/lib/utils/myutils.js";
import pop from "@/components/dialog/index.vue"
export default {
  components: {
    vueQr,
    pop,
    checkPayPass: () => {
      return import("@/components/checkPayPass/index.vue");
    },
  },
  data() {
    return {
      showAddPayPop:false,
      showAddPop: false,
      // totalNum: 10,
      //new------------------
      isSubmit: false, //是否红色文本提示

      addParams: {
        coinId: "",
        mainNetId: "",
        address: "",
        label: "",
        remark: "",
        jyPwd: ""
      },

      coinList: [], //币种列表
      rightCoinList: [], //列表币种列表

      params: {
        coinId: "",
        pageNo: 1,
        pageSize: 100
      },

      curCoinData: {}, //当前币种
      // loading: false,
      addrList: [],
      // addId: "",
      delId: ""
    };
  },

  created() {
    this.getInputCoin();
  },
  methods: {
    // 分页
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.getAddrList();
    },
    toSetPayPass() {
      this.showAddPayPop = false;
      this.$router.push({ path: "/account/center" });
    },
    // 检查地址是否存在
    checkAddress() {
      var that = this;
      var sendParams = {};
      sendParams.address = this.addParams.address;
      sendParams.chainType = this.addParams.mainNetId;

      this.coinList.forEach(ele => {
        if (ele.coinId == this.addParams.coinId) {
          sendParams.unit = ele.unit;
        }
      });

      that.$Server.post("/ucenter/web/address/checkAddress", sendParams).then(res => {
        console.log("res.data", res.data);
        if (res.data.code == 0) {
          if (res.data.data) {
            // that.isShowCheckPop = !that.isShowCheckPop;
            that.$refs.checkPayPass.showPops();
          } else {
            that.$message.error(res.data.message);
          }
        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    copeAddress(value) {
      const copyMsg = Myutils.h5Copy(value);
      this.$message({
        type: copyMsg == 1 ? "success" : "error",
        message:
          copyMsg == 1 ? this.$t("orderdetail.t70") : this.$t("orderdetail.t71")
      });
    },
    // 币种切换
    tabCoin() {
      this.coinList.forEach(ele => {
        if (ele.coinId == this.addParams.coinId) {
          this.curCoinData = ele;
          this.addParams.mainNetId = this.curCoinData.mainNet[0]
            ? this.curCoinData.mainNet[0].mainNetId
            : "";
        }
      });
    },
    // 下方表格币种选择下拉
    tabListCoin() {
      this.params.pageNo = 1;
      this.getAddrList();
    },

    back() {
      this.$router.go(-1);
    },

    // 确认添加地址
    confirmAdd(pass, type) {
      if (type && type == "del") {
        this.delAddrFace(pass, this.delId);
        return;
      }
      this.isSubmit = true;
      this.addParams.jyPwd = pass;
      this.addAddrFace();
    },
    // 添加按钮
    toAdd() {
      if (!this.addParams.address) {
        this.$message.error(this.$t("addrmanage.t25"));
        return;
      }
      if (!this.addParams.remark) {
        this.$message.error(this.$t("addrmanage.t32"));
        return;
      }

      console.log("addParams.mainNetId", this.addParams.mainNetId);
      console.log("addParams", this.addParams.address[0]);
      console.log("addParams", this.addParams.address[1].toUpperCase());

      // 只允许数字加字母
      var uPattern = /^[a-zA-Z0-9]{20,80}$/;

      if (!uPattern.test(this.addParams.address)) {
        this.$message.error(this.$t("addrmanage.t35"));
        return;
      }

      // if (this.addParams.address.length < 20) {
      //   this.$message.error(this.$t("addrmanage.t35"));
      //   return;
      // }

      if (
        this.addParams.mainNetId == "TRC20" &&
        this.addParams.address[0].toUpperCase() != "T"
      ) {
        this.$message.error(this.$t("addrmanage.t35"));
        return;
      }

      if (
        this.addParams.mainNetId == "ERC20" &&
        (this.addParams.address[0] != "0" ||
          this.addParams.address[1].toUpperCase() != "X")
      ) {
        this.$message.error(this.$t("addrmanage.t35"));
        return;
      }
      //   if (
      //   this.addParams.mainNetId == "BTC" &&
      //   this.addParams.address[0] != "1"
      // ) {
      //   this.$message.error(this.$t("addrmanage.t35"));
      //   return;
      // }
      this.showAddPop = false;
      console.log(this.gloablUserInfo)
      if (this.gloablUserInfo.jyPassword != "1") {
        this.showAddPayPop = true;
        return;
      }
      this.checkAddress();
    },
    // 添加地址接口
    addAddrFace() {
      var that = this;
      this.addParams.chainType = this.addParams.mainNetId;
      that.$Server
        .post("/ucenter/web/address/addAddress", this.addParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.$message.success(res.data.message);
            that.getAddrList();
            // that.isShowCheckPop = false;
            that.addParams.address = "";
            that.addParams.remark = "";
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    },
    // 删除接口
    // toDelBtn(id) {
    //   this.delId = id;
    //   this.$refs.confirmPop.showPop();
    // },
    toDel(id) {
      var that = this;
      this.delId = id;
      if (this.gloablUserInfo.jyPassword != "1") {
        this.showAddPayPop = true;
        return;
      }
      that.$refs.checkPayPass.showPops("del");
    },
    delAddrFace(pass, id) {
      var that = this;

      console.log("删除接口", { jyPwd: pass, id: id });
      that.$Server
        .post("/ucenter/web/address/deleteAddress", { jyPwd: pass, id: id })
        .then(res => {
          console.log("删除接口-res.data", res.data);
          if (res.data.code == 0) {
            // var resData = res && res.data && res.data.data ? res.data.data : {};

            that.$message.success(res.data.message);
            that.getAddrList();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    },

    // 左边币种列表
    getInputCoin() {
      var that = this;

      that.$Server
        .post("/ucenter/web/coin/allowed", { type: 2 })
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];

            var tempRightCoinList = JSON.parse(JSON.stringify(resData));
            tempRightCoinList.unshift({
              coinId: -1,
              unit: that.$t("addrmanage.t31")
            });
            that.rightCoinList = tempRightCoinList;

            // 检查是否禁用
            resData.forEach(ele => {
              if (!ele.mainNet || ele.mainNet.length == 0) {
                ele.disabled = true;
              }
            });

            that.coinList = resData;

            // if (this.$route.query.couponId) {
            //   that.params.coinId = this.$route.query.couponId;
            // } else {
            // that.params.coinId = that.coinList[0].coinId;
            // }
            that.params.coinId = that.rightCoinList[0].coinId;
            that.getAddrList();

            resData.forEach(ele => {
              if (ele.coinId == this.$route.query.couponId) {
                that.curCoinData = ele;
              }
            });
            that.addParams.coinId = that.curCoinData.coinId;

            that.addParams.mainNetId =
              that.curCoinData.mainNet[
                this.$route.query.curChargeCoin
              ].mainNetId;
            this.addParams.coinId = this.$route.query.couponId;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 下方地址列表
    getAddrList() {
      var that = this;
      var sendParams = JSON.parse(JSON.stringify(that.params));
      if (sendParams.coinId == -1) {
        sendParams.coinId = "";
      }
      // sendParams.pageSize = 2;
      console.log("sendParams", sendParams);
      that.$Server
        .post("/ucenter/web/address/getAllList", sendParams)
        .then(res => {
          console.log("res", res.data);
          if (res.data.code == 0) {
            // that.loading = true;

            var resData = res && res.data && res.data.data ? res.data.data : [];
            that.addrList = resData;
            console.log("22222222222-resData", resData);
            // that.totalNum = resData.totalElements;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          that.$message.error(that.$t("http.t1"));
        });
    }
  }
};
</script>
<style lang="less" scoped>
.charge_page {
  padding-top: 24px;
  box-sizing: border-box;
  .charge_container {
    width: 1368px;
    margin: 0 auto;
    .content_block {
      box-sizing: border-box;
      width: 100%;

      .addr_bottom_block {
        width: 100%;
        min-height: 310px;
        background: #ffffff;
        .tit_row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-sizing: border-box;
          width: 100%;
          height: 71px;
          .text {
            font-size: 32px;
            font-weight: 500;
            color: rgba(0,0,0,0.85);
            line-height: 41px;
          }
          .right_text {
            display: flex;
            .select_box {
              width: 160px;
              height: 40px;
              /deep/ .el-select {
                height: 100%;
                .el-input {
                  height: 100%;
                  input {
                    height: 100%;
                    /* border-color: #F4F6F8; */
                    background: rgba(0,0,0,0.04);
                    border-radius: 20px;
                    border: 0;
                    outline: none;
                  }
                  .el-select__caret {
                    line-height: 36px;
                  }
                }
              }
            }
            .addShow{
              margin-left: 16px;
              display: flex;
              justify-content: center;
              align-items: center;
              width: 120px;
              height: 40px;
              background: var(--background-primary-color);
              border-radius: 20px;
              font-size: 14px;
              font-weight: 400;
              color: #FFFFFF;
              line-height: 22px;
            }
          }
        }
        .list_container {
          padding-top: 15px;
          box-sizing: border-box;
          width: 100%;
          .list_tit_row {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            .col {
              font-size: 14px;
              font-weight: 400;
              color: rgba(0,0,0,0.45);
              line-height: 18px;

              &.one {
                width: 188px;
              }
              &.two {
                width: 628px;
              }
              &.three {
                width: 232px;
              }
              &.four {
                text-align: right;
                flex: 1;
              }
            }
          }
          .list {
            width: 100%;
            .li {
              height: 66px;
              background: #ffffff;
              display: flex;
              align-items: center;
              border-bottom: 1px solid #F4F6F8;
              font-size: 14px;
              font-weight: 400;
              color: rgba(0,0,0,0.85);
              line-height: 18px;
              .nostyle {
                border: none;
                padding: 0;
                &:hover {
                  background: none;
                }
              }
              .one {
                width: 188px;
              }
              .two {
                display: flex;
                align-items: center;
                width: 628px;
                .left_qr_box {
                  position: relative;
                  top: 0;
                  left: 0;
                  margin-right: 6px;
                  width: 16px;
                  height: 16px;
                  overflow: hidden;
                  &:hover {
                    overflow: visible;
                    // .max_qr {
                    //   top: 0px;
                    //   left: 20px;
                    // }
                  }
                  .min_qr {
                    cursor: pointer;
                    width: 16px;
                    height: 16px;
                  }
                  .max_qr {
                    position: absolute;
                    z-index: 9999;
                    top: 40px;
                    left: 50%;
                    transform: translateX(-50%);
                    img {
                      width: 100px;
                      height: 100px;
                    }
                  }
                }
              }
              .three {
                width: 232px;
              }
              .four {
                text-align: right;
                flex: 1;
              }
              .one_row {
                font-size: 16px;

                font-weight: 500;
                color: #666666;
                &.four {
                  color:var(--font-primary-color);
                  cursor: pointer;
                }
              }
            }
          }
          .pagination_row {
            width: 100%;
            text-align: right;
            margin-top: 24px;
          }
        }
      }
    }
  }
  .trade_mask_card {
    border-radius: 12px;
    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: #333333;
      }
    }
    .el-dialog__body {
      padding-top: 14px;
    }
    .addr_mask_card_block {
      width: 100%;
      background-color: #ffffff;

      .row_style {
        margin-bottom: 28px;
        .flex-right {
          margin-bottom: 10px;
          width: 370px;
          display: flex;
          justify-content: flex-end;
          .right-send {
            margin-right: 15px;
          }
        }
        .input_box {
          width: 370px;
          height: 32px;
          border-radius: 6px;
          border: 1px solid #f1f1f1;
          display: flex;
          align-items: center;
          input {
            flex: 1;
            padding: 0 14px;
            box-sizing: border-box;
            height: 30px;
            border: none;
            outline: none;
          }
          .all_btn {
            cursor: pointer;
            margin: 0 16px;
            box-sizing: border-box;
            font-size: 12px;

            font-weight: 500;
            // color: #999999;
            color:var(--font-primary-color);
            .green {
              color: #999;
            }
          }
          .send_btn {
            padding: 0 14px;
            font-size: 12px;

            font-weight: 500;
            color: #999999;
            cursor: pointer;
          }
        }
        .input_tip {
          line-height: 20px;
          width: 100%;
          font-size: 10px;

          font-weight: 500;
          color: #e45555;
        }
        .input_text {
          width: 100%;
          line-height: 20px;
          font-size: 10px;

          font-weight: 500;
          color: #999999;
        }
      }
      .three_btn {
        width: 370px;
        height: 40px;
        line-height: 40px;
        text-align: center;
        color: #ffffff;
        background: var( --background-primary-color);
        border-radius: 6px;
        cursor: pointer;
      }
    }
  }
  .addr_mask_card {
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
      padding-top: 0px;

      // 内容区
      .ad_card_block {
        width: 100%;
        background-color: #ffffff;

        .second_row {
          margin: 24px 0 16px;
          .li {
            margin-bottom: 10px;
            font-size: 14px;
            font-family: PingFangSC-Semibold, PingFang SC;
            font-weight: 500;
            color: #666666;
            display: flex;
            align-items: center;
            span {
              margin-right: 6px;
              font-weight: 600;
              color:var(--font-primary-color);
            }
          }
        }
        .no_payment_tip {
          margin: 30px 0 40px;
          width: 100%;
          text-align: center;
          font-size: 14px;
          font-family: PingFangSC-Semibold, PingFang SC;
          font-weight: 500;
          color: #666666;
        }
        .three_btn {
          margin-top: 26px;
          width: 370px;
          height: 40px;
          line-height: 40px;
          text-align: center;
          color: #ffffff;
          background: var( --background-primary-color);
          border-radius: 6px;
          cursor: pointer;
        }
      }
    }
  }
}
.list_container {
  box-sizing: border-box;
  width: 100%;
  .item_col{
    margin-top: 24px;
    &:first-child{
      margin-top: 0;
    }
    .name{
      font-size: 14px;
      font-weight: 400;
      color: rgba(0,0,0,0.45);
      line-height: 17px;
      margin-bottom: 8px;
    }
    .col{
      /deep/ .el-select{
        width: 100%;
        height: 40px;
        background: #FFFFFF;
        input{
          border-radius: 20px;
          border: 1px solid rgba(0,0,0,0.15);
        }
      }
      input{
        width: 100%;
        height: 40px;
        background: #FFFFFF;
        border-radius: 20px;
        border: 1px solid rgba(0,0,0,0.15);
        padding: 0 15px;
        box-sizing: border-box;
      }
    }
  }
}
.popBtn{
  border-top: 1px solid rgba(0,0,0,0.06);;
  padding: 10px 24px;
  display: flex;
  justify-content: flex-end;
  .foure_block {
    cursor: pointer;
    height: 32px;
    background: var(--background-primary-color);
    border-radius: 16px;
    padding: 0 21px;
    box-sizing: border-box;
    height: 32px;
    line-height: 32px;
    color: #ffffff;
    font-size: 14px;
    font-weight: 400;
    &:hover {
      opacity: .85;
    }
    &:active{
      opacity: 1;
    }
  }
}
</style>
