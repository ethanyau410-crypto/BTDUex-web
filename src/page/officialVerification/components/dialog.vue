<template>
  <el-dialog
    title=""
    :visible.sync="dialogVisible"
    :width="!$device.mobile ? '384px' : '8rem'"
    :show-close="false"
    :before-close="handleClose"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :class="!$device.mobile ? 'dilog-pc' : 'dilog-phone'"
  >
    <div class="bm bm-ver bm-ac bm-pc">
      <div class="bm bm-ver bm-ac bm-pc" v-if="logType == 1">
        <div class="success"></div>
        <div class="text">{{ $t("officialVerification.success") }}</div>
      </div>
      <div class="bm bm-ver bm-ac bm-pc" v-else>
        <div class="error"></div>
        <div class="text">{{ $t("officialVerification.error") }}</div>
        <div class="info">
          {{ $t("officialVerification.errorInfo", { name: account }) }}
        </div>
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClose">{{
        $t("officialVerification.Ikonw")
      }}</el-button>
    </span>
  </el-dialog>
</template>
<script>
export default {
  name: "officialVerification",
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    logType: {
      type: Number | String,
      default: 1
    },
    account: {
      type: Number | String,
      default: ""
    }
  },
  data: () => {
    return {
      dialogVisible: false
    };
  },
  watch: {
    isShow: {
      handler(val) {
        this.dialogVisible = val;
      }
    }
  },
  methods: {
    handleClose() {
      this.$emit("cancelLog");
    }
  }
};
</script>
<style scoped lang="less">
.dilog-pc {
  .success {
    width: 54px;
    height: 54px;
    background: url("~@/assets/officialVerification/success.png") no-repeat;
    background-size: 100% 100%;
  }
  .error {
    width: 54px;
    height: 54px;
    background: url("~@/assets/officialVerification/error.png") no-repeat;
    background-size: 100% 100%;
  }
  .text {
    margin-top: 20px;
    font-size: 20px;
    color: #04091a;
    line-height: 24px;
    text-align: center;
    font-style: normal;
    font-weight: 500;
  }
  .info {
    margin-top: 12px;
    font-size: 14px;
    color: #565d73;
    line-height: 20px;
    text-align: center;
    font-style: normal;
  }
  .dialog-footer {
    text-align: center;
    /deep/ .el-button {
      width: 100%;
      height: 48px;
      line-height: 48px;
      background: var(--background-primary-color);
      border-radius: 4px;
      font-size: 16px;
      color: #ffffff;
      line-height: 19px;
      text-align: center;
      font-style: normal;
    }
  }
  /deep/ .el-dialog {
    border-radius: 6px;
  }
  /deep/ .el-dialog__header {
    padding: 0;
  }
  /deep/ .el-dialog__body {
    padding: 40px 24px 0 24px;
  }
  /deep/ .el-dialog__footer {
    text-align: center;
    padding: 24px;
    .el-button {
      font-weight: 500;
    }
  }
}
.dilog-phone {
  .success {
    width: 1.28rem;
    height: 1.28rem;
    background: url("~@/assets/officialVerification/error.png") no-repeat;
    background-size: 100% 100%;
  }
  .error {
    width: 1.28rem;
    height: 1.28rem;
    background: url("~@/assets/officialVerification/error.png") no-repeat;
    background-size: 100% 100%;
  }
  .text {
    margin-top: 0.32rem;
    font-weight: 500;
    font-size: 0.4267rem;
    color: #04091a;
    line-height: 0.5867rem;
    text-align: center;
    font-style: normal;
  }
  .info {
    margin-top: 0.4267rem;
    font-weight: 400;
    font-size: 0.32rem;
    color: #04091a;
    line-height: 0.4267rem;
    text-align: justify;
    font-style: normal;
  }
  .dialog-footer {
    text-align: center;
    /deep/ .el-button {
      background: var(--background-primary-color);
      border-radius: 0.16rem;
      width: 100%;
      height: 1.0667rem;
      font-size: 0.3733rem;
      color: #ffffff;
      line-height: 0.4533rem;
      text-align: center;
      font-style: normal;
    }
  }
  /deep/ .el-dialog {
    border-radius: 0.2133rem;
    position: absolute;
    margin-top: 0 !important;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  /deep/ .el-dialog__header {
    padding: 0;
  }
  /deep/ .el-dialog__body {
    padding: 0.64rem 0.5333rem 0 0.5333rem;
  }
  /deep/ .el-dialog__footer {
    text-align: center;
    padding: 0.5333rem 0.5333rem 0.64rem 0.5333rem;
    .el-button {
      font-weight: 500;
    }
  }
}
</style>
