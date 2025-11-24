<template>
  <div class="steps">
    <div class="line">
      <div class="pro" :style="{ width: steps[current].width }"></div>
    </div>
    <div class="step">
      <div class="items" v-for="(item, index) in steps" :key="item.title" :class="{ active: index <= current }">
        <span>{{ item.title }}</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    current: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      steps: [{
        width: 0,
        title: 'Cardholder information'
      }, {
        width: '50%',
        title: 'Upload data'
      }, {
        width: '100%',
        title: 'Application completed'
      }]
    };
  },
  computed: {
    getWidth() {
      return this.current / (this.steps.length - 1) * 100 + '%';
    }
  },
  mounted() {
  }
}
</script>

<style lang="less" scoped>
.steps {
  padding: 40px 0;
  overflow: hidden;
}

.line {
  background: rgba(0, 0, 0, 0.06);

  .pro {
    height: 2px;
    background: var(--background-primary-color);
  }
}

.step {
  display: flex;
  justify-content: space-between;
  font-size: 16px;
  color: rgba(0, 0, 0, 0.85);

  .items {
    display: flex;
    flex-direction: column;

    &:not(:first-child) {
      align-items: center;

      span{
        transform: translate(50%);
      }
    }

    &:last-child {
      align-items: flex-end;

      &::before{
        transform: translate(2px, calc(-50% - 1px));
      }
    }

    &::before {
      content: '';
      display: block;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #ccc;
      border: 1px solid #fff;
      transform: translateY(calc(-50% - 1px));
    }

    &.active::before {
      padding: 2px;
      background: var(--background-primary-color);
    }
  }
}
</style>