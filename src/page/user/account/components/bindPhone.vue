<template>
  <div class="bind_phone_page">
    <!-- 确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="popTitle"
      :visible.sync="isShowOptionPop"
      custom-class="bindphone_mask_card"
      width="418px"
    >
      <!-- 绑定手机号 -->
      <div class="center_card_block">
        <div class="three_row_inputs">
          <div class="select_item">
            <div class="first">{{ $t("bindphone.t1") }}</div>
            <div class="second">
              <div class="border_input no_border">
                <el-form class="form-wrap" :model="form" ref="form">
                  <!-- 手机号 -->
                  <el-form-item class="number_row" prop="username">
                    <div class="flex_box bind-drop">
                      <el-dropdown
                        trigger="click"
                        placement="bottom-start"
                        id="country-select-box"
                        @command="selectCountryMent"
                      >
                        <span
                          class="el-dropdown-link"
                          v-show="curSelectCountry"
                        >
                          <div class="country">
                            <!-- {{ curSelectCountry }} -->
                            <img
                              style="width:20px;height:auto;"
                              :src="curSelectCountryIcon"
                              alt=""
                            />
                            <div class="areacode_row" v-show="form.areaCode">
                              <span
                                v-if="
                                  form.areaCode &&
                                    form.areaCode.toString().indexOf('+') == -1
                                "
                                >+</span
                              >
                              {{ form.areaCode }}
                            </div>
                          </div>
                          <i class="el-icon-arrow-down el-icon--right"></i>
                        </span>

                        <el-dropdown-menu slot="dropdown">
                          <div class="drop-warp-search">
                            <div class="search">
                            <div class="search_row">
                              <div class="iconfont icon-search"></div>
                              <el-input
                                type="text"
                                :placeholder="$t('login.t14')"
                                v-model.trim="areaCodeContent"
                                @input="searchAreaCode()"
                              />
                            </div>
                          </div>
                          <el-dropdown-item
                            :command="item"
                            v-for="(item, index) in areaCodeAll"
                            :key="index"
                          >
                            <!-- {{ item.name }}{{ item.areaCode }} -->
                            <div class="left-country">
                              <img
                                class="icon"
                                style="width:20px;height:auto;"
                                :src="item.url"
                                alt=""
                              />
                              <span class="text"> {{ item.name }}</span>
                            </div>

                            <span class="code">
                              <span
                                v-if="
                                  item.areaCode &&
                                    item.areaCode.toString().indexOf('+') == -1
                                "
                                >+</span
                              >{{ item.areaCode }}</span
                            >
                          </el-dropdown-item>
                          </div>
                        </el-dropdown-menu>
                      </el-dropdown>
                      <el-input
                        type="text"
                        :placeholder="$t('bindphone.t2')"
                        maxlength="11"
                        v-model.trim="phone.phoneNum"
                      />
                    </div>
                  </el-form-item>
                </el-form>
                <!-- <div class="all_btn">获取验证码</div> -->
              </div>
            </div>
            <div class="three_tip" v-if="!phone.phoneNum && isClickConfirm">
              {{ $t("bindphone.t2") }}
            </div>
          </div>

          <div class="select_item">
            <div class="first flex">
              {{ $t("bindphone.t3") }}
            </div>
            <div class="second">
              <div class="border_input">
                <el-input
                  type="text"
                  maxlength="6"
                  v-model.trim="phone.phoneCode"
                  class="no_border"

                />
                <!-- // :placeholder="$t('bindphone.t3')" -->
                <div class="all_btn" :disabled="smsPhoneBtnDisabled">
                  <el-button
                    type="text"
                    v-if="!smsPhoneBtnDisabled"
                    @click.stop="openGee()"
                    :loading="phoneSendLoading"
                    >{{ $t("bindphone.t4") }}</el-button
                  >

                  <span v-else class="green sms-code-resend"
                    >{{ $t("bindphone.t5") }}({{ codePhoneSeconds }})
                  </span>
                </div>
              </div>
            </div>
            <div class="three_tip" v-if="!phone.phoneCode && isClickConfirm">
              {{ $t("bindphone.t6") }}
            </div>
          </div>
        </div>
        <div class="aabtn">
          <div class="three_btn" @click.stop="bindPhoneFace()">
          {{ $t("bindphone.t7") }}
        </div>
        </div>

      </div>
      <geetest ref="geetest" @toLogin="tempLogin" v-if="isShowGeeTest" />
    </el-dialog>
  </div>
</template>

<script>
import geetest from "@/components/geetest/geetest";
import md5 from "md5";
import moment from "moment";
export default {
  data() {
    return {
      isShowGeeTest:true,
      iconLoadNum: 0,
      isClickConfirm: false,
      phoneSendLoading: false,
      voicePhoneSendLoading: false,
      curSelectCountry: "",
      curSelectCountryIcon: "",
      form: {
        areaCode: "+852"
      },
      areaCodeAll: [],
      areaCodeContent: "", //区号内容
      codePhoneSeconds: 60, // 验证码发送时间间隔
      smsPhoneBtnDisabled: false,
      phoneTimer: null,

      popTitle: this.$t("bindphone.t17"),
      isShowOptionPop: false,
      step: 1,

      options: [],
      phone: {
        phoneCode: "",
        areaCode: "+852",
        phoneNum: ""
      }
    };
  },
  components: {
    geetest
  },
  watch: {
    isShowOptionPop(value) {
      this.isShowGeeTest = value
      if (!value) {
        this.isClickConfirm = false;
        this.phone.phoneNum = "";
        this.phone.phoneCode = "";

        if (this.phoneTimer) {
          clearInterval(this.phoneTimer);
          this.phoneTimer = null;
          this.smsPhoneBtnDisabled = false;
          this.codePhoneSeconds = 60;
        }
      }
    }
  },
  created() {
    this.getCode();
  },
  methods: {
    openGee(){
      if(this.$store.state.user.geetestInfo.open == true){
        if (!this.phone.phoneNum) {
          this.$message.error(this.$t("bindphone.t10"));
          return;
        }
        this.$refs.geetest.checkGee();
      }else{
        this.getPhoneCode()
      }
      
    },
    tempLogin(data){
      this.getPhoneCode('',data)
    },
    // 区号选择
    selectCountryMent(item) {
      this.form.areaCode = Number(item.areaCode);
      this.phone.areaCode = item.areaCode; // 同时更新 phone.areaCode
      this.curSelectCountry = item.name;
      this.curSelectCountryIcon = item.url;
    },
    // 筛选区号
    searchAreaCode() {
      console.log(this.areaCodeContent);
      if (!this.areaCodeContent) {
        this.areaCodeAll = this.options;
      } else {
        var newList = [];
        this.options.forEach(ele => {
          if (
            ele.areaCode.indexOf(this.areaCodeContent.toUpperCase()) != -1 ||
            ele.name
              .toUpperCase()
              .indexOf(this.areaCodeContent.toUpperCase()) != -1
          ) {
            newList.push(ele);
          }
        });
        if (!newList.length) {
          newList = [{ areaCode: "", name: "" }];
        }
        this.areaCodeAll = newList;
      }
    },
    getCode() {
      var that = this;
      that.$Server
        .post("/ucenter/web/support/country", { type: 1 })
        .then(res => {
          if (res.data.code == 0) {
            this.options =
              res && res.data && res.data.data ? res.data.data : [];
            var codeList =
              res && res.data && res.data.data ? res.data.data : [];

            this.areaCodeAll = this.options;
            this.preload();
            console.log('fdsafdafdsa',this.areaCodeAll)
            codeList.forEach(ele => {
              if (Number(ele.areaCode) == 852) {
                that.curSelectCountry = ele.name;
                that.curSelectCountryIcon = ele.url;
                that.form.areaCode = Number(ele.areaCode);
                that.phone.areaCode = ele.areaCode; // 同时更新 phone.areaCode
              }
            });
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 图片预加载
    preload() {
      for (let i = 0; i < this.areaCodeAll.length; i++) {
        const img = new Image();
        img.src = this.areaCodeAll[i].url;
        img.onload = e => {
          this.iconLoadNum++;
          this.loaded();
        };
        img.onerror = () => {
          this.iconLoadNum++;
          this.loaded();
        };
      }
    },
    loaded() {
      if (this.iconLoadNum === this.areaCodeAll.length) {
        //此时是所有图片加载完成的时候要做事情
        console.log(
          " this.areaCodeAll.length--------------------------------",
          this.areaCodeAll.length
        );
      }
    },
    //手机验证码倒计时---保留
    handleSmsPhoneTime(time) {
      if (this.phoneTimer) {
        clearInterval(this.phoneTimer);
        this.phoneTimer = null;
      }
      if (time > 0) {
        this.codePhoneSeconds = time;
        this.smsPhoneBtnDisabled = true;
      }
      this.phoneTimer = setInterval(() => {
        if (time <= 1) {
          clearInterval(this.phoneTimer);
          this.smsPhoneBtnDisabled = false;
          this.codePhoneSeconds = 60;
        } else {
          time--;
          this.codePhoneSeconds = time;
          this.smsPhoneBtnDisabled = true;
        }
      }, 1000);
    },

    showPop() {
      this.isShowOptionPop = true;
    },

    //绑定手机号接口
    bindPhoneFace() {
      var that = this;
      that.isClickConfirm = true;

      if (!this.phone.phoneNum || !this.phone.phoneCode) {
        return;
      }

      that.$Server
        .post("/ucenter/web/bind/phone", {
          bindObj: `${this.phone.areaCode}_${this.phone.phoneNum}`,
          code: this.phone.phoneCode
        })
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            that.$message.success(this.$t("bindphone.t12"));
            that.isShowOptionPop = false;
            that.$emit("reget");
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 语音验证码
    senVoiceOldPhoneCode() {
      this.getPhoneCode("voice");
    },
    // 发送手机验证码
    getPhoneCode(type,data) {
      let that = this;
      if (!that.phone.phoneNum) {
        this.$message.error(that.$t("bindphone.t10"));
        return;
      }
      if (type == "voice") {
        that.voicePhoneSendLoading = true;
      } else {
        that.phoneSendLoading = true;
      }
      that.$Server
        .post(
          "/ucenter/web/bind/phone/send/code",
          Object.assign({
            areaCode: Number(that.phone.areaCode),
            // phone: that.phone.phoneNum,
            account: that.phone.phoneNum,
            module: "bind_phone",
            ...data
          })
        )
        .then(res => {
          if (type == "voice") {
            that.voicePhoneSendLoading = false;
          } else {
            that.phoneSendLoading = false;
          }
          if (res.data.code == 0) {
            that.$message({
              message: that.$t("bindphone.t13"),
              type: "success"
            });
            that.smsPhoneBtnDisabled = true;
            localStorage.setItem("bindPhoneTime", moment().valueOf() / 1000);
            that.handleSmsPhoneTime(60);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    }
  }
};
</script>
<!-- <style lang="less" scoped>
    .bind_phone_page{
      /deep/ .el-dialog{
         /deep/.el-dialog__header{
          /deep/ .el-dialog__title{
            font-size: 18px;
            font-weight: 600;
            color: var(--font-white) !important;
           }
           
       }
      }
    }
</style> -->
<style>
.bind_phone_page .el-dialog__title {
  color: var(--text-primary-color) !important;
}
</style>

<style lang="less" scoped>
  /deep/ .el-popper{
    height: 100px;
    overflow-y: scroll;
  }
.bind_phone_page {
  .bindphone_mask_card {
    // border-radius: 12px;
    .el-dialog__header {
      border-bottom: 1px solid var(--border-light);
      background-color: var(--background-secondary);
      .el-dialog__title {
        font-family: DIN-Regular, DIN;
        font-size: 16px;
        font-weight: 400;
        color: var(--font-ultra-dark);
      }
      .el-dialog__headerbtn {
        .el-dialog__close {
          color: var(--font-hint);
        }
      }
    }
    .el-dialog__body {
      padding-top: 14px;
      padding-bottom: 10px!important;
      background-color: var(--background-secondary) !important;
      // 内容区
      .center_card_block {
        width: 100%;
        background-color: var(--background-secondary);
        .first_row {
          margin-bottom: 40px;
          padding: 0 10px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          height: 30px;
          background: var(--background-secondary);
          border-radius: 6px;
          border: 1px solid var(--border-primary-color);

          font-size: 12px;

          font-weight: 500;
          color: var(--font-secondary);
          img {
            margin-right: 10px;
            width: 16px;
            height: 16px;
          }
        }
        .three_row_inputs {
          margin-bottom: 28px;
          flex: 1;
          .el-button--default {
            font-size: 14px;
            font-weight: normal;
            color: var(--font-primary-color);
          }
          .select_item {
            &.login,
            &.paypass {
              margin-top: 24px;
            }
            margin-top: 24px;
            &:first-child {
              margin-top: 0;
            }
            .first {
              font-size: 14px;
              font-family: DIN-Regular, DIN;
              font-weight: 400;
              color: var(--font-white);
              margin-bottom: 8px;
              // font-size: 12px;

              // font-weight: 500;
              // color: #666666;
              &.flex {
                display: flex;
                align-items: center;
                justify-content: space-between;
                .right {
                  font-size: 10px;

                  font-weight: 500;
                  color: var(--font-secondary);
                }
              }

            }
            .second {
              width: 100%;
              height: 40px;

              // overflow: hidden;
              box-sizing: border-box;
              .el-button--default {
                font-size: 14px;
                font-weight: normal;
                color: var(--font-primary-color);
              }

              .border_input {
                border-radius: 100px;
                display: flex;
                align-items: center;
                width: 100%;
                height: 40px;
                border: 1px solid var(--border-divider);
                box-sizing: border-box;
              
                .el-dropdown {
                  width: max-content;
                  height: 40px;
                  border-radius: 6px;
                  //   border: 1px solid #f1f1f1;
                  box-sizing: border-box;
                  border: none;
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
                    color: var(--font-secondary);
                  }
                }
                input {
                  border-radius: 8px;
                  box-sizing: border-box;
                  flex: 1;
                  // padding-left: 12px;
                  line-height: 38px;
                  height: 38px;
                  outline: none;
                  border: none;
                  font-size: 12px;

                  font-weight: 500;
                  color: var(--font-hint);
                }
                .all_btn {
                  cursor: pointer;
                  margin: 0 16px;
                  box-sizing: border-box;
                  font-size: 12px;

                  font-weight: 500;
                  // color: #999999;
                  color:var(--font-primary-color);
                  position: absolute;
                  right: 16px;
                  .green {
                    color: var(--font-hint);
                  }
                }
              }
              .pdl12 {
                padding-left: 12px;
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
                    border: 1px solid var(--border-light-gray);
                    font-size: 12px;

                    font-weight: 500;
                    color: var(--font-hint);
                    border-radius: 6px;
                  }
                  .el-select__caret {
                    line-height: 32px;
                    color:var(--font-primary-color);
                  }
                }
              }
            }
            .pass_tip {
              margin-top: 4px;
              font-size: 10px;

              font-weight: 500;
              color: var(--font-secondary);
            }
            .three_tip {
              margin-top: 5px;
              font-size: 10px;

              font-weight: 500;
              color: var(--status-error);
            }
            .border_input{
              &.no_border,.no_border{
                border: none;
                /deep/.el-input__inner {
                  // margin-left: 10px;
                  flex: 1;
                  height: 38px;
                  border-radius: 100px;
                  border:none;
                  color: var(--font-white);
                  background-color: var(--background-input-gray) !important;
                }
              }
            }
          }
        }
        .w100 {
          width: 100%;
          display: flex;
          justify-content: flex-end;
          border-top: 1px solid var(--border-light);
          padding-top: 9px;
        }
        .three_btn {
          &.conversion {
            margin-top: 136px;
          }
         width: 100% !important;
         height: 32px;
         background: var(--background-primary-color);
         border-radius: 16px !important;
         padding: 0 21px;
         display: flex;
         align-items: center;
         justify-content: center;
         font-size: 14px;
         font-weight: 400;
         color: var(--font-black);
         line-height: 22px;
        }
        .author_first {
          margin-bottom: 12px;
          font-size: 12px;

          font-weight: 500;
          color: var(--font-secondary);
        }
        .author_second {
          font-size: 12px;

          font-weight: 500;
          color: var(--font-secondary);
        }
        .author_three {
          margin-top: 42px;
          width: 100%;
          display: flex;
          justify-content: center;
          .img {
            width: 150px;
            height: 150px;
            background-color: var(--background-disabled);
          }
        }
      }
      .el-button{
        padding:0;
        color: var(--primary-text-color);
        &:hover{
          background: none;
        }
      }
    }
  }
}

.el-dropdown-menu.el-popper {
  width: 360px;
  max-height: 360px;
  overflow-y: scroll;
  padding-top: 24px;
}
.el-dropdown-menu__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 20px;
  .left-country {
    display: flex;
    gap: 12px;
    align-items: center;
    .text {
      color: var(--text-primary-color);
    }
  }
  .code {
    color: var(--text-primary-color);
  }
}

.search {
  background: var(--background-input-gray);
  border: 1px solid var(--border-tag-gray);
  height: 43px;
  box-sizing: border-box;
  border-radius: 20px;
  margin: 0 20px 24px;
  .search_row {
    width: 90%;
    padding-right: 10px;
    box-sizing: border-box;
    //   width: 372px;
    height: 40px;
    margin: 0 auto;
    box-sizing: border-box;
    background: var(--background-input-gray);
    border-radius: 6px;
    display: flex;
    align-items: center;
  


    .iconfont {
      margin-left: 10px;
      margin-right: 10px;
      color: var(--text-primary-color);
    }
    /deep/ input {
      padding: 0;
      flex: 1;
      height: 100%;
      border: none;
      outline: none;
      border-radius: 0 6px 6px 0;
      font-size: 14px;
      color: var(--font-light-white);
      background: var(--background-input-gray);
    }
  }
}
.el-form-item.number_row {
  border-radius: 100px!important;
  box-sizing: border-box;
  flex: 1;
  .flex_box {
    height: 100%;
    box-sizing: border-box;
    display: flex;
    border-radius: 32px;
    background-color: var(--background-input-gray);
    border: 1px solid var(--border-tag-gray);
    .el-dropdown {
      width: 100px;
      
    }
    .el-dropdown-link {
      display: flex;
      align-items: center;
      height: 100%;
      .country {
        max-width: unset;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }
  }

  .areacode_row {
    margin-left: 4px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  input {
    // margin-left: 0;
    // padding-left: 0px;
    box-sizing: border-box;
    border: none !important;
    outline: none !important;
    background-color: var(--background-secondary);
  }

  border-radius: 4px;
  // border: 1px solid var(--border-light-gray);
  background-color: var(--background-input);
}
.left-country {
  display: flex;
  justify-content: center;
  align-items: center;
  .icon {
    margin-right: 10px;
  }
}
/deep/ .el-dropdown-menu__item{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.bind-drop {
  .el-dropdown-menu__item {
    display: flex;
    justify-content: space-between;
    .text {
      margin-right: 20px;
    }
  }
  .el-dropdown-menu.el-popper {
    max-height: 360px;
    overflow-y: scroll;
  }
}
.form-wrap {
  width: 100%;
  margin: auto;
}
.drop-warp-search{
  max-height: 300px !important;
  overflow-y: scroll !important;
}
.fa-style{
  .bind_phone_page .bindphone_mask_card .el-dialog__body .center_card_block .three_row_inputs .select_item .second .border_input .all_btn{
    left:16px;
    right:auto
  }
}
</style>
<style>
.fa-style .bindphone_mask_card .el-dialog__headerbtn{
      left: 20px;
      right: auto;
}

</style>