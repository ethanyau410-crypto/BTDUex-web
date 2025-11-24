<template>
  <div class="register-page">
    <!-- 头部区域 -->
    <header class="header">
      <img
        :src="require('@/assets/imgs/register/btdu-logo.png')"
        class="logo"
      />
      <div class="brand-info">
        <img
          :src="require('@/assets/imgs/register/btdu-text.png')"
          class="brand-name"
        />
        <p class="slogan">{{ $t('register.t39') }}</p>
      </div>
    </header>

    <!-- 主内容区域 -->
    <div class="main-content">
      <!-- 营销横幅 -->
      <section class="promotion-banner">
        <div class="promotion-text">
          <h1 class="promotion-title">
            <span class="title-prefix">{{ $t('register.t40') }}</span>
            <span class="title-highlight">{{ $t('register.t41') }}</span>
          </h1>
          <p class="promotion-subtitle">{{ $t('register.t42') }}</p>
        </div>
        <img
          :src="require('@/assets/imgs/register/register-money.png')"
          class="promotion-image"
          alt="礼物图标"
        />
      </section>

      <!-- 注册表单 -->
      <form class="register-form" @submit.prevent="handleSubmit">
      <!-- 注册方式切换 -->
      <div class="register-tabs">
        <div 
          class="tab-item"
          :class="{ active: registerType === 'phone' }"
          @click="handleTabChange('phone')"
        >
          {{ $t('register.t22') }}
        </div>
        <div 
          class="tab-item"
          :class="{ active: registerType === 'email' }"
          @click="handleTabChange('email')"
        >
          {{ $t('register.t23') }}
        </div>
      </div>

      <!-- 手机注册 -->
      <div v-if="registerType === 'phone'" class="form-section">
        <label class="form-label">{{ $t('register.t43') }}</label>
        <div class="phone-input-group" :class="{ error: errors.phoneNum }">
          <div class="country-code" @click="showCountryPopup = true">
            <span>+{{ currentCountry.areaCode }}</span>
            <img
              :src="require('@/assets/imgs/register/dropdown-arrow.svg')"
              class="dropdown-arrow"
              alt="下拉箭头"
            />
          </div>
          <div class="divider"></div>
          <input
            v-model="form.phoneNum"
            type="tel"
            class="phone-input"
            :placeholder="$t('register.t2')"
            maxlength="20"
            @blur="validateField('phoneNum')"
          />
        </div>
        <p class="error-message" :style="{ opacity: errors.phoneNum ? 1 : 0 }">{{ errors.phoneNum || '&nbsp;' }}</p>
      </div>

      <!-- 邮箱注册 -->
      <div v-if="registerType === 'email'" class="form-section">
        <label class="form-label">{{ $t('register.t44') }}</label>
        <input
          v-model="form.email"
          type="email"
          class="form-input"
          :class="{ error: errors.email }"
          :placeholder="$t('register.t3')"
          @blur="validateField('email')"
        />
        <p class="error-message" :style="{ opacity: errors.email ? 1 : 0 }">{{ errors.email || '&nbsp;' }}</p>
      </div>

      <!-- 密码输入 -->
      <div class="form-section">
        <label class="form-label">{{ $t('register.t45') }}</label>
        <div class="password-input-wrapper">
          <input
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            class="form-input"
            :class="{ error: errors.password }"
            :placeholder="$t('register.t4')"
            @blur="validateField('password')"
          />
          <i 
            v-if="form.password"
            class="iconfont password-toggle"
            :class="showPassword ? 'icon-eyes' : 'icon-eye-slash'"
            @click="showPassword = !showPassword"
          ></i>
        </div>
        <p class="error-message" :style="{ opacity: errors.password ? 1 : 0 }">{{ errors.password || '&nbsp;' }}</p>
      </div>

      <!-- 确认密码 -->
      <div class="form-section">
        <label class="form-label">{{ $t('register.t46') }}</label>
        <div class="password-input-wrapper">
          <input
            v-model="form.confirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
            class="form-input"
            :class="{ error: errors.confirmPassword }"
            :placeholder="$t('register.t5')"
            @blur="validateField('confirmPassword')"
          />
          <i 
            v-if="form.confirmPassword"
            class="iconfont password-toggle"
            :class="showConfirmPassword ? 'icon-eyes' : 'icon-eye-slash'"
            @click="showConfirmPassword = !showConfirmPassword"
          ></i>
        </div>
        <p class="error-message" :style="{ opacity: errors.confirmPassword ? 1 : 0 }">{{ errors.confirmPassword || '&nbsp;' }}</p>
      </div>

      <!-- 验证码 -->
      <div class="form-section">
        <label class="form-label">{{ $t('register.t47') }}</label>
        <div class="sms-input-wrapper">
          <input
            v-model="form.smsCode"
            type="text"
            class="form-input sms-input"
            :class="{ error: errors.smsCode }"
            :placeholder="registerType === 'phone' ? $t('register.t6') : $t('register.t7')"
            maxlength="6"
            @blur="validateField('smsCode')"
          />
          <van-button
            type="primary"
            size="small"
            class="sms-button"
            :class="{ disabled: smsCodeBtnDisabled }"
            :disabled="smsCodeBtnDisabled"
            :loading="codeSendLoading"
            loading-text=""
            @click="handleSendCode"
          >
            <span v-if="!smsCodeBtnDisabled && !codeSendLoading">{{ $t('register.t8') }}</span>
            <span v-else-if="smsCodeBtnDisabled">{{ $t('register.t9') }}({{ codeSeconds }}s)</span>
          </van-button>
        </div>
        <p class="error-message" :style="{ opacity: errors.smsCode ? 1 : 0 }">{{ errors.smsCode || '&nbsp;' }}</p>
      </div>

      <!-- 邀请码 -->
      <div class="form-section invite-code-section">
        <div class="invite-code-header" @click="showInviteCode = !showInviteCode">
          <label class="form-label">{{ $t('register.t48') }}</label>
          <img
            :src="require('@/assets/imgs/register/dropdown-arrow.svg')"
            class="dropdown-arrow"
            :class="{ rotated: showInviteCode }"
            alt="下拉箭头"
          />
        </div>
        <div class="invite-code-wrapper" :class="{ expanded: showInviteCode }">
          <input
            v-model="form.inviteCode"
            type="text"
            class="form-input"
            :placeholder="$t('register.t10')"
          />
        </div>
      </div>

      <!-- 用户协议 -->
      <div class="agreement">
        <van-checkbox v-model="form.isAgree" icon-size="14px">
          <span class="agreement-text">{{ $t('register.t49') }}</span>
          <a href="javascript:;" class="agreement-link" @click="openUserAgreement">{{ $t('register.t12') }}</a>
        </van-checkbox>
        <p class="error-message" :style="{ opacity: !form.isAgree && showAgreeError ? 1 : 0 }">{{ !form.isAgree && showAgreeError ? $t('register.t50') : '&nbsp;' }}</p>
      </div>

      <!-- 注册按钮 -->
      <van-button 
        type="primary"
        class="submit-button" 
        :disabled="registerLoading"
        :loading="registerLoading"
        :loading-text="$t('register.t52')"
        @click="handleSubmit"
      >
        {{ $t('register.t51') }}
      </van-button>
      </form>
      
      <!-- 极验 -->
      <geetest ref="geetest" @toLogin="handleSendCodeWithCaptcha" v-if="isShowGeeTest" />
    </div>

    <!-- 国家/地区选择弹窗 -->
    <van-popup
      v-model:show="showCountryPopup"
      position="bottom"
      round
      :style="{ height: '80%' }"
    >
      <div class="country-popup">
        <div class="popup-header">
          <span class="popup-title">{{ $t('register.t53') }}</span>
          <i class="iconfont icon-close" @click="showCountryPopup = false"></i>
        </div>
        
        <!-- 搜索框 -->
        <div class="search-wrapper">
          <i class="iconfont icon-search"></i>
          <input
            v-model="searchKeyword"
            type="text"
            :placeholder="$t('register.t54')"
            class="search-input"
          />
        </div>

        <!-- 国家列表 -->
        <div class="country-list">
          <div
            v-for="item in filteredCountryList"
            :key="item.areaCode"
            class="country-item"
            @click="selectCountry(item)"
          >
            <div class="country-info">
              <span class="country-name">{{ item.name }}</span>
            </div>
            <span class="area-code">+{{ item.areaCode }}</span>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted, getCurrentInstance } from 'vue'
import { Toast } from 'vant'
import 'vant/lib/toast/style'
import { Checkbox } from 'vant'
import 'vant/lib/checkbox/style'
import { Loading } from 'vant'
import 'vant/lib/loading/style'
import { Popup } from 'vant'
import 'vant/lib/popup/style'
import { Button } from 'vant'
import 'vant/lib/button/style'
import md5 from 'md5'
import geetest from '@/components/geetest/geetest'
import { router } from '@/router'
import { getZendeskLocale } from '@/lib/utils/lang'
export default {
  name: 'H5Register',
  
  components: {
    vanCheckbox: Checkbox,
    vanLoading: Loading,
    vanPopup: Popup,
    vanButton: Button,
    geetest
  },
  
  setup() {
    // 获取全局属性
    const { proxy } = getCurrentInstance()
    // 注册类型：phone 或 email
    const registerType = ref('phone')
    
    // 表单数据
    const form = reactive({
      phoneNum: '',
      email: '',
      password: '',
      confirmPassword: '',
      smsCode: '',
      areaCode: 86,
      inviteCode: '',
      isAgree: false
    })
    
    // 表单错误信息
    const errors = reactive({
      phoneNum: '',
      email: '',
      password: '',
      confirmPassword: '',
      smsCode: ''
    })
    
    // 密码显示控制
    const showPassword = ref(false)
    const showConfirmPassword = ref(false)
    
    // 验证码相关
    const smsCodeBtnDisabled = ref(false)
    const codeSeconds = ref(60)
    const timer = ref(null)
    
    // 加载状态
    const registerLoading = ref(false)
    const codeSendLoading = ref(false)
    
    // 国家/地区相关
    const showCountryPopup = ref(false)
    const countryList = ref([])
    const currentCountry = ref({
      areaCode: '86',
      name: '中国',
      url: ''
    })
    const searchKeyword = ref('')
    
    // 显示协议错误
    const showAgreeError = ref(false)
    
    // 邀请码展开状态
    const showInviteCode = ref(false)
    
    // 极验验证码显示状态
    const isShowGeeTest = ref(true)
    
    // 过滤后的国家列表
    const filteredCountryList = computed(() => {
      if (!searchKeyword.value) {
        return countryList.value
      }
      return countryList.value.filter(item => {
        const keyword = searchKeyword.value.toLowerCase()
        return item.name.toLowerCase().includes(keyword) || 
               item.areaCode.includes(keyword)
      })
    })
    
    // 密码正则：8-20位大小写字母、数字的组合
    const passwordReg = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[A-Za-z0-9]{8,20}$/
    
    // 手机号验证
    const phoneValidate = (value) => {
      // 简单的手机号验证，根据实际需求调整
      return /^[0-9]{5,20}$/.test(value)
    }
    
    // 邮箱验证
    const emailValidate = (value) => {
      return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)
    }
    
    // 字段验证
    const validateField = (field) => {
      switch (field) {
        case 'phoneNum':
          if (!form.phoneNum) {
            errors.phoneNum = proxy.$t('register.t2')
          } else if (!phoneValidate(form.phoneNum)) {
            errors.phoneNum = proxy.$t('register.t20')
          } else {
            errors.phoneNum = ''
          }
          break
        case 'email':
          if (!form.email) {
            errors.email = proxy.$t('register.t3')
          } else if (!emailValidate(form.email)) {
            errors.email = proxy.$t('register.t21')
          } else {
            errors.email = ''
          }
          break
        case 'password':
          if (!form.password) {
            errors.password = proxy.$t('register.t4')
          } else if (form.password.includes(' ')) {
            errors.password = proxy.$t('register.t17')
          } else if (!passwordReg.test(form.password)) {
            errors.password = proxy.$t('register.t18')
          } else {
            errors.password = ''
          }
          // 如果确认密码已填写，验证是否一致
          if (form.confirmPassword) {
            validateField('confirmPassword')
          }
          break
        case 'confirmPassword':
          if (!form.confirmPassword) {
            errors.confirmPassword = proxy.$t('register.t5')
          } else if (form.password !== form.confirmPassword) {
            errors.confirmPassword = proxy.$t('register.t19')
          } else {
            errors.confirmPassword = ''
          }
          break
        case 'smsCode':
          if (!form.smsCode) {
            errors.smsCode = proxy.$t('register.t24')
          } else {
            errors.smsCode = ''
          }
          break
      }
    }
    
    // 验证所有字段
    const validateAll = () => {
      const isPhone = registerType.value === 'phone'
      
      if (isPhone) {
        validateField('phoneNum')
      } else {
        validateField('email')
      }
      
      validateField('password')
      validateField('confirmPassword')
      validateField('smsCode')
      
      // 检查是否有错误
      const hasError = Object.values(errors).some(error => error !== '')
      
      if (!form.isAgree) {
        showAgreeError.value = true
        return false
      }
      
      return !hasError
    }
    
    // 切换注册方式
    const handleTabChange = (type) => {
      registerType.value = type
      // 清空错误信息
      Object.keys(errors).forEach(key => {
        errors[key] = ''
      })
      // 清空验证码计时
      if (timer.value) {
        clearInterval(timer.value)
        timer.value = null
      }
      smsCodeBtnDisabled.value = false
      codeSeconds.value = 60
      
      // 重新加载极验
      reLoadGeeTest()
      
      // 更新极验 source
      proxy.$store.commit('app/SET_GT_SOURCE', type === 'phone' ? '1' : '0')
    }
    
    // 重新加载极验
    const reLoadGeeTest = () => {
      isShowGeeTest.value = false
      proxy.$nextTick(() => {
        isShowGeeTest.value = true
      })
    }
    
    // 选择国家
    const selectCountry = (country) => {
      currentCountry.value = country
      form.areaCode = Number(country.areaCode)
      showCountryPopup.value = false
      searchKeyword.value = ''
    }
    
    // 验证码倒计时
    const handleSmsCodeTime = (time) => {
      if (timer.value) {
        clearInterval(timer.value)
        timer.value = null
      }
      if (time > 0) {
        codeSeconds.value = time
        smsCodeBtnDisabled.value = true
      }
      timer.value = setInterval(() => {
        if (time <= 1) {
          clearInterval(timer.value)
          timer.value = null
          smsCodeBtnDisabled.value = false
          codeSeconds.value = 60
        } else {
          time--
          codeSeconds.value = time
          smsCodeBtnDisabled.value = true
        }
      }, 1000)
    }
    
    // 发送验证码按钮点击事件
    const handleSendCode = async () => {
      const isPhone = registerType.value === 'phone'
      
      // 验证手机号或邮箱
      if (isPhone) {
        validateField('phoneNum')
        if (errors.phoneNum) return
      } else {
        validateField('email')
        if (errors.email) return
      }
      
      // 显示极验验证
      proxy.$refs.geetest.checkGee()
    }
    
    // 极验验证通过后执行发送验证码
    const handleSendCodeWithCaptcha = async (data) => {
      const isPhone = registerType.value === 'phone'
      
      // 验证手机号或邮箱
      if (isPhone) {
        validateField('phoneNum')
        if (errors.phoneNum) return
      } else {
        validateField('email')
        if (errors.email) return
      }
      
      codeSendLoading.value = true
      
      try {
        const url = isPhone 
          ? '/ucenter/web/register/sendPhoneCode'
          : '/ucenter/web/register/sendEmailCode'
        
        const params = isPhone
          ? { areaCode: Number(form.areaCode), phone: form.phoneNum }
          : { email: form.email }
        
        // 添加极验验证数据
        if (data) {
          params.captcha_id = data.captcha_id
          params.captcha_output = data.captcha_output
          params.gen_time = data.gen_time
          params.lot_number = data.lot_number
          params.pass_token = data.pass_token
        }
        
        const res = await proxy.$Server.post(url, params)
        codeSendLoading.value = false
        
        if (res.data.code === 0) {
          Toast.success(proxy.$t('register.t25'))
          handleSmsCodeTime(60)
        } else {
          Toast.fail(res.data.message || proxy.$t('tips.error'))
        }
      } catch (error) {
        codeSendLoading.value = false
        Toast.fail(error.message || proxy.$t('tips.error'))
      }
    }
    
    // 打开用户协议
    const openUserAgreement = () => {
      // TODO: 根据语言打开对应的用户协议链接
      window.open(getZendeskLocale('https://btduex2025.zendesk.com/hc/{locale}/articles/38621094642449-User-Agreement'), '_blank')
    }
    
    // 提交表单
    const handleSubmit = async () => {
      showAgreeError.value = true
      
      if (!validateAll()) {
        return
      }
      
      registerLoading.value = true
      
      try {
        const isPhone = registerType.value === 'phone'
        
        // 第一步：验证验证码
        const step1Url = isPhone
          ? '/ucenter/web/register/newPhone1'
          : '/ucenter/web/register/email1'
        
        const step1Params = isPhone
          ? {
              code: form.smsCode,
              phone: form.phoneNum,
              promotionCode: form.inviteCode,
              areaCode: Number(form.areaCode)
            }
          : {
              code: form.smsCode,
              email: form.email,
              promotionCode: form.inviteCode
            }
        
        const res1 = await proxy.$Server.post(step1Url, step1Params)
        
        if (res1.data.code === 0) {
          const token = res1.data.data
          
          // 第二步：注册
          const step2Url = isPhone
            ? '/ucenter/web/register/newPhone2'
            : '/ucenter/web/register/email2'
          
          const res2 = await proxy.$Server.post(step2Url, {
            token: token,
            pwd: md5(form.password)
          })
          
          registerLoading.value = false
          
          if (res2.data.code === 0) {
            Toast.success(proxy.$t('register.t33'))
            // 跳转到成功页面
            router.push({ name: 'h5-register-success' })
          } else {
            Toast.fail(res2.data.message || proxy.$t('tips.error'))
          }
        } else {
          registerLoading.value = false
          Toast.fail(res1.data.message || proxy.$t('tips.error'))
        }
      } catch (error) {
        registerLoading.value = false
        Toast.fail(error.message || proxy.$t('tips.error'))
      }
    }
    
    // 获取国家列表
    const getCountryList = async () => {
      try {
        const res = await proxy.$Server.post('/ucenter/web/support/country', {
          lan: 'zh-cn',
          type: 1
        })
        
        if (res.data.code === 0) {
          const resData = res.data.data || []
          countryList.value = resData
          
          // 设置默认国家为香港
          const defaultCountry = resData.find(item => Number(item.areaCode) === 852)
          if (defaultCountry) {
            currentCountry.value = defaultCountry
            form.areaCode = Number(defaultCountry.areaCode)
          }
        } else {
          Toast.fail(res.data.message || proxy.$t('tips.error'))
        }
      } catch (error) {
        Toast.fail(proxy.$t('tips.error'))
      }
    }
    
    // 组件挂载时获取国家列表
    onMounted(() => {
      getCountryList()
    })
    
    return {
      registerType,
      form,
      errors,
      showPassword,
      showConfirmPassword,
      smsCodeBtnDisabled,
      codeSeconds,
      registerLoading,
      codeSendLoading,
      showCountryPopup,
      countryList,
      currentCountry,
      searchKeyword,
      filteredCountryList,
      showAgreeError,
      showInviteCode,
      isShowGeeTest,
      handleTabChange,
      selectCountry,
      validateField,
      handleSendCode,
      handleSendCodeWithCaptcha,
      openUserAgreement,
      handleSubmit,
      reLoadGeeTest
    }
  },
}
</script>

<style lang="less" scoped>
// 颜色变量
@primary-color: #006EFE;
@primary-hover: #0056D6;
@primary-active: #004BB8;
@text-primary: #04091A;
@text-secondary: #8D93A6;
@text-placeholder: #B8BDCC;
@border-color: #E7E9F2;
@bg-gray: #F7F8FA;
@bg-banner: #F8F9FD;
@white: #FFFFFF;
@link-color: #0053FF;
@error-color: #F56C6C;
@success-color: #67C23A;

// 字体
@font-family: 'PingFang SC';
@font-family-number: 'DINPro';

.register-page {
	position: relative;
	min-height: 100vh;
	background: @white;
}

// 头部区域
.header {
	position: sticky;
	top: 0;
	z-index: 100;
	background: @white;
	display: flex;
	align-items: center;
	padding: 24px 15px 12px;
	gap: 8px;

	.logo {
		width: 44px;
		height: 44px;
		flex-shrink: 0;
	}

	.brand-info {
		display: flex;
		flex-direction: column;
    align-items: flex-start;
		gap: 4px;

		.brand-name {
      object-fit: contain;
      height: 14px;
      width: auto;
		}

		.slogan {
			font-family: @font-family;
			font-size: 12px;
			color: @text-secondary;
			line-height: 17px;
			font-weight: 400;
		}
	}
}

// 主内容区域
.main-content {
	padding: 0 15px;
	padding-bottom: calc(20px + env(safe-area-inset-bottom));
}

// 营销横幅
.promotion-banner {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-top: 20px;
	background: @bg-banner;
	border-radius: 8px;
	padding: 12px 16px;

	.promotion-text {
		display: flex;
		flex-direction: column;
		gap: 8px;

		.promotion-title {
			font-family: @font-family;
			font-size: 20px;
			line-height: 28px;
			font-weight: 600;
			margin: 0;

			.title-prefix {
				color: @text-primary;
			}

			.title-highlight {
				color: @primary-color;
			}
		}

		.promotion-subtitle {
			font-family: @font-family;
			font-size: 14px;
			color: @text-primary;
			line-height: 20px;
			font-weight: 600;
			margin: 0;
		}
	}

	.promotion-image {
		width: 92px;
		height: 90px;
		flex-shrink: 0;
	}
}

// 注册表单
.register-form {
	margin-top: 36px;
}

// 注册方式切换
.register-tabs {
	display: flex;
  margin-bottom: 20px;

	.tab-item {
		font-family: @font-family;
		font-size: 14px;
		color: @text-placeholder;
		line-height: 20px;
    border-radius: 4px;
		font-weight: 500;
		cursor: pointer;
		padding-bottom: 8px;
		border-bottom: 2px solid transparent;
		transition: all 0.3s;
    min-height: 35px;
    min-width: 52px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;

		&.active {
      background: @bg-gray;
      color: @text-primary;
		}
	}
}

// 表单项
.form-section {
	.form-label {
		display: block;
		font-family: @font-family;
		font-size: 14px;
		color: @text-primary;
		line-height: 20px;
		font-weight: 400;
		margin-bottom: 8px;
	}

	.form-input {
		width: 100%;
		height: 44px;
		border: 1px solid @border-color;
		border-radius: 4px;
		padding: 0 12px;
		font-family: @font-family;
    box-sizing: border-box;
		font-size: 14px;
		color: @text-primary;
		outline: none;
		transition: all 0.3s;
		-webkit-appearance: none;

		&:focus {
			border-color: @primary-color;
		}

		&::placeholder {
			color: @text-placeholder;
		}
		
		&.error {
			border-color: @error-color;
		}
	}
}

// 错误提示
.error-message {
	font-family: @font-family;
	font-size: 12px;
	color: @error-color;
	line-height: 17px;
	margin: 4px 0 0 0;
	max-height: 34px; // Fixed height for 2 lines
  min-height: 20px;
	display: block;
	opacity: 1;
	transition: opacity 0.2s ease;
	overflow: hidden;
	text-overflow: ellipsis;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
}

// 手机输入框组
.phone-input-group {
	display: flex;
	align-items: center;
	height: 44px;
	border: 1px solid @border-color;
	border-radius: 4px;
	overflow: hidden;
	transition: all 0.3s;

  &:has(input:focus) {
    border-color: @primary-color;
  }
	
	&.error {
		border-color: @error-color;
	}

	.country-code {
		display: flex;
		align-items: center;
		padding: 0 12px;
		cursor: pointer;
		gap: 4px;
		
		span {
			font-family: @font-family-number;
			font-size: 14px;
			color: @text-primary;
			font-weight: 500;
		}
	}

	.dropdown-arrow {
		width: 8px;
		height: 6px;
		flex-shrink: 0;
		margin-left: 4px;
	}

	.divider {
		width: 1px;
		height: 24px;
		background: @border-color;
		flex-shrink: 0;
	}

	.phone-input {
		flex: 1;
		height: 100%;
		border: none;
		background: transparent;
		padding: 0 16px;
		font-family: @font-family;
		font-size: 14px;
		color: @text-primary;
		outline: none;
		-webkit-appearance: none;

		&::placeholder {
			color: @text-placeholder;
		}
	}
}

// 密码输入框
.password-input-wrapper {
	position: relative;
	
	.password-toggle {
		position: absolute;
		right: 12px;
		top: 50%;
		transform: translateY(-50%);
		font-size: 16px;
		color: @text-secondary;
		cursor: pointer;
		padding: 4px;
		z-index: 1;
		
		&:active {
			opacity: 0.6;
		}
	}
	
	.form-input {
		padding-right: 40px;
    box-sizing: border-box;
	}
}

// 验证码输入框
.sms-input-wrapper {
	display: flex;
	gap: 12px;
	
	.sms-input {
		flex: 1;
	}
	
	.sms-button {
		flex-shrink: 0;
		height: 44px !important;
		padding: 0 16px !important;
		background: transparent !important;
		border: 1px solid @primary-color !important;
		border-radius: 4px !important;
		font-family: @font-family;
		font-size: 14px !important;
		color: @primary-color !important;
		cursor: pointer;
		transition: all 0.3s;
		white-space: nowrap;
		min-width: auto !important;
		
		&:active:not(.disabled) {
			opacity: 0.7;
			background: transparent !important;
		}
		
		&.disabled {
			border-color: @border-color !important;
			color: @text-placeholder !important;
			cursor: not-allowed;
			background: transparent !important;
		}
		
		/deep/ .van-button__content {
			display: flex;
			align-items: center;
			justify-content: center;
		}
		
		/deep/ .van-button__text {
			font-size: 14px;
		}
		
		/deep/ .van-button__loading {
			color: @primary-color !important;
		}
		
		/deep/ .van-loading__spinner {
			width: 16px;
			height: 16px;
		}
	}
}

// 邀请码
.invite-code-section {
	.invite-code-header {
		display: flex;
		align-items: center;
		margin-bottom: 0;
		cursor: pointer;
		padding: 8px 0;
		transition: all 0.3s;
    gap: 4px;

		&:hover {
			opacity: 0.8;
		}

		.form-label {
			margin-bottom: 0;
			cursor: pointer;
			user-select: none;
		}

		.dropdown-arrow {
			width: 8px;
			height: 6px;
			cursor: pointer;
			transition: transform 0.3s ease;
			transform-origin: center;

			&.rotated {
				transform: rotate(180deg);
			}
		}
	}

	.invite-code-wrapper {
		max-height: 0;
		overflow: hidden;
		opacity: 0;
		transition: max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1), 
		            opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1),
		            margin-top 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		
		&.expanded {
			max-height: 100px;
			opacity: 1;
			margin-top: 8px;
		}
	}
}

// 用户协议
.agreement {
	margin-top: 20px;
	
	/deep/ .van-checkbox {
		align-items: flex-start;
		
		.van-checkbox__icon {
			margin-top: 2px;
			font-size: 14px;
		}
		
		.van-checkbox__label {
			font-family: @font-family;
			font-size: 12px;
			line-height: 17px;
			color: @text-primary;
		}
	}

	.agreement-text {
		color: @text-primary;
	}

	.agreement-link {
		color: @link-color;
		text-decoration: none;
		
		&:active {
			opacity: 0.7;
		}
	}
}

// 注册按钮
.submit-button {
	width: 100% !important;
	height: 44px !important;
	background: @primary-color !important;
	border-radius: 4px !important;
	border: none !important;
	font-family: @font-family;
	font-size: 14px !important;
	color: @white !important;
	line-height: 20px !important;
	font-weight: 500;
	margin-top: 24px;
	cursor: pointer;
	transition: all 0.3s;
	-webkit-tap-highlight-color: transparent;

	&:active:not(:disabled) {
		background: @primary-active !important;
		transform: scale(0.98);
	}
	
	&:disabled {
		opacity: 0.7 !important;
		cursor: not-allowed;
		background: @primary-color !important;
	}
	
	/deep/ .van-button__content {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
	}
	
	/deep/ .van-button__text {
		font-size: 14px;
		font-weight: 500;
		line-height: 20px;
	}
	
	/deep/ .van-button__loading {
		color: @white !important;
		margin-right: 8px;
	}
	
	/deep/ .van-loading__spinner {
		width: 20px;
		height: 20px;
		color: @white !important;
	}
}

// 国家选择弹窗
.country-popup {
	display: flex;
	flex-direction: column;
	height: 100%;
  padding: 0 16px;
	
	.popup-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 16px;
		border-bottom: 1px solid @border-color;
		
		.popup-title {
			font-family: @font-family;
			font-size: 16px;
			color: @text-primary;
			font-weight: 500;
		}
		
		.icon-close {
			font-size: 20px;
			color: @text-secondary;
			cursor: pointer;
			padding: 4px;
			
			&:active {
				opacity: 0.6;
			}
		}
	}
	
	.search-wrapper {
		display: flex;
		align-items: center;
		padding: 12px 16px;
		background: @bg-gray;
		border-bottom: 1px solid @border-color;
		
		.icon-search {
			font-size: 16px;
			color: @text-secondary;
			margin-right: 8px;
		}
		
		.search-input {
			flex: 1;
			border: none;
			background: transparent;
			font-family: @font-family;
			font-size: 14px;
			color: @text-primary;
			outline: none;
			
			&::placeholder {
				color: @text-placeholder;
			}
		}
	}
	
	.country-list {
		flex: 1;
		overflow-y: auto;
		-webkit-overflow-scrolling: touch;
		
		.country-item {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 12px 16px;
			cursor: pointer;
			transition: background 0.2s;
			
			&:active {
				background: @bg-gray;
			}
			
			.country-info {
				display: flex;
				align-items: center;
				
				.country-name {
					font-family: @font-family;
					font-size: 14px;
					color: @text-primary;
				}
			}
			
			.area-code {
				font-family: @font-family-number;
				font-size: 14px;
				color: @text-secondary;
			}
		}
	}
}
</style>
