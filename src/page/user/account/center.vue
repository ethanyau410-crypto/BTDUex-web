<template>
  <div class="account-center-page">
    <div class="main-wraps">
      <!-- <vue-element-loading
        :active="this.$store.state.user.vueElementLoading"
        spinner="bar-fade-scale"
        color="#07F0FF"
        size="64"
        :is-full-screen="true"
      /> -->
      <!-- 个人信息 -->
      <user-detail />
      <!-- 个人认证 -->
      <!-- <el-row class="contain-wrap bgColor">
        <el-col :span="24"
          ><div class="justTitle">{{ $t("accountcenter.t1") }}</div></el-col
        >
        <el-col :span="24" class="justBt">{{ $t("accountcenter.t2") }} </el-col>
        <el-col :span="24" class="justRz flex">
          <div class="flex" style="margin-right: 70px">
            <img
              class="status_icon"
              v-if="dataFile.kyc2Flag == 2"
              src="@/assets/imgs/currency/yes.png"
              alt=""
            />
            <img
              class="status_icon"
              v-if="dataFile.kyc2Flag != 2"
              src="@/assets/imgs/currency/tip.png"
              alt=""
            />
            KYC2{{ $t("accountcenter.t3") }}
          </div>
          <div class="flex">
            <img
              class="status_icon"
              v-if="dataFile.kyc3Flag == 2"
              src="@/assets/imgs/currency/yes.png"
              alt=""
            />
            <img
              class="status_icon"
              v-if="dataFile.kyc3Flag != 2"
              src="@/assets/imgs/currency/tip.png"
              alt=""
            />
            KYC3{{ $t("accountcenter.t6") }}
          </div>
        </el-col>
      </el-row> -->

      <!-- 安全验证 -->
             <el-row class="security-section">
        <el-row  class="contain-aq maxWidth sides">
        <el-col :span="24" class="contain-aq-title">
          {{ $t("accountcenter.t7") }}
        </el-col>
        <el-col :span="24" class="contain-aq-con">
          <el-col :span="2">
            <i class="iconfont-new icon-shield-bolt"></i>
          </el-col>
          <el-col :span="14">
            <el-col>
              <span v-if="dataFile.securityLevel <= 1"
                >{{ $t("accountcenter.t8") }}：{{
                  $t("accountcenter.t9")
                }}</span
              >
              <span v-if="dataFile.securityLevel == 2"
                >{{ $t("accountcenter.t8") }}：{{
                  $t("accountcenter.t10")
                }}</span
              >
              <span v-if="dataFile.securityLevel >= 3"
                >{{ $t("accountcenter.t8") }}：{{
                  $t("accountcenter.t11")
                }}</span
              >
              <p>{{ $t("accountcenter.t12") }}</p></el-col
            >
          </el-col>
          <el-col :span="8" class="flex_ac">
            <div class="progress_row">
              <div
                class="progress_bar"
                :style="getSecurityLevelStyle(1)"
              ></div>
              <div
                class="progress_bar"
                :style="getSecurityLevelStyle(2)"
              ></div>
              <div
                class="progress_bar"
                :style="getSecurityLevelStyle(3)"
              ></div>
            </div>
            <!-- <el-progress
              :percentage="percentage"
              :color="customColor"
            ></el-progress> -->
          </el-col>
        </el-col>
        <!-- 邮箱 -->
        <el-col :span="24" class="contain-aq-con">
          <el-col :span="2">
            <i class="iconfont-new icon-envelope-open"></i>
          </el-col>
          <el-col :span="14" >
            <el-col
              ><span>{{ $t("accountcenter.t13") }}</span>
              <p>
                {{ $t("accountcenter.t14") }}
              </p></el-col
            >
          </el-col>
          <el-col :span="8" class="flex-parent">
            <div v-if="dataFile.email" style="color: var(--border-light-gray)">
              <!-- margin-right: 60px; -->
              <!-- width: 160px; -->
              <span style="width: 100px; text-align: left; color: var(--font-content);">{{
                UserMember.email | filEmail
              }}</span>
              <span>
                <!-- 开启关闭邮箱验证 -->
                <span
                  @click="onChangeE(dataFile.emailVerify)"
                  style="color:var(--font-primary-color);"
                  >{{
                    dataFile.emailVerify == 1
                      ? $t("accountcenter.t15")
                      : $t("accountcenter.t16")
                  }}</span
                >
                               |
                <!-- 更换邮箱 -->
                <span
                  style="color:var(--font-primary-color); "
                  @click.stop="changeEmail()"
                >
                  {{ $t("accountcenter.t17") }}
                </span>
              </span>
            </div>
            <!-- 绑定邮箱 -->
            <div v-else>
              <!-- margin-right: 60px; -->
              <span style="width: 100px; text-align: left; color: var(--font-hint)"></span>
              <span style="margin-right: 0px" @click.stop="bindEmail()">
                {{ $t("accountcenter.t18") }}
              </span>
            </div>
          </el-col>
        </el-col>
        <!-- 手机 -->
        <el-col :span="24" class="contain-aq-con">
          <el-col :span="2">
            <i class="iconfont-new icon-mobile"></i>
          </el-col>
          <el-col :span="14" >
            <el-col
              ><span> {{ $t("accountcenter.t19") }}</span>
              <p>
                {{ $t("accountcenter.t14") }}
              </p></el-col
            >
          </el-col>
          <el-col :span="8" class="flex-parent">
            <div v-if="dataFile.phone" style="color: var(--border-light-gray)">
              <!-- margin-right: 60px; -->
              <span style="width: 100px; text-align: left; color: var(--font-hint)">{{
                UserMember.phone | filPhone
              }}</span>
              <span>
                <!-- 开启关闭手机安全验证 -->
                <span
                  @click="onChangeP(dataFile.phoneVerify)"
                  style="color:var(--font-primary-color);"
                  >{{
                    dataFile.phoneVerify == 1
                      ? $t("accountcenter.t15")
                      : $t("accountcenter.t16")
                  }}</span
                >
                |

                <!-- 更换手机号 -->
                <span
                  style="color:var(--font-primary-color); "
                  @click.stop="changePhone()"
                >
                  {{ $t("accountcenter.t17") }}
                </span>
              </span>
            </div>
            <!-- 绑定手机号 -->
            <div v-else>
              <!-- margin-right: 60px; -->
              <span style="width: 100px; text-align: left; color: var(--font-hint)"></span>
              <span style="margin-right: 0px" @click.stop="showBindPhone()">
                {{ $t("accountcenter.t18") }}
              </span>
            </div>
          </el-col>
        </el-col>
        <!-- 谷歌验证器 -->
        <el-col :span="24" class="contain-aq-con">
          <el-col :span="2">
            <i class="iconfont-new icon-google"></i>
          </el-col>
          <el-col :span="14" >
            <el-col
              ><span> {{ $t("accountcenter.t77") }}</span>
              <p>
                {{ $t("accountcenter.t78") }}
              </p></el-col
            >
          </el-col>
          <el-col :span="8" class="flex-parent">
            <!-- 已绑定则显示更换,解绑 -->
            <div v-if="dataFile.googleFlag" style="color: var(--border-light-gray)">
              <span style="width: 100px; text-align: left; color: var(--font-hint)"> </span>

              <span>
                <!-- 开启关闭谷歌验证 -->
                <span
                  @click="toRemoveGoogleVerify()"
                  style="color:var(--font-primary-color); "
                  >{{ $t("accountcenter.t79") }}</span
                >
                |

                <!-- 更换谷歌验证  -->
                <span
                  style="color:var(--font-primary-color); margin-left: 20px"
                  @click.stop="toChangeGoogleVerify()"
                >
                  {{ $t("accountcenter.t17") }}
                </span>
              </span>
            </div>
            <!-- 未绑定,显示绑定按钮 -->
            <div v-else>
              <!-- margin-right: 60px; -->
              <span style="width: 100px; text-align: left; color: var(--font-hint)"></span>
              <span
                style="margin-right: 0px"
                @click.stop="toBindGoogleVerify()"
              >
                {{ $t("accountcenter.t18") }}
              </span>
            </div>
          </el-col>
        </el-col>
       </el-row>
      </el-row>

      <!-- 密码安全管理 -->
      <el-row class="contain-aq mgt30 maxWidth sides">
        <el-col :span="24" class="contain-aq-title">
          {{ $t("accountcenter.t20") }}
        </el-col>
        <el-col :span="24" class="contain-aq-con">
          <el-col :span="2">
            <i class="iconfont-new icon-keyhole-circle"></i>
          </el-col>
          <el-col :span="14">
            <el-col
              ><span> {{ $t("accountcenter.t21") }}</span>
              <p>{{ $t("accountcenter.t22") }}</p></el-col
            >
          </el-col>
          <el-col :span="8">
            <span @click.stop="updatePass()">{{
              $t("accountcenter.t23")
            }}</span>
          </el-col>
        </el-col>
        <el-col :span="24" class="contain-aq-con">
          <el-col :span="2">
            <i class="iconfont-new icon-keyhole-circle"></i>
          </el-col>
          <el-col :span="14">
            <el-col
              ><span>{{ $t("accountcenter.t24") }}</span>
              <p>{{ $t("accountcenter.t25") }}</p></el-col
            >
          </el-col>
          <el-col class="flex" :span="8">
            <!-- 已设置资金密码 ，显示修改，忘记按钮 -->
            <div v-if="dataFile.jyPasswordVerify == 1" style="color: var(--border-light-gray)">
              <span
                @click.stop="showChangePayPass()"
                style="color:var(--font-primary-color); "
                >{{ $t("accountcenter.t23") }}</span
              >
              |
              <span
                style="color:var(--font-primary-color); "
                @click.stop="showForgetPayPass()"
              >
                {{ $t("accountcenter.t26") }}
              </span>
            </div>

            <!-- 未设置资金密码，显示设置按钮 -->
            <p @click.stop="setPayPass()" v-if="dataFile.jyPasswordVerify != 1">
              {{ $t("accountcenter.t27") }}
            </p>
          </el-col>
        </el-col>
      </el-row>
    </div>

    <!-- 修改资金密码 -->
    <ChangePaypass ref="changepaypass" @reget="initFile()" />
    <!-- 忘记资金密码 -->
    <ForgetPayPass ref="forgetpaypass" @reget="initFile()" />
    <!-- 关闭手机验证 -->
    <CloseVerify ref="closeverify" @reget="initFile()" />
    <!-- 更换邮箱 -->
    <ChangeEmail ref="changeemail" @reget="initFile()" />

    <BindEmail ref="bindemail" @reget="initFile()" />
    <!-- 绑定手机号 -->
    <BindPhone ref="bindphone" @reget="initFile()" />
    <!-- 更换手机号 -->
    <ChangePhone ref="changephone" @reget="initFile()" />
    <!-- 绑定谷歌验证器 -->
    <BindGoogleVerify ref="bindGoogleVerify" @reget="initFile()" />
    <!-- 绑解谷歌验证器 -->
    <RemoveGoogleVerify ref="removeGoogleVerify" @reget="initFile()" />
    <!-- 更换谷歌验证 -->
    <ChangeGoogleVerify ref="changeGoogleVerify" @reget="initFile()" />

    <!-- 确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="popTitle"
      :visible.sync="isShowOptionPop"
      custom-class="account_mask_card"
      width="418px"
      center
    >
      <!-- 绑定手机号 -->
      <div class="center_card_block" v-if="popType == 2">
        <!-- 更换手机号 -->
        <div class="three_row_inputs" v-show="noShow">
          <div class="select_item" v-if="dataFile.phoneVerify == 1">
            <div class="first">{{ $t("accountcenter.t36") }}</div>
            <div class="second">
              <div class="border_input no_border">
                <input
                  type="text"
                  maxlength="11"
                  v-model.trim="phones"
                  disabled
                />
                <!-- <div class="all_btn">获取验证码</div> -->
              </div>
            </div>
          </div>

          <div class="select_item" v-else>
            <div class="first">{{ $t("accountcenter.t36") }}</div>
            <div class="second">
              <div class="border_input no_border">
                <el-select
                  v-model.trim="phone.areaCode"
                  placeholder=""
                  style="width: 90px"
                >
                  <el-option
                    v-for="item in options"
                    :key="item.areaCode"
                    :label="item.areaCode"
                    :value="item.areaCode"
                  >
                  </el-option>
                </el-select>

                <input
                  type="text"
                  maxlength="11"
                  v-model.trim="phone.phoneNum"
                />
                <!-- <div class="all_btn">获取验证码</div> -->
              </div>
            </div>
            <div class="three_tip">{{ $t("accountcenter.t37") }}</div>
          </div>

          <div class="select_item">
            <div class="first flex">{{ $t("accountcenter.t30") }}</div>
            <div class="second">
              <!-- <div class="border_input"></div> -->
              <div class="border_input">
                <input
                  type="text"
                  maxlength="6"
                  v-model.trim="phone.phoneCode"
                  :placeholder="$t('accountcenter.t30')"
                />
                <div class="all_btn" @click="getPhoneCode()">
                  {{ $t("accountcenter.t38") }}
                </div>
              </div>
            </div>
            <div class="three_tip">{{ $t("accountcenter.t32") }}</div>
          </div>
        </div>

        <!-- 更换手机最后一步 -->
        <div class="three_row_inputs" v-show="isShow">
          <div class="changephone" v-if="changePhoneStep == 1">
            <!--  步骤1---安全验证 -->
            <div class="center_card_block">
              <div class="three_row_inputs">
                <div class="select_item" v-if="gloablUserInfo.phoneVerify == 1">
                  <div class="first flex">{{ $t("switchver.t1") }}</div>
                  <div class="second">
                    <div class="border_input">
                      <input
                        type="text"
                        v-model.trim="verifyCodeParams.codePhone"
                      />
                      <!-- <div class="all_btn" @click="getPhoneCode()">
                  获取手机验证码
                </div> -->
                      <div class="all_btn" :disabled="smsPhoneBtnDisabled">
                        <span
                          @click.stop="senOldCode(1)"
                          v-if="!smsPhoneBtnDisabled"
                          >{{ $t("switchver.t2") }}</span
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
                    {{ $t("switchver.t5") }}
                    {{ gloablUserInfo.phone | filPhone }}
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
                        v-model.trim="verifyCodeParams.codeEmail"
                      />
                      <!-- <div class="all_btn" @click="getEmailCode()">
                  获取邮箱验证码
                </div> -->
                      <div class="all_btn" :disabled="smsEmailBtnDisabled">
                        <span
                          @click.stop="senOldCode(2)"
                          v-if="!smsEmailBtnDisabled"
                          >{{ $t("switchver.t8") }}</span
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
                    {{ $t("switchver.t10") }}
                    {{ gloablUserInfo.email | filEmail }}
                    {{ $t("switchver.t6") }}
                  </div>
                </div>
              </div>

              <div class="three_btn" @click.stop="oldCodeEnter()">
                {{ $t("switchver.t11") }}
              </div>
            </div>
          </div>
          <div class="changephone" v-if="changePhoneStep == 2">
            <div class="select_item">
              <div class="first">{{ $t("accountcenter.t36") }}</div>
              <div class="second">
                <div class="border_input no_border">
                  <el-select
                    v-model.trim="phone.areaCode"
                    placeholder=""
                    style="width: 90px"
                  >
                    <el-option
                      v-for="item in options"
                      :key="item.areaCode"
                      :label="item.areaCode"
                      :value="item.areaCode"
                    >
                    </el-option>
                  </el-select>

                  <input type="text" maxlength="11" v-model.trim="phoness" />
                </div>
                <div class="three_tip">{{ $t("accountcenter.t39") }}</div>
              </div>
            </div>
          </div>
        </div>

        <div
          class="three_btn"
          @click.stop="nextBd()"
          v-if="dataFile.phoneVerify == 1"
        >
          {{ bingPhoneTitle }}
        </div>

        <div class="three_btn" @click.stop="btnBd()" v-else>
          {{ $t("accountcenter.t35") }}
        </div>
        <!-- </div> -->
      </div>
      <!-- 修改登录密码 -->
      <div class="center_card_block" v-if="popType == 3">
        <div class="first_row">
          <img src="@/assets/imgs/currency/tip.png" alt="" />
          {{ $t("accountcenter.t40") }}
        </div>
        <div class="three_row_inputs">
          <div class="select_item login" v-show="noShow">
            <div class="first">{{ $t("accountcenter.t41") }}</div>
            <div class="second">
              <div class="border_input padding-right">
                <input
                  v-if="!showPayPass"
                  type="password"
                  v-model.trim="loginPwd.oldPwd"
                  :placeholder="$t('accountcenter.t41')"
                />
                <input
                  v-if="showPayPass"
                  type="text"
                  v-model.trim="loginPwd.oldPwd"
                  :placeholder="$t('accountcenter.t41')"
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
            <div class="three_tip" v-if="isShowRedText && !loginPwd.oldPwd">
              {{ $t("accountcenter.t42") }}
            </div>
          </div>

          <div class="select_item login" v-show="isShow">
            <div class="first">{{ $t("accountcenter.t43") }}</div>
            <div class="second">
              <div class="border_input padding-right">
                <input
                  v-if="!showNewPwd1"
                  type="password"
                  v-model.trim="loginPwd.newPwd1"
                  :placeholder="$t('accountcenter.t43')"
                />
                <input
                  v-if="showNewPwd1"
                  type="text"
                  v-model.trim="loginPwd.newPwd1"
                  :placeholder="$t('accountcenter.t43')"
                />
                <span
                  v-if="!showNewPwd1"
                  class="eye iconfont icon-eye-slash"
                  @click.stop="showNewPwd1 = !showNewPwd1"
                ></span>
                <span
                  v-if="showNewPwd1"
                  class="eye iconfont icon-eyes"
                  @click.stop="showNewPwd1 = !showNewPwd1"
                ></span>
              </div>
            </div>
            <div class="three_tip" v-if="isShowRedTwo && !loginPwd.newPwd1">
              {{ $t("accountcenter.t44") }}
            </div>
          </div>

          <div class="select_item login" v-show="isShow">
            <div class="first">{{ $t("accountcenter.t45") }}</div>
            <div class="second">
              <div class="border_input padding-right">
                <input
                  v-if="!showNewPwd2"
                  type="password"
                  v-model.trim="loginPwd.newPwd2"
                  :placeholder="$t('accountcenter.t46')"
                />
                <input
                  v-if="showNewPwd2"
                  type="text"
                  v-model.trim="loginPwd.newPwd2"
                  :placeholder="$t('accountcenter.t46')"
                />
                <span
                  v-if="!showNewPwd2"
                  class="eye iconfont icon-eye-slash"
                  @click.stop="showNewPwd2 = !showNewPwd2"
                ></span>
                <span
                  v-if="showNewPwd2"
                  class="eye iconfont icon-eyes"
                  @click.stop="showNewPwd2 = !showNewPwd2"
                ></span>
              </div>
            </div>
            <div class="three_tip" v-if="isShowRedTwo && !loginPwd.newPwd2">
              {{ $t("accountcenter.t47") }}
            </div>
          </div>
        </div>
        <div class="aabtn">
          <!-- 步骤一下一步 -->
          <div class="three_btn" v-show="noShow" @click.stop="nextLogin()">
            {{ $t("accountcenter.t48") }}
          </div>
          <!-- 步骤二 确定 -->
          <div class="three_btn" v-show="isShow" @click.stop="bingLogin()">
            {{ $t("accountcenter.t35") }}
          </div>
        </div>
      </div>

      <!-- 设置资金密码----------start------------ -->
      <div class="center_card_block" v-if="popType == 4">
        <div class="three_row_inputs">
          <div class="select_item paypass" v-show="noShow">
            <div class="first">
              {{
                dataFile.jyPasswordVerify == 1
                  ? $t("accountcenter.t49")
                  : $t("accountcenter.t24")
              }}
            </div>
            <div class="second">
              <div class="border_input padding-right">
                <input
                  v-if="!showPayPass"
                  minlength="8"
                  maxlength="12"
                  type="password"
                  v-model.trim="payPassParams.payPass"
                  :placeholder="$t('accountcenter.t68')"
                />
                <input
                  v-if="showPayPass"
                  minlength="8"
                  maxlength="12"
                  type="text"
                  v-model.trim="payPassParams.payPass"
                  :placeholder="$t('accountcenter.t68')"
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
            <div class="pass_tip">{{ $t("accountcenter.t50") }}</div>
            <div
              class="three_tip"
              v-show="showPopTextTip && !payPassParams.payPass"
            >
              {{ $t("accountcenter.t51") }}
            </div>
          </div>

          <div class="select_item paypass" v-show="noShow">
            <div class="first">{{ $t("accountcenter.t75") }}</div>
            <div class="second">
              <div class="border_input padding-right">
                <input
                  v-if="!showAgainPayPass"
                  minlength="8"
                  maxlength="12"
                  type="password"
                  v-model.trim="payPassParams.againPayPass"
                  :placeholder="$t('accountcenter.t53')"
                />
                <input
                  v-if="showAgainPayPass"
                  minlength="8"
                  maxlength="12"
                  type="texr"
                  v-model.trim="payPassParams.againPayPass"
                  :placeholder="$t('accountcenter.t53')"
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
            <!-- <div class="pass_tip">{{ $t("accountcenter.t50") }}</div> -->
            <div
              class="three_tip"
              v-show="showPopTextTip && !payPassParams.againPayPass"
            >
              {{ $t("accountcenter.t76") }}
            </div>
          </div>
          <div class="select_item paypass" v-show="isShow">
            <div class="first">{{ $t("accountcenter.t54") }}</div>
            <div class="second">
              <div class="border_input">
                <input
                  minlength="8"
                  maxlength="12"
                  type="password"
                  v-model.trim="payPassParams.newPwd"
                  :v-show="$t('accountcenter.t55')"
                />
              </div>
            </div>
            <div class="pass_tip">{{ $t("accountcenter.t50") }}</div>
            <div
              class="three_tip"
              v-show="showPopTextTip && !payPassParams.newPwd"
            >
              {{ $t("accountcenter.t55") }}
            </div>
          </div>
        </div>

        <div class="aabtn">
          <div class="three_btn" @click.stop="submitPayPass()" v-show="noShow">
            {{ $t("accountcenter.t35") }}
          </div>

          <div class="three_btn" @click="jyPassword()" v-show="isShow">
            {{ $t("accountcenter.t35") }}
          </div>
        </div>
      </div>
      <!-- 设置资金密码----------end------------ -->
    </el-dialog>
  </div>
</template>
<script>
import md5 from "md5";
import VueElementLoading from "vue-element-loading";
export default {
  components: {
    VueElementLoading,
    UserDetail: () => {
      return import("@/page/user/account/components/userDetail.vue");
    },
    ChangePaypass: () => {
      return import("@/page/user/account/components/changePayPass.vue");
    },
    ForgetPayPass: () => {
      return import("@/page/user/account/components/forgetPayPass.vue");
    },
    // 开启关闭/邮箱/手机
    CloseVerify: () => {
      return import("@/page/user/account/components/switchVerify.vue");
    },

    BindPhone: () => {
      return import("@/page/user/account/components/bindPhone.vue");
    },
    BindEmail: () => {
      return import("@/page/user/account/components/bindEmail.vue");
    },
    ChangeEmail: () => {
      return import("@/page/user/account/components/changeEmail.vue");
    },
    ChangePhone: () => {
      return import("@/page/user/account/components/changePhone.vue");
    },
    BindGoogleVerify: () => {
      return import("@/page/user/account/components/bindGoogleVerify.vue");
    },
    RemoveGoogleVerify: () => {
      return import("@/page/user/account/components/removeGoogleVerify.vue");
    },
    ChangeGoogleVerify: () => {
      return import("@/page/user/account/components/changeGoogleVerify.vue");
    }
  },
  data() {
    return {
      isShowRedText: false, //修改登录密码空文本提示
      isShowRedTwo: false,
      isShowOptionPop: false, //模态框
      popTitle: this.$t("accountcenter.t64"),
      popType: 1, //1绑定邮箱,2,手机号.3修改登录密码,4.修改资金密码,5.设置折算货币,6认证
      percentage: 50,
      customColor: "var(--primary-color)",
      dataFile: [],
      showPopTextTip: false, //表单非空判断
      isShow: false,
      emailStatue: "",
      phoneStatue: "",
      noShow: true,
      changePhoneStep: 1,
      jyToken: "",
      options: "",
      dataCode: [],
      phones: "",
      phoness: "",
      isEmail: "",
      bingPhoneTitle: this.$t("accountcenter.t48"),
      checkBindEmail: false,
      isChangePayPass: false,
      changePayPassToken: "",
      UserMember: {},
      // new
      verifyCodeParams: {
        codePhone: "",
        codeEmail: ""
      },
      showOldPayPassTip: false,
      // new--end----
      // step: 1,
      // codePhoneSeconds: 60,
      // showOldPayPassTip: false,
      smsEmailBtnDisabled: false,
      smsPhoneBtnDisabled: false,
      sendCodeParams: {
        codePhone: "",
        codeEmail: ""
      },

      loginPwd: {
        oldPwd: "", //旧密码
        newPwd1: "",
        newPwd2: ""
      },
      payPassParams: {
        //资金密码
        payPass: "",
        againPayPass: "",
        newPwd: ""
      },
      phone: {
        //手机验证码
        phoneNum: "",
        areaCode: "+852",
        phoneCode: "",
        module: "bind_phone"
      },
      email: {
        emailNum: "",
        module: "bind_email",
        emailCode: "",
        phoneCode: ""
      },
      changePayPassParams: {
        codeEmail: "",
        codePhone: ""
      },
      showPayPass: false,
      showAgainPayPass: false,
      showNewPwd1: false,
      showNewPwd2: false,

      url: {
        getJyPassword1: "/ucenter/web/update/jyPassword1", //修改资金密码第一步
        setJyPassword1: "/ucenter/web/set/jyPassword", //绑定交易密码
        bingCode: "/ucenter/web/bind/code", //更换时候 获取手机验证码
        sendPhone: "/ucenter/web/send/phone", //绑定时候 手机验证码
        replace: "/ucenter/web/bind/replace", //更换手机号，邮箱
        updateJyPassword2: "/ucenter/web/update/jyPassword2", //修改资金密码第二步
        // updateJyPassword2: "/ucenter/web/retrieve/jyPassword2", //修改资金密码第二步
        editPwd1: "/ucenter/web/edit/password1", //修改登录密码第一步
        sendEmailCode: "/ucenter/web/send/email", //绑定邮箱发送验证码
        bindEmail: "/ucenter/web/bind/email", //绑定邮箱
        editPwd2: "/ucenter/web/edit/password2",
        bindPhone: "/ucenter/web/bind/phone",
        memberDetail: "/ucenter/web/security/web/index",
        switchEmail: "/ucenter/web/security/switch/email",
        switchPhone: "/ucenter/web/security/switch/phone"
      }
    };
  },
  watch: {
    isShowOptionPop(value) {
      if (!value) {
        this.showPopTextTip = false;
        this.checkBindEmail = false;
        this.isChangePayPass = false;
        this.loginPwd.oldPwd = "";
        this.loginPwd.newPwd1 = "";
        this.loginPwd.newPwd2 = "";
        this.showPayPass = false;
        this.showAgainPayPass = false;
        this.showNewPwd1 = false;
        this.showNewPwd2 = false;
        this.isShowRedText = false;
        this.isShowRedTwo = false;
      }
    }
  },
  destoryed() {
    console.log("离开22222222222222222");
    window.removeEventListener("scroll", this.handleScroll); // 监听页面滚动
  },
  created() {
    this.initFile();
  },

  methods: {
    // 获取安全等级进度条样式
    getSecurityLevelStyle(level) {
      if (this.dataFile.securityLevel >= level) {
        if (this.dataFile.securityLevel >= 3) {
          return 'background: var(--security-level-3);'; // 绿色 - 安全等级3
        } else if (this.dataFile.securityLevel >= 2) {
          return 'background: var(--security-level-2);'; // 黄色 - 安全等级2
        } else {
          return 'background: var(--status-error);'; // 红色 - 安全等级1
        }
      }
      return ''; // 默认灰色背景
    },
    toBindGoogleVerify() {
      this.$refs.bindGoogleVerify.showPop();
      // this.toChangeGoogleVerify()
    },
    toRemoveGoogleVerify() {
      this.$refs.removeGoogleVerify.showPop(this.dataFile);
    },
    toChangeGoogleVerify() {
      this.$refs.changeGoogleVerify.showPop(this.dataFile);
    },

    showBindPhone(value) {
      //测试-----------------
      this.bindPhone();
      // return;
      //测试-----------------

      this.$refs.bindphone.showPop(value);
    },
    // 显示修改资金密码弹窗
    showChangePayPass() {
      this.$refs.changepaypass.showPayPassPop();
    },
    // 显示忘记资金密码弹窗
    showForgetPayPass() {
      this.$refs.forgetpaypass.showPayPassPop();
    },

    //获取邮箱验证码
    getEmailCode() {
      var that = this;

      if (this.isChangePayPass) {
        // retrieve_jy
        that.$Server
          .post(this.url.sendEmailCode, {
            email: that.gloablUserInfo.email,
            module: "recover_funds_password"
          })
          .then(res => {
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.$message.success(that.$t("accountcenter.t57"));
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });
      }

      //----end------------

      if (that.dataFile.emailVerify == 1) {
        that.$Server
          .post(this.url.bingCode, {
            direction: "2",
            type: "2"
          })
          .then(res => {
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.$message.success(that.$t("accountcenter.t57"));
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });
      } else {
        that.$Server
          .post(this.url.sendEmailCode, {
            email: this.email.emailNum,
            module: this.email.module
          })
          .then(res => {
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.$message.success(that.$t("accountcenter.t57"));
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });
      }
    },

    //邮箱开关
    switchEmail() {
      var that = this;
      if (that.isEmail == 1) {
        that.$Server
          .post(this.url.switchEmail, {
            emailCode: this.email.emailCode,
            phoneCode: this.email.phoneCode,
            status: this.dataFile.emailVerify == 1 ? 0 : 1
          })
          .then(res => {
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.isShowOptionPop = false;
              that.$message.success(res.data.message);
              that.initFile();
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });
      } else {
        that.$Server
          .post(this.url.switchPhone, {
            emailCode: this.email.emailCode,
            phoneCode: this.email.phoneCode,
            status: this.dataFile.phoneVerify == 1 ? 0 : 1
          })
          .then(res => {
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.isShowOptionPop = false;
              that.$message.success(res.data.message);
              that.initFile();
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });
      }
    },

    //获取手机验证码
    getPhoneCode() {
      var that = this;

      if (this.isChangePayPass) {
        that.$Server
          .post(this.url.sendPhone, {
            areaCode: Number(that.gloablUserInfo.nationalCode),
            phone: that.gloablUserInfo.phone,
            module: "recover_funds_password"
          })
          .then(res => {
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.$message.success(that.$t("accountcenter.t57"));
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });

        return;
      }

      //----end------------
      if (this.dataFile.phoneVerify == 1) {
        that.$Server
          .post(this.url.bingCode, {
            direction: "1",
            type: "1"
          })
          .then(res => {
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.$message.success(that.$t("accountcenter.t57"));
              console.log("resData", resData);
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });
      } else {
        that.$Server
          .post(this.url.sendPhone, {
            areaCode: Number(this.phone.areaCode),
            phone: this.phone.phoneNum,
            module: this.phone.module
          })
          .then(res => {
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.$message.success(that.$t("accountcenter.t57"));
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });
      }
    },

    //绑定手机
    btnBd() {
      var that = this;
      //替换
      if (this.dataFile.phoneVerify == 1) {
        that.$Server
          .post(this.url.replace, {
            replaceObj: `${this.phone.areaCode}_${this.phone.phoneNum}`,
            code: this.phone.phoneCode,
            type: 1
          })
          .then(res => {
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.$message.success(that.$t("accountcenter.t58"));
              that.isShowOptionPop = false;
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });
      } else {
        that.$Server
          .post(this.url.bindPhone, {
            bindObj: `${this.phone.areaCode}_${this.phone.phoneNum}`,
            code: this.phone.phoneCode
          })
          .then(res => {
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.$message.success(that.$t("accountcenter.t59"));
              that.isShowOptionPop = false;
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });
      }
    },

    nextBd() {
      var that = this;
      if (this.phone.phoneCode.length < 6) {
        this.$message.error(that.$t("accountcenter.t60"));
        return;
      }
      that.bingPhoneTitle = that.$t("accountcenter.t35");
      that.isShow = true;
      that.noShow = false;
      if (this.phoness.length < 1) {
        return;
      }
      that.$Server
        .post(this.url.replace, {
          code: this.phone.phoneCode,
          replaceObj: `${this.phone.areaCode}_${this.phoness}`,
          type: "1"
        })
        .then(res => {
          if (res.data.code == 0) {
            that.isShowOptionPop = false;
            that.$message.success(that.$t("accountcenter.t61"));
            that.$router.go(0);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 设置资金密码--确定
    submitPayPass() {
      var that = this;
      //   for (const key in this.payPassParams) {
      //     if (!this.payPassParams[key]) {
      //       this.showPopTextTip = true;
      //       return;
      //     }
      //   }
      this.showPopTextTip = true;
      console.log("11111");
      if (!this.payPassParams.payPass || !this.payPassParams.againPayPass) {
        if (!this.payPassParams.payPass) {
          // this.$message.error(that.$t("accountcenter.t51"));
          return;
        }
        console.log("2222");
        if (!this.payPassParams.againPayPass) {
          // this.$message.error(that.$t("accountcenter.t76"));
          return;
        }
        return;
      }
      console.log("33333");
      if (this.payPassParams.payPass.length < 8) {
        this.$message.error(that.$t("accountcenter.t62"));
        return;
      }
      if (this.payPassParams.payPass.length > 12) {
        this.$message.error(that.$t("accountcenter.t74"));
        return;
      }

      if (this.payPassParams.payPass != this.payPassParams.againPayPass) {
        this.$message.error(that.$t("accountcenter.t63"));
        return;
      }

      if (this.dataFile.jyPasswordVerify == 1) {
        that.$Server
          .post(this.url.getJyPassword1, {
            password: this.payPassParams.payPass
          })
          .then(res => {
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.isShow = true;
              that.noShow = false;
              this.jyToken = resData;
              that.initFile();
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });
      } else {
        that.$Server
          .post(this.url.setJyPassword1, {
            password: md5(this.payPassParams.payPass)
          })
          .then(res => {
            if (res.data.code == 0) {
              var resData =
                res && res.data && res.data.data ? res.data.data : [];
              that.isShowOptionPop = false;
              that.initFile();
              that.$message.success(res.data.message);
            } else {
              that.$message.error(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(that.$t("http.t1"));
          });
      }
    },

    // 修改资金密码
    jyPassword() {
      var that = this;
      that.$Server
        .post(this.url.updateJyPassword2, {
          password: this.payPassParams.newPwd,
          token: this.jyToken
        })
        .then(res => {
          if (res.data.code == 0) {
            that.isShowOptionPop = false;
            that.$message.success(that.$t("accountcenter.t58"));
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    //绑定邮箱
    bindEmail() {
      this.$refs.bindemail.showPop();
    },
    // 更换邮箱
    changeEmail() {
      this.$confirm(
        this.$t("accountcenter.t83"),
        this.$t("accountcenter.t84"),
        {
          confirmButtonText: this.$t("accountcenter.t35"),
          cancelButtonText: this.$t("accountcenter.t85"),
          confirmButtonClass: "okbtn",
          type: "warning"
        }
      ).then(() => {
        this.$refs.changeemail.showPop();
      });
    },
    // 绑定手机号
    bindPhone() {
      this.$refs.bindphone.showPop();
    },
    // 更换手机号
    changePhone() {
      this.$confirm(
        this.$t("accountcenter.t83"),
        this.$t("accountcenter.t84"),
        {
          confirmButtonText: this.$t("accountcenter.t35"),
          cancelButtonText: this.$t("accountcenter.t85"),
          confirmButtonClass: "okbtn",
          type: "warning"
        }
      ).then(() => {
        this.$refs.changephone.showPop();
      });
    },

    // 修改登录密码
    updatePass() {
      this.popTitle = this.$t("accountcenter.t66");
      this.popType = 3;
      this.isShowOptionPop = true;
      this.isShow = false;
      this.noShow = true;
    },
    // 设置资金密码
    setPayPass() {
      this.popTitle = this.$t("accountcenter.t68");

      this.popType = 4;
      this.isShowOptionPop = true;
      this.isShow = false;
      this.noShow = true;
    },
    // 忘记支付密码
    forgetPayPass() {},

    goAq() {
      this.$router.push("/account/center");
    },
    // 获取账户信息
    initFile() {
      let that = this;
      that.$store.commit("user/updateLoading", true);

      that.getUserMember();
      that.$Server.post(this.url.memberDetail).then(res => {
        that.$store.commit("user/updateLoading", false);

        if (res.data.code == 0) {
          that.dataFile = res.data.data;

          that.phones = that.dataFile.nationalCode + "_" + that.dataFile.phone;
        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    // 修改登录密码
    nextLogin() {
      var that = this;
      this.isShowRedText = true;

      if (!this.loginPwd.oldPwd) {
        return;
      }

      that.$Server
        .post(this.url.editPwd1, {
          password: md5(this.loginPwd.oldPwd)
        })
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            that.isShow = true;
            that.noShow = false;
            this.jyToken = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    //用户信息
    getUserMember() {
      var that = this;
      that.$Server
        .post("/ucenter/web/member/detail")
        .then(res => {
          console.log("res", res);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            this.UserMember = resData;
            console.log("resData", resData);

            that.$store.commit("user/setUserInfo", resData);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 修改登录密码-提交新密码
    bingLogin() {
      var that = this;
      this.isShowRedTwo = true;
      if (!this.loginPwd.newPwd1 || !this.loginPwd.newPwd2) {
        return;
      }
      if (this.loginPwd.newPwd1 != this.loginPwd.newPwd2) {
        this.$message.error(this.$t("accountcenter.t63"));
        return;
      }

      // const reg = new RegExp(
      //   "(?=.*[0-9])(?=.*[a-zA-Z])(?=.*[^a-zA-Z0-9]).{6,30}"
      // ); //必须含有数字、字母、特殊字符，三个缺一不可
      // const reg = /^(?=.*\d)(?=.*[a-z])(?=.*[!-\/:-@\[-`{-~])[!-~]{6,18}$/i;

      // 8-20位大小写字母、数字的组合
      const reg = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[A-Za-z0-9]{8,20}$/;
      if (!reg.test(this.loginPwd.newPwd1)) {
        this.$message.error(this.$t("register.t31"));
        console.log("no");
        return;
      }

      that.$Server
        .post(this.url.editPwd2, {
          password: md5(this.loginPwd.newPwd1),
          token: this.jyToken
        })
        .then(res => {
          if (res.data.code == 0) {
            that.isShowOptionPop = false;
            that.$message.success(that.$t("accountcenter.t58"));
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 邮箱安全验证-激活/关闭
    onChangeE(status) {
      var that = this;
      if (this.dataFile.emailVerify == 1 && !this.dataFile.phoneVerify) {
        that.$message.warning(that.$t("accountcenter.t71"));
        return;
      }

      this.$refs.closeverify.showPop("email", status);
    },
    // 手机安全验证-激活/关闭
    onChangeP(status) {
      console.log("dataFile", this.dataFile);
      var that = this;

      if (!this.dataFile.emailVerify && this.dataFile.phoneVerify == 1) {
        that.$message.warning(that.$t("accountcenter.t71"));
        return;
      }
      this.$refs.closeverify.showPop("phone", status);
    }
  }
};
</script>
<style>
.okbtn {
  &:hover {
    color: var(--font-white);
  }
}
</style>
<style lang="less" scoped>
.account-center-page {
  overflow-x: hidden; /* 防止水平滚动 */
  overflow-y: auto;   /* 允许垂直滚动 */
  width: 100%;
  max-width: 100%;
  background-color: var(--background-dark);
  //background: linear-gradient(270deg, #5cfae4 0%, #4b5aff 100%);
  
  .security-section {
    border-bottom: 1px solid var(--border-section) !important;
    padding: 0 0 20px 0 !important;
    border-radius: 20px !important;
    background-color: var(--background-dark) !important;
  }
  .bgColor {
    background-color: var(--background-dark);
  }
  .flex-parent {
    div {
      display: flex;
      justify-content: space-between;
    }
  }
  .main-wraps {
    min-height: 882px;
    // width: 1200px;
    margin: 20px auto;
    box-sizing: border-box;
    background: var(--background-dark);
    // background: #dff0fe;
    border-radius: 9px;
    .ml20 {
      margin-left: 20px;
    }
    .mt20 {
      margin-top: 20px;
    }
    .mgt30 {
      margin-top: 30px;
    }
    .contain-wrap {
      margin: 20px 20px 0 20px;
      height: 170px;
      float: left;
      .justTitle {
        font-size: 20px;
        font-family: PingFangSC-Semibold, PingFang SC;
        color: var(--font-secondary);
        margin: 30px 20px 0px 25px;
      }
      .justBt {
        font-size: 14px;
        margin: 15px 25px;

        color: var(--font-hint);
        p {
          margin-top: 12px;
          color: var(--font-content);
        }
      }
      .justRz {
        font-size: 14px;
        margin: 15px 25px;

        color: var(--font-secondary);
        &.flex {
          display: flex;
          align-items: center;
          justify-content: flex-start;
        }
        span {
          color: var(--status-error);
        }
        .flex {
          display: flex;
          align-items: center;

          .status_icon {
            margin-right: 10px;
            width: 18px;
            height: 18px;
          }
        }
      }
    }

    .contain-aq {
      height: auto;
      margin-top: 2px;
      // padding:0 16px;
      /* float: left; */
      background-color: var(--background-dark);
      overflow: hidden;
      .flex {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        p {
          margin-left: 10px;
        }
      }
      .flex_ac {
        display: flex;
        align-items: center;
        justify-content: flex-end;
      }
      .progress_row {
        display: flex;
        align-items: center;

        .progress_bar {
          margin: 0 4px;
          width: 60px;
          height: 6px;
          background: var(--background-disabled);
          &.bggreen {
            background-color: var(--primary-color) !important;
          }
          // background: #faae4b;
          &:first-child {
            border-radius: 3px 0px 0px 3px;
          }
          &:last-child {
            border-radius: 0px 3px 3px 0px;
          }
        }
      }
      .contain-aq-title {
        // width: 1160px;
        height: 71px;
        margin-top: 22px;
        // padding-left: 24px;
        line-height: 71px;
        font-family: DIN-Bold, DIN;
        font-weight: bold;
        color: var(--font-white);
        font-size: 32px;
        // background: #6883e3;
        // color: var(--background-dark);
        // border-radius: 9px 9px 0px 0px;
      }
      .contain-aq-con {
        height: 82px;
        // border-bottom: 1px solid var(--border-section);
        display: flex;
        justify-content: space-around;
        color: var(--font-white);
        .el-col-2 {
          display: flex;
          align-items: center;
          height: 82px;
          justify-content: flex-start;
          width: 20px;

          img {
            width: 20px;
            height: 20px;
          }
          > i {
            font-size: 24px;
          }
        }
        .divider[data-v-fa6b6f62] {
          position: relative;
          display: inline-block;
          margin: 0 20px;
          background: var(--border-light-gray);
          height: 18px;
          width: 1px;
        }
        .el-col-14 {
          display: flex;
          align-items: center;
          height: 82px;
          span {
            color: var(--font-primary);
            font-weight: bold;
          }
          p {
            margin-top: 5px;
            color: var(--font-white);
            font-size: 14px;
          }
        }
        .el-col-8 {
          height: 82px;
          text-align: right;
          line-height: 82px;
          cursor: pointer;
          color:var(--font-primary-color);
          .el-progress {
            line-height: 80px;
          }
        }
      }
    }
    .mgt30 {
      margin-top: 30px;
    }
  }
  .account_mask_card {
    border-radius: 12px;
    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: var(--font-content);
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
        background-color: var(--background-secondary);
        .first_row {
          margin-bottom: 24px;
          padding: 0 10px;
          -webkit-box-sizing: border-box;
          box-sizing: border-box;
          display: -webkit-box;
          display: -ms-flexbox;
          display: flex;
          -webkit-box-align: center;
          -ms-flex-align: center;
          align-items: center;
          min-height: 35px;
          background: var(--background-error-light);
          border-radius: 6px;
          border: 1px solid var(--status-error);
          font-size: 12px;
          line-height: 1;
          font-weight: 500;
          color: var(--status-error);
          img {
            margin-right: 10px;
            width: 16px;
            height: 16px;
          }
        }
        .three_row_inputs {
          margin-bottom: 24px;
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
              height: 44px;
              border-radius: 6px;

              .border_input {
                display: flex;
                align-items: center;
                width: 100%;
                height: 42px;
                box-sizing: border-box;
                border-radius: 20px;
                padding-left: 0;    
                background-color: var(--background-input-gray);
                border: 1px solid var(--border-tag-gray);
                .iconfont{
                  color: var(--font-white);
                  cursor: pointer;
                }
                &.padding-right {
                  padding-right: 12px;
                }
                &.no_border {
                  border: none;
                  input {
                    margin-left: 0;
                    flex: 1;
                    height: 38px;
                    border: 1px solid var(--border-light-gray);
                  }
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
                  border-radius: 20px;
                  box-sizing: border-box;
                  flex: 1;
                  padding-left: 8px;
                  line-height: 38px;
                  height: 38px;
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
                  // color: var(--font-hint);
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
              margin-top: 2px;
              font-size: 10px;

              font-weight: 500;
              color: var(--status-error);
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
          width: 100%;
          height: 44px;
          line-height: 44px;
          text-align: center;
          color: var(--font-black);
          background: var( --background-primary-color);
          border-radius: 32px;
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
  background-color: var(--background-secondary);
  .el-dialog__header {
    border-radius: 20px 20px 0 0;
    // border-bottom: 1px solid var(--border-light);
    background-color: var(--background-secondary);
    text-align: left;
    .el-dialog__title {
      color: var(--text-primary-color) !important;
    }
  }
  .el-dialog__body {
    padding-bottom: 0;
    padding-top: 16px;
    background-color: var(--background-secondary);

    border-radius: 0 0  20px  20px;
    .aabtn {
      width: 100%;
      margin: 0 -25px;
      padding: 10px 25px;
      display: flex;
      justify-content: flex-end;
      padding-bottom: 25px;
      // border-top: 1px solid var(--border-light);
      margin-top: 16px;
      .three_btn {
        width: 100% !important;
         height: 32px;
         background: var(--background-primary-color);
         border-radius: 32px !important;
         padding: 0 21px;
         display: flex;
         align-items: center;
         justify-content: center;
         font-size: 14px;
         font-weight: 400;
         color: var(--font-white);
         line-height: 22px;
        &.cancle_btn {
          background: var(--background-disabled);
          color: var(--font-primary);
        }
      }
      .three_bt + .three_bt {
        margin-left: 16px;
      }
    }
  }
}
.fa-style{
  .account-center-page .account_mask_card .el-dialog__body .center_card_block .three_row_inputs .select_item .second .border_input.padding-right .eye{
    margin-left: 12px;
  }
  .account-center-page .account_mask_card .el-dialog__body .center_card_block .first_row img{
    margin-left: 8px;
    margin-right: 0;
  }
  .account-center-page .main-wraps .contain-aq .contain-aq-con .el-col-8{
    text-align: left;
  }
}

</style>
