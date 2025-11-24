<template>
  <div
    class="header_page"
    :class="{
      'scrollSticky': scrollTop > 1,
      'tradingCompetitionBg': isTradingCompetition
    }"
    v-sticky
    sticky-offset="60"
  >
    <header
      :class="[
        'header-wrap',
        isLightTmeme ? 'light-theme' : '',
        customClass,
        isHome ? 'home-wrap' : '',
        isTradingCompetition ? 'trading-competition-wrap' : ''
      ]"
    >
      <div class="container" v-if="!$device.mobile && deviceWidth > 768">
        <div class="left-content">
          <router-link :to="'/' + $route.params.lang">
            <!-- <img
              class="logo"
              src="@/assets/Refactor/header/logo.svg"
              alt="BTDUex Exchange"
              v-if="isHome || isTradingCompetition"
            />
            <img
              class="logo"
              src="@/assets/Refactor/header/logo.svg"
              alt="BTDUex Exchange"
              v-else
            /> -->
            <img
              class="logo"
              :src="logoUrl"
              alt="BTDUex Exchange"
            />
          </router-link>
          <div
            v-for="(item, idx) in navList"
            :key="idx"
            :class="{
              more: item.children && item.children.length > 0,
              active: item.regExp.test($route.path)
            }"
          >
            <!-- <router-link :to="item.path" v-if="item.isOpen != false">{{ item.label }}</router-link> -->
            <span v-if="item.isOpen != false" @click="goPath(item.name)">
              {{ item.label }}
              <img
                v-if="item.name === 'AiQuant'" 
                class="ai-quant-icon" 
                src="@/assets/header/vector.png" 
                alt="hot"
              />
            </span>
            <span @click="noTips" v-else>
              {{ item.label }}
            </span>
            <template v-if="item.children">
              <ul class="header-children-container">
                <li v-for="list in item.children" :key="list.path">
                  <router-link
                    :to="'/' + $route.params.lang + '/' + list.path"
                    v-if="list.isOpen != false"
                  >
                    <img
                      :src="getIconPath(list.icon)"
                      alt=""
                    />
                    <div class="title">{{ list.label }}
                      <img class="suffix-icon" :src="list.suffixIcon" v-if="!!list.suffixIcon" alt="">
                    </div>
                    <p v-if="list.intro">{{ list.intro }}</p>
                  </router-link>
                  <a href="javascript:;" @click="noTips(list)" v-else>
                    <!-- <img
                      :src="getIconPath(list.icon)"
                      alt=""
                    /> -->
                    <i :class="`iconfont-new icon-${list.iconfont}`"></i>
                    <div class="title">{{ list.label }}
                      <img class="suffix-icon" :src="list.suffixIcon" v-if="!!list.suffixIcon" alt="">
                    </div>
                    <!-- <p>{{ list.intro }}</p> -->
                  </a>
                </li>
              </ul>
            </template>
          </div>
          <!-- <a class="blank-link" @click.stop="tocopyTrading()">{{
            $t("copyTrading.followSettionDialog.t22")
          }}
          </a> -->
          <!-- <a class="blank-link" @click.stop="toFinance()">{{
            $t("finance.t44")
          }}</a> -->
        </div>
        <div class="right-content">
          <div class="user-nav" v-if="hasLogin">
            <div
              class="a asset-link"
              :class="{ active: $route.path.indexOf('userasset') != -1 }"
              @click="toLink('userassetV2')"
            >
              {{ $t("head.t5") }}
              <img class="menu-down" src="@/assets/userasset/down.svg" />
              <div class="user-assets-list">
                <div class="asset-title">{{ $t("userasset.t40") }}</div>
                <div class="asset-count">
                  {{ coinAmount | formatNumber }}
                  <span class="asset-unit">{{ coinName }}</span>
                </div>
                <div class="icon-inline">
                  <div class="icon-item" @click.stop="toLink('charge2')">
                    <!-- <img src="@/assets/Refactor/header/Topupbalance.svg" alt="" /> -->
                    <i class="iconfont-new icon-database-search1"></i>
                    <div class="item-text">
                      {{ $t("finance.t9") }}
                    </div>
                  </div>
                  <div
                    class="icon-item icon-item-mid"
                    @click.stop="toLink('withdrawal2')"
                  >
                    <!-- <img src="@/assets/Refactor/header/Withdrawcoins.svg" alt="" /> -->
                    <i class="iconfont-new icon-database-search-11"></i>
                    <div class="item-text">
                      {{ $t("finance.t10") }}
                    </div>
                  </div>
                  <div
                    class="icon-item icon-item-end "
                    @click.stop="toLink('userassetV2', 'transfer')"
                  >
                    <!-- <img src="@/assets/Refactor/header/Transfer-icon.svg" alt="" /> -->
                    <i class="iconfont-new icon-data-switching1"></i>
                    <div class="item-text">
                      {{ $t("ofclient.t39") }}
                    </div>
                  </div>
                </div>
                <div class="menus-content">
                  <div class="my-account">
                    {{ $t("information.t46") }}
                  </div>
                  <div class="account-list">
                    <ul>
                      <li
                        v-for="item in filteredMenu"
                        :key="item.id"
                        @click.stop="toNewPage(item.link)"
                      >
                        <!-- <img
                          class="icons"
                          :src="require(`@/assets/header/${item.icon}`)"
                        /> -->
                        <i :class="`iconfont-new icon-${item.iconfont}`"></i>
                        {{ item.name }}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <a class="a user-link" @click.stop="toUserPage('accountCenter')">
              <!-- <i class="iconfont icon-user_1" /> /account/index -->
              <div
                class="user-icon-flex"
                @click.stop="toUserPage('accountInformation')"
              >
                <i class="iconfont-new icon-a-Group4"></i>
              </div>
              <div class="user-avatar-list">
                <div class="top-user">
                  <div class="user-right" v-if="language === 'ar-ae'">
                    <span class="iconfont icon-arrow-right-bold"></span>
                  </div>
                  <div class="user-left" :style="{ 'padding-right': language === 'ar-ae' ? '0' : '16px' }">
                    <div class="user-text">
                      {{ userInfo.nickname | filName }}
                    </div>
                    <!-- <img src="@/assets/imgs/icon_012.png" alt="" /> -->
                  </div>
                  <div class="user-right" v-if="language !== 'ar-ae'">
                    <span class="iconfont icon-arrow-right-bold"></span>
                  </div>
                </div>
                <!-- <div class="user-btn-list">
                  <div
                    class="btn-li"
                    @click.stop="toUserPage('accountSetting')"
                  >
                    <div class="icon three"></div>
                    <div class="li-text">{{ $t("head.t14") }}</div>
                  </div>
                </div> -->
                <div class="user-btn-list">
                  <div class="btn-li" @click.stop="toUserPage('accountInvite')">
                    <i class="iconfont-new icon-gift"></i>
                    <div class="li-text">{{ $t("invite.inviteFriend") }}</div>
                  </div>
                  <div class="btn-li" @click.stop="toUserPage('accountCenter')">
                    <i class="iconfont-new icon-Security"></i>
                    <div class="li-text">{{ $t("head.t12") }}</div>
                  </div>

                  <div
                    class="btn-li"
                    @click.stop="toUserPage('accountInformation')"
                  >
                    <i class="iconfont-new icon-id-card"></i>
                    <div class="li-text">{{ $t("head.t13") }}</div>
                  </div>

                  <div
                    class="btn-li"
                    @click.stop="toUserPage('accountSetting')"
                  >
                    <i class="iconfont-new icon-Setting"></i>
                    <div class="li-text">{{ $t("head.t14") }}</div>
                  </div>
                </div>
                <div class="bottom-user" @click="handleLogout">
                  <i class="iconfont-new icon-a-LogOut"></i>
                  <div class="li-text">{{ $t("head.t15") }}</div>
                </div>
              </div>
            </a>

            <!-- 下载弹窗 -->
            <download-popover />

            <!-- 消息铃铛 -->
            <div class="msg-a" @click.stop="isShowMsgPop = !isShowMsgPop" style="display: none;">
              <div class="msg-box">
                <div
                  class="notread_dian"
                  :class="isAllReadFlag ? 'red' : ''"
                ></div>
                <i class="iconfont-new icon-bell"></i>
              </div>
              <!-- <div class="num-icon" v-if="newOrderNum">{{ newOrderNum }}</div> -->
              <div
                class="po_list_block"
                :class="isShowMsgPop ? 'show' : ''"
                @click.stop
              >
                <div class="list_tit_row">
                  <div class="tit">
                    <!-- <img src="@/assets/imgs/header/msg2.png" alt="" /> -->
                    <div>{{ $t("msgList.t5") }}</div>
                  </div>

                  <div class="right_check" @click.stop="toMsgList()">
                    {{ $t("msgList.t6") }}
                  </div>
                </div>

                <div class="msg_list">
                  <div
                    class="li"
                    v-for="(item, index) in msgList"
                    :key="index"
                    @click.stop="toMsgDetail(item)"
                  >
                    <div class="msg-tit">
                      <div
                        class="dian"
                        :class="item.readFlag ? '' : 'red'"
                      ></div>
                      <span class="tit-text">
                        {{ item.title }}
                      </span>
                    </div>

                    <div class="msg-desc-row" v-html="item.content"></div>

                    <div class="msg-time">{{ item.time | globalFiltime }}</div>
                  </div>
                </div>
                <div class="list_more_row" v-if="!msgList.length">
                  <img
                      class="icons"
                      src="@/assets/header/Paper.svg" 
                        />
                  {{ $t("head.t18") }}
                </div>
              </div>
            </div>
          </div>
          <div class="login-register-wrap" v-else>
            <router-link class="a" :to="'/' + $route.params.lang + '/login'"
              ><button>{{ $t("head.t7") }}</button></router-link
            >
            <router-link class="a" :to="'/' + $route.params.lang + '/register'"
              ><button class="active">{{ $t("head.t8") }}</button></router-link
            >
            <download-popover />
          </div>
          <!-- 下载弹窗 -->

          <!-- <span class="divider" v-if="!hasLogin"></span> -->
          <!-- <div class="download-tip">
            <a class="download-txt" href="#">
              <div class="icon"></div> -->
              <!-- {{ $t("head.t9") }} -->
            <!-- </a>
            <div class="tip-wrap">
              <div class="desc-wrap">
                <p><img src="@/assets/header/Mobile.svg"></img>  {{ $t("head.t10") }} APP</p>
                <div class="qrcode-wrap">
                  <vue-qr
                    text="https://www.BTDUex.com/download"
                    :margin="0"
                  ></vue-qr> -->
                  <!-- <img src="/assets/imgs/download/qrcode.png" alt="" /> -->
                <!-- </div>
              </div>
            </div>
          </div> -->
    
          <el-dropdown @command="changeLanguage" :hide-on-click="false">
            <span class="lang-opts">
              <i class="iconfont-new icon-language"></i>
            </span>
            <el-dropdown-menu slot="dropdown" class="language-dropdown">
              <span class="dropdown-title">{{ $t('pageContent.globalHeader.language') }}</span>
              <!-- <el-dropdown-item disabled class="dropdown-title">
                {{$t('pageContent.globalHeader.language')}}
                </el-dropdown-item> -->
               <el-dropdown-item
                :command="item"
                v-for="(item, index) in languageList"
                :key="index"
                :class="curLang == item.name ? 'active' : ''"
              >
                <div class="lang-item">
                  <!-- <img class="lang-img" :src="item.url" alt="" /> -->
                  <span>{{ item.name }}</span>
                </div>
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
          <ThemeSwicth></ThemeSwicth>
        </div>
      </div>
      <div class="container" v-else>
        <div class="left-content">
          <a href="/"
            ><img
              class="logo"
              src="@/assets/Refactor/header/logo.svg"
              alt=""
              v-if="!isOpen && (isHome || isTradingCompetition)"/><img
              class="logo"
              src="@/assets/Refactor/header/logo.svg"
              alt=""
              v-else
          /></a>
        </div>
        <div class="right-content">
          <!-- <div class="login-register-wrap" v-if="!isOpen">
            <router-link
              class="a"
              :to="'/' + $route.params.lang + '/register'"
              v-if="!hasLogin"
              ><button class="active">{{ $t("head.t8") }}</button></router-link
            >
          </div> -->
          <div class="right-menu-btn">
            <div
              :class="['hamburger', isOpen ? 'is-active' : '']"
              id="hamburger-1"
              @click="toggleOpen"
            >
              <span class="line"></span>
              <span class="line"></span>
              <span class="line"></span>
            </div>
          </div>
        </div>
        <div :class="['right-menu', isOpen ? 'is-active' : '']">
          <div class="right-menu-contaner">
            <!-- <router-link
              class="loginReg"
              :to="'/' + $route.params.lang + '/login'"
              v-if="!hasLogin"
              ><button>{{ $t("head.t7") }}</button></router-link
            >
            <router-link
              class="loginReg"
              :to="'/' + $route.params.lang + '/register'"
              v-if="!hasLogin"
              ><button class="active">{{ $t("head.t8") }}</button></router-link
            > -->
            <div class="right-menu-nav">
              <!-- <div
                v-for="(item, idx) in links"
                :key="idx"
                :class="[
                  'menuview',
                  {
                    more: item.children && item.children.length > 0,
                    active: item.regExp.test($route.path),
                    childrenActive: activePath == item.path
                  }
                ]"
              >
                <span
                  v-if="item.children && item.children.length > 0"
                  @click="openChildren(item.path, activePath)"
                >
                  {{ item.label }}
                  <i class="el-icon-arrow-down"></i>
                </span>
                <router-link
                  :to="$route.params.lang + item.path"
                  v-else-if="item.isOpen != false"
                >
                  {{ item.label }}
                  <img 
                    v-if="item.name === 'AiQuant'" 
                    class="ai-quant-icon mobile" 
                    src="@/assets/aiQuant/ai-quant-fire.svg" 
                    alt="hot"
                  />
                </router-link>
                <span v-else @click="noTips">
                  {{ item.label }}
                  <img 
                    v-if="item.name === 'AiQuant'" 
                    class="ai-quant-icon mobile" 
                    src="@/assets/aiQuant/ai-quant-fire.svg" 
                    alt="hot"
                  />
                </span>
                <template v-if="item.children">
                  <ul>
                    <li v-for="list in item.children" :key="list.path">
                      <router-link
                        :to="'/' + $route.params.lang + list.path"
                        v-if="list.isOpen != false"
                        >{{ list.label }}</router-link
                      >
                      <a href="javascript:;" @click="noTips" v-else>{{
                        list.label
                      }}</a>
                    </li>
                  </ul>
                </template>
              </div> -->
              <div
                :class="[
                  'menuview',
                  {
                    childrenActive: activePath == 'language'
                  }
                ]"
              >
                <span @click="openChildren('language', activePath)">
                  {{ $t("head.language") }}
                  <font>{{ curLang }}</font
                  ><i class="el-icon-arrow-down"></i>
                </span>
                <ul>
                  <li
                    v-for="langItem in languageList"
                    :key="langItem.name"
                    @click.stop="changeLanguage(langItem)"
                  >
                    {{ langItem.name }}
                  </li>
                </ul>
              </div>
              <div class="menuview">
                <router-link :to="'/' + $route.params.lang + '/download'">
                  <span>
                    {{ $t("head.t9") }} App
                    <i class="el-icon-arrow-right"></i>
                  </span>
                </router-link>
              </div>
              <div class="menuview" @click.stop="loginOut()" v-if="hasLogin">
                <a>{{ $t("head.t15") }}</a>
              </div>
            </div>
            <!-- div.language -->
          </div>
        </div>
      </div>
    </header>
    <!-- 信用卡tab切换 -->
    <!-- <cardBuyCoinsBar v-if="$route.path.indexOf('cardbuycoins') != -1"/> -->
    <!-- tab切换栏 -->
    <quickTradeBar v-if="$route.path.indexOf('currency') != -1" />
    <!-- 划转弹窗 -->
    <transferDialog :visible="transferVisible" @close="transferVisible = false" append-to-body />
    
    <!-- 自定义客服图标 -->
    <div 
      v-if="shouldShowWidget" 
      class="custom-service-icon" 
      @click="openCustomerService"
      title="客服支持"
    >
      <img src="@/assets/Refactor/home/customerService.svg" alt="客服" class="service-icon" />
    </div>
  </div>
</template>

<script>
import { downUrl } from "@/urlConfig.js";
import vueQr from "vue-qr";
import myUtils from "@/lib/utils/myutils.js";
import { mapGetters } from "vuex";
import transferDialog from "@/components/dialog/transfer";

export default {
  name: "BHeader",
  inject: ["reload"],
  props: {
    customClass: String,
    isLightTmeme: {
      type: Boolean,
      default: false
    }
  },
  components: {
    vueQr,
    transferDialog,
    downloadPopover: () => {
      return import("@/components/downloadPopover/index.vue");
    }, 
    quickTradeBar: () => {
      return import("@/components/currency/quickTradeBar.vue");
    },
    cardBuyCoinsBar: () => {
      return import("@/components/cardBuyCoins/cardBuyCoinsBar.vue");
    },
    ThemeSwicth: () => {
      return import("@/components/ThemeSwitch/index.vue");
    },
  },
  data() {
    return {
      activePath: undefined,
      isOpen: false,
      scrollTop: 0,
      isShowMsgPop: false,
      isAllReadFlag: false, //是否站内信所有已读/true==有红点
      downUrl: downUrl,
      curLang: "", //English
      showUserTip: false,
      showDownloadTip: false,
      languageList: [],
      msgList: [
        {
          id: 1,
          title: "系统维护通知",
          content: "为了提升用户体验，系统将在今晚22:00-24:00进行维护升级，期间可能影响正常使用。",
          time: "2024-01-20 14:30:00",
          readFlag: false
        },
        {
          id: 2,
          title: "新功能上线",
          content: "新增AI量化跟单功能已正式上线，欢迎体验！",
          time: "2024-01-19 10:15:00",
          readFlag: true
        },
        {
          id: 3,
          title: "安全提醒",
          content: "请注意保护您的账户安全，不要向任何人透露您的密码和验证码。",
          time: "2024-01-18 16:45:00",
          readFlag: false
        },
        {
          id: 4,
          title: "交易手续费优惠",
          content: "现货交易手续费限时优惠活动开始，最低可享0.05%手续费！",
          time: "2024-01-17 09:20:00",
          readFlag: true
        },
        {
          id: 5,
          title: "节日祝福",
          content: "祝您新年快乐，投资顺利！感谢您对我们平台的支持。",
          time: "2024-01-15 12:00:00",
          readFlag: false
        }
      ],
      lang: localStorage.getItem("language"),
      coinAmount: 0,
      coinName: "USDT",
      fiatAmount: 0,
      zendeskTimer: null, // Zendesk 延时器
      menu: [
        {
          id: 0,
          name: this.$t("future.zhanghuzonglan"),
          icon: "Account.svg",
          iconfont: 'gift',
          link: "/userasset/v2?menu=2"
        },
        {
          id: 1,
          name: this.$t("userasset.t21"),
          icon: "Wallet.svg",
          iconfont: 'Security',
          link: "/userasset/v2?menu=0"
        },
        {
          id: 2,
          name: this.$t("userasset.t22"),
          icon: "Legaltender.svg",
          iconfont: 'id-card',
          link: "/userasset/v2?menu=1"
        },
        {
          id: 6,
          name:  this.$t("pageContent.aiCopyAccount"),//this.$t("userasset.t43"),
          icon: "wealthmanagement.svg",
          iconfont: 'Setting',
          link: "/userasset/v2?menu=6"
        },
        {
          id: 3,
          name: this.$t("userasset.t5"),
          icon: "record.svg",
          iconfont: 'a-LogOut',
          link: "/userasset/v2?menu=3"
        }
      ],
      links: [
        {
          label: this.$t("head.nav.maibi"),
          path: "",
          name: "maibi",
          flag: "maibi",
          isOpen: true,
          children: [],
          regExp: /^\/currency|\/buyOther|\/cardbuycoins|\/bankTransfer|\/quickBuy(\/?)$/gi
        },
        {
          label: this.$t("head.nav.hangqing"),
          path: "/market",
          name: "market",
          isOpen: true,
          regExp: /^\/market(\/?)$/gi
        },
        {
          label: this.$t("head.nav.xianhuojiaoyi"),
          path: "/spots/" + (localStorage.getItem("historySpotCoinInfo") || "BTCUSDT"),
          name: "spots",
          isOpen: true,
          regExp: /^\/spots(\/?)$/gi
        },
        {
          label: this.$t("head.nav.heyuejiaoyi"),
          path: "/futures/" + (localStorage.getItem("historyFuturesCoinInfo") || "BTCUSDT"),
          name: "futures",
          isOpen: true,
          regExp: /^\/futures(\/?)$/gi
        },
        {
          label: this.$t("home.registerNav"),
          path: "",
          name: "Register",
          isOpen: false,
          regExp: /^\/Register(\/?)$/gi
        },
        {
          label: this.$t("quant.t1"),
          path: "/ai-quant",
          name: "AiQuant",
          isOpen: true,
          regExp: /^\/AiQuant(\/?)$/gi
        },
      ],
      logoUrl: '',
      transferVisible: false
    };
  },
  computed: {
    ...mapGetters(["userInfo", "hasLogin", "androidUrl", "deviceWidth", "theme", "financeAccountVisible", "language", "registerConfig"]),
    isHome() {
      return this.$route.path === "/" + this.$route.params.lang;
    },
    isSecurity() {
      return this.$route.path === "/" + this.$route.params.lang + "/security";
    },
    isTradingCompetition() {
      return this.$route.path.includes("/trading-competition");
    },
    isMsgChange() {
      return this.$store.state.user.msgStatus;
    },
    shouldShowWidget() {
      const isMobile = this.$device.mobile;
      const isWideScreen = this.deviceWidth > 768;
      const isHomePage = this.isHome;
      const shouldShow = !isMobile && isWideScreen && isHomePage;
      
      return shouldShow;
    },
    navList() {
      return this.links.filter(item => {
        if (item.name === 'AiQuant' && !this.financeAccountVisible) {
          return false;
        }
        if (item.name === 'Register' && !this.registerConfig.newUserRegisterWindowsSwitch) {
          return false;
        }
        return true;
      });
    },
    // 过滤后的菜单选项
    filteredMenu() {
      return this.menu.filter(item => {
        // 如果是AI复制账户(id: 6)且理财账户不可见，则过滤掉
        if (item.id === 6 && !this.financeAccountVisible) {
          return false;
        }
        return true;
      });
    },
  },
  watch: {
    theme: {
      handler(val) {
        if (val === 'dark') {
          this.logoUrl = require('@/assets/Refactor/header/logo.svg');
        } else {
          this.logoUrl = require('@/assets/Refactor/header/logo-default.svg');
        }
      },
      immediate: true
    },
    hasLogin(value) { 
      if (value) {
        this.getNoticeList();
        this.getreadFlag();
      }
    },
    isMsgChange(value) {
      if (value && this.hasLogin) {
        this.getNoticeList();
        this.getreadFlag();
      }
    },
    shouldShowWidget: {
      immediate: true,
      handler(newVal, oldVal) {
        // 防止重复触发
        if (newVal === oldVal) return;
        
        // 清除之前的延时器
        if (this.zendeskTimer) {
          clearTimeout(this.zendeskTimer);
        }
        
        // 简化处理，减少频繁调用
        this.zendeskTimer = setTimeout(() => {
          this.toggleWidget(newVal);
        }, 2000); // 增加延迟，减少频繁调用
      }
    }
  },
  created() {
    this.getFinanceAccountConfig();
    this.getLanguage();
    // 站内信列表
    let localUser = localStorage.getItem("userInfo") || JSON.stringify({});
    localUser = JSON.parse(localUser);
    this.initFeatures();
    if (localUser.id) {
      this.getNoticeList();
      // 所有站内信是否已读红点
      this.getreadFlag();
    }
  },

  mounted() {
    if (this.hasLogin) {
      this.getAssets();
    }
    // 站内信弹窗外点击关闭
    document.addEventListener("click", () => {
      this.isShowMsgPop = false;
    });

    window.addEventListener("scroll", this.windowScroll);
    window.onresize = () => {
      this.$store.commit(
        "app/SET_DEVICE_WIDTH",
        document.documentElement.clientWidth
      );
    };
    // 简化 Zendesk 初始化，只在真正需要时初始化
    if (this.shouldShowWidget) {
      setTimeout(() => {
        if (typeof zE !== 'undefined') {
          const zendeskLangMap = {
            'zh-tw': 'zh-tw', 'pt-pt': 'pt', 'pt-br': 'pt-br', 'en-au': 'en',
            'fr-fr': 'fr', 'it-it': 'it', 'de-de': 'de', 'es-mx': 'es',
            'en-gb': 'en', 'es-es': 'es', 'ja-jp': 'ja'
          };
          let lang = (localStorage.getItem('language') || 'en-gb').toLowerCase().replace(/_/g, '-');
          let zendeskLang = zendeskLangMap[lang] || 'en';
          
          zE('messenger:set', 'locale', zendeskLang);
          zE('messenger', 'show');
        }
      }, 3000); // 延长初始化时间，减少频繁调用
    }
  },
  // beforeDestroy() {
  //   window.removeEventListener('scroll', this.windowScroll)
  // },
  methods: {
    // 获取理财账户显示配置
    async getFinanceAccountConfig() {
      try {
        await this.$store.dispatch('app/getFinanceAccountControl');
      } catch (error) {
        console.error('获取理财账户配置失败:', error);
        // 接口调用失败时不影响正常功能，使用默认配置
      }
    },
    getIconPath(iconName) {
      // 动态获取图标路径，优先使用svg，如果不存在则使用png
      try {
        return require(`@/assets/header/${iconName}.svg`);
      } catch (e) {
        try {
          return require(`@/assets/header/${iconName}.png`);
        } catch (e2) {
          // 如果都不存在，返回默认图标或者空
          return '';
        }
      }
    },
    goPath(path) {
      let _that = this;
      if(path === 'maibi') return;
      setTimeout(() => {
        _that.$router.push({
          name: path,
          params: {
            lang: _that.$route.params.lang,
            symbol: localStorage.getItem("historySpotCoinInfo") || "BTCUSDT"
          }
        });
      }, 1);
    },
    noTips(item) {
      // if (item.path == "/buyOther") {
      //   this.$router.push({
      //     name: "buyOther"
      //   });
      //   // this.$notify({
      //   //   title: this.$t("tips.warning"),
      //   //   message: this.$t("tips.buyErrorTip"),
      //   //   type: "warning"
      //   // });
      // } else {
      //   this.$message.warning(this.$t("head.t21"));
      // }
      if (item.path) {
        this.$router.push({
          path: `/${this.language}${item.path}`
        });
      } else {
        const { newUserRegisterWindowsUrl } = this.registerConfig
        if (newUserRegisterWindowsUrl) {
          window.open(newUserRegisterWindowsUrl)
        }
      }
    },
    openChildren(url, path) {
      if (path) {
        if (path != url) {
          this.activePath = undefined;
          this.activePath = url;
        } else {
          this.activePath = undefined;
        }
      } else {
        this.activePath = url;
      }
    },
    toggleOpen: function () {
      this.isOpen = !this.isOpen;
      if (this.isOpen) {
        var box = function (e) {
          passive: false;
        };
        document.body.style.overflow = "hidden";
        document.addEventListener("touchmove", box, false);
      } else {
        var box = function (e) {
          passive: false;
        };
        document.body.style.overflow = ""; //出现滚动条
        document.removeEventListener("touchmove", box, false);
      }
    },
    windowScroll() {
      this.scrollTop =
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop;
    },
    // 获取资产纵览
    getAssets() {
      // 获取总资产
      var that = this;
      var sendParams = {};
      sendParams.fiat = this.gloablCurShowFiat.name.toUpperCase();
      sendParams.coin = "USDT";
      that.$Server.post("/ucenter/web/asset/balance", sendParams).then(res => {
        if (res.data.code == 0) {
          const resData = res && res.data && res.data.data ? res.data.data : {};
          this.coinAmount = (Number(resData.balance) || 0).toFixed(2);
          this.coinName = resData.coinName;
          this.fiatAmount = resData.fiatBalance;
        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    // 站内信列表
    getNoticeList() {
      var that = this;
      var send = {
        pageNo: 1,
        pageSize: 5
      };
      that.$Server.post("/ucenter/web/notice/list", send).then(res => {
        if (res.data.code == 0) {
          var resData = res && res.data && res.data.data ? res.data.data : {};
          that.msgList = resData.content;
        } else {
          that.$router.push({
            name: "login"
          });
          that.$message.error(res.data.message);
        }
      });
    },

    getreadFlag() {
      var that = this;
      that.$Server.post("/ucenter/web/notice/readFlag").then(res => {
        if (res.data.code == 0) {
          var resData =
            res && res.data && res.data.data ? res.data.data : false;
          that.isAllReadFlag = resData;
        } else {
          that.$message.error(res.data.message);
        }
      });
    },

    // 商户后台
    toBusinessPage() {
      if (this.gloablUserInfo && this.gloablUserInfo.memberLevel == 3) {
        this.$router.push({
          path: "/businessmanage",
          params: {
            lang: this.$route.params.lang
          }
        });
      } else {
        // 非商户查询申请状态,在跳转对应页面
        this.queryStatus();
      }
    },
    queryStatus() {
      var that = this;
      that.$Server
        .post("/ucenter/web/approve/certified/business/status")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            // 申请状态不为0,说明已申请
            if (resData.certifiedBusinessStatus) {
              localStorage.setItem("applyStatus", JSON.stringify(resData));
              that.$router.push({
                path: "/applyformdata",
                query: { type: resData },
                params: {
                  lang: that.$route.params.lang
                }
              });
            } else {
              that.$router.push({
                path: "/applybusiness",
                params: {
                  lang: that.$route.params.lang
                }
              });
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          //   that.$message.error(that.$t("http.t1"));
        });
    },

    // 页面loading效果
    // pageLoading() {
    //   const loading = this.$loading({
    //     lock: true,
    //     text: "Loading",
    //     spinner: "el-icon-loading",
    //     background: "rgba(255, 255, 255, 0.7)",
    //   });
    //   setTimeout(() => {
    //     loading.close();
    //   }, 2000);
    // },
    // 语言切换
    changeLanguage(item) {
      var that = this;
      // this.pageLoading();

      let lang = item.language == "fa-ir" ? "fa" : item.language;
      //  if(lang == 'fa') return false;
      that.curLang = item.name;
      //修改全局语言状态
      this.$i18n.locale = lang;
      localStorage.setItem("language", lang);
      this.$store.dispatch("app/setLanguage", lang);
      this.$router.push({ params: { lang: lang }, query: this.$route.query });
      this.reload();
      let htmlDom = document.getElementsByTagName("html")[0];
      if (htmlDom) {
        htmlDom.setAttribute("lang", lang);
        if (lang == "fa" || lang == "ar-ae") {
          htmlDom.setAttribute("dir", "rtl");
        } else {
          htmlDom.setAttribute("dir", "ltl");
        }
      }
    },
    tocopyTrading() {
      this.$router.push({
        name: "copy-trading"
      });
    },
    toFinance() {
      this.$router.push({
        name: "financialManagement"
      });
    },
    toTradingCompetition() {
      this.$router.push({
        name: "TradingCompetition"
      });
    },
    //获取语言列表
    getLanguage() {
      var that = this;
      that.$Server
        // .post("/ucenter/web/setting/language")
        .post("/ucenter/web/setting/v2/language")
        .then(res => {
          if (res.data.code == 0) {
            // var resData =
            //   res && res.data && res.data.data && res.data.data.language
            //     ? res.data.data.language
            //     : [];
            var resData =
              res && res.data && res.data.data && res.data.data
                ? res.data.data
                : [];
            if (resData.length > 0) {
              resData.forEach(ele => {
                ele.language = ele.language.replace("_", "-");
              });
            }
            that.languageList = resData;
            // var theLang = localStorage.getItem("language") || "zh-cn";
            var theLang = localStorage.getItem("language") || "en-gb";
            that.lang = theLang;
            resData.forEach(ele => {
              let eVal = ele.language == "fa-ir" ? "fa" : ele.language;
              if (eVal == theLang) {
                that.curLang = ele.name;
              }
            });
          } else {
            that.languageList = [
              { name: "Deutschland", value: "de-de" },
              { name: "Australia", value: "en-ua" },
              { name: "English", value: "en-gb" },
              { name: "España", value: "es-es" },
              { name: "México", value: "es-mx" },
              { name: "France", value: "fr-fr" },
              { name: "Italia", value: "it-it" },
              { name: "日本語", value: "ja-jp" },
              { name: "Portugal", value: "pt-pt" },
              { name: "Brasil", value: "pt-br" },
              { name: "简体中文", value: "zh-cn" },
              { name: "繁体中文", value: "zh-tw" },
              { name: "العربية", value: "ar-ae" }
            ];
            // var theLang = localStorage.getItem("language") || "zh-cn";
            var theLang = localStorage.getItem("language") || "zh-tw";
            that.languageList.forEach(ele => {
              let eVal = ele.value == "fa-ir" ? "fa" : ele.value;
              if (eVal == theLang) {
                that.curLang = ele.name;
              }
            });
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    },
    toUserPage(value) {
      this.isShowMsgPop = false;
      let _that = this;
      setTimeout(() => {
        _that.$router.push({
          name: value
        });
      }, 1);
    },
    toLink(value, type) {
      if (type && type === 'transfer') {
        this.transferVisible = true
      } else if (value) {
        let _that = this;
        setTimeout(() => {
          _that.$router.push({
            name: value
          });
        }, 1);
      }
    },
    toNewPage(value) {
      if (value) {
        window.location.href = "/" + this.$route.params.lang + value;
      }
    },
    // 站内信详情按钮
    toMsgDetail(item) {
      this.msgList.forEach(ele => {
        if (ele.id == item.id) {
          ele.readFlag = true;
        }
      });
      this.isShowMsgPop = false;
      let _that = this;
      setTimeout(() => {
        _that.$router.push({ name: "msglist", query: { id: item.id } });
      }, 1);
    },
    toMsgList() {
      this.isShowMsgPop = false;
      let _that = this;
      setTimeout(() => {
        _that.$router.push({ name: "msglist" });
      }, 1);
    },

    handleLogout: myUtils.throttle(function () {
      this.loginOut();
    }),
    // handleLogout() {
    //   this.loginOut();
    // },
    toOrder() {
      this.isShowMsgPop = false;
      let _that = this;
      setTimeout(() => {
        _that.$router.push({
          path: "/order/index",
          params: {
            lang: _that.$route.params.lang
          }
        });
      }, 1);
      // }
    },
    // 退出登录接口
    loginOut() {
      var that = this;

      // localStorage.removeItem("userim"); // 清除im

      // that.$store.commit("user/setUserInfo", {});
      // that.$store.commit("user/saveWillLoginImId", "");
      // localStorage.removeItem("userInfo");
      // that.$router.push({ path: "/login" });
      // that.$message({
      //   message: that.$t("head.t11"),
      //   type: "success"
      // });
      if (this.$store.state.user.imSocketStatus) {
        window.RBChatMainUI.doLogout(); //登出im
      }

      that.$Server
        .post("/ucenter/web/logout1")
        .then(res => {
          if (res.data.code == 0) {
            localStorage.removeItem("userim"); // 清除im

            that.$store.commit("user/setUserInfo", {});
            that.$store.commit("user/saveWillLoginImId", "");
            localStorage.removeItem("userInfo");
            that.$message({
              message: that.$t("head.t11"),
              type: "success"
            });
            setTimeout(() => {
              // that.$router.push({ name: "login" });
              window.location.href = "/login";
            }, 1);
            // that.$message({
            //   message: that.$t("head.t11"),
            //   type: "success",
            // });
          } else {
            that.$message.error(res.data.message);
          }

          // localStorage.removeItem("userim"); // 清除im

          // that.$store.commit("user/setUserInfo", {});
          // localStorage.removeItem("userInfo");
          // that.$router.push({ path: "/login" });
          // if(this.$store.state.user.imSocketStatus){
          //   window.RBChatMainUI.doLogout(); //登出im
          // }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    initFeatures() {
      this.$Server.get("/otc/web/settings/features").then(res => {
        if (res.data.code == 0) {
          let features = res.data.data.list || [];
          let featureCodes = features.map(item => item.code);

          this.links.forEach(link => {
            if (link.flag == "maibi") {
              if (featureCodes.includes("C2C_EXCHANGE")) {
                link.children.push({
                  label: this.$t("head.nav.c2c.label"),
                  // path: "/currency/quicktrade",
                  path: "/currency/freetrade",
                  intro: this.$t("head.nav.c2c.intro"),
                  icon: "person-icon",
                  isOpen: false
                });
              }
              if (featureCodes.includes("TRIPARTITE_BUY_COIN")) {
                link.children.push({
                  label: this.$t("head.nav.sanfangmaibi.label"),
                  path: "/buyOther",
                  // intro: "Moonpay",
                  intro: "",
                  icon: "thirdparty",
                  iconfont: 'bank',
                  isOpen: false
                });
              }
              if (featureCodes.includes("BANK_TRANSFER")) {
                link.children.push({
                  label: this.$t("head.nav.yinhangkazhuanzhang.label"),
                  path: "/bankTransfer",
                  intro: this.$t("head.nav.yinhangkazhuanzhang.intro"),
                  icon: "bank",
                  iconfont: 'credit-card',
                  isOpen: false
                });
              }
              if (featureCodes.includes("BANK_CARD")) {
                link.children.push({
                  label: this.$t("head.nav.xinyongkajiejika.label"),
                  path: "/cardbuycoins/buyCoins",
                  intro: this.$t("head.nav.xinyongkajiejika.intro"),
                  icon: "third-party",
                  isOpen: false
                });
              }
              if (featureCodes.includes("QUICK_BUY_CODE")) {
                link.children.push({
                  label: this.$t("head.nav.kuaijiemaibi.label"),
                  path: "/quickBuy",
                  intro: this.$t("head.nav.xinyongkajiejika.intro"),
                  icon: "quick",
                  iconfont: 'invoice',
                  isOpen: false
                });
              }
            }
          });
        }
      });
    },
    toggleWidget(show) {
      try {
        if (typeof zE === 'undefined') {
          return;
        }
        
        if (show) {
          const zendeskLangMap = {
            'zh-tw': 'zh-tw', 'pt-pt': 'pt', 'pt-br': 'pt-br', 'en-au': 'en',
            'fr-fr': 'fr', 'it-it': 'it', 'de-de': 'de', 'es-mx': 'es',
            'en-gb': 'en', 'es-es': 'es', 'ja-jp': 'ja'
          };
          
          let lang = (localStorage.getItem('language') || 'en-gb').toLowerCase().replace(/_/g, '-');
          let zendeskLang = zendeskLangMap[lang] || 'en';
          
          zE('messenger:set', 'locale', zendeskLang);
          zE('messenger', 'show');
        } else {
          zE('messenger', 'hide');
        }
        
      } catch (error) {
        // 静默处理错误，避免控制台噪音
      }
    },
    // 接口多时区客服
    openLinkServiceInquiry() {
      var that = this;
      that.$Server.post("/ucenter/web/customer/service/inquiry").then(res => {
        if (res.data.code == 0) {
          const resData = res && res.data && res.data.data ? res.data.data : {};
          window.open(resData.link, '_blank');
        }
      });
    },
    // 打开客服
    openCustomerService() {
      try {
        if (typeof zE !== 'undefined') {
          const zendeskLangMap = {
            'zh-tw': 'zh-tw', 'pt-pt': 'pt', 'pt-br': 'pt-br', 'en-au': 'en',
            'fr-fr': 'fr', 'it-it': 'it', 'de-de': 'de', 'es-mx': 'es',
            'en-gb': 'en', 'es-es': 'es', 'ja-jp': 'ja'
          };
          let lang = (localStorage.getItem('language') || 'en-gb').toLowerCase().replace(/_/g, '-');
          let zendeskLang = zendeskLangMap[lang] || 'en';
          
          zE('messenger:set', 'locale', zendeskLang);
          zE('messenger', 'show');
          zE('messenger', 'open');
          
          // 确保关闭按钮自定义能够正常工作
          setTimeout(() => this.customizeCloseButton(), 500);
          setTimeout(() => this.customizeCloseButton(), 1500);
          setTimeout(() => this.customizeCloseButton(), 3000);
        }
      } catch (error) {
        // 静默处理错误
      }
    },
    
    // 自定义关闭按钮图标
    customizeCloseButton() {
      // 立即尝试查找和自定义
      this.findAndCustomizeCloseButton();
      
      // 使用 MutationObserver 监听 DOM 变化
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.type === 'childList') {
            this.findAndCustomizeCloseButton();
          }
        });
      });
      
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
      
      // 多次尝试，确保能找到动态加载的按钮
      setTimeout(() => this.findAndCustomizeCloseButton(), 500);
      setTimeout(() => this.findAndCustomizeCloseButton(), 1000);
      setTimeout(() => this.findAndCustomizeCloseButton(), 2000);
      
      // 8秒后停止观察
      setTimeout(() => {
        observer.disconnect();
      }, 8000);
    },
    
    // 查找并自定义关闭按钮
    findAndCustomizeCloseButton() {
      try {
        // 更广泛的选择器，确保能找到各种可能的 Zendesk 元素
        const selectors = [
          'iframe', // 所有 iframe
          '[class*="zendesk"]',
          '[id*="zendesk"]',
          '[data-testid*="zendesk"]',
          '[class*="messenger"]',
          '[id*="messenger"]',
          '[data-testid*="messenger"]',
          '[class*="zd"]', // Zendesk 通常使用 zd 前缀
          '[id*="zd"]',
          '[data-testid*="zd"]',
          'div[role="dialog"]', // 对话框角色
          'div[role="application"]' // 应用程序角色
        ];
        
        let found = false;
        
        selectors.forEach(selector => {
          const elements = document.querySelectorAll(selector);
          elements.forEach(element => {
            // 检查元素是否与 Zendesk 相关
            const isZendeskRelated = this.isZendeskElement(element);
            
            if (isZendeskRelated) {
              if (element.tagName === 'IFRAME') {
                // 处理 iframe
                this.customizeIframeCloseButton(element);
              } else {
                // 处理直接在页面中的元素
                this.customizeDirectCloseButton(element);
              }
              found = true;
            }
          });
        });
        
        // 如果还是没找到，尝试查找所有可能的关闭按钮
        if (!found) {
          this.findAllCloseButtons();
        }
        
      } catch (error) {
        // 静默处理错误
      }
    },
    
    // 判断元素是否与 Zendesk 相关
    isZendeskElement(element) {
      const text = element.outerHTML.toLowerCase();
      const classNames = element.className.toLowerCase();
      const id = element.id.toLowerCase();
      const title = (element.title || '').toLowerCase();
      const src = (element.src || '').toLowerCase();
      
      // 检查 Zendesk 相关的特征
      return text.includes('zendesk') || 
             text.includes('messenger') ||
             text.includes('web_widget') ||  // Zendesk Web Widget
             text.includes('data-product="web_widget"') ||
             title.includes('傳訊視窗') ||  // 中文的传讯视窗
             title.includes('传讯视窗') ||
             title.includes('messaging') ||
             title.includes('chat') ||
             classNames.includes('zendesk') ||
             classNames.includes('messenger') ||
             classNames.includes('zd-') ||
             id.includes('zendesk') ||
             id.includes('messenger') ||
             id.includes('zd') ||
             src.includes('zendesk') ||
             src.includes('zdassets');
    },
    
    // 直接查找所有可能的关闭按钮
    findAllCloseButtons() {
      const allButtons = document.querySelectorAll('button, [role="button"]');
      
      allButtons.forEach(button => {
        const ariaLabel = (button.getAttribute('aria-label') || '').toLowerCase();
        const title = (button.title || '').toLowerCase();
        const text = button.textContent.toLowerCase();
        const classNames = button.className.toLowerCase();
        
        // 排除 Element UI 对话框按钮
        if (classNames.includes('el-dialog__headerbtn') || 
            classNames.includes('el-')) {
          return;
        }
        
        // 检查是否是 Zendesk 相关的关闭按钮
        const isInZendeskContext = this.isButtonInZendeskContext(button);
        
        // 检查是否是关闭按钮
        if ((ariaLabel.includes('close') || 
            title.includes('close') ||
            text.includes('close') ||
            text.includes('×') ||
            text.includes('✕') ||
            classNames.includes('close') ||
            button.innerHTML.includes('×') ||
            button.innerHTML.includes('✕')) && 
            isInZendeskContext) {
          
          this.applyCustomIcon([button]);
        }
      });
    },
    
    // 检查按钮是否在 Zendesk 上下文中
    isButtonInZendeskContext(button) {
      let parent = button.parentElement;
      let depth = 0;
      
      while (parent && depth < 5) { // 减少检查层数
        const parentHTML = parent.outerHTML.toLowerCase();
        const parentClass = parent.className.toLowerCase();
        const parentId = parent.id.toLowerCase();
        
        if (parentHTML.includes('zendesk') || 
            parentHTML.includes('messenger') ||
            parentClass.includes('zendesk') ||
            parentClass.includes('messenger') ||
            parentId.includes('zendesk') ||
            parentId.includes('messenger')) {
          return true;
        }
        
        parent = parent.parentElement;
        depth++;
      }
      
      // 检查按钮本身的属性
      const buttonHTML = button.outerHTML.toLowerCase();
      return buttonHTML.includes('zendesk') || 
             buttonHTML.includes('messenger');
    },
    
    // 自定义 iframe 中的关闭按钮
    customizeIframeCloseButton(iframe) {
      try {
        iframe.addEventListener('load', () => {
          this.tryAccessIframeContent(iframe);
        });
        
        this.tryAccessIframeContent(iframe);
        this.tryAlternativeIframeAccess(iframe);
        
      } catch (error) {
        // 静默处理错误
      }
    },
    
    // 尝试访问 iframe 内容
    tryAccessIframeContent(iframe) {
      try {
        if (iframe.contentDocument && iframe.contentWindow) {
          const closeButtons = iframe.contentDocument.querySelectorAll(
            'button[aria-label*="close"], button[aria-label*="Close"], [role="button"]'
          );
          this.applyCustomIcon(closeButtons);
        }
      } catch (error) {
        // 静默处理错误
      }
    },
    
    // 尝试其他方式访问 iframe
    tryAlternativeIframeAccess(iframe) {
      const iframeParent = iframe.parentElement;
      if (iframeParent) {
        const externalButtons = iframeParent.querySelectorAll('button, [role="button"]');
        
        externalButtons.forEach(button => {
          const ariaLabel = (button.getAttribute('aria-label') || '').toLowerCase();
          const title = (button.title || '').toLowerCase();
          const text = button.textContent.toLowerCase();
          
          if (ariaLabel.includes('close') || 
              title.includes('close') ||
              text.includes('close') ||
              text.includes('×') ||
              text.includes('✕')) {
            this.applyCustomIcon([button]);
          }
        });
      }
    },
    
    // 自定义直接在页面中的关闭按钮
    customizeDirectCloseButton(container) {
      try {
        const closeButtons = container.querySelectorAll(
          'button[aria-label*="close"], button[aria-label*="Close"], [role="button"]'
        );
        this.applyCustomIcon(closeButtons);
      } catch (error) {
        // 静默处理错误
      }
    },
    
    // 应用自定义图标
    applyCustomIcon(buttons) {
      if (buttons.length === 0) return;
      
      const iconUrl = require('@/assets/Refactor/home/angle-down.png');
      
      buttons.forEach(button => {
        // 检查是否已经自定义过
        if (button.dataset.customized === 'true') return;
        
        // 标记已自定义
        button.dataset.customized = 'true';
        
        // 添加自定义类名，让 CSS 样式生效
        button.classList.add('zendesk-close-button');
        
        // 清空按钮内容
        button.innerHTML = '';
        
        // 应用样式
        Object.assign(button.style, {
          backgroundImage: `url("${iconUrl}") !important`,
          backgroundSize: '16px 16px !important',
          backgroundPosition: 'center !important',
          backgroundRepeat: 'no-repeat !important',
          backgroundColor: 'transparent !important',
          border: 'none !important',
          width: '32px !important',
          height: '32px !important',
          borderRadius: '50% !important',
          cursor: 'pointer !important',
          fontSize: '0 !important',
          textIndent: '-9999px !important',
          overflow: 'hidden !important',
          zIndex: '9999 !important'
        });
      });
    },
    
  }
};
</script>
<style lang="less" scoped>
.user-avatar-tip {
  border: 1px solid var(--border-tooltip) !important;
  box-shadow: 0px 3px 6px rgba(0, 0, 0, 0.16) !important;

  &.is-light[x-placement^="bottom"] .popper__arrow {
    border-bottom-color: var(--border-tooltip) !important;
  }

  .user-avatar-tip-content {
    font-size: 14px;
    font-weight: 500;

    .nick-name {
      font-size: 14px;
      color: var(--font-border-gray);
    }

    .logout-btn {
      color: var(--primary-blue);
      margin-left: 18px;
      cursor: pointer;
    }
  }
}
</style>
<style lang="less" scoped>
.language-dropdown {
  padding: 10px 0;
  background: var(--background-pure-white);
  border-radius: 20px;
  border: 1px solid var(--border-tag-gray);
  overflow: hidden;
  .dropdown-title {
    display: block;
    padding: 10px 20px;
    font-size: 16px;
    font-weight: 500;
    color: var(--text-primary-color);
  }
  /deep/ .popper__arrow {
    border-bottom-color: var(--background-pure-white);

    &::after {
      border-bottom-color: var(--background-pure-white);
    }
  }
  .el-dropdown-menu__item {
    &:not(.is-disabled):hover {
      background-color: var(--button-info-bg);
    }
  }
}
.header_page {
  transition: all 0.6s;
  background: var(--background-secondary);
  top: 0;
  z-index: 999 !important;
  .header-wrap {
    // background: #0c1e3b;
    // background: #fff;
    height: 60px;
    // line-height: 100%;
    font-size: 14px;
    color: var(--font-light-gray);

    .container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background-color: var(--background-pure-white);
      .left-content {
        display: flex;
        align-items: center;
        flex-shrink: 1;
        min-width: 0;
        // overflow: hidden;
        // overflow-x: scroll;

        .logo {
          // width: 114px;
          height: 24px;
          flex-shrink: 0;
          /* SVG 清晰度优化 */
          image-rendering: -webkit-optimize-contrast;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
          image-rendering: pixelated;
          /* 防止模糊 */
          transform: translateZ(0);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          /* 确保 SVG 缩放质量 */
          shape-rendering: crispEdges;
        }

        a,
        &>div,
        .router_link {
          white-space: nowrap;
          line-height: normal;
          height: 60px;
          display: flex;
          align-items: center;
          font-size: 16px;
          font-weight: 500;
          color: var(--font-lv2-color);
          padding: 0 6px;
          cursor: pointer;
          margin: 0 6px;

          &:hover {
            color: var(--font-primary-color) !important;
          }

          &.active,
          .router-link-active {
            color: var(--font-primary-color);
          }

          &.more {
            padding-right: 16px;
            background: url("~@/assets/imgsV1/icon-select.png") right center / 16px no-repeat;
            position: relative;

            ul {
              min-width: 200px;
              border-radius: 12px;
              background: var(--background-secondary);
              box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.08);
              position: absolute;
              left: 8px;
              visibility: hidden;
              transition: all 0.5s;
              top: 100%;
              opacity: 0;
              z-index: 999;
              display: flex;
              flex-direction: column;
              gap: 24px;
              padding: 24px;

              li {
                position: relative;
                padding: 0;
                &:hover {
                  > a .title {
                    color: var(--font-primary-color);
                  }
                }


                a {
                  margin: 0;
                  padding: 0;
                  display: flex;
                  height: auto;
                  align-items: center;
                  gap: 12px;
                  justify-content: flex-start;
                  >img {
                    position: absolute;
                    left: 20px;
                    // top: 20px;
                    width: 20px;
                  }
                  i {
                    color: var(--font-primary-color);
                    font-size: 24px;
                  }
                }

                .title {
                  height: 20px;
                  line-height: 20px;
                  font-size: 14px;
                  font-weight: 500;
                  color: var(--font-dark-black);
                  display: flex;
                  align-items: center;
                  gap: 8px;

                  .suffix-icon {
                    width: 16px;
                    height: 16px;
                  }
                }

                p {
                  color: var(--font-default-color);
                  font-size: 12px;
                  line-height: 16px;
                  height: 16px;
                }
              }
            }

            &:hover ul {
              visibility: visible !important;
              opacity: 1 !important;
              top: 80%;
            }
          }
        }
        a,
        &>div:first-child,
        .router_link :nth-child(1){
          padding: 0 10px;
        }

        .blank-link {
          cursor: pointer;
        }
      }

      .right-content {
        display: flex;
        align-items: center;
        flex-shrink: 0;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
        padding: 0 24px;
        gap: 24px;

        .divider {
          position: relative;
          display: inline-block;
          margin: 0 20px;
          background: rgb(115, 121, 154, 0.35);
          height: 30px;
          width: 1px;
        }

        .msg-a {
          position: relative;
          z-index: 999;
          top: 0;
          left: 0;
          height: 60px;
          font-size: 12px;
          color: var(--font-light-gray);
          cursor: pointer;

          &:hover {
            .po_list_block {
              visibility: visible;
              opacity: 1;
              top: 80%;
            }
          }

          .msg-box {
            position: relative;
            height: 100%;
            display: flex;
            align-items: center;
            // filter: brightness(2000%);
            .notread_dian {
              position: absolute;
              right: -2px;
              top: 15px;
              width: 6px;
              height: 6px;
              border-radius: 3px;
              &.red {
                background-color: var(--status-error);
              }
            }
            
            > i {
              font-size: 24px;
              color: var(--font-light-white);
            }
          }

          .icon {
            width: 20px;
            height: 20px;
            background: url("~@/assets/Refactor/header/news1@2x.svg") no-repeat;
            background-position: center center;
            background-size: auto 20px;
          }

          &:hover {
            .icon {
              //   background: url("~@/assets/imgsV1/news2@2x.png") no-repeat;
              //   background-position: center center;
              //   background-size: auto 20px;
              opacity: 0.9;
            }
          }

          .num-icon {
            position: absolute;
            z-index: 999;
            top: 6px;
            right: -6px;
            min-width: 18px;
            height: 18px;
            line-height: 18px;
            text-align: center;
            border-radius: 9px;
            color: var(--font-white);
            background-color: var(--status-notification);
          }

          .po_list_block {
            visibility: hidden;
            position: absolute;
            top: 100%;
            right: 0;
            z-index: 999;
            width: 310px;
            background: var(--background-secondary);
            box-shadow: 0px 9px 28px 8px rgba(0, 0, 0, 0.05),
              0px 6px 16px 0px rgba(0, 0, 0, 0.08),
              0px 3px 6px -4px rgba(0, 0, 0, 0.12);
            border-radius: 12px;
            transition: all 0.5s;
            opacity: 0;

            &.show {
              visibility: visible;
            }

            .list_tit_row {
              width: 100%;
              height: 47px;
              display: flex;
              align-items: center;
              justify-content: space-between;
              padding: 12px 16px;
              box-sizing: border-box;

              .tit {
                height: 100%;
                font-size: 16px;

                font-weight: 500;
                color: var(--font-content);
                display: flex;
                align-items: center;

                img {
                  margin-right: 8px;
                  width: 26px;
                  height: 26px;
                }

                // span {
                //       height: 30px;
                // }
              }

              .right_check {
                font-size: 14px;

                font-weight: 500;
                color: var(--font-primary-color);
                line-height: 14px;
              }
            }

                .msg_list {
                // width: 100%;
                padding: 20px;
                display: flex;
                flex-direction: column;
                gap: 12px;

                .li {
                  padding: 12px;
                  box-sizing: border-box;
                  width: 100%;
                  border-radius: 12px;
                  line-height: 1.5;
                  background-color: var(--button-info-bg);

                &:last-child {
                  border: none;
                  border-radius: 0px 0px 6px 6px;
                }

                // &:hover {
                //   background: rgba(0, 0, 0, 0.02);
                // }

                .msg-tit {
                  width: 100%;
                  height: 24px;
                  display: flex;
                  align-items: center;

                  /* .dian {
                    margin-right: 4px;
                    width: 6px;
                    height: 6px;
                    border-radius: 3px;
                    &.red {
                      background-color: var(--status-error);
                    }
                  } */
                  .tit-text {
                    flex: 1;
                    // height: 100%;
                    font-size: 12px;

                    font-weight: 500;
                    color: var(--font-ultra-dark);
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                  }
                }

                .msg-desc-row {
                  /* padding-left: 6px; */
                  margin-bottom: 8px;
                  box-sizing: border-box;
                  font-size: 12px;

                  font-weight: 500;
                  color:  var(--font-ultra-dark);
                  width: 100%;
                  height: 14px;
                  white-space: nowrap;
                  overflow: hidden;
                  text-overflow: ellipsis;
                }

                .msg-time {
                  box-sizing: border-box;
                  height: 12px;
                  font-size: 10px;

                  font-weight: 500;
                  color: var(--font-neutral);
                  line-height: 12px;
                }

                // &:hover {
                //   background-color: #2b460f;
                // }
              }
            }

            .list_more_row {
              // margin: 18px 0;
              text-align: center;
              font-size: 14px;
              font-weight: 500;
              color: var(--font-content);
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 20px;
              padding: 0 0 32px 0;

              .icons {
                width: 24px;
                height: 24px;
                background-color: var(--background-inline-bg);
                border-radius: 50%;
                padding: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
              }
            }
          }
        }
      }

      .download-tip {
        position: relative;
        z-index: 999;
        white-space: nowrap;

        &:hover {
          .tip-wrap {
            top: 80%;
            visibility: visible;
            opacity: 1;
          }
        }

        .tip-wrap {
          padding: 20px;
          // width: 180px;
          display: flex;
          align-items: center;
          position: absolute;
          z-index: 999;
          right: 0px;
          background: var(--background-secondary);
          box-shadow: 0px 5px 23px 0px rgba(0, 0, 0, 0.11);
          border-radius: 12px;
          //动画效果
          transition: all 0.5s;
          visibility: hidden;
          top: 100%;
          opacity: 0;
        }

        .desc-wrap {
          text-align: center;
          font-size: 14px;
          color: var(--font-secondary);
          font-weight: 500;
          line-height: normal;
          letter-spacing: 0.2px;
          white-space: nowrap;
          margin: 0 auto;

          // width: 156px;
          p {
            margin-bottom: 10px;
          }

          .downBtn {
            padding: 10px 0 !important;
            display: inline-block;
            border-radius: 5px !important;
            background-color: var(--background-primary-color);
            font-size: 14px;
            font-weight: 500;
            width: 156px;
          }

          .downBtn:hover {
            background-color: var(--primary-hover) !important;
          }
        }

        .qrcode-wrap {
          line-height: normal;
          width: 130px;
          margin: 0 auto;
          margin-bottom: 10px;

          img {
            width: 128px;
            height: 128px;
          }
        }
      }

      .download-txt {
        display: flex;
        align-items: center;
        height: 60px;
        padding: 0 6px;
        margin: 0 6px;
        font-size: 12px;
        color: var(--font-lv2-color);
        cursor: pointer;

        .icon {
          width: 20px;
          height: 20px;
          background: url("~@/assets/imgsV2/download1@2x.png") no-repeat;
          background-position: center center;
          background-size: auto 20px;
          filter: brightness(0) invert(1);
          
        }

        &:hover {
          .icon {
            // background: url("~@/assets/imgsV1/download2@2x.png") no-repeat;
            // background-position: center center;
            // background-size: auto 20px;
            opacity: 0.9;
          }
        }
      }

      .user-nav {
        display: flex;
        align-items: center;
        gap: 24px;
        .asset-link {
          display: flex;
          gap: 5px;
          .user-assets-list {
            width: 278px;
            color: var(--font-ultra-dark);
            border-radius: 24px;
            overflow: hidden;
            z-index: 999999;
            -webkit-box-shadow: 0px 3px 4px 0px rgba(41, 105, 157, 0.28);
            box-shadow: 0px 3px 4px 0px rgba(41, 105, 157, 0.28);
            position: absolute;
            top: 100%;
            right: 0;
            background-color: var(--background-secondary);
            -webkit-transition: all 0.5s;
            transition: all 0.5s;
            padding: 20px 20px;
            visibility: hidden;
            opacity: 0;

            .asset-title {
              color: var(--font-ultra-dark);
              font-size: 18px;
            }

            .asset-count {
              margin-top: 10px;
              color: var(--font-ultra-dark);
              font-size: 18px;
              font-weight: 500;
              padding: 20px 0;

              .asset-unit {
                color: var(--font-medium-gray);
              }
            }

            .icon-inline {
              margin-top: 20px;
              display: flex;
              justify-content: space-between;
             

              &:hover {
                cursor: default;
              }

              .icon-item {
                // flex: 1;
                width: 22%;
                background-color: var(--button-info-bg);
                text-align: center;
                border-radius: 12px;
                border: 1px solid var(--border-card-gray);
                img {
                  width: 20px;
                  height: 20px;
                }
                > i {
                  font-size: 24px;
                  color: var(--font-light-white);
                }
                padding: 10px;

                &:hover {
                  cursor: pointer;
                  //transform: scale(1.1);
                }
              }

              .icon-item-mid {
                text-align: center;
              }

              .icon-item-end {
                text-align: center;
              }

              .item-text {
                margin-top: 8px;
                font-size: 12px;
              }
            }

            .menus-content {
              .my-account {
                margin-top: 20px;
                font-size: 18px;
                font-weight: 500;
                padding-bottom: 8px;
                border-bottom: 1px solid var(--border-tag-gray);
              }

              ul {
                padding-top: 24px;
                display: flex;
                flex-direction: column;
                gap: 24px;
              }

              ul>li {
                font-size: 14px;
                color: var(--font-ultra-dark);
                font-weight: 500;
                display: flex;
                /* 设置容器为flex布局 */
                align-items: center;
                gap: 12px;
                /* 垂直居中对齐内部元素 */
                .icons {
                  margin-right: 8px;
                }
                i {
                  font-size: 24px;
                  color: var(--font-primary-color);
                }
                &:hover {
                  //background: #eef1f8;
                  color: var(--font-primary-color);
                }
              }
            }
          }
        }

        .a {
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          color: var(--font-lv2-color);
          height: 60px;
          display: flex;
          align-items: center;

          .iconfont {
            color: var(--font-primary-color);
          }

          &:hover {
            color: var(--font-primary-color);
          }

          &.active {
            color: var(--font-primary-color);
          }
        }

        .asset-link {
          box-sizing: border-box;
          display: block;
          height: 20px;
          position: relative;
          z-index: 999;
          display: inline-flex;
          align-items: center;

          .menu-down {
            margin: 0 0 0 2px;
          }

          &:hover {
            .user-assets-list {
              display: block;
              visibility: visible;
              opacity: 1;
              top: 100%;
            }

            .menu-down {
              transform: rotate(180deg);
            }
          }
        }

        .user-link {
          box-sizing: border-box;
          display: block;
          // height: 100%;
          height: 60px;
          position: relative;
          z-index: 999;

          &:hover {
            .user-avatar-list {
              // display: block;
              visibility: visible;
              opacity: 1;
              top: 80%;
            }
          }

          .user-icon-flex {
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            > i {
              font-size: 24px;
              color: var(--font-light-white);
            }
          }

          .icon {
            width: 20px;
            height: 20px;
            background: url("~@/assets/Refactor/header/user2@2x.svg") no-repeat;
            background-position: top center;
            background-size: 20px auto;
            // background-color: red;
            // filter: brightness(2000%);
          }

          &:hover {
            .icon {
              // background: url("~@/assets/imgsV1/user1@2x.png") no-repeat;
              // background-position: top center;
              // background-size: 20px auto;
              opacity: 0.9;
            }
          }

          .user-avatar-list {
            border-radius: 3px;
            overflow: hidden;
            z-index: 999999;
            min-width: 204px;
            box-shadow: 0px 3px 4px 0px rgba(41, 105, 157, 0.28);
            // height: 600px;
            border-radius: 12px;
            position: absolute;
            top: 100%;
            right: 0;
            background-color: var(--background-secondary);
                          transition: all 0.5s;
              visibility: hidden;
              opacity: 0;
              padding: 0 5px;

            .top-user {
              height: 48px;
              display: flex;
              justify-content: space-between;
              box-sizing: border-box;

              &:hover {
                color: var(--font-primary-color);

                .user-right {
                  .icon-arrow-right-bold {
                    color: var(--font-primary-color);
                  }
                }

                .user-left {
                  .user-text {
                    color: var(--font-primary-color);
                  }
                }
              }

              .user-left {
                padding: 12px 16px;
                box-sizing: border-box;
                height: 100%;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;

                .user-text {
                  height: 30px;
                  line-height: 30px;
                  font-size: 14px;
                  color: var(--font-lv2-color);
                }

                img {
                  width: 20px;
                  height: 15px;
                }
              }

              .user-right {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 40px;
                height: 100%;

                .icon-arrow-right-bold {
                  color: var(--font-dark-gray);
                }
              }
            }

            .user-btn-list {
              width: 100%;

              .btn-li {
                width: 100%;
                padding: 14px 16px;
                display: flex;
                align-items: center;
                color: var(--font-lv2-color);
                gap: 12px;

                .svg-icon {
                  width: 24px;
                  height: 24px;
                  margin-right: 10px;
                  svg path {
                    fill: var(--font-border-gray);
                  }
                }

                > i {
                  font-size: 24px;
                  color: var(--font-primary-color);
                }

                &:hover {
                  // background-color: rgba(0, 0, 0, 0.02);
                  color: var(--font-primary-color);

                  .icon {
                    filter: brightness(100%);

                    &.one {
                      background-image: url("../../assets/Refactor/userinfo/user_1.svg");
                    }

                    &.two {
                      background-image: url("../../assets/Refactor/userinfo/user_2.svg");
                    }

                    &.three {
                      background-image: url("../../assets/Refactor/userinfo/user_3.svg");
                    }

                    &.four {
                      background-image: url("../../assets/Refactor/userinfo/user_4.svg");
                    }
                    &.five {
                      background-image: url("../../assets/Refactor/userinfo/user_5.svg");
                    }
                  }

                  .svg-icon {
                    path {
                      fill: var(--font-primary-color);
                    }
                  }
                }

                .icon {
                  width: 22px;
                  height: 22px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  margin-right: 12px;

                  &.one {
                    background-image: url("../../assets/Refactor/userinfo/user_1.svg");
                    background-size: 100% auto;
                    background-position: center center;
                  }

                  &.two {
                    background-image: url("../../assets/Refactor/userinfo/user_2.svg");
                    background-size: 100% auto;
                    background-position: center center;
                  }

                  &.three {
                    background-image: url("../../assets/Refactor/userinfo/user_3.svg");
                    background-size: 100% auto;
                    background-position: center center;
                  }

                  &.four {
                    background-image: url("../../assets/Refactor/userinfo/user_4.svg");
                    background-size: 100% auto;
                    background-position: center center;
                  }
                  &.five {
                    background-image: url("../../assets/Refactor/userinfo/user_5.svg");
                    background-size: 100% auto;
                    background-position: center center;
                  }
                }

                .li-text {
                  font-size: 14px;
                }
              }
            }

            .bottom-user {
              width: 100%;
              padding: 12px 16px;
              display: flex;
              align-items: center;
              gap: 12px;
              color: var(--font-lv2-color);
              font-size: 14px;

              > i {
                font-size: 24px;
                color: var(--font-primary-color);
              }

              &:hover {
                color: var(--font-primary-color);

                .icon.five {
                  filter: brightness(100%);
                  background-image: url("../../assets/header/LogOut.svg");
                }
              }

              .icon {
                width: 22px;
                height: 22px;
                margin-right: 12px;
                display: flex;
                align-items: center;
                justify-content: center;

                &.five {
                  background-image: url("../../assets/header/LogOut.svg");
                  background-size: 100% 100%;
                }
              }

              .li-text {
                flex: 1;
                display: flex;
                align-items: center;
                // justify-content: center;
                height: 100%;
              }
            }
          }
        }

        .user-tip {
          position: relative;
          display: inline-block;
          line-height: normal;
        }
      }

      .login-register-wrap {
        white-space: nowrap;
        padding-right: 0;
        display: flex;
        gap: 24px;

        button {
          display: inline-block;
          text-align: center;
          border: none;
          padding: 0px 16px;
          height: 32px;
          font-size: 16px;
          font-weight: 500;
          line-height: 22px;
          cursor: pointer;
          transition: all 0.3s ease;
          min-width: 74px;

          // 登录按钮默认样式
          &:first-child {
            border-radius: 24px;
            color: var(--text-primary-color);
            background-color: var(--button-info-bg);
            
            // &:hover,
            // &:active {
            //   background-color: var(--button-login-active);
            //   color: var(--font-white);
            // }
          }

          // 注册按钮样式
          &.active {
            border-radius: 24px;
            background-color: var(--button-register-bg);
            color: var(--font-black);
            min-width: 60px;
            
            // &:hover {
            //   opacity: 0.9;
            // }
          }
        }
      }
      .lang-opts {
        display: flex;
        align-items: center;
        cursor: pointer;
        font-size: 14px;
        font-weight: 400;
        > i {
          font-size: 24px;
          color: var(--font-light-white);
        }
        .icon {
          width: 20px;
          height: 20px;
          color: var(--font-light-white);
          background: url("~@/assets/imgsV1/language1@2x.png") no-repeat;
          background-position: center center;
          background-size: auto 20px;
          filter: brightness(0) invert(1);
        }

        &:hover {
          .icon {
            // background: url("~@/assets/imgsV1/language2@2x.png") no-repeat;
            // background-position: center center;
            // background-size: auto 20px;
            opacity: 0.9;
          }
        }

        .iconjiantou {
          font-size: 20px;
        }
      }
    }

    &.home-wrap {
      .user-nav {

        a,
        .a {
          color: var(--font-light-white);

          .iconfont {
            color: var(--font-light-white);
          }

          &:hover {
            color: var(--font-light-white);
          }
        }
      }

      .login-register-wrap {
        padding-right: 0;
        display: flex;
        gap: 24px;
        button {
          min-width: 74px;
          font-size: 16px;
          font-weight: 500;
          &:first-child {
            color: var(--text-primary-color);
          }
          
          &.active {
            color: #18191D;
          }
        }
      }
    }

    &.trading-competition-wrap {
      background: var(--background-pure-black);

      .container .left-content a,
      .container .left-content>div,
      .container .left-content .blank-link {
        color: var(--font-light-white);

        &:hover {
          color: var(--font-light-white);
        }
      }

      .user-nav {

        a,
        .a {
          color: var(--font-light-white);

          .iconfont {
            color: var(--font-light-white);
          }

          &:hover {
            color: var(--font-light-white);
          }
        }
      }

      .login-register-wrap {
        button {
          &:first-child {
            color: var(--font-white);
          }
          
          &.active {
            color: var(--font-black);
          }
        }
      }

      // .icon {
      //   filter: brightness(2000%);
      // }
    }

    &.light-theme {
      background: var(--background-pure-white);
      box-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.09);

      // 使用默认的按钮样式，不需要额外覆盖

      .download-txt {
        margin: 0 20px;
        font-size: 12px;
        color: var(--font-lv2-color);
        
        .icon {
          filter: none;
        }
      }

      .lang-opts {
        color: var(--font-lv2-color);
        
        .icon {
          filter: none;
        }
        
        .iconfont {
          color: var(--status-info);
        }
      }
    }
  }
}

.homeBg .header_page {
  width: 100% !important;
  background: var(--background-pure-black) !important;

  // .icon {
  //   filter: brightness(2000%);
  // }

  .container .left-content a,
  .container .left-content>div {
    color: var(--font-light-white) !important;
  }

  .hamburger .line {
    background-color: var(--font-light-white);
  }
}

.tradingCompetitionBg .header_page {
  background: var(--background-secondary) !important;

  // .icon {
  //   filter: brightness(2000%);
  // }

  .container .left-content a,
  .container .left-content>div,
  .container .left-content .blank-link,
  .container .right-content .user-nav .a {
    color: var(--font-light-white) !important;
  }
  
  .container .right-content .login-register-wrap {
    button {
      &:first-child {
        color: var(--font-white) !important;
      }
      
      &.active {
        color: var(--font-black) !important;
      }
    }
  }

  .hamburger .line {
    background-color: var(--font-light-white);
  }
}

.scrollSticky {
  position: sticky;
  top: 0;
  background: var(--background-pure-white);
  z-index: 999;
  box-shadow: 0px 2px 8px var(--box-shadow-color);
}

.lang-item {
  display: flex;
  align-items: center;
  color: #777E90;
  font-size: 14px;
  font-weight: 500;
  gap: 6px;
  .lang-img {
    width: 20px;
  }
}

//h5菜单
.right-menu {
  position: absolute;
  top: 0;
  height: 100vh;
  width: 100%;
  background: var(--background-pure-white);
  z-index: 4;
  visibility: hidden;
  opacity: 0;
  -webkit-transition: all 0.3s ease-in-out;
  -o-transition: all 0.3s ease-in-out;
  transition: all 0.3s ease-in-out;

  &.is-active {
    opacity: 1;
    visibility: visible;
  }

  .right-menu-contaner {
    padding: 0 0.4rem;
    padding-top: 1.58rem;

    .loginReg button {
      width: 100%;
      height: 1.0667rem;
      border-radius: 0.1333rem;
      font-size: 0.3733rem;
      text-align: center;
      background: none;
    }

    .loginReg button.active {
      background-color: var(--background-primary-color);
      color: var(--font-white);
    }

    .right-menu-nav {
      padding-top: 0.2667rem;

      .menuview {
        width: 100%;
        padding: 0.373rem 0;
        font-size: 0.373rem;
        font-weight: 500;
        height: 0.5333rem;

        a {
          color: var(--font-dark-black);
          font-weight: 500;

          &.router-link-active {
            color: var(--font-primary-color);
          }
        }

        span {
          color: var(--font-dark-black);
          font-weight: 500;
          display: block;
          position: relative;

          i {
            position: absolute;
            right: 0;
            top: 0.053rem;
            font-size: 0.2667rem;
            font-weight: bold;
            -webkit-transition: all 0.3s ease-in-out;
            -o-transition: all 0.3s ease-in-out;
            transition: all 0.3s ease-in-out;
          }

          font {
            position: absolute;
            right: 0.4rem;
            top: 0;
            color: var(--font-default-color);
          }
        }

        ul {
          display: none;
          padding-left: 0.533rem;
          padding-top: 0.373rem;

          li {
            padding: 0.373rem 0;
            font-size: 0.32rem;
            color: var(--font-dark-black);
          }
        }

        &.more {
          ul {
            padding-top: 0.373rem;
          }
        }

        &.active {
          color: var(--font-primary-color);

          span {
            color: var(--font-primary-color);
          }
        }

        &.childrenActive {
          padding-bottom: 0;
          height: auto;

          ul {
            display: block;
          }

          span {
            color: var(--font-primary-color);

            i {
              transform: rotate(180deg);
              color: var(--font-primary-color);
            }
          }
        }
      }
    }
  }
}

.hamburger .line {
  width: 0.426rem;
  height: 0.04rem;
  border-radius: 1px;
  background-color: var(--font-dark-black);
  display: block;
  margin: 0.08rem auto;
  -webkit-transition: all 0.3s ease-in-out;
  -o-transition: all 0.3s ease-in-out;
  transition: all 0.3s ease-in-out;
}

.hamburger:hover {
  cursor: pointer;
}

#hamburger-1.is-active .line {
  background-color: var(--background-primary-color);
}

#hamburger-1.is-active .line:nth-child(2) {
  opacity: 0;
}

#hamburger-1.is-active .line:nth-child(1) {
  -webkit-transform: translateY(0.12rem) rotate(45deg);
  -ms-transform: translateY(0.12rem) rotate(45deg);
  -o-transform: translateY(0.12rem) rotate(45deg);
  transform: translateY(0.12rem) rotate(45deg);
}

#hamburger-1.is-active .line:nth-child(3) {
  -webkit-transform: translateY(-0.12rem) rotate(-45deg);
  -ms-transform: translateY(-0.12rem) rotate(-45deg);
  -o-transform: translateY(-0.12rem) rotate(-45deg);
  transform: translateY(-0.12rem) rotate(-45deg);
}


@media (max-width: 768px) {
  .header_page {
    .header-wrap {
      height: 1.28rem;
    }

    .header-wrap .container .left-content .logo {
      height: 0.5333rem;
      /* SVG 清晰度优化 */
      image-rendering: -webkit-optimize-contrast;
      image-rendering: -moz-crisp-edges;
      image-rendering: crisp-edges;
      image-rendering: pixelated;
      /* 防止模糊 */
      transform: translateZ(0);
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      /* 确保 SVG 缩放质量 */
      shape-rendering: crispEdges;
    }

    .header-wrap .container .right-content,
    .header-wrap .container .left-content {
      position: relative;
      z-index: 5;
    }

    .header-wrap .container .left-content a,
    .header-wrap .container .left-content>div,
    .header-wrap .container .left-content .router_link {
      height: 1.28rem;
    }

    .header-wrap .container .login-register-wrap {
      gap: 0.16rem;
      
      button {
        font-size: 0.3733rem;
        height: 0.746rem;
        line-height: 0.746rem;
        padding: 0 0.32rem;
        font-weight: 500;
        
        &:first-child {
          width: 1.97rem; // 74px转换为rem
          border-radius: 0.64rem; // 24px转换为rem
        }
        
        &.active {
          border-radius: 0.64rem; // 24px转换为rem
          min-width: 1.3867rem;
        }
      }
    }
  }
}
/deep/.el-dropdown{
 
  


/deep/.el-dropdown-menu {
  background-color: var(--background-pure-white) !important;
  border: 1px solid var(--border-light-gray) !important;
  box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.15) !important;
  display: block !important;
  visibility: visible !important;
  opacity: 1 !important;
  position: static !important;

  
  .el-dropdown-menu__item {
    color: var(--font-lv2-color) !important;
    
    &:hover {
      background-color: var(--primary-color) !important;
      color: var(--font-white) !important;
    }
    
    &.active {
      background-color: var(--primary-color) !important;
      color: var(--font-white) !important;
    }
  }
}
}
.fa-style {

  .header_page .header-wrap .container .download-tip .tip-wrap,
  .header_page .header-wrap .container .right-content .msg-a .po_list_block,
  .header_page .header-wrap .container .user-nav .user-link .user-avatar-list {
    right: auto;
    left: 0;
  }

  .header_page .header-wrap .container .user-nav .user-link .user-avatar-list .btn-li .icon,
  .header_page .header-wrap .container .user-nav .user-link .user-avatar-list .bottom-user .icon {
    margin-right: 0;
    margin-left: 12px;
  }

  .header_page .header-wrap .container .user-nav .user-link .user-avatar-list .btn-li {
    width: auto;
  }

  .header_page .header-wrap .container .lang-opts {
    margin-right: 0px;
    margin-left: 8px;
  }

  .header_page .header-wrap .container .login-register-wrap {
    padding-right: auto;
    padding-left: 8px;
  }

  .header_page .header-wrap .container .right-content .msg-a .po_list_block .list_tit_row .tit img {
    margin-right: 0;
    margin-left: 8px;
  }

  .header_page .header-wrap .container .user-nav .asset-link .menu-down {
    margin-left: 0;
    margin-right: 2px;
  }

  .header_page .header-wrap .container .user-nav .asset-link .user-assets-list .menus-content ul>li .icons {
    margin-right: 0;
    margin-left: 8px;
  }

  .user-assets-list {
    left: 0;
    right: auto !important;
  }

  @media (max-width: 768px) {
    .header-wrap .container .login-register-wrap {
      padding-left: 0;
    }

    .right-menu .right-menu-contaner .right-menu-nav .menuview span i {
      left: 0;
      right: auto;
    }
  }
}

.treading-flag {
  display: inline-block;
  color: var(--font-white);
  font-size: 12px;
  font-weight: 500;
  padding: 2px 8px;
  background: var(--primary-color);
  border-radius: 10px 6px 6px 0px;
  margin-left: 8px;
  line-height: 1.2;
  white-space: nowrap;
  margin-bottom: 10px;
}
.fa-style{
  .header-children-container{
    position: absolute;
    left: auto !important; 
    right: 0px !important;
  }
  .tip-wrap {
    position: absolute;
    z-index: 999;
    right: auto !important;
    left: 0px !important;
  }
  .po_list_block{
    right: auto !important;
    left: 0 !important;
  }
  .user-avatar-list{
    right: auto !important;
    left: 0 !important;
  }
  .user-assets-list{
    right: auto !important;
    left: 0 !important;
  }
}

// AI量化跟单图标样式
.ai-quant-icon {
  width: 12.5px;
  height: 15.83443832397461px;
  position: relative;
  top: -2.92px;
  left: 3.75px;
  opacity: 1;
  transform: rotate(0deg);
  display: inline-block;
  vertical-align: middle;
  
  &.mobile {
    // 移动端可能需要调整尺寸
    width: 12.5px;
    height: 15.83443832397461px;
  }
}

// 自定义客服图标样式
.custom-service-icon {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 60px;
  height: 60px;
  // 移除背景，让 SVG 图标直接显示
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
  z-index: 9999;
  overflow: hidden; // 确保图标不会溢出圆形边界

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
  }

  .service-icon {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    // 优化 SVG 清晰度 - 使用固定尺寸避免缩放模糊
    image-rendering: auto;
    transform: translateZ(0);
  }

  // 移动端适配
  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
    bottom: 20px;
    right: 20px;

    .service-icon {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      // 移动端固定尺寸，避免缩放模糊
      image-rendering: auto;
      transform: translateZ(0);
    }
  }
}
</style>
