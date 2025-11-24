<template>
  <div class="input-wrap-forget">
    <base-box :title="$t('resetinput.t13')" v-if="step == 0">
      <!-- <div class="first_row">
        <img src="@/assets/imgs/currency/tip.png" alt="" />
        {{ $t("accountcenter.t40") }}
      </div> -->
      <ul class="tab-wrap">
        <li
          :class="['tab-item', tabIndex === idx ? 'active' : '']"
          v-for="(item, idx) in tabs"
          :key="idx"
          @click="handleUpdateTabIndex(idx)"
        >
          {{ item.label }}
        </li>
      </ul>
      <p class="tip-txt">{{ $t("resetinput.t1") }}</p>
      <el-form class="form-wrap" :model="form" :rules="rules" ref="form">
        <el-form-item class="number_row" prop="phoneNum" v-if="tabIndex === 0">
          <div class="flex_box">
            <el-dropdown
              trigger="click"
              placement="bottom-start"
              id="country-select-box"
              @command="selectCountryMent"
            >
              <span class="el-dropdown-link" v-show="curSelectCountry">
                <div class="country">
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
                      :placeholder="$t('login.t14')"
                      type="text"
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
              v-model.trim="form.phoneNum"
              :placeholder="$t('login.t2')"
              class="country-select"
            />
          </div>
        </el-form-item>
        <el-form-item prop="email" v-else>
          <el-input
            v-model="form.email"
            :placeholder="$t('resetinput.t4')"
            :class="$route.params.lang == 'fa'?'fa-mail':''"
          ></el-input>
        </el-form-item>
      </el-form>
      <button class="m-btn" @click="onSubmit">
        {{ $t("resetinput.t5") }}
      </button>
    </base-box>

    <!-- <validate-code
      v-else-if="step == 1"
      v-bind="validateCodeProps"
      @confirm="handleValidateCode"
    /> -->

    <reset-pwd
      ref="resetPwd"
      v-else-if="step == 2"
      @finished="handleResetPwdFinish"
    />
    <reset-succ v-else-if="step == 3" />

    <!-- 极验 -->
    <geetest ref="geetest" @toLogin="submitOldAccount" v-if="isShowGeeTest" />

    <forgetVerify
      ref="forgetVerify"
      :verifyTypeData="verifyTypeData"
      @weblogin="checkVerifyCode"
    />
  </div>
</template>
<script>
import baseMixin from "../account/baseMixin";
import ResetPwd from "./ResetPwd";
import ResetSucc from "./ResetSucc";
import geetest from "@/components/geetest/geetest";
import { emailValidate, phoneValidate } from "@/lib/utils";
import md5 from "md5";

export default {
  mixins: [baseMixin],
  components: {
    ResetPwd,
    ResetSucc,
    geetest,
    forgetVerify: () => {
      return import("./forgetVerify.vue");
    }
  },
  data() {
    var validatePhoneNum = (rule, value, callback) => {
      if (phoneValidate(value) && value.length < 20) return callback();
      callback(new Error(this.$t("resetinput.t6")));
    };

    var validateEmail = (rule, value, callback) => {
      if (emailValidate(value)) return callback();
      callback(new Error(this.$t("resetinput.t7")));
    };

    return {
      iconLoadNum: 0,
      isShowGeeTest: true,
      areaCodeAll: [],
      areaCodeContent: "", //区号内容
      tabs: [
        {
          label: this.$t("login.t11")
        },
        {
          label: this.$t("login.t12")
        }
      ],
      tabIndex: 0,
      areaCountryInfo: {},
      options: "",
      dataToken: [],
      form: {
        areaCode: "+852",
        token: "",
        phoneNum: "",
        email: ""
      },
      verifyTypeData: {},
      rules: {
        phoneNum: [
          {
            required: true,
            message: this.$t("resetinput.t10"),
            trigger: "blur"
          },
          { validator: validatePhoneNum, trigger: "blur" }
        ],
        email: [
          {
            required: true,
            message: this.$t("resetinput.t11"),
            trigger: "blur"
          },
          { validator: validateEmail, trigger: "blur" }
        ]
      },
      url: {
        getCountryCode: "/ucenter/web/support/country", //获取区号
        // getLgPassword1: "/ucenter/web/retrieve/password1/web", //忘记密码第一步
        // getLgPassword2: "/ucenter/web/retrieve/password2/web"
      },
      step: 0,
      curSelectCountry: "", //当前地区
      curSelectCountryIcon: "",
      passOneToken: "",
      qeeData:{}
    };
  },
  computed: {
    validateCodeProps() {
      const {
        isPhone,
        isEmail,
        form: { phoneNum, email },
        areaCountryInfo: { areaCode }
      } = this;
      return {
        account: isPhone ? phoneNum : email,
        areaCode: this.form.areaCode,
        isPhone,
        isEmail,
        module: "retrieve" // 找回密码
      };
    },
    isPhone() {
      return this.tabIndex === 0;
    },
    isEmail() {
      return this.tabIndex === 1;
    }
  },
  created() {
    this.getCode();
  },
  methods: {
    // 区号选择
    selectCountryMent(item) {
      console.log("区号：---------------", item.name);
      this.form.areaCode = item.areaCode;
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
          newList.push({
            areaCode: "",
            enName: "",
            language: "",
            localCurrency: "",
            name: ""
          });
        }
        this.areaCodeAll = newList;
      }
    },
    handleResetPwdFinish(password) {
      var that = this;
      var username = "";
      if (this.tabIndex) {
        username = this.form.email;
      } else {
        username = this.form.areaCode + "_" + this.form.phoneNum;
      }
      console.log("token", this.passOneToken);
      console.log("username", username);
      that.$Server
        .post("/ucenter/web/retrieve/password2", {
          // token: this.dataToken,
          token: this.passOneToken,
          password: md5(password),
          // username: `${this.form.areaCode}_${this.form.phoneNum}`
          username: username
        })
        .then(res => {
          if (res.data.code == 0) {
            this.$message.success(this.$t("resetinput.t12"));
            //修改密码成功跳转到首页
            that.$store.commit("user/setUserInfo", res.data.data);
            // if (IMSDK._socket) {
            //   IMSDK.disconnectSocket();
            // }

            // that.$store.commit("user/saveWillLoginImId", res.data.data.id);
            that.$router.push({ name: "Home" });

            that.$message({
              message: this.$t("login.t13"),
              type: "success"
            });
            // this.step = 3;
          } else {
            // that.refs.resetPwd.reLoadGeeTest();
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 提交安全验证码
    checkVerifyCode(data) {
      var that = this;
      that.passOneToken = data;

      that.step = 2;
    },
    // 提交验证码
    // handleValidateCode(smsCode) {
    //   var self = this;
    //   if (this.isPhone) {
    //     self.$Server
    //       .post(this.url.getLgPassword1, {
    //         code: Number(smsCode),
    //         areaCode: Number(this.form.areaCode),
    //         username: `${Number(this.form.areaCode)}_${this.form.phoneNum}`
    //         // username: `${Number(this.form.areaCode)}_${this.form.phoneNum}`,
    //       })
    //       .then(res => {
    //         if (res.data.code == 0) {
    //           this.dataToken =
    //             res && res.data && res.data.data ? res.data.data : [];
    //           this.step = 2;
    //         } else {
    //           self.$message.error(res.data.message);
    //         }
    //       })
    //       .catch(err => {
    //         // self.$message.error(self.$t("http.t1"));
    //       });
    //   } else {
    //     self.$Server
    //       .post(this.url.getLgPassword1, {
    //         code: smsCode,
    //         username: this.form.email
    //       })
    //       .then(res => {
    //         if (res.data.code == 0) {
    //           this.dataToken =
    //             res && res.data && res.data.data ? res.data.data : [];
    //           this.step = 2;
    //         } else {
    //           self.$message.error(res.data.message);
    //         }
    //       })
    //       .catch(err => {
    //         // self.$message.error(self.$t("http.t1"));
    //       });
    //   }
    // },
    handleUpdateTabIndex(idx) {
      this.$store.commit('app/SET_GT_SOURCE',idx==0?'1':'0')
      this.tabIndex = idx;
      this.$refs.form.resetFields();
    },

    // 1.提交忘记账号
    onSubmit() {
      var that = this;
      this.$refs.form.validate(valid => {
        console.log("valid", valid);
        console.log(this.form.areaCode);

        if (!this.tabIndex && !this.form.areaCode) {
          this.$message.error(this.$t("resetinput.t14"));
          return;
        }

        if (valid) {
          if(that.$store.state.user.geetestInfo.open == true){
            that.$refs.geetest.checkGee();
          }else{
            that.submitOldAccount()
          }
          // return;
          // this.step = 1;
        }
      });
    },
    // 2.提交极验数据,返回安全验证信息
    submitOldAccount(data) {
      console.log("data", data);
      let qeeData  = data;
      var that = this;
      var newParams = {};

      if (this.tabIndex) {
        newParams.username = this.form.email;
      } else {
        newParams.username = this.form.areaCode + "_" + this.form.phoneNum;
      }
      if(data){
        newParams.captcha_id = data.captcha_id;
        newParams.captcha_output = data.captcha_output;
        newParams.gen_time = data.gen_time;
        newParams.lot_number = data.lot_number;
        newParams.pass_token = data.pass_token;
        newParams.type = this.$store.state.app.source
      }
      console.log(newParams,"===newParams")
      that.$Server.post("/ucenter/web/security/queryName", newParams).then(res => {
        if (res.data.code == 0) {
          that.verifyTypeData = res.data;
          that.verifyTypeData.data.forgetAccount = newParams.username;
          that.verifyTypeData.verifyData = qeeData
          // 极验通过,开始安全验证
          that.startForgetVerify();

        } else {
          console.log("fail-res.data", res.data);
          that.$message.error(res.data.message);
        }
      });
    },
    // 安全验证-验证码
    startForgetVerify() {
      this.$refs.forgetVerify.showPop(
        this.verifyTypeData,
        this.tabIndex ? "email" : "phone"
      );
    },
    //获取区号
    getCode() {
      var self = this;
      self.$Server
        .post(this.url.getCountryCode, { type: 0 })
        .then(res => {
          if (res.data.code == 0) {
            this.options =
              res && res.data && res.data.data ? res.data.data : [];
            this.areaCodeAll = this.options;
            this.preload();
            var resData = res && res.data && res.data.data ? res.data.data : [];
            resData.forEach(ele => {
              if (Number(ele.areaCode) == 852) {
                self.curSelectCountry = ele.name;
                self.curSelectCountryIcon = ele.url;
                self.form.areaCode = ele.areaCode;
              }
            });
          } else {
            self.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // self.$message.error(self.$t("http.t1"));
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
    }
  }
};
</script>
<style lang="less" scoped>
.el-dropdown-menu.el-popper {
  width: 360px;
  max-height: 360px;
  overflow-y: scroll;
  padding: 24px;
}
.el-dropdown-menu__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 20px;
  .left-country {
    display: flex;
    gap: 12px;
    align-items: center;
    .text {
      color: var(--text-primary-color);
    }
  }
  .code {
    color: var(--text-primary-color);
  }
}


.search {
  background: var(--background-input-gray);
  border: 1px solid var(--border-tag-gray);
  width: 100%;
  height: 43px;
  box-sizing: border-box;
  border-radius: 20px;
  margin-bottom: 24px;
  .search_row {
    width: 90%;
    padding-right: 10px;
    box-sizing: border-box;
    //   width: 372px;
    height: 40px;
    margin: 0 auto;
    box-sizing: border-box;
    background: var(--background-input-gray);
    border-radius: 6px;
    display: flex;
    align-items: center;
  


    .iconfont {
      margin-left: 10px;
      margin-right: 10px;
      color: var(--text-primary-color);
    }
    /deep/ input {
      padding: 0;
      flex: 1;
      height: 100%;
      border: none;
      outline: none;
      border-radius: 0 6px 6px 0;
      font-size: 14px;
      color: var(--font-light-white);
      background: var(--background-input-gray);
    }
  }
}

.input-wrap-forget {
  min-height: calc(100vh - 493px);
  background: var(--background-pure-white);
  /deep/ .box-wrap {
    max-width: 540px;
    padding: 0;
    width: 540px;
    padding: 28px 32px;
    box-sizing: border-box;
    border-radius: 20px;
    border: 1px solid var(--border-tag-gray);
    background-color: var(--background-secondary);
  }
  .first_row {
    margin-bottom: 30px;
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
  /deep/ .el-dropdown-menu__item{
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .el-select-dropdown__item {
    display: flex;
    justify-content: space-between;
    .text {
      margin-right: 20px;
    }
  }
  .form-wrap {
    /deep/ .el-input input{
      height: 44px;
      background: var(--background-input-gray);
      border-radius: 20px;
      border: 1px solid var(--border-tag-gray);
      color: var(--font-lv2-color);
      font-size: 14px;
      font-weight: 500;
      &::placeholder{
        color: #777E90;
      }
      &:active,
      &:focus-within {
        border: 1px solid var(--border-cyan);
      }
    }
    input{
      font-size: 14px;
      font-weight: 500;
      &::placeholder{
        color: #777E90;
      }
    }
    .flex-row {
      display: flex;
      align-items: center;
    }

    .country-select {
      margin-left: 2%;
      border: none;
    }
  }
  .tip-txt {
    margin: 16px 0;
    font-size: 16px;
    font-weight: 500;
    color: var(--text-primary-color);
  }
  .tab-wrap {
    display: flex;
    height: 56px;
    font-size: 16px;
    margin: 0 -24px;
    padding: 0 24px;
    position: relative;
    gap: 40px;
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 24px;
      right: 24px;
      height: 1px;
      background: var(--border-tag-gray);
    }
    .tab-item {
      display: flex;
      align-items: center;
      cursor: pointer;
      position: relative;
      font-size: 20px;
      font-family: DIN-Regular, DIN;
      font-weight: 500;
      color: #777E90;
      line-height: 17px;
      &::before {
        content: "";
        position: absolute;
        left: 0;
        bottom: 0;
        width: 100%;
        height: 2px;
        border-radius: 2px;
        background: transparent;
      }
      &.active {
        color:  var(--text-primary-color);
        &::before {
          background:  var(--background-primary-color);
        }
      }
    }
  }
  .m-btn {
    width: 100%;
    height: 44px;
    background: var(--background-primary-color);
    border-radius: 32px;
    font-size: 16px;
    font-weight: 500;
    color: #141414;
    line-height: 22px;
    &:active {
      background-color: var(--background-primary-color-85);
    }
  }
  .form-wrap {
    width: 100%;
    .hasSend {
      color: var(--font-default-color);
      margin-right: 12px;
    }
  }
  ::v-deep .country-select {
    .el-input__inner {
      padding-left: 120px;
    }
  }
  /deep/ .el-form-item.number_row {
    flex: 1;
    border: 0 !important;
    
    .flex_box {
      height: 44px;
      background: var(--background-input-gray);
      border-radius: 20px;
      border: 1px solid var(--border-tag-gray);
      padding: 0 20px 0 10px;
      box-sizing: border-box;
      display: flex;
      &:active,
        &:focus-within {
          border: 1px solid var(--border-cyan);
        }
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
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 14px;
      font-weight: 500;
      color: var(--text-primary-color);
    }
    input {
      flex: 1;
      padding-left: 10px;
      box-sizing: border-box;
      border: none !important;
      outline: none !important;
      background-color: var(--background-input-gray);
      color: var(--font-default-color);
      font-size: 14px;
      font-weight: 500;
      &::placeholder{
        color: #777E90;
      }
    }

    border-radius: 4px;
    border: 1px solid var(--border-color);
  }
}
.fa-style{
  .el-form-item{
    .el-input__suffix{left: 0px;right: auto;}
    /deep/.el-form-item__error{
      left: auto;
      right: 15px;
    }
  }
  .input-wrap-forget .tab-wrap .tab-item{
    &:first-child{
      margin-right: 0;
    }
  }
}
.fa-mail{
  /deep/.el-input__inner{
    direction: ltr;
    text-align: right;
  }

}
</style>
