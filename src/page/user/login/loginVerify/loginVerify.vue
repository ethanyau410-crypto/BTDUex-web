<template>
  <div class="login_verify_page">
    <!-- 确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="popTitle"
      :visible.sync="isShowOptionPop"
      custom-class="account_mask_card"
      width="418px"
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
            <div class="three_tip" style="color: var(--font-lang)">
              {{ $t("switchver.t5") }} {{ userInfo.phoneName }}
              {{ $t("switchver.t6") }}
            </div>
          </div>

          <!--  v-if="emailFlag" -->
          <div class="select_item"  v-if="emailFlag">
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
            <div class="three_tip" style="color: var(--font-lang)">
              {{ $t("switchver.t10") }} {{ userInfo.emailName }}
              {{ $t("switchver.t6") }}
            </div>
          </div>
 
          <!-- v-if="googleFlag" -->
          <div class="select_item"  v-if="googleFlag" >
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
            <div class="three_tip" style="color: var(--font-lang)">
              {{ $t("switchver.t25") }}
            </div>
          </div>
        </div>

        <div class="btn_wrap">
          <div class="btn" @click.stop="loginCodeEnter()">
            {{ $t("switchver.t11") }}
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import myUtils from "@/lib/utils/myutils.js";
import md5 from "md5";
import moment from "moment";
export default {
  props: {
    verifyTypeData: {
      type: Object,
      default: () => {
        return {};
      }
    }
  },
  computed:{
    ...mapGetters(["captchaData"])
  },
  data() {
    return {
      emailFlag: false,
      phoneFlag: false,
      googleFlag: false,
      userInfo: {},

      areaCodeAll: [],
      areaCodeContent: "", //区号内容
      options: "",
      url: {
        replace: "/ucenter/web/bind/replace", //更换手机号，邮箱
        getLoginCode: "/ucenter/web/login/sendLoginCode"
      },
      codePhoneSeconds: 60, // 验证码发送时间间隔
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
    showPop(param,type) {
      this.isShowOptionPop = true;
      console.log("param", param);
      this.emailFlag = type == 0;
      this.phoneFlag = type == 1;
      this.googleFlag = param.data.googleFlag || param.data.googleVerify == 1;
      this.userInfo = param.data;
      console.log("this.userInfo", this.userInfo);
      // this.getLoginCode(param);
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
    senVoiceOldPhoneCode() {
      let that = this;
      that.voicePhoneSendLoading = true;
      that.$Server
        .post("/ucenter/web/login/sendLoginCode", {
          type: 1,
          token: this.userInfo.token,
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
    sendLoginPhoneCode: myUtils.throttle(function(type) {
      this.$emit("geetest-for-send-code", 1);
    }),
    sendLoginEmailCode: myUtils.throttle(function(type) {
      this.$emit("geetest-for-send-code", 2);
    }),
    // 发送登录验证码
    senLoginCodeFace(type) {
      // type 1手机，2邮箱
      let that = this;
      type == 1
        ? (that.phoneSendLoading = true)
        : (that.emailSendLoading = true);

      var sendParams =
        type == 1
          ? {
              type: type,
              token: this.userInfo.token,
              isCall: 1
            }
          : {
              type: type,
              token: this.userInfo.token
            };

      that.$Server
        .post("/ucenter/web/login/sendLoginCode", {...sendParams,
          ...this.captchaData})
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
    loginCodeEnter() {
      if (this.phoneFlag && !this.verifyCodeParams.codePhone) {
        this.$message.error(this.$t("switchver.t4"));
        console.log(this.$t("switchver.t4"),this.phoneFlag)
        return;
      }
      if (this.emailFlag&&!this.verifyCodeParams.codeEmail) {
        this.$message.error(this.$t("switchver.t9"));
        return;
      }
      if (this.googleFlag&&!this.verifyCodeParams.codeGoogle) {
        this.$message.error(this.$t("switchver.t26"));
        return;
      }

      var sendData = {
        emailCode: this.verifyCodeParams.codeEmail,
        phoneCode: this.verifyCodeParams.codePhone,
        googleCode: this.verifyCodeParams.codeGoogle
      };

      this.$emit("weblogin", sendData);
    }
  }
};
</script>
<style lang="less" scoped>
.login_verify_page {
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
  .account_mask_card {
    border-radius: 12px;
    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: var(--font-title) !important;
      }
      .el-dialog__headerbtn {
        .el-dialog__close {
          color:var( --font-title);
        }
      }
    }
    .el-dialog__body {
      padding-top: 14px;

      // 内容区
      .center_card_block {
        width: 100%;
        background: var(--background-secondary);
        .first_row {
          margin-bottom: 40px;
          padding: 0 10px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          height: 30px;
          background: var(--background-hover-light);
          border-radius: 6px;
          border: 1px solid var(--primary-hover);

          font-size: 12px;

          font-weight: 500;
          color: var(--font-default-color);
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
              font-size: 14px;

              font-weight: 500;
              color: var(--font-lang);
              &.flex {
                display: flex;
                align-items: center;
                justify-content: space-between;
                .right {
                  font-size: 12px;

                  font-weight: 500;
                  color: var(--font-default-color);
                }
              }
            }
            .second {
              width: 100%;
              height: 40px;
              border-radius: 20px;

              .border_input {
                display: flex;
                align-items: center;
                width: 100%;
                height: 40px;    
                background: var(--background-input-gray) !important;
                border: 1px solid var(--border-tag-gray);
                box-sizing: border-box;
                border-radius: 20px;
                padding-left: 10px;
                gap: 8px; // 添加元素间距
                &.no_border {
                  border: none;
                  input {
                    /* margin-left: 10px; */
                    flex: 1;
                    height: 40px;
                    border-radius: 20px;
                    border: 1px solid var(--border-color);
                  }
                }
                .el-dropdown {
                  width: 84px;
                  height: 40px;
                  border-radius: 6px;
                  border: 1px solid var(--border-color);
                  box-sizing: border-box;
                  // text-align: center;
                  .el-dropdown-link {
                    padding: 0 10px;
                    box-sizing: border-box;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    width: 100%;
                    line-height: 40px;
                    font-size: 12px;

                    font-weight: 500;
                    color: var(--font-default-color);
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
                  background: var(--background-input-gray);
                }
                .all_btn {
                  cursor: pointer;
                  margin: 0 8px; // 减少左右边距
                  box-sizing: border-box;
                  font-size: 12px;
                  font-weight: 500;
                  // color: var(--font-subtitle);
                  color:var(--font-primary-color);
                  min-width: 0; // 允许收缩
                  flex-shrink: 0; // 改为不收缩，保持按钮可读性
                  display: flex; // 使按钮容器也使用flex布局
                  align-items: center; // 垂直居中
                  
                  .code-button {
                    white-space: nowrap; // 防止换行
                    text-overflow: ellipsis; // 文本溢出显示省略号
                    overflow: hidden; // 隐藏溢出内容
                    max-width: 140px; // 增加最大宽度
                    min-width: 80px; // 增加最小宽度
                    font-size: 12px; // 进一步减小字体以适应长文本
                    padding: 0 6px; // 减少内边距
                    height: 30px; // 稍微减小高度
                    line-height: 1.2; // 使用相对行高
                    border-radius: 4px; // 添加圆角
                    flex-shrink: 0; // 防止按钮被压缩得太小
                    
                    // 响应式字体大小
                    @media (max-width: 768px) {
                      font-size: 9px;
                      max-width: 100px;
                      min-width: 60px;
                    }

                  }
                  
                  .green {
                    color: var(--font-subtitle);
                  }
                  
                  .sms-code-resend {
                    white-space: nowrap;
                    font-size: 12px;
                  }
                }
              }
              .el-select {
                width: 100%;
                height: 40px;
                .el-input {
                  width: 100%;
                  height: 40px;
                  input {
                    padding-left: 12px;
                    box-sizing: border-box;
                    width: 100%;
                    height: 40px;
                    // border: none;
                    outline: none;
                    border: 1px solid var(--border-color);
                    font-size: 12px;

                    font-weight: 500;
                    color: var(--font-subtitle);
                    border-radius: 20px;
                  }
                  .el-select__caret {
                    line-height: 40px;
                    color:  var(--font-primary-color);
                  }
                }
              }
            }
            .pass_tip {
              margin-top: 4px;
              font-size: 12px;

              font-weight: 500;
              color: var(--font-default-color);
            }
            .three_tip {
              height: 24px;
              line-height: 24px;
              margin-top: 10px;
              font-size: 12px;

              font-weight: 500;
              color: var(--status-error);
            }
            .eye {
              margin-right: 14px;
              color: var(--icon-color);
              cursor: pointer;
            }
          }
          .email-tip {
            margin-top: 10px;
            color: var(--font-subtitle);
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
          color: var(--font-white);
          background:  var(--background-primary-color);
          border-radius: 6px;
          cursor: pointer;
        }
        .author_first {
          margin-bottom: 12px;
          font-size: 12px;

          font-weight: 500;
          color: var(--font-default-color);
        }
        .author_second {
          font-size: 12px;

          font-weight: 500;
          color: var(--font-default-color);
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
            color: var(--font-default-color);
            &.flex {
              display: flex;
              align-items: center;
              justify-content: space-between;
              .right {
                font-size: 12px;

                font-weight: 500;
                color: var(--font-default-color);
              }
            }
          }
          .second {
            width: 100%;
            height: 40px;
            border-radius: 6px;

            .border_input {
              display: flex;
              align-items: center;
              width: 100%;
              height: 40px;
              border: 1px solid var(--border-color);
              box-sizing: border-box;
              border-radius: 20px;
              background-color: var(--background-input);
              gap: 8px; // 添加元素间距
              &.padding-right {
                padding-right: 12px;
              }
              &.no_border {
                border: none;
                input {
                  margin-left: 10px;
                  flex: 1;
                  height: 40px;
                  border-radius: 20px;
                  border: 1px solid var(--border-color);
                }
              }
              .el-dropdown {
                width: 84px;
                height: 40px;
                border-radius: 20px;
                border: 1px solid var(--border-color);
                box-sizing: border-box;
                // text-align: center;
                .el-dropdown-link {
                  padding: 0 10px;
                  box-sizing: border-box;
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  width: 100%;
                  line-height: 40px;
                  font-size: 12px;

                  font-weight: 500;
                  color: var(--font-default-color);
                }
              }
              input {
                border-radius: 20px;
                box-sizing: border-box;
                flex: 1;
                line-height: 38px;
                height: 38px;
                outline: none;
                border: none;
                font-size: 12px;

                font-weight: 500;
                color: var(--font-subtitle);
              }
              .all_btn {
                cursor: pointer;
                margin: 0 8px; // 减少左右边距
                box-sizing: border-box;
                font-size: 12px;
                font-weight: 500;
                // color: var(--font-subtitle);
                color:  var(--font-primary-color);
                min-width: 0; // 允许收缩
                flex-shrink: 0; // 改为不收缩，保持按钮可读性
                display: flex; // 使按钮容器也使用flex布局
                align-items: center; // 垂直居中
                max-width: 160px;
                
                .code-button {
                  white-space: nowrap; // 防止换行
                  text-overflow: ellipsis; // 文本溢出显示省略号
                  overflow: hidden; // 隐藏溢出内容
                  max-width: 140px; // 增加最大宽度
                  min-width: 80px; // 增加最小宽度
                  font-size: 12px; // 进一步减小字体以适应长文本
                  padding: 0 6px; // 减少内边距
                  height: 30px; // 稍微减小高度
                  line-height: 1.2; // 使用相对行高
                  border-radius: 4px; // 添加圆角
                  flex-shrink: 0; // 防止按钮被压缩得太小
                  
                  // 响应式字体大小
                  @media (max-width: 768px) {
                    font-size: 9px;
                    max-width: 100px;
                    min-width: 60px;
                  }
                }
                
                /deep/ .el-button {
                  padding: 0 6px;
                  width: 100%;
                  white-space: pre-wrap;
                  line-height: 1;
                  &:hover, &:focus {
                    color: var(--font-primary-color);
                  }
                }
                .green {
                  color: var(--font-subtitle);
                }
                
                .sms-code-resend {
                  white-space: nowrap;
                  font-size: 12px;
                }
              }
            }
            .el-select {
              width: 100%;
              height: 40px;
              .el-input {
                width: 100%;
                height: 40px;
                input {
                  padding-left: 12px;
                  box-sizing: border-box;
                  width: 100%;
                  height: 40px;
                  // border: none;
                  outline: none;
                  border: 1px solid var(--border-color);
                  font-size: 12px;

                  font-weight: 500;
                  color: var(--font-subtitle);
                  border-radius: 20px;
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
            font-size: 12px;

            font-weight: 500;
            color: var(--font-default-color);
          }
          .three_tip {
            margin-top: 2px;
            font-size: 12px;

            font-weight: 500;
            color: var(--status-error);
          }
        }
      }
    }
  }
}
/deep/ .el-dialog {
  background: var(--background-secondary);
  .el-dialog__header{
    // border-bottom: 1px solid var(--border-light);
    text-align: left;
  }
  .el-dialog__body{
    padding-bottom: 0;
    .btn_wrap{
      width: 100%;
      margin: 0 -25px;
      padding: 10px 25px 20px 25px;
      display: flex;
      justify-content: flex-end;
      // border-top: 1px solid var(--border-light);
      margin-top: 16px;
      .btn{
        cursor: pointer;
        width: 100%;
        height: 40px;
        background:  var(--background-primary-color);
        border-radius: 32px !important;
        padding: 0 21px;
        display: flex;
        align-items: center;
        justify-content: center; /* 添加水平居中 */
        font-size: 14px;
        font-weight: 500;
        color: var(--font-black);
        line-height: 22px;
        &.cancle_btn{
          background: var(--background-disabled);
          color: var(--font-lv2-color);
        }
      }
      .btn+.btn{
        margin-left: 16px;
      }
    }
  }
}
.fa-style{
  .login_verify_page .account_mask_card .el-dialog__body .center_card_block .three_row_inputs .select_item .second .border_input input{
    padding-left: 0px;
    padding-right: 12px;
    margin-right: 5px;
  }
  .login_verify_page .account_mask_card .el-dialog__body .center_card_block .three_row_inputs .select_item .second .border_input{
    padding-left: 0;
  }
}
</style>
