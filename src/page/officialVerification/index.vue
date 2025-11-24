<template>
  <div>
    <div v-if="!$device.mobile" class="official-verification">
      <div class="official-title bm bm-ac bm-pc">
        <div class="img"></div>
        <div class="text">{{ $t("officialVerification.title") }}</div>
      </div>
      <div class="btn-box bm bm-ac ">
        <el-input
          class="account"
          :class="language === 'fa' || language === 'ar-ae' ? 'rtl' : ''"
          v-model="account"
          :placeholder="$t('officialVerification.placeholder')"
          clearable
        ></el-input>
        <el-button
          class="btn"
          type="primary"
          @click="queryAccount"
          :loading="loading"
          >{{ $t("officialVerification.query") }}</el-button
        >
      </div>
      <div class="tip-box">
        <div class="title">{{ $t("officialVerification.tipTile") }}</div>
        <div class="tip-pre">
          <pre>{{ $t("officialVerification.tipPre") }}</pre>
        </div>
      </div>
    </div>
    <div v-else class="official-verification-mobile">
      <div
        class="official-title bm bm-ver bm-ac bm-pc"
        v-if="language === 'en-gb'"
      >
        <div class="bm bm-ac bm-pc">
          <div class="img" style="height:0.7467rem;"></div>
        </div>
        <div
          class="text"
          :class="language === 'fa' || language === 'ar-ae' ? 'text-fa' : 'text-other'"
          style="margin-top:0.32rem"
        >
          {{ $t("officialVerification.title") }}
        </div>
      </div>
      <div class="official-title bm bm-ac bm-pc" v-else>
        <div class="img"></div>
        <div class="text" :class="language === 'fa' || language === 'ar-ae' ? 'text-fa' : 'text-other'">
          {{ $t("officialVerification.title") }}
        </div>
      </div>
      <div class="btn-box bm bm-ac ">
        <el-input
          class="account"
          :class="language === 'fa' || language === 'ar-ae' ? 'rtl' : ''"
          v-model="account"
          :placeholder="$t('officialVerification.placeholder')"
          clearable
        ></el-input>
        <el-button
          :class="language === 'fa' || language === 'ar-ae' ? 'btn-fa' : 'btn'"
          type="primary"
          @click="queryAccount"
          :loading="loading"
          >{{ $t("officialVerification.query") }}</el-button
        >
      </div>
      <div class="tip-box">
        <div class="title">{{ $t("officialVerification.tipTile") }}</div>
        <div class="tip-pre">
          <pre>{{ $t("officialVerification.tipPre") }}</pre>
        </div>
      </div>
    </div>
    <dialogVue
      :isShow="isShow"
      :logType="logType"
      :account="account"
      @cancelLog="cancelLog"
    ></dialogVue>
  </div>
</template>
<script>
import dialogVue from "./components/dialog.vue";
export default {
  name: "officialVerification",
  components: {
    dialogVue
  },
  data: () => {
    return {
      language: null,
      account: "",
      isShow: false,
      logType: 1,
      loading: false
    };
  },
  mounted() {
    //获取语言环境
    this.language = localStorage.getItem("language");
  },
  methods: {
    queryAccount() {
      if (this.account) {
        this.loading = true;
        this.$Server
          .post("/ucenter/web/officialVerification ", { account: this.account })
          .then(res => {
            this.loading = false;
            if (res.data.code == 0) {
              if (res.data.data === true) {
                this.logType = 1;
                this.isShow = true;
              } else {
                this.logType = 2;
                this.isShow = true;
              }
            }
          })
          .catch(err => {
            this.loading = false;
          });
      } else {
        this.$message.error(this.$t("officialVerification.placeholder"));
      }
    },
    cancelLog() {
      this.isShow = false;
    }
  }
};
</script>
<style scoped lang="less">
.official-verification {
  // width: 588px;
  border-top: 1px solid #e7e9f2;
  margin: 0 auto;
  padding: 128px 0 100px 0;
  .official-title {
    font-size: 32px;
    color: var(--font-primary-color);
    line-height: 38px;
    font-style: normal;
    .img {
      width: 140px;
      height: 30px;
      background: url("~@/assets/logo.png")
        no-repeat;
      background-size: auto 100%;
    }
    .text {
      margin-left: 8px;
      font-weight: 700;
    }
  }
  .btn-box {
    width: 588px;
    margin: 0 auto;
    margin-top: 48px;
    .account {
      width: 480px;
      height: 52px;
      margin: 0 24px 0 0;

      /deep/ .el-input__inner {
        height: 52px;
        line-height: 52px;
        background: rgba(216, 216, 216, 0);
        border-radius: 6px;
        border: 1px solid #e7e9f2;
        font-size: 16px;
        color: #04091a;
        line-height: 19px;
        // text-align: left;
        font-style: normal;
        font-weight: 500;
      }
    }
    .rtl {
      margin: 0 0 0 24px;
    }
    .btn {
      min-width: 84px;
      height: 52px;
      font-size: 16px;
      color: #ffffff;
      font-weight: 500;
    }
  }
  .tip-box {
    width: 588px;
    margin: 0 auto;
    margin-top: 60px;
    .title {
      font-size: 18px;
      color: #04091a;
      line-height: 22px;
      font-style: normal;
      font-weight: 500;
    }
    .tip-pre {
      margin-top: 16px;
      font-size: 14px;
      color: #04091a;
      line-height: 24px;
      font-style: normal;
      pre {
        white-space: break-spaces;
      }
    }
  }
}
.official-verification-mobile {
  margin-top: 1.6rem;
  // width: 100%;
  padding: 0 0.4rem;
  overflow: hidden;
  .official-title {
    font-weight: 500;
    font-size: 0.64rem;
    color: var(--font-primary-color);
    line-height: 1.0133rem;
    text-align: left;
    font-style: normal;
    .img {
      flex: 0 0 2.3733rem;
      width: 2.3733rem;
      height: 0.7467rem;
      background: url("~@/assets/logo.png")
        no-repeat center;
      background-size: 100% auto;
    }
    .text {
      font-weight: 500;
    }
    .text-fa {
      margin-right: 0.08rem;
    }
    .text-other {
      margin-left: 0.08rem;
    }
  }
  .btn-box {
    margin-top: 0.8533rem;
    position: relative;
    .account {
      width: 100%;
      /deep/ .el-input__inner {
        height: 1.1733rem;
        line-height: 1.1733rem;
        background: rgba(216, 216, 216, 0);
        border-radius: 0.16rem;
        border: 1px solid #e7e9f2;
        font-size: 0.3733rem;
        color: #04091a;
        font-style: normal;
      }
    }

    .btn {
      position: absolute;
      top: 0.16rem;
      right: 0.2133rem;
      min-width: 1.6rem;
      height: 0.8533rem;
      line-height: 0;
      background: var(--background-primary-color);
      border-radius: 0.16rem;
      span {
        line-height: 0.4267rem;
      }
    }
    .btn-fa {
      position: absolute;
      top: 0.16rem;
      left: 0.2133rem;
      min-width: 1.6rem;
      height: 0.8533rem;
      // line-height: 0.8533rem;
      background: var(--background-primary-color);
      border-radius: 0.16rem;
      line-height: inherit;
      vertical-align: top;
      /deep/span{
        vertical-align:top;
        display: inline-block;
        line-height:0.9;
      }
    }
  }
  .tip-box {
    margin-top: 0.96rem;
    .title {
      font-size: 0.3733rem;
      color: #04091a;
      line-height: 0.4533rem;
      text-align: left;
      font-style: normal;
      font-weight: 500;
    }
    .tip-pre {
      margin-top: 0.32rem;
      font-size: 0.32rem;
      color: #565d73;
      line-height: 0.4533rem;
      text-align: left;
      font-style: normal;
      pre {
        white-space: break-spaces;
        line-height: 0.4533rem;
      }
    }
  }
}
.fa-style{
  .btn-box .account /deep/ .el-input__inner {
    text-align: right;
    direction: ltr;
  }
  .official-verification-mobile .tip-box .title{
    text-align: right;
  }
  .official-verification-mobile .tip-box .tip-pre pre{
    text-align: right;
  }
}
</style>
