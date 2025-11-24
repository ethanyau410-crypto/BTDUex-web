<template>
  <div class="change_paypass_page">
    <!-- 确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="popTitle"
      :visible.sync="isShowOptionPop"
      custom-class="account_mask_card"
      :width="dialogWidth"
      center
    >
      <!--  步骤1---安全验证 -->
      <div class="center_card_block">
        <div class="three_row_inputs">
          <div class="select_item" v-if="phoneFlag">
            <div class="first flex">
              {{ $t("switchver.t1") }}
              <div class="voice-code right-send">
                <el-button
                  class="code-button"
                  v-if="!smsPhoneBtnDisabled"
                  @click.stop="senVoiceOldPhoneCode()"
                  :loading="voicePhoneSendLoading"
                  >{{ $t("accountcenter.t81") }}</el-button
                >
              </div>
            </div>
            <div class="second">
              <div class="border_input">
                <input
                  type="text"
                  maxlength="6"
                  v-model="verifyCodeParams.codePhone"
                />

                <div class="all_btn" :disabled="smsPhoneBtnDisabled">
                  <el-button
                    v-if="!smsPhoneBtnDisabled"
                    @click.stop="senVerifyCodeFace(1)"
                    :loading="phoneSendLoading"
                    >{{ $t("switchver.t2") }}</el-button
                  >
                  <span v-else class="green sms-code-resend"
                    >{{ $t("switchver.t3") }}({{ codePhoneSeconds }})
                  </span>
                </div>
              </div>
            </div>
            <div
              class="three_tip"
              v-if="showOldPayPassTip && !verifyCodeParams.codePhone"
            >
              {{ $t("switchver.t4") }}
            </div>
            <div class="three_tip" style="color: #999">
              {{ $t("switchver.t5") }} {{ userInfo.phone }}
              {{ $t("switchver.t6") }}
            </div>
          </div>

          <div class="select_item" v-if="emailFlag">
            <div class="first flex">{{ $t("switchver.t7") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  type="text"
                  maxlength="6"
                  v-model="verifyCodeParams.codeEmail"
                />

                <div class="all_btn" :disabled="smsEmailBtnDisabled">
                  <el-button
                    type="text"
                    v-if="!smsEmailBtnDisabled"
                    @click.stop="senVerifyCodeFace(2)"
                    :loading="emailSendLoading"
                    >{{ $t("switchver.t8") }}</el-button
                  >
                  <span v-else class="green sms-code-resend"
                    >{{ $t("switchver.t3") }}({{ codeEmailSeconds }})
                  </span>
                </div>
              </div>
            </div>
            <div
              class="three_tip"
              v-if="showOldPayPassTip && !verifyCodeParams.codeEmail"
            >
              {{ $t("switchver.t9") }}
            </div>
            <div class="three_tip" style="color: #999">
              {{ $t("switchver.t10") }} {{ userInfo.email }}
              {{ $t("switchver.t6") }}
            </div>
          </div>

          <div class="select_item" v-if="googleFlag">
            <div class="first flex">{{ $t("switchver.t23") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  type="text"
                  maxlength="6"
                  v-model="verifyCodeParams.codeGoogle"
                />
              </div>
            </div>
            <div
              class="three_tip"
              v-if="showOldPayPassTip && !verifyCodeParams.codeGoogle"
            >
              {{ $t("switchver.t9") }}
            </div>
            <div class="three_tip" style="color: #999">
              {{ $t("switchver.t25") }}
            </div>
          </div>
        </div>
        <div class="aabtn">
          <div class="three_btn" @click.stop="removeGoogleFace()">
            {{ $t("switchver.t11") }}
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import moment from "moment";
import { mapGetters } from "vuex";
export default {
  props: {
    verifyTypeData: {
      type: Object,
      default: () => {
        return {};
      }
    }
  },
  data() {
    return {
      emailFlag: false,
      phoneFlag: false,
      googleFlag: false,
      userInfo: {},

      codePhoneSeconds: 60, // 验证码发送时间间隔
      codeNewPhoneSeconds: 60, //新手机验证码时间间隔
      smsPhoneBtnDisabled: false,
      codeEmailSeconds: 60, // 验证码发送时间间隔
      smsEmailBtnDisabled: false,
      smsNewPhoneBtnDisabled: false,

      phoneSendLoading: false, //发送验证码loading
      voicePhoneSendLoading: false, //发送验证码loading
      emailSendLoading: false, //发送验证码loading

      phoneTimer: null,
      emailTimer: null,
      newPhoneTimer: null,
      popTitle: this.$t("changeemail.t13"),
      isShowOptionPop: false,

      showOldPayPassTip: false,
      showPopTextTip: false,
      showPayPass: false,

      // new
      verifyCodeParams: {
        codePhone: "",
        codeEmail: "",
        codeGoogle: ""
      }
      // new--end----
    };
  },
  computed: {
    ...mapGetters(["language"]),
    dialogWidth() {
      const uzatmas = ['de-de', 'fr-fr', 'pt-br', 'es-mx', 'tr-tr']
      if (uzatmas.includes(this.language)) {
        return "540px";
      } else {
        return "420px";
      }
    }
  },
  watch: {
    isShowOptionPop(value) {
      if (!value) {
        this.showPopTextTip = false;
        this.showOldPayPassTip = false;
        this.verifyCodeParams.codePhone = "";
        this.verifyCodeParams.codeEmail = "";
        this.verifyCodeParams.codeGoogle = "";

        this.handleSmsPhoneTime(0);
        this.handleSmsEmailTime(0);
      }
    }
  },

  methods: {
    //手机验证码倒计时---保留
    handleSmsPhoneTime(time) {
      if (this.phoneTimer) {
        clearInterval(this.phoneTimer);
        this.phoneTimer = null;
      }
      if (time > 0) {
        this.codePhoneSeconds = time;
        this.smsPhoneBtnDisabled = true;
      }

      this.phoneTimer = setInterval(() => {
        if (time <= 1) {
          clearInterval(this.phoneTimer);
          this.phoneTimer = null;
          this.smsPhoneBtnDisabled = false;
          this.codePhoneSeconds = 60;
        } else {
          time--;
          this.codePhoneSeconds = time;
          this.smsPhoneBtnDisabled = true;
        }
      }, 1000);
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
          clearInterval(this.emailTimer);
          this.emailTimer = null;
          this.smsEmailBtnDisabled = false;
          this.codeEmailSeconds = 60;
        } else {
          time--;
          this.codeEmailSeconds = time;
          this.smsEmailBtnDisabled = true;
        }
      }, 1000);
    },
    showPop(param) {
      this.isShowOptionPop = true;
      console.log("param", param);
      this.emailFlag = param.emailVerify == 1 ? true : false;
      this.phoneFlag = param.phoneVerify == 1 ? true : false;
      this.googleFlag = param.googleVerify == 1 ? true : false;
      this.userInfo = param;
    },

    senVoiceOldPhoneCode() {
      let that = this;
      var url = "/ucenter/web/send/code";

      that.voicePhoneSendLoading = true;

      that.$Server
        .post(url, {
          module: "switch",
          isCall: 0
        })
        .then(res => {
          that.voicePhoneSendLoading = false;
          if (res.data.code == 0) {
            that.$message({
              message: this.$t("changeemail.t14"),
              type: "success"
            });
            localStorage.setItem("sendOldPhoneTime", moment().valueOf() / 1000);
            that.handleSmsPhoneTime(60);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 发送安全验证码
    senVerifyCodeFace(type) {
      // type 1手机，2邮箱
      let that = this;
      var url = type == 1 ? "/ucenter/web/send/code" : "/ucenter/web/send/email/code";

      type == 1
        ? (this.phoneSendLoading = true)
        : (this.emailSendLoading = true);

      var sendParams =
        type == 1
          ? {
              module: "switch",
              isCall: 1
            }
          : {
              module: "switch"
            };

      that.$Server
        .post(url, sendParams)
        .then(res => {
          type == 1
            ? (this.phoneSendLoading = false)
            : (this.emailSendLoading = false);
          if (res.data.code == 0) {
            that.$message({
              message: this.$t("changeemail.t14"),
              type: "success"
            });
            if (type == 1) {
              localStorage.setItem(
                "sendOldPhoneTime",
                moment().valueOf() / 1000
              );
              that.handleSmsPhoneTime(60);
            } else if (type == 2) {
              localStorage.setItem(
                "senOldEmailTime",
                moment().valueOf() / 1000
              );
              that.handleSmsEmailTime(60);
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    //  解除谷歌绑定
    removeGoogleFace() {
      var that = this;
      var sendData = {
        emailCode: this.verifyCodeParams.codeEmail,
        phoneCode: this.verifyCodeParams.codePhone,
        googleCode: this.verifyCodeParams.codeGoogle
      };

      if (this.phoneFlag && !sendData.phoneCode) {
        that.$message.error(this.$t("switchver.t4"));
        return;
      }
      if (this.emailFlag && !sendData.emailCode) {
        that.$message.error(this.$t("switchver.t9"));
        return;
      }
      if (this.googleFlag && !sendData.googleCode) {
        that.$message.error(this.$t("switchver.t26"));
        return;
      }

      that.$Server
        .post("/ucenter/web/security/untie/google", sendData)
        .then(res => {
          if (res.data.code == 0) {
            that.isShowOptionPop = false;
            that.$message.success(that.$t(res.data.message));
            //重新获取页面信息
            that.$emit("reget");
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });

      this.$emit("weblogin", sendData);
    }
  }
};
</script>
<style lang="less" scoped>
.flex-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.left-country {
  display: flex;
  justify-content: center;
  align-items: center;
  .icon {
    margin-right: 10px;
  }
}
/deep/ .el-dropdown-menu__item{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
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
        background-color: unset;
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
              height: 44px;
              border-radius: 32px;

              .border_input {
                display: flex;
                align-items: center;
                width: 100%;
                height: 42px;
                background-color: var(--background-input-gray);
                border: 1px solid var(--border-tag-gray);
                box-sizing: border-box;
                border-radius: 32px;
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
                  line-height: 30px;
                  height: 32px;
                  outline: none;
                  border: none;
                  font-size: 12px;
                  background-color: var(--background-input-gray);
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
                  .el-button {
                    padding-right: 0;
                  }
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
                    color:  var(--font-primary-color);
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
          .email-tip {
            margin-top: 10px;
            color: #999;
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
          color: #000000;
          background:  var(--background-primary-color);
          border-radius: 32px !important;
          font-weight: 500;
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
              &.padding-right {
                padding-right: 12px;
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
                  color:  var(--font-primary-color);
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
    }
  }
}
.search {
  //   position: fixed;
  background: #fff;
  // width: 232px;
  width: 100%;
  height: 43px;
  // padding: 5px;
  margin-bottom: 5px;
  box-sizing: border-box;
  .search_row {
    width: 90%;
    padding-right: 10px;
    box-sizing: border-box;
    //   width: 372px;
    height: 40px;
    margin: 0 auto;
    box-sizing: border-box;
    background: #ededed;
    border-radius: 6px;
    display: flex;
    align-items: center;

    .iconfont {
      margin-left: 10px;
      margin-right: 10px;
      color: #999999;
    }
    input {
      padding: 0;
      flex: 1;
      height: 100%;
      border: none;
      outline: none;
      background: #ededed;
      border-radius: 0 6px 6px 0;
      font-size: 14px;
    }
  }
}
</style>
