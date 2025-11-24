<template>
  <div>
    <!-- 订单确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="popTitle"
      :visible.sync="isShowOptionPop"
      custom-class="option_mask_card"
      width="418px"
      center
    >
      <div class="asset_card_block">
        <div class="first_row">{{ $t("userasset.t20") }}</div>

        <div class="second_row">
          <div class="left_section">
            <div class="green dian"></div>
            <!-- <div class="transfer_icon"></div> -->
            <img
              @click.stop="tabTradeType()"
              class="transfer_icon"
              src="@/assets/imgs/currency/tab.png"
              alt=""
            />
            <div class="red dian"></div>
          </div>
          <div class="right_section">
            <div class="select_item">
              <div class="first">{{ $t("userasset.t29") }}</div>
              <div class="second">
                <div class="border_input" v-if="params.direction == 'bb_fb'">
                  {{ $t("userasset.t21") }}
                </div>
                <div class="border_input" v-if="params.direction == 'fb_bb'">
                  {{ $t("userasset.t22") }}
                </div>
                <!-- <input class="border_input" type="text" /> -->
              </div>
            </div>
            <div class="select_item">
              <div class="first">{{ $t("userasset.t23") }}</div>
              <div class="second">
                <div class="border_input" v-if="params.direction == 'bb_fb'">
                  {{ $t("userasset.t22") }}
                </div>
                <div class="border_input" v-if="params.direction == 'fb_bb'">
                  {{ $t("userasset.t21") }}
                </div>
                <!-- <el-select v-model="value" :placeholder="$t('admanage.t3')">
                  <el-option
                    v-for="item in options"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select> -->
              </div>
            </div>
          </div>
        </div>

        <div class="three_row_inputs">
          <div class="select_item">
            <div class="first">{{ $t("userasset.t12") }}</div>
            <div class="second">
              <el-select
                v-model="params.coin"
                @change="tabTradeCoin()"
                :placeholder="$t('userasset.t24')"
              >
                <el-option
                  v-for="item in allFiatBalance"
                  :key="item.coinName"
                  :label="item.coinName"
                  :value="item.coinName"
                >
                </el-option>
              </el-select>
            </div>
          </div>
          <div class="select_item">
            <div class="first flex">
              {{ $t("userasset.t25") }}
              <div class="right">
                {{ $t("userasset.t13") }} {{ curTradeCoinItem.balance }}
                {{ curTradeCoinItem.coinName }}
              </div>
            </div>
            <div class="second">
              <div
                class="border_input"
                :class="{ red: checkForm && !params.num }"
              >
                <input
                  type="text"
                  v-model.trim="params.num"
                  @input="inputNum()"
                />
                <div class="all_btn" @click.stop="allTrade()">
                  {{ $t("userasset.t26") }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="aabtn">
          <div class="three_btn" @click.stop="transferFunc()">
            {{ $t("userasset.t27") }}
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import myUtils from "@/lib/utils/myutils.js";
export default {
  // props: {
  //   curTradeCoin: {
  //     type: [Number, String],
  //     default: "",
  //   },
  // },
  data() {
    return {
      isShowOptionPop: false,
      popTitle: this.$t("userasset.t28"),
      allFiatBalance: [], //法币列表余额
      allCoinBalance: [],

      curTradeCoinItem: {}, //当前划转币种
      checkForm: false,
      //划转参数
      params: {
        coin: "",
        direction: "bb_fb",
        num: ""
      }
    };
  },
  watch: {
    isShowOptionPop(value) {
      if (!value) {
        this.checkForm = false;
        this.params.direction = "bb_fb";
        this.params.num = "";
      }
    }
  },
  created() {
    //获取法币资产
    this.getFiatList();
    this.getAssetList();
  },
  methods: {
    showPop(value) {
      console.log("value", value);
      // this.allFiatBalance.forEach((ele) => {
      //   if (ele.coinName == value) {
      //     // this.curTradeCoinItem = ele;
      //     // console.log("this.curTradeCoinItem", this.curTradeCoinItem);
      //     this.params.coin = ele.coinName;
      //   }
      // });

      this.allCoinBalance.forEach(ele => {
        if (ele.coinName == value) {
          this.params.coin = value;
          this.curTradeCoinItem = ele;
        }
      });

      this.isShowOptionPop = true;
    },
    // 划转方式切换
    tabTradeType() {
      if (this.params.direction == "bb_fb") {
        this.params.direction = "fb_bb";
        this.allFiatBalance.forEach(ele => {
          if (ele.coinName == this.params.coin) {
            this.curTradeCoinItem = ele;
          }
        });
      } else {
        this.params.direction = "bb_fb";
        this.allCoinBalance.forEach(ele => {
          if (ele.coinName == this.params.coin) {
            this.curTradeCoinItem = ele;
          }
        });
      }
      this.params.num = "";
    },
    //全部划转
    allTrade() {
      this.params.num = this.curTradeCoinItem.balance;
    },
    // 切换划转币种
    tabTradeCoin() {
      this.allFiatBalance.forEach(ele => {
        if (ele.coinName == this.params.coin) {
          this.curTradeCoinItem = ele;
        }
      });
      this.params.num = "";
    },
    // 所有资产列表
    getAssetList() {
      var that = this;
      var sendParams = {};
      //   if (this.keywords) {
      //     sendParams.keywords = this.keywords;
      //   }
      sendParams.type = 0;
      sendParams.hideSmall = this.isHiddenAsset ? 1 : 0;
      that.$Server.post("/ucenter/web/asset/query", sendParams).then(res => {
        if (res.data.code == 0) {
          var resData = res && res.data && res.data.data ? res.data.data : [];

          that.allCoinBalance = resData;
          that.curTradeCoinItem = that.allCoinBalance[0];
          that.params.coin = that.allCoinBalance[0].coinName;
        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    // 法币资产列表
    getFiatList() {
      var that = this;
      var sendParams = {};
      sendParams.type = 1;
      sendParams.hideSmall = 0;
      that.$Server.post("/ucenter/web/asset/query", sendParams).then(res => {
        if (res.data.code == 0) {
          var resData = res && res.data && res.data.data ? res.data.data : [];

          that.allFiatBalance = resData;
          // this.curTradeCoinItem = this.allFiatBalance[0];
          // this.params.coin = this.allFiatBalance[0].coinName;
        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    // 划转数量输入
    inputNum() {
      var reg = /^(\.*)(\d+)(\.?)(\d{0,8}).*$/g;
      if (reg.test(this.params.num)) {
        //正则匹配通过，提取有效文本
        this.params.num = this.params.num.replace(reg, "$2$3$4");

        if (
          parseFloat(this.params.num) >
          parseFloat(this.curTradeCoinItem.balance)
        ) {
          this.params.num = parseFloat(this.curTradeCoinItem.balance);
        }
      } else {
        //正则匹配不通过，直接清空
        this.params.num = "";
        return;
      }
    },
    transferFunc: myUtils.throttle(async function () {
      if (this.params.direction != "bb_fb") {
        this.transferFace();
        return;
      }
      let { data } = await this.$Server.get(
        "/ucenter/web/tradingContest/participateSpotTradingCompetition"
      );
      if (data.code === 0 && data.data.spotCompete) {
        // 判断是否在交易大赛比赛期间
        this.$confirm(
          data.data.tradingContestTips,
          this.$t("charge.t37"),
          {
            confirmButtonText: this.$t("TradingCompetitionDialog.t26"),
            cancelButtonText: this.$t("express.t19"),
            center: true,
            showClose: false
          }
        )
        .then(() => {
            this.$Server.post("/ucenter/web/tradingContest/asset/spotRemoval").then(res => {
              if (res.data.code == 0) {
                this.transferFace();
              } else{
                this.$message.error(res.data.message);
              }
            });
          })
          .catch(() => { });
      } else {
        this.transferFace();
      }
    }),
    // 划转接口
    transferFace() {
      var that = this;
      if (!this.params.num) {
        this.checkForm = true;
        return;
      }

      this.params.num = Number(this.params.num);
      that.$Server
        .post("/ucenter/web/asset/transfer", this.params)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.$message.success(this.$t("userasset.t37"));
            that.isShowOptionPop = false;

            // that.getAssets();
            // that.getAssets("fiat");
            that.getFiatList();
            that.getAssetList();
            that.$emit("regetbalance");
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
<style lang="less" scoped>
.option_mask_card {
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
    padding-top: 14px;

    // 内容区
    .asset_card_block {
      width: 100%;
      background-color: #ffffff;
      .first_row {
        font-size: 12px;

        font-weight: 500;
        color: #666666;
      }

      .second_row {
        margin: 24px 0 16px;
        display: flex;
        .left_section {
          width: 72px;
          display: flex;
          flex-direction: column;
          // justify-content: center;
          align-items: center;
          .dian {
            width: 8px;
            height: 8px;
            border-radius: 50%;

            &.green {
              background: #00c27a;
            }
            &.red {
              background: #e45555;
            }
          }
          .transfer_icon {
            margin: 20px 0;
            width: 24px;
            height: 24px;
            border-radius: 50%;
            cursor: pointer;
            // background-color:var(--font-primary-color);
          }
        }
        .right_section {
          flex: 1;
          .select_item {
            margin-top: 16px;
            &:first-child {
              margin-top: 0;
            }
            .first {
              margin-bottom: 8px;
              font-size: 12px;

              font-weight: 500;
              color: #666666;
            }
            .second {
              width: 100%;
              height: 32px;
              border-radius: 6px;

              .border_input {
                padding: 0 12px;
                width: 100%;
                height: 100%;
                line-height: 32px;
                outline: none;
                border: 1px solid #f1f1f1;
                box-sizing: border-box;
                font-size: 12px;

                font-weight: 500;
                color: #999999;
                border-radius: 16px;
              }
              .el-select {
                width: 100%;
                .el-input {
                  width: 100%;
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
                    border-radius: 16px;
                  }
                  .el-select__caret {
                    line-height: 32px;
                    color: var(--font-primary-color);
                  }
                }
              }
            }
          }
        }
      }
      .three_row_inputs {
        margin-bottom: 38px;
        flex: 1;
        .select_item {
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
              &.red {
                border-color: #e45555;
              }

              border-radius: 16px;
              input {
                border-radius: 16px;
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
              .all_btn {
                cursor: pointer;
                margin: 0 16px;
                box-sizing: border-box;
                font-size: 12px;

                font-weight: 500;
                color: var(--font-primary-color);
              }
            }
            /deep/.el-select {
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
                  border-radius: 16px;
                }
                .el-select__caret {
                  line-height: 32px;
                  color: var(--font-primary-color);
                }
              }
            }
          }
        }
      }
      .aabtn{
        display: flex;
        justify-content: flex-end;
      }
      .three_btn {
        padding: 0 10px;
        width: 61px;
        height: 32px;
        line-height: 32px;
        border-radius: 16px;

        text-align: center;
        color: #ffffff;
        background: var(--background-primary-color);
        cursor: pointer;
      }
    }
  }
}
</style>
