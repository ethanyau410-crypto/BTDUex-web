<template>
  <div class="geetedt-page">
    <form id="form" style="direction: ltr;"></form>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      username: ""
    };
  },
  computed: {
    ...mapGetters(["source","language"])
  },
  created() {
    this.username = Math.random() + "abc";
    this.getGeeTest();
  },
  methods: {
    // 滑动操作完成后自动该事件
    handler(captchaObj) {
      captchaObj.appendTo('#form');
      var that = this;
      captchaObj
        .onReady(function() {
          $("#wait").hide();
          console.log('极验4.0准备完毕')
        })
        .onSuccess(function() {
          var result = captchaObj.getValidate();
          if (!result) {
            that.$message.error(this.$t("geetedt.t2"));
            return;
          }
          that.subGeeTest(result, captchaObj);
        });

      // 显示行为验证事件初始化
      this.checkGee = () => {
        console.log('显示行为验证事件初始化')
        captchaObj.showCaptcha();
        // captchaObj.verify();

      };
    },

    // 获取极验信息
    getGeeTest() {
      var that = this;

      that.$Server
        .post("/ucenter/web/behavior/register?t=" + new Date().getTime(), {
          userName: that.username,
          source: that.source
        })
        .then(res => {
          if (res.data.code == 0) {
            var data = res && res.data && res.data.data ? res.data.data : {};
            that.$store.commit('user/setGeetest',data)
            console.log(data,'极验')

            // $("#text").hide();
            // $("#wait").show();
            // 调用 initGeetest 进行初始化
            // 参数1：配置参数
            // 参数2：回调，回调的第一个参数验证码对象，之后可以使用它调用相应的接口
            var localLang = this.language
            var lang = "";
            switch (localLang) {
              case "zh-cn":
                lang = "zho";
                break;
              case "zh-tw":
                lang = "zho-hk";
                break;
              case "en-gb":
                lang = "eng";
                break;
              case "fa":
                lang = "fa";
                break;
              default:
                lang = "eng";
                break;
            }
            initGeetest4(
              {
                captchaId:"f2e983fd3d5d562bcdec29928b61289a",
                // 以下 4 个配置参数为必须，不能缺少
                gt: data.gt,
                challenge: data.challenge,
                offline: !data.success, // 表示用户后台检测极验服务器是否宕机
                new_captcha: data.newCaptcha, // 用于宕机时表示是新验证码的宕机

                product: "bind", // 产品形式，包括：float，popup
                width: "300px",
                language:lang
              },
              that.handler
            );
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 提交极验信息
    subGeeTest(result, captchaObj) {
      this.$emit("toLogin", result);

      return;
    },

    // 显示行为验证
    checkGee() {}
  }
};
</script>
<style lang="less" scoped>
.geetedt-page {
  #form {
    width: 100%;
    
    :deep(#captcha) {
      width: 100%;
      display: inline-block;
    }

    :deep(div.geetest_holder.geetest_wind .geetest_radar_btn) {
      border: 1px solid var(--border-color) !important;
      border-radius: 4px !important;
      background-image: none !important;
      background-color: var(--background-input) !important;
      color: var(--font-white) !important;
    }

    :deep(.geetest_radar_tip) {
      color: var(--font-white) !important;
    }

    :deep(.geetest_wait_tip) {
      color: var(--font-subtitle) !important;
    }

    :deep(.geetest_bind_tips) {
      color: var(--font-subtitle) !important;
    }
  }
}
</style>
<style>
/* 全局样式，确保极验弹窗正确显示 */
.geetest_box_wrap .geetest_box .geetest_container .geetest_wrap {
  direction: ltr;
}

/* 默认主题 */
.theme-default .geetest_box {
  background-color: var(--background-color) !important;
}

.theme-default .geetest_wrap,
.theme-default .geetest_widget {
  background-color: var(--background-input) !important;
}

.theme-default .geetest_title {
  color: var(--font-title) !important;
  background-color: var(--background-input) !important;
}

.theme-default .geetest_tip_content {
  color: var(--font-subtitle) !important;
}

.theme-default .geetest_close {
  background-color: transparent !important;
}

.theme-default .geetest_close:hover {
  background-color: var(--background-hover-light) !important;
}

.theme-default .geetest_refresh {
  background-color: var(--background-input) !important;
}

.theme-default .geetest_btn {
  background-color: var(--background-input) !important;
  color: var(--font-title) !important;
  border-color: var(--border-color) !important;
}

.theme-default .geetest_btn:hover {
  background-color: var(--background-hover-light) !important;
}

.theme-default .geetest_panel {
  background-color: var(--background-input) !important;
  border-color: var(--border-color) !important;
}

.theme-default .geetest_panel_error_content {
  background-color: var(--background-input) !important;
  color: var(--font-title) !important;
}

.theme-default .geetest_panel_success {
  background-color: var(--background-input) !important;
}

.theme-default .geetest_fullpage_click {
  background-color: var(--mask-background) !important;
}

.theme-default .geetest_bind_box {
  background-color: var(--background-input) !important;
}

.theme-default .geetest_bind_tips {
  color: var(--font-subtitle) !important;
}

/* 黑色主题 */
.theme-dark .geetest_box {
  background-color: var(--modal-background) !important;
}

.theme-dark .geetest_wrap,
.theme-dark .geetest_widget {
  background-color: var(--background-secondary) !important;
}

.theme-dark .geetest_title {
  color: var(--font-white) !important;
  background-color: var(--background-secondary) !important;
}

.theme-dark .geetest_tip_content {
  color: var(--font-subtitle) !important;
}

.theme-dark .geetest_close {
  background-color: transparent !important;
}

.theme-dark .geetest_close:hover {
  background-color: var(--background-hover-menu) !important;
}

.theme-dark .geetest_refresh {
  background-color: var(--background-secondary) !important;
}

.theme-dark .geetest_btn {
  background-color: var(--background-secondary) !important;
  color: var(--font-white) !important;
  border-color: var(--border-color) !important;
}

.theme-dark .geetest_btn:hover {
  background-color: var(--background-hover-menu) !important;
}

.theme-dark .geetest_panel {
  background-color: var(--background-secondary) !important;
  border-color: var(--border-color) !important;
}

.theme-dark .geetest_panel_error_content {
  background-color: var(--background-secondary) !important;
  color: var(--font-white) !important;
}

.theme-dark .geetest_panel_success {
  background-color: var(--background-secondary) !important;
}

.theme-dark .geetest_fullpage_click {
  background-color: var(--mask-background) !important;
}

.theme-dark .geetest_bind_box {
  background-color: var(--background-secondary) !important;
}

.theme-dark .geetest_bind_tips {
  color: var(--font-subtitle) !important;
}
</style>
