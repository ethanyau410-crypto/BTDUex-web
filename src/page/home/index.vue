<template>
  <div class="home-wrap">
    <!-- <b-header :isLightTmeme="true" customClass="transparent-header" /> -->
    <div class="banner-wrap">
      <div class="bac maxWidth" :class="{'bac-default': theme === 'default'}">
        <div class="banner-title" v-html="homeBannerTitle"></div>
        <el-form
          :inline="true"
          :model="formInline"
          :rules="rules"
          ref="ruleMailForm"
          class="banner-form-inline"
        >
          <el-form-item>
            <div class="banner-form">
              <el-input
                v-model="formInline.email"
                :placeholder="$t('home.form.placeholder')"
              ></el-input>
              <el-button
                type="primary"
                @click="onSubmit('ruleMailForm')"
                class="banner-form-submit"
                >{{ $t("home.t3") }}
              </el-button>
            </div>
          </el-form-item>
          <!-- <el-form-item> -->
            
          <!-- </el-form-item> -->
        </el-form>
        <!-- <router-link to="/currency/freetrade"
          ><button class="m-btn">{{ $t("home.t3") }}</button></router-link
        > -->
        <div class="banner-ad" @click="toregisterConfig" v-if="registerConfig.newUserRegisterWindowsSwitch">
          <img src="@/assets/Refactor/Register/register-money@2.png" alt="">
          <div class="ad" v-html="homeBannerAd"></div>
        </div>
      </div>
    </div>
    <div class="notice-wrap" v-if="noticeData.length">
      <div class="notice-content animationCross maxWidth">
        <i class="iconfont-new icon-SpeakerHigh"></i>
        <el-carousel direction="vertical" :autoplay="true" class="notice-info ">
          <el-carousel-item v-for="(item, index) in noticeData" :key="index">
            <a target="_blank" :href="item.url">{{ item.title }}</a>
          </el-carousel-item>
        </el-carousel>
        <a href="javascript:;" @click.stop="toNoticeLink()" class="moreLink">{{
          $t("home.more") }}   <i class="el-icon-right"></i>
        </a>
      </div>
    </div>
    <div class="slide-wrap animationContent">
      <div class="slide-content animationCross maxWidth">
        <!-- Web端显示轮播图列表 -->
        <ul v-if="!$device.mobile">
          <li v-for="(item, index) in bannerData" :key="index" @click="toBannerLink(item)">
            <!-- <a :href="item.links" target="_blank"> -->
              <img
                referrer="no-referrer|origin|unsafe-url"
                :src="item.imageUrl"
                alt="BTDUex Exchange News Posting"/>
              <!-- </a> -->
          </li>
        </ul>
        
        <!-- 手机端显示单个li -->
        <ul class="single-item-list" v-else>
          <li v-if="bannerData && bannerData[0]">
            <a :href="bannerData[0].links" target="_blank">
              <img
                referrer="no-referrer|origin|unsafe-url"
                :src="bannerData[0].imageUrl"
                alt="BTDUex Exchange News Posting"
              />
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div class="intro-wrap animationContent">
      <div class="markets-info animationCross">
        <div class="maxWidth sides">
                     <p class="title">
             {{ $t("home.market.title") }}
           </p>
         
           <div class="currencyList">
           <div class="currencyType">
            <div class="currencyType-left">
              <a
                 href="javascript:;"
                 :class="item.id == marketsActive ? 'active' : ''"
                 @click="marketsTypeChange(item.id)"
                 v-for="(item, index) in marketsType"
                 :key="index"
                 >{{ item.label }}</a
               >
            </div>
              <div class="currencyType-right">

               <router-link
                 :to="$route.params.lang + '/market'"
                 class="viewMoreBtn"
               >
                 {{ $t("home.market.viewMore") }} <i class="el-icon-top-right"></i>
               </router-link>
             </div> 
            </div>
            <el-table
              :data="dataFile"
              style="width: 100%"
              v-loading="loading"
              @row-click="toTrade"
            >
              <el-table-column
                prop="name"
                :label="$t('home.market.jiaoyidui')"
                :width="
                  ($route.params.lang == 'fa' && deviceWidth < 768) ||
                  $device.mobile
                    ? '170px'
                    : '340px'
                "
                 :align="deviceWidth < 768 || $device.mobile ? 'left' : 'left'"
              >
                <template slot-scope="scope">
                  <div class="coin-info">
                    <img
                      referrer="no-referrer|origin|unsafe-url"
                      :src="scope.row.icon"
                      :alt="scope.row.symbol"
                    />
                    <span class="name" translate="no">{{ scope.row.symbol }}</span>
                  </div>
                </template>
              </el-table-column>
              <el-table-column
                prop="indexPrice"
                :label="$t('home.market.jiage')"
                :align="deviceWidth < 768 || $device.mobile ? 'center' : 'left'"
              >
                <template slot-scope="scope">
                  <span class="price-text">${{ scope.row.indexPrice }}</span>
                </template>
              </el-table-column>
              <el-table-column
                :label="$t('home.market.zhangdiefu')"
                :align="deviceWidth < 768 || $device.mobile ? 'right' : 'left'"
              >
                <template slot-scope="scope">
                  <div class="trend-wrapper">
                    <span
                      class="trend add "
                      v-if="scope.row.upRate > 0"
                      :class="$route.params.lang == 'fa' ? 'faRate' : ''"
                      >+{{ scope.row.upRate }}%</span
                    >
                    <span
                      class="trend reduce"
                      :class="$route.params.lang == 'fa' ? 'faRate' : ''"
                      v-else
                      >{{ scope.row.upRate }}%</span
                    >
                  </div>
                </template>
              </el-table-column>
              <el-table-column
                :label="$t('home.market.hangqing')"
                v-if="deviceWidth > 768 && !$device.mobile"
              >
                <template slot-scope="scope">
                  <div style="height: 30px;" :id="'sparkline' + scope.$index" />
                  {{
                    drawCharts(
                      scope.row.littleKline,
                      scope.$index,
                      scope.row.upRate
                    )
                  }}
                </template>
              </el-table-column>
              <el-table-column
                v-if="deviceWidth > 768 && !$device.mobile"
                :label="$t('home.market.caozuo')"
                :align="$route.params.lang != 'fa' ? 'right' : 'left'"
                class="lastAction"
              >
                <template slot-scope="scope">
                  <!-- <el-tooltip placement="top" :content="$t('head.t21')" effect="light" > -->
                  <div
                    type="primary"
                    class="transactionBtn"
                    @click.stop="toTrade(scope.row)"
                    >{{ $t("home.market.jiaoyi") }} <i class="el-icon-right"></i>
                  </div>
                  <!-- </el-tooltip> -->
                </template>
              </el-table-column>
              <template slot="empty">
                <div class="empty-state">
                  <listnone :text="$t('pageContent.finance.noData')|| 'No data available'" />
                </div>
              </template>
            </el-table>
         
            
            <!-- 手机端显示的View More按钮 -->
            <div class="mobile-view-more" v-if="(deviceWidth < 768 || $device.mobile) && dataFile && dataFile.length > 0">
              <router-link
                :to="$route.params.lang + '/market'"
                class="viewMoreBtn"
              >
                {{ $t("home.market.viewMore") }} <i class="el-icon-top-right"></i>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="intro-wrap why-wrap animationContent">
      <div class="why-info maxWidth animationContent">
        <div class="sliders animationCross">
          <h2>{{ $t("pageContent.home.why.title") }}</h2>
          <ul>
            <li>
              <div class="imgcon">
                <img
                  src="~@/assets/Refactor/home/whyslide1.svg"
                  alt="BTDUex Exchange Global Fiat System"
                  v-if="theme === 'dark'"
                />
                <div class="icon" v-else>
                  <i class="iconfont-new icon-cash"></i>
                </div>
              </div>
              <div class="intro">
                <h3>{{ $t("pageContent.home.why.t2") }}</h3>
                <p>{{ $t("pageContent.home.why.t2s") }}</p> 
              </div>
            </li>
            <li>
              <div class="imgcon">
                <img
                  src="~@/assets/Refactor/home/whyslide2.svg"
                  alt="BTDUex Exchange Top Security"
                  v-if="theme === 'dark'"
                />
                <div class="icon" v-else>
                  <i class="iconfont-new icon-shield-check"></i>
                </div>
              </div>
              <div class="intro">
                <h3>{{ $t("pageContent.home.why.t4") }}</h3>
                <p>{{ $t("pageContent.home.why.t4s") }}</p>
              </div>
            </li>
            
            <li>
              <div class="imgcon">
                <img
                  src="~@/assets/Refactor/home/whyslide3.svg"
                  alt="BTDUex Exchange Fast Trading Experience"
                  v-if="theme === 'dark'"
                />
                <div class="icon" v-else>
                  <i class="iconfont-new icon-trade1"></i>
                </div>
              </div>
              <div class="intro">
                <h3>{{ $t("pageContent.home.why.t3") }}</h3>
                <p>{{ $t("pageContent.home.why.t3s") }}</p>
              </div>
            </li>
            <li>
              <div class="imgcon">
                <img
                  src="~@/assets/Refactor/home/whyslide4.svg"
                  alt="BTDUex Exchange Around the Clock Service"
                  v-if="theme === 'dark'"
                />
                <div class="icon" v-else>
                  <i class="iconfont-new icon-users-alt"></i>
                </div>
              </div>
              <div class="intro">
                <!-- <h3>{{ $t("home.why.t4") }}</h3> -->
                <h3>{{ $t("pageContent.home.why.t1") }}</h3>
                <p>{{ $t("pageContent.home.why.t1s") }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div class="why2-info maxWidth animationContent">
        <div class="sliders animationCross dark-bg-container">
          <h2>{{ $t("pageContent.home.globalEcosystemTitle") }}</h2>
          <ul>
            <li class="dark-bg-item">
              <div class="intro">
                <!-- <h3>{{ $t("home.why.t6") }}</h3> -->
                <h3>{{ $t("pageContent.home.services.professionalTrading") }}</h3>
                <p>{{ $t("pageContent.home.services.professionalTradingDesc") }}</p>
              </div>
              <!-- <div class="imgcon"> -->
                <!-- <img
                  src="~@/assets/imgsV2/whyslide08@2x.png"
                  alt="BTDUex Exchange Top Security" 
                />-->
              <!-- </div> -->
            </li>
            <li class="dark-bg-item">
              <div class="intro">
                <h3>{{ $t("pageContent.home.services.marketInsight") }}</h3>
                <p>{{ $t("pageContent.home.services.marketInsightDesc") }}</p>
              </div>
              <!-- <div class="imgcon"> -->
                <!-- <img
                  src="~@/assets/imgsV2/whyslide06@2x.png"
                  alt="BTDUex Exchange Top Security"
                /> -->
              <!-- </div> -->
            </li>
            <li class="dark-bg-item">
              <div class="intro">
                <h3>{{ $t("pageContent.home.services.comprehensiveSecurity") }}</h3>
                <p>{{ $t("pageContent.home.services.comprehensiveSecurityDesc") }}</p>
              </div>
              <!-- <div class="imgcon"> -->
                <!-- <img
                  src="~@/assets/imgsV2/whyslide07@2x.png"
                  alt="BTDUex Exchange Top Security"
                /> -->
              <!-- </div> -->
            </li>
            <li class="dark-bg-item">
              <div class="intro">
                <h3>{{ $t("pageContent.home.services.convenientAssetManagement") }}</h3>
                <p>{{ $t("pageContent.home.services.convenientAssetManagementDesc") }}</p>
              </div>
              <!-- <div class="imgcon"> -->
                <!-- <img
                  src="~@/assets/imgsV2/whyslide05@2x.png"
                  alt="BTDUex Exchange Top Security"
                /> -->
              <!-- </div> -->
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- <div class="intro-wrap animationContent">
      <div class="news-info maxWidth animationContent">
        <div class="sliders animationCross">
          <h2>
            {{ $t("home.media") }}
            <router-link to="/news" class="moreLink">
              {{ $t("home.more") }}
            </router-link>
          </h2>

          <ul v-if="!$device.mobile">
            <li v-for="(item, index) in newsData" :key="index">
              <div class="newsbody">
                <div class="imgcon">
                  <img :src="item.icon" :alt="item.title" />
                </div>
                <div class="intro">
                  <p>
                    <a :href="item.url" target="_blank">{{ item.title }}</a>
                  </p>
                </div>
              </div>
            </li>
          </ul>
          <swiper :options="swiperOptionNews" ref="swiperNews" v-else>
            <swiper-slide
              class="swiper_item"
              v-for="(item, index) in newsData"
              :key="index"
            >
              <div class="newsbody">
                <div class="imgcon">
                  <img :src="item.icon" :alt="item.title" />
                </div>
                <div class="intro">
                  <p>
                    <a :href="item.url" target="_blank">{{ item.title }}</a>
                  </p>
                </div>
              </div>
            </swiper-slide>
          </swiper>
        </div>
      </div>
    </div> -->
    <!-- <div class="intro-wrap other-wrap animationContent">
      <div class="animationCross other-wrapper">
        <Links></Links>
      </div> -->
      <!-- <div class="animationCross other-wrapper" ref="wrapper">
        <swiper class="swiper" :options="swiperOptionImg" ref="swiperLinks">
          <swiper-slide><img src="@/assets/imgsV2/AICoin-logo.png" alt="BTDUex Exchange Partners" srcset=""/></swiper-slide>
          <swiper-slide><img src="@/assets/imgsV2/amazon-logo.png" alt="BTDUex Exchange Partners" srcset=""/></swiper-slide>
          <swiper-slide><img src="@/assets/imgsV2/atmos-logo.png" alt="BTDUex Exchange Partners" srcset=""/></swiper-slide>
          <swiper-slide><img src="@/assets/imgsV2/cobo-logo.png" alt="BTDUex Exchange Partners" srcset=""/></swiper-slide>
          <swiper-slide><img src="@/assets/imgsV2/chainlink-logo.png" alt="BTDUex Exchange Partners" srcset=""/></swiper-slide>
          <swiper-slide><img src="@/assets/imgsV2/cointelegraph-logo.png" alt="BTDUex Exchange Partners" srcset=""/></swiper-slide>
          <swiper-slide><img src="@/assets/imgsV2/galxe-logo.png" alt="BTDUex Exchange Partners" srcset=""/></swiper-slide>
          <swiper-slide><img src="@/assets/imgsV2/moonpay-logo.png" alt="BTDUex Exchange Partners" srcset=""/></swiper-slide>
          <swiper-slide><img src="@/assets/imgsV2/tradingview-logo.png" alt="BTDUex Exchange Partners" srcset=""/></swiper-slide>
          <swiper-slide><img src="@/assets/imgsV2/yahoo-finance-logo.png" alt="BTDUex Exchange Partners" srcset=""/></swiper-s lide>
          <swiper-slide><img src="@/assets/imgsV2/sumsub-logo.png" alt="BTDUex Exchange Partners" srcset=""/></swiper-slide>
        </swiper>
       </div> -->
    <!-- </div> -->
    <!-- 首页下载部分开始 -->
    <div class="intro-wrap why-wrap animationContent">
      <div class="start-trade animationContent">
        <!--  v-if="!hasLogin" -->
        <div class="maxWidth">
          <div class="sides animationCross">
            <!-- 下载标题 -->
            <h2>{{ $t("home.trade.title") }}</h2>

            <!-- 下载按钮组 -->
            <div class="btnWrap">
              <ul>
                <!-- iOS App Store 下载链接 -->
                <li>
                  <a
                    :href="iosUrl"
                    :class="`iosWrap${theme === 'default' ? '-default' : ''}`"
                    title="BTDUex Exchange App Store Download Link"
                    target="_blank"
                  >
                    <span>Download on the</span>
                    <p>App Store</p></a
                  >
                </li>
                <!-- Android APK 下载链接 -->
                <!-- <li>
                  <a
                    :href="androidUrl"
                    class="androldWrap"
                    title="BTDUex Exchange Android Download Link"
                  >
                    <span>Download on the</span>
                    <p>APK</p>
                  </a>
                </li> -->
                <!-- Google Play 下载链接 -->
                <li>
                  <a
                    :href="googlePlayUrl"
                    :class="`googleWrap${theme === 'default' ? '-default' : ''}`"
                    title="BTDUex Exchange Google Play Download Link "
                    target="_blank"
                  >
                    <span>Available on the</span>
                    <p>Google Play</p>
                  </a>
                </li>
              </ul>
            </div>
            <!-- 下载内容区域 -->
            <div class="content">
              <!-- 左侧手机图片 -->
              <div class="left">
                <img
                  src="@/assets/Refactor/home/app@2x-default.png"
                  alt="BTDUex Exchange Trade Anytime Anywhere"
                  v-if="theme === 'default'"
                />
                <img
                  src="@/assets/Refactor/home/app@2x.png"
                  alt="BTDUex Exchange Trade Anytime Anywhere"
                  v-else
                />
              </div>
              <!-- 右侧功能介绍 -->
              <div class="right" v-if="!$device.mobile">
                <div class="intro">
                  <h3>{{ $t("home.trade.t1") }}</h3>
                  <p>{{ $t("home.trade.t1s") }}</p>
                </div>
                <div class="intro">
                  <h3>{{ $t("home.trade.t2") }}</h3>
                  <p>{{ $t("home.trade.t2s") }}</p>
                </div>
              </div>
            </div>
            
            <!-- 手机端专用功能介绍区域 -->
            <div class="mobile-intro-section">
              <div class="intro intro-1">
                <h3>{{ $t("home.trade.t1") }}</h3>
                <p>{{ $t("home.trade.t1s") }}</p>
              </div>
              <div class="intro intro-2">
                <h3>{{ $t("home.trade.t2") }}</h3>
                <p>{{ $t("home.trade.t2s") }}</p>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
    <!-- 首页下载部分结束 -->
    <!-- <b-footer /> -->
  </div>
</template>

<script>
import { sendWebsocket, closeWebsocket } from "@/lib/utils/socketInit.js"; //找到封装的socket.js文件
import sparkline from "@fnando/sparkline";
import { mapGetters, mapActions } from "vuex";
import myUtils from "@/lib/utils/myutils.js";
import cutOutNum from "@/tool/filters.js";
import animation from "./common/animation.js";
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from "vue-awesome-swiper";

import Links from "./common/links";
import listnone from "@/components/base/listnone.vue";
// Import Swiper styles
import "swiper/css/swiper.css";

import BScroll from "better-scroll";
import { getZendeskLocale } from '@/lib/utils/lang'
import { replaceDomainWithCurrent } from '@/lib/utils/url'

export default {
  data() {
    return {
      hotListTimer: null,
      swiperOption: {
        effect: "coverflow",
        centeredSlides: true,
        initialSlide: 1,
        spaceBetween: "4%",
        slidesPerView: "auto",
        loop: false,
        autoplay: true, // 是否自动播放
        coverflowEffect: {
          rotate: 0,
          stretch: 0,
          depth: 0,
          modifier: 1,
          slideShadows: false
        },
        pagination: {
          // 分页器
          el: ".swiper-pagination"
        }
      },
      swiperOptionNews: {
        effect: "coverflow",
        centeredSlides: true,
        initialSlide: 1,
        spaceBetween: "3.5%",
        slidesPerView: "auto",
        loop: false,
        autoplay: false, // 是否自动播放
        coverflowEffect: {
          rotate: 0,
          stretch: 0,
          depth: 0,
          modifier: 1,
          slideShadows: false
        }
      },
      swiperOptionImg: {
        slidesPerView: "auto",
        loop: true,
        spaceBetween: 0,
        autoplay: {
          delay: 3000, // 自动播放的间隔时间
          disableOnInteraction: false // 用户操作后是否停止自动播放
        }
      },
      dataFile: [], //行情推送
      bannerData: [],
      loading: false,
      // 指示器样式
      spIndicatorStyles1: false,
      // 折线样式
      spLineStyles1: {
        stroke: "#54a5ff"
      },
      noticeData: [],
      url: {
        klineUrl: "/ucenter/web/binance/api/v3/klines",
        bannerUrl: "/ucenter/web/banner/list",
        getIndex: "/ucenter/web/index",
        getRank: "/ucenter/web/index/quote/rank", //获取排行数据
        getAnnouncement: "/ucenter/web/announcement", //通知公告 web
        getNews: "/ucenter/web/mediacoverage/top"
      },
      platformInfoNum: 0,
      platformInfoNum2: 0,
      formInline: {
        email: null
      },
      marketsType: [
        {
          label: this.$t("home.market.remen"),
          id: 0
        },
        // {
        //   label: this.$t("home.market.heyue"),
        //   id: 1,
        // },
        // {
        //   label: this.$t("home.market.xianhuo"),
        //   id: 2,
        // },
        {
          label: this.$t("home.market.zhangfubang"),
          id: 1
        },
        {
          label: this.$t("home.market.diefubang"),
          id: 2
        }
      ],
      marketsActive: 0,
      language: null,
      rules: {
        name: [
          { required: true, message: "You Email Address", trigger: "blur" }
        ]
      },
      newsData: [],
      scroll: null,
      autoScrollInterval: null,
    };
  },
  components: {
    Swiper,
    SwiperSlide,
    Links,
    listnone
  },
  computed: {
    ...mapGetters([
      "userInfo",
      "hasLogin",
      "androidUrl",
      "iosUrl",
      "googlePlayUrl",
      "deviceWidth",
      "theme",
      "registerConfig"
    ]),
    gHomeMarket() {
      return this.$store.state.user.homeMarket;
    },
    swiper() {
      return this.$refs.mySwiper.swiper;
    },
    homeBannerTitle() {
      const title = this.$t("pageContent.home.title");
      // 匹配中英文逗号并在其后添加换行符
      return title.replace(/([,])/g, '$1<br>');
    },
    homeBannerAd() {
      const { newUserRegisterWindowsBalance = '1000 USDT' } = this.registerConfig;
      return this.$t('home.registerAd', { amount: newUserRegisterWindowsBalance })
    }
  },

  watch: {
    gHomeMarket(value) {
      var that = this;
      if (value && value.length > 6) {
        // 推送太快，避免频繁渲染页面数据，影响性能
        myUtils.debounce(function() {
          that.dataFile = value.slice(0, 6);
        }, 1000)();
      } else {
        myUtils.debounce(function() {
          that.dataFile = value;
        }, 1000)();
      }
    },
    dataFile() {
      this.loading = false;

      if (!Array.isArray(this.dataFile)) {
        // 如果不是数组，直接跳过，不修改 localStorage
        return;
      }

      const symboldata = this.dataFile.map(item => {
        const symbol = item.symbol || "";
        const lowSymbol = symbol.toLowerCase();
        return lowSymbol.replace(/\//g, "") + "@ticker";
      });

      localStorage.setItem("symboldata", JSON.stringify(symboldata));
    },
    theme() {
      this.getBanner();
    }
  },
  created() {
    //登录页过来，登录im
    // if (this.$route.query.type) {
    //   if (Number(this.$route.query.type) == 1) {
    //     console.log("执行了im登录");
    //     LocalUserInfo.initFromCookie();
    //     window.RBChatMainUI.doLoginIMServer();
    //   }
    // }
    this.init(); //http行情
    this.getNotice(); //通知公告
    this.getBanner();

    this.hotTimeFn(); //热门
    this.getNewsData();
    if (!this.registerConfig.newUserRegisterWindowsBalance) {
      this.getRegisterConfig()
    }
  },
  mounted() {
    let that = this;
    // window.onresize = () => {
    //   return (() => {
    //     that.deviceWidth = `${document.documentElement.deviceWidth}`;
    //   })();
    // };

    //获取语言环境
    this.language = localStorage.getItem("language");

    // this.initScroll();
    //之前这段逻辑没有做性能节流，页面离开没有回收内存，仅处理这部分逻辑，内部执行的逻辑不知道是啥
    // const onScroll = function() {
    //   var image = document.getElementById("platformInfo");
    //   var imagePosition = image.getBoundingClientRect().top;
    //   var windowHeight = window.innerHeight;
    //   //   console.log(windowHeight,imagePosition,"imagePosition")

    //   if (imagePosition < windowHeight * 0.6 && that.platformInfoNum == 0) {
    //     let timer = setInterval(() => {
    //       if (that.platformInfoNum >= 200) {
    //         that.platformInfoNum = 200;
    //         that.platformInfoNum2 = 0;
    //         clearInterval(timer);
    //         return;
    //       } else {
    //         that.platformInfoNum += that.getRandomInteger(5, 20);
    //       }
    //       if (that.platformInfoNum2 >= 50000000) {
    //         that.platformInfoNum2 = 0;
    //         return;
    //       } else {
    //         that.platformInfoNum2 += that.getRandomInteger(50000, 150000);
    //       }
    //     }, 100);
    //   }
    // };

    animation.bind();
  },
  beforeDestroy() {
    animation.unBind();
    // 页面销毁时关闭ws。因为有可能ws连接接收数据尚未完成，用户就跳转了页面
    // 在需要主动关闭ws的地方都可以调用该方法
    closeWebsocket();
    clearInterval(this.hotListTimer);
    this.destroyScroll();
    this.stopAutoplay();
  },
  methods: {
    ...mapActions('user', ["getRegisterConfig"]),
    toregisterConfig() {
      if (this.registerConfig.newUserRegisterWindowsUrl) {
        window.open(this.registerConfig.newUserRegisterWindowsUrl);
      }
    },
    destroyScroll() {
      if (this.scroll) {
        this.scroll.destroy();
      }
    },
    stopAutoplay() {
      if (this.autoScrollInterval) {
        clearInterval(this.autoScrollInterval);
      }
    },
    initAutoplay() {
      // 自动滚动
      let position = 0;
      const step = 1; // 每次移动的像素
      this.autoScrollInterval = setInterval(() => {
        position += step;
        if (position > this.scroll.maxScrollX) {
          position = 0;
          this.scroll.scrollTo(0, 0, 0); // 重置到开始位置
        } else {
          this.scroll.scrollTo(-position, 0, 300); // 移动到下一位置
        }
      }, 20);
    },
    initScroll() {
      this.$nextTick(() => {
        if (!this.scroll) {
          this.scroll = new BScroll(this.$refs.wrapper, {
            scrollX: true,
            click: true,
            // mouseWheel: true,
            momentum: false,
            bounce: false,
            eventPassthrough: "vertical" // 防止垂直滚动冲突
          });
          this.initAutoplay();
        } else {
          this.scroll.refresh(); //如果dom结构发生改变调用该方法
        }
      });
    },
    hotTimeFn() {
      let _that = this;
      _that.getHotData(true);
      _that.hotListTimer = setInterval(() => {
        // 倒计时结束后需要执行的操作
        _that.getHotData(true);
      }, 5000);
    },
    getNewsData() {
      this.$Server.get(this.url.getNews).then(res => {
        this.newsData = res.data.data;
        console.log("news", res);
      });
    },
    // ws连接成功，后台返回的ws数据，组件要拿数据渲染页面等操作
    wsMessage(data) {
      this.dataFile.map(item => {
        let symbol = item.symbol;
        if (!data.data) return false;
        if (symbol.replace(/\//g, "") == data.data.s) {
          item.price_usd = data.data.w;
          item.percent_change_24h = data.data.P;
          data.data.o < data.data.w ? (item.type = "up") : (item.type = "down");
        }
      });
    },
    // ws连接失败，组件要执行的代码
    wsError() {
      // 比如取消页面的loading
    },
    requstWs(data) {
      // 防止用户多次连续点击发起请求，所以要先关闭上次的ws请求。
      closeWebsocket();
      // 跟后端协商，需要什么参数数据给后台
      // 传送的数据
      const obj = {
        method: "SUBSCRIBE",
        params: data
      };
      // 发起ws请求
      sendWebsocket(
        "wss://wss.BTDUex.com/stream",
        obj,
        this.wsMessage,
        this.wsError
      );
    },
    // 公告按钮
    spData1(len) {
      let data = [];
      for (let i = 0; i <= len - 1; i++) {
        data.push(Math.floor(Math.random() * len));
      }
      return data;
    },
    toNoticeLink() {
      window.open(getZendeskLocale('https://btduex2025.zendesk.com/hc/{locale}/categories/38619804619281-Official-Updates'), '_blank')
    },
    toBannerLink(item) {
      if(item.clickKey === 'h5'){
        if(!this.$store.getters.hasLogin && item.isLogin === 1) {
          this.$router.push({
            name: "login",
            query: {
              redirect: item.links
            }
          });
        } else {
          this.$router.push({
            name: item.links,
          });
        }
      } else {
        window.open(item.links, '_blank');
      }
    },
    marketsTypeChange(id) {
      this.marketsActive = id;
      if (id != 0) {
        clearInterval(this.hotListTimer);
      }
      if (id == 0) {
        this.hotTimeFn();
      } else if (id == 1) {
        this.getUpData();
      } else {
        this.getDownData();
      }
    },
    toTrade(row) {
      this.$router.push({
        name: "futures",
        params: {
          symbol: row.symbol.replace(/\//g, "")
        }
      });
      // this.$message.warning(this.$t("head.t21"));
    },
    onSubmit(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          this.$router.push({
            name: "register",
            params: { email: this.formInline.email }
          });
        } else {
          return false;
        }
      });
    },
    getRandomInteger(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    noPage() {
      this.$message.info(this.$t("home.t32"));
    },
    getNotice() {
      var that = this;
      that.loading = true;
      let noticeParam = {
        pageModel: {
          pageNo: 1,
          pageSize: 10
        }
      };
      that.$Server.post(this.url.getAnnouncement, noticeParam).then(res => {
        that.noticeData = res.data.data;
      });
    },
    getBanner() {
      let that = this;
      let params = {
        // clientType: that.theme === 'dark' ? 4 : 2,
        clientType: that.theme === 'dark' ? 2 : 4, // 后台变化为黑夜是2 白天是4
        language: localStorage.getItem("language")
      };
      that.$Server.post(that.url.bannerUrl, params).then(res => {
        that.bannerData = res.data.data;
      });
    },
    getUpData() {
      let params = {
        isNeedKLine: true
      };
      this.loading = true;
      this.$Server.get("/uswap/api/contractIncreaseList", params).then(res => {
        this.dataFile = res.data.data;
        this.loading = false;
      });
    },
    getDownData() {
      let params = {
        isNeedKLine: true
      };
      this.loading = true;
      this.$Server.get("/uswap/api/contractDeclineList", params).then(res => {
        this.dataFile = res.data.data;
        this.loading = false;
      });
    },
    getHotData(type) {
      if (!type) {
        this.loading = true;
      }
      let params = {
        isNeedKLine: true
      };
      this.$Server.get("/uswap/api/contractHotList", params).then(res => {
        this.dataFile = res.data.data;
        this.loading = false;
      });
    },
    init() {
      var that = this;
      that.$Server.post(that.url.getRank).then(res => {
        if (res.data.code == 0) {
          var resData = res && res.data && res.data.data ? res.data.data : [];
          var fitResData = resData.slice(0, 6);
          fitResData.forEach(ele => {
            ele["percent_change_24h"] = ele.percentChange24h;
            ele["price_usd"] = ele.priceUsd;
          });
          // that.dataFile = fitResData.slice(0, 6);

          console.log(res.data);
        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    drawCharts(row, index, upRate) {
      let lineData = [];
      row.map(item => {
        lineData.push(item.close);
      });
      lineData = lineData.reverse();
      const min = Math.min(...lineData);
      lineData = lineData.map(item => {
        return item - min;
      });
      this.$nextTick(function() {
        const stroke = upRate > 0 ? "rgba(46,175,112,1)" : "rgba(227,73,73,1)";
        const fill =
          upRate > 0 ? "rgba(46,175,112,0.15)" : "rgba(227,73,73,0.18)";
        const updatingChart = $(`#sparkline${index}`).peity("line", {
          width: 188,
          height: 30,
          stroke,
          fill
        });
        updatingChart.text(lineData).change();
      });
      /* console.log("lineData.toString()", lineData.toString());
      return lineData.toString();*/
    }
  }
};
</script>

<style lang="less" scoped>


@keyframes shake {
  0% {
    background-position: 100% 210%;
  }

  25% {
    background-position: 100% 120%;
  }

  75% {
    background-position: 100% 300%;
  }

  100% {
    background-position: 100% 210%;
  }
}

@keyframes colorChangeDown {
  0% {
    color: var(--down-color);
  }

  100% {
    color: var(--font-black);
  }
}

@keyframes colorChangeUp {
  0% {
    color: var(--up-color);
  }

  100% {
    color: var(--font-black);
  }
}

.m-btn {
  opacity: 0.95;

  &:hover {
    opacity: 0.85;
  }

  &:active {
    opacity: 1;
  }
}

.home-wrap {
  background: var(--background-pure-white);
  .transparent-header {
    background: transparent;
    box-shadow: none;

    ::v-deep .right-content {
      .divider {
        background: var(--font-white);
        opacity: 0.13;
      }

      .download-txt {
        color: var(--font-white);
      }

      .lang-opts {
        span {
          color: var(--font-white);
        }
      }
    }

    ::v-deep .login-register-wrap {
      button {
        color: var(--font-white);
        border-color: var(--font-white);

        &:hover {
          background: var(--primary-blue);
        }
      }
    }
  }
}

.m-btn {
  height: 32px;
  background: var(--background-primary-color);
  border-radius: 16px;
  padding: 5px 16px;
  font-size: 14px;
  font-weight: 400;
  color: var(--font-white);
  line-height: 22px;
}

.banner-wrap {
  background: var(--background-pure-white);
  .bac {
    background: url(~@/assets/Refactor/home/Overview.png) no-repeat top right;
    background-size: contain;          
    background-color: var(--background-pure-white);           
    image-rendering: crisp-edges;      
    padding: 295px 0;
    background-size: 731px 761px;
    @media screen and (max-width: 768px) {
      background-size: 90% auto !important;
    }
    
    // animation: shake 8s cubic-bezier(1, 1.01, 0.04, 0.02) infinite;
    .banner-title {
      margin: 0;
      width: 50%;
      font-size: 50px;
      // font-weight: 300;
      color: var(--font-light-white);
      margin-bottom: 48px;
      line-height: 62px;
      white-space: pre-line;
    }
    .el-form--inline .el-form-item {
      margin-bottom: 0;
      margin-right: 0;
    }
    /deep/ .banner-ad {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-top: 48px;
      cursor: pointer;
      > img {
        width: 48px;
      }
      .ad {
        font-size: 32px;
        font-weight: 500;
        color: var(--text-primary-color);
        display: inline-block;
        > span {
          color: var(--primary-text-color);
        }
      }
    }
  }
  .bac-default {
    background-image: url("~@/assets/Refactor/home/Overview-default.png");
  }

  h4 {
    font-size: 50px;
    color: var(--primary-blue);
  }

  .banner-form-inline {
    display: inline-flex;
    justify-content: left;
    // border: 1px solid var(--border-dark);
    border-radius: 15px;
    overflow: hidden;
    .banner-form {
      position: relative;
      border-radius: 25px;
      border: 2px solid rgba(255, 255, 255, 0.40);
      background-color: var(--button-info-bg);
      display: flex;
      align-items: center;
      justify-content: space-between;
      .el-input {
        width: 310px;
      }
    }
    @media screen and (max-width: 768px) {
      border-radius: 1.1867rem !important;
      background-color: #1A1A1A !important;
      // border: solid 2px var(--border-grey);
    }
    /deep/ .el-input__inner {
      height: 50px;
      line-height: 50px;
      width: 310px;
      border: none;
      background: none;
      font-size: 16px;
      color: var(--font-light-white);
    }

    /deep/ .el-input__inner::-webkit-input-placeholder {
      /* 使用webkit内核的浏览器 */
      color: var(--font-muted);
    }

    .banner-form-submit {
      display: inline-block;
      border-radius: 22px !important;
      background-color: var(--button-success-bg) !important;
      font-size: 20px;
      font-weight: 500;
      height: 48px;
      right: 1px;
      position: relative;
      min-width: 104px;
      color: #000000 !important;
      border: 1px solid var(--button-success-bg) !important;
    }
    @media screen and (max-width: 768px) {
      .banner-form-submit {
       border-radius: 1.1867rem !important;
      }
    }

    // .banner-form-submit:hover {
    //   background-color: var(--button-banner-hover) !important;
    //   color: var(--button-banner-color) !important;
    // }

    // .banner-form-submit:focus {
    //   background-color: var(--button-banner-bg) !important;
    //   color: var(--button-banner-color) !important;
    // }
  }

  @media screen and (max-width: 768px) {
    .bac {
      padding: 10rem 0 20px;
      background: url("~@//assets/Refactor/home/Overview.png") no-repeat;
      background-position: center top;
      background-size: 8.8rem 6.4rem;
      height: auto;
      .banner-title {
        width: 100%;
        font-size: 0.8533rem;
        line-height: 1.0133rem;
        margin-bottom: 0.8533rem;
        text-align: center;
        white-space: nowrap;
      }
    }

    .desc {
      font-size: 0.64rem;
      margin-bottom: 0.8533rem;
    }

    .banner-form-inline {
      // width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border: 1px solid #757575;
      box-sizing: border-box;
      margin: 0 20px;
      max-width: 500px;
      .el-form-item {
        flex: 1;
      }
      /deep/ .el-form-item__content {
        width: 100%;
        // margin: 0 20px;
        .banner-form {
          display: flex;
          border-width: 1px;
          align-items: center;
          button {
            margin: 0;
          }
          .el-input {
            flex: 1;
            width: auto;
          }
        }
      }

      /deep/ .el-input__inner {
        width: 100%;
        height: 1.2267rem;
        font-size: 0.3733rem;
        border-color: var(--border-light);
      }

      // /deep/ .el-form-item {
      //   &:first-child {
      //     flex: 1;
      //   }
      //   &:last-child {
      //     margin-bottom: 0 !important;
      //     min-width: 2.56rem;
      //   }
      // }

      /deep/ .banner-form-submit {
        font-size: 0.3733rem;
        height: 1.0733rem;
        margin: 0;
        padding: 0 0.4rem !important;
        border-radius: 1.1867rem !important;
        min-width: 2.56rem;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        margin-right: 5px;
      }
    }
  }
}

.banner-trade {
  background: url("~@/assets/imgsV2/banner-large.png") no-repeat var(--background-dark);
  background-size: auto 100%;
  background-position: 100% 0;
  // .bac {
  //   background: transparent;
  // }
  @media screen and (min-width: 1920px) {
    & {
      background-size: 1920px 100%;
      background-position: center bottom;
    }
  }
  @media screen and (max-width: 1200px) {
    & {
      background-size: auto 100%;
      background-position: 80% 0;
    }
  }
}

.notice-wrap {
  height: 20px;
  padding: 60px 0 20px 0;
  background-color: var(--background-pure-white);
  @media screen and (max-width: 768px) {
    padding: 0.8533rem 0 0.5067rem 0;
    .notice-info a {
      font-size: 0.3733rem !important;
    }
  }
  .notice-info {
    a {
      font-size: 14px;
      line-height: 20px;
      color: var(--font-title);

      &:hover {
        color: var(--font-primary-color);
      }
    }
  }

  .notice-info {
    flex: 1;
    height: 20px;
    padding: 0 16px;
    // background: url(~@/assets/imgsV2/icon-notice20x20.png) no-repeat 15px center;
    background-size: 20px;
  }

  .notice-content {
    position: relative;
    display: flex;
    align-items: center;
    > i {
      font-size: 20px;
      color: var(--text-primary-color);
    }
    .notice-icon {
      width: 1em;
      height: 1em;
      vertical-align: -0.15em;
      fill: currentColor;
      overflow: hidden;
    }
  }

  /deep/ .el-carousel__indicators {
    display: none;
  }

  @media screen and (max-width: 768px) {
    height: 0.5333rem;

    a {
      display: inline-block;
      font-size: 0.3733rem;
      height: 0.533rem;
      overflow: hidden;
      line-height: 0.533rem;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 6.666rem;
    }

    .notice-info {
      height: 0.5333rem;
      background-size: 0.5333rem;
      padding: 0 0.4rem;
      padding-left: 1.0933rem;
      background-position-x: 0.4rem;
    }
  }
}
.more-link-center {
  text-align: center;
  padding-top: 0.3733rem;
  .moreLink {
    position: relative;
    padding-left: 0.32rem;
  }
}
.moreLink {
  position: absolute;
  font-size: 16px;
  right: 16px;
  top: 0;
  z-index: 2;
  display: inline-block;
  // background: url(~@/assets/imgsV2/icon-right-blue@2x.png) no-repeat right
  //   center;
  background-size: 6px;
  // padding-right: 14px;
  font-weight: 400;
  color: var(--text-primary-color);

  &:hover {
    color: var(--font-white);
  }
  @media screen and (max-width: 768px) {
    font-size: 0.3733rem !important;
    right: 0.4267rem;
    line-height: 0.88rem;
    padding-right: 0.32rem;
    background-size: 0.16rem;
  }
}
.slide-wrap {
  margin-bottom: 0;
  padding-bottom: 40px;
  background-color: var(--background-pure-white);

  .slide-content {
    ul {
      display: flex;
      gap: 20px;
      justify-content: flex-start;

      li {
        width: 25%;
        overflow: hidden;
        border-radius: 12px;
        border: 1px solid var(--border-color);
        &:last-child {
          padding-right: 0;
        }

        img {
          width: 100%;
        }
      }
    }
    
    // 单个li显示样式
    .single-item-list {
      padding: 0 16px;
      display: flex;
      justify-content: center;
      
      li {
        width: 100%;
        max-width: 600px;
        height: 200px;
        overflow: hidden;
        
        a {
          display: block;
          width: 100%;
          height: 100%;
        }
        
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 25px;
          border: 1px solid var(--border-color);
        }
      }
    }
  }

  @media screen and (max-width: 768px) {
    margin-bottom: 1.28rem;

    .slide-body {
      width: 10rem;
      height: 4rem;
      overflow: hidden;
    }

    .swiper {
      width: 10rem;
    }

    .swiper-container {
      height: 4rem;

      /deep/ .swiper-pagination-bullet {
        border-radius: 1px;
        width: 0.106rem;
        height: 0.106rem;
        margin: 0 0.053rem;
      }
    }
    
    // 手机端单个li显示样式
    .single-item-list {
      padding: 0 0.4rem;
      
      li {
        width: 100%;
        height: 4rem;
        overflow: hidden;
        
        a {
          display: block;
          width: 100%;
          height: 100%;
        }
        
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 0.5333rem;
          border: 1px solid var(--border-color);
        }
      }
    }
    
    .swiper-pagination {
      position: relative;
    }

    .swiper-slide {
      width: 7.4667rem;
      height: 3.4667rem;
      margin-bottom: 0.5rem;
      overflow: hidden;
      a {
        width: 7.4667rem;
        height: 3.4667rem;
      }
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
}
.other-wrap {
  padding: 44px 0;
  background: var(--background-light-grey);
  .other-wrapper {
    position: relative;
    overflow: hidden;
    white-space: nowrap;
    .swiper-slide {
      width: auto;
      padding: 0 40px;
      height: 24px;
      img {
        height: 100%;
      }
    }
  }
  .other-content {
    display: inline-block;
    white-space: nowrap;
    li {
      height: 32px;
      display: inline-block;
      padding: 0 40px;
      img {
        height: 100%;
      }
    }
  }
  @media screen and (max-width: 768px) {
    padding: 0.64rem 0;

    .other-wrapper {
      .swiper-slide {
        height: 0.8rem;
        padding: 0 0.6667rem;
      }
    }
  }
}
.intro-wrap {
  background: var(--background-table-row);

  .markets-info,
  .platform-info {
    display: flex;
    justify-content: center;
    align-items: center;

    ul {
      display: flex;
      justify-content: space-between;
    }
  }

  .platform-info {
    height: 500px;

    .content {
      .title {
        font-size: 48px;
        font-weight: bold;
        color: rgba(0, 0, 0, 0.85);
        margin-bottom: 24px;
      }

      .desc {
        font-size: 14px;
        font-weight: 400;
        color: rgba(0, 0, 0, 0.85);
        line-height: 17px;
        margin-bottom: 86px;
      }

      ul li {
        width: 30%;

        .item-title {
          font-size: 60px;
          font-weight: bold;
          color: rgba(0, 0, 0, 0.85);
          line-height: 73px;
          margin-bottom: 24px;
          white-space: nowrap;
        }

        .item-desc {
          font-size: 14px;
          font-weight: 400;
          color: rgba(0, 0, 0, 0.85);
          line-height: 17px;
        }
      }
    }
  }

       .markets-info {
       background: var(--background-pure-white);
       padding-top: 0;
       padding-bottom: 80px;

       .title {
         font-size: 32px;
         font-weight: 500;
         color: var(--font-title);
         line-height: 38px;
         margin-bottom: 24px;
       }

    .desc {
      font-size: 14px;
      font-weight: 400;
      color: rgba(0, 0, 0, 0.85);
      line-height: 17px;
      margin-bottom: 64px;
    }

    .currencyList {
      @media screen and (max-width: 768px) {
        padding: 0 0.4rem;
      }
          .currencyType {
           margin-bottom: 22px;
           display: flex;
           align-items: center;
           justify-content: space-between;


           .currencyType-left {
             width: 85%;
             display: flex;
             align-items: center;
            //  flex-wrap: wrap;

             a {
               color: var(--font-subtitle);
               font-size: 16px;
               display: inline-block;
               margin-right: 28px;
               padding: 8px 20px;
               border-radius: 36px;
               transition: all 0.3s ease;

               &.active {
                 background-color: var(--button-register-bg);
                 color: var(--font-black);
                 font-weight: 500;
               }
             }

             .viewMoreBtn {
               color: var(--font-white);
               font-size: 0.2rem;
               display: inline-block;
               padding: 8px 9px;
               border-radius: 36px;
               border: 1px solid var(--font-white);
               background: transparent;
               transition: all 0.3s ease;
               text-decoration: none;
               margin-right: 0;

               .iconfont {
                 margin-left: 8px;
                 font-size: 16px;
               }

               &:hover {
                 background-color: var(--font-white);
                 color: var(--font-black);
               }
             }
             
           }

            .currencyType-right {
              width: 15%;
              text-align: end;
              @media screen and (max-width: 768px) {
                display: none;
              }
             .viewMoreBtn {
               color: var(--font-white);
               font-size: 0.2rem;
               display: inline-block;
               padding: 8px 20px;
               border-radius: 36px;
               border: 1px solid var(--font-white);
               background: transparent;
               transition: all 0.3s ease;
               text-decoration: none;

               .iconfont {
                 margin-left: 8px;
                 font-size: 16px;
               }

               &:hover {
                color: var(--background-pure-black);
                border-color: var(--border-primary-color);
                background-color: var(--border-primary-color);
               }
             }
           } 
         }

        .transactionBtn {
          padding: 9px 16px !important;
          // background: var(--font-dark-black) !important;
          color: var(--text-action-color) !important;
          // border-radius: 16px !important;
          line-height: 14px;
          height: auto;

          &:hover {
            // background: var(--primary-color) !important;
            color: var(--button-register-bg) !important;
          }
        }

      .up {
        animation: colorChangeUp 0.3s;
      }

      .down {
        animation: colorChangeDown 0.3s;
      }

      .add {
        color: var(--trend-up);
      }

      .reduce {
        color: var(--trend-down);
      }
      .faRate {
        direction: ltr;
        text-align: right;
        display: inline-block;
      }

      /deep/ .el-table::before {
        display: none;
      }
     
      /deep/ .el-table {
        background-color: var(--background-pure-white) !important;
        border-collapse: separate !important;
        border-spacing: 0 8px !important;
        overflow: hidden;
        .el-table_body{
          -webkit-border-vertical-spacing: 10px !important;
        }
        
      }
      /deep/ .el-table__body{
        -webkit-border-vertical-spacing: 10px !important;
      }
      /deep/ .el-table th {
        background-color: var(--background-pure-white) !important;
      }

      /deep/ .el-table td {
        border-radius: 0 !important;
        position: relative;
      }

      /deep/ .el-table__row {
        background-color: transparent !important;
        border-radius: 20px !important;
        overflow: hidden !important;
      }

      /deep/ .el-table__row td:first-child {
        border-start-start-radius: 20px !important;
        border-end-start-radius: 20px !important;
     
      }

      /deep/ .el-table__row td:last-child {
        border-start-end-radius: 20px !important;
        border-end-end-radius: 20px !important;
     
      }

      .price-text {
        color: var(--font-title);
        font-weight: 500;
      }

      /deep/ .el-table .cell {
        padding-left: 0;
        font-size: 16px;
        line-height: 15px;
        color: var(--font-title);
      }

      /deep/ .el-table .el-table__cell.is-right {
        padding-right: 0;
      }

      /deep/ .el-table th > .cell {
        font-size: 14px;
        font-weight: 400;
        line-height: 22px;
        color: var(--font-subtitle);
      }

      /deep/ .el-table--enable-row-hover .el-table__body tr:hover > td {
        background-color: var(--background-table-hover) !important;
        border: none !important;

        // @media screen and (max-width: 768px) {
        //   background-color: var(--background-table-hover) !important;
        //   border: none !important;
        // }
      }
      // 添加鼠标悬浮手型指针样式
      /deep/ .el-table__body tr {
        cursor: pointer;
      }
      /deep/ .el-table tr{
        cursor: pointer !important;
        background-color: var(--background-tablecell-bg) !important;
      }
      /deep/ .el-table td {
        padding: 18px 0;
      }

      /deep/ .el-table th {
        padding: 0;
        padding-right: 16px;
        color: var(--font-subtitle);
      }

      /deep/ .el-table tr td,
      /deep/ .el-table tr th {
        &:first-child {
          padding-left: 16px;
        }

        &:last-child {
          padding-right: 16px;
        }
      }

      /deep/ .el-table td,
      /deep/ .el-table th.is-leaf {
        border-bottom: 0;
      }

      .coin-info {
        display: flex;
        align-items: center;

        img {
          width: 28px;
          height: 28px;
          margin-right: 10px;
        }

        .name {
          font-size: 16px;
          font-weight: 500;
          color: var(--font-dark-black);
          line-height: 19px;
        }
      }
    }

    ul {
      li {
        text-align: left;
        width: 25%;
        height: 136px;
        box-sizing: border-box;
        padding-top: 24px;

        .coin-info {
          display: flex;
          align-items: top;

          img {
            width: 32px;
            height: 32px;
            margin-right: 12px;
          }

          .name {
            font-size: 16px;
            font-weight: bold;
            color: rgba(0, 0, 0, 0.85);
            line-height: 24px;
          }

          .trend-wrapper {
            padding-right: 16px; // 给右边留出空隙
          }

          .trend {
            font-size: 16px;
            font-weight: bold;
            color: var(--trend-up);
            line-height: 24px;
          }

          .add {
            color: var(--trend-up);
          }

          .reduce {
            color: var(--trend-down);
          }
        }

        .price {
          padding-left: 44px;
          font-size: 30px;
          font-weight: 500;
          color: rgba(0, 0, 0, 0.85);
          line-height: 30px;
          margin-bottom: 4px;
        }

        .cny-wrap {
          padding-left: 44px;
          font-size: 16px;
          font-family: Helvetica;
          font-weight: 500;
          color: rgba(0, 0, 0, 0.45);
          line-height: 24px;
        }
      }
    }
  }

  .why-info {
    padding: 80px 0 60px;
    color: var(--font-title);
    h2 {
      font-size: 48px;
      line-height: 57px;
      font-weight: 500;
      margin-bottom: 80px;
      text-align: center;
    }

    .sliders {
      padding: 0 16px;

      ul {
        display: flex;
        justify-content: space-between;

        li {
          padding-right: 54px;
          width: 25%;
          text-align: center;
          .imgcon {
            margin-bottom: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            img {
              width: 120px;
              height: 120px;
            }
            .icon {
              width: 120px;
              height: 120px;
              display: flex;
              align-items: center;
              justify-content: center;
              border-radius: 999px;
              background-color: var(--primary-color);
              > i {
                font-size: 52px;
              }
            }
          }

          h3 {
            margin-bottom: 12px;
            font-size: 20px;
            line-height: 24px;
            font-weight: 500;
            color: var(--font-title);
          }

          p {
            font-size: 16px;
            font-weight: 400;
            color: var(--font-subtitle);
            line-height: 19px;
          }

          &:last-child {
            padding-right: 0;
          }

          @media screen and (max-width: 768px) {
            width: 100% !important;
            // max-width: 700px;
            padding-right: 0;
            margin-bottom: 40px;
            
            .imgcon {
              margin-bottom: 20px;
              
              img {
                width: 100px;
                height: 100px;
              }
              .icon {
                width: 100px;
                height: 100px;
                > i {
                  font-size: 48px;
                }
              }
            }
            
            h3 {
              font-size: 18px;
              line-height: 22px;
              margin-bottom: 12px;
            }
            
            p {
              font-size: 15px;
              line-height: 18px;
            }
            
            &:last-child {
              margin-bottom: 0;
            }
          }
        }

        @media screen and (max-width: 768px) {
          flex-direction: column;
          align-items: center;
          padding: 0 0.91rem;
        }
      }
    }
  }

  .ecology-info {
    padding-top: 80px;
    padding-bottom: 120px;
    color: var(--font-dark-black);
    background: url("~@/assets/imgsV2/ecologybg.png") no-repeat right 150px;
    background-size: 70% 70%;

    h2 {
      font-size: 56px;
      font-weight: 500;
      margin-bottom: 60px;
    }

    .sliders {
      padding: 0 16px;
      padding-bottom: 40px;
      background: url("~@/assets/imgsV2/ecologybg@2x.png") no-repeat;
      background-size: 467px 441px;
      background-position: 90% bottom;

      ul {
        li {
          padding-left: 100px;
          position: relative;
          height: 84px;
          margin-bottom: 60px;

          &:last-child {
            margin-bottom: 0;
          }

          img {
            width: 84px;
            height: 84px;
            position: absolute;
            left: 0;
          }

          h3 {
            margin-bottom: 8px;
            font-size: 24px;
            font-weight: 500;
            color: var(--font-dark-black);
            padding-top: 10px;
          }

          p {
            font-size: 14px;
            font-weight: 400;
            color: var(--font-default-color);
            line-height: 20px;
          }
        }
      }
    }
  }

  .news-info {
    padding-bottom: 120px;
    padding-top: 80px;

    h2 {
      font-size: 48px;
      line-height: 57px;
      font-weight: 500;
      margin-bottom: 40px;
      color: var(--font-title);
      position: relative;
    }

    .sliders {
      padding: 0 16px;

      ul {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        li {
          padding-right: 30px;
          .newsbody {
            border: 1px solid var(--border-color);
            border-radius: 8px;
            height: 100%;
          }

          .imgcon {
            text-align: center;
            margin-bottom: 24px;
            background: rgba(225, 241, 255, 0.349);
            border-radius: 8px;
            overflow: hidden;

            img {
              width: 100%;
              font-size: 0;
            }
          }

          .intro {
            padding: 0 20px 20px;
          }

          p {
            font-size: 20px;
            font-weight: 400;
            color: var(--font-black);
            line-height: 28px;
          }

          a {
            color: var(--font-black);

            &:hover {
              color: var(--font-primary-color);
            }
          }

          &:last-child {
            padding-right: 0;
          }
        }
      }
    }

    @media screen and (max-width: 768px) {
      padding-top: 0.8533rem;
      margin-bottom: 1.0667rem;
      padding-bottom: 0;
      h2 {
        font-size: 0.7467rem;
        margin-bottom: 0.64rem;
        line-height: 0.88rem;
        padding: 0 0.4267rem;
      }

      .sliders {
        padding: 0;
        ul {
          display: block;

          li {
            width: 100%;
            margin-bottom: 0.32rem;
            padding-right: 0;

            .imgcon {
              margin-bottom: 0.4267rem;
              border-radius: 0.16rem;
            }

            .intro {
              padding: 0 0.32rem 0.32rem;
            }

            p {
              font-size: 0.48rem;
              line-height: 0.6667rem;
            }
          }
        }
      }

      .swiper-slide {
        height: 5.8667rem;
        width: 7.68rem;
        border: 1px solid var(--border-color);
        border-radius: 0.32rem;
        overflow: hidden;
        .imgcon {
          width: 7.68rem;
          height: 4rem;
          border-radius: 0.32rem;
          overflow: hidden;
          img {
            height: 100%;
            width: 100%;
            border-radius: 20px;
          }
        }
        .intro {
          font-size: 0.4267rem;
          padding: 0.32rem;
          color: var(--font-title);
          line-height: 0.6133rem;

          a {
            display: inline-block;
            color: var(--font-title);
            overflow: hidden;
            text-overflow: ellipsis; /* 超出部分省略号 */
            word-break: break-all; /* break-all(允许在单词内换行。) */
            display: -webkit-box; /* 对象作为伸缩盒子模型显示 */
            -webkit-box-orient: vertical; /* 设置或检索伸缩盒对象的子元素的排列方式 */
            line-clamp: 2; /* 显示的行数 */
            max-height: 1.2267rem; /* 设置最大高度，根据行高，要几行乘以几倍 */
          }
        }
      }
    }
  }

  .team-info {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 500px;
    background-color: var(--background-color);

    .content {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      background: var(--background-color) url("~@/assets/imgsV1/home4@2x.png") no-repeat;
      background-position: 93% 0px;
      background-size: 342px auto;
      padding-bottom: 140px;
    }

    .title {
      font-size: 48px;
      font-weight: bold;
      color: rgba(0, 0, 0, 0.85);
      line-height: 59px;
      margin-bottom: 24px;
    }

    .desc {
      width: 700px;
      font-size: 14px;
      font-weight: 400;
      color: rgba(0, 0, 0, 0.85);
      line-height: 17px;
      margin-bottom: 48px;
    }

    /* .m-btn {
      min-width: 160px;
      background: var(--primary-blue);
      box-shadow: 0px 6px 12px -3px rgba(26, 115, 242, 0.47);
    } */
  }

  .protect-info {
    height: 500px;
    background-color: var(--background-color);

    .content {
      background: url("~@/assets/imgsV1/home3@2x.png") no-repeat;
      background-position: 93% 90px;
      background-size: 401px auto;

      .title {
        font-size: 48px;
        font-weight: bold;
        color: rgba(0, 0, 0, 0.85);
        line-height: 59px;
        /* text-align: right; */
      }

      .desc {
        width: 600px;
        font-size: 14px;
        font-weight: 400;
        color: rgba(0, 0, 0, 0.85);
        line-height: 17px;
      }
    }
  }

  .overseas-chain,
  .protect-info,
  .block-chain {
    display: flex;
    align-content: center;
    justify-content: center;

    .content {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
    }

    .title {
      color: var(--font-secondary);
      font-size: 38px;

      em {
        color: var(--primary-blue);
        font-weight: inherit;
        font-style: normal;
      }
    }

    .desc {
      font-size: 24px;
      color: var(--font-hint);
      line-height: 1.4;
      margin: 24px 0 48px 0;
    }

    /* .m-btn {
      min-width: 160px;
      background: var(--primary-blue);
      box-shadow: 0px 6px 12px -3px rgba(26, 115, 242, 0.47);
    } */
  }

  .block-chain {
    height: 500px;
    background-color: var(--background-section);

    .content {
      position: relative;
      background: var(--background-section) url("~@/assets/imgsV1/home5@2x.png") no-repeat;
      background-position: center right;
      background-size: auto 280px;

      .title {
        font-size: 48px;
        font-weight: bold;
        color: rgba(0, 0, 0, 0.85);
        line-height: 59px;
        margin-bottom: 24px;
      }

      .desc {
        width: 600px;
        font-size: 14px;
        font-weight: 400;
        color: rgba(0, 0, 0, 0.85);
        line-height: 17px;
        margin-bottom: 48px;
      }
    }
  }

  .overseas-chain {
    height: 500px;

    .content {
      background: var(--background-section) url("~@/assets/imgsV1/home2@2x.png") no-repeat;
      background-position: 94% 83px;
      background-size: 388px auto;

      .title {
        width: 600px;
        height: 177px;
        font-size: 48px;
        font-weight: bold;
        color: rgba(0, 0, 0, 0.85);
        line-height: 59px;
        /* text-align: right; */
      }

      .desc {
        font-size: 14px;
        font-weight: 400;
        color: rgba(0, 0, 0, 0.85);
        line-height: 17px;
      }
    }
  }

  .start-trade {
    /* background: url("~@/assets/imgs/home/img_6@2x.png") no-repeat;
    background-position: bottom center;
    background-size: 100% 350px; */
    padding-top: 80px;
    display: flex;
    justify-content: center;
    align-items: end;
    background: var(--background-pure-white);

    .sides {
      padding: 0 16px;
    }

    h2 {
      text-align: center;
      font-size: 48px;
      line-height: 57px;
      font-weight: 500;
      color: var(--font-light-white);
      margin-bottom: 60px;
    }
    .btnWrap {
      span {
        color: var(--font-muted);
        font-size: 14px;
        line-height: 17px;
      }
      p {
        color: var(--font-light-white);
        font-size: 22px;
        line-height: 26px;
      }
      margin-bottom: 60px;
      
      ul {
        display: flex;
        justify-content: center;
        li {
          width: 30%;
          height: 66px;
          border-radius: 10px;
          cursor: pointer;
          border: 1px solid var(--border-tag-gray);
          &:hover {
            background-color: var(--background-tablecell-bg);
            border-color: var(--background-tablecell-bg);
          }
          margin: 0 14px;
        }
        a {
          display: flex;
          background-size: 33px 40px;
          background-position: 24px center;
          background-repeat: no-repeat;
          height: 66px;
          padding-left: 78px;
          cursor: pointer;
          flex-direction: column;
          justify-content: center;
        }

        .iosWrap {
          background-image: url(~@/assets/imgsV2/apple@2x.png);
        }
        .iosWrap-default {
          background-image: url(~@/assets/imgsV2/apple@2x-default.png);
        }

        .androldWrap {
          background-image: url(~@/assets/imgsV2/anzhuo@2x.png);
        }

        .googleWrap {
          background-image: url(~@/assets/imgsV2/google-play@2x.png);
        }
        .googleWrap-default {
          background-image: url(~@/assets/imgsV2/google-play@2x-default.png);
        }
      }
    }
    
    // 手机端专用区域样式
    .mobile-intro-section {
      display: block;
      padding: 0 0.4rem;
      margin-bottom: 0.64rem;
      position: relative;
      height: 260px;

      .intro {
        width: 47%;
        margin-bottom: 0.5333rem;
        padding: 0.34rem;
        border-radius: 0.4rem;
        background-color: #141414;
        backdrop-filter: blur(20px);

        &:nth-child(1) {
          position: absolute;
          top: -1.7rem;
          left: 0rem;
          z-index: -72;
        }
        &:nth-child(2) {
          position: absolute;
          top: 1.8rem;
          left: 4rem;
        }
        h3 {
          font-size: 16px;
          margin-bottom: 0.32rem;
          font-weight: 600;
          color: var(--font-white);
        }

        p {
          font-size: 14px;
          line-height: 0.48rem;
          color: #909090;
        }

        &:last-child {
          margin-bottom: 0;
        }
      }
      
      // Web端隐藏
      @media screen and (min-width: 769px) {
        display: none;
      }
    }
    .content {
      width: 100%;
      overflow: hidden;
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      

      p {
        font-size: 14px;
        font-weight: 400;
        line-height: 20px;
      }

      .right {
        padding-left: 100px;

        .intro {
          padding: 24px;
          // border: 1px solid var(--border-grey);
          border-radius: 10px;
          &:first-child {
            margin-bottom: 40px;
          }
          p {
            font-size: 14px;
            color: var(--font-muted);
            white-space: pre-line; // 让换行符生效
          }
        }

        h3 {
          margin-bottom: 12px;
          font-size: 24px;
          font-weight: 400;
          color: var(--font-light-white);
        }
      }

      .left {
        img {
          width: 386px;
        }
      }
    }
  }

  @media screen and (max-width: 768px) {
           .markets-info {
         padding-bottom: 0.8rem;

         .title {
           font-size: 0.5333rem;
           line-height: 0.64rem;
           margin-bottom: 0.64rem;
           padding: 0 0.4rem;
           font-weight: 500;
         }

        .currencyList .currencyType {
          margin-bottom: 0.4267rem;
          // padding: 0 0.4rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;

          .currencyType-left {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            width: 100%;

            a {
              font-size: 0.3733rem;
              margin-right: 0.5333rem;
              padding: 0.1133rem 0.3333rem;
              border-radius: 0.96rem;
              transition: all 0.3s ease;

              &.active {
                background-color: var(--button-register-bg);
                color: var(--font-black);
                font-weight: 600;
              }
            }
          }

        }

        // 空状态样式
        .empty-state {
          margin: 2rem 0;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        // 手机端View More按钮样式
        .mobile-view-more {
          text-align: left;
          margin-top: 0.4rem;
          padding: 0 0.4rem;
          
          .viewMoreBtn {
            color: var(--font-white);
            font-size: 0.32rem;
            border-radius: 0.96rem;
            border: 1px solid var(--font-white);
            background: transparent;
            transition: all 0.3s ease;
            text-decoration: none;
            padding: 0.1733rem 0.48rem;
            display: inline-block;

            &:hover {
              background-color: var(--font-white);
              color: var(--font-black);
            }
          }
        }

      .sides {
        padding: 0 0;
      }

        .currencyList {
          /deep/ .el-table th > .cell {
          font-size: 0.32rem;
          line-height: 0.4rem;
          padding-bottom: 0.1067rem;
        }

        /deep/ .el-table {
          background-color: var(--background-pure-white) !important;
          border-collapse: separate !important;
          border-spacing: 0 8px !important;
          overflow: hidden;
        }

        /deep/ .el-table th {
          background-color: var(--background-pure-white) !important;
        }

        /deep/ .el-table td {
          padding: 0.3733rem 0;
          background-color: var(--background-table-row) !important;
          border: none !important;
        }

        /deep/ .el-table__row {
          background-color: transparent !important;
        }

        /deep/ .el-table__row td:first-child {
        border-start-start-radius: 40px !important;
        border-end-start-radius: 40px !important;
     
      }

      /deep/ .el-table__row td:last-child {
        border-start-end-radius: 40px !important;
        border-end-end-radius: 40px !important;
     
      }

        /deep/ .el-table .cell {
          font-size: 14px;
          line-height: 0.5867rem;
          font-weight: 500;
          white-space: nowrap;
          color: var(--font-title);
        }
        /deep/ .el-table--enable-row-hover .el-table__body tr:hover > td {
          background-color: var(--background-table-hover) !important;
        }

        .lastAction {
          visibility: hidden;
        }

        .trend-wrapper {
          padding-right: 0.32rem; // 手机端给右边留出空隙
        }

        .coin-info .name {
          font-size: 14px;
          line-height: 0.64rem;
        }
        
        // 手机端表格空状态样式
        .empty-state {
          margin: 1rem 0;
          display: flex;
          justify-content: center;
          align-items: center;
        }

          .coin-info img {
            height: 0.64rem;
            width: 0.64rem;
            margin-right: 0.2133rem;
          }
        }
      }
    }

    .why-info {
      padding: 0.8rem 0;
      padding-bottom: 0;

      h2 {
        text-align: center;
        font-size: 0.7467rem;
        line-height: 0.88rem;
        margin-bottom: 1.0667rem;
        font-weight: 500;
        padding-left: 0;
      }

      .sliders {
        padding: 0;

        ul {
          display: flex;
          // flex-wrap: wrap;
          // justify-content: flex-start;

            li {
              border-radius: 12px;
              background-color: var(--background-tablecell-bg);
              width: 20%;
              padding: 20px  25px;
              margin-bottom: 20px;
              margin-right: 0;
              cursor: pointer;

              @media screen and (max-width: 768px) {
                border-radius: 25px;
              }

              &:hover{
                background-color: var(--background-table-hover);
              }
             
            &:last-child {
              padding-right: 0.4rem;
            }
            .imgcon {
              margin-bottom: 0.32rem;
              .icon {
                width: 1.7067rem;
                height: 1.7067rem;
                > i {
                  font-size: 48px;
                }
              }
            }

            .imgcon img {
              width: 1.7067rem;
              height: 1.7067rem;
            }

            h3 {
              font-size: 24px;
              line-height: 0.64rem;
              margin-bottom: 0.32rem;
              font-weight: 500;
            }

            p {
              font-size: 16px;
              line-height: 0.5333rem;
            }
          }
        }
      }
    }

    .ecology-info {
      padding: 1.3rem 0;
      padding-bottom: 1.6rem;
      padding-top: 0.533rem;

      h2 {
        text-align: left;
        font-size: 0.8533rem;
        margin-bottom: 0.96rem;
        font-weight: 600;
      }

      .sliders {
        padding: 0 0.4rem;
        background: none;

        ul {
          li {
            padding-left: 1.92rem;
            margin-bottom: 1.12rem;
            height: 1.7067rem;

            h3 {
              font-size: 0.48rem;
              margin-bottom: 0.2133rem;
              padding-top: 0.16rem;
              font-weight: 600;
            }

            p {
              font-size: 0.32rem;
              line-height: 0.4267rem;
            }

            img {
              width: 1.7067rem;
              height: 1.7067rem;
            }
          }
        }
      }
    }

    .start-trade {
      padding: 0.8533rem 0;
      padding-bottom: 0;

      h2 {
        line-height: 1.173rem;
        margin-bottom: 1.6rem;
        font-size: 0.8533rem;
        font-weight: 600;
      }

      .sides {
        padding: 0 0.4rem;
      }

      .content {
        display: block;
        padding-bottom: 0.64rem;
        overflow: visible;
        .left {
          width: 100% !important;
          // width: 100% !important;
          margin: 0 auto;
          margin-bottom: 1.2rem;

          img {
            width: 100%;
          }
        }

        .right {
          padding: 0;
          display: flex;
          justify-content: space-between;
          position: relative;

          
            .intro {
             width: 25%;
             margin-bottom: 0.4267rem !important;
             padding: 0.1533rem 0.4267rem;
             border-radius: 32px;
             background-color: var(--background-card-gray);
             border: 1px solid var(--border-card-gray);
            }
            .intro:nth-child(1){
              position: absolute;
              top: -8.6rem;
              left: 72px;
              z-index: -72;
            }
            .intro:nth-child(2){
              position: absolute;
              top: -4.5rem;
              left: 14rem;
            }

          h3 {
            font-size: 0.4267rem;
            margin-bottom: 0.32rem;
            padding-top: 0.16rem;
            font-weight: 600;
          }

          p {
            font-size: 0.3733rem;
            line-height: 0.5333rem;
          }

          ul li {
            width: 33.33%;
            padding: 1.6rem 0 0.3733rem;
            background-size: 0.6667rem 0.8rem;
            background-position: center 0.4533rem;
            background-repeat: no-repeat;
            border-radius: 0.16rem;
          }

          ul li p {
            font-size: 0.3733rem;
            line-height: 0.5333rem;
          }
        }
      }
      .btnWrap {
        margin-bottom: 1.8133rem;
        ul {
          display: flex;
          justify-content: center;
          padding: 0 1rem;
          @media screen and (max-width: 768px) {
            padding: 0 0.5rem;
            flex-direction: column;
          }
          li {
            margin: 0 14px;
            width: 30;
            background: none;
            border: 1px solid var(--border-tag-gray);
            border-radius: 0.2667rem;
            height: 1.26rem;
            padding: 6px;
            @media screen and (max-width: 768px) {
              margin: 0 auto 0.32rem auto;
              width: 60%;
              flex: none;
              background-color: #2C2C2E;
              height: 1.5rem;
              border-radius: 0.32rem;
              border: none;
              padding: 0.2rem 0.4rem;
            }
            a {
              margin-left: 0.1rem;
              padding-left: 1.5467rem;
              background-size: 0.88rem 1.0667rem;
              background-position: 0 center;
              display: flex;
              flex-direction: column;
              justify-content: center;
              @media screen and (max-width: 768px) {
                margin: 0;
                padding: 0;
                padding-left: 2.1rem;
                background-size: 1rem 1rem;
                background-position: 0.4rem center;
                height: 100%;
                display: flex;
                flex-direction: column;
                justify-content: center;
              }
              span {
                font-size: 0.3733rem;
                line-height: 0.4533rem;
                display: block;
                margin-bottom: 0.1067rem;
                @media screen and (max-width: 768px) {
                  font-size: 0.28rem;
                  line-height: 0.32rem;
                  color: #8E8E93;
                  margin-bottom: 0.02rem;
                  font-weight: 400;
                }
              }
              p {
                font-size: 0.4267rem;
                line-height: 0.5067rem;
                @media screen and (max-width: 768px) {
                  font-size: 0.48rem;
                  line-height: 0.56rem;
                  color: #FFFFFF;
                  font-weight: 500;
                  margin: 0;
                }
              }
            }
          }
        }
      }
    }
  }

.why-wrap {
  // background: linear-gradient(
  //   180deg,
  //   rgba(0, 83, 255, 0) 0%,
  //   rgba(0, 83, 255, 0.06) 100%
  // );
  background: var(--background-pure-white);
  .why2-info {
    padding-top: 60px;
    padding-bottom: 88px;
    background-color: transparent !important;
    h2 {
      font-size: 48px;
      line-height: 57px;
      font-weight: 500;
      margin-bottom: 80px;
      text-align: center;
      color: var(--font-title);
    }
    ul {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap; /* 只要您把这个属性去掉,就不会自动换行了*/
      li {
        width: calc(53% - 75px);
        background: var(--background-color);
        border-radius: 20px;
        margin-bottom: 32px;
        padding: 40px;
        height: 114px;
        position: relative;
       
        h3 {
          font-size: 20px;
          line-height: 24px;
          color: var(--font-title);
          margin-bottom: 12px;
        }
        p {
          font-size: 16px;
          color: var(--font-subtitle);
          line-height: 19px;
          display: block;
          padding-right: 96px;
        }
        .imgcon {
          position: absolute;
          right: 40px;
          bottom: 40px;
        }
        img {
          width: 78px;
          height: 80px;
        }
      }
    }
  }
  @media screen and (max-width: 768px) {
    .why2-info {
      padding-top: 0.5333rem;
      padding-bottom: 0.64rem;
    }
    .why2-info h2 {
      font-size: 0.7467rem;
      line-height: 0.88rem;
      margin-bottom: 0.64rem;
    }

    .why2-info ul li {
      padding: 0.5333rem 0.4267rem;
      width: 100%;
      margin-bottom: 0.4267rem;
      border-radius: 0.3733rem;
      height: auto;
      h3 {
        font-size: 0.4267rem;
        line-height: 0.5067rem;
        margin-bottom: 0.32rem;
      }
      .imgcon {
        right: 0.4267rem;
        bottom: 0.5333rem;
      }
      p {
        padding-right: 0;
        font-size: 0.3733rem;
        line-height: 0.5333rem;
      }
      img {
        width: 1.4933rem;
        height: 1.5467rem;
      }
    }
  }
}

/* 滚动条动画样式相关,底部公共菜单也要影响到 */
.animationContent {
  opacity: 0;
  transform: translateY(60px);
  transition: transform 1s;

  &[animationDefault] {
    opacity: 1;
    transform: translateY(0);
  }
}

.banner-wrap.animationContent,
.notice-wrap.animationContent,
.slide-wrap.animationContent {
  transform: translateY(30px);

  &[animationDefault] {
    transform: translateY(0);
  }
}

@media screen and (max-width: 768px) {
  .banner-wrap.animationContent,
  .notice-wrap.animationContent,
  .slide-wrap.animationContent {
    transform: translateY(0.533rem);

    &[animationDefault] {
      transform: translateY(0);
    }
  }
}

// 公共的深色背景样式
.dark-bg-container {
  padding: 24px !important;
  border-radius: 26px !important;
  background-color: var(--background-tablecell-bg);
  @media screen and (max-width: 768px) {
    padding: 0.4rem !important;
    background: none !important;
  }
}

.dark-bg-item {
  cursor: pointer;
  background: var(--background-table-hover) !important;
  border-radius: 16px !important;
  padding: 16px !important;
  margin-bottom: 20px !important;
  .intro {
    @media screen and (max-width: 768px) {
      padding: 20px;
    }

  }
  &:last-child {
    margin-bottom: 0 !important;
  }
}
</style>

<style>
.sparkline--line {
  transform: scale(1, 1.8);
}

.sparkline--fill {
  transform: scale(1, 1.8);
}
</style>

<style lang="less" scoped>
.fa-style {
  .banner-wrap .banner-form-inline {
    justify-content: right;
  }
  .banner-wrap .bac .el-form--inline .el-form-item {
    margin-right: 0;
    margin-left: 0;
  }
  .banner-wrap .banner-form-inline /deep/ .el-input__inner {
    direction: ltr;
    text-align: right;
  }
  .banner-wrap .bac {
    background-position: left center;
  }
  .why-wrap .why2-info ul li .imgcon {
    left: 40px;
    right: auto;
  }
  .why-wrap .why2-info ul li p {
    padding-right: 0;
    padding-left: 96px;
  }

  .intro-wrap .start-trade ul a {
    background-position: 165px center;
    padding-right: 60px;
    padding-left: 0;
  }
  .intro-wrap .markets-info .currencyList .currencyType a {
    margin-left: 32px;
    margin-right: 0;
  }
  .intro-wrap .why-info .sliders ul li {
    padding-right: 0;
    padding-left: 54px;
  }

  .intro-wrap .start-trade ul a {
    background-position: 165px center;
    padding-right: 60px;
    padding-left: 0;
  }
  .intro-wrap .start-trade .content .right {
    padding-right: 100px;
    padding-left: 0;
  }
  .intro-wrap .ecology-info .sliders {
    background-position: 0 center;
  }
  .intro-wrap .markets-info .currencyList /deep/.el-table .cell {
    padding-left: 16px;
  }
  
  // 自定义空状态样式
  .empty-state {
    padding: 40px 0;
    text-align: center;
  }
  .moreLink {
    right: auto;
    left: 16px;
  }
  .el-table /deep/.el-table__cell {
    text-align: right;
    padding-right: 0;
    &.is-left {
      text-align: left;
    }
  }

  .intro-wrap .ecology-info ul {
    width: 50%;
  }
  .notice-wrap .notice-info {
    padding-right: 24px;
    background-position-x: right;
  }
  .notice-wrap .moreLink {
    right: auto;
    left: 16px;
  }
  .notice-wrap .notice-info {
    margin-right: 16px;
  }
  .intro-wrap .news-info .sliders ul li:last-child {
    padding-right: 30px;
  }
  .intro-wrap .news-info .sliders ul li:first-child {
    padding-right: 0;
  }
  .intro-wrap .markets-info .currencyList .coin-info img {
    margin-right: 0;
    margin-left: 12px;
  }
  .intro-wrap .markets-info .currencyList /deep/.el-table {
    th,
    td {
      padding-right: 0 !important;
    }
  }

  @media screen and (max-width: 768px) {
    .intro-wrap .start-trade .content .right {
      display: none;
    }
    .intro-wrap .why-info h2 {
      padding-right: 0.4rem;
    }
    .intro-wrap .why-info .sliders ul li {
      padding: 0 0.4rem;
    }
    .intro-wrap .ecology-info ul {
      width: 100% !important;
    }
    .intro-wrap .news-info .sliders ul li:last-child {
      padding-right: 0;
    }
    .intro-wrap .markets-info .currencyList .coin-info img {
      margin-right: 0;
      margin-left: 0.2133rem;
      height: 0.64rem;
      width: 0.64rem;
    }
    .banner-wrap .bac {
      background-position: center 0.2133rem;
    }
    .why-wrap .why2-info ul li .imgcon {
      left: 0.4267rem;
      bottom: 0.5333rem;
    }
    .moreLink {
      right: auto;
      left: 0.4267rem;
    }
    .intro-wrap .start-trade ul a {
      padding-left: 0;
      margin-left: 0;
      margin-right: 1.9rem;
      padding-right: 1.6467rem;
      background-position: 6.2rem center;
    }
  }
}
.fa-style {
  .banner-wrap {
    .bac {
      background-position: left center !important;
    }
  }
  .notice-wrap .notice-info {
    background: none !important;
  }
  .moreLink {
    width: fit-content;
    position: absolute !important;
    font-size: 16px;
    right: auto !important;
    left: 16px !important;
    top: 0;
    display: block;
  }
}

// Web端专用样式 - 必须放在手机端媒体查询之后以确保优先级
@media screen and (min-width: 769px) {
  .intro-wrap .start-trade .content .left {
    width: 7.8667rem !important;
    margin: 0 auto !important;
    margin-bottom: none !important;
  }
}
</style>
