<!-- 比赛参与弹窗 -->
<template>
  <el-dialog
    :title="$t('TradingCompetitionDialog.t21')"
    :visible.sync="visible"
    width="400px"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="trading-contest-dialog"
  >
    <div class="dialog-content">
      <div class="contest-info">
        {{ $t("TradingCompetitionDialog.t22") }}
      </div>

      <div class="fund-info">
        <div class="fund-item">
          <p class="label">
            {{ $t("TradingCompetitionDialog.t23") }}
          </p>
        </div>
      </div>
    </div>

    <div slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleConfirm">
        {{ $t("TradingCompetitionDialog.t24") }}
      </el-button>
      <el-button @click="handleCancel">
        {{ $t("TradingCompetitionDialog.t25") }}
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: "TradingContestDialog",
  props: {
    value: {
      type: Boolean,
      default: false
    },
    type: {
      type: String,
      default: ""
    }
  },
  computed: {
    visible: {
      get() {
        return this.value;
      },
      set(val) {
        this.$emit("input", val);
      }
    }
  },
  methods: {
    handleConfirm() {
      this.getTradingCompetitionV2(true);
    },
    handleCancel() {
      this.$emit("cancel");
      this.getTradingCompetitionV2(false);
    },
    async getTradingCompetitionV2(bool) {
      let {
        data
      } = await this.$Server.post(
        "/ucenter/web/tradingContest/tradingCompetitionV2",
        { trueOrFalse: bool }
      );
      let resData = data.data;
      if (data.code === 500) {
        this.$alert(data.message, {
          type: "warning",
          center: true
        });
      } else if (resData.code === 0) {
        if (bool) {
          if (this.type === "spot") {
            this.$message.success(this.$t("TradingCompetitionDialog.t1"));
          } else {
            this.$message.success(this.$t("TradingCompetitionDialog.t2"));
            this.$emit("confirm");
          }
        }
        this.visible = false;
      } else {
        this.$message.warning(resData.message);
      }
    }
  }
};
</script>

<style lang="less" scoped>
.dialog-content {
  padding: 10px 0;

  .time-info {
    color: #999;
    font-size: 14px;
    margin-bottom: 20px;
    text-align: left;
  }

  .contest-info {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 18px;
    color: #04091a;
    margin-bottom: 17px;
  }

  .fund-info {
    .fund-item {
      display: flex;
      margin-bottom: 12px;
      font-size: 14px;
      line-height: 1.4;

      .label {
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        font-size: 14px;
        color: #8d93a6;
      }

      .value {
        color: #333;
        margin-left: 5px;
      }
    }
  }
}

.dialog-footer {
  display: flex;
  gap: 15px;
  justify-content: center;
  padding-top: 0px;
  .el-button {
    width: 150px;
    height: 40px;
  }
  .cancel-btn {
    background: #f5f5f5;
    border: 1px solid #ddd;
    color: #666;
    padding: 10px 30px;
    border-radius: 4px;

    &:hover {
      background: #eee;
    }
  }

  .confirm-btn {
    background: #1890ff;
    border: 1px solid #1890ff;
    color: white;
    padding: 10px 30px;
    border-radius: 4px;

    &:hover {
      background: #40a9ff;
      border-color: #40a9ff;
    }
  }
}

// 移动端响应式设计
@media (max-width: 768px) {
  .dialog-content {
    padding: 8px 0;

    .contest-info {
      font-size: 16px;
      margin-bottom: 15px;
      line-height: 1.4;
    }

    .fund-info {
      .fund-item {
        margin-bottom: 10px;
        font-size: 13px;

        .label {
          font-size: 13px;
        }
      }
    }
  }

  .dialog-footer {
    gap: 10px;

    .el-button {
      flex: 1;
      height: 44px;
      font-size: 16px;
    }
  }
}
</style>

<style lang="less">
.trading-contest-dialog {
  .el-dialog__header {
    padding: 20px 20px 0;
    .el-dialog__title {
      font-family: PingFang SC, PingFang SC;
      font-weight: 500;
      font-size: 20px;
      color: #04091a;
    }
  }

  .el-dialog__body {
    padding: 20px;
  }

  .el-dialog__footer {
    padding: 0 20px 20px;
  }

  // 移动端响应式设计
  @media (max-width: 768px) {
    width: 90% !important;
    max-width: 400px;
    margin: 0 auto;

    .el-dialog__header {
      padding: 15px 15px 0;
      .el-dialog__title {
        font-size: 18px;
      }
    }

    .el-dialog__body {
      padding: 15px;
    }

    .el-dialog__footer {
      padding: 0 15px 15px;
    }
  }

  @media (max-width: 480px) {
    width: 95% !important;

    .el-dialog__header {
      padding: 12px 12px 0;
      .el-dialog__title {
        font-size: 16px;
      }
    }

    .el-dialog__body {
      padding: 12px;
    }

    .el-dialog__footer {
      padding: 0 12px 12px;
    }
  }
}
</style>
