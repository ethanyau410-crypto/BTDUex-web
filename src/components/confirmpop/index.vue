<template>
  <div class="confirm_pop_com">
    <el-dialog
      :close-on-click-modal="false"
      :title="tipText"
      :visible.sync="showAddPayPop"
      :showClose="showClose"
      custom-class="addr_mask_card"
      width="418px"
      center
    >
      <div class="ad_card_block">
        <div class="no_payment_tip" v-if="centerText">
          {{ centerText }}
        </div>
        <div class="no_payment_tip two" v-if="delTip">
          {{ $t("admanage.t33")
          }}<span class="blue">{{ $t("admanage.t34") }}</span
          >{{ $t("admanage.t35") }}
        </div>

        <div class="btn_row">
          <button
            v-if="isShowCasncelBtn"
            class="cancel_btn btn"
            @click.stop="cancelBtn()"
          >
            {{ cancelText }}
          </button>
          <button class="confirm_btn btn" @click.stop="confirmBtn">
            {{ confirmText }}
          </button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import myUtils from "@/lib/utils/myutils.js";
export default {
  props: {
    isShowCasncelBtn: { type: Boolean, default: true },
    tipText: { type: String, default: "" },
    centerText: { type: String, default: "" },
    delTip: { type: Boolean, default: false },
    confirmText: { type: String, default: "" },
    cancelText: { type: String, default: "" },
    showClose: { type: Boolean, default: true }
  },
  data() {
    return {
      showAddPayPop: false
    };
  },
  methods: {
    showPop() {
      this.showAddPayPop = true;
    },
    cancelBtn() {
      this.showAddPayPop = false;
    },
    confirmBtn: myUtils.throttle(function() {
      this.$emit("toConfirm");
      this.showAddPayPop = false;
    })
  }
};
</script>
<style lang="less" scoped>
.confirm_pop_com {
  .addr_mask_card {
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
      padding-top: 0px;

      // 内容区
      .ad_card_block {
        width: 100%;
        background-color: #ffffff;

        .second_row {
          margin: 24px 0 16px;
          .li {
            margin-bottom: 10px;
            font-size: 14px;
            font-family: PingFangSC-Semibold, PingFang SC;
            font-weight: 500;
            color: #666666;
            display: flex;
            align-items: center;
            span {
              margin-right: 6px;
              font-weight: 600;
              color:var(--font-primary-color);
            }
          }
        }
        .no_payment_tip {
          margin: 30px 0 40px;
          width: 100%;
          text-align: center;
          font-size: 14px;
          font-family: PingFangSC-Semibold, PingFang SC;
          font-weight: 500;
          color: #666666;
          &.two {
            margin: 20px 0 50px;
            .blue {
               color:var(--font-primary-color);
            }
          }
        }
        .btn_row {
          margin-top: 26px;
          width: 370px;
          display: flex;
          align-items: center;
          .btn {
            //   margin-top: 26px;
            //   width: 370px;
            flex: 1;
            height: 40px;
            line-height: 40px;
            text-align: center;
            color: #ffffff;
            border-radius: 6px;
            cursor: pointer;
            &:first-child {
              margin-right: 5px;
              background-color: #b9b9b9;
            }
            &:last-child {
              margin-left: 5px;
              background: var( --background-primary-color);
            }
          }
        }
      }
    }
  }
}
/deep/ .el-dialog {
  /* .el-dialog__header{
    border-bottom: 1px solid rgba(0,0,0,0.06);
  } */
  .el-dialog__body{
    padding-bottom: 0;
  }
  .ad_card_block{
    .btn_row{
      width: 100%;
      margin: 0 -25px;
      padding: 10px 25px;
      display: flex;
      justify-content: flex-end;
      border-top: 1px solid rgba(0,0,0,0.06);
      margin-top: 16px;
      .btn{
        width: auto;
        height: 32px;
        background: var(--background-primary-color);
        border-radius: 16px;
        padding: 0 21px;
        display: flex;
        align-items: center;
        font-size: 14px;
        font-weight: 400;
        color: #FFFFFF;
        line-height: 22px;
        &.cancel_btn{
          background: rgba(0,0,0,0.04);
          color: rgba(0,0,0,0.85);
        }
      }
      .btn+.btn{
        margin-left: 16px;
      }
    }
  }
}
</style>
