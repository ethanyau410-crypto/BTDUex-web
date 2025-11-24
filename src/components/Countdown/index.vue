<template>
  <span class="countdown">
    <template v-if="timeLeft && !isExpired">
      <slot :timeLeft="timeLeft">
        {{ formatTime(timeLeft) }}
      </slot>
    </template>
    <template v-else>
      <slot name="expired">
        {{ expiredText }}
      </slot>
    </template>
  </span>
</template>

<script>
export default {
  name: 'Countdown',
  props: {
    endTime: {
      type: [Number, Date, String],
      required: true
    },
    expiredText: {
      type: String,
      default: ''
    },
    showSeconds: {
      type: Boolean,
      default: false
    },
    interval: {
      type: Number,
      default: 1000
    }
  },
  data() {
    return {
      timeLeft: null,
      isExpired: false,
      timer: null
    }
  },
  mounted() {
    this.startCountdown()
  },
  beforeDestroy() {
    this.clearTimer()
  },
  methods: {
    startCountdown() {
      this.calculateTimeLeft()
      this.timer = setInterval(() => {
        this.calculateTimeLeft()
      }, this.interval)
    },
    
    calculateTimeLeft() {
      const now = new Date().getTime()
      const end = new Date(this.endTime).getTime()
      const diff = end - now
      
      if (diff <= 0) {
        this.isExpired = true
        this.timeLeft = null
        this.clearTimer()
        this.$emit('expired')
        return
      }
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)
      
      this.timeLeft = { days, hours, minutes, seconds }
    },
    
    formatTime(timeObj) {
      const { days, hours, minutes, seconds } = timeObj
      
      if (this.showSeconds) {
        return `${days}天${hours}小时${minutes}分钟${seconds}秒`
      }
      
      return `${days}天${hours}小时${minutes}分钟`
    },
    
    clearTimer() {
      if (this.timer) {
        clearInterval(this.timer)
        this.timer = null
      }
    }
  },
  
  watch: {
    endTime: {
      handler() {
        this.clearTimer()
        this.isExpired = false
        this.startCountdown()
      },
      immediate: false
    }
  }
}
</script>

<style scoped>
.countdown {
  display: inline-block;
}
</style>
