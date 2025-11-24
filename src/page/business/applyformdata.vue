<template>
  <div class="apply_formdata_page">
    <!-- 个人信息 -->
    <user-detail />
    <div class="apply_formdata_container maxWidth sides" v-loading="reLoad">
      <div class="tit_section">{{ $t("applyformdata.t1") }}</div>
      <div class="content_section">
        <el-steps :active="3" process-status="finish">
          <el-step
            :title="$t('applyformdata.t2')"
            :description="$t('applyformdata.t3') + appleBanlance"
          ></el-step>
          <el-step
            :title="$t('applyformdata.t4')"
            :description="$t('applyformdata.t5')"
          ></el-step>
          <el-step
            :title="$t('applyformdata.t6')"
            :description="$t('applyformdata.t7')"
          ></el-step>
          <el-step
            :title="$t('applyformdata.t8')"
            :description="$t('applyformdata.t9')"
          ></el-step>
        </el-steps>
        <!-- 步骤1 -->
        <div class="step_status_block one" v-if="stepStatus == 0">
          <div class="step_tip">
            <div class="tit">
              {{ $t("applyformdata.t10") }}
            </div>
            <div class="list">
              <div class="li">
                <!-- <div class="dian"></div> -->
                <div class="text">
                  {{ $t("applyformdata.t11") }}
                </div>
              </div>
              <div class="li">
                <!-- <div class="dian"></div> -->
                <div class="text">
                  {{ $t("applyformdata.t12") }}
                </div>
              </div>
              <div class="li">
                <!-- <div class="dian"></div> -->
                <div class="text">
                  {{ $t("applyformdata.t13") }}
                </div>
              </div>
            </div>
          </div>

          <div class="form_block">
            <!-- <div class="from_header">
              <div class="tit">* {{ $t("applyformdata.t14") }}</div>
              <div class="tip">
                <img src="@/assets/imgs/currency/tip.png" alt="" />{{
                  $t("applyformdata.t15")
                }}
              </div>
            </div> -->
            <div class="form_row one">
              <div class="input_item">
                <div class="tit">{{ $t("applyformdata.t16") }}</div>
                <!-- <div class="input">{{ applyParams.username }}</div> -->
                <input
                  class="input"
                  v-model.trim="applyParams.name"
                  :placeholder="$t('applyformdata.t16')"
                  type="text"
                />
                <div v-if="!applyParams.name" class="input_tip">
                  {{ $t("applyformdata.t22") }}
                </div>
              </div>

              <div class="input_item">
                <div class="tit">{{ $t("applyformdata.t17") }}</div>
                <input
                  class="input"
                  type="text"
                  minlength="7"
                  maxlength="11"
                  v-model.trim="applyParams.phone"
                  :placeholder="$t('applyformdata.t18')"
                />
                <div v-if="!applyParams.phone" class="input_tip">
                  {{ $t("applyformdata.t18") }}
                </div>
              </div>

              <div class="input_item">
                <div class="tit">{{ $t("applyformdata.t19") }}</div>
                <input
                  class="input"
                  type="text"
                  v-model.trim="applyParams.email"
                  :placeholder="$t('applyformdata.t20')"
                />
                <div v-if="!applyParams.email" class="input_tip">
                  {{ $t("applyformdata.t20") }}
                </div>
              </div>
            </div>

            <div class="form_row two">
              <div class="input_item">
                <div class="tit">{{ $t("applyformdata.t21") }}</div>
                <input
                  v-model.trim="applyParams.emergencyName"
                  class="input"
                  :placeholder="$t('applyformdata.t22')"
                  type="text"
                />
                <div v-if="!applyParams.emergencyName" class="input_tip">
                  {{ $t("applyformdata.t22") }}
                </div>
              </div>

              <div class="input_item">
                <div class="tit">{{ $t("applyformdata.t23") }}</div>
                <input
                  v-model.trim="applyParams.emergencyPhone"
                  class="input"
                  type="text"
                  minlength="7"
                  maxlength="11"
                  :placeholder="$t('applyformdata.t24')"
                />
                <div v-if="!applyParams.emergencyPhone" class="input_tip">
                  {{ $t("applyformdata.t24") }}
                </div>
              </div>

              <div class="input_item">
                <div class="tit">{{ $t("applyformdata.t25") }}</div>
                <input
                  v-model.trim="applyParams.emergencyRelation"
                  class="input"
                  type="text"
                  :placeholder="$t('applyformdata.t26')"
                />
                <div v-if="!applyParams.emergencyRelation" class="input_tip">
                  {{ $t("applyformdata.t26") }}
                </div>
              </div>
            </div>
            <div class="form_row three">
              <div class="input_item">
                <div class="tit">{{ $t("applyformdata.t27") }}</div>
                <input
                  v-model.trim="applyParams.address"
                  class="input"
                  :placeholder="$t('applyformdata.t28')"
                  type="text"
                />
                <div v-if="!applyParams.address" class="input_tip">
                  {{ $t("applyformdata.t27") }}
                </div>
              </div>
            </div>
          </div>
          <div class="bottom_btns">
            <div class="agree">
              <div
                class="iconfont icon-yuanxingweixuanzhong"
                @click.stop="isAgree = true"
                v-if="!isAgree"
              ></div>
              <div
                class="iconfont blue icon-yuanxingxuanzhongfill"
                @click.stop="isAgree = false"
                v-if="isAgree"
              ></div>
              {{ $t("applyformdata.t29") }}{{ appleBanlance }}
              {{ $t("applyformdata.t42")
              }}<span @click.stop="toServePage()" class="blue">{{
                $t("applyformdata.t30")
              }}</span>
            </div>
            <div class="btn" @click.stop="submitApply()">
              {{ $t("applyformdata.t31") }}
            </div>
          </div>
        </div>
        <!-- 步骤2 -->
        <div class="step_status_block two" v-else-if="stepStatus == 1">
          <!-- 待审核 -->
          <div class="status_box" v-if="curStatus == 1">
            <img
              class="no_pass"
              src="@/assets/imgs/currency/checking_1.png"
              alt=""
            />
            <div class="tit_time">
              {{ $t("applyformdata.t43") }}
            </div>
            <div class="tit">
              {{ $t("applyformdata.t38") }}{{ curStatusData.createTime }}
            </div>
            <div class="desc">
              {{ $t("applyformdata.t39") }}
              {{ $t("applyformdata.t40") }}
            </div>
            <!-- <div class="desc"></div> -->
            <div class="btn no-back" @click.stop="queryStatus('reload')">
              {{ $t("applyformdata.t41") }}
            </div>
          </div>

          <!-- 审核失败 -->
           <div class="status_box" v-else-if="curStatus == 3 || curStatus == 6">
            <img
              class="no_pass"
              src="@/assets/imgs/currency/not_pass_1.png"
              alt=""
            />
            <div class="tit_time">
              {{ $t("applyformdata.t44") }}
            </div>
            <div class="tit">{{ $t("applyformdata.t45") }}:{{ curStatusData.createTime }}</div>
            <div class="desc">
              {{ $t("applyformdata.t33") }}{{ curStatusData.detail }}
            </div>
            <div class="desc">{{ $t("applyformdata.t34") }}</div>
            <!-- <div class="btn" @click.stop="stepStatus = 0"> -->
            <div class="btn" @click.stop="toApplyPage">
              {{ $t("applyformdata.t35") }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  components: {
    UserDetail: () => {
      return import("@/page/user/account/components/userDetail.vue");
    },
  },
  data() {
    return {
      isReReal: false,
      appleBanlance: "",
      //未认证：0，待审核1，审核成功2，审核失败3，保证金不足4，退保-待审核5，退保-审核失败6，-退保-审核成功7
      curStatus: 0, //申请状态
      stepStatus: -1,
      isAgree: true,
      curStatusData: {},
      reLoad: false,
      applyParams: {
        name: "",
        phone: "",
        email: "",
        emergencyName: "",
        emergencyPhone: "",
        emergencyRelation: "",
        address: ""
      }
    };
  },
  created() {
    this.isReReal = this.$route.query.type == "isReReal" ? true : false;
    let localbalance =
      localStorage.getItem("appleBanlance") || JSON.stringify("");
    localbalance = JSON.parse(localbalance);

    if (!localbalance) {
      this.checkBusiness();
    } else {
      this.appleBanlance = localbalance.require + localbalance.coin;
    }

    this.queryStatus();

    // 申请状态
    // if (this.$route.query.type) {
    //   console.log("this.$route.query.type", this.$route.query.type);
    //   // 取缓存不取传参,为了防止刷新,页面模块显示错误
    //   var curApplyStatus = localStorage.getItem("applyStatus");
    //   curApplyStatus = JSON.parse(curApplyStatus);

    //   this.curStatusData = curApplyStatus;
    //   this.curStatus = Number(curApplyStatus.certifiedBusinessStatus);

    //   if (this.curStatus > 0) {
    //     this.stepStatus = 1;
    //   }
    // }
    // this.applyParams.username = this.gloablUserInfo.realName || "";
  },
  methods: {
    // getUrl(){
    //       var that = this;

    //       that.$Server
    //         .post("/ucenter/web/asset/convert")
    //         .then(res => {
    //           console.log("res.data.", res.data);
    //           if (res.data.code == 0) {
    //             var resData = res && res.data && res.data.data ? res.data.data : {};

    //           } else {
    //             that.$message.error(res.data.message);
    //           }
    //         })
    //         .catch(err => {
    //           // that.$message.error(that.$t("http.t1"));
    //         });

    // },

    toServePage() {
      let curLang = localStorage.getItem("language");
      if (curLang == "zh-tw") {
        window.open(
          "https://support.BTDUex.com/hc/zh-tw/articles/4402990700691-Advertiser-Service-Agreement"
        );
      }
      if (curLang == "zh-cn") {
        window.open(
          "https://support.BTDUex.com/hc/zh-cn/articles/4402996989203-%E5%B9%BF%E5%91%8A%E5%AE%A2%E6%88%B7%E6%9C%8D%E5%8A%A1%E5%8D%8F%E8%AE%AE"
        );
      } else {
        window.open(
          "https://support.BTDUex.com/hc/en-us/articles/1500004282342-%E5%BB%A3%E5%91%8A%E5%95%86%E6%9C%8D%E5%8B%99%E5%8D%94%E8%AD%B0"
        );
      }
    },
    // 查询是否满足商家申请条件
    checkBusiness() {
      var that = this;
      that.$Server
        .post("/ucenter/web/approve/business/limit")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            this.appleBanlance = resData.balance.require + resData.balance.coin;
            localStorage.setItem(
              "appleBanlance",
              JSON.stringify(resData.balance)
            );
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    },
    // 重新认证,返回申请页
    toApplyPage() {
      this.$router.push({ path: "/applybusiness", query: { type: "reReal" } });
    },
    // 查询申请状态(是否已申请,及申请进度)
    queryStatus(value) {
      var that = this;
      if (value == "reload") {
        this.reLoad = true;
      }
      that.$Server
        .post("/ucenter/web/approve/certified/business/status")
        .then(res => {
          setTimeout(() => {
            this.reLoad = false;
          }, 1000);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            console.log("查询-resData", resData);
            that.curStatusData = resData;
            that.curStatus = Number(resData.certifiedBusinessStatus);
            if (this.isReReal) {
              if (that.curStatus == 6 && value != "reload") {
                this.stepStatus = 0;
              }
            } else {
              if (this.curStatus == 0) {
                this.stepStatus = 0;
              }
              if (this.curStatus > 0) {
                this.stepStatus = 1;
              }
              if (that.curStatus == 2) {
                that.stepStatus = 1;
                return
                that.$router.push({ path: "/businessmanage" });
              }
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 申请接口
    toApplyBusiness() {
      var that = this;
      that.$Server
        .post("/ucenter/web/approve/certified/business/apply", this.applyParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            console.log("申请-resData", resData);
            that.curStatusData = resData;
            that.curStatus = Number(resData.certifiedBusinessStatus);
            // that.checkBusinessData = resData;
            that.stepStatus = 1;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 提交申请
    submitApply() {
      if (!this.isAgree) {
        this.$message.error(this.$t("applyformdata.t36"));
        return;
      }

      var isAllCheck = true;
      for (const key in this.applyParams) {
        if (!this.applyParams[key]) {
          isAllCheck = false;
        }
      }

      if (!isAllCheck) {
        this.$message.error(this.$t("applyformdata.t37"));
        return;
      }
      console.log("this.applyParams", this.applyParams);
      this.toApplyBusiness();
    }
  }
};
</script>
<style lang="less" scoped>
.apply_formdata_page {
  overflow: hidden;
  .apply_formdata_container {
    overflow: hidden;
    margin: 0 auto 76px;
    // margin: -24px auto 76px;
    padding: 64px 16px;
    // height: 862px;
    background: #ffffff;
    border-radius: 9px;
    .tit_section {
      margin-bottom: 56px;
      width: 100%;
      text-align: left;
      font-size: 32px;
      font-family: PingFangSC-Semibold, PingFang SC;
      font-weight: 600;
      color: rgba(0,0,0,0.85);
    }
    .content_section {
      width: 100%;
      .el-step__title {
        height: 24px;
        font-size: 16px;
        font-family: DIN-MediumAlternate, DIN;
        font-weight: normal;
        color: rgba(0,0,0,0.85);
        line-height: 24px;
        margin-top: 6px;
      }
      .el-step__description.is-finish {
        height: 17px;
        font-size: 14px;
        font-family: DIN-Regular, DIN;
        font-weight: 400;
        color: rgba(0,0,0,0.45);
        line-height: 17px;
      }

      .el-steps {
        width: 100%;
      }
      .step_status_block.one {
        .step_tip {
          padding-bottom: 40px;
          // border-bottom: 1px solid #e0e0e0;
          .tit {
            margin-top: 36px;
            font-size: 14px;

            font-weight: 500;
            color: #333333;
          }
          .list {
            .li {
              // margin-top: 14px;
              display: flex;
              align-items: center;
              // height: 105px;
              font-size: 14px;
              font-family: DIN-Regular, DIN;
              font-weight: 400;
              color: rgba(0,0,0,0.85);
              line-height: 21px;
              .dian {
                margin-right: 8px;
                width: 4px;
                height: 4px;
                background: #fab846;
                border-radius: 50%;
              }
              .text {
                // height: 105px;
                // font-size: 14px;
                // font-family: DIN-Regular, DIN;
                // font-weight: 400;
                // color: rgba(0,0,0,0.85);
                // line-height: 21px;
              }
            }
          }
        }
        .form_block {
          padding-bottom: 119px;
          .from_header {
            .tit {
              margin: 30px 0 12px;
              font-size: 16px;

              font-weight: 500;
              color: #333333;
            }
            .tip {
              padding: 0 18px;
              box-sizing: border-box;
              width: 100%;
              height: 44px;
              background: #fff7ec;
              border-radius: 6px;
              border: 1px solid #ffe7c6;
              display: flex;
              align-items: center;
              font-size: 14px;

              font-weight: 500;
              color: #999999;
              img {
                margin-right: 12px;
                width: 16px;
                height: 16px;
              }
            }
          }
          .form_row {
            display: flex;
            justify-content: space-between;
            &.one {
              // margin-top: 20px;
              .input_item {
                flex: 1;
                padding-right: 32px;
              }
            }
            &.two {
              margin-top: 22px;
              .input_item {
                flex: 1;
                padding-right: 32px;
              }
            }
            &.three {
              margin-top: 22px;

              .input_item {
                width: 100%;
                .input {
                  width: 100%;
                }
              }
            }
            .input_item {
              .tit {
                height: 17px;
                font-size: 14px;
                font-family: DIN-Regular, DIN;
                font-weight: 400;
                color: rgba(0,0,0,0.45);
                line-height: 17px;
                margin-bottom: 8px;
              }
              .input {
                width: 100%;
                padding: 0 12px;
                box-sizing: border-box;
                // width: 435px;
                height: 40px;
                line-height: 40px;
                border-radius: 20px;
                outline: none;
                background: #fff;
                border: 1px solid rgba(0,0,0,0.15);
                // border-radius: 4px;
                font-size: 16px;

                font-weight: 500;
                color: #333333;
              }
              .input_tip {
                margin-top: 4px;
                font-size: 12px;

                font-weight: 500;
                color: #e45555;
              }
            }
          }
        }
        .bottom_btns {
          .agree {
            display: flex;
            align-items: center;
            .iconfont {
              margin-right: 4px;
              color: #999999;
            }
            font-size: 16px;

            font-weight: 500;
            color: #333333;
            cursor: pointer;
            .blue {
              font-size: 16px;
              font-weight: 500;
              color:var(--font-primary-color);
            }
          }
          .btn {
            margin-top: 30px;
            width: 300px;
            height: 50px;
            background: var( --background-primary-color);
            border-radius: 4px;
            font-size: 16px;

            font-weight: 500;
            color: #ffffff;
            text-align: center;
            line-height: 50px;
            cursor: pointer;
          }
        }
      }
      .step_status_block.two {
        padding: 158px 0 160px;

        .status_box {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
        .no_pass {
          margin-bottom: 18px;
          width: 80px;
          height: 80px;
        }
        .tit_time {
          height: 24px;
          font-size: 16px;
          font-family: DIN-Regular, DIN;
          font-weight: 400;
          color: rgba(0,0,0,0.85);
          line-height: 24px;
          margin-bottom: 6px;
        }
        .tit {
          height: 17px;
          font-size: 14px;
          font-family: DIN-Regular, DIN;
          font-weight: 400;
          color: rgba(0,0,0,0.85);
          line-height: 17px;
          // margin-bottom: 30px;
          // font-size: 16px;

          // font-weight: 500;
          // color: #333333;
        }
        .desc {
          margin-top: 10px;
          width: 580px;
          font-size: 14px;
          font-family: DIN-Regular, DIN;
          font-weight: 400;
          color: rgba(0,0,0,0.45);
          line-height: 17px;
          // font-size: 14px;

          // font-weight: 500;
          // color: #999999;
          // line-height: 22px;
        }
        .btn {
          margin-top: 40px;
          height: 17px;
          font-size: 14px;
          font-weight: 400;
          color: var(--font-primary-color);
          // line-height: 17px;
          width: 198px;
          height: 17px;
          line-height: 17px;
          text-align: center;
          // background: var( --background-primary-color);
          border-radius: 6px;
          // font-size: 16px;

          font-weight: 500;
          color: #ffffff;
          cursor: pointer;
          &.no-back {
            background: none;
            color:var(--font-primary-color);
          }
        }
      }
    }
  }
}
</style>
