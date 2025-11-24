<template>
  <div class="check-paypass-page">
    <el-dialog
      :close-on-click-modal="false"
      :title="$t('advertising.t52')"
      :visible.sync="isShowOptionPop"
      custom-class="option_mask_card"
      width="418px"
      center
    >
      <!-- 安全验证 -->
      <div class="userinfo_card_block">
        <div class="first_row">{{ $t("advertising.t53") }}</div>

        <div class="second_row">{{ $t("advertising.t54") }}</div>

        <div
          class="border_input_row padding-right"
          :class="{ red: !params.jyPassword && startCreate }"
        >
          <input
            v-if="!showPayPass"
            type="password"
            v-model.trim="params.jyPassword"
            :v-else-if="$t('advertising.t55')"
          />

          <input
            v-if="showPayPass"
            type="text"
            v-model.trim="params.jyPassword"
            :v-else-if="$t('advertising.t55')"
          />
          <span
            v-if="!showPayPass"
            class="eye iconfont icon-eye-slash"
            @click.stop="showPayPass = !showPayPass"
          ></span>
          <span
            v-if="showPayPass"
            class="eye iconfont icon-eyes"
            @click.stop="showPayPass = !showPayPass"
          ></span>
        </div>
      </div>
      <div class="three_btn">
        <button  @click.stop="confirmBtn()">
         {{ $t("advertising.t56") }}
        </button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import md5 from "md5";
export default {
  data() {
    return {
      isShowOptionPop: false, 
      showPayPass: false,
      startCreate: false,
      params: {
        jyPassword: ""
      },
      type: ""
    };
  },
  watch: {
    isShowOptionPop(value) {
      if (!value) {
        this.startCreate = false;
        this.showPayPass = false;
        this.params.jyPassword = "";
      }
    }
  },
  methods: {
    showPops(type) {
      this.type = type;
      this.isShowOptionPop = true;
    },
    confirmBtn() {
      this.startCreate = true;
      if (!this.params.jyPassword) {
        this.$message.error(this.$t("busorder.t81"));
        return;
      }

      var payPass = md5(this.params.jyPassword);

      this.isShowOptionPop = false;
      this.$emit("checkPassDone", payPass, this.type);
    }
  }
};
</script>
<style lang="less" scoped>
.check-paypass-page {
  /deep/ .option_mask_card {
    border-radius: 12px;
    background-color: var(--background-secondary);
    
    .el-dialog__header {
      background-color: var(--background-secondary);
      
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: var(--font-title);
      }
      .el-dialog__headerbtn {
        .el-dialog__close {
          color: var(--font-subtitle);
          
          &:hover {
            color: var(--font-white);
          }
        }
      }
    }
    
    .el-dialog__body {
      padding-top: 14px;
      background-color: var(--background-secondary);

      // 内容区
      .userinfo_card_block {
        width: 100%;
        background-color: var(--background-secondary);
        
        .first_row {
          margin-top: 10px;
          font-size: 14px;
          font-weight: 500;
          color: var(--font-white);
        }
        
        .second_row {
          margin: 24px 0 10px;
          font-size: 12px;
          font-weight: 500;
          color: var(--font-subtitle);
        }
        
        .border_input_row {
          display: flex;
          align-items: center;
          width: 100%;
          height: 40px;
          border: 1px solid var(--background-input);
          box-sizing: border-box;
          border-radius: 20px;
          background-color: var(--background-input);
          
          &.red {
            border-color: var(--status-error);
          }
          
          &.padding-right {
            padding-right: 12px;
          }
          
          &.no_border {
            border: none;
            input {
              margin-left: 10px;
              flex: 1;
              height: 38px;
              border: 1px solid var(--border-color);
              border-radius: 20px;
              background-color: var(--background-input);
            }
          }

          input {
            border-radius: 8px;
            box-sizing: border-box;
            flex: 1;
            padding-left: 12px;
            line-height: 40px;
            height: 38px;
            outline: none;
            border: none;
            font-size: 12px;
            font-weight: 500;
            color: var(--font-white);
            background-color: transparent;
            border-radius: 20px;
            
            &::placeholder {
              color: var(--font-subtitle);
            }
          }
          
          .eye {
            color: var(--font-subtitle);
            cursor: pointer;
            font-size: 16px;
            
            &:hover {
              color: var(--font-white);
            }
          }
        }
        
        .border_input {
          margin-bottom: 44px;
          outline: none;
          width: 100%;
          height: 40px;
          border-radius: 6px;
          border: 1px solid var(--border-color);
          padding: 0 10px;
          box-sizing: border-box;
          font-size: 12px;
          font-weight: 500;
          color: var(--font-white);
          background-color: var(--background-input);
          
          &.red {
            border-color: var(--status-error);
          }
          
          &::placeholder {
            color: var(--font-subtitle);
          }
        }
      }
    }
  }
  
  /deep/ .el-dialog--center .el-dialog__body{
    padding: 0;
    box-sizing: border-box;
    background-color: var(--background-secondary);
    
    .userinfo_card_block{
      padding: 24px;
      box-sizing: border-box;
      background-color: var(--background-secondary);
    }

    .three_btn {
      width: 100%;
      padding: 10px 24px;
      display: flex;
      justify-content: flex-end;
      box-sizing: border-box;
      background-color: var(--background-secondary);
      
      button{
        padding: 0 21px;
        height: 32px;
        line-height: 32px;
        text-align: center;
        color: var(--font-black);
        background: var(--background-primary-color);
        border-radius: 16px;
        cursor: pointer;
        border: none;
        font-size: 12px;
        font-weight: 500;
        width: 100%;
        
        &:hover {
          opacity: 0.85;
        }
        
        &:active {
          opacity: 1;
        }
      }
    }
  }
}
</style>
