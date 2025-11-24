<template>
  <base-box :title="$t('resetpwd.t1')">
    <el-form class="form-wrap" :model="form" :rules="rules" ref="form">
      <el-form-item prop="password" class="position_parent">
        <el-input
          v-if="showPass"
          type="text"
          v-model.trim="form.password"
          :placeholder="$t('resetpwd.t2')"
        ></el-input>
        <el-input
          v-if="!showPass"
          type="password"
          v-model.trim="form.password"
          :placeholder="$t('resetpwd.t2')"
        ></el-input>
        <span
          v-if="!showPass && form.password"
          class="eye iconfont icon-eye-slash"
          @click.stop="showPass = !showPass"
        ></span>
        <span
          v-if="showPass && form.password"
          class="eye iconfont icon-eyes"
          @click.stop="showPass = !showPass"
        ></span>
      </el-form-item>
      <el-form-item prop="confirmpass" class="position_parent">
        <el-input
          v-if="showConfirmPass"
          type="text"
          v-model.trim="form.confirmpass"
          :placeholder="$t('resetpwd.t3')"
        ></el-input>
        <el-input
          v-if="!showConfirmPass"
          type="password"
          v-model.trim="form.confirmpass"
          :placeholder="$t('resetpwd.t3')"
        ></el-input>
        <span
          v-if="!showConfirmPass && form.confirmpass"
          class="eye iconfont icon-eye-slash"
          @click.stop="showConfirmPass = !showConfirmPass"
        ></span>
        <span
          v-if="showConfirmPass && form.confirmpass"
          class="eye iconfont icon-eyes"
          @click.stop="showConfirmPass = !showConfirmPass"
        ></span>
      </el-form-item>
      <!-- 极验 -->
      <!-- <el-form-item>
        <geetest ref="geetest" @toLogin="submitPass"  v-if="isShowGeeTest" />
      </el-form-item> -->
    </el-form>
    <div style="padding-bottom: 50px">
      <button class="m-btn" @click="submitPass">{{ $t("resetpwd.t4") }}</button>
    </div>
  </base-box>
</template>
<script>
import baseMixin from "../account/baseMixin";
import geetest from "@/components/geetest/geetest";
export default {
  mixins: [baseMixin],
  components: {
    geetest
  },
  data() {
    // const reg = /^(?=.*\d)(?=.*[a-z])(?=.*[!-\/:-@\[-`{-~])[!-~]{6,18}$/i;
    // 8-20位大小写字母、数字的组合
    const reg = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[A-Za-z0-9]{8,20}$/;

    var validateNewPwd = (rule, value, callback) => {
      if (/ /.test(value)) callback(new Error(this.$t("resetpwd.t5")));
      else if (!reg.test(value)) callback(new Error(this.$t("resetpwd.t6")));
      else if (this.form.confirmpass && this.form.confirmpass !== value)
        callback(new Error(this.$t("resetpwd.t7")));
      else callback();
    };
    var validateComfirmPwd = (rule, value, callback) => {
      if (/ /.test(value)) callback(new Error(this.$t("resetpwd.t8")));
      else if (!reg.test(value)) callback(new Error(this.$t("resetpwd.t9")));
      else if (this.form.password && this.form.password !== value)
        callback(new Error(this.$t("resetpwd.t7")));
      else callback();
    };

    return {
      isShowGeeTest: true,
      showPass: false,
      showConfirmPass: false,
      form: {
        password: "",
        confirmpass: ""
      },
      rules: {
        password: [
          { required: true, message: this.$t("resetpwd.t10"), trigger: "blur" },
          { validator: validateNewPwd, trigger: "blur" }
        ],
        confirmpass: [
          { required: true, message: this.$t("resetpwd.t11"), trigger: "blur" },
          { validator: validateComfirmPwd, trigger: "blur" }
        ]
      }
    };
  },

  methods: {
    reLoadGeeTest() {
      this.isShowGeeTest = false;
      this.$nextTick(() => {
        this.isShowGeeTest = true;
      });
    },
    // onSubmit() {
    //   var that = this;
    //   this.$refs.form.validate(valid => {
    //     if (valid) {
    //       // 行为验证
    //       that.$refs.geetest.checkGee();
    //     }
    //   });
    // },

    submitPass() {
      this.$refs.form.validate(valid => {
        if (valid) {

          if (!this.form.password || !this.form.confirmpass) {
            return;
          }
          if (this.form.password != this.form.confirmpass) {
            return;
          }

          // const reg = /^(?=.*\d)(?=.*[a-z])(?=.*[!-\/:-@\[-`{-~])[!-~]{6,18}$/i;
          // 8-20位大小写字母、数字的组合
          const reg = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[A-Za-z0-9]{8,20}$/;
          if (!reg.test(this.form.password)) {
            this.$message.error(this.$t("register.t31"));
            return;
          }
          this.$emit("finished", this.form.password);
        }
      });
    }
  }
};
</script>
<style lang="less" scoped>
/deep/ .box-wrap{
  padding-top: 20px;
}
.m-btn {
  margin-top: 12px;
  width: 100%;
}
.form-wrap {
  width: 100%;
  .hasSend {
    color: #999;
    margin-right: 12px;
  }
}
.form-wrap{
  padding: 24px 0;
  /deep/ .el-input input{
    height: 44px;    
    background: var(--background-input-gray);
    border-radius: 20px;
    border: 1px solid var(--border-tag-gray);
    color: var(--font-lv2-color);
  }
}
/deep/ .el-form-item.is-error{
  margin-bottom: 33px;
}
.m-btn {
  width: 100%;
  height: 44px;
  background: var(--background-primary-color);
  border-radius: 20px;
  font-size: 14px;
  font-family: DIN-Regular, DIN;
  font-weight: 400;
  color: #000;
  line-height: 22px;
  &:active {
    background-color: var(--background-primary-color-85);
  }
}
</style>
