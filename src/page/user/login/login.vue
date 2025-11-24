<template>
  <!-- v-loading.fullscreen.lock="loginLoading" -->
  <base-box class="login-page" :title="$t('login.t1')">
    <vue-element-loading
      :active="this.$store.state.user.vueElementLoading"
      spinner="bar-fade-scale"
      color="#07F0FF"
      :background-color="'var(--background-secondary)'"
      size="64"
    />
    <div class="login-box">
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
      <el-form class="form-wrap" :model="form" :rules="rules" ref="form">
        <!-- 邮箱 -->
        <el-form-item prop="email" v-if="tabIndex == 0">
          <el-input
            v-model.trim="form.email"
            :placeholder="$t('login.t3')"
            :class="$route.params.lang == 'fa'?'fa-mail':''"
          ></el-input>
        </el-form-item>
        <!-- 手机号 -->
        <el-form-item class="number_row" prop="username" v-if="tabIndex == 1">
          <div class="flex_box">
            <el-dropdown
              trigger="click"
              :placement="isRTL ? 'bottom-end' : 'bottom-start'"
              id="country-select-box"
              @command="selectCountryMent"
              :append-to-body="true"
            >
              <span class="el-dropdown-link" v-show="curSelectCountry">
                <div class="country">
                  <!-- {{ curSelectCountry }} -->
                  <img
                    style="width:20px;height:auto;"
                    :src="curSelectCountryIcon"
                    alt=""
                  />
                  <div class="areacode_row" v-show="form.areaCode">
                    <span v-if="form.areaCode && form.areaCode.toString().indexOf('+') == -1 && !isRTL">+</span>
                    <span>{{ form.areaCode }}</span>
                    <span v-if="form.areaCode && form.areaCode.toString().indexOf('+') == -1 && isRTL">+</span>
                  </div>
                </div>
                <i class="el-icon-arrow-down el-icon--right"></i>
              </span>

              <el-dropdown-menu class="country-select-box" slot="dropdown">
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
                <div class="country-list-box">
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
                      <span v-if="item.areaCode && item.areaCode.toString().indexOf('+') == -1 && !isRTL">+</span>
                      <span>{{ item.areaCode }}</span>
                      <span v-if="item.areaCode && item.areaCode.toString().indexOf('+') == -1 && isRTL">+</span>
                    </span>
                  </el-dropdown-item>
                </div>
              </el-dropdown-menu>
            </el-dropdown>

            <input
              v-model.trim="form.username"
              :placeholder="$t('login.t2')"
              class="country-select"
            />
          </div>
        </el-form-item>

        <el-form-item class="position_parent" prop="password">
          <el-input
            v-if="showLoginPass"
            type="text"
            v-model.trim="form.password"
            :placeholder="$t('login.t4')"
            :class="$route.params.lang == 'fa'?'fa-password':''"
          ></el-input>

          <el-input
            v-if="!showLoginPass"
            type="password"
            v-model.trim="form.password"
            :placeholder="$t('login.t4')"
            :class="$route.params.lang == 'fa'?'fa-password':''"
          ></el-input>

          <span
            v-if="!showLoginPass && form.password"
            class="eye iconfont icon-eye-slash"
            @click.stop="showLoginPass = !showLoginPass"
          ></span>
          <span
            v-if="showLoginPass && form.password"
            class="eye iconfont icon-eyes"
            @click.stop="showLoginPass = !showLoginPass"
          ></span>
        </el-form-item>

        <!-- 极验 -->
        <!-- <el-form-item> -->
        <geetest ref="geetest" @toLogin="tempLogin" v-if="isShowGeeTest" />
        <!-- </el-form-item> -->
      </el-form>
      <p class="account-wrap">
        <span class="forget" @click.stop="toForget()">{{ $t("login.t6") }}</span>
        <router-link to="register">
          <span class="register-text">{{ $t("login.t7") }}</span>
          <i>{{ $t("login.t8") }}</i>
        </router-link>
      </p>
      <button class="m-btn" @click="onSubmit">
        {{ $t("login.t5") }}
      </button>
    </div>
   
    <loginVerify
      ref="loginVerify"
      :verifyTypeData="verifyTypeData"
      @weblogin="webLogin"
      @geetest-for-send-code="handleGeetestForSendCode"
    />
  </base-box>
</template>
<script>
import myUtils from "@/lib/utils/myutils.js";
//--------------im聊天-----start---------------

/** 用于存储"记住密码"标识到本地cookie的key */
var COOKIE_KEY_IS_NEED_SAVE_PASSWORD = "is_nsp";
/** 用于存储"登陆账号"到本地cookie的key */
var COOKIE_KEY_SAVED_ACCOUNT = "sac";
/** 用于存储"记住密码"标识到本地cookie */
var COOKIE_KEY_SAVED_PASSWORD = "sps";
/** 存储登陆认证成功后服务端返回的本地用户完整信息的cookie过期时间 */
var COOKIE_KEY_NEED_SAVE_PASSWORD_$EXPIRETIME = 30 * 24 * 60 * 60 * 1000; // 单位：毫秒，目前是保存30*24小时

//--------------------------------------------------------------------------- 登陆相关 START

/**
 * 保存登陆密码（当然也含登陆账号了）。
 *
 * @param account
 * @param psw
 */

// FIXME: 注意，为了安全，保存密码到本地cookie的功能建议在生产环境下停用！本工程中为了简单直观地演示此功能，是直接明文保存的
function saveAccountAndPswToCookie(account, psw) {
  var expireDateTime = new Date();
  expireDateTime.setTime(
    expireDateTime.getTime() + COOKIE_KEY_NEED_SAVE_PASSWORD_$EXPIRETIME
  );

  // 保存至cookie
  $.cookie(COOKIE_KEY_SAVED_ACCOUNT, account, {
    expires: expireDateTime,
    path: "/"
  }); // 所有路径都能读取
  $.cookie(COOKIE_KEY_SAVED_PASSWORD, psw, {
    expires: expireDateTime,
    path: "/"
  }); // 所有路径都能读取
}

function saveIsNeedRememberPasswordToCookie(needSave) {
  // 不需要保存密码，则首先尝试将之前保存的难删除掉
  if (!needSave) clearAccountAndPswToCookie();

  var expireDateTime = new Date();
  expireDateTime.setTime(
    expireDateTime.getTime() + COOKIE_KEY_NEED_SAVE_PASSWORD_$EXPIRETIME
  );
  // 保存至cookie
  $.cookie(COOKIE_KEY_IS_NEED_SAVE_PASSWORD, needSave ? "1" : "0", {
    expires: expireDateTime,
    path: "/"
  }); // 所有路径都能读取
}

function readAccountFromCookie() {
  return $.cookie(COOKIE_KEY_SAVED_ACCOUNT);
}

function readPswFromCookie() {
  return $.cookie(COOKIE_KEY_SAVED_PASSWORD);
}

/**
 * 清除登陆密码（当然也含登陆账号了）。
 */
function clearAccountAndPswToCookie() {
  $.removeCookie(COOKIE_KEY_SAVED_ACCOUNT, { path: "/" });
  $.removeCookie(COOKIE_KEY_SAVED_PASSWORD, { path: "/" });
  //location.reload();
}

/**
 * 界面上勾选"保存登陆密码"时，将此勾选开关结果保存起来，以备下次打开登陆界面时使用。
 *
 * @param needSave
 */
// function saveIsNeedRememberPasswordToCookie(needSave) {
//   // 不需要保存密码，则首先尝试将之前保存的难删除掉
//   if (!needSave) clearAccountAndPswToCookie();

//   var expireDateTime = new Date();
//   expireDateTime.setTime(
//     expireDateTime.getTime() + COOKIE_KEY_NEED_SAVE_PASSWORD_$EXPIRETIME
//   );
//   // 保存至cookie
//   $.cookie(COOKIE_KEY_IS_NEED_SAVE_PASSWORD, needSave ? "1" : "0", {
//     expires: expireDateTime,
//     path: "/",
//   }); // 所有路径都能读取
// }

/**
 * 读取上次保存过的"保存登陆密码"开关值。
 *
 * @returns {boolean}
 */
function readIsNeedRememberPasswordFromCookie() {
  return "1" == $.cookie(COOKIE_KEY_IS_NEED_SAVE_PASSWORD) ? true : false;
}

/**
 * 登陆界面上的"保存登陆密码"复选框是否勾选。
 *
 * @returns {String|false|null|*|jQuery}
 */

/**
 * 显示或取消显示登陆进度提示UI.
 *
 * @param show
 */
// function showLoginLoading(show) {
//   var $loaingUIObj = $("#rbchat-wrapper-loadding");

//   if (show) $loaingUIObj.removeClass("hide");
//   else $loaingUIObj.addClass("hide");
// }

/**
 * 显示或隐藏显示登陆表单UI.
 *
 * @param show
 */
function showLoginUI(show) {
  var $loginUIObj = $("#rbchat-wrapper-login");

  if (show) {
    $loginUIObj.removeClass("hide");

    // 读取上次保存的值
    $("#rbchat-form-rememberPswCb").attr(
      "checked",
      readIsNeedRememberPasswordFromCookie()
    );

    // 读取出之前保存的密码（当然含登陆账号了）
    var accountFromCookie = readAccountFromCookie();
    var pswFromCookie = readPswFromCookie();
    if (accountFromCookie) $("#rbchat-form-loginname").val(accountFromCookie);
    if (pswFromCookie) $("#rbchat-form-loginpsw").val(pswFromCookie);
  } else $loginUIObj.addClass("hide");
}

function refreshLoginValue(account, psw) {
  $("#rbchat-form-loginname").val(account);
  $("#rbchat-form-loginpsw").val(psw);
}

/**
 * 显示或隐藏注册UI.
 *
 * @param show
 */
function showRegisterUI(show) {
  var $UIObj = $("#rbchat-wrapper-register");

  if (show) $UIObj.removeClass("hide");
  else $UIObj.addClass("hide");
}

//--------------------------------------------------------------------------- 忘记密码相关 START
function doForgot() {
  var registerMail = $.trim($("#rbchat-form-forgot-registerMail").val());
  if (registerMail.length === 0) {
    alert("请填入注册邮箱！");
    return;
  }
  if (!RBChatUtils.stringIsEmail(registerMail)) {
    alert("邮箱格式无效，请确认！");
    return;
  }

  var $sendForgotMailBtn = $("#rbchat-form-forgot-sendForgotMailBtn");
  disbableSubmitBtn($sendForgotMailBtn, true);
  $sendForgotMailBtn.text("发送中 ...");

  // 调用HTTP REST接口："【接口1008-3-9】"密记密码"邮件请求"，详见接口文档或服务端代码。
  RBChatRestHelper.submitForgotPasswordToServer(
    registerMail,
    // 成功后的回调
    function(returnValue) {
      alert('邮件已发送，请前往邮箱"' + registerMail + '"查收此邮件。');

      // 恢复按钮的UI样式
      disbableSubmitBtn($sendForgotMailBtn, false);
      $sendForgotMailBtn.text("发送邮件");
    },
    // 失败后的回调
    function(errorThrownStr) {
      alert("密记密码接口调用出错了，原因是：" + errorThrownStr);

      // 恢复按钮的UI样式
      disbableSubmitBtn($sendForgotMailBtn, false);
      $sendForgotMailBtn.text("发送邮件");
    }
  );
}

//--------------------------------------------------------------------------- 忘记密码相关 START
/**
 * 显示或隐藏忘记密码UI.
 *
 * @param show
 */
function showForgotUI(show) {
  var $UIObj = $("#rbchat-wrapper-forgot");

  if (show) $UIObj.removeClass("hide");
  else $UIObj.addClass("hide");
}

function hideAllUI() {
  showLoginUI(false);
  showRegisterUI(false);
  showForgotUI(false);
}

/**
 * 为某按钮设置禁用或解除禁用样式。
 *
 * @param btnObj
 * @param disabled true表示高性能为禁用，否由解除禁用
 */
function disbableSubmitBtn(btnObj, isDisabled) {
  if (isDisabled) btnObj.attr("disabled", "disabled");
  else btnObj.removeAttr("disabled");
}

function gotoMainUI() {
  // 跳转到主界面，进入真正的im界面
  window.location.href = "../index.html";
}

// showLoginUI(true);

//--------------im聊天-----end---------------

import baseMixin from "@/components/account/baseMixin";
// import selectCountry from "@/components/base/SelectCountry";
import geetest from "@/components/geetest/geetest";
import { emailValidate, phoneValidate } from "@/lib/utils";
import md5 from "md5";
import VueElementLoading from "vue-element-loading";
export default {
  mixins: [baseMixin],
  components: {
    VueElementLoading,
    // selectCountry,
    geetest,
    loginVerify: () => {
      return import("./loginVerify/loginVerify.vue");
    }
  },
  data() {
    var validateusername = (rule, value, callback) => {
      if (phoneValidate(value) && value.length < 20) return callback();
      callback(new Error(this.$t("login.t9")));
    };

    var validateEmail = (rule, value, callback) => {
      if (emailValidate(value)) return callback();
      callback(new Error(this.$t("login.t10")));
    };

    return {
      isForSendCode: false,
      sendCodeType: null,
      num: 0,
      verifyTypeData: {},
      showLoginPass: false,
      isShowGeeTest: true,
      areaCodeAll: [],
      areaCodeContent: "", //区号内容
      loginLoading: false,
      areaCountryInfo: {},
      curSelectCountry: "",
      curSelectCountryIcon: "",
      areaCodeList: [],
      redirect:'',
      tabs: [
        {
          label: this.$t("login.t12")
        },
        {
          label: this.$t("login.t11")
        }
      ],
      tabIndex: 0,
      form: {
        // fiat: "",
        areaCode: "+852",
        email: "",
        username: "",
        password: ""
      },
      rules: {
        username: [
          { required: true, message: this.$t("login.t2"), trigger: "blur" },
          { validator: validateusername, trigger: "blur" }
        ],
        email: [
          { required: true, message: this.$t("login.t3"), trigger: "blur" },
          { validator: validateEmail, trigger: "blur" }
        ],
        password: [
          { required: true, message: this.$t("login.t4"), trigger: "blur" }
        ]
      },
    };
  },
  computed: {
    isRTL() {
      return this.$i18n.locale === 'ar-ae'
    }
  },
  created() {

    //  var passStr = md5('Zxc123..');
    //  console.log('passStr',passStr)
    let pathData = this.$route.query.redirect;
    if(pathData){
      this.redirect = pathData;
    }

    this.getCountryList();

    if (this.$route.query.type && this.$route.query.type == "phone") {
      console.log("phone");
      this.tabIndex = 1;
      this.form.username = this.$route.query.account;
    }

    if (this.$route.query.type && this.$route.query.type == "email") {
      console.log("email");
      this.tabIndex = 0;
      this.form.email = this.$route.query.account;
    }
  },
  methods: {
    getImAddr(uid, upass) {
      var that = this;
      this.$Server
        .get("/im_addr")
        .then(res => {
          if (res.data.code == 0) {
            var imUrl = res && res.data && res.data.data ? res.data.data : "";

            localStorage.setItem("imUrl", JSON.stringify(imUrl));
            window.$urlConfig.imUrl = imUrl.http + "/";
            // console.log('window.$urlConfig',window.$urlConfig)

            that.doLoginWs(uid, upass);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    },
    doLoginWs(uid, upass) {
      var that = this;

      var that = this;
      var loginName = uid;
      var loginPsw = upass;

      // console.log("随机账号登录参数:loginName,loginPsw", loginName, loginPsw);

      // 提交登陆认证
      RBChatRestHelper.submitLoginToServer(
        loginName,
        loginPsw,
        function(returnValue) {
          // 根据接口定义，返回不为空即表示认证成功
          if (!RBChatUtils.isStringEmpty(returnValue)) {
            console.log("随机账号-----IM登录认证成功！");
            var resData = JSON.parse(returnValue);

            // 保存随机登录账户信息
            localStorage.setItem("randonIm", resData.authed_info);
            // that.localSocket();
          }
          // 返回是空，即表示认证失败
          else {
            console.warn("随机登录认证失败。");
          }
        },
        function(errorThrownStr) {
          console.log("err");

          that.loginLoading = false;
        }
      );
    },

    // 筛选区号
    searchAreaCode() {
      var filKeyword = this.areaCodeContent;
      if (filKeyword[0] == "+") {
        filKeyword = filKeyword.slice(1);
      }

      if (!filKeyword) {
        this.areaCodeAll = this.areaCodeList;
      } else {
        var newList = [];
        this.areaCodeList.forEach(ele => {
          if (
            ele.areaCode.indexOf(filKeyword.toUpperCase()) != -1 ||
            ele.name.toUpperCase().indexOf(filKeyword.toUpperCase()) != -1
          ) {
            newList.push(ele);
          }
        });
        this.areaCodeAll = newList;
      }
    },
    // 区号选择
    selectCountryMent(item) {
      this.form.areaCode = Number(item.areaCode);
      this.curSelectCountry = item.name;
      this.curSelectCountryIcon = item.url;
    },
    // 获取地区列表
    getCountryList() {
      var that = this;
      that.$store.commit("user/updateLoading", true);
      var theLang = localStorage.getItem("language") || "zh-tw";

      that.$Server
        .post("/ucenter/web/support/country", {
          lan: theLang,
          type: 0
        })
        .then(res => {
          that.$store.commit("user/updateLoading", false);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];

            resData.forEach(ele => {
              if (Number(ele.areaCode) == 852) {
                that.curSelectCountry = ele.name;
                that.curSelectCountryIcon = ele.url;
                that.form.areaCode = Number(ele.areaCode);
              }
            });

            this.areaCodeAll = resData;
            that.areaCodeList = resData;
            this.$nextTick(() => {
              this.preload();
            });
          } else {
            that.$message.error(res.data.message);
          }
        });
    },

    // 图片预加载
    preload() {
      for (let i = 0; i < this.areaCodeAll.length; i++) {
        const img = new Image();
        img.src = this.areaCodeAll[i].url;
        img.onload = e => {
          this.num++;
          this.loaded();
        };
        img.onerror = () => {
          this.num++;
          this.loaded();
        };
      }
    },
    loaded() {
      if (this.num === this.areaCodeAll.length) {
        //此时是所有图片加载完成的时候要做事情
      }
    },

    // loading
    showLoginLoading(value) {
      if (value) {
        this.loginLoading = value;
        setTimeout(() => {
          this.loginLoading = false;
        }, 2000);
      } else {
        this.loginLoading = false;
      }
    },

    toForget() {
      // 登录页点击忘记密码,发送验证倒计时清空,保证输入新手机,或切换忘记账号类型,
      var forgettime = localStorage.getItem("forgetPassSmsCodeTime") || "";

      forgettime && localStorage.removeItem("forgetPassSmsCodeTime");
      this.$router.push({ name: "forgetpassword" });
    },
    localSocket() {
      console.log("执行了行情socket方法：localSocket");
      var that = this;
      var userData = JSON.parse(localStorage.getItem("randonIm"));

      // send参数
      var tempToken = JSON.stringify({
        loginUserId: userData.user_uid,
        loginToken: userData.token
      });

      // var wsUrl = "ws://192.168.2.131:8902/websocket";

      var wsUrl = window.$urlConfig.markWs;

      var curImAddr = localStorage.getItem("imAddr") || "";

      if (curImAddr) {
        var addr = JSON.parse(curImAddr);
        // wsUrl = "ws://" + addr.ip + ":8902/websocket";
        wsUrl = "wss://im1.BTDUex.com/websocket";
      }

      that.mySocket = new WebSocket(wsUrl);

      that.mySocket.onopen = function() {
        var sendData = {};
        sendData.dataContent = tempToken;
        sendData.type = "0";

        console.log("行情websocket--onopen", new Date());

        that.mySocket.send(JSON.stringify(sendData));

        // that.startHeader();
      };

      that.mySocket.onmessage = function(messageEvent) {
        // console.log("onmessage", messageEvent.data);

        var resData = JSON.parse(JSON.parse(messageEvent.data).dataContent);

        // console.log("resData", resData);

        // 保存首页行情数据
        var curFiat = JSON.parse(
          localStorage.getItem("curFiatItem") || "{'name':'USD'}"
        );

        // console.log("curFiat", curFiat);
        if (resData.cmd == "quote_off_market" && resData.tag == curFiat.name) {
          that.$store.commit("user/saveMarket", resData.data);
        }
      };

      that.mySocket.onclose = function(e) {
        console.log("行情websocket--onclose--连接已关闭..., ", new Date());
        console.log(
          "websocket 断开状态码-: " +
            e.code +
            " reason(断开原因）-" +
            e.reason +
            "wasClean(是否正常断开)- " +
            e.wasClean
        );

        //断线重新连接

        that.localSocket();
      };

      that.mySocket.onerror = function(e) {
        console.log("error", e);
      };
    },
    // im登录
    // imLogin(id) {
    //   var that = this;
    //   var loginName = id + "@BTDUex.com";
    //   var loginPsw = md5(123456);
    //

    //   that.getImAddr(loginName, loginPsw);

    //   var errorMsg = null;
    //   if (
    //     !RBChatUtils.stringIsInt(loginName) &&
    //     !RBChatUtils.stringIsEmail(loginName)
    //   ) {
    //     errorMsg = "登陆账号不符号要求（必须是邮箱或UID）";
    //   }

    //   if (errorMsg) {
    //     that.$message.error(errorMsg);
    //     return;
    //   } else {
    //     // 登录加载动画
    //     that.showLoginLoading(true);

    //     // 提交登陆认证
    //     console.log("IM登录参数:loginName,loginPsw", loginName, loginPsw);

    //     RBChatRestHelper.submitLoginToServer(
    //       loginName,
    //       loginPsw,
    //       function(returnValue) {
    //         // 根据接口定义，返回不为空即表示认证成功
    //         if (!RBChatUtils.isStringEmpty(returnValue)) {
    //           console.log("IM登录认证成功！");
    //           console.log("returnValue", returnValue);
    //           var resData = JSON.parse(returnValue);

    //           var obj = {
    //             loginName: loginName,
    //             loginPsw: loginPsw
    //           };
    //           localStorage.setItem("wsuser", JSON.stringify(obj));

    //           //存入json字符串
    //           localStorage.setItem("userim", resData.authed_info);

    //           //保存im token信息到cookie
    //           saveAccountAndPswToCookie(loginName, loginPsw);

    //           // 将服务端探返回的用户完整信息存储到cookie中以备后绪使用
    //           RBChatUtils.saveAuthedLocalUserInfoToCookie(
    //             JSON.parse(resData.authed_info)
    //           );

    //           console.log("LocalUserInfo", LocalUserInfo);

    //           // 跳转到主界面，进入真正的im界面
    //           // gotoMainUI();
    //           // setTimeout(() => {

    //           that.$router.push({ path: "/webotc", query: { type: "1" } });
    //           // }, 1000);
    //         }
    //         // 返回是空，即表示认证失败
    //         else {
    //           console.warn("认证失败。");
    //         }
    //       },
    //       function(errorThrownStr) {
    //         console.log("err");
    //         that.$router.push({ path: "/webotc", query: { type: "1" } });

    //         that.loginLoading = false;
    //       }
    //     );
    //   }
    // },
    //------------im-end-----------------

    handleUpdateAreaInfo(info) {
      this.areaCountryInfo = Object.assign({}, info);
    },
    // 手机邮箱切换
    handleUpdateTabIndex(idx) {
      this.$store.commit('app/SET_GT_SOURCE',idx==0?'1':'0')
      this.tabIndex = idx;
      // 切换注册方式 重新加载行为验证
      this.reLoadGeeTest();
      // 重新验证表单，正确显示红色提示文本
      this.$nextTick(() => {
        this.$refs.form.resetFields();
      });
    },
    // 重新加载geetest
    reLoadGeeTest() {
      this.isShowGeeTest = false;
      this.$nextTick(() => {
        this.isShowGeeTest = true;
      });
    },
    // 登录按钮
    onSubmit: myUtils.throttle(function() {
      this.checkInput();
    }),
    // 检查表单是否非空
    checkInput() {
      console.log('验证')
      var that = this;
      that.$refs.form.validate(valid => {
        if (valid) {
          // 执行行为验证
          // if(that.$store.state.user.geetestInfo.open == true){
          //   that.isForSendCode = false; // 确保是登录流程
          //   that.$refs.geetest.checkGee();
          // }else{
          //   that.tempLogin()
          // }
          that.tempLogin();
        }
      });
    },
    loginVerify(type) {
      var account = {};
      const isPhone = this.tabIndex === 1;

      if (!isPhone) {
        account.username = this.form.email;
      } else {
        account.areaCode = this.form.areaCode + "_" + this.form.username;
      }
      this.$refs.loginVerify.showPop(this.verifyTypeData,type);

    },
    // 完成极验操作后,验证极验及返回验证码验证方式
    tempLogin(data) {
      console.log("data-极验", data);
      this.$store.commit('user/setCaptchaData', data)
      if (this.isForSendCode) {
        this.$refs.loginVerify.senLoginCodeFace(this.sendCodeType);
        this.isForSendCode = false; // reset
        this.sendCodeType = null;
        return;
      }
      let that = this;
      that.$refs.form.validate(valid => {
        if (valid) {
          const isPhone = this.tabIndex === 1;

          var newParams = {};
          for (const key in this.form) {
            if (key != "areaCode") {
              newParams[key] = this.form[key];
            }
          }
          newParams.password = md5(newParams.password);

          if (!isPhone) {
            newParams.username = newParams.email;
          } else {
            newParams.areaCode = this.form.areaCode;
          }
          delete newParams.email;
          if(data){
            console.log("newParams", newParams);
            newParams.captcha_id = data.captcha_id;
            newParams.captcha_output = data.captcha_output;
            newParams.gen_time = data.gen_time;
            newParams.lot_number = data.lot_number;
            newParams.pass_token = data.pass_token;
          }

          that.$Server
            .post("/ucenter/web/login1", newParams)
            .then(res => {
              if (res.data.code == 0) {
                var curToken =
                  res && res.data && res.data.data && res.data.data.token
                    ? res.data.data.token
                    : "";
                that.verifyTypeData = res.data;
                that.loginVerify(that.tabIndex);
              } else {
                console.log("fail-res.data", res.data);
                that.$message.error(res.data.message);
              }
            })
            .catch(err => {
              // that.$message.error(this.$t("http.t1"));
            });
        }
      });
    },
    // BTDUex登录
    webLogin(data) {
      var send = Object.assign(data);
      send.token = this.verifyTypeData.data.token;

      console.log("webLogin-参数", data);

      let that = this;
      that.$refs.form.validate(valid => {
        if (valid) {
          const isPhone = this.tabIndex === 1;

          that.$Server
            .post("/ucenter/web/loginValidation", send)
            .then(res => {
              if (res.data.code == 0) {
                setTimeout(() => {
                  that.$message({
                    message: this.$t("login.t13"),
                    type: "success"
                  });
                  that.$router.push({
                    name:'Home'
                  });
                },1);

                console.log("login-res", res);
                let fiatData = JSON.stringify(res.data.data.settingFiatMode);
                localStorage.setItem("curFiatItem", fiatData);
                this.$store.commit(
                  "user/setShowFiat",
                  res.data.data.settingFiatMode
                );

                var curToken =
                  res && res.data && res.data.data && res.data.data.token
                    ? res.data.data.token
                    : "";

                that.$store.commit("user/setUserInfo", res.data.data);

                  //  localStorage.setItem("userInfo", JSON.stringify(res.data.data));

                // if (IMSDK._socket) {
                //   IMSDK.disconnectSocket();
                // }
                // BTDUex登录成功，通知app.vue,准备登录im

                // that.$store.commit("user/saveWillLoginImId", res.data.data.id);


              } else {
                that.reLoadGeeTest();
                that.$message.error(res.data.message);
              }
            })
            .catch(err => {
              // that.$message.error(this.$t("http.t1"));
            });
        }
      });
    },
    handleGeetestForSendCode(type) {
      this.isForSendCode = true;
      this.sendCodeType = type;
      this.$refs.geetest.checkGee();
    }
  }
};
</script>

<style lang="less" scoped>
//----------------im---------------

//--------end------------
.left-country {
  display: flex;
  justify-content: center;
  align-items: center;
}
.input-item-flex {
  // border-radius: 4px;
  // border: 1px solid var(--border-color);

  .country-areaCode {
    margin-right: 10px;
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
    padding: 0 20px;
    box-sizing: border-box;
    display: flex;
    &:active,
      &:focus-within {
        border: 1px solid var(--border-cyan);
      }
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

::v-deep .el-form-item__error {
  padding-top: 4px;
  font-size: 8px;
  color: var(--error-color);
}
.login-page {
  /deep/ .box-wrap {
    max-width: max-content;
    padding: 0;
    .login-box {
      width: max-content;
      min-width: 540px;
      padding: 28px 32px;
      box-sizing: border-box;
      border-radius: 20px;
      border: 1px solid var(--border-tag-gray);
      background-color: var(--background-secondary);
    }
  }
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
.form-wrap{
  padding: 24px 0 0 0;
  /deep/ .el-input input{
    height: 44px;
    background: var(--background-input-gray) !important;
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
    background: var(--background-primary-color);
  }
}
.account-wrap {
  padding: 12px 0 12px 0;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  a,
  .forget {
    font-size: 16px;
    font-weight: 500;
    color: var( --text-primary-color);
    cursor: pointer;
    i {
      color: var(--font-primary-color);
      font-style: normal;
    }
    .register-text {
      color: var(--font-lang);
    }
  }
}
::v-deep .el-form-item__content {
  display: flex;
}
::v-deep .country-select {
  flex-grow: 5;

  .el-input__inner {
    padding-left: 10px;
  }
}
.Area-select {
  flex-grow: 1;
}
.search {
  background: var(--background-input-gray);
  border: 1px solid var(--border-tag-gray);
  width: 100%;
  height: 43px;
  box-sizing: border-box;
  border-radius: 20px;
  margin-bottom: 24px;
  overflow: hidden;
  .search_row {
    padding-right: 10px;
    box-sizing: border-box;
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

.loading-radius {
  /deep/ .velmld-overlay {
    border-radius: 20px;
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
  .position_parent .eye{
    right: auto;
    left: 14px;
  }
  .tab-wrap .tab-item:first-child{
    margin-right: 0;
  }
}
.fa-mail,.fa-password{
  /deep/.el-input__inner{
    direction: ltr;
    text-align: right;
  }

}
</style>
