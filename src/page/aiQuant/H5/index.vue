<template>
  <div class="ai-quant-h5" ref="container">
    <H5Header :isBack="false" :title="$t('quant.t1')">
      <div slot="right">
        <div @click="goRules" class="h5-header-right-item">{{ $t('quant.t2') }}</div>
      </div>
    </H5Header>
    <div class="page-main">
      <div class="top">
        <div class="top-title">
          <span>{{ $t('quant.t1') }}</span>
          <span>{{ $t('quant.t4') }}</span>
        </div>
        <div class="top-img">
          <img src="@/assets/aiQuant/h5/bg.png" alt="top-img" />
        </div>
        <ul class="top-list">
          <li>{{ $t('quant.t5') }}</li>
          <li>{{ $t('quant.t6') }}</li>
          <li>{{ $t('quant.t7') }}</li>
        </ul>
      </div>
      <div class="main-list">
        <div @click="goQuantIncome" class="item item-top">
          <div class="item-img">
            <img v-if="isDark" src="@/assets/aiQuant/h5/icon1Dark.svg" alt="top-img" />
            <img v-else src="@/assets/aiQuant/h5/icon1.svg" alt="top-img" />
          </div>
          <div class="item-title">{{ $t('quant.t8') }}</div>
          <div class="item-flex">
            <div class="left">{{ $t('quant.t9') }} (USDT)</div>
            <div class="right">+{{ quantIncome.totalProfit }}</div>
          </div>
          <div class="item-flex">
            <div class="left">{{ $t('quant.t10') }}（USDT）</div>
            <div class="right">+{{ quantIncome.todayProfit }}</div>
          </div>
        </div>

        <!-- 列表内容 -->
        <div class="item" v-for="(item, index) in quantList" :key="`quant-${item.id}-${index}`">
          <div class="title-box">{{ item.productName }}</div>
          <div class="item-i">
            {{ $t('quant.t11') }}：{{ item.minMonthlyRate }}%-{{ item.maxMonthlyRate }}%
          </div>
          <div class="item-i">
            {{ $t('quant.t12') }}：{{ item.minAmount }}-{{ item.maxAmount }} USDT
          </div>
          <div class="item-i">
            {{ $t('quant.t13') }}：{{ $t('quant.t3', { num: item.participants }) }}
          </div>
          <button @click="goQuantDetail(item)" class="item-btn" :disabled="item.tradableTimes <= 0 ? true : false">
            {{ item.tradableTimes <= 0 ? item.monthParticipants ? $t('quant.t58') : $t('quant.t59') : $t('quant.t14') }}
          </button>
          <div class="item-tips">
            <template v-if="item.againTradeTime">
              <Countdown :endTime="item.againTradeTime" :expiredText="$t('quant.t16', { num: item.tradableTimes })"
                @expired="onCountdownExpired(item)">
                <template #default="{ timeLeft }">
                  {{ $t('quant.t15', { d: timeLeft.days, h: timeLeft.hours, m: timeLeft.minutes }) }}
                </template>
              </Countdown>
            </template>
            <template v-else>
              {{ $t('quant.t16', { num: item.tradableTimes }) }}
            </template>
          </div>
        </div>

        <!-- 加载状态 -->
        <div v-if="loading" class="loading-container">
          <div class="loading-spinner"></div>
          <div class="loading-text">{{ $t('quant.t33') }}</div>
        </div>

        <!-- 没有更多数据 -->
        <div v-if="!hasMore && quantList.length > 0" class="no-more">
          {{ $t('quant.t34') }}
        </div>
      </div>

      <!-- 无限滚动触发区域 -->
      <div v-infinite-scroll="loadMore" :infinite-scroll-disabled="loading || !hasMore" :infinite-scroll-distance="100"
        :infinite-scroll-immediate="false" class="infinite-scroll-trigger"></div>
    </div>
  </div>
</template>

<script>
import H5Header from '@/components/H5Header/index.vue';
import Countdown from '@/components/Countdown/index.vue';
import { formatLang } from "@/lib/utils/lang.js";
import { getAppConfig, toLogin, goToAiPurchase, hideAppTitle } from '@/lib/utils/native.js';
export default {
  name: 'AiQuantH5',
  inject: ['isDark'],
  components: {
    H5Header,
    Countdown
  },
  data() {
    return {
      quantList: [],
      loading: false,
      hasMore: true,
      quantIncome: {
        todayProfit: 0,  // 今日收益
        totalAmount: 0,  // 总投入
        totalProfit: 0,  // 总收益
      },
      page: {
        pageNum: 1,
        pageSize: 10,
      },
    }
  },
  computed: {
    isToken() {
      return !!this.$store.state.user.userInfo.token
    }
  },
  created() {
    window.getAppConfig = this.getAppConfig;
    window.reload = this.refreshPage;
    hideAppTitle();
  },
  mounted() {
    this.initData();
    getAppConfig();
    this.getQuantIncome();
    // this.checkAndRedirectUrl('en-gb', 'dark');
    var browserRule = /^.*((iPhone)|(iPad)|(Safari))+.*$/;
    if (browserRule.test(navigator.userAgent)) {
      window.onpageshow = function (event) {
        if (event.persisted) {
          console.log("event.persisted");
          window.location.reload()
        }
      };
    }
  },
  methods: {
    //刷新页面
    refreshPage() {
      window.location.reload();
    },
    getAppConfig(res) {
      console.log(res, "res");
      const userInfo = { ...this.$store.state.user.userInfo, token: res.token };
      this.$store.commit("user/setUserInfo", userInfo);
      // 处理语言信息
      if (res.language) {
        this.appCurrentLanguage = res.language;
        res.language = res.language.replace("_", "-");
        this.$store.commit("user/setLang", res.language);
        // 检查URL是否需要重定向
        this.checkAndRedirectUrl(res.language, res.theme);
      }
    },
    checkAndRedirectUrl(lang, theme) {
      let userLang = lang || "zh-tw";
      //使用formatLang方法标准化语言代码
      userLang = formatLang(userLang);
      //根据lang和theme 判断是否需要重定向
      console.log(lang, theme, "lang");
      // this.$route.params.theme || this.$route.query.theme
      console.log(this.$route.params.lang, this.$route.params.theme, "lang theme");
      if (userLang !== this.$route.params.lang || theme !== this.$route.params.theme) {
        window.location.replace(`/${userLang}/${theme}/ai-quant-h5`);
      }
    },
    goRules() {
      this.$router.push({
        name: 'AiQuantRules',
      });
    },
    goQuantIncome() {
      this.$router.push({
        name: 'AiQuantQuantIncome',
        query: {
          income: this.quantIncome.totalAmount > 0 || this.quantIncome.totalProfit > 0
        }
      });
    },
    async goQuantDetail(item) {
      // const res = await this.$Server.post('/ucenter/app/financeProduct/apply', {
      //   amount: item.minAmount,
      //   financeProductId: item.id,
      //   saveNo: item.saveNo
      // });
      // console.log(res, "res apply");
      console.log(item, "item");
      goToAiPurchase(item.id);
    },
    // 理财产品收益数据
    async getQuantIncome() {
      if (!this.isToken) return;
      try {
        let { data } = await this.$Server.get('/ucenter/app/financeProduct/data');
        console.log(data, "量化数据-------");
        if (data.code === 0) {
          this.quantIncome = data.data;
        } else {
          this.$message.error(data.message);
        }
      } catch (error) {
      }
    },

    // 初始化数据
    async initData() {
      this.loading = true;
      try {
        const data = await this.getQuantList();
        if (data && data.length > 0) {
          this.quantList = data;
          this.page.pageNum++;
        } else {
          this.hasMore = false;
        }
      } catch (error) {
        console.error('初始化数据失败:', error);
      } finally {
        this.loading = false;
      }
    },

    // 加载更多数据
    async loadMore() {
      if (this.loading || !this.hasMore) {
        return;
      }
      this.loading = true;
      try {
        const newData = await this.getQuantList();
        if (!newData || newData.length === 0) {
          this.hasMore = false;
          this.loading = false;
        } else {
          this.quantList.push(...newData);
          this.page.pageNum++;
        }
      } catch (error) {
        console.error('加载更多失败:', error);
      } finally {
        this.loading = false;
      }
    },
    async getQuantList() {
      try {
        let { data } = await this.$Server.get('/ucenter/app/financeProduct/list', {
          current: this.page.pageNum,
          pageSize: this.page.pageSize
        });
        console.log(data, "量化列表11-------");
        if (data.code === 0) {
          let resData = data.data;
          return resData.records;
        } else {
          this.$message.error(data.message);
        }
      } catch (error) {
        this.hasMore = false;
      }
    },

    // 倒计时结束回调
    onCountdownExpired(item) {
      // 清除againTradeTime，允许用户再次参与
      this.$set(item, 'againTradeTime', null);
    },
  }
}
</script>

<style scoped lang="less">
.ai-quant-h5 {
  width: 100%;
  max-width: 767px;
  margin: 0 auto;
  height: 100vh;
  background-color: var(--ai-bg);
  color: var(--ai-color);
  padding-top: 48px;
  overflow-y: auto;
  position: relative;
}

.page-main {
  padding: 40px 15px;

  .top {
    .top-title {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      font-family: "PingFang SC";
      font-size: 28px;
      font-style: normal;
      font-weight: 600;
      line-height: normal;
    }

    .top-img {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 40px 0;
      padding-top: 37px;

      img {
        width: 200px;
        margin: 0 auto;
      }
    }

    .top-list {
      display: flex;
      padding-left: 10px;
      display: flex;
      flex-wrap: wrap;

      li {
        position: relative;
        padding-left: 16px;
        margin-right: 20px;
        margin-bottom: 10px;

        &::after {
          content: "";
          width: 6px;
          height: 6px;
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          background: var(--ai-primary);
          border-radius: 50%;
        }

        &:last-child {
          margin-right: 0;
        }
      }
    }
  }

  .main-list {
    padding-top: 32px;

    .item {
      width: 100%;
      background-color: var(--ai-bg2);
      padding: 13px 12px;
      border-radius: 17px;
    }

    .item+.item {
      margin-top: 16px;
    }

    .item-top {
      padding: 20px 16px;
      padding-top: 24px;

      .item-img {
        img {
          width: 42px;
          height: 42px;
          display: block;
        }
      }

      .item-title {
        margin-top: 12px;
        color: var(--ai-color);
        font-family: "PingFang SC";
        font-size: 24px;
        font-style: normal;
        font-weight: 500;
        line-height: normal;
      }

      .item-flex {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 20px;
        font-family: "PingFang SC";
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: normal;

        .left {
          opacity: 0.8;
        }

        .right {
          flex-shrink: 0;
          background: var(--1, linear-gradient(97deg, #2AE698 0.66%, #0AC5D6 93.99%));
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      }
    }

    .item {
      .title-box {
        font-family: "PingFang SC";
        font-size: 16px;
        font-style: normal;
        font-weight: 600;
        line-height: normal;
      }

      .item-i {
        color: var(--ai-color2);
        font-family: "PingFang SC";
        font-size: 12px;
        font-style: normal;
        font-weight: 400;
        line-height: 150%;
        margin-top: 5px;
      }

      .item-btn {
        width: 100%;
        height: 44px;
        border-radius: 6px;
        margin-top: 10px;
        background: var(--ai-primary);
        color: #fff;
        font-family: "PingFang SC";
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: normal;
        border: none;
        cursor: pointer;

        &:disabled {
          background: var(--disabled-bg, #ccc);
          color: var(--disabled-color, #999);
          cursor: not-allowed;
        }
      }

      .item-tips {
        margin-top: 10px;
        color: var(--ai-color2);
        font-family: "PingFang SC";
        font-size: 12px;
        font-style: normal;
        font-weight: 400;
        opacity: 0.8;
        text-align: center;
      }
    }

    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px 0;
      color: var(--ai-color2);
      font-family: "PingFang SC";
      font-size: 14px;
      font-style: normal;
      font-weight: 400;
      line-height: normal;

      .loading-text {
        margin-top: 8px;
      }
    }

    .loading-spinner {
      border: 4px solid rgba(255, 255, 255, 0.3);
      border-top: 4px solid var(--ai-primary);
      border-radius: 50%;
      width: 30px;
      height: 30px;
      animation: spin 1s linear infinite;
      margin-bottom: 10px;
    }

    .no-more {
      text-align: center;
      padding: 20px 0;
      color: var(--ai-color2);
      font-family: "PingFang SC";
      font-size: 14px;
      font-style: normal;
      font-weight: 400;
      line-height: normal;
      opacity: 0.6;
    }

    /* 调试信息 */
    .debug-info {
      margin-top: 20px;
      padding: 15px;
      background: rgba(0, 0, 0, 0.1);
      border-radius: 8px;
      font-size: 12px;
      color: var(--ai-color2);

      .debug-btn {
        margin-top: 10px;
        padding: 8px 16px;
        background: var(--ai-primary);
        color: #fff;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 12px;

        &:disabled {
          background: #ccc;
          cursor: not-allowed;
        }
      }
    }

    /* 无限滚动触发区域 */
    .infinite-scroll-trigger {
      height: 1px;
      width: 100%;
      margin-top: 20px;
    }
  }
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>