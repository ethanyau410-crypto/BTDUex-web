<template>
  <div class="register-container">
    <div class="register-container-inner">
      <div class="register-left">
        <div class="register-heading">
          <div>
            {{ $t('register.t40') }}<span> {{ $t('register.t41', { amount: registerConfig.newUserRegisterWindowsBalance }) }}</span>
          </div>
          <div>
            {{ $t('register.t35') }}
          </div>
        </div>
        <img src="@/assets/Refactor/Register/register-money.png" alt=""></img>
      </div>

      <div class="register-form">
        <div class="register-form-wrapper">
          <div class="register-form-heading">
            {{ $t('register.t1') }}
          </div>
          <vue-element-loading
            :active="this.$store.state.user.vueElementLoading"
            spinner="bar-fade-scale"
            color="#07F0FF"
            :background-color="'var(--background-secondary)'"
            class-name="loading-radius"
            size="64"
          />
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

          <el-form :model="form" :rules="rules" ref="form">
            <!-- 手机号 -->
            <el-form-item class="number_row" prop="phoneNum" v-if="tabIndex == 1">
              <div class="flex_box">
                <el-dropdown
                  trigger="click"
                  :placement="isRTL ? 'bottom-end' : 'bottom-start'"
                  id="country-select-box"
                  @command="selectCountryMent"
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
                          type="text"
                          :placeholder="$t('login.t14')"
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
                        <!-- <span class="code">{{ item.areaCode }}</span> -->
                        <!-- <span class="text">{{ item.name }}</span> -->
                      </el-dropdown-item>
                    </div>
                  </el-dropdown-menu>
                </el-dropdown>
                <!-- <div class="areacode_row" v-show="form.areaCode">
                  {{ form.areaCode }}
                </div> -->

                <input
                  v-model.trim="form.phoneNum"
                  :placeholder="$t('register.t2')"
                  class="country-select"
                  maxlength="11"
                />
              </div>
            </el-form-item>

            <!-- 邮箱 -->
            <el-form-item prop="email" v-else>
              <el-input v-model.trim="form.email" :placeholder="$t('register.t3')"
                :class="$route.params.lang == 'fa' ? 'fa-mail' : ''">
              </el-input>
            </el-form-item>

            <el-form-item prop="password" class="pass-item position_parent">
              <el-input
                v-if="showPass"
                type="text"
                v-model.trim="form.password"
                :placeholder="$t('register.t4')"
                :class="$route.params.lang == 'fa' ? 'fa-password' : ''"
              />
              <el-input
                v-if="!showPass"
                type="password"
                v-model.trim="form.password"
                :placeholder="$t('register.t4')"
                :class="$route.params.lang == 'fa' ? 'fa-password' : ''"
              />
              <span
                v-if="!showPass && form.password"
                class="eye iconfont icon-eye-slash"
                @click.stop="showPass = !showPass"
              ></span>
              <span
                v-if="showPass && form.password"
                class="eye iconfont icon-eyes"
                @click.stop="showPass = !showPass"
              ></span>
            </el-form-item>

            <el-form-item prop="confirmpass" class="position_parent">
              <el-input
                v-if="showConfirmPass"
                type="text"
                v-model.trim="form.confirmpass"
                :placeholder="$t('register.t5')"
              ></el-input>
              <el-input
                v-if="!showConfirmPass"
                type="password"
                v-model.trim="form.confirmpass"
                :placeholder="$t('register.t5')"
              ></el-input>
              <span
                v-if="!showConfirmPass && form.confirmpass"
                class="eye iconfont icon-eye-slash"
                @click.stop="showConfirmPass = !showConfirmPass"
              ></span>
              <span
                v-if="showConfirmPass && form.confirmpass"
                class="eye iconfont icon-eyes"
                @click.stop="showConfirmPass = !showConfirmPass"
              ></span>
            </el-form-item>

            <!-- 手机验证码 -->
            <!-- <div class="flex-right">
              <div class="voice-code right-send">
                <el-button
                  class="register-code"
                  v-if="tabIndex === 1 && !smsCodeBtnDisabled"
                  @click.stop="senVoiceOldPhoneCode()"
                  :loading="voicePhoneSendLoading"
                  >{{ $t("accountcenter.t82") }}</el-button
                >
              </div>
            </div> -->

            <el-form-item class="sendcode_formitem" prop="smsCode">
              <el-input
                class="sendcode_input"
                v-model.trim="form.smsCode"
                maxlength="6"
                :placeholder="tabIndex == 1 ? $t('register.t6') : $t('register.t7')"
              >
                <el-button
                  :disabled="smsCodeBtnDisabled"
                  :loading="codeSendLoading"
                  slot="suffix"
                  type="text"
                  @click.stop="handleSendCodeBtn"
                  :class="{ hasSend: smsCodeBtnDisabled }"
                >
                  <span class="blue" v-if="!smsCodeBtnDisabled">{{
                    $t("register.t8")
                  }}</span>
                  <span v-else class="green sms-code-resend"
                    >{{ $t("register.t9") }} ({{ codeSeconds }})
                  </span></el-button
                >
              </el-input>
            </el-form-item>

            <el-form-item prop="inviteCode">
              <el-input
                v-model.trim="form.inviteCode"
                :placeholder="$t('register.t10')"
              ></el-input>
            </el-form-item>

            <!-- 极验 -->
            <!-- <el-form-item> -->
            <geetest ref="geetest" @toLogin="handleSendCode" v-if="isShowGeeTest" />
            <!-- </el-form-item> -->

            <el-form-item style="margin-bottom: 0px; margin-top: 40px">
              <p style="line-height: normal; color: #758aa4; font-size: 12px">
                <el-checkbox v-model="form.isAgree" />
                <span style="margin-left: 5px">{{ $t("register.t11") }}</span>
                <span @click="redServe()" class="link-style">{{ formatTextByLocale($t("register.t12")) }}</span>
              </p>
              <p
                v-if="!form.isAgree"
                style="
                  color: #f56c6c;
                  font-size: 12px;
                  padding-top: 4px;
                  line-height: normal;
                "
              >
                {{ $t("register.t13") }}
              </p>
            </el-form-item>
          </el-form>
          <button class="m-btn" @click="submitForm">
            <i v-if="registerLoading" class="el-icon-loading"></i>
            <i v-else>
              {{ $t("register.t14") }}
            </i>
          </button>

          <p
          style="
            color: #848899;
            font-size: 14px;
            padding-bottom: 34px;
            text-align: right;
            margin-top: 10px;
          "
        >
          {{ $t("register.t15") }}
          <router-link to="login" class="link-style">{{
            $t("register.t16")
          }}</router-link>
          </p>
        </div>
      </div>
    </div>

    <el-dialog :visible.sync="isShowRegisterSuccess" class="register-success-dialog" :title="$t('register.t36')" width="30%" :show-close="true" :before-close="handleBeforeClose">
      <div class="register-success-content">
        <div class="register-success-title">
          <img src="@/assets/Refactor/Register/register-money@2.png" alt="">
          <span>{{ registerConfig.newUserRegisterWindowsContent }}</span>
        </div>
        <div class="register-success-btn">
          <el-button type="primary" @click="handleRegisterSuccess">{{ $t('register.t38') }}</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import myUtils from "@/lib/utils/myutils.js";

import md5 from "md5";
import moment from "moment";
import smsRemain from "@/components/account/smsRemain";

import baseMixin from "@/components/account/baseMixin";
// import selectCountry from "@/components/base/SelectCountry";
import geetest from "@/components/geetest/geetest";

import { emailValidate, phoneValidate } from "@/lib/utils";
import VueElementLoading from "vue-element-loading";
import { formatTextByLocale } from '@/util/common.js';
import { getZendeskLocale } from '@/lib/utils/lang'
import { mapGetters, mapActions } from "vuex";

export default {
  mixins: [baseMixin, smsRemain],
  components: { geetest, VueElementLoading },
  // components: { selectCountry, geetest, VueElementLoading },
  data() {
    // const reg = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[^]{6,18}$/i;
    // 8-20位大小写字母、数字的组合
    const reg = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[A-Za-z0-9]{8,20}$/;

    var validateNewPwd = (rule, value, callback) => {
      if (/ /.test(value)) callback(new Error(this.$t("register.t17")));
      else if (!reg.test(value)) callback(new Error(this.$t("register.t18")));
      else if (this.form.confirmpass && this.form.confirmpass !== value)
        callback(new Error(this.$t("register.t19")));
      else callback();
    };
    var validateComfirmPwd = (rule, value, callback) => {
      if (/ /.test(value)) callback(new Error(this.$t("register.t17")));
      else if (!reg.test(value)) callback(new Error(this.$t("register.t18")));
      else if (this.form.password && this.form.password !== value)
        callback(new Error(this.$t("register.t19")));
      else callback();
    };
    var validatePhoneNum = (rule, value, callback) => {
      if (phoneValidate(value) && value.length < 20) return callback();
      callback(new Error(this.$t("register.t20")));
    };
    var validateEmail = (rule, value, callback) => {
      if (emailValidate(value)) return callback();
      callback(new Error(this.$t("register.t21")));
    };

    return {
      registerLoading: false,
      loadingColor: "07F0FF", // 加载动画颜色，可以根据主题动态改变
      num: 0,
      isShowRegisterSuccess: false,
      isVoice: false, //发送语音/短信验证码
      codeSendLoading: false,
      voicePhoneSendLoading: false,

      showPass: false,
      showConfirmPass: false,
      isShowGeeTest: true,
      timer: null,
      areaCodeAll: [],
      areaCodeContent: "", //区号内容
      codeSeconds: 60, // 验证码发送时间间隔

      smsCodeBtnDisabled: false,

      tabs: [
        {
          label: this.$t("register.t23")
        },
        {
          label: this.$t("register.t22")
        },

      ],
      // 地区列表
      areaCodeList: [
        {
          areaCode: "",
          enName: "",
          language: "",
          localCurrency: "",
          name: ""
        }
      ],

      tabIndex: 0,
      areaCountryInfo: {},
      form: {
        phoneNum: "",
        email: "",
        password: "",
        confirmpass: "",
        smsCode: "",
        areaCode: "+852",
        inviteCode: "",
        isAgree: true
      },
      curSelectCountry: "", //当前地区
      curSelectCountryIcon: "",
      rules: {
        phoneNum: [
          { required: true, message: this.$t("register.t2"), trigger: "blur" },
          { validator: validatePhoneNum, trigger: "blur" }
        ],
        email: [
          { required: true, message: this.$t("register.t3"), trigger: "blur" },
          { validator: validateEmail, trigger: "blur" }
        ],
        password: [
          { required: true, message: this.$t("register.t4"), trigger: "blur" },
          { validator: validateNewPwd, trigger: "blur" }
        ],
        confirmpass: [
          { required: true, message: this.$t("register.t5"), trigger: "blur" },
          { validator: validateComfirmPwd, trigger: "blur" }
        ],
        smsCode: [
          { required: true, message: this.$t("register.t24"), trigger: "blur" }
        ]
      },
    };
  },
  computed: {
    ...mapGetters(["registerConfig"]),
    isRTL() {
      return this.$i18n.locale === 'ar-ae'
    }
  },
  methods: {
    ...mapActions('user', ["getRegisterConfig"]),
    formatTextByLocale,
    handleBeforeClose() {
      this.$router.push({
        name: 'Home'
      })
    },
    handleRegisterSuccess() {
      if (this.registerConfig.newUserRegisterWindowsUrl) {
        window.open(this.registerConfig.newUserRegisterWindowsUrl, '_blank');
      }
      this.$router.push({ path: "/" + this.$route.params.lang });
    },
    redServe() {
      window.open(getZendeskLocale('https://btduex2025.zendesk.com/hc/{locale}/articles/38621094642449-User-Agreement'), '_blank')
    },

    //验证码倒计时---保留
    handleSmsCodeTime(time) {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
      if (time > 0) {
        this.codeSeconds = time;
        this.smsCodeBtnDisabled = true;
      }
      this.timer = setInterval(() => {
        if (time <= 1) {
          clearInterval(this.timer);
          this.timer = null;
          this.smsCodeBtnDisabled = false;
          this.codeSeconds = 60;
        } else {
          time--;
          this.codeSeconds = time;
          this.smsCodeBtnDisabled = true;
        }
      }, 1000);
    },

    // 区号选择
    selectCountryMent(item) {
      this.form.areaCode = item.areaCode;
      this.curSelectCountry = item.name;
      this.curSelectCountryIcon = item.url;
    },
    // 筛选区号
    searchAreaCode() {
      console.log(this.areaCodeContent);
      if (!this.areaCodeContent) {
        this.areaCodeAll = this.areaCodeList;
      } else {
        var newList = [];
        this.areaCodeList.forEach(ele => {
          if (
            ele.areaCode.indexOf(this.areaCodeContent.toUpperCase()) != -1 ||
            ele.name
              .toUpperCase()
              .indexOf(this.areaCodeContent.toUpperCase()) != -1
          ) {
            newList.push(ele);
          }
        });
        this.areaCodeAll = newList;
      }
    },
    // 获取地区列表
    getCountryList() {
      var self = this;
      self.$store.commit("user/updateLoading", true);
      self.$Server
        .post("/ucenter/web/support/country", {
          lan: "zh-cn",
          type: 1
        })
        .then(res => {
          self.$store.commit("user/updateLoading", false);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            resData.forEach(ele => {
              if (Number(ele.areaCode) == 852) {
                self.curSelectCountry = ele.name;
                self.curSelectCountryIcon = ele.url;
                self.form.areaCode = Number(ele.areaCode);
              }
            });
            this.areaCodeAll = resData;
            self.areaCodeList = resData;
            self.preload();
          } else {
            self.$message.error(res.data.message);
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
    handleUpdateAreaInfo(info) {
      this.areaCountryInfo = Object.assign({}, info);
    },
    senVoiceOldPhoneCode() {
      this.handleSendCodeBtn("voice");
    },
    // 发送验证码按钮事件,非空,极验验证
    handleSendCodeBtn(type) {
      this.isVoice = type == "voice" ? true : false;
      let self = this;
      const isPhone = this.tabIndex === 1;

      self.$refs.form.validateField(isPhone ? "phoneNum" : "email", valid => {
        if (valid) return valid;
        if (self.$store.state.user.geetestInfo.open == true) {
          self.$refs.geetest.checkGee();
        } else {
          self.handleSendCode()
        }
      });
    },
    // 极验通过后执行发送验证码
    handleSendCode(data) {
      console.log("data-极验", data);
      let self = this;
      const isPhone = this.tabIndex === 1;

      self.$refs.form.validateField(isPhone ? "phoneNum" : "email", valid => {
        if (valid) return valid;

        const { areaCode } = self.areaCountryInfo;
        const { phoneNum, email } = self.form;

        var newParams = {};

        if (data) {
          newParams.captcha_id = data.captcha_id;
          newParams.captcha_output = data.captcha_output;
          newParams.gen_time = data.gen_time;
          newParams.lot_number = data.lot_number;
          newParams.pass_token = data.pass_token;
        }

        // self.codeSendLoading = true;
        if (this.isVoice) {
          self.voicePhoneSendLoading = true;
        } else {
          self.codeSendLoading = true;
        }
        if (isPhone) {
          newParams.areaCode = Number(self.form.areaCode);
          newParams.phone = self.form.phoneNum;
          newParams.isCall = this.isVoice ? 0 : 1;
          self.$Server
            .post("/ucenter/web/register/sendPhoneCode", newParams)
            .then(res => {
              if (this.isVoice) {
                self.voicePhoneSendLoading = false;
              } else {
                self.codeSendLoading = false;
              }
              if (res.data.code == 0) {
                self.$message({
                  message: self.$t("register.t25"),
                  type: "success"
                });
                self.codeSeconds = 60;
                localStorage.setItem(
                  "registerSmsCodeTime",
                  moment().valueOf() / 1000
                );
                self.handleSmsCodeTime(60);
                self.smsCodeBtnDisabled = true;
              } else {
                self.$message.error(res.data.message);
              }
            })
            .catch(err => {
              // self.$message.error(self.$t("http.t1"));
            });
        } else {
          newParams.email = self.form.email;
          self.$Server
            .post("/ucenter/web/register/sendEmailCode", newParams)
            .then(res => {
              self.codeSendLoading = false;
              if (res.data.code == 0) {
                self.$message({
                  message: self.$t("register.t25"),
                  type: "success"
                });
                self.smsCodeBtnDisabled = true;
                localStorage.setItem(
                  "registerSmsCodeTime",
                  moment().valueOf() / 1000
                );
                self.handleSmsCodeTime(60);
              } else {
                self.$message.error(res.data.message);
              }
            })
            .catch(err => {
              // self.$message.error(self.$t("http.t1"));
            });
        }
      });
    },
    reLoadGeeTest() {
      this.isShowGeeTest = false;
      this.$nextTick(() => {
        this.isShowGeeTest = true;
      });
    },
    handleUpdateTabIndex(idx) {
      // 切换注册方式 重新加载行为验证
      this.reLoadGeeTest();
      // this.isShowGeeTest = false;
      // this.$nextTick(() => {
      //   this.isShowGeeTest = true;
      // });
      this.$store.commit('app/SET_GT_SOURCE', idx == 0 ? '1' : '0')

      this.tabIndex = idx;
      this.smsCodeBtnDisabled = false;
      this.codeSeconds = 60;
      // localStorage.setItem("registerSmsCodeTime", moment().valueOf() / 1000);

      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }

      this.$refs.form.resetFields();
    },
    // 注册按钮

    submitForm: myUtils.throttle(function () {
      this.checkInput();
    }),
    // 表单非空验证
    checkInput() {
      var self = this;
      const isPhone = this.tabIndex === 1;
      self.$refs.form.validateField(isPhone ? "phoneNum" : "email", valid => {
        if (valid) return valid;

        if (isPhone) {
          if (!self.form.phoneNum) {
            self.$message.error(self.$t("register.t26"));
            return;
          }

          if (!self.form.password) {
            self.$message.error(self.$t("register.t28"));
            return;
          }

          if (!self.form.confirmpass) {
            self.$message.error(self.$t("register.t29"));
            return;
          }

          if (self.form.password !== self.form.confirmpass) {
            self.$message.error(self.$t("register.t30"));
            return;
          }

          // const reg = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[^]{6,18}$/i;
          // 8-20位大小写字母、数字的组合
          const reg = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[A-Za-z0-9]{8,20}$/;
          if (!reg.test(self.form.password)) {
            self.$message.error(self.$t("register.t31"));
            return;
          }

          if (!self.form.smsCode) {
            self.$message.error(self.$t("register.t32"));
            return;
          }

          if (!self.form.isAgree) {
            self.$message.error(self.$t("register.t13"));
            return;
          }
          self.registerLoading = true;
          self.$Server
            .post(
              "/ucenter/web/register/newPhone1",
              Object.assign({
                code: self.form.smsCode,
                phone: self.form.phoneNum,
                promotionCode: self.form.inviteCode,
                areaCode: Number(self.form.areaCode)
              })
            )
            .then(res => {
              self.registerLoading = false;
              if (res.data.code == 0) {
                console.log("res", res.data.data);
                var token = res.data.data || "";
                this.webRegister("phone", token, md5(self.form.password));
              } else {
                self.reLoadGeeTest();
                self.$message.error(res.data.message);
              }
            });
        } else {
          if (!self.form.password) {
            self.$message.error(self.$t("register.t28"));
            return;
          }

          if (!self.form.confirmpass) {
            self.$message.error(self.$t("register.t29"));
            return;
          }

          if (self.form.password !== self.form.confirmpass) {
            self.$message.error(self.$t("register.t30"));
            return;
          }

          // const reg = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[^]{6,18}$/i;
          // 8-20位大小写字母、数字的组合
          const reg = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[A-Za-z0-9]{8,20}$/;

          if (!reg.test(self.form.password)) {
            self.$message.error(self.$t("register.t31"));
            return;
          }

          if (!self.form.smsCode) {
            self.$message.error(self.$t("register.t32"));
            return;
          }
          if (!self.form.isAgree) {
            self.$message.error(self.$t("register.t13"));
            return;
          }
          self.registerLoading = true;
          self.$Server
            .post(
              "/ucenter/web/register/email1",
              Object.assign({
                code: self.form.smsCode,
                email: self.form.email,
                promotionCode: self.form.inviteCode
              })
            )
            .then(res => {
              self.registerLoading = false;
              if (res.data.code == 0) {
                console.log("res.data", res.data);
                console.log("res.data.data", res.data.data);
                var token = res.data.data || "";
                this.webRegister("email", token, md5(self.form.password));
              } else {
                self.reLoadGeeTest();
                self.$message.error(res.data.message);
              }
            });
        }
        // tempRegister(){

        // },
        // self.$refs.geetest.checkGee();
      });
    },
    webRegister(type, token, pass) {
      console.log("type", type);
      console.log("token", token);
      console.log("pass", pass);
      let self = this;
      var url =
        type == "phone" ? "/ucenter/web/register/newPhone2" : "/ucenter/web/register/email2";
      self.$Server
        .post(
          url,
          Object.assign({
            token: token,
            pwd: pass
          })
        )
        .then(res => {
          if (res.data.code == 0) {
            let fiatData = JSON.stringify(res.data.data.settingFiatMode);
            localStorage.setItem("curFiatItem", fiatData);
            this.$store.commit("user/setShowFiat", res.data.data.settingFiatMode);

            this.codeSeconds = 60;
            this.smsCodeBtnDisabled = false;
            localStorage.removeItem("registerSmsCodeTime");
            // self.$router.push({
            //   path: "/login",
            //   query: {
            //     type: type,
            //     account: type == "phone" ? self.form.phoneNum : self.form.email
            //   }
            // });
            //注册成功跳转到首页
            self.$store.commit("user/setUserInfo", res.data.data);
            // localStorage.setItem("userInfo", JSON.stringify(res.data.data));
            // if (IMSDK._socket) {
            //   IMSDK.disconnectSocket();
            // }
            // BTDUex登录成功，通知app.vue,准备登录im

            // self.$store.commit("user/saveWillLoginImId", res.data.data.id);
            // self.$router.push({ path: "/" + this.$route.params.lang });

            self.$message({
              message: this.$t("login.t13"),
              type: "success"
            });

            if(this.registerConfig.newUserRegisterWindowsSwitch === 1){
              this.isShowRegisterSuccess = true
            }else{
              this.$router.push({ path: "/" + this.$route.params.lang });
            }

          } else {
            self.reLoadGeeTest();
            self.$message.error(res.data.message);
          }
        });

      return;

      // const isPhone = this.tabIndex === 0;
      // self.$refs.form.validateField(isPhone ? "phoneNum" : "email", valid => {
      //   if (valid) return valid;

      //   if (isPhone) {
      //     if (!self.form.phoneNum) {
      //       self.$message.error(self.$t("register.t26"));
      //       return;
      //     }

      //     if (self.form.phoneNum.length < 7) {
      //       self.$message.error(self.$t("register.t27"));
      //       return;
      //     }

      //     if (!self.form.password) {
      //       self.$message.error(self.$t("register.t28"));
      //       return;
      //     }

      //     if (!self.form.confirmpass) {
      //       self.$message.error(self.$t("register.t29"));
      //       return;
      //     }

      //     if (self.form.password !== self.form.confirmpass) {
      //       self.$message.error(self.$t("register.t30"));
      //       return;
      //     }

      //     // const reg = new RegExp(
      //     //   "(?=.*[0-9])(?=.*[a-zA-Z])(?=.*[^a-zA-Z0-9]).{6,18}$"
      //     // ); //必须含有数字、字母、特殊字符，三个缺一不可

      //     const reg = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[^]{6,18}$/i;
      //     if (!reg.test(self.form.password)) {
      //       self.$message.error(self.$t("register.t31"));
      //       return;
      //     }

      //     if (!self.form.smsCode) {
      //       self.$message.error(self.$t("register.t32"));
      //       return;
      //     }

      //     if (!self.form.isAgree) {
      //       self.$message.error(self.$t("register.t13"));
      //       return;
      //     }

      //     self.$Server
      //       .post(
      //         "/ucenter/web/register/phone",
      //         Object.assign({
      //           code: self.form.smsCode,
      //           phone: self.form.phoneNum,
      //           password: md5(self.form.password),
      //           promotion: self.form.inviteCode,
      //           nationalCode: Number(self.form.areaCode)
      //         })
      //       )
      //       .then(res => {
      //         if (res.data.code == 0) {
      //           this.codeSeconds = 60;
      //           this.smsCodeBtnDisabled = false;
      //           localStorage.removeItem("registerSmsCodeTime");

      //           self.$router.push({
      //             path: "/login",
      //             query: { type: "phone", account: self.form.phoneNum }
      //           });

      //           self.$message({
      //             message: self.$t("register.t33"),
      //             type: "success"
      //           });
      //         } else {
      //           self.reLoadGeeTest();
      //           self.$message.error(res.data.message);
      //         }
      //       });
      //   } else {
      //     if (!self.form.password) {
      //       self.$message.error(self.$t("register.t28"));
      //       return;
      //     }

      //     if (!self.form.confirmpass) {
      //       self.$message.error(self.$t("register.t29"));
      //       return;
      //     }

      //     if (self.form.password !== self.form.confirmpass) {
      //       self.$message.error(self.$t("register.t30"));
      //       return;
      //     }

      //     // const reg = new RegExp(
      //     //   "(?=.*[0-9])(?=.*[a-zA-Z])(?=.*[^a-zA-Z0-9]).{6,18}$"
      //     // ); //必须含有数字、字母、特殊字符，三个缺一不可

      //     const reg = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[^]{6,18}$/i;

      //     if (!reg.test(self.form.password)) {
      //       self.$message.error(self.$t("register.t31"));
      //       return;
      //     }

      //     if (!self.form.smsCode) {
      //       self.$message.error(self.$t("register.t32"));
      //       return;
      //     }
      //     if (!self.form.isAgree) {
      //       self.$message.error(self.$t("register.t13"));
      //       return;
      //     }
      //     self.$Server
      //       .post(
      //         "/ucenter/web/register/email",
      //         Object.assign({
      //           code: self.form.smsCode,
      //           email: self.form.email,
      //           password: md5(self.form.password),
      //           promotion: self.form.inviteCode
      //         })
      //       )
      //       .then(res => {
      //         if (res.data.code == 0) {
      //           this.codeSeconds = 60;
      //           this.smsCodeBtnDisabled = false;
      //           localStorage.removeItem("registerSmsCodeTime");
      //           self.$router.push({
      //             path: "/login",
      //             query: { type: "email", account: self.form.email }
      //           });
      //           self.$message({
      //             message: self.$t("register.t33"),
      //             type: "success"
      //           });
      //         } else {
      //           self.reLoadGeeTest();
      //           self.$message.error(res.data.message);
      //         }
      //       });
      //   }
      // });
    }
  },
  created() {
    this.getCountryList();
    if (!this.registerConfig.newUserRegisterWindowsBalance) {
      this.getRegisterConfig()
    }
  },
  mounted() {
    if (this.$route.params) {
      // this.$set(this.form.email, 'email', this.$route.params.email)
      this.form.email = this.$route.params.email
      console.log(this.$route.params.email, 'eeeeeeeeeeeeeeee')
    }
    if (this.$route.query.inviteCode) {
      this.form.inviteCode = this.$route.query.inviteCode
    }
  }
};
</script>

<style lang="less" scoped>
.register-success-dialog {
  /deep/ .el-dialog {
    border-radius: 8px;
    background-color: var(--background-secondary);
    
    .el-dialog__title {
      font-size: 24px;
      font-weight: 500;
      color: var(--text-primary-color);
    }
   
  }

  .register-success-content {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .register-success-title {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 16px;
    
    span {
      color: var(--font-title);
    }
    color: var(--font-ultra-dark);
    font-family: "HarmonyOS Sans";
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;

    img {
      width: 96px;
      height: 94px;
      flex-shrink: 0;
    }
  }

  .register-success-btn {
    width: 100%;
    margin-top: 20px;

    /deep/ .el-button {
      color: var(--text-primary-color);
      font-family: "HarmonyOS Sans";
      font-size: 16px;
      font-style: normal;
      font-weight: 500;
      line-height: normal;
      width: 100%;
      height: 48px;
      flex-shrink: 0;
      border-radius: 25px;
    }
  }
}

.register-container {
  height: calc(100vh - 60px);
  max-width: 1920px;
  width: 100%;
  margin: 0 auto;
  padding-top: 7.23%;
  box-sizing: border-box;
  gap: 20px;
  background-color: var( --background-pure-white);
  


  .register-container-inner {
    display: flex;
    justify-content: space-between;
    width: 100%;
    max-width: 1240px;
    margin: 0 auto;
    box-sizing: border-box;
    padding: 0 24px;
    background-color: var(--background-pure-white);
  }

  .register-left {
    flex: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
    padding-top: 64px;
    .register-heading {
      color: var(--font-ultra-dark);
      max-width: 480px;
      font-size: 32px;
      font-weight: 500;
      line-height: 52px;
      margin-bottom: 24px;
      text-align: center;

      span {
        color: var(--primary-color);
        font-size: 32px;
      }
    }

    img {
      max-width: 302px;
      width: 100%;
      height: auto;
      flex-shrink: 0;
    }
  }

  .register-form {
    flex: 1;
    display: flex;
    justify-content: flex-end;

    .register-form-wrapper {
      max-width: 450px;
      width: 100%;

      .register-form-heading {
        color: var(--font-ultra-dark);
        font-size: 44px;
        font-style: normal;
        // font-weight: 600;
        line-height: normal;
        margin: 0;
      }
    }
  }


  @media screen and (max-width: 1024px) {
    .register-left {
      img {
        max-width: 240px;
      }
    }
  }

  @media screen and (max-width: 768px) {
    padding-top: 60px;


    .register-container-inner {
      flex-direction: column;
    }

    .register-left {
      max-width: 100%;
      align-items: center;
      justify-content: center;
    }

    .register-form {
      justify-content: center;
    }
  }
}
.tab-wrap {
  display: flex;
  font-size: 16px;
  margin-top: 20px;
  margin-bottom: 8px;
  line-height: 23px;

  .tab-item {
    display: flex;
    align-items: center;
    cursor: pointer;
    margin-right: 24px;
    position: relative;
    font-size: 20px;
    font-family: DIN-Regular, DIN;
    font-weight: 500;
    color: var( --font-default-color);
    line-height: 17px;

    &::before {
      content: "";
      position: absolute;
      bottom: -10px;
      width: 100%;
      height: 2px;
      background: transparent;
      border-radius: 2px;
    }

    &.active {
      color: var(--text-primary-color);
      &::before {
        background: var(--background-primary-color);
      }
    }
  }
}

/deep/ .el-form {
  padding: 24px 0;

  .el-input input {
    height: 44px;
    background: var(--background-input-gray) !important;
    border-radius: 20px;
    border: 1px solid var(--border-tag-gray);
    color: var(--font-lv2-color);
    font-size: 14px;
    font-weight: 500;
    &::placeholder {
      color: var(--font-lang);
    }
    &:active,
    &:focus-within {
      border: 1px solid var(--border-cyan);
    }
  }

  input {
    &::placeholder {
      color: var(--placeholder-color);
    }
  }
  .el-input__suffix {
    display: flex;
    align-items: center;
    .el-button {
      padding: 0 16px;
    }
  }
}

.m-btn {
  width: 100%;
  height: 44px;
  background: var(--background-primary-color);
  border-radius: 25px;
  font-size: 14px;
  font-weight: 500;
  font-size: 16px;
  color: var(--font-black);
  line-height: 22px;

  i {
    font-style: normal;
  }

  &:active {
    background-color: var(--background-primary-color-85);
  }
}

.hasSend {
  color: #999;
}

::v-deep .el-form-item__content {
  display: flex;
}

// ::v-deep .country-select {
//   flex-grow: 5;
//   .el-input__inner {
//     padding-left: 10px;
//   }
// }
.Area-select {
  flex-grow: 1;
}

// .el-form-item__content {
//   .el-select {
//     margin-bottom: 22px;
//     width: 100%;
//   }
// }
/deep/ .el-form-item.is-error {
  margin-bottom: 33px;
}

/deep/ .el-form-item.number_row {
  border: 0 !important;

  .flex_box {
    height: 44px;    
    background: var(--background-input-gray);
    border-radius: 20px;
    border: 1px solid var(--border-tag-gray);
    color: var(--font-lv2-color);
    padding: 0 20px;
    box-sizing: border-box;
    display: flex;
    &:active,
      &:focus-within {
        border: 1px solid var(--border-cyan);
      }
  }

  flex: 1;


  input {
    flex: 1;
    padding-left: 10px;
    box-sizing: border-box;
    border: none !important;
    outline: none !important;
    background: var(--background-input-gray);
    color: var(--font-default-color);
    &::placeholder{
      color: var(--font-lang);
    }
  }

  border-radius: 4px;
  // border: 1px solid var(--border-color);
}

.flex-right {
  margin-bottom: 10px;
  display: flex;
  justify-content: flex-end;
  /* .voice-code.right-send {
    padding-right: 15px;
  } */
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

.link-style {
  color: var(--font-primary-color);
  cursor: pointer
}

.loading-radius {
  /deep/ .velmld-overlay {
    border-radius: 20px;
  }
}

.fa-style {
  .tab-wrap .tab-item {
    margin-right: 0;
    margin-left: 24px;
  }

  .position_parent .eye {
    right: auto;
    left: 14px;
  }

  .el-form {
    /deep/.el-input__suffix {
      left: 0px;
      right: auto;
    }

    .el-form-item {
      /deep/.el-form-item__error {
        left: auto;
        right: 16px;
      }
    }

    .el-input /deep/.el-input__inner {
      padding-right: 15px;
    }
  }

  .el-button {
    padding: 0 15px;
  }
}

.fa-mail,
.fa-password {
  /deep/.el-input__inner {
    direction: ltr;
    text-align: right;
  }
}

.blue {
  color: var(--primary-text-color) !important;
}
/deep/ .el-checkbox__input .el-checkbox__inner{
  border-radius: 50% !important;
}
/deep/ .el-checkbox__input.is-checked .el-checkbox__inner{
  border-radius: 50% !important;
}
/deep/ .el-checkbox__input.is-indeterminate .el-checkbox__inner{
  border-radius: 50% !important;
}
</style>
