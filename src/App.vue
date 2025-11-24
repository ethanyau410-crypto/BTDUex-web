<template>
  <div id="app" :class="[isMobile, {'fa-style': $store.state.app.language == 'fa' || $store.state.app.language == 'ar-ae'}]">
  <!-- <div id="app"  :class="$store.state.app.language == 'fa' ? 'fa-style '+isMobile : isMobile"> -->
    <!-- <div id="app"> -->
    <router-view v-if="isRouterAlive" :key="$route.path" />

    <!-- 全局时间戳弹窗 -->
    <GlobalTimerDialog @close="handleGlobalDialogClose" @confirm="handleGlobalDialogConfirm" />
  </div>
</template>

<script>

import md5 from "md5";
import { downUrl } from "@/urlConfig.js";
import { mapGetters, mapActions } from "vuex";
import GlobalTimerDialog from "@/components/GlobalTimerDialog/index.vue";

export default {
  name: "App",
  components: {
    GlobalTimerDialog
  },
  //解决跳转到当前页面不刷新问题
  provide() {
    return {
      reload: this.reload
    };
  },
  data() {
    return {
      mySocket: null,
      headerTimer: null,
      isRouterAlive: true,
      isMobile:'is-mobile'
    };
  },
  computed: {
    ...mapGetters(["language", "theme"]),
    themeClass() {
      return `theme-${this.theme}`;
    }
  },
  watch: {
    themeClass(newClass) {
      document.getElementsByTagName("body")[0].className = newClass;
      // 主题变化时更新favicon
      if (typeof window.updateFavicon === 'function') {
        window.updateFavicon();
      }
    }
  },
  created() {
    var innerWidth = window.innerWidth;
    // if (innerWidth > 750) {
    //   console.log("downUrl", downUrl);
    // }

    if (innerWidth < 750) {
      // location.href = downUrl;
    }
    if(this.$device.mobile){
      this.isMobile = 'is-mobile';
    }else{
      this.isMobile = 'is-pc';
    }
    // 设置默认语言
    this.setLang();

    // 初始化主题 - 确保body class正确设置
    const currentTheme = this.$store.getters.theme;
    if (currentTheme) {
      document.getElementsByTagName("body")[0].className = `theme-${currentTheme}`;
    }

    // 刷新页面重新获取保存用户信息
    this.upUserInfo();

    // 获取im地址并登录im
    // this.getImAddrAndLogin();

    // 设置默认展示法币
    var localFiat = localStorage.getItem("curFiatItem");
    localFiat = localFiat ? JSON.parse(localFiat) : {};
    this.$store.commit("user/setShowFiat", localFiat);
    // this.setFiatUnit();
  },
  mounted() {
    // WebSocket行情连接
    // this.getImAddr();
    this.$nextTick(() => {
      // 确保主题class已应用
      document.getElementsByTagName("body")[0].className = this.themeClass;
      // 初始化favicon
      if (typeof window.updateFavicon === 'function') {
        window.updateFavicon();
      }
    });
  },



  methods: {
    ...mapActions('app', ['triggerGlobalDialog']),
    
    // 设置默认语言,标题
    setLang() {
      this.$nextTick(() => {
        document.title = "BTDUex " + this.$t("pageContent.home.title");
      });
    },

    // 刷新重新获取用户最新状态信息
    upUserInfo() {
      var userInfo = JSON.parse(
        localStorage.getItem("userInfo") || JSON.stringify({})
      );

      if (userInfo.id) {
        this.getUserMember();
      }
    },
    //获取用户信息
    getUserMember() {
      var that = this;
      that.$Server
        .post("/ucenter/web/member/detail")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.userInfo = resData;
            // console.log("222---that.userInfo", that.userInfo);

            that.$store.commit("user/setUserInfo", resData);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    reload() {
      this.isRouterAlive = false;
      this.$nextTick(() => {
        document.title = "BTDUex " + this.$t("pageContent.home.title");
        this.isRouterAlive = true;
      });
    },

    // 处理全局弹窗关闭事件
    handleGlobalDialogClose() {
      console.log('全局弹窗已关闭')
      // 这里可以添加关闭后的逻辑
    },

    // 处理全局弹窗确认事件
    handleGlobalDialogConfirm() {
      console.log('全局弹窗已确认')
      // 这里可以添加确认后的逻辑
    }
  }
};
</script>

<style lang="less" scope>
body {
  // 去除浅蓝色背景
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  // font-family: PingFangSC-Medium, PingFang SC;
  /* 滚动条滑块 */
  /* ::-webkit-scrollbar-thumb {
  opacity: 1;
  background-color: rgba(0, 0, 0, .4) !important;
  border-radius: 4px;
} */

  // 分页背景色
  /* .el-pagination.is-background .el-pager li:not(.disabled).active {
  background-color: #6883e3 !important;
  color: #fff !important;
} */
  .el-pagination {
    display: flex;
    // justify-content: flex-end;

    button,
    .el-pager li {
      min-width: auto !important;
      width: 32px !important;
      height: 32px !important;
      line-height: 32px;
      // background: #ffffff !important;
      border-radius: 6px !important;
      font-size: 14px;
      color: var(--font-ultra-dark);
      text-align: center;
      font-style: normal;
      align-items: center;
      justify-content: center;
      margin-left: 8px;
      font-weight: 400;
      color: var(--font-black);

      &.active {
        // border-color: #0053ff !important;
        // color: #0053ff !important;
        background: var(--background-disabled);
        color: var(--font-white);
      }
    }
  }

  //遮罩层
  .popTanC {
    position: fixed;
    z-index: 90;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: var(--background-dark);

    .tcContain {
      width: 520px;
      height: 500px;
      top: 50%;
      background-color: var(--background-pure-white);
      margin-left: -260px;
      left: 50%;
      position: absolute;
      margin-top: -250px;
    }
  }

  // 图片预览背景色
  .el-image-viewer__mask {
    opacity: 0.8;
  }

  // 输入框眼睛
  .position_parent {
    position: relative;

    .eye {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      right: 14px;
      color: var(--icon-color);
      cursor: pointer;
    }
  }

  // 清除发送验证码按钮默认样式
  // .el-button:not(.primaryBtn, .el-popconfirm .el-button--primary) {
  //   border: none !important;
  //   font-size: none !important;
  //   font-weight: normal !important;
  //   border-radius: 0 !important;
  //   padding: 0 !important;

  //   &:hover {
  //     background: inherit !important;
  //   }
  // }

  // 发送验证码按钮
  .el-button.code-button {
    border: none !important;
    font-size: none !important;
    font-weight: normal !important;
    border-radius: 0 !important;
    padding: 0 !important;
    font-size: 12px;
    font-weight: 500;
    color: var(--font-primary-color);
    background-color: var(--background-input);
    &:hover {
      background: inherit !important;
    }
  }

  .el-button.register-code {
    font-weight: 500;
    color: var(--font-primary-color);
  }

  // el-table
  .el-table--enable-row-hover {
    .el-table__body tr:hover > td.el-table__cell {
      background: var(--background-table-hover);
    }
  }
  input,
  button,
  select,
  textarea {
    outline: none !important;
  }


  .green {
    .el-button {
      color: var(--font-subtitle);
    }
  }

  // 语音验证码
  .voice-code {
    margin-right: 17px;
    cursor: pointer;
    font-size: 12px;

    font-weight: 500;
    color: var(--font-primary-color);
  }

  // element ui button style reset
  .el-button {
    height: 30px;
    line-height: 30px;
    padding: 0 21px;
  }
  .el-button.is-round {
    padding: 0 21px;
  }
  .el-button--primary {
    border: none !important;
    font-weight: 500;
    background-color: var(--background-primary-color) !important;
    border-color: var(--border-primary-color) !important;
    color: var(--font-black) !important;
  }
  .el-button--primary:focus,
  // .el-button--primary:hover {
  //   background: var(--background-primary-color-85) !important;
  // }
  .el-button--info {
    background: var(--background-input);
    color: var(-font-lang) !important;
    border: none;
  }
  .el-button--info:focus,
  .el-button--info:hover {
    background: var(--background-input);
    color: var(-font-lang);
  }

  .el-button--danger {
    background: var(--status-error);
    border: none;
  }
  .el-button--danger:focus,
  .el-button--danger:hover {
    background: var(--status-notification);
  }

  .el-notification__title {
    line-height: 1.5;
  }

  .primaryBtn,
  .el-popconfirm .el-button--primary {
    text-align: center;
    box-sizing: border-box;
    border-radius: 20px;
    background: var(--background-primary-color);
    border-color: var(--border-primary-color);

    &:hover {
      background: var(--background-primary-color);
      border-color: var(--border-primary-color);
    }
  }
  .fa-style {
    .el-pagination {
      justify-content: flex-start;
    }
  }
}

// body .el-scrollbar__wrap {
//     overflow-x: hidden;
// }
</style>

<style lang="less">
.account_mask_card {

  border-radius: 12px;
  .el-dialog__header {
    .el-dialog__title {
      font-size: 20px;
      font-weight: 500;
      color: var(--font-ultra-dark);
    }
    .el-dialog__headerbtn {
      .el-dialog__close {
        color: var(--icon-color);
      }
    }
  }
  .el-dialog__body {
    padding-top: 14px;

    // 内容区
    .center_card_block {
      width: 100%;
      background-color: var(--background-pure-white);
      .first_row {
        margin-bottom: 40px;
        padding: 0 10px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        height: 30px;
        background: #fff7ee;
        border-radius: 6px;
        border: 1px solid #ffcb9b;

        font-size: 12px;

        font-weight: 500;
        color: #666666;
        img {
          margin-right: 10px;
          width: 16px;
          height: 16px;
        }
      }
      .three_row_inputs {
        margin-bottom: 38px;
        flex: 1;
        .select_item {
          &.login,
          &.paypass {
            margin-top: 24px;
          }
          margin-top: 16px;
          &:first-child {
            margin-top: 0;
          }
          .first {
            margin-bottom: 8px;
            font-size: 12px;

            font-weight: 500;
            color: #666666;
            &.flex {
              display: flex;
              align-items: center;
              justify-content: space-between;
              .right {
                font-size: 10px;

                font-weight: 500;
                color: #666666;
              }
            }
          }
          .second {
            width: 100%;
            height: 32px;
            border-radius: 6px;

            .border_input {
              display: flex;
              align-items: center;
              width: 100%;
              height: 32px;
              border: 1px solid #f1f1f1;
              box-sizing: border-box;
              border-radius: 6px;
              .green {
                color: #ccc;
              }
              &.no_border {
                border: none;
                input {
                  margin-left: 10px;
                  flex: 1;
                  height: 32px;
                  border: 1px solid #f1f1f1;
                }
              }
              .el-dropdown {
                width: 84px;
                height: 32px;
                border-radius: 6px;
                border: 1px solid #f1f1f1;
                box-sizing: border-box;
                // text-align: center;
                .el-dropdown-link {
                  padding: 0 10px;
                  box-sizing: border-box;
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  width: 100%;
                  line-height: 32px;
                  font-size: 12px;

                  font-weight: 500;
                  color: #666666;
                }
              }
              input {
                border-radius: 8px;
                box-sizing: border-box;
                flex: 1;
                padding-left: 12px;
                line-height: 30px;
                height: 30px;
                outline: none;
                border: none;
                font-size: 12px;

                font-weight: 500;
                color: #999999;
              }
              // .all_btn {
              //   cursor: pointer;
              //   margin: 0 16px;
              //   box-sizing: border-box;
              //   font-size: 12px;
              //
              //   font-weight: 500;
              //   color: #999999;
              // }
              .all_btn {
                cursor: pointer;
                box-sizing: border-box;
                font-size: 12px;

                font-weight: 500;
                // color: #999999;
                color:var(--font-primary-color);
              }
            }
            .el-select {
              width: 100%;
              height: 32px;
              .el-input {
                width: 100%;
                height: 32px;
                input {
                  padding-left: 12px;
                  box-sizing: border-box;
                  width: 100%;
                  height: 32px;
                  // border: none;
                  outline: none;
                  border: 1px solid #f1f1f1;
                  font-size: 12px;

                  font-weight: 500;
                  color: #999999;
                  border-radius: 6px;
                }
                .el-select__caret {
                  line-height: 32px;
                }
              }
            }
          }
          .pass_tip {
            margin-top: 4px;
            font-size: 10px;

            font-weight: 500;
            color: #666666;
          }
          .three_tip {
            margin-top: 2px;
            font-size: 10px;

            font-weight: 500;
            color: #e45555;
          }
        }
      }

      .three_btn {
        &.conversion {
          margin-top: 136px;
        }
        width: 370px;
        height: 40px;
        line-height: 40px;
        text-align: center;
        color: #ffffff;
        background: var( --background-primary-color);
        border-radius: 6px;
        cursor: pointer;
      }
      .author_first {
        margin-bottom: 12px;
        font-size: 12px;

        font-weight: 500;
        color: #666666;
      }
      .author_second {
        font-size: 12px;

        font-weight: 500;
        color: #666666;
      }
      .author_three {
        margin-top: 42px;
        width: 100%;
        display: flex;
        justify-content: center;
        .img {
          width: 150px;
          height: 150px;
          background-color: #ccc;
        }
      }
    }
  }
}
.el-select-dropdown {
  border-radius:12px !important;
  overflow:  hidden !important;
  border: none !important;
  background-color: var(--background-input) !important;
  .el-select-dropdown__list {
    background-color: var(--background-input) !important;
    
    .el-select-dropdown__item{
      color: var(--font-lang);
      font-size: 12px;
    
    }
    .el-select-dropdown__item.hover, .el-select-dropdown__item:hover {
      color: var(--primary-text-color);
      background-color: var(--background-select-bg) !important;
    }

  }
}


body {
  .el-tabs .el-tabs__active-bar {
    background-color: var(--background-primary-color);
  }
  .el-range-editor.is-active,
  .el-range-editor.is-active:hover,
  .el-select .el-input.is-focus .el-input__inner {
    border-color: var(--border-primary-color);
  }

  .el-table tr {
    cursor: pointer !important;
  }
  .fa-style {
    .el-button + .el-button,
    .el-checkbox.is-bordered + .el-checkbox.is-bordered {
      // margin-right: 10px;
      margin-left: 0;
    }
  }
  .el-message {
    min-width: 200px;
  }
  .el-message-box {
    direction: ltr;
  }
  .el-message__icon {
    margin: 0 5px;
  }
}
</style>
<style lang="less">
@import url(./global.less);
</style>
