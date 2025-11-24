<template>
  <div class="account-overview">
    <div class="account-banner">
      <div class="account-img">
        <img class="user" src="@/assets/Refactor/userinfo/user.svg" />
      </div>
      <div class="account-contents">
        <div class="user-info">
          {{ userInfo.nickname | filName }}
          <!-- <span class="user-status">{{$t('accountcenter.t4')}}</span> -->
          <span class="user-status success-status" v-if="keyDetailData.kyc2 == 2">{{$t('accountcenter.t5')}}</span>
          <span class="user-status" v-else>{{$t('accountcenter.t4')}}</span>
        </div>
        <div class="user-uid">
          UID: &nbsp;{{ userInfo.uid || "--" }}
          <img
            class="copy"
            @click="copyUid(userInfo.uid || '')"
            src="@/assets/Refactor/userinfo/copy.svg"
          />
        </div>
      </div>
    </div>
    <div class="amount-count">
      <div class="second">
        <div class="name">
          {{ $t("userasset.t40") }}({{ coinName }})
          <i v-if="isOpen" @click="open" class="el-icon-view"></i>
          <img v-else @click="open" class="icon-view-close" src="@/assets/userasset/biyan.svg">
        </div>
        <div class="value-all">
          <div class="value" v-show="isOpen">
            {{coinAmount | formatNumber}}
            <div class="other-value">
              ≈ {{ fiatAmount | formatFiatNumber }}
              {{ gloablCurShowFiat.name }}
            </div>
          </div>
          <div class="value" v-show="!isOpen">
            ***
          </div>

          <div class="right_btns">
            <div class="li active"  @click.stop="toRouter('buyOther')">
              {{ $t("head.nav.maibi") }}
            </div>
            <!-- <div class="li" @click.stop="toRouter('/charge2/charge2')"> -->
            <div class="li" @click.stop="toRouter('charge2')">
              {{ $t("head.nav.chongzhi") }}
            </div>
            <!-- <div class="li" @click.stop="toRouter('/charge2/withdrawal2')"> -->
            <div class="li" @click.stop="toRouter('withdrawal2')">
              {{ $t("finance.t10") }}
            </div>
            <div class="li" @click.stop="triggerTransfer">
              <Transfer ref="transferComponent" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="list">
      <div class="list-header">{{ $t("future.zhanghuzonglan") }}</div>
      <div class="list-conents">
        <div class="lint-item">
          <div class="line-head">{{ $t("userasset.t21") }}</div>
          <div class="line-amount">
            {{ listAmount1 }} &nbsp;USDT ≈&nbsp;
            <span class="value-eq">
              {{ listAmount1Fiat | formatFiatNumber }}
              {{ gloablCurShowFiat.name }}
            </span>
          </div>
        </div>
        <div class="lint-item item-bg">
          <div class="line-head">{{ $t("userasset.t22") }}</div>
          <div class="line-amount">
            {{ listAmount2 }} &nbsp;USDT ≈&nbsp;
            <span class="value-eq">
              {{ listAmount2Fiat | formatFiatNumber }}
              {{ gloablCurShowFiat.name }}
            </span>
          </div>
        </div>
        <div class="lint-item">
          <div class="line-head">{{ $t("userasset.t35") }}</div>
          <div class="line-amount">{{ assetsDataFutures }} &nbsp;USDT</div>
        </div>
        <div class="lint-item" v-if="financeAccountVisible">
          <div class="line-head">{{ $t("pageContent.aiCopyAccount") }}</div>
          <div class="line-amount">{{ curTabAssets.amountTotalUsdt | formatNumber }}&nbsp;USDT</div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import myUtils from "@/lib/utils/myutils.js";
import Transfer from "@/page/userasset/v2/components/transfer.vue";
import { mapGetters } from "vuex";
export default {
  components: { Transfer },
  data() {
    return {
      isOpen:true,
      coinAmount: 0,
      fiatAmount: 0,
      listAmount1: 0,
      listAmount1Fiat: 0,
      listAmount2: 0,
      listAmount2Fiat: 0,
      assetsDataFutures: 0,
      coinName: "USDT",
      isLoading: false,
      curTabAssets: {
        amountTotalUsdt: 0,
        profitYesterday: 0,
        profitTotal30: 0
      },
      keyDetailData: {}
    };
  },
  computed: {
    ...mapGetters(["userInfo", "financeAccountVisible"])
  },
  created() {
    this.getAssets();
    this.getTabAssets("coin", res => {
      this.listAmount1 = (Number(res.coinAmount) || 0).toFixed(2);
      this.listAmount1Fiat = (Number(res.fiatAmount) || 0).toFixed(2);
    }); //钱包
    this.getTabAssets("fiat", res => {
      this.listAmount2 = (Number(res.coinAmount) || 0).toFixed(2);
      this.listAmount2Fiat = (Number(res.fiatAmount) || 0).toFixed(2);
    }); //法币
    this.getAssetInfo(); //合约
    this.financialHoldTotalFn(); //理财资产
    this.keyDetail(); //key详情
  },
  methods: {
    async copyUid(value) {
      try {
        const copyMsg = await myUtils.h5Copy(value);
        this.$message({
          type: copyMsg == 1 ? "success" : "error",
          message: copyMsg == 1 ? this.$t("orderdetail.t70") : this.$t("orderdetail.t71")
        });
      } catch (error) {
        this.$message({
          type: "error",
          message: this.$t("orderdetail.t71")
        })
      }
    },
    open(){
      this.isOpen = !this.isOpen
    },
    toRouter(url) {
      this.$router.push({ name: url });
    },
    getAssets() {
      // 获取总资产
      var that = this;
      var sendParams = {};
      sendParams.fiat = this.gloablCurShowFiat.name.toUpperCase();
      sendParams.coin = "USDT";
      that.$Server.post("/ucenter/web/asset/balance", sendParams).then(res => {
        if (res.data.code == 0) {
          console.log("获取到了:", res);
          const resData = res && res.data && res.data.data ? res.data.data : {};
          this.coinAmount = (Number(resData.balance) || 0).toFixed(2);
          this.coinName = resData.coinName;
          this.fiatAmount = (Number(resData.fiatBalance) || 0).toFixed(2);
        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    async getAssetInfo() {
      let { data } = await this.$Server.post("/uswap/api/assets");
      this.$store.commit("user/saveAssetsAll", data.data);
      this.assetsDataFutures = (Number(data.data.totalAsset) || 0).toFixed(2);
    },
     // 获取理财资产列表
     financialHoldTotalFn() {
      this.isLoading = true;
      var that = this;
      that.$Server
        .post("/ucenter/web/financial/financialHoldTotal")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            that.curTabAssets = {
              ...resData,
              amountTotalUsdt: (Number(resData.amountTotalUsdt) || 0).toFixed(2)
            };
          } else {
            that.$message.error(res.data.message);
          }
        })
        .finally(() => {
          this.isLoading = false;
        });
    },
    getTabAssets(value, callback) {
      var that = this;
      var sendParams = {};

      if (value == "coin") {
        sendParams.type = 0;
        sendParams.coin = "USDT";
      } else if (value == "fiat") {
        sendParams.coin = "USDT";
        sendParams.type = 1;
      } else if (value == "futures") {
        sendParams.coin = "USDT";
        sendParams.type = 4;
      } else {
        sendParams.coin = "USDT";
        sendParams.type = 2;
      }
      sendParams.fiat = this.gloablCurShowFiat.name.toUpperCase();

      that.$Server.post("/ucenter/web/asset/convert", sendParams).then(res => {
        if (res.data.code == 0) {
          let resData = res && res.data && res.data.data ? res.data.data : {};
          callback(resData);
        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    triggerTransfer() {
       this.$refs.transferComponent.triggerTransfer();
    },
    keyDetail() {
      this.$Server.post("/ucenter/web/member/kyc/detail").then(res => {
        if (res.data.code == 0) {
          this.keyDetailData = res.data.data;
          console.log(this.keyDetailData,'this.keyDetailData---');
        }
      });
    }
  }
};
</script>

<style scoped lang="less">
.account-overview {
  margin-top: 20px;
  .icon-view-close{
    margin: 6px 0 0 10px;
  }
  .account-banner {
    height: 84px;
    background: var(--background-input-gray);
    border-radius: 8px;
    display: flex;
    .account-img {
      width: 84px;
      height: 84px;
      text-align: center;
      padding: 14px;
      .user {
        width: 56px;
        height: 56px;
      }
    }
    .account-contents {
      height: 84px;
      margin-top: 24px;
      .user-info {
        height: 19px;
        
        font-size: 16px;
        color: var(--font-white);
        line-height: 19px;
        
        font-style: normal;
        font-weight: 500;
        .user-status {
          width: 36px;
          height: 16px;
          font-family: PingFangSC, PingFang SC;
          font-weight: 500;
          font-size: 12px;
          color: var(--security-level-2);
          line-height: 16px;
          border-radius: 4px;
          font-style: normal;
          border: 1px solid var(--security-level-2);
          padding: 0 5px;
        }
        .success-status{
          color: var(--font-primary-color);
          border: 1px solid var(--font-primary-color);
        }
      }
      .user-uid {
        height: 17px;
        margin-top: 5px;
        
        font-size: 14px;
        color: var(--font-hint);
        line-height: 17px;
        
        font-style: normal;
        display: inline-flex;
        align-items: center;
        .copy {
          width: 12px;
          height: 10px;
          margin-left: 5px;
        }
        .copy:hover {
          cursor: pointer;
        }
      }
    }
  }
  .amount-count {
    margin-top: 20px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--border-color);
    .second {
      .name {
        
        font-size: 14px;
        color: var(--font-hint);
        line-height: 17px;
        
        font-style: normal;

        i {
          margin-left: 10px;
        }
      }

      .value-all {
        display: flex;
        width: 100%;
        justify-content: space-between;
        .value {
          
          font-size: 24px;
          color: var(--font-white);
          line-height: 29px;
          
          font-style: normal;
          margin-top: 10px;
          font-weight: 500;
          width: 300px;
          .other-value {
            
            font-size: 16px;
            color: var(--font-hint);
            line-height: 19px;
            
            font-style: normal;
            margin-top: 6px;
          }
        }
        .right_btns {
          display: flex;
          align-items: center;
          .li {
            margin-left: 15px;
            background: var(--background-meun-bg);
            font-size: 14px;
            
            word-break: break-word;
            white-space: nowrap;
            font-weight: normal;
            color: var(--font-content);
            line-height: 22px;
            cursor: pointer;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 0 16px;
            height: 32px;
            border-radius: 4px;
            &.active {
              background-color: var(--background-primary-color);
              color: var(--font-black);
            }
            &:hover {
              opacity: 0.85;
              color: var(--font-black);
              background-color: var(--background-primary-color);

            }
            &.grey {
              background-color: var(--button-grey-bg);
            }
          }
        }
      }
    }
  }
  .list {
    padding: 20px 0;
    
    .list-header {
      height: 24px;
      font-size: 20px;
      color: var(--font-white);
      line-height: 24px;
      
      font-style: normal;
      font-weight: 500;
    }
    .list-conents {
      padding: 15px 0;
      .lint-item {
        height: 19px;
        font-size: 16px !important;
        font-weight: 500;
        color: var(--font-secondary-gray);
        line-height: 19px;
        border-radius: 8px;
        font-style: normal;
        padding: 30px 20px;
        > div {
          display: inline-flex;
        }
        .line-amount {
          height: 19px;
          color: var(--font-secondary-gray);
          line-height: 19px;
          text-align: right;
          font-style: normal;
          float: right;
          font-weight: 500;
        }
        &:hover {
          background-color: var(--button-info-bg);
          .line-amount {
            color: var(--text-primary-color);
          }
        }
      }
    }
  }
}
.fa-style{
  .account-overview .amount-count .second .value-all .right_btns .li{
    margin-right: 15px;
    margin-left: 0;
  }
  .account-overview .list .list-conents .lint-item .line-amount{
    float: left;
  }
  .account-overview .account-banner .account-contents .user-uid .copy{
    margin-left: 0;
    margin-right: 5px;
  }
}
</style>
