<template>
  <div class="change_paypass_page">
    <!-- 确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="popTitle"
      :visible.sync="isShowOptionPop"
      custom-class="account_mask_card"
      width="418px"
      center
    >
      <!-- 修改资金密码 ---步骤1---输入原密码-->
      <div class="center_card_block" v-if="step == 1">
        <div class="second-tip">
          <img src="@/assets/imgs/currency/tip.png" alt="" />
          <div >
            {{ $t("chapaypass.t15") }}
          </div>
        </div>

        <div class="three_row_inputs">
          <div class="select_item paypass">
            <div class="first">{{ $t("chapaypass.t1") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  v-if="showOldPayPass"
                  minlength="8"
                  maxlength="12"
                  type="text"
                  v-model.trim="oldPayPass"
                  :placeholder="$t('chapaypass.t2')"
                />
                <input
                  v-if="!showOldPayPass"
                  minlength="8"
                  maxlength="12"
                  type="password"
                  v-model.trim="oldPayPass"
                  :placeholder="$t('chapaypass.t2')"
                />
                <span
                  v-if="!showOldPayPass"
                  class="eye iconfont icon-eye-slash"
                  @click.stop="showOldPayPass = !showOldPayPass"
                ></span>
                <span
                  v-if="showOldPayPass"
                  class="eye iconfont icon-eyes"
                  @click.stop="showOldPayPass = !showOldPayPass"
                ></span>
              </div>
            </div>
            <div class="three_tip" v-if="showOldPayPassTip && !oldPayPass">
              {{ $t("chapaypass.t3") }}
            </div>
            <div class="three_tip" v-else></div>
          </div>
        </div>
        <div class="aabtn">
          <div class="three_btn" @click="subOldPayPass()">
            {{ $t("chapaypass.t4") }}
          </div>
        </div>

      </div>

      <!-- 修改资金密码 ---步骤2---输入新密码-->
      <div class="center_card_block" v-if="step == 2">
        <div class="three_row_inputs">
          <div class="select_item paypass">
            <div class="first">{{ $t("chapaypass.t16") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  v-if="showPayPass"
                  minlength="8"
                  maxlength="12"
                  type="text"
                  v-model.trim="payPassParams.payPass"
                  :placeholder="$t('chapaypass.t5')"
                />
                <input
                  v-if="!showPayPass"
                  minlength="8"
                  maxlength="12"
                  type="password"
                  v-model.trim="payPassParams.payPass"
                  :placeholder="$t('chapaypass.t5')"
                />
                <span
                  v-if="!showPayPass"
                  class="eye iconfont icon-eye-slash"
                  @click.stop="showPayPass = !showPayPass"
                ></span>
                <span
                  v-if="showPayPass"
                  class="eye iconfont icon-eyes"
                  @click.stop="showPayPass = !showPayPass"
                ></span>
              </div>
            </div>
            <div class="pass_tip">{{ $t("chapaypass.t6") }}</div>
            <div
              class="three_tip"
              v-show="showPopTextTip && !payPassParams.payPass"
            >
              {{ $t("chapaypass.t7") }}
            </div>
          </div>

          <div class="select_item paypass">
            <div class="first">{{ $t("chapaypass.t17") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  v-if="showAgainPayPass"
                  minlength="8"
                  maxlength="12"
                  type="text"
                  v-model.trim="payPassParams.againPayPass"
                  :placeholder="$t('chapaypass.t8')"
                />
                <input
                  v-if="!showAgainPayPass"
                  minlength="8"
                  maxlength="12"
                  type="password"
                  v-model.trim="payPassParams.againPayPass"
                  :placeholder="$t('chapaypass.t8')"
                />
                    <span
                  v-if="!showAgainPayPass"
                  class="eye iconfont icon-eye-slash"
                  @click.stop="showAgainPayPass = !showAgainPayPass"
                ></span>
                <span
                  v-if="showAgainPayPass"
                  class="eye iconfont icon-eyes"
                  @click.stop="showAgainPayPass = !showAgainPayPass"
                ></span>
              </div>
            </div>
            <div class="pass_tip">{{ $t("chapaypass.t6") }}</div>
            <div
              class="three_tip"
              v-show="showPopTextTip && !payPassParams.againPayPass"
            >
              {{ $t("chapaypass.t9") }}
            </div>
          </div>
        </div>

        <div class="aabtn">
          <div class="three_btn" @click="subNewPayPass()">
            {{ $t("chapaypass.t10") }}
          </div>
        </div>

      </div>
    </el-dialog>
  </div>
</template>

<script>
import md5 from "md5";
export default {
  data() {
    return {
      showPayPass: false,
      showOldPayPass: false,
      showAgainPayPass: false,
      oldPayPass: "", //原密码
      payPassParams: {
        payPass: "",
        againPayPass: "",
        token: ""
      },
      popTitle: this.$t("chapaypass.t11"),
      isShowOptionPop: false,
      popType: 4,
      showOldPayPassTip: false,
      showPopTextTip: false,
      step: 1,
      dataFile: {
        jyPasswordVerify: 1
      }
    };
  },
  watch: {
    isShowOptionPop(value) {
      if (!value) {
        this.showPopTextTip = false;
        this.showOldPayPassTip = false;
        this.step = 1;
        this.oldPayPass = "";
        this.showOldPayPass = false;
        this.showPayPass = false;
        this.showAgainPayPass = false;
        this.payPassParams = {
          payPass: "",
          againPayPass: "",
          token: ""
        };
      }
    }
  },
  methods: {
    showPayPassPop() {
      this.isShowOptionPop = true;
    },
    //   提交旧密码按钮
    subOldPayPass() {
      var that = this;
      if (!this.oldPayPass) {
        this.showOldPayPassTip = true;
        return;
      }

      var sendPass = md5(this.oldPayPass);
      // var sendPass = this.oldPayPass;

      that.$Server
        .post("/ucenter/web/update/jyPassword1", { password: sendPass })
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : "";
            that.payPassParams.token = resData;
            that.step = 2;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 提交新密码按钮
    subNewPayPass() {
      var that = this;
      //   密码非空
      if (!this.payPassParams.payPass || !this.payPassParams.againPayPass) {
        this.showPopTextTip = true;
        return;
      }
      // 密码长度
      if (this.payPassParams.payPass.length < 8) {
        this.$message.error(this.$t("chapaypass.t12"));
        return;
      }
      if (this.payPassParams.payPass.length > 12) {
        this.$message.error(this.$t("chapaypass.t13"));
        return;
      }
      // 密码是否一致
      if (this.payPassParams.payPass != this.payPassParams.againPayPass) {
        this.$message.error(this.$t("chapaypass.t14"));
        return;
      }

      var sendNewParams = {};
      sendNewParams.password = md5(this.payPassParams.payPass);
      sendNewParams.token = this.payPassParams.token;

      that.$Server
        .post("/ucenter/web/update/jyPassword2", sendNewParams)
        .then(res => {
          if (res.data.code == 0) {
            that.isShowOptionPop = false;
            that.$emit("reget");
            that.$message.success(res.data.message);
          } else {
            that.$message.error(res.data.message);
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
.change_paypass_page {
  .account_mask_card {
    border-radius: 12px;
    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: var(--font-title);
      }
      .el-dialog__headerbtn {
        .el-dialog__close {
          color: var(--font-hint);
        }
      }
    }
    .el-dialog__body {
      padding-top: 14px;

      // 内容区
      .center_card_block {
        width: 100%;
        background-color: var(--background-light);
        .second-tip {
          margin: 0 0 20px;
          padding: 0 10px;
          box-sizing: border-box;
          width: 100%;
          min-height: 30px;
          background: var(--background-error-light);
          border-radius: 6px;
          border: 1px solid var(--status-error);
          display: flex;
          align-items: center;
          font-size: 12px;
          color: var(--status-error);

          img {
            margin-right: 8px;
            width: 16px;
            height: 16px;
          }
          .text {
            font-size: 12px;
            line-height: 20px;
            font-weight: 500;
            color: var(--font-title);
          }
        }
        .first_row {
          margin-bottom: 40px;
          padding: 0 10px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          height: 30px;
          background: var(--background-warning-light);
          border-radius: 6px;
          border: 1px solid var(--border-warning);

          font-size: 12px;

          font-weight: 500;
          color: var(--font-subtitle);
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
              color: var(--font-subtitle);
              &.flex {
                display: flex;
                align-items: center;
                justify-content: space-between;
                .right {
                  font-size: 10px;

                  font-weight: 500;
                  color: var(--font-subtitle);
                }
              }
            }
            .second {
              width: 100%;
              height: 38px;
              border-radius: 20px;

              .border_input {
                display: flex;
                align-items: center;
                width: 100%;
                height: 38px;
                border: 1px solid var(--border-grey);
                box-sizing: border-box;
                border-radius: 20px;
                background-color: var(--background-input-gray);
                &.no_border {
                  border: none;
                  input {
                    margin-left: 10px;
                    flex: 1;
                    height: 32px;
                    border: 1px solid var(--border-light);
                  }
                }
                .el-dropdown {
                  width: 84px;
                  height: 32px;
                  border-radius: 6px;
                  border: 1px solid var(--border-light);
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
                    color: var(--font-subtitle);
                  }
                }
                input {
                  border-radius: 16px;
                  box-sizing: border-box;
                  flex: 1;
                  padding-left: 12px;
                  line-height: 38px;
                  height: 38px;
                  outline: none;
                  border: none;
                  font-size: 12px;
                  background-color: var(--background-input-gray);
                  font-weight: 500;
                  color: var(--font-white);
                }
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
                    border: 1px solid var(--border-light);
                    font-size: 12px;

                    font-weight: 500;
                    color: var(--font-hint);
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
              color: var(--font-subtitle);
            }
            .three_tip {
              height: 24px;
              line-height: 24px;
              margin-top: 2px;
              font-size: 10px;

              font-weight: 500;
              color: var(--font-error);
            }
            .eye {
              margin-right: 14px;
              color: var(--font-white);
              cursor: pointer;
            }
          }
        }

        .aabtn {
          display: flex;
          justify-content: flex-end;
        }
        .three_btn {
          &.conversion {
            margin-top: 136px;
          }
          padding: 0 10px;
          width: 100%;
          height: 32px;
          line-height: 32px;
          text-align: center;
          color: var(--font-black);
          background: var(--background-primary-color);
          border-radius: 20px;
          cursor: pointer;

        }
        .author_first {
          margin-bottom: 12px;
          font-size: 12px;

          font-weight: 500;
          color: var(--font-subtitle);
        }
        .author_second {
          font-size: 12px;

          font-weight: 500;
          color: var(--font-subtitle);
        }
        .author_three {
          margin-top: 42px;
          width: 100%;
          display: flex;
          justify-content: center;
          .img {
            width: 150px;
            height: 150px;
            background-color: var(--background-secondary);
          }
        }
      }
    }
  }
}
/deep/ .el-dialog {
  .el-dialog__header{
   
  }
  .el-dialog__body{
    padding-bottom: 0;
    .aabtn{
      width: 100%;
      margin: 0 -25px;
      padding: 0 25px 20px 25px;
      display: flex;
      justify-content: flex-end;
      margin-top: 16px;
      .three_btn{
        width: 100% !important;
        height: 38px;
        background: var(--background-primary-color);
        border-radius: 16px !important;
        padding: 0 21px;
        display: flex;
        align-items: center;
        font-size: 14px;
        font-weight: 400;
        color: var(--font-black);
        line-height: 38px;

        &.cancle_btn{
          background: var(--background-light-grey);
          color: var(--font-title);
        }
      }
      .three_bt+.three_bt{
        margin-left: 16px;
      }
    }
  }
}
.fa-style{
  .change_paypass_page .account_mask_card .el-dialog__body .center_card_block .second-tip img{
    margin-right: 0;
    margin-left: 8px;
  }
  .change_paypass_page .account_mask_card .el-dialog__body .center_card_block .three_row_inputs .select_item .eye{
    margin-right:0;
    margin-left:14px;
  }
  .change_paypass_page .account_mask_card .el-dialog__body .center_card_block .three_row_inputs .select_item .second .border_input input{
    padding-right: 12px;
    padding-left: 0;
  }
}
</style>
