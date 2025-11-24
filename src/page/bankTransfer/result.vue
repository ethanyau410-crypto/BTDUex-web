<template>
  <div>

    <Head title="KYC3 Identity Authentication" />
    <div class="maxWidth sides">
      <Step :current="2" />
      <div class="result">
        <img :src="resultObject.icon" />
        <div class="title">{{ resultObject.title }}</div>
        <div class="desc">{{ resultObject.desc }}</div>
        <div class="btns">
          <div class="btn">Return</div>
          <div class="btn primary" v-if="resultObject.showSubmit">Re-apply</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Head from './components/header.vue';
import Step from './components/step.vue';
import review from '@/assets/imgsV1/icon-review.png';
import failed from '@/assets/imgsV1/icon-failed.png';
import application from '@/assets/imgsV1/icon-application.png';

const resultConfig = {
  review: {
    icon: review,
    title: 'Data review',
    desc: 'During the system audit, the audit time will take about T+1 working days, please wait patiently',
    showSubmit: false
  },
  failed: {
    icon: failed,
    title: 'Application failed',
    desc: 'Failed message',
    showSubmit: true
  },
  application: {
    icon: application,
    title: 'Successful application',
    desc: 'The application is successful, you can now conduct banktransfer transactions',
    showSubmit: true
  }
};

export default {
  components: {
    Head,
    Step
  },
  data() {
    return {
      resultObject: {}
    }
  },
  created() {
    this.resultObject = resultConfig.application;
  }
};
</script>

<style lang="less" scoped>
.result {
  text-align: center;
  padding: 80px 0 200px 0;

  img {
    display: block;
    width: 80px;
    height: 80px;
    margin: 0 auto;
  }

  .title {
    font-size: 16px;
    color: rgba(0, 0, 0, 0.85);
    margin-top: 16px;
  }

  .desc {
    font-size: 14px;
    color: rgba(0, 0, 0, 0.45);
    margin-top: 8px;
  }

  .btns {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-top: 24px;

    .btn {
      width: 109px;
      line-height: 40px;
      text-align: center;
      border-radius: 20px;
      background: rgba(0, 0, 0, 0.04);
      font-size: 14px;
      color: rgba(0, 0, 0, 0.85);
      cursor: pointer;

      &.primary {
        color: #fff;
        background: var(--background-primary-color);
      }
    }
  }
}
</style>