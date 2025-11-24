<template>
  <div class="bind-google">
    <el-dialog
      :close-on-click-modal="false"
      :title="popTitle"
      :visible.sync="isShowOptionPop"
      custom-class="account_mask_card"
      width="540px"
      center
    >
      <div class="yellow-box">
        <img class="left-icon" src="@/assets/Refactor/currency/tip.svg" alt="" />
        <div class="right-text">
          {{ $t("bindgoogle.t3") }}
        </div>
      </div>
      <div class="grey-tip">
        {{ $t("bindgoogle.t4") }}
      </div>
      <div class="setp-one" v-if="curStep == 1">
        <div class="down-tit">
          <div class="left-icon">1</div>
          <div class="right-text">{{ $t("bindgoogle.t5") }}</div>
        </div>
        <div class="down-desc">
          {{ $t("bindgoogle.t6") }}
        </div>
        <div class="down-btns">
          <div class="apple-btn down-btn">
            <img
              class="store-icon"
              src="@/assets/Refactor/currency/apple.svg"
              alt=""
              v-if="theme === 'dark'"
            />
            <img
              class="store-icon"
              src="@/assets/Refactor/currency/apple-default.svg"
              alt=""
              v-else
            />
            <div class="text">App Store</div>
            <div class="down-url">
              <vue-qr
                text="https://apps.apple.com/cn/app/google-authenticator/id388497605"
                :margin="0"
              ></vue-qr>
            </div>
          </div>
          <div class="android-btn down-btn">
            <img
              class="store-icon"
              src="@/assets/Refactor/currency/googleplay@2x.svg"
              alt=""
              v-if="theme === 'dark'"
            />
            <img
              class="store-icon"
              src="@/assets/Refactor/currency/googleplay@2x-default.svg"
              alt=""
              v-else
            />
            <div class="text">Google Play</div>
            <div class="down-url">
              <vue-qr
                text="https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2"
                :margin="0"
              ></vue-qr>
            </div>
          </div>
        </div>
        <div class="aabtn">
          <div class="next-step three_btn" @click="curStep = 2">
            {{ $t("chapaypass.t4") }}
          </div>
        </div>

      </div>
      <div class="setp-two" v-if="curStep == 2">
        <div class="down-tit">
          <div class="left-icon">2</div>
          <div class="right-text">{{ $t("bindgoogle.t11") }}</div>
        </div>
        <div class="down-desc">
          {{ $t("bindgoogle.t12") }}
        </div>
        <div class="yellow-tip">
          {{ $t("bindgoogle.t13") }}
        </div>
        <div class="googlekey-box">
          <div class="left-qr">
            <vue-qr v-if="googleCode" :text="googleCode" :margin="0"></vue-qr>
          </div>
          <div class="right-block">
            <div class="tit">{{ $t("bindgoogle.t14") }}:</div>
            <div class="google-key" @click="copyGoogleCode()">
              <div class="key-text"  v-if="googleCode && googleCode.indexOf('=') != -1">{{ googleCode.split("=")[1] }}</div>
              <img
                class="copy-btn"
                src="@/assets/Refactor/currency/Copy.png"
                alt=""
              />
            </div>
          </div>
        </div>
        <div class="blue-btns aabtn">
          <div class="pro-btn blue-btn three_btn" @click="curStep = 1">
            {{ $t("bindgoogle.t15") }}
          </div>
          <div class="next-btn blue-btn three_btn" @click="curStep = 3">
            {{ $t("bindgoogle.t16") }}
          </div>
        </div>
      </div>
      <div class="setp-three" v-if="curStep == 3">
        <div class="down-tit">
          <div class="left-icon">3</div>
          <div class="right-text">{{ $t("bindgoogle.t7") }}</div>
        </div>
        <div class="input-block">
          <div class="input-tit">{{ $t("bindgoogle.t8") }}</div>
          <input
            class="input-key"
            :placeholder="$t('bindgoogle.t9')"
            type="text"
            maxlength="6"
            v-model.trim="inputGoogleCode"
          />
        </div>
        <div class="aabtn">
          <div class="bind-btn three_btn" @click.stop="bindGoogleCode()">
            {{ $t("bindgoogle.t10") }}
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import vueQr from "vue-qr";
import myutils from "@/lib/utils/myutils.js";
import { mapGetters } from "vuex";
export default {
  components: {
    vueQr
  },
  data() {
    return {
      popTitle: this.$t("bindgoogle.t1"),
      isShowOptionPop: false,
      curStep: 1,
      googleCode: "",
      inputGoogleCode: ""
    };
  },
  computed: {
    ...mapGetters(["theme"])
  },
  watch: {
    isShowOptionPop(value) {
      if (!value) {
        setTimeout(() => {
          this.curStep = 1;
          this.inputGoogleCode = "";
        }, 300);
      }
    }
  },
  created() {},
  methods: {
    // 复制账号
    copyGoogleCode() {
      const copyMsg = myutils.h5Copy(this.googleCode.split("=")[1]);
      this.$message({
        type: copyMsg == 1 ? "success" : "error",
        message:
          copyMsg == 1 ? this.$t("orderdetail.t70") : this.$t("orderdetail.t71")
      });
    },
    getGoogleCode() {
      var that = this;
      that.$Server
        .post("/ucenter/web/security/google")
        .then(res => {
          if (res.data.code == 0) {
            this.googleCode =
              res && res.data && res.data.data ? res.data.data : "";
            console.log("this.googleCode", this.googleCode);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {});
    },
    bindGoogleCode() {
      var that = this;
      if (!this.inputGoogleCode) {
        this.$message.error(this.$t("bindgoogle.t2"));
        return;
      }
      console.log("this.inputGoogleCode", this.inputGoogleCode);
      that.$Server
        .post("/ucenter/web/bind/google", { code: this.inputGoogleCode })
        .then(res => {
          console.log("res.data", res.data);
          if (res.data.code == 0) {
            that.$message.success(res.data.message);
            that.isShowOptionPop = false;
            that.$emit("reget");
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {});
    },

    showPop(value) {

      this.isShowOptionPop = true;
      this.getGoogleCode();
    }
  }
};
</script>
<style lang="less" scoped>
.bind-google {
  .account_mask_card {
    border-radius: 12px;
    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: #333333;
      }
      .el-dialog__headerbtn {
        .el-dialog__close {
          color: #b2c9db;
        }
      }
    }
    .el-dialog__body {
      padding-top: 14px;

      .yellow-box {
        width: 100%;
        padding: 14px;
        box-sizing: border-box;
        background: var(--background-input-gray);
        border-radius: 16px;
        display: flex;
        gap: 10px;
        .left-icon {
          width: 24px;
          height: 24px;
        }
        .right-text {
          font-size: 14px;
          font-weight: 400;
          color: var(--text-primary-color);
          line-height: 20px;
        }
      }
      .grey-tip {
        margin-top: 24px;
        width: 100%;
        font-size: 14px;

        font-weight: 400;
        color: var(--font-subtitle);
        line-height: 16px;
      }
      .down-tit {
        margin: 25px 0 14px;
        display: flex;
        align-items: center;
        gap: 6px;
        .left-icon {
          width: 24px;
          height: 24px;
          border-radius: 50% 50%;
          line-height: 24px;
          text-align: center;
          background: var( --background-primary-color);
          color: var(--text-primary-color);
          font-size: 16px;
          font-weight: 500;
        }
        .right-text {
          font-size: 16px;

          font-weight: 500;
          color: var(--text-primary-color);
          line-height: 20px;
        }
      }
      .down-desc {
        width: 100%;
        box-sizing: border-box;
        font-size: 14px;

        font-weight: 400;
        color: var(--font-subtitle);
        line-height: 20px;
      }
      .yellow-tip {
        margin-top: 3px;
        width: 100%;
        padding-left: 24px;
        box-sizing: border-box;
        font-size: 9px;

        font-weight: 500;
        color: #f28f33;
        line-height: 14px;
      }
      .googlekey-box {
        margin-top: 15px;
        display: flex;
        width: 100%;
        padding-left: 24px;
        box-sizing: border-box;
        .left-qr {
          img {
            width: 76px;
            height: 76px;
          }
          margin-right: 39px;
        }
        .right-block {
          flex: 1;
          .tit {
            width: 100%;
            font-size: 12px;

            font-weight: 500;
            color: var(--font-white);
            line-height: 14px;
          }
          .google-key {
            margin-top: 6px;
            width: 100%;
            display: flex;
            align-items: center;
            .key-text {
              cursor: pointer;
              // flex: 1;
              width: 204px;
              padding: 0 10px;
              box-sizing: border-box;
              height: 34px;
              background: var(--background-input);
              border-radius: 4px;
              border: 1px solid var(--background-input);
              font-size: 12px;

              font-weight: 500;
              color: var(--font-white);
              text-align: center;
              line-height: 34px;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
              border-radius: 20px;
            }
            .copy-btn {
              margin-left: 8px;
              width: 20px;
              height: 20px;
              cursor: pointer;
            }
          }
        }
      }
      .blue-btns {
        margin-top: 18px;
        width: 100%;
        display: flex;
        .blue-btn {
          width: 172px;
          background: var( --background-primary-color);
          border-radius: 6px;
          font-size: 12px;

          font-weight: 500;
          color: var(--font-black);
          text-align: center;
          line-height: 40px;
          cursor: pointer;
          &.pro-btn {
            margin-right: 26px;
          }
        }
      }
      .down-btns {
        margin-top: 24px;
        width: 100%;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 24px;
        .down-btn {
          cursor: pointer;
          position: relative;
          flex: 1;
          height: 65px;
          border-radius: 16px;
          border: 1px solid var(--border-tag-gray);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          transition: border-color 0.3s ease-in-out;
          &:hover {
            border-color: var(--primary-color);
            .down-url {
              display: block;
            }
          }
          .down-url {
            display: none;
            position: absolute;
            top: -96px;
            width: 86px;
            height: 86px;
            padding-top: 5px;
            padding-left: 5px;
            box-sizing: border-box;
            background-color: #fff;
            // border: 1px solid #333333;
            // border-radius: 3px;
            img {
              width: 76px;
              height: 76px;
            }
          }
          .store-icon {
            width: 40px;
            height: 40px;
          }
          .text {
            color: var(--text-primary-color);
            font-size: 22px;
            font-weight: 500;
          }
        }
      }
      .aabtn{
        display: flex;
        justify-content: flex-end;
      }
      .next-step {
        padding: 0 10px;
        width: 61px;
        height: 32px;
        line-height: 32px;
        background: var( --background-primary-color);
        border-radius: 16px;
        font-size: 12px;

        font-weight: 500;
        color: #ffffff;
        text-align: center;
        cursor: pointer;
      }

      .input-block {
        width: 100%;
        padding-left: 24px;
        box-sizing: border-box;
        .input-tit {
          margin-bottom: 8px;
          font-size: 12px;

          font-weight: 500;
          color: #666666;
          line-height: 14px;
        }
        .input-key {
          padding-left: 10px;
          box-sizing: border-box;
          width: 100%;
          height: 40px;
          border-radius: 4px;
          border: 1px solid #3967f1;
          outline: none;
        }
      }
      .bind-btn {
        width: 100%;
        background: var( --background-primary-color);
        border-radius: 6px;
        font-size: 12px;

        font-weight: 500;
        color: #ffffff;
        text-align: center;
        cursor: pointer;
      }
    }
  }
}
/deep/ .el-dialog {
  .el-dialog__body{
    padding-bottom: 0;
    .aabtn{
      width: 100%;
      padding: 28px 25px;
      display: flex;
      justify-content: flex-end;
      margin-top: 0;
      .three_btn{
        width: 100%;
        height: 56px;
        background: var(--background-primary-color);
        border-radius: 32px;
        padding: 0 21px;
        display: flex;
        align-items: center;
        font-size: 20px;
        font-weight: 500;
        color: var(--background-pure-black);
        &.cancle_btn{
          background: rgba(0,0,0,0.04);
          color: rgba(0,0,0,0.85);
        }
      }
      .three_bt+.three_bt{
        margin-left: 16px;
      }
    }
  }
}
.fa-style{
  .bind-google .account_mask_card .el-dialog__body .down-tit .left-icon{
    margin-right: 0;
    margin-left: 5px;
  }
  .bind-google .account_mask_card .el-dialog__body .yellow-box{
    padding-left: 5px;
  }
  .bind-google .account_mask_card .el-dialog__body .down-btns .down-btn.apple-btn{
    margin-right: 0;
    margin-left: 38px;
  }
  .bind-google .account_mask_card .el-dialog__body .down-btns{
    padding-left: 0;
    padding-right: 24px;
  }
  .bind-google .account_mask_card .el-dialog__body .googlekey-box .left-qr{
    margin-right:0;
    margin-left: 38px;
  }
  .bind-google .account_mask_card .el-dialog__body .blue-btns .blue-btn.pro-btn{
    margin-right: 0;
    margin-left: 26px;
  }
  .bind-google .account_mask_card .el-dialog__body .googlekey-box .right-block .google-key .copy-btn{
    margin-left: 0;
    margin-right: 8px;
  }
}
</style>
