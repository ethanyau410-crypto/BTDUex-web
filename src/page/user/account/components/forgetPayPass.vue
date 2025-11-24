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
      <!--  忘记资金验证码 步骤1---安全验证 -->
      <div class="center_card_block" v-if="step == 1">
        <div class="three_row_inputs">
          <div class="select_item" v-if="gloablUserInfo.phoneVerify == 1">
            <div class="first flex">
              {{ $t("forgetpaypass.t1") }}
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
                  v-model="forgetCodeParams.codePhone"
                />
                <!-- <div class="all_btn" @click="getPhoneCode()">
                  获取手机验证码
                </div> -->
                <div class="all_btn" :disabled="smsPhoneBtnDisabled">
                  <!-- <span
                    @click.stop="getPhoneCode()"
                    v-if="!smsPhoneBtnDisabled"
                    >{{ $t("forgetpaypass.t2") }}</span
                  > -->
                  <el-button
                    v-if="!smsPhoneBtnDisabled"
                    @click.stop="openGee(0)"
                    :loading="phoneSendLoading"
                    >{{ $t("forgetpaypass.t2") }}</el-button
                  >
                  <span v-else class="green sms-code-resend"
                    >{{ $t("forgetpaypass.t3") }}({{ codePhoneSeconds }})
                  </span>
                </div>
              </div>
            </div>
            <div
              class="three_tip"
              v-if="showOldPayPassTip && !forgetCodeParams.codePhone"
            >
              {{ $t("forgetpaypass.t4") }}
            </div>
            <div class="three_tip" style="color: #999">
              {{ $t("forgetpaypass.t5") }}
              {{ gloablUserInfo.phone | filPhone }} {{ $t("forgetpaypass.t6") }}
            </div>
          </div>

          <div class="select_item" v-if="gloablUserInfo.emailVerify == 1">
            <div class="first flex">{{ $t("forgetpaypass.t7") }}</div>
            <div class="second">
              <!-- <div class="border_input"></div> -->
              <div class="border_input">
                <input
                  type="text"
                  maxlength="6"
                  v-model="forgetCodeParams.codeEmail"
                />
                <!-- <div class="all_btn" @click="getEmailCode()">
                  获取邮箱验证码
                </div> -->
                <div class="all_btn" :disabled="smsEmailBtnDisabled">
                  <!-- <span
                    @click.stop="getEmailCode()"
                    v-if="!smsEmailBtnDisabled"
                    >{{ $t("forgetpaypass.t8") }}</span
                  > -->
                  <el-button
                    v-if="!smsEmailBtnDisabled"
                    @click.stop="openGee(1)"
                    :loading="emailSendLoading"
                    >{{ $t("forgetpaypass.t8") }}</el-button
                  >
                  <span v-else class="green sms-code-resend"
                    >{{ $t("forgetpaypass.t3") }}({{ codeEmailSeconds }})
                  </span>
                </div>
              </div>
            </div>
            <div
              class="three_tip"
              v-if="showOldPayPassTip && !forgetCodeParams.codeEmail"
            >
              {{ $t("forgetpaypass.t9") }}
            </div>
            <div class="three_tip" style="color: #999">
              {{ $t("forgetpaypass.t10") }}
              {{ gloablUserInfo.email | filEmail }} {{ $t("forgetpaypass.t6") }}
            </div>
          </div>

          <div class="select_item" v-if="gloablUserInfo.googleVerify == 1">
            <div class="first flex">{{ $t("switchver.t23") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  type="text"
                  maxlength="6"
                  v-model="forgetCodeParams.codeGoogle"
                />
              </div>
            </div>
            <div
              class="three_tip"
              v-if="showOldPayPassTip && !forgetCodeParams.codeGoogle"
            >
              {{ $t("switchver.t9") }}
            </div>
            <div class="three_tip" style="color: #999">
              {{ $t("switchver.t25") }}
            </div>
          </div>
        </div>

        <div class="aabtn">
          <div class="three_btn" @click.stop="subCode()">
            {{ $t("forgetpaypass.t11") }}
          </div>
        </div>

      </div>

      <!-- 修改资金密码 ---步骤2---输入新密码-->
      <div class="center_card_block" v-if="step == 2">
        <div class="second-tip">
          <img src="@/assets/imgs/currency/tip.png" alt="" />
          <div class="text">
            {{ $t("forgetpaypass.t24") }}
          </div>
        </div>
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
                  :placeholder="$t('forgetpaypass.t12')"
                />
                <input
                  v-if="!showPayPass"
                  minlength="8"
                  maxlength="12"
                  type="password"
                  v-model.trim="payPassParams.payPass"
                  :placeholder="$t('forgetpaypass.t12')"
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
            <div class="pass_tip">{{ $t("forgetpaypass.t13") }}</div>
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
                  :placeholder="$t('forgetpaypass.t15')"
                />
                <input
                  v-if="!showAgainPayPass"
                  minlength="8"
                  maxlength="12"
                  type="password"
                  v-model.trim="payPassParams.againPayPass"
                  :placeholder="$t('forgetpaypass.t15')"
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
            <div class="pass_tip">{{ $t("forgetpaypass.t13") }}</div>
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
            {{ $t("forgetpaypass.t11") }}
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
import { mapGetters } from "vuex";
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

      popTitle: this.$t("forgetpaypass.t22"),
      isShowOptionPop: false,
      popType: 4,
      showOldPayPassTip: false,
      showPopTextTip: false,
      showPayPass: false,
      showAgainPayPass: false,
      step: 1,
      forgetCodeParams: {
        codePhone: "",
        codeEmail: "",
        codeGoogle: ""
      },
      payPassParams: {
        token: ""
      },
      isShowGeeTest:true,
      sendType:1,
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
        return "500px";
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
        this.forgetCodeParams.codePhone = "";
        this.forgetCodeParams.codeEmail = "";
        this.forgetCodeParams.codeGoogle = "";
        this.step = 1;
        this.payPassParams.payPass = "";
        this.payPassParams.againPayPass = "";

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
      this.$store.commit('app/SET_GT_SOURCE',idx==0?'1':'0')
      this.sendType = idx; //1邮箱2手机
      if(this.$store.state.user.geetestInfo.open == true){
          this.$refs.geetest.checkGee();
      }else{
        if(this.sendType == 1){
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
    showPayPassPop() {
      this.isShowOptionPop = true;
    },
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
      console.log(
        "1111",
        Object.assign({
          areaCode: Number(that.gloablUserInfo.nationalCode),
          phone: that.gloablUserInfo.phone,
          module: "retrieve_jy",
          isCall
        })
      );
      that.$Server
        .post(
          "/ucenter/web/send/code",
          Object.assign({
            areaCode: Number(that.gloablUserInfo.nationalCode),
            phone: that.gloablUserInfo.phone,
            module: "retrieve_jy",
            isCall,
            ...data
          })
        )
        .then(res => {
          type != "voice"
            ? (that.phoneSendLoading = false)
            : (this.voicePhoneSendLoading = false);
          if (res.data.code == 0) {
            that.$message({
              message: that.$t("forgetpaypass.t17"),
              type: "success"
            });
            localStorage.setItem("payPassPhoneTime", moment().valueOf() / 1000);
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
          module: "retrieve_jy",
          ...data
        })
        .then(res => {
          that.emailSendLoading = false;
          if (res.data.code == 0) {
            that.$message({
              message: that.$t("forgetpaypass.t17"),
              type: "success"
            });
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
    //   提交旧密码按钮
    subCode() {
      var that = this;
      that.popTitle = this.$t("forgetpaypass.t23");
      if (
        this.gloablUserInfo.phoneVerify == 1 &&
        !this.forgetCodeParams.codePhone
      ) {
        that.$message.error(that.$t("forgetpaypass.t18"));
        return;
      }

      if (
        this.gloablUserInfo.emailVerify == 1 &&
        !this.forgetCodeParams.codeEmail
      ) {
        that.$message.error(that.$t("forgetpaypass.t18"));
        return;
      }
      if (
        this.gloablUserInfo.googleVerify == 1 &&
        !this.forgetCodeParams.codeGoogle
      ) {
        that.$message.error(that.$t("forgetpaypass.t18"));
        return;
      }

      var sendParams = {};

      if (this.gloablUserInfo.phoneVerify == 1) {
        sendParams.codePhone = this.forgetCodeParams.codePhone;
      }

      if (this.gloablUserInfo.emailVerify == 1) {
        sendParams.codeEmail = this.forgetCodeParams.codeEmail;
      }

      if (this.gloablUserInfo.googleVerify == 1) {
        sendParams.codeGoogle = this.forgetCodeParams.codeGoogle;
      }

      that.$Server
        .post("/ucenter/web/retrieve/jyPassword1", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            localStorage.removeItem("payPassPhoneTime");
            localStorage.removeItem("payPassEmailTime");
            that.handleSmsPhoneTime(0);
            that.handleSmsEmailTime(0);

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
        this.$message.error(this.$t("forgetpaypass.t19"));
        return;
      }
      if (this.payPassParams.payPass.length > 12) {
        this.$message.error(this.$t("forgetpaypass.t20"));
        return;
      }
      // 密码是否一致
      if (this.payPassParams.payPass != this.payPassParams.againPayPass) {
        this.$message.error(this.$t("forgetpaypass.t21"));
        return;
      }

      var sendNewParams = {};
      sendNewParams.password = md5(this.payPassParams.payPass);
      sendNewParams.token = this.payPassParams.token;

      that.$Server
        .post("/ucenter/web/retrieve/jyPassword2", sendNewParams)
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
          padding: 0 8px;
          box-sizing: border-box;
          width: 100%;
          min-height: 30px;

          background: var(--background-error-light);
          border-radius: 6px;
          border: 1px solid var(--status-error);
          display: flex;
          align-items: center;
          color:var(--status-error);
          img {
            margin-right: 8px;
            width: 16px;
            height: 16px;
          }
          .text {
            font-size: 12px;

            font-weight: 500;
            color: var(--font-title);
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
              border-radius: 6px;

              .border_input {
                display: flex;
                align-items: center;
                width: 100%;
                height: 38px;
                border: 1px solid var(--border-grey);
                box-sizing: border-box;
                border-radius: 16px;
                background-color: var(--background-input-gray);
                &.no_border {
                  border: none;
                  input {
                    margin-left: 10px;
                    flex: 1;
                    height: 32px;
                    border: 1px solid var(--background-input);
                    background-color: var(--background-input);
                  }
                }
                .el-dropdown {
                  width: 84px;
                  height: 32px;
                  border-radius: 6px;
                  border: 1px solid var(--background-input);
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
                  margin: 0 16px;
                  box-sizing: border-box;
                  font-size: 12px;

                  font-weight: 500;
                  // color: #999999;
                  color:var(--font-primary-color);
                  .el-button{
                    font-size: 12px;
                    border:0;
                    padding:0;
                    border-radius: 16px;
                    background: none;
                    color: var(--font-primary-color);
                  }
                  .green {
                    color: var(--font-hint);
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
          width: 61px;
          height: 38px;
          line-height: 38px;
          text-align: center;
          color: var(--font-black);
          background: var(--background-primary-color);
          border-radius: 20px;
          cursor: pointer;
          display: inline-block;
          min-width: 50px;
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
        border-radius: 20px !important;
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
</style>
