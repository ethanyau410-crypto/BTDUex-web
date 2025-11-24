<template>
  <div class="earnings-action-buttons">
    <!-- 推荐标题 -->
    <div class="recommendation-header">
      <div class="recommendation-title">推荐</div>
    </div>
    
    <div class="swiper-boxs">
      <swiper
        :options="swiperOptions"
        ref="mySwiperRef"
        class="my-swiper"
      >
        <swiper-slide v-for="item in currentList" :key="item.id">
          <div class="ai-quant-product-banner">
            <div class="ai-quant-product-banner-item">
              <div class="ai-quant-product-banner-item-token">
                <img class="banner-icon" :src="item.icon" alt="" />
                <div class="banner-token">{{ item.productName }}</div>
                <img
                  v-if="item.hot"
                  class="banner-hot"
                  src="@/assets/imgs/finance/3.png"
                  alt=""
                />
              </div>
              <div class="ai-quant-product-banner-item-infos">
                <span>
                  参考月化：{{ item.minMonthlyRate || 0 }}%-{{ item.maxMonthlyRate || 0 }}%
                </span>
                <span>
                  投资范围：{{ item.minAmount || 0 }}-{{ item.maxAmount || 0 }}USDT
                </span>
              </div>
              <div class="ai-quant-product-banner-item-participate">
                <span>参与人数：</span>
                <span>{{ item.participants || 0 }}人</span>
              </div>
              <div class="ai-quant-product-banner-item-des" v-if="item.tradableTimes <= 0">
                距离下次开放还有 {{ item.againTime.days }}天 {{ item.againTime.hours }}小时 {{ item.againTime.minutes }}分钟
              </div>
              <div class="ai-quant-product-banner-item-des" v-else>
                本月可参与次数：{{ item.tradableTimes }}次
              </div>
              <div
                class="ai-quant-product-banner-item-btn"
                :class="{ 'disabled': item.tradableTimes <= 0 ? true : false }"
                @click="buyProductFn(item)"
              >
                {{ item.tradableTimes <= 0 ? item.monthParticipants ? '已参与' : '暂未开放' : '立即申购' }}
              </div>
            </div>
          </div>
        </swiper-slide>
      </swiper>
      <div class="ai-quant-product-banner-left" @click="prevSlide">
        <img src="@/assets/Refactor/aiQuant/ai-swipler-arrow.svg" alt="" />
      </div>
      <div class="ai-quant-product-banner-right" @click="nextSlide">
        <img src="@/assets/Refactor/aiQuant/ai-swipler-arrow.svg" alt="" />
      </div>
    </div>
  </div>
</template>

<script>
import { Swiper, SwiperSlide } from "vue-awesome-swiper";
import "swiper/css/swiper.css";

export default {
  name: 'EarningsActionButtons',
  components: {
    Swiper,
    SwiperSlide
  },
  props: {
    selectedCoin: {
      type: String,
      default: 'BTC'
    }
  },
  data() {
    return {
      swiperOptions: {
        slidesPerView: 3, // 固定显示3个卡片
        spaceBetween: 16, // 滑块间距
        loop: false, // 关闭循环模式，避免重复渲染
        pagination: false,
        navigation: {
          nextEl: '.ai-quant-product-banner-right',
          prevEl: '.ai-quant-product-banner-left'
        },
        breakpoints: {
          // 响应式配置 - 针对右侧内容区域优化
          320: {
            slidesPerView: 1,
            spaceBetween: 12
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 14
          },
          1200: {
            slidesPerView: 3,
            spaceBetween: 16
          }
        }
      },
      currentList: [
        {
          id: 1,
          productName: 'AI小市值对冲策略-多币种',
          icon: '@/assets/imgs/finance/1.png',
          hot: true,
          minMonthlyRate: 18,
          maxMonthlyRate: 20,
          minAmount: 100,
          maxAmount: 50000,
          participants: 1256,
          tradableTimes: 3,
          monthParticipants: false,
          againTime: {
            days: 2,
            hours: 14,
            minutes: 32
          }
        },
        {
          id: 2,
          productName: 'BTC/USDT现货策略',
          icon: '@/assets/imgs/currency/BTC.png',
          hot: false,
          minMonthlyRate: 15,
          maxMonthlyRate: 18,
          minAmount: 500,
          maxAmount: 100000,
          participants: 892,
          tradableTimes: 2,
          monthParticipants: false,
          againTime: {
            days: 0,
            hours: 8,
            minutes: 45
          }
        },
        {
          id: 3,
          productName: 'ETH/USDT量化策略',
          icon: '@/assets/imgs/currency/ETH.png',
          hot: false,
          minMonthlyRate: 12,
          maxMonthlyRate: 16,
          minAmount: 200,
          maxAmount: 30000,
          participants: 634,
          tradableTimes: 0,
          monthParticipants: true,
          againTime: {
            days: 5,
            hours: 12,
            minutes: 18
          }
        },
        {
          id: 4,
          productName: 'ADA/USDT智能策略',
          icon: '@/assets/imgs/currency/ADA.png',
          hot: false,
          minMonthlyRate: 10,
          maxMonthlyRate: 14,
          minAmount: 100,
          maxAmount: 20000,
          participants: 423,
          tradableTimes: 1,
          monthParticipants: false,
          againTime: {
            days: 1,
            hours: 6,
            minutes: 30
          }
        },
        {
          id: 5,
          productName: 'DOT/USDT量化组合',
          icon: '@/assets/imgs/currency/DOT.png',
          hot: true,
          minMonthlyRate: 16,
          maxMonthlyRate: 22,
          minAmount: 300,
          maxAmount: 80000,
          participants: 756,
          tradableTimes: 4,
          monthParticipants: false,
          againTime: {
            days: 0,
            hours: 2,
            minutes: 15
          }
        }
      ]
    };
  },
  methods: {
    buyProductFn(item) {
      if (item.tradableTimes <= 0) {
        this.$message.warning('当前产品暂未开放');
        return;
      }
      this.$emit('product-buy', item);
      console.log('🤖 [ActionButtons] 购买产品:', item.productName);
    },
    prevSlide() {
      if (this.$refs.mySwiperRef && this.$refs.mySwiperRef.swiper) {
        this.$refs.mySwiperRef.swiper.slidePrev();
      }
    },
    nextSlide() {
      if (this.$refs.mySwiperRef && this.$refs.mySwiperRef.swiper) {
        this.$refs.mySwiperRef.swiper.slideNext();
      }
    }
  }
};
</script>

<style scoped>
.earnings-action-buttons {
  margin-bottom: 20px;
  width: 100%;
  max-width: 100%;
  overflow: visible; /* 允许箭头显示在外侧 */
  padding: 0; /* 移除padding */
  box-sizing: border-box;
}

/* 推荐标题 */
.recommendation-header {
  /* background: var(--background-secondary); */
  border-radius: 12px;
  padding: 30px 0px 0px 0px; /* 移除左右padding，与上面内容对齐 */
  margin-bottom: 16px;
  border: none;
  box-shadow: var(--shadow-card);
}

.recommendation-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--font-white);
  margin: 0;
}

/* AI Copy完整样式 - 恢复原始设置 */
.swiper-boxs {
  position: relative;
  width: 100%; /* 占满整个容器 */
  max-width: 100%;
  margin: 0; /* 不要margin */
  padding: 0; /* 移除padding，让卡片完全对齐 */
  box-sizing: border-box;
}

.my-swiper {
  width: 100%;
  overflow: hidden;
}

.ai-quant-product-banner {
  position: relative;
}

/* Swiper slide 均匀分配 */
.my-swiper .swiper-slide {
  width: calc((100% - 32px) / 3) !important; /* 均匀分配3个卡片，减去间距 */
  box-sizing: border-box;
}

/* 响应式slide宽度 */
@media (max-width: 768px) {
  .my-swiper .swiper-slide {
    width: calc((100% - 24px) / 2) !important; /* 移动端显示2个 */
  }
}

@media (max-width: 480px) {
  .my-swiper .swiper-slide {
    width: 100% !important; /* 小屏幕显示1个 */
  }
}

.ai-quant-product-banner-item {
  display: flex;
  flex-direction: column;
  width: 100%; /* 填满swiper-slide */
  min-height: 289px;
  color: var(--font-title);
  border-radius: 20px;
  background-color: var(--background-secondary);
  padding: 30px;
  box-sizing: border-box;
  position: relative;
  z-index: 0;
}

.ai-quant-product-banner-item-token {
  display: flex;
  align-items: center;
  margin-bottom: 19px;
}

.banner-icon {
  width: 24px;
  height: 24px;
  margin-right: 6px;
}

.banner-token {
  font-size: 16px;
  margin-right: 16px;
  color: var(--font-white);
  font-weight: 600;
}

.banner-hot {
  width: 13px;
  height: 16px;
  margin-right: 10px;
}

.ai-quant-product-banner-item-infos {
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: var(--font-title);
  font-family: "PingFang SC";
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 150%;
}

.ai-quant-product-banner-item-participate {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--font-title);
  font-family: "PingFang SC";
  font-size: 14px;
  font-style: normal;
  margin-top: 20px;
  font-weight: 500;
  line-height: normal;
  gap: 10px;
}

.ai-quant-product-banner-item-participate span:nth-child(1) {
  font-weight: 400;
  color: var(--font-subtitle);
}

.ai-quant-product-banner-item-des {
  color: var(--font-title);
  font-family: "PingFang SC";
  font-size: 12px;
  font-style: normal;
  text-align: center;
  margin-top: 23px;
  font-weight: 400;
  line-height: 150%;
}

.ai-quant-product-banner-item-btn {
  margin-top: auto;
  width: 100%;
  height: 40px;
  color: var(--font-black);
  line-height: 40px;
  background-color: var(--background-primary-color);
  border-radius: 20px;
  text-align: center;
  cursor: pointer;
  font-size: 16px;
}

.ai-quant-product-banner-item-btn.disabled {
  background-color: var(--background-input);
  color: var(--font-subtitle);
  cursor: not-allowed;
  pointer-events: none;
  opacity: 0.6;
}

/* 轮播按钮样式 - 相对于卡片容器定位，跟随卡片移动 */
.earnings-action-buttons {
  position: relative; /* 确保容器有定位上下文 */
}

.earnings-action-buttons .ai-quant-product-banner-right,
.earnings-action-buttons .ai-quant-product-banner-left {
  width: 36px;
  height: 36px;
  position: absolute; /* 相对于卡片容器定位 */
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999; /* 设置最高优先级 */
  transition: var(--transition-default);
  /* box-shadow: var(--shadow-card); */
  /* background: var(--background-secondary); */
  /* border-radius: 50%; */
  /* border: 1px solid var(--border-color); */
}

.earnings-action-buttons .ai-quant-product-banner-right {
  right: -30px; /* 箭头移到父容器外侧 */
}

.earnings-action-buttons .ai-quant-product-banner-left {
  left: -30px; /* 箭头移到父容器外侧 */
}

.earnings-action-buttons .ai-quant-product-banner-right:hover,
.earnings-action-buttons .ai-quant-product-banner-left:hover {
  /* background: var(--primary-color); */
  /* border-color: var(--primary-color); */
  box-shadow: var(--shadow-card-hover);
  color: var(--font-white);
}

.earnings-action-buttons .ai-quant-product-banner-right img,
.earnings-action-buttons .ai-quant-product-banner-left img {
  width: 20px;
  height: 20px;
  filter: brightness(0) invert(1); /* 确保箭头是白色的 */
  opacity: 1; /* 确保箭头完全可见 */
}

.earnings-action-buttons .ai-quant-product-banner-right:hover img,
.earnings-action-buttons .ai-quant-product-banner-left:hover img {
  filter: brightness(0) invert(1); /* hover时保持白色 */
  opacity: 1;
}

.earnings-action-buttons .ai-quant-product-banner-left img {
  transform: rotate(180deg); /* 左箭头旋转180度 */
}

/* 禁用状态样式 */
.earnings-action-buttons .ai-quant-product-banner-right.swiper-button-disabled,
.earnings-action-buttons .ai-quant-product-banner-left.swiper-button-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .recommendation-header {
    padding: 16px 40px 0px 40px; /* 移动端padding */
    margin-bottom: 12px;
  }
  
  .recommendation-title {
    font-size: 14px;
  }
  
  .swiper-boxs {
    width: calc(100% - 80px); /* 移动端也预留空间 */
    margin: 0 40px; /* 移动端边距 */
  }
  
  .swiper-boxs .ai-quant-product-banner-right,
  .swiper-boxs .ai-quant-product-banner-left {
    width: 36px;
    height: 36px;
  }
  
  .swiper-boxs .ai-quant-product-banner-right img,
  .swiper-boxs .ai-quant-product-banner-left img {
    width: 16px;
    height: 16px;
  }
  
  /* 移动端箭头位置调整 */
  .earnings-action-buttons .ai-quant-product-banner-left {
    left: -45px; /* 移动端箭头位置 */
  }
  
  .earnings-action-buttons .ai-quant-product-banner-right {
    right: -45px; /* 移动端箭头位置 */
  }
}
</style>
