<template>
  <div class="apply_business">
    <div class="tit_section_wrap">
      <div class="tit_section">
        <div class="top_tit">{{ $t("applybusiness.t1") }}</div>
        <div class="bottom_tit">
          {{ $t("applybusiness.t2") }}
        </div>
      </div>
    </div>
    <div class="apply_business_container">
      <div class="content_section">
        <div class="left_block">
          <div class="li" v-for="(item, index) in leftList" :key="index">
            <div>
              <div class="li_tit">{{ item.tit }}</div>
              <div class="li_desc">
                {{ item.desc }}
              </div>
            </div>
            <img class="li_icon" :src="item.img" alt="" />
          </div>
        </div>

        <div class="right_block">
          <div class="tit">{{ $t("applybusiness.t3") }}</div>
          <div class="list">
            <!-- 1 -->
            <div
              class="li"
              v-if="checkBusinessData.limit && checkBusinessData.limit.kyc3"
            >
              <div class="one">
                {{ limitArr.indexOf("kyc3") + 1 }}.{{ $t("applybusiness.t4") }}
              </div>
              <div class="two">
                {{ $t("applybusiness.t5") }}
              </div>
              <router-link
                to="/account/information"
                class="three"
                v-if="
                  !checkBusinessData.kyc || checkBusinessData.kyc.isFinish == 0
                "
              >
                {{ $t("applybusiness.t6") }}
              </router-link>
              <div
                class="three grey"
                v-if="
                  checkBusinessData.kyc && checkBusinessData.kyc.isFinish == 1
                "
              >
                {{ $t("applybusiness.t7") }}
              </div>
            </div>

            <!-- 2 -->
            <div
              class="li"
              v-if="
                checkBusinessData.limit &&
                  checkBusinessData.limit.orderRate &&
                  Number(checkBusinessData.limit.orderRate)
              "
            >
              <div class="one">
                {{ limitArr.indexOf("orderRate") + 1 }}.{{
                  $t("applybusiness.t7")
                }}<span
                  v-if="
                    checkBusinessData.order && checkBusinessData.order.require
                  "
                  >{{ checkBusinessData.order.require }}</span
                >{{ $t("applybusiness.t8") }}
              </div>
              <div class="two">
                {{ $t("applybusiness.t9") }}
              </div>
              <router-link
                to="currency/freetrade"
                class="three"
                v-if="
                  !checkBusinessData.order ||
                    checkBusinessData.order.isFinish == 0
                "
              >
                {{ $t("applybusiness.t6") }}
              </router-link>
              <div
                class="three grey"
                v-if="
                  checkBusinessData.order &&
                    checkBusinessData.order.isFinish == 1
                "
              >
                {{ $t("applybusiness.t7") }}
              </div>
            </div>
            <!-- 3 -->
            <div
              class="li"
              v-if="
                checkBusinessData.limit &&
                  checkBusinessData.limit.txCount &&
                  Number(checkBusinessData.limit.txCount)
              "
            >
              <div class="one">
                {{ limitArr.indexOf("txCount") + 1 }}.{{
                  $t("applybusiness.t10")
                }}<span
                  v-if="
                    checkBusinessData.completion &&
                      checkBusinessData.completion.require
                  "
                  >{{ checkBusinessData.completion.require }}</span
                >
              </div>
              <div class="two">
                {{ $t("applybusiness.t11") }}
              </div>
              <router-link
                to="currency/freetrade"
                class="three"
                v-if="
                  !checkBusinessData.completion ||
                    checkBusinessData.completion.isFinish == 0
                "
              >
                {{ $t("applybusiness.t6") }}
              </router-link>
              <div
                class="three grey"
                v-if="
                  checkBusinessData.completion &&
                    checkBusinessData.completion.isFinish == 1
                "
              >
                {{ $t("applybusiness.t7") }}
              </div>
            </div>
            <!-- 4 -->
            <div
              class="li"
              v-if="
                checkBusinessData.limit &&
                  checkBusinessData.limit.pledgeAmount &&
                  Number(checkBusinessData.limit.pledgeAmount)
              "
            >
              <div class="one">
                {{ limitArr.indexOf("pledgeAmount") + 1 }}.{{
                  $t("applybusiness.t12")
                }}<span
                  v-if="
                    checkBusinessData.balance && checkBusinessData.balance.coin
                  "
                  >{{ checkBusinessData.balance.coin }}</span
                >{{ $t("applybusiness.t13")
                }}<span
                  v-if="
                    checkBusinessData.balance &&
                      checkBusinessData.balance.require &&
                      checkBusinessData.balance.coin
                  "
                  >{{ checkBusinessData.balance.require }}
                  {{ checkBusinessData.balance.coin }}</span
                >
              </div>
              <div class="two">
                {{ $t("applybusiness.t14")
                }}<span
                  v-if="
                    checkBusinessData.balance && checkBusinessData.balance.coin
                  "
                  >{{ checkBusinessData.balance.coin }}</span
                >{{ $t("applybusiness.t15") }}
              </div>
              <router-link
                class="three"
                to="userasset"
                v-if="
                  !checkBusinessData.balance ||
                    checkBusinessData.balance.isFinish == 0
                "
              >
                {{ $t("applybusiness.t16") }}
              </router-link>
              <div
                class="three grey"
                v-if="
                  checkBusinessData.balance &&
                    checkBusinessData.balance.isFinish == 1
                "
              >
                {{ $t("applybusiness.t7") }}
              </div>
            </div>
          </div>
          <div class="join_btn" v-if="!allOver">
            {{ $t("applybusiness.t17") }}
          </div>
          <div class="join_btn blue" v-if="allOver" @click.stop="toApplyPage()">
            {{ $t("applybusiness.t17") }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isReReal: false,
      limitArr: [],
      allOver: false, //所有条件已完成
      checkBusinessData: {}, //条件信息
      leftList: [
        {
          img: require("@/assets/imgs/business/1.png"),
          tit: this.$t("applybusiness.t18"),
          desc: this.$t("applybusiness.t19")
        },
        {
          img: require("@/assets/imgs/business/2.png"),
          tit: this.$t("applybusiness.t20"),
          desc: this.$t("applybusiness.t21")
        },
        {
          img: require("@/assets/imgs/business/3.png"),
          tit: this.$t("applybusiness.t22"),
          desc: this.$t("applybusiness.t23")
        },
        {
          img: require("@/assets/imgs/business/4.png"),
          tit: this.$t("applybusiness.t24"),
          desc: this.$t("applybusiness.t25")
        }
      ]
      // rightList: [
      //   {
      //     tit: "1.完成KYC3视频认证级别",
      //     desc: "为了平台的安全，需要您通过较高级别的身份认证",
      //     status_str: "去完成",
      //     status: 1
      //   },
      //   {
      //     tit: "2.已完成10单法币订单",
      //     desc: "我们希望您有较丰富的法币交易经验再成为商家",
      //     status_str: "已完成",
      //     status: 2
      //   },
      //   {
      //     tit: "3.法币交易订单完成率不低于90%",
      //     desc: "较高的订单完成率是成为优质商家的基本体现",
      //     status_str: "去完成",
      //     status: 1
      //   },
      //   {
      //     tit: "4.法币账户内的USDT可用数量大于10000 USDT",
      //     desc: "该USDT仅为暂时冻结，解除商家可继续持有或者卖出",
      //     status_str: "去完成",
      //     status: 1
      //   }
      // ]
    };
  },
  created() {
    this.isReReal = this.$route.query.type == "reReal" ? true : false;

    console.log("isReReal", this.isReReal);
    this.checkBusiness();
  },
  methods: {
    // 查询是否满足商家申请条件
    checkBusiness() {
      var that = this;
      that.$Server
        .post("/ucenter/web/approve/business/limit")
        .then(res => {
          // console.log("状态2222----------res", res);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            // resData.limit.orderRate = "10";
            that.checkBusinessData = resData;

            // console.log('that.checkBusinessData.balance',that.checkBusinessData.balance)
            localStorage.setItem(
              "appleBanlance",
              JSON.stringify(that.checkBusinessData.balance)
            );

            if (that.checkBusinessData.limit) {
              var limitObj = {
                kyc3: that.checkBusinessData.limit.kyc3,
                orderRate: that.checkBusinessData.limit.orderRate,
                txCount: that.checkBusinessData.limit.txCount,
                pledgeAmount: that.checkBusinessData.limit.pledgeAmount
              };
              var newArr = [];

              for (const key in limitObj) {
                if (limitObj[key] === true || Number(limitObj[key]) !== 0) {
                  newArr.push(key);
                }
              }
              // console.log("newArr", newArr);
              this.limitArr = newArr;
              console.log("this.limitArr", this.limitArr);
            }

            let passArr = [];

            this.limitArr.forEach(ele => {
              if (ele == "kyc3" && resData.kyc.isFinish) {
                passArr.push(ele);
              }

              if (ele == "orderRate" && resData.completion.isFinish) {
                passArr.push(ele);
              }

              if (ele == "pledgeAmount" && resData.balance.isFinish) {
                passArr.push(ele);
              }

              if (ele == "txCount" && resData.order.isFinish) {
                passArr.push(ele);
              }
            });

            if (this.limitArr.length == passArr.length) {
              that.allOver = true;
            } else {
              that.allOver = false;
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    },
    // 前往申请页
    toApplyPage() {
      if (this.isReReal) {
        this.$router.push({
          path: "/applyformdata",
          query: { type: "isReReal" }
        });
      } else {
        this.$router.push({ path: "/applyformdata" });
      }
    }
  }
};
</script>
<style lang="less" scoped>
.apply_business {
  .tit_section_wrap{
    background-color: #FCFCFC;
    height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    .tit_section {
      width: 1200px !important;
      padding: 44px 16px;
      box-sizing: border-box;
      width: 100%;
      .top_tit {
        font-size: 32px;
        font-family: DIN-Medium, DIN;
        font-weight: 500;
        color: rgba(0,0,0,0.85);
        line-height: 41px;
        margin-bottom: 6px;
      }
      .bottom_tit {
        width: 100%;
        font-size: 14px;
        font-weight: 400;
        color: rgba(0,0,0,0.85);
        line-height: 18px;
      }
    }
  }
  .apply_business_container {
    height: 810px;
    background: #ffffff;
    padding-top: 24px;
    .content_section {
      width: 1200px;
      margin: 0 auto;
      display: flex;
      .left_block {
        width: 726px;
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        box-sizing: border-box;
        .li {
          margin-bottom: 24px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          width: 351px;
          height: 265px;
          background: #F6F8FB;
          border-radius: 8px;
          padding: 30px 24px;
          box-sizing: border-box;
          &:nth-child(3) {
            margin-bottom: 0;
          }
          &:nth-child(4) {
            margin-bottom: 0;
          }
          .li_icon {
            width: 80px;
          }
          &>div{
            width: 180px;
          }
          .li_tit {
            font-size: 16px;
            font-family: DIN-Bold, DIN;
            font-weight: bold;
            color: rgba(0,0,0,0.85);
            line-height: 21px;
            margin-bottom: 16px;
          }
          .li_desc {
            font-size: 14px;
            font-weight: 400;
            color: rgba(0,0,0,0.85);
            line-height: 21px;
          }
        }
      }
      .right_block {
        flex: 1;
        padding: 0 70px;
        .tit {
          margin-bottom: 28px;
          font-size: 24px;
          font-family: DIN-Medium, DIN;
          font-weight: 500;
          color: rgba(0,0,0,0.85);
          line-height: 31px;
          margin-bottom: 24px;
        }
        .list {
          .li {
            margin-bottom: 40px;
            .one {
              font-size: 16px;
              font-family: DIN-Medium, DIN;
              font-weight: 500;
              color: rgba(0,0,0,0.85);
              line-height: 24px;
              margin-bottom: 4px;
            }
            .two {
              font-size: 14px;
              font-weight: 400;
              color: rgba(0,0,0,0.85);
              line-height: 18px;
              margin-bottom: 16px;
            }
            .three {
              font-size: 14px;
              font-weight: 500;
              color: var(--font-primary-color);
              line-height: 18px;
              /* &.grey {
                background: rgba(0,0,0,0.06);
              } */
            }
          }
        }
        .join_btn {
          width: 120px;
          height: 44px;
          background: rgba(0,0,0,0.06);
          border-radius: 22px;
          font-size: 14px;
          font-weight: normal;
          color: rgba(0,0,0,0.25);
          line-height: 22px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          &.blue {
            background-color: var(--background-primary-color);
            color: #fff;
          }
        }
      }
    }
  }
}
</style>
