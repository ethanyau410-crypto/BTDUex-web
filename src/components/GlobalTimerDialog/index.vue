<!-- 比赛结束资格弹窗 -->
<template>
  <div class="global-timer-dialog">
    <el-dialog
      :visible.sync="visible"
      :close-on-click-modal="false"
      :show-close="true"
      :close-on-press-escape="false"
      custom-class="timer-dialog-wrapper"
      width="400px"
      top="100px"
      @close="handleClose"
    >
      <!-- <div slot="title" class="dialog-title"> -->
      <!-- {{ $t("TradingCompetitionDialog.t3") }} -->
      <!-- </div> -->

      <!-- <div class="dialog-content">
        <div class="congratulations-text">
          {{ $t("TradingCompetitionDialog.t4") }}
        </div>

        <div class="result-info">
          {{ $t("TradingCompetitionDialog.t5") }}&nbsp;{{
            competitionData.profit || 0
          }}USDT。&nbsp;{{ $t("TradingCompetitionDialog.t6") }}&nbsp;{{
            competitionData.rank || 0
          }}&nbsp; {{ $t("TradingCompetitionDialog.t7") }}&nbsp;{{
            competitionData.reward || 0
          }}USDT&nbsp;{{ $t("TradingCompetitionDialog.t8") }}
        </div>

        <div class="notice-text">
          <p>
            {{ $t("TradingCompetitionDialog.t9") }}
          </p>
          <p>
            {{ $t("TradingCompetitionDialog.t10") }}
          </p>
        </div>

        <div class="form-section">
          <div class="form-item">
            <span>{{ $t("TradingCompetitionDialog.t11") }}:</span>
            <el-input
              v-model="formData.name"
              :placeholder="$t('TradingCompetitionDialog.t11')"
              size="small"
            />
          </div>

          <div class="form-item">
            <span>{{ $t("TradingCompetitionDialog.t12") }}:</span>
            <el-input
              v-model="formData.country"
              :placeholder="$t('TradingCompetitionDialog.t12')"
              size="small"
            />
          </div>

          <div class="form-item">
            <span>{{ $t("TradingCompetitionDialog.t13") }}:</span>
            <el-input
              v-model="formData.whatsApp"
              :placeholder="$t('TradingCompetitionDialog.t13')"
              size="small"
            />
          </div>

          <div class="form-item">
            <span>{{ $t("TradingCompetitionDialog.t14") }}:</span>
            <el-input
              v-model="formData.email"
              :placeholder="$t('TradingCompetitionDialog.t14')"
              size="small"
            />
          </div>
        </div>

        <div class="tips-section">
          <div class="tip-item">
            {{ $t("TradingCompetitionDialog.t15") }}
          </div>
          <div class="tip-item">
            {{ $t("TradingCompetitionDialog.t16") }}&nbsp;{{
              competitionData.whatsapp || ""
            }}&nbsp;{{ $t("TradingCompetitionDialog.t17") }}
          </div>
          <div class="tip-item" style="margin-top: 12px;">
            {{ $t("TradingCompetitionDialog.t18") }}
          </div>
        </div>
      </div> -->
      <div class="dialog-content">
        <div class="congratulations-text">
          {{ $t("TradingCompetitionDialog.t27") }}
        </div>
        <div class="congratulations-text">
          {{ $t("TradingCompetitionDialog.t28" ,{rank: competitionData.rank || 0, reward: competitionData.reward || 0}) }}
        </div>
        <div class="congratulations-text">
          {{ $t("TradingCompetitionDialog.t29") }}
        </div>
        <div class="congratulations-text">
          {{ $t("TradingCompetitionDialog.t30") }}
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClose" class="confirm-btn">{{
          $t("TradingCompetitionDialog.t19")
        }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { mapState, mapMutations } from "vuex";

export default {
  name: "GlobalTimerDialog",
  data() {
    return {
      currentTimestamp: Date.now(),
      formData: {
        name: "",
        country: "",
        whatsApp: "",
        email: ""
      },
      dataWhetherVisible: false
    };
  },
  computed: {
    ...mapState("app", ["globalDialog"]),
    visible: {
      get() {
        return this.globalDialog.show;
      },
      set(val) {
        this.setGlobalDialogShow(val);
      }
    },
    targetTimestamp() {
      return this.globalDialog.targetTimestamp;
    },
    // 获取比赛数据
    competitionData() {
      return this.globalDialog.competitionData || {};
    }
  },
  // mounted(){
  //   this.initDataWhetherFillIn()
  // },
  methods: {
    ...mapMutations("app", ["setGlobalDialogShow"]),
    // initDataWhetherFillIn(){
    //   if(this.globalDialog.show){
    //     this.$Server.get("/ucenter/web/tradingContest/dataWhetherFillIn").then(res => {
    //       let resData = res.data;
    //       if(resData.code === 0 && resData.data && !resData.data.dataWhetherFillIn){
    //         this.dataWhetherVisible = true
    //       }
    //     });
    //   }
    // },
    handleClose() {
      this.setGlobalDialogShow(false);
      // 重置比赛数据
      this.$store.commit("app/setGlobalDialogData", {
        rank: null,
        profit: null,
        reward: null,
        whatsapp: null
      });
      this.$emit("close");
    },

    handleConfirm() {
      // 验证表单
      if (
        !this.formData.name ||
        !this.formData.country ||
        !this.formData.whatsApp ||
        !this.formData.email
      ) {
        this.$message.warning(this.$t("TradingCompetitionDialog.t20"));
        return;
      }
      // 验证邮箱格式
      // const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      // if (!emailReg.test(this.formData.email)) {
      //   this.$message.warning("请输入正确的邮箱格式");
      //   return;
      // }
      this.$Server
        .post("/ucenter/web/tradingContest/dataCollection", this.formData)
        .then(res => {
          let resData = res.data;
          if (resData.code === 0) {
            this.setGlobalDialogShow(false);
            // 重置比赛数据
            this.$store.commit("app/setGlobalDialogData", {
              rank: null,
              profit: null,
              reward: null,
              whatsapp: null
            });
            this.$emit("confirm", this.formData);
          } else {
            this.$message.warning(resData.message);
          }
        });

      // 重置表单
      this.formData = {
        name: "",
        country: "",
        whatsApp: "",
        email: ""
      };
    }
  }
};
</script>

<style lang="less" scoped>
.global-timer-dialog {
  .dialog-title {
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 20px;
    color: #04091a;
  }
  /deep/ .timer-dialog-wrapper {
    border-radius: 12px;
    // .el-dialog__header {
    //   display: none;
    // }
    .el-dialog__body {
      padding: 20px;

      .dialog-content {
        .congratulations-text {
          font-family: PingFang SC, PingFang SC;
          font-weight: 500;
          font-size: 16px;
          color: #04091a;
          line-height: 22px;
          margin-bottom: 10px;
        }

        .result-info {
          margin-top: 5px;
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          font-size: 14px;
          color: #8d93a6;
        }
        .notice-text {
          margin-top: 10px;
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          font-size: 14px;
          color: #8d93a6;
          margin-bottom: 18px;
        }

        .form-section {
          .form-item {
            margin-bottom: 15px;
            border: 1px solid #e7e9f2;
            border-radius: 4px 4px 4px 4px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0 10px;
            span {
              display: block;
              font-family: PingFang SC, PingFang SC;
              font-weight: 400;
              font-size: 14px;
              color: #04091a;
              flex-shrink: 0;
            }

            .el-input {
              width: 100%;
            }
          }
        }

        .tips-section {
          margin-top: 20px;
          padding-top: 15px;
          border-top: 1px solid #eee;

          .tip-item {
            font-family: PingFang SC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #8d93a6;
          }
        }
      }

      // 设置输入框文字和 placeholder 都右对齐
      .el-input__inner {
        text-align: right;
        padding: 10px;
        border: none;
        outline: none;
      }

      .el-input__inner::placeholder {
        text-align: right;
      }

      .el-input__inner::-webkit-input-placeholder {
        text-align: right;
      }

      .el-input__inner::-moz-placeholder {
        text-align: right;
      }

      .el-input__inner:-ms-input-placeholder {
        text-align: right;
      }
    }

    .el-dialog__footer {
      padding: 15px 20px 20px;
      text-align: center;
      .confirm-btn {
        width: 337px;
        height: 40px;
      }
    }
  }
}
</style>
