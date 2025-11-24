<template>
  <div class="foregt_pass_page">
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
      <div class="center_card_block" v-if="step == 1">
        <div class="three_row_inputs">
          <div class="select_item" v-if="phoneFlag">
            <div class="first flex">
              {{ $t("switchver.t1") }}
              <!-- <div class="voice-code right-send">
                <el-button
                  class="code-button"
                  v-if="!smsPhoneBtnDisabled"
                  @click.stop="senVoiceOldPhoneCode()"
                  :loading="voicePhoneSendLoading"
                  >{{ $t("accountcenter.t81") }}</el-button
                >
              </div> -->
            </div>
            <div class="second">
              <div class="border_input">
                <input
                  type="text"
                  maxlength="6"
                  v-model="verifyCodeParams.codePhone"
                />

                <div class="all_btn" :disabled="smsPhoneBtnDisabled">
                  <!-- <span
                    @click.stop="sendLoginPhoneCode(1)"
                    v-if="!smsPhoneBtnDisabled"
                    >{{ $t("switchver.t2") }}</span
                  > -->
                  <el-button
                    type="text"
                    v-if="!smsPhoneBtnDisabled"
                    @click.stop="sendLoginPhoneCode(1)"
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
                  <!-- <span
                    @click.stop="sendLoginEmailCode(2)"
                    v-if="!smsEmailBtnDisabled"
                    >{{ $t("switchver.t8") }}</span
                  > -->
                  <el-button
                    type="text"
                    v-if="!smsEmailBtnDisabled"
                    @click.stop="sendLoginEmailCode(2)"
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
          <div class="three_btn" @click.stop="submitCodeBtn()">
            {{ $t("switchver.t11") }}
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import myUtils from "@/lib/utils/myutils.js";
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

      phoneSendLoading: false, //发送验证码loading
      voicePhoneSendLoading: false, //发送验证码loading
      emailSendLoading: false, //发送验证码loading

      userInfo: {},

      areaCodeAll: [],
      areaCodeContent: "", //区号内容
      options: "",
      url: {
        replace: "/ucenter/web/bind/replace", //更换手机号，邮箱
        getLoginCode: "/ucenter/web/forget/phone/send/code"
      },
      codePhoneSeconds: 60, // 验证码发送时间间隔
      codeNewPhoneSeconds: 60, //新手机验证码时间间隔
      smsPhoneBtnDisabled: false,
      codeEmailSeconds: 60, // 验证码发送时间间隔
      smsEmailBtnDisabled: false,
      smsNewPhoneBtnDisabled: false,

      phoneTimer: null,
      emailTimer: null,
      newPhoneTimer: null,
      popTitle: this.$t("changeemail.t13"),
      isShowOptionPop: false,
      popType: 4,
      showOldPayPassTip: false,
      showPopTextTip: false,
      showPayPass: false,
      step: 1,
      phone: {
        //手机验证码
        phoneNum: "",
        areaCode: "+852",
        phoneCode: "",
        module: "bind_phone"
      },
      sendCodeParams: {
        //   phone:"",
        replaceObj: "",
        // oldcode: "",
        code: "",
        type: 2
      },
      payPassParams: {
        token: ""
      },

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

        this.phone.areaCode = "+852";
        this.phone.phoneNum = "";
        this.phone.phoneCode = "";

        this.step = 1;
        this.sendCodeParams = {
          replaceObj: "",
          // oldcode: "",
          code: "",
          type: 2
        };

        this.handleSmsPhoneTime(0);
        this.handleSmsEmailTime(0);
        this.handleNewSmsPhoneTime(0);

      }
    },
    verifyTypeData(value){
      console.log('9999',value)
    }
  },
  created() {

  },
  methods: {


    // 新手机验证码倒计时-
    handleNewSmsPhoneTime(time) {
      if (this.newPhoneTimer) {
        clearInterval(this.newPhoneTimer);
        this.newPhoneTimer = null;
      }
      if (time > 0) {
        this.codeNewPhoneSeconds = time;
        this.smsNewPhoneBtnDisabled = true;
      }
      this.newPhoneTimer = setInterval(() => {
        if (time <= 1) {
          clearInterval(this.newPhoneTimer);
          this.newPhoneTimer = null;
          this.smsNewPhoneBtnDisabled = false;
          this.codeNewPhoneSeconds = 60;
        } else {
          time--;
          this.codeNewPhoneSeconds = time;
          this.smsNewPhoneBtnDisabled = true;
        }
      }, 1000);
    },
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
    showPop(param, isPhone) {
      this.isShowOptionPop = true;

      this.emailFlag = this.$store.state.app.source == 0;
      this.phoneFlag = this.$store.state.app.source == 1;
      this.googleFlag = param.data.googleFlag || param.data.googleVerify == 1;
      this.userInfo = param.data;
      console.log(" this.userInfo", this.userInfo);
    },

    getLoginCode(param) {
      var that = this;

      that.$Server
        .post(that.url.getLoginCode, { account: param })
        .then(res => {
          if (res.data.code == 0) {
            console.log("11111");
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    sendLoginPhoneCode: myUtils.throttle(function(type) {
      this.senLoginCodeFace(type);
    }),
    sendLoginEmailCode: myUtils.throttle(function(type) {
      this.senLoginCodeFace(type);
    }),

    senVoiceOldPhoneCode() {
      let that = this;
      var url = "/ucenter/web/forget/phone/send/code";

      that.voicePhoneSendLoading = true;

      that.$Server
        .post(url, {
          req: that.userInfo.req,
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
    // 发送验证码
    senLoginCodeFace(type) {
      // type 1手机，2邮箱
      let that = this;
      var url =
        type == 1
          ? "/ucenter/web/forget/phone/send/code"
          : "/ucenter/web/forget/email/send/code";

      type == 1
        ? (that.phoneSendLoading = true)
        : (that.emailSendLoading = true);

      var sendParams =
        type == 1
          ? {
              req: that.userInfo.req,
              isCall: 1
            }
          : {
              req: that.userInfo.req
            };
      that.$Server
        .post(url, {...sendParams,...this.verifyTypeData.verifyData})
        .then(res => {
          type == 1
            ? (that.phoneSendLoading = false)
            : (that.emailSendLoading = false);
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

    // 提交安全验证验证码
    checkVerify() {
      var that = this;
      return that.$Server.post("/ucenter/web/bind/replaceVarify", {
        emailCode: this.verifyCodeParams.codeEmail,
        phoneCode: this.verifyCodeParams.codePhone,
        googleCode: this.verifyCodeParams.codeGoogle
        // type: 1,
      });
    },

    // 步骤1确定按钮
    submitCodeBtn() {
      if (this.phoneFlag && !this.verifyCodeParams.codePhone) {
        this.$message.error(this.$t("switchver.t4"));
        return;
      }

      if (this.emailFlag && !this.verifyCodeParams.codeEmail) {
        this.$message.error(this.$t("switchver.t9"));
        return;
      }
      if (this.googleFlag && !this.verifyCodeParams.codeGoogle) {
        this.$message.error(this.$t("switchver.t26"));
        return;
      }

      var sendData = {
        codeEmail: this.verifyCodeParams.codeEmail,
        codePhone: this.verifyCodeParams.codePhone,
        codeGoogle: this.verifyCodeParams.codeGoogle
      };
      this.checkVerifyCode(sendData);
      //   this.$emit("weblogin", sendData);
    },
    checkVerifyCode(data) {
      var that = this;
      var send = data;
      send.username = this.userInfo.forgetAccount;

      // newSend.code = newSend.codePhone || newSend.codeEmail;
      console.log(send,"====send==")
      that.$Server
        .post("/ucenter/web/retrieve/password1", send)
        .then(res => {
          if (res.data.code == 0) {
            console.log("password1", res.data.data);
            //   验证成功，进入新密码创建页面
            that.isShowOptionPop = false;
            that.$emit("weblogin", res.data.data);
            // that.step = 2;
          } else {
            // that.isShowOptionPop = false;
            // that.$emit("weblogin");
            // that.step = 2;
            // this.$refs.forgetVerify;
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    }
  }
};
</script>
<style lang="less" scoped>
/deep/ .el-dropdown-menu__item{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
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
.foregt_pass_page {
  /deep/ .account_mask_card {
    border-radius: 12px;
    background-color: var(--background-table-row);
    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-weight: 500;
        color: var(--text-primary-color);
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
        background-color: var(--background-table-row);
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
              border-radius: 16px;

              .border_input {
                display: flex;
                align-items: center;
                width: 100%;
                height: 44px;
                border: 1px solid var(--border-tag-gray);
                background-color: var(--background-input-gray);
                box-sizing: border-box;
                border-radius: 16px;
                .el-button--text {
                  padding-right: 0;
                }
                &.no_border {
                  border: none;
                  input {
                    margin-left: 10px;
                    flex: 1;
                    height: 32px;
                    border-radius: 16px;
                    background-color: var(--background-input-gray);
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
                  border-radius: 16px;
                  box-sizing: border-box;
                  flex: 1;
                  padding-left: 12px;
                  line-height: 30px;
                  height: 100%;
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
          text-align: center;
          color: #000000;
          background: var(--background-primary-color);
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
              box-sizing: border-box;
              border-radius: 16px;
              &.padding-right {
                padding-right: 12px;
              }
              &.no_border {
                border: none;
                input {
                  margin-left: 10px;
                  border-radius: 16px;
                  flex: 1;
                  height: 32px;
                  background-color: var(--background-secondary);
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
                box-sizing: border-box;
                flex: 1;
                padding-left: 12px;
                line-height: 30px;
                height: 30px;
                border-radius: 16px;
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
/deep/ .el-dialog {
  .el-dialog__header{
    border-bottom: 1px solid rgba(0,0,0,0.06);
  }
  .el-dialog__body{
    padding-bottom: 0;
    .aabtn{
      width: 100%;
      margin: 0 -25px;
      padding: 10px 25px;
      display: flex;
      justify-content: flex-end;
      border-top: 1px solid rgba(0,0,0,0.06);
      margin-top: 16px;
      .three_btn{
        width: auto !important;
        height: 32px;
        background: var(--background-primary-color);
        border-radius: 16px !important;
        padding: 0 21px;
        display: flex;
        align-items: center;
        font-size: 14px;
        font-weight: 400;
        color: #FFFFFF;
        line-height: 22px;
        &.cancle_btn{
          background: rgba(0,0,0,0.04);
          color: rgba(0,0,0,0.85);
        }
      }
      .three_bt+.three_bt{
        margin-left: 16px;
      }
    }
  }
}
</style>
