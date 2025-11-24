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
          <!-- 手机 -->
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
              <div class="border_input">
                <input
                  type="text"
                  maxlength="6"
                  v-model="verifyCodeParams.codePhone"
                />

                <div class="all_btn" :disabled="smsPhoneBtnDisabled">
                  <el-button
                    v-if="!smsPhoneBtnDisabled"
                    @click.stop="openGee(0)"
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
            <div class="three_tip" style="color: var(--font-hint)">
              {{ $t("switchver.t5") }} {{ gloablUserInfo.phone | filPhone }}
              {{ $t("switchver.t6") }}
            </div>
          </div>
          <!-- 邮箱 -->
          <div class="select_item" v-if="gloablUserInfo.emailVerify == 1">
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
                    @click.stop="senOldEmailCode()"
                    v-if="!smsEmailBtnDisabled"
                    >{{ $t("switchver.t8") }}</span
                  > -->
                  <el-button
                    v-if="!smsEmailBtnDisabled"
                    @click.stop="openGee(1)"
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
            <div class="three_tip" style="color: var(--font-hint)">
              {{ $t("switchver.t10") }} {{ gloablUserInfo.email | filEmail }}
              {{ $t("switchver.t6") }}
            </div>
          </div>
          <!-- 谷歌 -->
          <div class="select_item" v-if="gloablUserInfo.googleVerify == 1">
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
              {{ $t("switchver.t26") }}
            </div>
            <div class="three_tip" style="color: var(--font-hint)">
              {{ $t("switchver.t25") }}
            </div>
          </div>
        </div>
        <div class="aabtn">
          <div class="three_btn" @click.stop="oldCodeEnter()">
            {{ $t("switchver.t11") }}
          </div>
        </div>

      </div>

      <!-----步骤2---输入新邮箱-->
      <div class="center_card_block" v-if="step == 2">
        <div class="three_row_inputs">
          <div class="select_item">
            <div class="first flex">{{ $t("changeemail.t1") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  type="text"
                  :placeholder="$t('changeemail.t28')"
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
                  :placeholder="$t('changeemail.t29')"
                  v-model="sendCodeParams.code"
                />

                <div class="all_btn" :disabled="smsNewEmailBtnDisabled">
                  <!-- <span
                    @click.stop="getEmailCode()"
                    v-if="!smsNewEmailBtnDisabled"
                    >{{ $t("changeemail.t4") }}</span
                  > -->
                  <el-button
                    v-if="!smsNewEmailBtnDisabled"
                    @click.stop="openGee(1)"
                    :loading="newEmailSendLoading"
                    >{{ $t("changeemail.t4") }}</el-button
                  >
                  <span v-else class="green sms-code-resend"
                    >{{ $t("changeemail.t5") }}({{ codeNewEmailSeconds }})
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
      <geetest ref="geetest3" @toLogin="tempLogin" v-if="isShowGeeTest" />
    </el-dialog>
  </div>
</template>

<script>
import geetest from "@/components/geetest/geetest";
import md5 from "md5";
import moment from "moment";
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      codePhoneSeconds: 60, // 验证码发送时间间隔
      smsPhoneBtnDisabled: false,
      codeEmailSeconds: 60, // 验证码发送时间间隔
      smsEmailBtnDisabled: false,
      codeNewEmailSeconds: 60,
      smsNewEmailBtnDisabled: false,

      phoneTimer: null,
      emailTimer: null,
      newPhoneTimer: null,

      phoneSendLoading: false, //发送验证码loading
      voicePhoneSendLoading: false, //发送验证码loading
      emailSendLoading: false, //发送验证码loading
      newEmailSendLoading: false,

      popTitle: this.$t("changeemail.t13"),
      isShowOptionPop: false,
      popType: 4,
      showOldPayPassTip: false,
      showPopTextTip: false,
      showPayPass: false,
      step: 1,
      sendCodeParams: {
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
      },
      isShowGeeTest:true,
      sendType:1
      // new--end----
    };
  },
  components: {
    geetest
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
      this.isShowGeeTest = value
      if (!value) {
        this.showPopTextTip = false;
        this.showOldPayPassTip = false;
        this.verifyCodeParams.codePhone = "";
        this.verifyCodeParams.codeEmail = "";
        this.verifyCodeParams.codeGoogle = "";
        this.step = 1;
        this.sendCodeParams = {
          replaceObj: "",
          // oldcode: "",
          code: "",
          type: 2
        };

        this.handleSmsPhoneTime(0);
        this.handleSmsEmailTime(0);
        this.handleNewSmsEmailTime(0);
      }
    }
  },

  methods: {
    openGee(idx){
      this.$store.commit('app/SET_GT_SOURCE',idx==0?'1':'0')
      this.sendType = idx; //1邮箱2手机
      if(this.$store.state.user.geetestInfo.open == true){
        if (this.step == 2&&!this.sendCodeParams.replaceObj) {
          this.$message.error(this.$t("changeemail.t20"));
          return;
        }else if (this.step == 2&&this.sendCodeParams.replaceObj.indexOf("@") == -1) {
          this.$message.error(this.$t("changeemail.t15"));
          return;
        }else{
          let _that = this;
          setTimeout(() => {
            _that.$refs.geetest3.checkGee();
          }, 300);
        }
      }else{
        if(this.sendType == 1){
          if(this.step == 1){
            this.senOldEmailCode()
          }else{
            this.getEmailCode()
          }
        }else{
          this.senOldPhoneCode()
        }
      }
    },
    tempLogin(data){
      if(this.sendType == 1){
        if(this.step == 1){
          this.senOldEmailCode(data)
        }else{
          this.getEmailCode(data)
        }
      }else{
        this.senOldPhoneCode('',data)
      }
    },
    //手机验证码倒计时---保留
    handleSmsPhoneTime(time) {
      console.log("time", time);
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
    // 新邮箱验证码倒计时-
    handleNewSmsEmailTime(time) {
      if (this.newPhoneTimer) {
        clearInterval(this.newPhoneTimer);
        this.newPhoneTimer = null;
      }
      if (time > 0) {
        this.codeNewEmailSeconds = time;
        this.smsNewEmailBtnDisabled = true;
      }

      this.newPhoneTimer = setInterval(() => {
        if (time <= 1) {
          clearInterval(this.newPhoneTimer);
          this.newPhoneTimer = null;
          this.smsNewEmailBtnDisabled = false;
          this.codeNewEmailSeconds = 60;
        } else {
          time--;
          this.codeNewEmailSeconds = time;
          this.smsNewEmailBtnDisabled = true;
        }
      }, 1000);
    },

    showPop() {
      this.isShowOptionPop = true;
    },
    // 语音-发送原手机验证码
    senVoiceOldPhoneCode() {
      this.senOldPhoneCode("voice");
    },

    // 发送原手机验证码
    senOldPhoneCode(type,data) {
      let that = this;

      type != "voice"
        ? (that.phoneSendLoading = true)
        : (this.voicePhoneSendLoading = true);

      var isCall = type != "voice" ? 1 : 0;
      that.$Server
        .post("/ucenter/web/bind/code", { type: 2, direction: 1, isCall,captcha_id: data.captcha_id,
            captcha_output: data.captcha_output,
            gen_time: data.gen_time,
            lot_number: data.lot_number,
            pass_token: data.pass_token })
        .then(res => {
          // that.phoneSendLoading = false;
          type != "voice"
            ? (that.phoneSendLoading = false)
            : (this.voicePhoneSendLoading = false);

          if (res.data.code == 0) {
            that.$message({
              message: this.$t("changeemail.t14"),
              type: "success"
            });
            localStorage.setItem(
              "ceSendOldPhoneTime",
              moment().valueOf() / 1000
            );
            that.handleSmsPhoneTime(60);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    //发送原邮箱验证码
    senOldEmailCode(data) {
      let that = this;
      this.emailSendLoading = true;
      that.$Server
        .post("/ucenter/web/bind/code", { type: 2, direction: 2,  captcha_id: data.captcha_id,
            captcha_output: data.captcha_output,
            gen_time: data.gen_time,
            lot_number: data.lot_number,
            pass_token: data.pass_token })
        .then(res => {
          if (res.data.code == 0) {
            this.emailSendLoading = false;
            that.$message({
              message: this.$t("changeemail.t14"),
              type: "success"
            });
            localStorage.setItem(
              "ceSendOldEmailTime",
              moment().valueOf() / 1000
            );
            that.handleSmsEmailTime(60);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 发送新邮箱验证码
    getEmailCode(data) {
      let that = this;
      if (!this.sendCodeParams.replaceObj) {
        this.$message.error(this.$t("changeemail.t28"));
        return;
      }
      if (this.sendCodeParams.replaceObj.indexOf("@") == -1) {
        this.$message.error(this.$t("changeemail.t15"));
        return;
      }
      that.newEmailSendLoading = true;
      that.$Server

        .post("/ucenter/web/replace/email/send/code", {
          // email: that.sendCodeParams.replaceObj,
          account: that.sendCodeParams.replaceObj,
          module: "replace_email",
          type: 2,
          captcha_id: data.captcha_id,
          captcha_output: data.captcha_output,
          gen_time: data.gen_time,
          lot_number: data.lot_number,
          pass_token: data.pass_token
        })
        .then(res => {
          that.newEmailSendLoading = false;
          if (res.data.code == 0) {
            that.$message({
              message: that.$t("changeemail.t14"),
              type: "success"
            });

            that.smsNewEmailBtnDisabled = true;
            localStorage.setItem("sendNewEmailTime", moment().valueOf() / 1000);
            that.handleNewSmsEmailTime(60);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 提交旧验证码
    oldCodeEnter() {
      var that = this;
      this.showOldPayPassTip = true;

      if (
        this.gloablUserInfo.phoneVerify == 1 &&
        !this.verifyCodeParams.codePhone
      ) {
        // this.$message.error(this.$t("switchver.t4"));
        return;
      }

      if (
        this.gloablUserInfo.emailVerify == 1 &&
        !this.verifyCodeParams.codeEmail
      ) {
        // this.$message.error(this.$t("switchver.t4"));
        return;
      }
      if (
        this.gloablUserInfo.googleVerify == 1 &&
        !this.verifyCodeParams.codeGoogle
      ) {
        // this.$message.error(this.$t("switchver.t4"));
        return;
      }

      this.checkVerify()
        .then(res => {
          if (res.data.code == 0) {
            this.showOldPayPassTip = false;
            this.step = 2;
            this.popTitle = this.$t("changeemail.t27");
          } else {
            console.log("res", res);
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
      var send = {
        emailCode: this.verifyCodeParams.codeEmail,
        phoneCode: this.verifyCodeParams.codePhone,
        googleCode: this.verifyCodeParams.codeGoogle

        // type: 1,
      };
      console.log("22222222222-send", send);
      return that.$Server.post("/ucenter/web/bind/replaceVarify", send);
    },
    //   提交-更换邮箱
    subCode(type) {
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
      // this.sendCodeParams.codePhone = this.verifyCodeParams.codePhone;
      // this.sendCodeParams.codeEmail = this.verifyCodeParams.codeEmail;
      console.log("this.sendCodeParams", this.sendCodeParams);
      that.$Server
        .post("/ucenter/web/bind/replace", this.sendCodeParams)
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
    border-radius: 20px;
    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: var(--font-black);
      }
      .el-dialog__headerbtn {
        .el-dialog__close {
          color: var(--font-hint);
        }
      }
    }
    .el-dialog__body {
      padding-top: 14px;
      background-color: var(--background-secondary) !important;
      .el-button{
        padding:0;
        &:hover{
          background: none;
        }
      }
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
          background: var(--background-secondary);
          border-radius: 6px;
          border: 1px solid var(--border-primary-color);

          font-size: 12px;

          font-weight: 500;
          color: var(--font-secondary);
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
              font-size: 15px;
              padding-bottom: 6px;

              font-weight: 500;
              color: var(--font-secondary);
              &.flex {
                display: flex;
                align-items: center;
                justify-content: space-between;
                .right {
                  font-size: 10px;

                  font-weight: 500;
                  color: var(--font-secondary);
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
                height: 37px;
                border: 1px solid var(--background-input);
                box-sizing: border-box;
                border-radius: 16px;
                background-color: var(--background-input) !important;
                
                &.no_border {
                  border: none;
                  input {
                    margin-left: 10px;
                    flex: 1;
                    height: 32px;
                    border: 1px solid var(--border-light-gray);
                  }
                }
                /deep/.el-button{
                  padding: 0;
                }
                .el-dropdown {
                  width: 84px;
                  height: 32px;
                  border-radius: 6px;
                  border: 1px solid var(--border-light-gray);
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
                    color: var(--font-secondary);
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
                  color: var(--font-white);
                  background-color: var(--background-input) !important;
                }
                .all_btn {
                  margin: 0 16px;
                  box-sizing: border-box;
                  cursor: pointer;
                  
                  .el-button {
                    font-size: 12px;
                    font-weight: 500;
                    background-color: var(--background-input) !important;
                    color:var(--primary-color);
                    border: none !important;
                  }
                  .green {
                    .el-button {
                      color: var(--font-hint);
                    }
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
                    border: 1px solid var(--border-light-gray);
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
              color: var(--font-secondary);
            }
            .three_tip {
              height: 24px;
              line-height: 24px;
              margin-top: 2px;
              font-size: 12px;
              padding-top: 12px;

              font-weight: 500;
              color: var(--status-error);
            }
            .eye {
              margin-right: 14px;
              color: var(--font-hint);
              cursor: pointer;
            }
          }
          .email-tip {
            margin-top: 10px;
            color: var(--font-hint);
            padding-bottom: 20px;
          }
        }
        .aabtn {
          display: flex;
          justify-content: center;
        }

        .three_btn {
          &.conversion {
            margin-top: 136px;
          }
          padding: 0 21px;
          width: 100%;
          height: 32px;
          line-height: 32px;
          text-align: center;
          color: var(--font-black);
          background: var( --background-primary-color);
          border-radius: 16px;
          cursor: pointer;
        }
        .author_first {
          margin-bottom: 12px;
          font-size: 12px;

          font-weight: 500;
          color: var(--font-secondary);
        }
        .author_second {
          font-size: 12px;

          font-weight: 500;
          color: var(--font-secondary);
        }
        .author_three {
          margin-top: 42px;
          width: 100%;
          display: flex;
          justify-content: center;
          .img {
            width: 150px;
            height: 150px;
            background-color: var(--background-disabled);
          }
        }
      }
    }
  }
}
/deep/ .el-dialog {
  border-radius: 20px !important;
  .el-dialog__header{
    border-radius: 20px 20px 0 0;
    background-color: var(--background-secondary);
    text-align: left;
  }
  .el-dialog__body{
    padding-bottom: 0;
    background-color: var(--background-secondary);
    border-radius: 0 0  20px  20px;
    .aabtn{
      width: 100%;
      margin: 0 -25px;
      padding: 10px 25px;
      display: flex;
      justify-content: center;
      margin-top: 16px;
      border: none !important;
      padding-bottom: 20px;
             .three_btn{
         width: 100% !important;
         height: 32px;
         background: var(--background-primary-color);
         border-radius: 16px !important;
         padding: 0 21px;
         display: flex;
         align-items: center;
         justify-content: center;
         font-size: 14px;
         font-weight: 400;
         color: var(--font-black);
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
