<template>
  <el-dialog
    :title="$t('copyTrading.tradeDialog.t1')"
    :visible.sync="dialogVisible"
    width="450px"
    :before-close="handleClose"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    class="dilog"
    :class="language === 'fa' || language === 'ar-ae' ? 'rtl' : 'ltr'"
  >
    <div class="bm bm-ver" v-loading="loading">
      <div class="info">
        <div class="li bm bm-ac">
          <img
            class="img"
            :src="
              followerPreApplyData.totalAssetQualify
                ? require('@/assets/imgs/copy-trading/checked.png')
                : require('@/assets/imgs/copy-trading/close.png')
            "
            alt=""
          />
          <div class="wz">{{ $t("copyTrading.tradeDialog.t2") }}</div>
        </div>
        <div class="li bm bm-ac">
          <img
            class="img"
            :src="
              followerPreApplyData.tradeQuotaQualify
                ? require('@/assets/imgs/copy-trading/checked.png')
                : require('@/assets/imgs/copy-trading/close.png')
            "
            alt=""
          />
          <div class="wz">{{ $t("copyTrading.tradeDialog.t3") }}</div>
        </div>
        <div class="li bm bm-ac">
          <img
            class="img"
            :src="
              followerPreApplyData.tradePictureAddress ||
              followerPreApplyData.status === 0
                ? require('@/assets/imgs/copy-trading/checked.png')
                : require('@/assets/imgs/copy-trading/close.png')
            "
            alt=""
          />
          <div class="wz">
            {{ $t("copyTrading.tradeDialog.t4") }}
          </div>
        </div>
      </div>
      <div
        class="screenshot"
        v-if="
          followerPreApplyData.status === -1 ||
            followerPreApplyData.status === 1
        "
      >
        <div class="title">{{ $t("copyTrading.tradeDialog.t5") }}</div>
        <div>
          <el-upload
            ref="upload"
            class="avatar-uploader"
            :headers="myHeaders"
            :action="upLoadAction"
            :show-file-list="false"
            :on-success="handleAvatarSuccess"
            :on-error="uplaodError"
            :limit="1"
            :multiple="false"
            :before-upload="beforeAvatarUpload"
            :auto-upload="true"
            :on-change="onAddPriceChange"
          >
            <img
              v-if="followerPreApplyData.tradePictureAddress"
              :src="followerPreApplyData.tradePictureAddress"
              class="avatar"
            />
            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
          </el-upload>
        </div>
        <div class="protocol">
          <el-checkbox v-model="checked"
            ><div class="protocol-text">
              {{ $t("copyTrading.tradeDialog.t6") }}
              <span @click="goProtocol">{{
                $t("copyTrading.tradeDialog.t7")
              }}</span>
            </div>
          </el-checkbox>
        </div>
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button
        :disabled="isBtnDisabled"
        v-if="followerPreApplyData.status === 0"
        class="warning"
        @click="handleSumbit"
        >{{ $t("copyTrading.tradeDialog.t8") }}
      </el-button>
      <el-button
        v-else
        :disabled="isBtnDisabled"
        type="primary"
        @click="handleSumbit"
        >{{ $t("copyTrading.tradeDialog.t9") }}
      </el-button>
    </span>
  </el-dialog>
</template>
<script>
import server from "@/tool/server";

export default {
  name: "tradingExpertDialog",
  props: {
    isShow: {
      type: Boolean,
      default: false
    }
  },
  data: () => {
    return {
      loading: false,
      url: {
        followerPreApply: "/uswap/follower/preApply", //申请成为达人前置判断
        followerApply: "/uswap/follower/apply"
      },
      dialogVisible: false,
      imageUrl: null,
      checked: false,
      myHeaders: {},
      upLoadAction: "/ucenter/web/comm/upload", //上传图片地址
      followerPreApplyData: {
        totalAssetQualify: false, //账户资产
        tradeQuotaQualify: false, //交易额度
        tradePictureAddress: ""
      }
    };
  },
  computed: {
    isBtnDisabled() {
      return (
        !this.followerPreApplyData.totalAssetQualify ||
        !this.followerPreApplyData.tradeQuotaQualify ||
        !this.followerPreApplyData.tradePictureAddress ||
        !this.checked
      );
    },
    language() {
      return this.$store.state.app.language;
    }
  },
  watch: {
    isShow: {
      handler(val) {
        this.dialogVisible = val;
        if (val) {
          this.followerPreApplyData.tradePictureAddress = "";
          this.checked = false;
          this.getFollowerPreApply();
        }
      }
    }
  },
  created() {
    if (this.$store.state.user.userInfo.token) {
      // 每次发送请求之前判断是否存在token，如果存在，则统一在http请求的header都加上token，不用每次请求都手动添加了
      this.myHeaders[
        "access-auth-token"
      ] = this.$store.state.user.userInfo.token;
    }
    var fiat = localStorage.getItem("curFiatItem");
    fiat = JSON.parse(fiat);
    this.myHeaders.fiat = fiat.name;
    this.myHeaders["no-secret"] = true;
    var lang = localStorage.getItem("language");
    this.myHeaders.lan = lang;
  },
  methods: {
    async getFollowerPreApply() {
      this.loading = true;
      let { data } = await this.$Server.get(this.url.followerPreApply);
      this.loading = false;
      if (data.code == 200) {
        this.followerPreApplyData = data.data;
        //  this.followerPreApplyData.status = 0;
      }
    },
    handleSumbit() {
      this.getfollowerApply();
    },
    handleClose() {
      this.$emit("cancelLog");
    },
    sureLog() {
      this.$emit("sureLog");
    },
    handleAvatarSuccess(res, file) {
      // this.followerPreApplyData.tradePictureAddress = URL.createObjectURL(
      //   file.raw
      // );
      const response = server.decrypt(res);
      this.followerPreApplyData.tradePictureAddress = response.data.url;
    },
    uplaodError() {
      this.$message.error(this.$t("setting.t44"));
      this.isUpdata = false;
    },
    // 获取图片本地地址
    async onAddPriceChange(file, fileList) {
      // this.followerPreApplyData.tradePictureAddress = URL.createObjectURL(
      //   file.raw
      // );
      console.log(file.raw);
    },
    // 上传前验证格式，大小
    beforeAvatarUpload(file) {
      const isJPG =
        file.type === "image/jpg" ||
        file.type === "image/jpeg" ||
        file.type === "image/png" ||
        file.type === "image/bmp";
      const isLt1M = file.size / 1024 / 1024 < 1;

      if (!isJPG) {
        this.isUpdata = false;
        this.$message.error(this.$t("setting.t42"));
      }
      if (!isLt1M) {
        this.isUpdata = false;
        this.$message.error(this.$t("setting.t43"));
      }
      // 加载中
      if (isJPG && isLt1M) {
        this.isUpdata = true;
      }

      return isJPG && isLt1M;
    },
    // 清除上传文件列表
    clearUpFile() {
      this.followerPreApplyData.tradePictureAddress = "";
      // this.$refs.editupload.clearFiles();
    },
    // 申请成为达人
    async getfollowerApply() {
      let { data } = await this.$Server.post(this.url.followerApply, {
        tradePictureAddress: this.followerPreApplyData.tradePictureAddress
      });
      if (data.code == 200) {
        this.$message({
          type: "success",
          message: data.message
        });
        this.$emit("sureLog");
      } else {
        this.$message({
          type: "error",
          message: data.message
        });
      }
    },
    goProtocol() {
      window.open("https://support.BTDUex.com/hc/en-us/articles/24222188348819");
    }
  }
};
</script>
<style scoped lang="less">
* {
  box-sizing: border-box;
}
.dilog {
  .info {
    width: 100%;
    padding: 0 16px 16px 16px;
    background: #f5f7fa;
    border-radius: 4px;
    .li {
      margin-top: 16px;
      .img {
        width: 12px;
        height: 12px;
      }
      .wz {
        font-size: 14px;
        color: #04091a;
        line-height: 17px;
        font-style: normal;
        margin-left: 12px;
      }
    }
  }
  .screenshot {
    margin-top: 24px;
    font-size: 14px;
    color: #04091a;
    line-height: 17px;
    font-style: normal;
    .title {
      margin-bottom: 16px;
    }
    .avatar-uploader .el-upload {
      border: 1px dashed #d9d9d9;
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
    }
    .avatar-uploader .el-upload:hover {
      border-color: var(--border-primary-color);
    }
    .avatar-uploader-icon {
      font-size: 28px;
      color: #04091a;
      width: 88px;
      height: 88px;
      line-height: 88px;
      text-align: center;
      background-color: #f5f7fa;
    }
    .avatar {
      width: 88px;
      height: 88px;
      display: block;
    }
  }
  .protocol {
    margin-top: 40px;
    .protocol-text {
      font-size: 14px;
      color: #04091a;
      line-height: 17px;
      font-style: normal;
      font-weight: 400;
      > span {
        color: var(--font-primary-color);
      }
      /deep/ .el-checkbox__inner {
        width: 16px;
        height: 16px;
        border-radius: 2px;
      }
      /deep/ .el-checkbox__inner.is-checked {
        width: 16px;
        height: 16px;
        border-radius: 2px;
      }
    }
  }
  .dialog-footer {
    text-align: center;
    /deep/ .el-button {
      width: 100%;
      height: 40px;
      background: var(--background-primary-color);
      border-radius: 4px;
      font-size: 14px;
      color: #ffffff;
      line-height: 17px;
      text-align: center;
      font-style: normal;
      font-weight: 500;
      &.is-disabled {
        background: #eef1f8 !important;
        border-radius: 4px;
        color: #8d93a6;
      }
    }
    .warning {
      &.is-disabled {
        color: #fff !important;
        background-color: #e6a23c !important;
        border-color: #e6a23c !important;
      }
    }
  }
  /deep/ .el-dialog {
    border-radius: 6px;
  }
  /deep/ .el-dialog__header {
    padding: 24px;
    font-size: 20px;
    color: #04091a;
    line-height: 24px;
    font-style: normal;
    font-weight: 500;
  }
  /deep/ .el-dialog__body {
    padding: 0 24px 0 24px;
  }
  /deep/ .el-dialog__footer {
    text-align: center;
    padding: 16px 24px 24px 24px;
    .el-button {
      font-weight: 500;
    }
  }
}
.rtl {
  .info {
    .li {
      .wz {
        margin: 0 12px 0 0;
      }
    }
  }
  .protocol-text {
    padding: 0 10px;
  }
  /deep/ .el-dialog__headerbtn {
    left: 20px !important;
    right: inherit;
  }
}
</style>
