<template>
  <el-dialog
    :title="$t('copyTrading.followSettionDialog.t1')"
    :visible.sync="dialogVisible"
    width="540px"
    :before-close="handleClose"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    class="dilog"
  >
    <div class="bm bm-ver" v-loading="loading">
      <div class="user-box bm">
        <img
          :src="
            userInfo.headAddress
              ? userInfo.headAddress
              : require('@/assets/imgs/trader-avatar.png')
          "
          alt=""
        />
        <div class="user-right">
          <div class="name bm bm-ac">
            {{ userInfo.name }}
            <img
              class="name-icon"
              src="@/assets/imgs/copy-trading/logo.png"
              alt=""
            />
          </div>
          <div class="label">
            <div class="bm bm-ac">
              <img
                class="person-icon"
                src="@/assets/imgs/copy-trading/person.png"
                alt=""
              />
              <div class="bm bm-ac number">
                <div class="hover">{{ userInfo.followerNum }}</div>
                /{{ userInfo.followerNumLimit }}
              </div>
            </div>
            <div class="label-text">
              <span v-if="userInfo.labels[0] == 1">
                {{ $t("copyTrading.label1") }}</span
              >
              <span v-if="userInfo.labels[1] == 1">
                {{ $t("copyTrading.label2") }}</span
              >
              <span v-if="userInfo.labels[2] == 1">
                {{ $t("copyTrading.label3") }}</span
              >
            </div>
          </div>
        </div>
      </div>
      <div class="nav bm bm-ac">
        <div
          class="bm bm-ac bm-pc"
          @click="navChange('FIX_NUMBER')"
          :class="followParams.followType === 'FIX_NUMBER' ? 'active' : ''"
        >
          {{ $t("copyTrading.followSettionDialog.t2") }}
        </div>
        <div
          class="bm bm-ac bm-pc"
          @click="navChange('FIX_MUL')"
          :class="followParams.followType === 'FIX_MUL' ? 'active' : ''"
        >
          {{ $t("copyTrading.followSettionDialog.t3") }}
        </div>
      </div>
      <div class="content">
        <div>
          <el-input
            class="input FIX_MUL"
            v-model="followParams.number"
            :placeholder="
              followParams.followType === 'FIX_MUL'
                ? `${followSettingData.minMulValue}-${followSettingData.maxMulValue}`
                : `${followSettingData.minFixAmount}-${followSettingData.maxFixAmount}`
            "
            :min="
              followParams.followType === 'FIX_MUL'
                ? followSettingData.minMulValue
                : followSettingData.minFixAmount
            "
            :max="
              followParams.followType === 'FIX_MUL'
                ? followSettingData.maxMulValu
                : followSettingData.maxFixAmount
            "
          >
            <div :slot="fix" class="unit">
              {{
                followParams.followType === "FIX_MUL"
                  ? $t("copyTrading.followSettionDialog.t4")
                  : "USDT"
              }}
            </div>
          </el-input>
          <div class="bzj-tip">
            {{
              followParams.followType === "FIX_MUL"
                ? $t("copyTrading.followSettionDialog.t5")
                : $t("copyTrading.followSettionDialog.t6")
            }}
          </div>
        </div>
        <div class="mode">
          <div class="mode-row bm bm-ac bm-pj">
            <div class="label">
              {{ $t("copyTrading.followSettionDialog.t7") }}
            </div>
            <div class="value">
              {{ $t("copyTrading.followSettionDialog.t8") }}
            </div>
          </div>
          <div class="mode-row bm bm-ac bm-pj">
            <div class="label">
              {{ $t("copyTrading.followSettionDialog.t9") }}
            </div>
            <div class="value">
              {{ $t("copyTrading.followSettionDialog.t10") }}
            </div>
          </div>
        </div>
        <div class="risk-box">
          <el-collapse v-model="activeNames">
            <el-collapse-item
              :title="$t('copyTrading.followSettionDialog.t11')"
              name="1"
            >
              <div class="risk-row">
                <div class="title">
                  {{ $t("copyTrading.followSettionDialog.t12") }}
                </div>
                <el-input
                  class="input"
                  v-model="followParams.stopLoss"
                  :placeholder="$t('copyTrading.followSettionDialog.t13')"
                >
                  <div :slot="fix" class="unit">
                    %
                  </div>
                </el-input>
                <div class="label">
                  {{ $t("copyTrading.followSettionDialog.t14") }}
                </div>
              </div>
              <div class="risk-row">
                <div class="title">
                  {{ $t("copyTrading.followSettionDialog.t15") }}
                </div>
                <el-input
                  class="input"
                  v-model="followParams.stopProfit"
                  :placeholder="$t('copyTrading.followSettionDialog.t16')"
                >
                  <div :slot="fix" class="unit">
                    %
                  </div>
                </el-input>
                <div class="label">
                  {{ $t("copyTrading.followSettionDialog.t17") }}
                </div>
              </div>
              <div class="risk-row">
                <div class="title">
                  {{ $t("copyTrading.followSettionDialog.t18") }}
                </div>
                <el-input
                  class="input"
                  v-model="followParams.maxFollowMargin"
                  :placeholder="$t('copyTrading.followSettionDialog.t23')"
                >
                  <div :slot="fix" class="unit">
                    %
                  </div>
                </el-input>
                <div class="label">
                  {{ $t("copyTrading.followSettionDialog.t19") }}
                </div>
              </div>
            </el-collapse-item>
          </el-collapse>
        </div>

        <div class="protocol">
          <el-checkbox v-model="checked" size="small"
            ><div class="protocol-text">
              {{ $t("copyTrading.followSettionDialog.t20") }}
              <span @click="goProtocol">{{
                $t("copyTrading.followSettionDialog.t21")
              }}</span>
            </div>
          </el-checkbox>
        </div>
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button
        :disabled="isBtnDisabled"
        type="primary"
        v-loading="followerBtnloading"
        @click="handleFollow"
        >{{ $t("copyTrading.followSettionDialog.t22") }}
      </el-button>
    </span>
  </el-dialog>
</template>
<script>
export default {
  name: "tradingExpertDialog",
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    data: {
      type: Object,
      default: () => {}
    },
    type: {
      type: String,
      default: ""
    }
  },
  data: () => {
    return {
      loading: false,
      input: "",
      checked: false,
      userInfo: {
        labels: []
      },
      url: {
        followSettings: "/uswap/follower/followSettings",
        followerFollow: "/uswap/follower/follow",
        followerFollowInfo: "/uswap/follower/followInfo"
      },
      dialogVisible: false,
      labels: [1, 1, 1],
      activeNames: ["1"],
      followSettingData: {},
      followParams: {
        followType: "FIX_NUMBER",
        number: "",
        stopLoss: "",
        stopProfit: "",
        maxFollowMargin: ""
      },
      followerBtnloading: false
    };
  },
  computed: {
    isBtnDisabled() {
      if (
        this.followParams.number &&
        this.followParams.stopLoss &&
        this.followParams.stopProfit &&
        this.followParams.followType &&
        this.checked
      ) {
        return false;
      }
      return true;
    },
    language() {
      return this.$store.state.app.language;
    },
    fix() {
      return this.language === "fa" ? "suffix" : "suffix";
    }
  },
  watch: {
    isShow: {
      handler(val) {
        this.userInfo = this.data || {
          labels: []
        };
        if (val) {
          if (this.type == "edit") {
            this.getFollowSettings();
          } else {
            this.followParams = {
              followType: "FIX_NUMBER",
              number: "",
              stopLoss: "",
              stopProfit: "",
              maxFollowMargin: ""
            };
          }
          this.checked = false;
        }

        this.dialogVisible = val;
      }
    }
  },
  created() {
    this.followSettings();
  },
  methods: {
    async getFollowSettings() {
      let { data } = await this.$Server.get(this.url.followerFollowInfo, {
        traderId: this.userInfo.traderMemberId
      });
      if (data.code == 200) {
        this.followParams.followType = data.data.followType;
        this.followParams.number = data.data.number;
        this.followParams.stopLoss = data.data.stopLoss;
        this.followParams.stopProfit = data.data.stopProfit;
        this.followParams.maxFollowMargin = data.data.maxFollowMargin;
      }
    },
    async followSettings() {
      this.loading = true;
      let { data } = await this.$Server.get(this.url.followSettings);
      this.loading = false;
      if (data.code == 200) {
        this.followSettingData = data.data;
      }
    },
    async followerFollow() {
      this.followerBtnloading = true;
      let params = {
        traderMemberId: this.userInfo.memberId || this.userInfo.traderMemberId,
        ...this.followParams
      };

      let { data } = await this.$Server.post(this.url.followerFollow, params);
      this.followerBtnloading = false;
      if (data.code == 200) {
        this.$message.success(data.message);
        this.$emit("sureLog");
      } else {
        this.$message.error(data.message);
      }
    },
    navChange(val) {
      this.followParams = {
        followType: "FIX_NUMBER",
        number: "",
        stopLoss: "",
        stopProfit: "",
        maxFollowMargin: ""
      };
      this.followParams.followType = val;
    },
    handleClose() {
      this.$emit("cancelLog");
    },
    sureLog() {
      this.$emit("sureLog");
    },
    async handleFollow() {
      let isTure = await this.goLogin();
      if (isTure) {
        this.followerFollow();
      }
    },
    goProtocol() {
      window.open("https://support.BTDUex.com/hc/zh-cn/articles/24222289105939");
    },
    goLogin() {
      return new Promise(res => {
        if (!this.$store.state.user.userInfo.token) {
          this.$router.push({
            name: "login",
            query: {
              redirect: this.$route.path
            }
          });
          res(false);
        }
        res(true);
      });
    }
  }
};
</script>
<style scoped lang="less">
* {
  box-sizing: border-box;
}
.dilog {
  .user-box {
    width: 100%;
    padding: 0 24px 26px 24px;
    > img {
      width: 80px;
      height: 80px;
      border-radius: 50%;
    }
    .user-right {
      margin-left: 20px;
      .name {
        font-size: 24px;
        color: #04091a;
        line-height: 29px;
        font-style: normal;
        font-weight: 500;
        .name-icon {
          width: 20px;
          height: 20px;
          margin-left: 7px;
        }
      }
      .label {
        margin-top: 8px;
        .person-icon {
          width: 14px;
          height: 14px;
          margin-right: 4px;
          margin-top: -2px;
        }
        .number {
          font-size: 12px;
          color: #8d93a6;
          line-height: 15px;
          font-style: normal;
          .hover {
            color: #04091a;
          }
        }
        .label-text {
          margin-top: 8px;
          span {
            background: #eef1f8;
            border-radius: 2px;
            padding: 3px 6px;
            font-size: 12px;
            color: #565d73;
            line-height: 15px;
            margin-right: 6px;
            font-style: normal;
          }
        }
      }
    }
  }
  .nav {
    height: 36px;
    background: #eef1f8;
    border-radius: 18px;
    padding: 0 2px;
    font-size: 14px;
    color: #8d93a6;
    line-height: 17px;
    font-weight: 500;

    > div {
      flex: 0 0 50%;
      cursor: pointer;
    }
    .active {
      height: 32px;
      background: #ffffff;
      border-radius: 16px;
      color: #04091a;
    }
  }
  .content {
    margin-top: 12px;

    /deep/ .el-input__suffix {
      top: 12px;
      right: 16px;
    }
    /deep/ .el-input__prefix {
      top: 12px;
      left: 16px;
    }
    .FIX_MUL {
      /deep/ .el-input__inner {
        padding-right: 55px;
      }
    }
    .input {
      /deep/ .el-input__inner {
        background: rgba(245, 247, 250, 0);
        border-radius: 4px;
        border: 1px solid #e7e9f2;
      }
    }
    .unit {
      font-size: 14px;
      color: #8d93a6;
      line-height: 17px;
      font-style: normal;
      font-weight: 500;
    }
    .bzj-tip {
      margin-top: 8px;
      font-size: 14px;
      color: #565d73;
      line-height: 17px;
      font-style: normal;
    }
    .mode {
      margin-top: 24px;
      padding: 16px;
      background: #f5f7fa;
      border-radius: 4px;
      .mode-row {
        margin-bottom: 12px;
        &:last-of-type {
          margin-bottom: 0;
        }
      }
      .label {
        font-size: 14px;
        color: #8d93a6;
        line-height: 17px;
        font-weight: 500;
      }
      .value {
        font-size: 14px;
        color: #04091a;
        line-height: 17px;
        font-weight: 500;
      }
    }
    .risk-box {
      margin-top: 24px;
      .risk-row {
        .title {
          margin-top: 20px;
          font-size: 14px;
          color: #04091a;
          line-height: 17px;
          font-weight: 500;
          margin-bottom: 8px;
        }
        .label {
          margin-top: 8px;
          font-size: 14px;
          color: #565d73;
          line-height: 17px;
          font-style: normal;
        }
      }
      /deep/ .el-collapse {
        border: 0;
      }
      /deep/ .el-collapse-item__header {
        font-size: 16px;
        color: #04091a;
        line-height: 19px;
        font-weight: 500;
        height: auto;
        border: 0;
      }
      /deep/ .el-collapse-item__arrow {
        margin: 0 6px;
        color: #8d93a6;
      }
      /deep/ .el-collapse-item__wrap {
        border: 0;
      }
      /deep/ .el-collapse-item__content:last-of-type {
        padding-bottom: 0;
      }
      /deep/ .el-collapse-item__header.is-active {
        height: auto;
      }
      /deep/ .el-icon-arrow-right {
        transform: rotate(90deg);
      }
      /deep/ .el-icon-arrow-right.is-active {
        transform: rotate(-90deg);
      }
      .title {
        font-size: 16px;
        color: #04091a;
        line-height: 19px;
        font-weight: 500;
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

      /deep/ .el-checkbox__inner::after {
        left: 5px;
        top: 2px;
      }
      /deep/ .el-checkbox__label {
        padding-left: 8px;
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
.fa-style {
  .dilog {
    .user-box {
      .user-right {
        margin: 0 20px 0 0;
        .name {
          .name-icon {
            margin: 0 7px 0 0;
          }
        }
        .label {
          .person-icon {
            margin: 0 4px 0 0;
          }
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
}
</style>
