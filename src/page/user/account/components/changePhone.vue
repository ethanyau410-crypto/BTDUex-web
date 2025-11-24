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
      <!--  步骤1---安全验证 -->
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
              <div class="border_input">
                <input
                  type="text"
                  maxlength="6"
                  v-model="verifyCodeParams.codePhone"
                />

                <div class="all_btn" :disabled="smsPhoneBtnDisabled">
                  <!-- <span
                    @click.stop="senOldPhoneCode()"
                    v-if="!smsPhoneBtnDisabled"
                    >{{ $t("switchver.t2") }}</span
                  > -->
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
            <div class="three_tip" style="color: #999">
              {{ $t("switchver.t5") }} {{ gloablUserInfo.phone | filPhone }}
              {{ $t("switchver.t6") }}
            </div>
          </div>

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
          <div class="three_btn" @click.stop="oldCodeEnter()">
            {{ $t("switchver.t11") }}
          </div>
        </div>
      </div>

      <!-----步骤2---输入新手机号-->
      <div class="center_card_block" v-if="step == 2">
        <!-- 更换手机号 -->
        <div class="three_row_inputs">
          <div class="select_item">
            <div class="first">{{ $t("accountcenter.t72") }}</div>
            <div class="second">
              <div class="border_input no_border">
                <el-form class="form-wrap" :model="form" ref="form">
                  <!-- 手机号 -->
                  <el-form-item class="number_row" prop="username">
                    <div class="flex_box">
                      <el-dropdown
                        trigger="click"
                        placement="bottom-start"
                        id="country-select-box"
                        @command="selectCountryMent"
                      >
                        <span
                          class="el-dropdown-link"
                          v-show="curSelectCountry"
                        >
                          <div class="country">
                            <!-- {{ curSelectCountry }} -->
                            <img
                              style="width:20px;height:auto;"
                              :src="curSelectCountryIcon"
                              alt=""
                            />
                            <div class="areacode_row" v-show="form.areaCode">
                              <span
                                v-if="
                                  form.areaCode &&
                                    form.areaCode.toString().indexOf('+') == -1
                                "
                                >+</span
                              >
                              {{ form.areaCode }}
                            </div>
                          </div>
                          <i class="el-icon-arrow-down el-icon--right"></i>
                        </span>

                        <el-dropdown-menu slot="dropdown">
                          <div class="search">
                            <div class="search_row">
                              <div class="iconfont icon-search"></div>
                              <input
                                type="text"
                                :placeholder="$t('login.t14')"
                                v-model.trim="areaCodeContent"
                                @input="searchAreaCode()"
                              />
                            </div>
                          </div>
                          <el-dropdown-item
                            :command="item"
                            v-for="(item, index) in areaCodeAll"
                            :key="index"
                          >
                            <!-- {{ item.name }}{{ item.areaCode }} -->
                            <div class="left-country">
                              <img
                                class="icon"
                                style="width:20px;height:auto;"
                                :src="item.url"
                                alt=""
                              />
                              <span class="text"> {{ item.name }}</span>
                            </div>

                            <span class="code">
                              <span
                                v-if="
                                  item.areaCode &&
                                    item.areaCode.toString().indexOf('+') == -1
                                "
                                >+</span
                              >{{ item.areaCode }}</span
                            >
                          </el-dropdown-item>
                        </el-dropdown-menu>
                      </el-dropdown>
                      <input
                        type="text"
                        maxlength="11"
                        v-model.trim="phone.phoneNum"
                      />
                    </div>
                  </el-form-item>
                </el-form>
              </div>
            </div>
            <div class="three_tip" v-if="isShowRedTextTwo && !phone.phoneNum">
              {{ $t("accountcenter.t37") }}
            </div>
          </div>

          <div class="select_item">
            <div class="first flex">{{ $t("accountcenter.t73") }}</div>
            <div class="second">
              <!-- <div class="border_input"></div> -->
              <div class="border_input">
                <input
                  type="text"
                  v-model.trim="phone.phoneCode"
                  maxlength="6"
                  :placeholder="$t('accountcenter.t30')"
                />
                <div class="all_btn" :disabled="smsNewPhoneBtnDisabled">
                  <!-- <span
                    @click.stop="getPhoneCode()"
                    v-if="!smsNewPhoneBtnDisabled"
                    >{{ $t("accountcenter.t38") }}</span
                  > -->
                  <el-button
                    v-if="!smsNewPhoneBtnDisabled"
                    @click.stop="openGee(0)"
                    :loading="newPhoneSendLoading"
                    >{{ $t("accountcenter.t38") }}</el-button
                  >
                  <span v-else class="green sms-code-resend"
                    >{{ $t("switchver.t3") }}({{ codeNewPhoneSeconds }})
                  </span>
                </div>
              </div>
            </div>
            <div class="three_tip" v-if="isShowRedTextTwo && !phone.phoneCode">
              {{ $t("accountcenter.t32") }}
            </div>
          </div>
        </div>
        <div class="aabtn">
          <div class="three_btn" @click.stop="changePhoneFace()">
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
      iconLoadNum:0,
      curSelectCountry: "",
      curSelectCountryIcon: "",
      form: {
        areaCode: "+852"
      },

      areaCodeAll: [],
      areaCodeContent: "", //区号内容
      options: "",
      url: {
        getCountryCode: "/ucenter/web/support/country", //获取区号
        replace: "/ucenter/web/bind/replace" //更换手机号，邮箱
        // replace: "/ucenter/web/replace/phone/send/code" //更换手机号，邮箱
      },
      codePhoneSeconds: 60, // 验证码发送时间间隔
      codeNewPhoneSeconds: 60, //新手机验证码时间间隔
      smsPhoneBtnDisabled: false,
      codeEmailSeconds: 60, // 验证码发送时间间隔
      smsEmailBtnDisabled: false,
      smsNewPhoneBtnDisabled: false,

      phoneSendLoading: false, //发送验证码loading
      voicePhoneSendLoading: false, //发送验证码loading
      emailSendLoading: false, //发送验证码loading
      newPhoneSendLoading: false, //发送验证码loading

      phoneTimer: null,
      emailTimer: null,
      newPhoneTimer: null,

      popTitle: this.$t("changeemail.t13"),
      isShowOptionPop: false,
      popType: 4,
      showOldPayPassTip: false,
      isShowRedTextTwo: false,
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
      },
      isShowGeeTest:true,
      sendType:0
      // new--end----
    };
  },
  components: {
    geetest
  },
  watch: {
    isShowOptionPop(value) {
      this.isShowGeeTest = value
      console.log(value)
      if (!value) {
        this.showPopTextTip = false;
        this.showOldPayPassTip = false;
        this.isShowRedTextTwo = false;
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
    }
  },
  created() {
    this.getCode();
  },
  methods: {
    reLoadGeeTest() {
      this.isShowGeeTest = false;
      this.$nextTick(() => {
        this.isShowGeeTest = true;
      });
    },
    openGee(idx){
      this.$store.commit('app/SET_GT_SOURCE',idx)
      // this.reLoadGeeTest()
      this.sendType = idx; //1邮箱0手机
      let _that = this;
      if(this.$store.state.user.geetestInfo.open == true){
        if (_that.step == 2&&!_that.phone.phoneNum) {
          _that.$message.error(_that.$t("accountcenter.t39"));
          return;
        }else{
          _that.$refs.geetest.checkGee();
        }
      }else{
        if(idx == 1){
          if(this.step == 1){
            this.senOldPhoneCode('',data)
          }else{
            this.getPhoneCode(data)
          }
        }else{
          this.senOldEmailCode()
        }
        
      }
      
    },
    tempLogin(data){
      if(this.sendType == 0){
        if(this.step == 1){
          this.senOldPhoneCode('',data)
        }else{
          this.getPhoneCode(data)
        }
      }else{
        this.senOldEmailCode(data)
      }
    },
    // 区号选择
    selectCountryMent(item) {
      this.form.areaCode = Number(item.areaCode);
      this.curSelectCountry = item.name;
      this.curSelectCountryIcon = item.url;
    },
    // 筛选区号
    searchAreaCode() {
      console.log(this.areaCodeContent);
      if (!this.areaCodeContent) {
        this.areaCodeAll = this.options;
      } else {
        var newList = [];
        this.options.forEach(ele => {
          if (
            ele.areaCode.indexOf(this.areaCodeContent.toUpperCase()) != -1 ||
            ele.name.toUpperCase().indexOf(this.areaCodeContent.toUpperCase()) != -1
          ) {
            newList.push(ele);
          }
        });
        if (!newList.length) {
          newList = [{ areaCode: "", name: "" }];
        }
        this.areaCodeAll = newList;
      }
    },
    //获取区号
    getCode() {
      var that = this;
      that.$Server
        .post(this.url.getCountryCode, { type: 1 })
        .then(res => {
          if (res.data.code == 0) {
            var codeList =
              res && res.data && res.data.data ? res.data.data : [];

            codeList.forEach(ele => {
              if (Number(ele.areaCode) == 852) {
                that.curSelectCountry = ele.name;
                that.curSelectCountryIcon = ele.url;
                that.form.areaCode = Number(ele.areaCode);
              }
            });

            this.options = codeList;
            this.areaCodeAll = this.options;
            this.preload()
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
         // 图片预加载
    preload() {
      for (let i = 0; i < this.areaCodeAll.length; i++) {
        const img = new Image();
        img.src = this.areaCodeAll[i].url;
        img.onload = e => {
          this.iconLoadNum++;
          this.loaded();
        };
        img.onerror = () => {
          this.iconLoadNum++;
          this.loaded();
        };
      }
    },
    loaded() {
      if (this.iconLoadNum === this.areaCodeAll.length) {
        //此时是所有图片加载完成的时候要做事情
        console.log(
          " this.areaCodeAll.length--------------------------------",
          this.areaCodeAll.length
        );
      }
    },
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
    showPop() {
      this.isShowOptionPop = true;
    },
    // 发送原手机/邮箱验证码
    // senOldCode(type) {
    //   let that = this;

    //   that.$Server
    //     // .post("/ucenter/web/bind/code", { type: 2, direction: 2 })//2邮箱，1手机
    //     .post("/ucenter/web/bind/code", { type: type, direction: type })

    //     .then((res) => {
    //       if (res.data.code == 0) {
    //         that.$message({
    //           message: this.$t("changeemail.t14"),
    //           type: "success",
    //         });
    //       } else {
    //         that.$message.error(res.data.message);
    //       }
    //     })
    //     .catch((err) => {
    //       that.$message.error(that.$t("http.t1"));
    //     });
    // },
    // 发送新手机验证码
    getPhoneCode(data) {

      let that = this;
      if (!that.phone.areaCode) {
        that.$message.error(this.$t("resetinput.t14"));
        return;
      }

      if (!that.phone.phoneNum) {
        that.$message.error(this.$t("accountcenter.t39"));
        return;
      }
      // "/ucenter/web/send/phone",
      
      let sendParams ={
        areaCode: Number(that.phone.areaCode),
        // phone: that.phone.phoneNum,
        account: that.phone.phoneNum,
        module: "replace_phone",
        type: 1 
      }
      if(data){
        sendParams = {
          areaCode: Number(that.phone.areaCode),
          account: that.phone.phoneNum,
          module: "replace_phone",
          type: 1,
          ...data
        }
      }
      that.newPhoneSendLoading = true;
      that.$Server
        .post("/ucenter/web/replace/phone/send/code", sendParams)
        .then(res => {
          that.newPhoneSendLoading = false;
          if (res.data.code == 0) {
            that.$message({
              message: this.$t("changeemail.t14"),
              type: "success"
            });
            that.smsNewPhoneBtnDisabled = true;
            localStorage.setItem("sendNewPhoneTime", moment().valueOf() / 1000);
            that.handleNewSmsPhoneTime(60);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 语音验证码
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
      let params = {
        type: 1, 
        direction: 1, 
        isCall
      }
      if(data){
        params = {
          type: 1, 
          direction: 1, 
          isCall,
          ...data
        }
      }
      that.$Server
        .post("/ucenter/web/bind/code", params)
        .then(res => {
          type != "voice"
            ? (that.phoneSendLoading = false)
            : (this.voicePhoneSendLoading = false);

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
    //发送原邮箱验证码
    senOldEmailCode(data) {
      let that = this;
      this.emailSendLoading = true;
      let params ={
        type: 1,
        direction: 2,
      }
      if(data){
        params ={
          type: 1,
          direction: 2,
          ...data
        }
      }
      that.$Server
        .post("/ucenter/web/bind/code", params)
        .then(res => {
          that.emailSendLoading = false;
          if (res.data.code == 0) {
            that.$message({
              message: this.$t("changeemail.t14"),
              type: "success"
            });
            localStorage.setItem("senOldEmailTime", moment().valueOf() / 1000);
            that.handleSmsEmailTime(60);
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
      var send = {
        emailCode: this.verifyCodeParams.codeEmail,
        phoneCode: this.verifyCodeParams.codePhone,
        googleCode: this.verifyCodeParams.codeGoogle

        // type: 1,
      };
      console.log("22222222222-send", send);
      return that.$Server.post("/ucenter/web/bind/replaceVarify", send);
    },

    // 步骤1确定按钮
    oldCodeEnter() {
      var that = this;

      if (
        this.gloablUserInfo.phoneVerify == 1 &&
        !this.verifyCodeParams.codePhone
      ) {
        this.$message.error(this.$t("switchver.t4"));
        return;
      }

      if (
        this.gloablUserInfo.emailVerify == 1 &&
        !this.verifyCodeParams.codeEmail
      ) {
        this.$message.error(this.$t("switchver.t9"));
        return;
      }
      if (
        this.gloablUserInfo.googleVerify == 1 &&
        !this.verifyCodeParams.codeGoogle
      ) {
        this.$message.error(this.$t("switchver.26"));
        return;
      }
      // this.showOldPayPassTip = true;
      this.checkVerify()
        .then(res => {
          if (res.data.code == 0) {
            this.showOldPayPassTip = false;
            this.step = 2;
            this.popTitle = this.$t("bindphone.t18");
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    //更换手机号接口
    changePhoneFace() {
      var that = this;
      this.isShowRedTextTwo = true;
      if (this.phone.phoneCode.length < 6) {
        // this.$message.error(that.$t("accountcenter.t60"));
        return;
      }
      that.bingPhoneTitle = that.$t("accountcenter.t35");

      if (!this.phone.phoneNum || this.phone.phoneNum.length < 1) {
        return;
      }

      var sendPar = {
        code: this.phone.phoneCode,
        replaceObj: `${this.phone.areaCode}_${this.phone.phoneNum}`,
        type: "1"
      };

      that.$Server
        .post(this.url.replace, sendPar)
        .then(res => {
          if (res.data.code == 0) {
            that.verifyCodeParams.codeEmail = "";
            that.verifyCodeParams.codePhone = "";
            that.phone.phoneCode = "";
            that.phone.phoneNum = "";
            that.phone.areaCode = "";
            that.isShowOptionPop = false;
            that.$message.success(that.$t("accountcenter.t61"));
            //重新获取页面信息
            that.$emit("reget");
            // that.$router.go(0);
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
                  width: 110px;
                  height: 32px;
                  border-radius: 6px;
                  //   border: 1px solid #f1f1f1;
                  border: none;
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
                  min-width: 110px;
                  text-align: right;
                  font-weight: 500;
                  // color: #999999;
                  color:var(--font-primary-color);
                  .green {
                    color: #999;
                  }
                  .el-button{
                    font-size:12px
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
      .el-button{
        padding:0;
        &:hover{
          background: none;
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
.el-form-item.number_row {
  flex: 1;
  .flex_box {
    height: 100%;
    box-sizing: border-box;
    display: flex;
    .el-dropdown-link {
      display: flex;
      align-items: center;
      height: 100%;
      .country {
        max-width: 100px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }
  }

  .areacode_row {
    margin-left: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  input {
    padding-left: 10px;
    box-sizing: border-box;
    border: none !important;
    outline: none !important;
  }

  border-radius: 4px;
  border: 1px solid #eaedf2;
}
.left-country {
  display: flex;
  justify-content: center;
  align-items: center;
  .icon {
    margin-right: 10px;
  }
}
.el-dropdown-menu__item {
  display: flex;
  justify-content: space-between;
  .text {
    margin-right: 20px;
  }
}
.el-dropdown-menu.el-popper {
  max-height: 360px;
  overflow-y: scroll;
}
.form-wrap {
  width: 100%;
  margin: auto;
}
</style>
