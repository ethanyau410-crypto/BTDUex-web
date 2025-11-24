<template>
  <div>

    <Head title="KYC3 Identity Authentication" />
    <div class="maxWidth sides">
      <Step :current="1" />
      <div class="uploadCtx">
        <div class="lb">Name</div>
        <div class="upload">
          Upload a photo of the front your ID
          <img />
        </div>
      </div>
      <div class="uploadCtx mt">
        <div class="lb">ID card back</div>
        <div class="upload">
          Upload a photo of the back your ID
          <img />
        </div>
      </div>
      <div class="tips">
        <p>1.The information on the certificate is clearly visible, no modification or blocking is allowed, and the
          certificate number and name must be clearly visible</p>
        <p>2.Only supports jpg image formato</p>
        <p>3.Image size cannot exceed 5M</p>
      </div>
    </div>
  </div>
</template>

<script>
import Head from './components/header.vue';
import Step from './components/step.vue';
export default {
  components: {
    Head,
    Step
  }
};
</script>

<style lang="less" scoped>
.uploadCtx {
  &.mt {
    margin-top: 40px;
  }

  .lb {
    font-size: 14px;
    color: rgba(0, 0, 0, 0.45);
    margin-bottom: 8px;
  }

  .upload {
    width: 343px;
    height: 190px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    font-size: 16px;
    color: rgba(0, 0, 0, 0.45);
    border: 1px dotted rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    cursor: pointer;
    overflow: hidden;
    position: relative;


    &::before {
      content: '';
      display: block;
      width: 40px;
      height: 40px;
      border: 1px dashed rgba(0, 0, 0, 0.45);
      background: url('~@/assets/imgsV1/icon-plus.png') center center / 100% no-repeat;
    }

    img {
      display: block;
      width: 100%;
      height: 100%;
      position: absolute;
      left: 1px;
      top: 1px;
      right: 1px;
      bottom: 1px;
    }
  }
}

.tips {
  line-height: 18px;
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
  margin-top: 13px;
  margin-bottom: 60px;
}
</style>