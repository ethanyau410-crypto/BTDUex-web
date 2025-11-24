<template>
  <div class="ad-all" @mouseover="pauseScroll" @mouseleave="resumeScroll">
    <ul class="ad-ul" ref="scrollList">
      <li class="ad-ul-li" v-for="(item, index) in displayArrows" :key="index">
        <img :src="item.img" alt="" class="ad-ul-li-img" />
      </li>
    </ul>
  </div>
</template>


<script>
export default {
  name: 'scroll-img',
  data() {
    return {
      arrows: [
        { img: require("@/assets/Refactor/home/MonoPay.png") },
        { img: require("@/assets/Refactor/home/sumsub.png") },
        { img: require("@/assets/Refactor/home/yahoo.png") },
        { img: require("@/assets/Refactor/home/Tradingview.png") },
        { img: require("@/assets/Refactor/home/GaLXE.png") },
        { img: require("@/assets/Refactor/home/cobo.png") },
        { img: require("@/assets/Refactor/home/amazon.png") },
        { img: require("@/assets/Refactor/home/chainlink.png") },
        { img: require("@/assets/Refactor/home/cointelegraph.png") },
        
      ],
      displayArrows: [],
      intervalId: null,
      isPaused: false,
    };
  },
  mounted() {
    this.displayArrows = [...this.arrows,...this.arrows];
    this.startScroll();
  },
  methods: {
    startScroll() {
      const list = this.$refs.scrollList;
      const speed = 0.8; // 调整滚动速度
      let pos = 0;

      this.intervalId = setInterval(() => {
        if (!this.isPaused) {
          pos -= speed;
          if (pos <= -list.offsetWidth / 2) {
            pos = 0;
          }
          list.style.transform = `translateX(${pos}px)`;
        }
      }, 20);
    },
    pauseScroll() {
      this.isPaused = true;
    },
    resumeScroll() {
      this.isPaused = false;
    },
  },
  beforeDestroy() {
    clearInterval(this.intervalId);
  },
};
</script>


<style lang="less" scoped>
.ad-all {
  overflow: hidden;
  height: 32px;
  width: 100%;
  margin: 0 auto;
  @media screen and (max-width: 768px) {
   height: .8rem;
  }
}

.ad-ul {
  display: flex;
  width: 240%;
  height: 100%;
  list-style: none;
}

.ad-ul-li {
  flex: 0 0 auto;
  padding: 0 40px;
  @media screen and (max-width: 768px) {
    padding: 0 .5333rem;
  }
}

.ad-ul-li-img {
  height: 100%;
}

/* 鼠标上移，停止动画 */
.ad-all:hover ul {
  cursor: pointer;
  animation-play-state: paused;
}
</style>
