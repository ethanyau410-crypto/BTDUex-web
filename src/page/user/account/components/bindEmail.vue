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
      <!--  输入邮箱账号 -->
      <div class="center_card_block" v-if="step == 1">
        <div class="three_row_inputs">
          <div class="select_item">
            <div class="first flex">{{ $t("changeemail.t22") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  type="text"
                  :placeholder="$t('changeemail.t23')"
                  v-model="sendCodeParams.replaceObj"
                />
              </div>
            </div>
            <div
              class="three_tip"
              v-if="showOldPayPassTip && !sendCodeParams.code"
            >
              {{ $t("changeemail.t2") }}
            </div>
          </div>
          <div class="select_item">
            <div class="first flex">{{ $t("changeemail.t3") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  type="text"
                  maxlength="6"
                  :placeholder="$t('changeemail.t3')"
                  v-model="sendCodeParams.code"
                />

                <div class="all_btn" :disabled="smsEmailBtnDisabled">
                  <!-- <span
                    @click.stop="getEmailCode()"
                    v-if="!smsEmailBtnDisabled"
                    >{{ $t("changeemail.t4") }}</span
                  > -->
                  <el-button
                    v-if="!smsEmailBtnDisabled"
                    @click.stop="openGee()"
                    :loading="emailSendLoading"
                    >{{ $t("switchver.t8") }}</el-button
                  >
                  <span v-else class="green sms-code-resend"
                    >{{ $t("changeemail.t5") }}({{ codeEmailSeconds }})
                  </span>
                </div>
              </div>
            </div>
            <div
              class="three_tip"
              v-if="showOldPayPassTip && !sendCodeParams.codeEmail"
            >
              {{ $t("changeemail.t6") }}
            </div>
          </div>
        </div>
        <div class="aabtn">
          <div class="three_btn" @click.stop="subCode()">
            {{ $t("changeemail.t7") }}
          </div>
        </div>
      </div>
      <geetest ref="geetest" @toLogin="tempLogin" v-if="isShowGeeTest" />
    </el-dialog>
  </div>
</template>

<script>
import geetest from "@/components/geetest/geetest";
import md5 from "md5";
import moment from "moment";
export default {
  data() {
    return {
      codeEmailSeconds: 60, // 验证码发送时间间隔
      smsEmailBtnDisabled: false,

      emailTimer: null,

      emailSendLoading: false, //发送验证码loading

      popTitle: this.$t("changeemail.t21"),
      isShowOptionPop: false,
      popType: 4,
      showOldPayPassTip: false,
      showPopTextTip: false,
      showPayPass: false,
      step: 1,
      sendCodeParams: {
        replaceObj: "",
        code: "",
        type: 2
      },
      payPassParams: {
        token: ""
      },
      isShowGeeTest:true
    };
  },
  components: {
    geetest
  },
  watch: {
    isShowOptionPop(value) {
      this.isShowGeeTest = value
      if (!value) {
        this.showPopTextTip = false;
        this.showOldPayPassTip = false;
        this.sendCodeParams.replaceObj = "";
        this.sendCodeParams.code = "";

        if (this.emailTimer) {
          clearInterval(this.emailTimer);
          this.emailTimer = null;
          this.smsEmailBtnDisabled = false;
          this.codeEmailSeconds = 60;
        }
      }
    }
  },

  methods: {
    openGee(){
      if(this.$store.state.user.geetestInfo.open == true){
        if (!this.sendCodeParams.replaceObj) {
          this.$message.error(this.$t("changeemail.t24"));
          return;
        }
        if (this.sendCodeParams.replaceObj.indexOf("@") == -1) {
          this.$message.error(this.$t("changeemail.t15"));
          return;
        }
        this.$refs.geetest.checkGee();
      }else{
        this.getEmailCode()
      }

    },
    tempLogin(data){
      this.getEmailCode(data)
    },
    //邮箱验证码倒计时---保留
    handleSmsEmailTime(time) {
      if (this.emailTimer) {
        clearInterval(this.emailTimer);
        this.emailTimer = null;
      }
      if (time > 0) {
        this.codeEmailSeconds = time;
        this.smsEmailBtnDisabled = true;
      }

      this.emailTimer = setInterval(() => {
        if (time <= 1) {
          clearInterval(emailTimer);
          this.smsEmailBtnDisabled = false;
          this.codeEmailSeconds = 60;
        } else {
          time--;
          this.codeEmailSeconds = time;
          this.smsEmailBtnDisabled = true;
        }
      }, 1000);
    },
    showPop() {
      this.isShowOptionPop = true;
    },

    // 发送邮箱验证码
    getEmailCode(data) {
      let that = this;

      this.emailSendLoading = true;
      that.$Server
        .post("/ucenter/web/bind/email/send/code", {
          account: that.sendCodeParams.replaceObj,
          ...data
          // module: "bind_email",
        })
        .then(res => {
          that.emailSendLoading = false;
          if (res.data.code == 0) {
            that.$message({
              message: that.$t("changeemail.t14"),
              type: "success"
            });
            that.smsEmailBtnDisabled = true;
            localStorage.setItem("payPassEmailTime", moment().valueOf() / 1000);
            that.handleSmsEmailTime(60);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    //   提交绑定邮箱
    subCode() {
      var that = this;

      if (!this.sendCodeParams.replaceObj) {
        that.$message.error(that.$t("changeemail.t20"));
        return;
      }
      if (this.sendCodeParams.replaceObj.indexOf("@") == -1) {
        that.$message.error(that.$t("changeemail.t15"));
        return;
      }
      if (!this.sendCodeParams.code) {
        that.$message.error(that.$t("changeemail.t16"));
        return;
      }

      that.sendCodeParams.bindObj = that.sendCodeParams.replaceObj;
      that.$Server
        // .post("/ucenter/web/bind/replace", this.sendCodeParams)
        .post("/ucenter/web/bind/email", this.sendCodeParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : "";
            that.$emit("reget");
            that.isShowOptionPop = false;
            that.$message.success(res.data.message);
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
      if (this.payPassParams.payPass.length < 6) {
        this.$message.error(this.$t("changeemail.t17"));
        return;
      }
      if (this.payPassParams.payPass.length > 20) {
        this.$message.error(this.$t("changeemail.t18"));
        return;
      }
      // 密码是否一致
      if (this.payPassParams.payPass != this.payPassParams.againPayPass) {
        this.$message.error(this.$t("changeemail.t19"));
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
            this.step = 1;
            that.payPassParams.payPass = "";
            that.payPassParams.againPayPass = "";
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
                border-radius: 16px;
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
                  border-radius: 16px;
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
                  border-radius: 16px;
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
              height: 24px;
              line-height: 24px;
              margin-top: 2px;
              font-size: 10px;

              font-weight: 500;
              color: #e45555;
            }
            .eye {
              margin-right: 14px;
              color: #b2c9db;
              cursor: pointer;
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
      .el-button{
        padding:0;
        &:hover{
          background: none;
        }
      }
    }
  }
}
</style>
