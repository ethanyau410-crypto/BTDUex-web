<template>
  <div class="information-home-wrap">
    <div class="main-wrap maxWidth sides">
      <!-- <vue-element-loading
        :active="this.$store.state.user.vueElementLoading"
        spinner="bar-fade-scale"
        color="#07F0FF"
        size="64"
        :is-full-screen="true"
      /> -->
      <!-- 个人信息 -->
      <user-detail />
      <el-row class="contain-wrap bgColor">
        <div class="justBox">
          <div class="justLeft">{{ $t("information.t1") }}</div>
        <div class="justRight">
              {{ $t("information.t2") }}：{{ dataFile.local || "--" }}
            </div>
        </div>

        <!-- <el-col :span="24"> -->
          <!-- <el-col :span="12"
            ><div class="justLeft">{{ $t("information.t1") }}</div></el-col
          >
          <el-col :span="12"
            ><div class="justRight">
              {{ $t("information.t2") }}：{{ dataFile.local || "--" }}
            </div></el-col
          >
        </el-col> -->
        <el-col :span="24" class="justRz">
          <!-- <el-col :span="4"
            > -->
          {{ $t("information.t4") }}：<span>{{ dataFile.memberLevel }}</span>
          <!-- </el-col
          > -->
          <el-col
            :span="4"
            v-if="
              dataFile.kyc2Flag == 1 ||
                dataFile.kyc3Flag == 1 ||
                dataFile.kyc2Flag == 3 ||
                dataFile.kyc3Flag == 3
            "
            ><img class="width31" src="@/assets/imgs/userinfo/icon_008.png" />
            <!-- <em>{{$t('information.t5')}}</em> -->
            <em v-if="dataFile.kyc2Flag == 1 || dataFile.kyc3Flag == 1">{{
              $t("information.t5")
            }}</em>
            <em v-if="dataFile.kyc2Flag == 3 || dataFile.kyc3Flag == 3">{{
              $t("information.t36")
            }}</em>
          </el-col>
        </el-col>
        <el-col :span="24" class="justBt">{{ $t("information.t3") }} </el-col>

        <!-- <el-col :span="24" class="justLook">
          <span>查看上传历史</span>
        </el-col> -->
        <el-col :span="24" class="justLookCon">
          <el-col class="padding-r bg_grey">
            <el-col :span="24" class="padding-r-tit"> KYC0 {{ $t("information.t6") }}</el-col>
            <el-col :span="24" class="FirstCon">
              <!-- <img
                style="margin-right:5px;"
                class="width20"
                src="@/assets/imgs/userinfo/icon_009.png"
                alt=""
              /> -->
              <span>{{ $t("information.t7") }}</span>
            </el-col>
            <el-col :span="24">
              <div class="real-button info">{{ $t("information.t8") }}</div>
            </el-col>
            <!-- <el-col :span="24" class="SecondCon">
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_014.png" alt="" />
                <span>{{
                  $t("information.t9")
                }}</span>
                <p>{{ $t("information.t10") }}</p>
              </el-col>

              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_013.png" alt="" />
                <span>{{
                  $t("information.t11")
                }}</span>
                <p>--</p>
              </el-col>
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_013.png" alt="" />
                <span>{{
                  $t("information.t12")
                }}</span>
                <p>--</p>
              </el-col>
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_014.png" alt="" />
                <span>{{
                  $t("information.t13")
                }}</span>
                <p>{{ $t("information.t34") }}</p>
              </el-col>
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_013.png" alt="" />
                <span>{{
                  $t("information.t14")
                }}</span>
                <p>{{ $t("information.t15") }}</p>
              </el-col>
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_013.png" alt="" />
                <span>{{
                  $t("information.t16")
                }}</span>
                <p>--</p>
              </el-col>
            </el-col> -->
          </el-col>
          <!-- kyc2 -->
          <el-col class="padding-c bg_grey" :class="[dataFile.kyc2Flag == 0 ? 'bgblue' : '']">
            <el-col :span="24" class="kyc2-title"> KYC2{{ $t("information.t17") }}</el-col>
            <el-col :span="24" class="FirstCon mb19">
              <el-col :span="24">
                <!-- <img
                  class="width20"
                  src="@/assets/imgs/userinfo/icon_009.png"
                  alt=""
                /> -->
                <span :class="[dataFile.kyc2Flag == 0 ? 'czfff' : '']">{{ $t("information.t18") }}</span>
              </el-col>
              <el-col :span="24">
                <!-- <img
                  class="width20"
                  src="@/assets/imgs/userinfo/icon_012.png"
                  alt=""
                /> -->
                <span :class="[dataFile.kyc2Flag == 0 ? 'c45' : '']">{{ $t("information.t19") }}</span>
              </el-col>
              <el-col :span="24">
                <!-- <img
                  class="width20"
                  src="@/assets/imgs/userinfo/icon_011.png"
                  alt=""
                /> -->
                <span :class="[dataFile.kyc2Flag == 0 ? 'c45' : '']">{{ $t("information.t20") }}</span>
              </el-col>
            </el-col>
            <el-col :span="24">
              <!-- 重新/重置认证 -->
              <div class="two_btn" v-if="dataFile.kyc2ResetFlag">
                <div
                  class="btn_row"
                  v-if="dataFile.kyc2ResetFlag && !dataFile.kyc2ResetColorFlag"
                >
                  <div class="min_btn">
                    {{ $t("information.t38") }}
                  </div>
                  <div class="min_btn" @click.stop="stopResetAother('KYC2')">
                    {{ $t("information.t39") }}
                  </div>
                </div>

                <div
                  class="btn_row"
                  v-if="dataFile.kyc2ResetFlag && dataFile.kyc2ResetColorFlag"
                >
                  <div class="min_btn blue" @click.stop="seAother('KYC2')">
                    {{ $t("information.t38") }}
                  </div>
                  <div class="min_btn blue" @click.stop="resetAother('KYC2')">
                    {{ $t("information.t39") }}
                  </div>
                </div>
                <div class="tip_box">
                  <img
                    @click.stop="isshowTextTip = !isshowTextTip"
                    class="tip_img"
                    src="@/assets/imgs/userinfo/tip.png"
                    alt=""
                  />
                  <div class="tip_text" :class="isshowTextTip ? 'show' : null">
                    <div class="tip_li">
                      {{ $t("information.t41") }}
                    </div>
                    <div class="tip_li">
                      {{ $t("information.t42") }}
                    </div>
                  </div>
                </div>
              </div>

              <!-- v-if="dataFile.kyc2Flag == 0 || dataFile.kyc2Flag == 3" -->
              <div
                class="real-button primary"
                :class="[dataFile.kyc2Flag == 0 ? 'cfff bt045' : '']"
                @click.stop="debounceClick('KYC2')"
                v-if="dataFile.kyc2Flag == 0"
              >
                {{ $t("information.t21") }}
              </div>
              <div class="real-button info" v-if="dataFile.kyc2Flag == 1">
                {{ $t("information.t22") }}
              </div>
              <div class="real-button info" v-if="dataFile.kyc2Flag == 2">
                {{ $t("information.t8") }}
              </div>
            </el-col>
            <!-- <el-col :span="24" class="SecondCon" :class="[dataFile.kyc2Flag == 0 ? 'bt045' : '']">
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_014.png" alt="" />
                <span :class="[dataFile.kyc2Flag == 0 ? 'c45' : '']">{{
                  $t("information.t9")
                }}</span>
                <p :class="[dataFile.kyc2Flag == 0 ? 'czfff' : '']">{{ $t("information.t10") }}</p>
              </el-col>

              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_013.png" alt="" />
                <span :class="[dataFile.kyc2Flag == 0 ? 'c45' : '']">{{
                  $t("information.t11")
                }}</span>
                <p :class="[dataFile.kyc2Flag == 0 ? 'czfff' : '']">{{ $t("information.t15") }}</p>
              </el-col>
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_013.png" alt="" />
                <span :class="[dataFile.kyc2Flag == 0 ? 'c45' : '']">{{
                  $t("information.t12")
                }}</span>
                <p :class="[dataFile.kyc2Flag == 0 ? 'czfff' : '']">{{ $t("information.t23") }}</p>
              </el-col>
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_014.png" alt="" />
                <span :class="[dataFile.kyc2Flag == 0 ? 'c45' : '']">{{
                  $t("information.t13")
                }}</span>
                <p :class="[dataFile.kyc2Flag == 0 ? 'czfff' : '']">{{ $t("information.t15") }}</p>
              </el-col>
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_013.png" alt="" />
                <span :class="[dataFile.kyc2Flag == 0 ? 'c45' : '']">{{
                  $t("information.t14")
                }}</span>
                <p :class="[dataFile.kyc2Flag == 0 ? 'czfff' : '']">{{ $t("information.t15") }}</p>
              </el-col>
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_013.png" alt="" />
                <span :class="[dataFile.kyc2Flag == 0 ? 'c45' : '']">{{
                  $t("information.t16")
                }}</span>
                <p :class="[dataFile.kyc2Flag == 0 ? 'czfff' : '']">--</p>
              </el-col>
            </el-col> -->
          </el-col>

          <el-col class="padding-l bg_grey"
            ><el-col :span="24" class="kyc3-title"> KYC3{{ $t("information.t24") }}</el-col>
            <el-col :span="24" class="FirstCon">
              <el-col :span="24">
                <!-- <img
                  class="width20"
                  src="@/assets/imgs/userinfo/icon_009.png"
                  alt=""
                /> -->
                <span>{{ $t("information.t25") }}</span>
              </el-col>
              <el-col :span="24">
                <!-- <img
                  class="width20"
                  src="@/assets/imgs/userinfo/icon_012.png"
                  alt=""
                /> -->
                <span>{{ $t("information.t26") }}</span>
              </el-col>
              <el-col :span="24">
                <!-- <img
                  class="width20"
                  src="@/assets/imgs/userinfo/icon_010.png"
                  alt=""
                /> -->
                <span>{{ $t("information.t27") }}</span>
              </el-col>
            </el-col>
            <el-col :span="24">
              <!-- 去认证kyc3 -->
              <div
                class="real-button primary"
                @click.stop="seAother('KYC3')"
                v-if="
                  (dataFile.kyc2Flag == 2 && dataFile.kyc3Flag == 0) ||
                    (dataFile.kyc2Flag == 2 && dataFile.kyc3Flag == 3)
                "
              >
                {{ $t("information.t21") }}
              </div>
              <!-- 待认证 -->
              <div
                class="real-button info bgc"
                v-if="dataFile.kyc2Flag != 2 && dataFile.kyc3Flag == 0"
                style="margin-top: 10px;"
              >
                {{ $t("information.t28") }}
              </div>
              <div
                class="real-button info"
                v-if="dataFile.kyc2Flag == 2 && dataFile.kyc3Flag == 1"
              >
                {{ $t("information.t22") }}
              </div>
              <div class="real-button info" v-if="dataFile.kyc3Flag == 2">
                {{ $t("information.t8") }}
              </div>
            </el-col>
            <!-- <el-col :span="24" class="SecondCon">
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_014.png" alt="" />
                <span>{{
                  $t("information.t9")
                }}</span>
                <p>{{ $t("information.t29") }}</p>
              </el-col>

              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_013.png" alt="" />
                <span>{{
                  $t("information.t11")
                }}</span>
                <p>{{ $t("information.t15") }}</p>
              </el-col>
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_013.png" alt="" />
                <span>{{
                  $t("information.t12")
                }}</span>
                <p>{{ $t("information.t30") }}</p>
              </el-col>
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_014.png" alt="" />
                <span>{{
                  $t("information.t13")
                }}</span>
                <p>{{ $t("information.t15") }}</p>
              </el-col>
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_013.png" alt="" />
                <span>{{
                  $t("information.t14")
                }}</span>
                <p>{{ $t("information.t15") }}</p>
              </el-col>
              <el-col :span="24">
                <img src="@/assets/imgs/userinfo/icon_013.png" alt="" />
                <span>{{
                  $t("information.t16")
                }}</span>
                <p>{{ $t("information.t15") }}</p>
              </el-col>
            </el-col> -->
          </el-col>
        </el-col>
      </el-row>
    </div>
    <!-- 订单确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="popTitle"
      :visible.sync="isShowOptionPop"
      custom-class="account_mask_card"
      width="480px"
    >
      <div class="center_card_block" v-if="popType == 6">
        <div class="first_row">
          <!-- <img src="@/assets/imgs/currency/tip.png" alt="" /> -->
          {{ $t("information.t32") }}
        </div>
        <div class="author_first">{{ $t("information.t35") }}</div>
        <div class="author_second" v-if="popTitle.indexOf('KYC2') != -1">
          {{ $t("information.t33") }}
        </div>
        <div class="author_second" v-else>
          {{ $t("information.t37") }}
        </div>
        <div class="author_three">
          <vue-qr v-if="downUrl" :text="downUrl" :margin="0"></vue-qr>
        </div>
      </div>
    </el-dialog>

    <!-- 重置确认框 -->
    <confirm-pop
      ref="confirmPop"
      :tipText="$t('information.t39')"
      :centerText="$t('information.t40')"
      :isShowCasncelBtn="false"
      :cancelText="$t('admanage.t27')"
      :confirmText="$t('admanage.t28')"
      :showClose="true"
      @toConfirm="toReset"
    />

    <!-- 不可重置 提示框-->
    <confirm-pop
      ref="stopConfirmPop"
      :tipText="$t('information.t39')"
      :centerText="$t('information.t44')"
      :isShowCasncelBtn="false"
      :cancelText="$t('admanage.t27')"
      :confirmText="$t('admanage.t28')"
      :showClose="true"
      @toConfirm="stopResetConfirm"
    />
  </div>
</template>
<script>
import vueQr from "vue-qr";
import { downUrl } from "@/urlConfig.js";
import VueElementLoading from "vue-element-loading";
import myUtils from "@/lib/utils/myutils.js";
export default {
  data() {
    return {
      isshowTextTip: false,
      aotherText: "",
      aotherText2: "",
      downUrl: downUrl,
      isShowOptionPop: false, //模态框
      popTitle: "KYC2" + this.$t("information.t17"),
      dataFile: [],
      popType: 6 //1绑定邮箱,2,手机号.3修改登录密码,4.修改资金密码,5.设置折算货币,6认证
    };
  },
  components: {
    ConfirmPop: () => {
      return import("@/components/confirmpop/index.vue");
    },
    UserDetail: () => {
      return import("@/page/user/account/components/userDetail.vue");
    },
    vueQr,
    VueElementLoading
  },
  created() {
    this.initFile();
  },

  methods: {
    goAq() {
      this.$router.push("/account/center");
    },
    debounceClick:myUtils.debounce(function(data) {
      this.seAother(data)
    },1000),
    seAother(value) {
      this.$notify({
        title: this.$t('tips.warning'),
        message:  this.$t('tips.kycErrorTip'),
        type: 'warning',
      });
      return false
      if (value == "KYC2") {
        this.$router.push("/account/kyc");
      } else {
        this.popTitle = value + this.$t("information.t24");
      }

      // this.popType = 6;
      this.isShowOptionPop = true;
    },
    // 重置认证
    resetAother() {
      this.$refs.confirmPop.showPop();
    },
    stopResetAother() {
      this.$refs.stopConfirmPop.showPop();
    },
    stopResetConfirm() {},
    toReset() {
      var that = this;
      that.$Server.post("/ucenter/web/member/resetRecord ").then(res => {
        console.log("22222222222-res", res);
        if (res.data.code == 0) {
          this.initFile();
        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    initFile() {
      let that = this;
      that.$store.commit("user/updateLoading", true);
      that.$Server.post("/ucenter/web/security/web/index").then(res => {
        that.$store.commit("user/updateLoading", false);
        if (res.data.code == 0) {
          that.dataFile = res.data.data;
          console.log("111111-------------that.dataFile", that.dataFile);
        } else {
          that.$message.error(res.data.message);
        }
      });
    }
  },
  mounted() {
    var that = this;
    // 地址框外点击关闭
    document.addEventListener("click", () => {
      that.isshowTextTip = false;
    });
  }
};
</script>
<style lang="less" scoped>
.information-home-wrap {
  background-color: var(--background-dark);
  padding: 0 0 2rem 0;
  // margin-top: 2px;
  .bgColor {
    background-color: var(--background-dark);
  }
  .two_btn {
    position: relative;
    width: 328px;
    .btn_row {
      position: relative;
      width: 328px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .min_btn {
        cursor: pointer;
        width: 158px;
        height: 38px;
        background: #5a5a5a;
        border-radius: 6px;
        text-align: center;
        line-height: 38px;
        color: var(--font-primary);
        font-size: 14px;
        &.blue {
          background: var( --background-primary-color);
          color: var( --font-white);
        }
      }
    }
    .tip_box {
      position: absolute;
      top: 0;
      right: -16px;
      width: 12px;
      height: 38px;
      .tip_img {
        margin-top: 13px;
        width: 12px;
        height: 12px;
      }
      .tip_text {
        display: none;
        position: absolute;
        top: 28px;
        right: 0;
        width: 340px;
        // height: 123px;
        padding: 11px 12px 20px;
        box-sizing: border-box;
        background: var(--background-dark);
        box-shadow: 0px 6px 16px 0px var(--shadow-dark);
        border-radius: 6px;
        &.show {
          display: block;
        }
        .tip_li {
          font-size: 14px;
          font-family: PingFangSC-Medium, PingFang SC;
          font-weight: 500;
          color: var(--font-secondary);
          line-height: 20px;
          &:first-child {
            margin-bottom: 12px;
          }
        }
      }
    }
  }
  .real-button {
    min-width: 160px;
    height: 44px;
    text-align: center;
    line-height: 44px;
    background: var(--button-login-bg);
    border-radius: 32px;
    font-size: 16px;
    font-family: DIN-Regular, DIN;
    font-weight: 500;
    color: var(--font-black);
    width: max-content;
    &.info {
      background-color: var(--background-input-gray);
      color: var(--font-disabled);
    }
    &.primary {
      background-color:var(--font-primary-color);
      cursor: pointer;
      color: var(--font-white);
    }
  }
  .main-wrap {
    padding-top: 20px;
    /* overflow: hidden; */
    box-sizing: border-box;
    box-sizing: border-box;
    background: var(--background-dark);
    border-radius: 9px;
    .ml20 {
      margin-left: 20px;
    }
    .mt20 {
      margin-top: 20px;
    }
    .contain-wrap {
      margin-top: 2px;
      .width31 {
        width: 31px;
        height: 20px;
      }
      width: 100%;
      height: auto;
      .justBox {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        .justLeft {
        font-size: 32px;
        font-family: DIN-Bold, DIN;
        font-weight: bold;
        color: var(--font-white);
        line-height: 39px;
        // font-size: 20px;
        // font-family: PingFangSC-Semibold, PingFang SC;
        // color: #333333;
        // margin: 30px 20px 0px 25px;
        padding: 40px 0px 0px 16px;
        box-sizing: border-box;
      }
      .justRight {
        font-size: 16px;
        font-family: PingFangSC-Semibold, PingFang SC;
        color: var(--font-white);
        // margin: 30px 40px 0px 25px;
        padding: 0 21px;
        box-sizing: border-box;
        // text-align: right;
      }
      }

      .justBt {
        font-size: 14px;
        // margin: 15px 25px;
        padding: 13px 16px;
        box-sizing: border-box;

        color: var( --font-hint);
        height: 17px;
        font-size: 17px;
        font-family: DIN-Regular, DIN;
        font-weight: 400;
        color: var(--font-white);
        p {
          margin-top: 12px;
          color: var(--font-primary);
        }
      }
      .justRz {
        font-size: 17px;
        padding: 10px 16px 5px 16px;

        color: var(--font-white);
        span {
          color: var(--primary-color);
        }
        em {
          color: var(--font-hint);
          font-style: normal;
        }
      }
      .justLook {
        color: var(--primary-color);
        margin: 10px 25px;
      }
      .justLookCon {
        display: flex;
        margin: 0 !important;
        padding: 24px 16px;
        .bg_grey {
          flex: 1;
          // width: 370px;
          padding: 16px 16px;
          box-sizing: border-box;
          background-color: var(--background-secondary);
          border: 1px solid var(--border-tag-gray);
          border-radius: 8px;
        }
        .padding-r {
          .padding-r-tit {
            height: 30px;
            font-size: 20px;
            font-family: DIN-Bold, DIN;
            font-weight: bold;
            color: var(--font-white);
            line-height: 30px;
          }

        }
        // .padding-l {
        //   padding-left: 8px;
        //   box-sizing: border-box;
        // }
        .padding-c {
          margin: 0 20px;
          // padding: 0 4px;
          //   box-sizing: border-box;
        }
        // .padding-r {
        //   padding-right: 8px;
        //   box-sizing: border-box;
        // }
        margin: 40px 25px;
        // padding: 40px 20px;
        box-sizing: border-box;
        .width20 {
          width: 20px;
          height: 20px;
        }
        .FirstCon {
          margin: 10px 0;

          height: 120px;
          .el-col {
            display: flex;
          }
          span {
            height: 34px;
            font-size: 14px;
            font-family: DIN-Regular, DIN;
            font-weight: 400;
            color: var(--font-white);
            line-height: 17px;
          }
          .el-col-24 {
            margin: 0 0 10px 0;
            img {
              margin: 0 5px 0 0;
            }
          }
        }
        .FirstCon.mb19 {
          margin-bottom: 19px;
        }
        .SecondCon {
          margin: 24px 0;
          padding-top: 24px;

          border-top: 1px solid var(--border-divider);

          span {
            font-size: 14px;
            font-family: DIN-Regular, DIN;
            font-weight: 400;
            color: var(--font-hint);


          }
          .el-col-24 {
            margin: 0 0 10px 0;

            img {
              margin: 0 5px 0 0;
              width: 20px;
              height: 20px;
            }
          }
          p {
            margin: 10px 0 5px 0;
            font-size: 14px;
            font-family: DIN-Bold, DIN;
            font-weight: bold;
            color: var(--font-primary-high);
          }
        }
        .el-button {
          width: 300px;
        }
      }
    }
  }
  .account_mask_card {
    // border-radius: 12px;
    .el-dialog__header {
      border: 0;
      padding: 16px 24px;
      border-bottom: 1px solid var(--background-button-disabled);
      .el-dialog__title {
        height: 24px;
        font-size: 16px;
        font-family: DIN-Regular, DIN;
        font-weight: 400;
        color: var(--font-primary-high);
        line-height: 24px;
      }
      .el-dialog__headerbtn {
        .el-dialog__close {
          color: #b2c9db;
        }
      }
    }
    .el-dialog__body {
      padding-top: 14px;

      // 内容区
      .center_card_block {
        width: 100%;
        background-color:var(--background-light-grey);
        .first_row {
          margin-top: 10px;
          margin-bottom: 16px;
          height: 34px;
          font-size: 14px;
          font-family: DIN-Regular, DIN;
          font-weight: 400;
          color: var(--font-primary);
          line-height: 17px;
          // padding: 0 10px;
          // box-sizing: border-box;
          // display: flex;
          // align-items: center;
          // height: 30px;
          // background: #fff7ee;
          // border-radius: 6px;
          // border: 1px solid #ffcb9b;

          // font-size: 12px;

          // font-weight: 500;
          // color: #666666;
          // img {
          //   margin-right: 10px;
          //   width: 16px;
          //   height: 16px;
          // }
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
              color: var(--font-secondary);
              &.flex {
                display: flex;
                align-items: center;
                justify-content: space-between;
                .right {
                  font-size: 10px;

                  font-weight: 500;
                  color: var(--font-hint);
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

                border: 1px solid var(--border-light);
                box-sizing: border-box;
                background-color: #3a3a3a;
                border-radius: 6px;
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
                  border: 1px solid var(--border-light);
                  box-sizing: border-box;
                  background-color: #3a3a3a;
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
                  padding-left: 12px;
                  line-height: 30px;
                  height: 30px;
                  outline: none;
                  border: none;
                  font-size: 12px;
                  background-color: transparent;
                  font-weight: 500;
                  color: var(--font-primary);
                }
                .all_btn {
                  cursor: pointer;
                  margin: 0 16px;
                  box-sizing: border-box;
                  font-size: 12px;

                  font-weight: 500;
                  color: var(--font-hint);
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
                    border: 1px solid var(--border-light);
                    background-color: #3a3a3a;
                    font-size: 12px;

                    font-weight: 500;
                    color: var(--font-primary);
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
              color: var(--font-hint);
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
          color: var( --font-white);
          background: var( --background-primary-color);
          border-radius: 6px;
        }
        .author_first {
          // margin-bottom: 16px;
          // font-size: 12px;
          margin-top: 16px;

          // font-weight: 500;
          // color: #666666;
          // height: 34px;
          font-size: 14px;
          font-family: DIN-Regular, DIN;
          font-weight: 400;
          color: var(--font-primary);
          line-height: 17px;
        }
        .author_second {
          // height: 119px;
          font-size: 14px;
          font-family: DIN-Regular, DIN;
          font-weight: 400;
          color: var(--font-primary);
          line-height: 17px;
        }
        .author_three {
          margin-top: 24px;
          width: 100%;
          display: flex;
          justify-content: center;
          img {
            width: 200px;
            height: 200px;
          }
        }
      }
    }
  }
}
.cfff {
  font-size: 14px;
  font-weight: 400;
  color:  var(--font-black)!important;
  background-color: var(--button-register-bg)!important;
}
.bgblue {
  background-color: var(--background-input)!important;
  color: var( --font-white);
}
.kyc2-title{
  color: var(--font-white)!important;
  font-size: 20px;
}
.kyc3-title{
  color: var(--font-white)!important;
  font-size: 20px;
}
.czfff {
  color: var( --font-white)!important
}
.bt045 {
  // border-top: 1px solid var(--font-disabled)!important;
}
.c45 {
  color: var(--font-white)!important;
}
.bgc {
  background-color:var(--background-primary-color) !important;
  color: var( --font-black)!important;
}
.fa-style{
  .information-home-wrap .main-wrap .contain-wrap .justBox .justLeft{
    padding-left: 0;
    padding-right: 16px;
  }
}
</style>
<style lang="less">
.el-notification__content{
  text-align: left;
}
</style>