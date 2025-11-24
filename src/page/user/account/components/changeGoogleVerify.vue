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
      <div class="center_card_block" v-if="step == 1">
        <div class="three_row_inputs">
          <div class="select_item" v-if="phoneFlag">
            <div class="first flex">
              {{ $t("switchver.t1") }}
              <div class="voice-code right-send">
                <el-button
                  type="text"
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
                  <!-- <span
                    @click.stop="senVerifyCodeFace(1)"
                    v-if="!smsPhoneBtnDisabled"
                    >{{ $t("switchver.t2") }}</span
                  > -->
                  <el-button
                    type="text"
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
                  <!-- <span
                    @click.stop="senVerifyCodeFace(2)"
                    v-if="!smsEmailBtnDisabled"
                    >{{ $t("switchver.t8") }}</span
                  > -->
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

          <!-- <div class="select_item" v-if="googleFlag">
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
          </div> -->
        </div>
        <div class="aabtn">
          <div class="three_btn" @click.stop="switchGoogleFace()">
            {{ $t("switchver.t11") }}
          </div>
        </div>
      </div>
      <!-- 开始新的谷歌验证 -->
      <div class="center_card_block " v-if="step == 2">
        <div class="setp-one">
          <div class="down-tit">
            <div class="left-icon">2</div>
            <div class="right-text">{{ $t("switchver.t27") }}</div>
          </div>
          <div class="down-desc">
            {{ $t("switchver.t28") }}
          </div>
          <div class="yellow-tip">
            {{ $t("switchver.t29") }}
          </div>
          <div class="googlekey-box">
            <div class="left-qr">
              <vue-qr v-if="googleCode" :text="googleCode" :margin="0"></vue-qr>
            </div>
            <div class="right-block">
              <div class="tit">{{ $t("switchver.t30") }}:</div>
              <div class="google-key" @click="copyGoogleCode()">
                <div
                  class="key-text"
                  v-if="googleCode && googleCode.indexOf('=') != -1"
                >
                  {{ googleCode.split("=")[1] }}
                </div>
                <img
                  class="copy-btn"
                  src="@/assets/imgs/currency/copy.png"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div class="blue-btns">
            <div class="pro-btn blue-btn" @click="step = 1">
              {{ $t("switchver.t31") }}
            </div>
            <div class="next-btn blue-btn" @click="step = 3">
              {{ $t("switchver.t32") }}
            </div>
          </div>
        </div>
      </div>
      <div class="center_card_block " v-if="step == 3">
        <div class="setp-two">
          <div class="down-tit">
            <div class="left-icon">3</div>
            <div class="right-text">{{ $t("switchver.t33") }}</div>
          </div>
          <div class="input-block">
            <div class="input-tit">{{ $t("switchver.t23") }}</div>
            <input
              class="input-key"
              :placeholder="$t('switchver.t34')"
              type="text"
              maxlength="6"
              v-model.trim="inputGoogleCode"
            />
          </div>
          <div class="aabtn">
            <div class="three_btn bind-btn" @click.stop="upGoogleCode()">
              {{ $t("switchver.t11") }}
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import vueQr from "vue-qr";
import myutils from "@/lib/utils/myutils.js";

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
  components: {
    vueQr
  },
  data() {
    return {
      step: 1,
      emailFlag: false,
      phoneFlag: false,
      googleFlag: false,
      userInfo: {},
      googleCode: "",
      newReq: "",
      inputGoogleCode: "",

      codePhoneSeconds: 60, // 验证码发送时间间隔
      codeNewPhoneSeconds: 60, //新手机验证码时间间隔
      smsPhoneBtnDisabled: false,
      codeEmailSeconds: 60, // 验证码发送时间间隔
      smsEmailBtnDisabled: false,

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
        this.step = 1;
        this.inputGoogleCode = "";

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
      var module = "replace_google_phone";

      that.voicePhoneSendLoading = true;

      that.$Server
        .post(url, {
          module: module,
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
      // var module = type == 1 ? "replace_phone" : "replace_email";
      var module = type == 1 ? "replace_google_phone" : "replace_google_email";

      type == 1
        ? (this.phoneSendLoading = true)
        : (this.emailSendLoading = true);

      var sendParams =
        type == 1
          ? {
              module: module,
              isCall: 1
            }
          : {
              module: module
            };

      that.$Server
        .post(url, sendParams)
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
    // 复制账号
    copyGoogleCode() {
      const copyMsg = myutils.h5Copy(this.googleCode);
      this.$message({
        type: copyMsg == 1 ? "success" : "error",
        message:
          copyMsg == 1 ? this.$t("orderdetail.t70") : this.$t("orderdetail.t71")
      });
    },
    // getGoogleCode() {
    //   var that = this;
    //   that.$Server
    //     .post("/ucenter/web/security/google")
    //     .then(res => {
    //       console.log("2222222222222222222- res.data", res.data);
    //       if (res.data.code == 0) {
    //         this.googleCode =
    //           res && res.data && res.data.data ? res.data.data : "";
    //         that.popTitle = "更换谷歌双重认证";
    //         that.step = 2;

    //         console.log("this.googleCode", this.googleCode);
    //       } else {
    //         that.$message.error(res.data.message);
    //       }
    //     })
    //     .catch(err => {});
    // },
    upGoogleCode() {
      var that = this;
      if (!this.inputGoogleCode) {
        this.$message.error(this.$t("bindgoogle.t2"));
        return;
      }
      console.log("this.inputGoogleCode", this.inputGoogleCode);
      // .post("/ucenter/web/bind/google", { code: this.inputGoogleCode })
      that.$Server
        .post("/ucenter/web/replaceGoogle2", {
          googleCode: this.inputGoogleCode,
          req: this.newReq
        })
        .then(res => {
          console.log("res.data", res.data);
          if (res.data.code == 0) {
            that.$message.success(res.data.message);
            that.isShowOptionPop = false;
            that.$emit("reget");
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {});
    },
    //  更换谷歌安全验证
    switchGoogleFace() {
      var that = this;
      if (that.phoneFlag && !that.verifyCodeParams.codePhone) {
        that.$message.error(that.$t("switchver.t4"));
        return;
      }
      if (that.emailFlag && !that.verifyCodeParams.codeEmail) {
        that.$message.error(that.$t("switchver.t9"));
        return;
      }

      // if (that.googleFlag && !that.verifyCodeParams.codeGoogle) {
      //   that.$message.error(that.$t("switchver.t26"));
      //   return;
      // }
      var sendData = {
        emailCode: that.verifyCodeParams.codeEmail,
        phoneCode: that.verifyCodeParams.codePhone,
        googleCode: that.verifyCodeParams.codeGoogle
      };

      console.log("sendData", sendData);

      // .post("/ucenter/web/security/switch/google", sendData)
      that.$Server
        .post("/ucenter/web/replaceGoogle1", sendData)
        .then(res => {
          if (res.data.code == 0) {
            console.log("res.data", res.data);

            that.googleCode = res.data.data.qrBarcode;
            that.newReq = res.data.data.req;
            //  this.googleCode =
            //   res && res.data && res.data.data ? res.data.data : "";

            that.popTitle = this.$t("accountcenter.t80");
            that.step = 2;

            // that.getGoogleCode();

            // that.isShowOptionPop = false;
            // that.$message.success(that.$t(res.data.message));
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
        color: var(--font-title);
      }
      .el-dialog__headerbtn {
        .el-dialog__close {
          color: var(--font-border-gray);
        }
      }
    }
    .el-dialog__body {
      padding-top: 14px;

      // 内容区
      .center_card_block {
        width: 100%;
        background-color: var(--background-secondary);
        .first_row {
          margin-bottom: 40px;
          padding: 0 10px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          height: 30px;
          background: var(--background-light-grey);
          border-radius: 6px;
          border: 1px solid var(--border-light);

          font-size: 12px;

          font-weight: 500;
          color: var(--font-neutral);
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
              color: var(--font-neutral);
              &.flex {
                display: flex;
                align-items: center;
                justify-content: space-between;
                .right {
                  font-size: 10px;

                  font-weight: 500;
                  color: var(--font-neutral);
                }
              }
            }
            .second {
              width: 100%;
              height: 44px;
              border-radius: 6px;

              .border_input {
                display: flex;
                align-items: center;
                width: 100%;
                height: 42px;
                background-color: var(--background-input-gray);
                border: 1px solid var(--border-tag-gray);
                box-sizing: border-box;
                border-radius: 20px;
                &.no_border {
                  border: none;
                  background: none;
                  input {
                    margin-left: 10px;
                    flex: 1;
                    height: 32px;
                    border: 1px solid var(--border-grey);
                    background-color: var(--background-input);
                  }
                }
                .el-dropdown {
                  width: 84px;
                  height: 32px;
                  border-radius: 6px;
                  border: 1px solid var(--border-grey);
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
                    color: var(--font-neutral);
                  }
                }
                input {
                  border-radius: 20px;
                  box-sizing: border-box;
                  flex: 1;
                  padding-left: 12px;
                  line-height: 30px;
                  height: 30px;
                  outline: none;
                  border: none;
                  font-size: 12px;

                  font-weight: 500;
                  color: var(--font-white);
                  background-color: var(--background-input-gray);
                }
                .all_btn {
                  cursor: pointer;
                  margin: 0 0 0 16px;
                  box-sizing: border-box;
                  font-size: 12px;

                  font-weight: 500;
                  // color: #999999;
                  color:var(--font-primary-color);
                  .el-input{
                    padding: 0;
                  }
                  .green {
                    color: var(--font-disabled);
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
                    border: 1px solid var(--border-grey);
                    font-size: 12px;

                    font-weight: 500;
                    color: var(--font-white);
                    border-radius: 6px;
                    background-color: var(--background-input);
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
              color: var(--font-neutral);
            }
            .three_tip {
              height: 24px;
              line-height: 24px;
              margin-top: 2px;
              font-size: 10px;

              font-weight: 500;
              color: var(--status-error);
            }
            .eye {
              margin-right: 14px;
              color: var(--font-border-gray);
              cursor: pointer;
            }
          }
          .email-tip {
            margin-top: 10px;
            color: var(--font-disabled);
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
          color: var(--font-black);
          background: var(--background-primary-color);
          border-radius: 25px !important;
          cursor: pointer;
        }
        .author_first {
          margin-bottom: 12px;
          font-size: 12px;

          font-weight: 500;
          color: var(--font-neutral);
        }
        .author_second {
          font-size: 12px;

          font-weight: 500;
          color: var(--font-neutral);
        }
        .author_three {
          margin-top: 42px;
          width: 100%;
          display: flex;
          justify-content: center;
          .img {
            width: 150px;
            height: 150px;
            background-color: var(--background-grey);
          }
        }
        .down-tit {
          margin: 25px 0 14px;
          display: flex;
          align-items: center;
          .left-icon {
            margin-right: 6px;
            width: 18px;
            height: 18px;
            border-radius: 50% 50%;
            line-height: 18px;
            text-align: center;
            background: var(--background-primary-color);
            color: var(--font-black);
            font-size: 12px;
          }
          .right-text {
            font-size: 12px;

            font-weight: 500;
            color: var(--font-neutral);
            line-height: 20px;
          }
        }
        .setp-one {
          .yellow-tip {
            margin-top: 3px;
            width: 100%;
            padding-left: 24px;
            box-sizing: border-box;
            font-size: 9px;

            font-weight: 500;
            color: var(--status-warning);
            line-height: 14px;
          }
          .googlekey-box {
            margin-top: 15px;
            display: flex;
            width: 100%;
            padding-left: 24px;
            box-sizing: border-box;
            .left-qr {
              img {
                width: 76px;
                height: 76px;
              }
              margin-right: 39px;
            }
            .right-block {
              flex: 1;
              .tit {
                width: 100%;
                font-size: 12px;

                font-weight: 500;
                color: var(--font-neutral);
                line-height: 14px;
              }
              .google-key {
                margin-top: 6px;
                width: 100%;
                display: flex;
                align-items: center;
                .key-text {
                  cursor: pointer;
                  // flex: 1;
                  width: 204px;
                  padding: 0 10px;
                  box-sizing: border-box;
                  height: 34px;
                  background: var(--background-light-blue);
                  border-radius: 4px;
                  border: 1px solid var(--border-light-blue);
                  font-size: 12px;

                  font-weight: 500;
                  color: var(--font-neutral);
                  text-align: center;
                  line-height: 34px;
                  white-space: nowrap;
                  overflow: hidden;
                  text-overflow: ellipsis;
                }
                .copy-btn {
                  margin-left: 8px;
                  width: 20px;
                  height: 20px;
                  cursor: pointer;
                }
              }
            }
          }
          .blue-btns {
            margin-top: 18px;
            width: 100%;
            display: flex;
            .blue-btn {
              width: 172px;
              height: 40px;
              background: var(--background-primary-color);
              border-radius: 6px;
              font-size: 12px;

              font-weight: 500;
              color: var(--font-black);
              text-align: center;
              line-height: 40px;
              cursor: pointer;
              &.pro-btn {
                margin-right: 26px;
              }
            }
          }
        }
        .setp-two {
          .input-block {
            width: 100%;
            padding-left: 24px;
            box-sizing: border-box;
            .input-tit {
              margin-bottom: 8px;
              font-size: 12px;

              font-weight: 500;
              color: var(--font-neutral);
              line-height: 14px;
            }
            .input-key {
              padding-left: 10px;
              box-sizing: border-box;
              width: 100%;
              height: 40px;
              border-radius: 4px;
              border: 1px solid var(--border-primary-color);
              outline: none;
              background-color: var(--background-input);
              color: var(--font-white);
            }
          }
          .bind-btn {
            margin-top: 96px;
            width: 100%;
            height: 40px;
            background: var(--background-primary-color);
            border-radius: 6px;
            font-size: 12px;

            font-weight: 500;
            color: var(--font-black);
            text-align: center;
            line-height: 40px;
            cursor: pointer;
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
            color: var(--font-neutral);
            &.flex {
              display: flex;
              align-items: center;
              justify-content: space-between;
              .right {
                font-size: 10px;

                font-weight: 500;
                color: var(--font-neutral);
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
              border: 1px solid var(--border-grey);
              box-sizing: border-box;
              border-radius: 6px;
              background-color: var(--background-input);
              &.padding-right {
                padding-right: 12px;
              }
              &.no_border {
                border: none;
                background: none;
                input {
                  margin-left: 10px;
                  flex: 1;
                  height: 32px;
                  border: 1px solid var(--border-grey);
                  background-color: var(--background-input);
                }
              }
              .el-dropdown {
                width: 84px;
                height: 32px;
                border-radius: 6px;
                border: 1px solid var(--border-grey);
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
                  color: var(--font-neutral);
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
                color: var(--font-white);
                background-color: var(--background-input);
              }
              .all_btn {
                cursor: pointer;
                margin: 0 0 0 16px;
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
                  border: 1px solid var(--border-grey);
                  font-size: 12px;

                  font-weight: 500;
                  color: var(--font-white);
                  border-radius: 6px;
                  background-color: var(--background-input);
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
            color: var(--font-neutral);
          }
          .three_tip {
            margin-top: 2px;
            font-size: 10px;

            font-weight: 500;
            color: var(--status-error);
          }
        }
      }
    }
  }
}
.search {
  //   position: fixed;
  background: var(--background-secondary);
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
    background: var(--background-input);
    border-radius: 6px;
    display: flex;
    align-items: center;

    .iconfont {
      margin-left: 10px;
      margin-right: 10px;
      color: var(--font-disabled);
    }
    input {
      padding: 0;
      flex: 1;
      height: 100%;
      border: none;
      outline: none;
      background: var(--background-input);
      border-radius: 0 6px 6px 0;
      font-size: 14px;
      color: var(--font-white);
    }
  }
}
</style>
