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
      <!--   步骤1---安全验证 -->
      <div class="center_card_block" v-if="step == 1">
        <div class="three_row_inputs">
          <div class="select_item" v-if="gloablUserInfo.phoneVerify == 1">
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
              <!-- <div class="border_input"></div> -->
              <div class="border_input">
                <input
                  type="text"
                  maxlength="6"
                  v-model="sendCodeParams.codePhone"
                />

                <div class="all_btn" :disabled="smsPhoneBtnDisabled">


                  <el-button
                    v-if="!smsPhoneBtnDisabled"
                    @click="openGee(0)"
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
              v-if="showOldPayPassTip && !sendCodeParams.codePhone"
            >
              {{ $t("switchver.t4") }}
            </div>
            <div class="three_tip" style="color: #999">
              {{ $t("switchver.t5") }} {{ gloablUserInfo.phone | filPhone }}
              {{ $t("switchver.t6") }}
            </div>
          </div>

          <div class="select_item" v-if="gloablUserInfo.emailVerify == 1">
            <div class="first flex">{{ $t("switchver.t7") }}</div>
            <div class="second">
              <!-- <div class="border_input"></div> -->
              <div class="border_input">
                <input
                  type="text"
                  maxlength="6"
                  v-model="sendCodeParams.codeEmail"
                />
                <!-- <div class="all_btn" @click="getEmailCode()">
                  获取邮箱验证码
                </div> -->
                <div class="all_btn" :disabled="smsEmailBtnDisabled">


                  <el-button
                    v-if="!smsEmailBtnDisabled"
                    @click="openGee(1)"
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
              v-if="showOldPayPassTip && !sendCodeParams.codeEmail"
            >
              {{ $t("switchver.t9") }}
            </div>
            <div class="three_tip" style="color: #999">
              {{ $t("switchver.t10") }} {{ gloablUserInfo.email | filEmail }}
              {{ $t("switchver.t6") }}
            </div>
          </div>
          <div class="select_item" v-if="gloablUserInfo.googleVerify == 1">
            <div class="first flex">{{ $t("switchver.t23") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  type="text"
                  maxlength="6"
                  v-model="sendCodeParams.codeGoogle"
                />
              </div>
            </div>
            <div
              class="three_tip"
              v-if="showOldPayPassTip && !sendCodeParams.codeGoogle"
            >
              {{ $t("switchver.t9") }}
            </div>
            <div class="three_tip" style="color: #999">
              {{ $t("switchver.t25") }}
            </div>
          </div>
        </div>
        <div class="aabtn">
          <div class="three_btn" @click.stop="switchEmail()">
            {{ $t("switchver.t11") }}
          </div>
        </div>
      </div>

      <!-- ---步骤2---输入新密码-->
      <div class="center_card_block" v-if="step == 2">
        <div class="three_row_inputs">
          <div class="select_item paypass">
            <div class="first">{{ $t("switchver.t12") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  v-if="showPayPass"
                  minlength="8"
                  maxlength="20"
                  type="text"
                  v-model.trim="payPassParams.payPass"
                  :placeholder="$t('switchver.t12')"
                />
                <input
                  v-if="!showPayPass"
                  minlength="8"
                  maxlength="20"
                  type="password"
                  v-model.trim="payPassParams.payPass"
                  :placeholder="$t('switchver.t12')"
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
            <div class="pass_tip">{{ $t("switchver.t13") }}</div>
            <div
              class="three_tip"
              v-show="showPopTextTip && !payPassParams.payPass"
            >
              {{ $t("switchver.t14") }}
            </div>
          </div>

          <div class="select_item paypass">
            <div class="first">{{ $t("switchver.t15") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  v-if="showPayPass"
                  minlength="8"
                  maxlength="20"
                  type="text"
                  v-model.trim="payPassParams.againPayPass"
                  :placeholder="$t('switchver.t15')"
                />
                <input
                  v-if="!showPayPass"
                  minlength="8"
                  maxlength="20"
                  type="password"
                  v-model.trim="payPassParams.againPayPass"
                  :placeholder="$t('switchver.t15')"
                />
              </div>
            </div>
            <div class="pass_tip">{{ $t("switchver.t13") }}</div>
            <div
              class="three_tip"
              v-show="showPopTextTip && !payPassParams.againPayPass"
            >
              {{ $t("switchver.t16") }}
            </div>
          </div>
        </div>
        <div class="aabtn">
          <div class="three_btn" @click="subNewPayPass()">
            {{ $t("switchver.t11") }}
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
      codePhoneSeconds: 60, // 验证码发送时间间隔
      smsPhoneBtnDisabled: false,
      codeEmailSeconds: 60, // 验证码发送时间间隔
      smsEmailBtnDisabled: false,
      phoneTimer: null,
      emailTimer: null,

      phoneSendLoading: false, //发送验证码loading
      voicePhoneSendLoading: false, //发送验证码loading
      emailSendLoading: false, //发送验证码loading

      popTitle: this.$t("switchver.t17"),
      isShowOptionPop: false,
      popType: 4,
      showOldPayPassTip: false,
      showPopTextTip: false,
      showPayPass: false,
      step: 1,
      sendCodeParams: {
        codePhone: "",
        codeEmail: "",
        codeGoogle: ""
      },
      payPassParams: {
        token: ""
      },
      curType: "phone", //邮箱或手机
      curStatus: 0,
      isShowGeeTest:true,
      sendType:1,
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
        this.sendCodeParams.codePhone = "";
        this.sendCodeParams.codeEmail = "";
        this.sendCodeParams.codeGoogle = "";

        if (this.phoneTimer) {
          clearInterval(this.phoneTimer);
          this.phoneTimer = null;
          this.smsPhoneBtnDisabled = false;
          this.codePhoneSeconds = 60;
        }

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
    openGee(idx){
      this.$store.commit('app/SET_GT_SOURCE',idx)
      this.sendType = idx; //1邮箱0手机
      if(this.$store.state.user.geetestInfo.open == true){
        this.$refs.geetest.checkGee();
      }else{
        if(idx == 1){
          this.getEmailCode()
        }else{
          this.getPhoneCode()
        }
      }
    },
    tempLogin(data){
      if(this.sendType == 1){
        this.getEmailCode(data)
      }else{
        this.getPhoneCode('',data)
      }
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
          this.smsEmailBtnDisabled = false;
          this.codeEmailSeconds = 60;
        } else {
          time--;
          this.codeEmailSeconds = time;
          this.smsEmailBtnDisabled = true;
        }
      }, 1000);
    },
    showPop(value, status) {
      console.log("value", value);
      this.curType = value;
      this.curStatus = status;
      this.isShowOptionPop = true;
    },
    // 语音-发送原手机验证码
    senVoiceOldPhoneCode() {
      this.getPhoneCode("voice");
    },
    // 发送手机验证码
    getPhoneCode(type,data) {
      let that = this;
      type != "voice"
        ? (that.phoneSendLoading = true)
        : (this.voicePhoneSendLoading = true);

      var isCall = type != "voice" ? 1 : 0;
      that.$Server
        .post(
          "/ucenter/web/send/code",
          Object.assign({
            areaCode: Number(that.gloablUserInfo.nationalCode),
            phone: that.gloablUserInfo.phone,
            module: "switch",
            isCall,
            captcha_id: data.captcha_id,
            captcha_output: data.captcha_output,
            gen_time: data.gen_time,
            lot_number: data.lot_number,
            pass_token: data.pass_token,
          })
        )
        .then(res => {
          type != "voice"
            ? (that.phoneSendLoading = false)
            : (this.voicePhoneSendLoading = false);
          if (res.data.code == 0) {
            that.$message({
              message: that.$t("switchver.t18"),
              type: "success"
            });
            that.smsPhoneBtnDisabled = true;
            localStorage.setItem("spPhoneTime", moment().valueOf() / 1000);
            that.handleSmsPhoneTime(60);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 发送邮箱验证码
    getEmailCode(data) {
      let that = this;
      that.emailSendLoading = true;
      that.$Server
        .post("/ucenter/web/send/email/code", {
          email: that.gloablUserInfo.email,
          module: "switch",
          captcha_id: data.captcha_id,
          captcha_output: data.captcha_output,
          gen_time: data.gen_time,
          lot_number: data.lot_number,
          pass_token: data.pass_token,
        })
        .then(res => {
          that.emailSendLoading = false;
          if (res.data.code == 0) {
            that.$message({
              message: that.$t("switchver.t18"),
              type: "success"
            });
            that.smsEmailBtnDisabled = true;
            localStorage.setItem("spEmailTime", moment().valueOf() / 1000);
            that.handleSmsEmailTime(60);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    //邮箱手机开关
    switchEmail() {
      var that = this;
      if (
        this.gloablUserInfo.phoneVerify == 1 &&
        !this.sendCodeParams.codePhone
      ) {
        that.$message.error(that.$t("switchver.t19"));
        return;
      }

      if (
        this.gloablUserInfo.emailVerify == 1 &&
        !this.sendCodeParams.codeEmail
      ) {
        that.$message.error(that.$t("switchver.t19"));
        return;
      }
      if (
        this.gloablUserInfo.googleVerify == 1 &&
        !this.sendCodeParams.codeGoogle
      ) {
        that.$message.error(that.$t("switchver.t19"));
        return;
      }

      if (that.curType == "email") {
        var sendParams = {};
        if (this.gloablUserInfo.phoneVerify == 1) {
          sendParams.phoneCode = this.sendCodeParams.codePhone;
        }
        if (this.gloablUserInfo.emailVerify == 1) {
          sendParams.emailCode = this.sendCodeParams.codeEmail;
        }
        if (this.gloablUserInfo.googleVerify == 1) {
          sendParams.googleCode = this.sendCodeParams.codeGoogle;
        }
        sendParams.status = this.curStatus == 1 ? 0 : 1;
        that.$Server
          .post("/ucenter/web/security/switch/email", sendParams)
          .then(res => {
            if (res.data.code == 0) {
              localStorage.removeItem("spPhoneTime");
              localStorage.removeItem("spEmailTime");
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.isShowOptionPop = false;
              that.$message.success(res.data.message);
              that.$emit("reget");
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });
      } else {
        var sendParams = {};
        if (this.gloablUserInfo.phoneVerify == 1) {
          sendParams.phoneCode = this.sendCodeParams.codePhone;
        }
        if (this.gloablUserInfo.emailVerify == 1) {
          sendParams.emailCode = this.sendCodeParams.codeEmail;
        }
        if (this.gloablUserInfo.googleVerify == 1) {
          sendParams.googleCode = this.sendCodeParams.codeGoogle;
        }
        sendParams.status = this.curStatus == 1 ? 0 : 1;
        that.$Server
          .post("/ucenter/web/security/switch/phone", sendParams)
          .then(res => {
            if (res.data.code == 0) {
              localStorage.removeItem("spPhoneTime");
              localStorage.removeItem("spEmailTime");
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.isShowOptionPop = false;
              that.$message.success(res.data.message);
              that.$emit("reget");
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });
      }
    },
    //   提交旧密码按钮
    subCode() {
      var that = this;

      if (
        this.gloablUserInfo.phoneVerify == 1 &&
        !this.sendCodeParams.codePhone
      ) {
        that.$message.error(that.$t("switchver.t19"));
        return;
      }

      if (
        this.gloablUserInfo.emailVerify == 1 &&
        !this.sendCodeParams.codeEmail
      ) {
        that.$message.error(that.$t("switchver.t19"));
        return;
      }

      var sendParams = {};

      if (this.gloablUserInfo.phoneVerify == 1) {
        sendParams.codePhone = this.sendCodeParams.codePhone;
      }

      if (this.gloablUserInfo.emailVerify == 1) {
        sendParams.codeEmail = this.sendCodeParams.codeEmail;
      }

      that.$Server
        .post("/ucenter/web/retrieve/jyPassword1", sendParams)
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
      if (this.payPassParams.payPass.length < 6) {
        this.$message.error(this.$t("switchver.t20"));
        return;
      }
      if (this.payPassParams.payPass.length > 20) {
        this.$message.error(this.$t("switchver.t21"));
        return;
      }
      // 密码是否一致
      if (this.payPassParams.payPass != this.payPassParams.againPayPass) {
        this.$message.error("s");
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
                border-radius: 6px;
                overflow: hidden;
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
                    color: var(--font-primary-color);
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
      .el-button{
        padding:0;
        font-size: 12px;
        border:0;
        &:hover{
          background: none;
        }
      }
    }
  }
}
</style>
