<template>
  <div>
    <Head :title="$t('bankTransfer.t0')">
      <div class="menus">
        <router-link :to="`/${$i18n.locale}/bankTransfer/orders`">{{ $t('bankTransfer.t22') }}</router-link>
        <!-- <router-link to="/businessmanage">{{ $t('bankTransfer.t1') }}</router-link> -->
        <!-- <router-link to="/admanage">{{ $t('bankTransfer.t2') }}</router-link> -->
      </div>
    </Head>
    <div class="maxWidth sides">
      <div class="formCard">
        <div class="cell">
          <div class="lb">{{ $t("bankTransfer.t3") }}</div>
          <div class="txtField">
            <input
              :placeholder="`${goldMinLimit}~${goldMaxLimit}`"
              v-model="fiatValue"
              :max="goldMaxLimit"
              :min="goldMinLimit"
              @input="$event => onChange($event, 'fiatValue', 'change')"
              @blur="$event => onChange($event, 'fiatValue', 'blur')"
              oninput="value=value.replace(/[^\d]/g,'')"
            />
            <div class="suf" @click="fiatVisible = !fiatVisible">
              <img :src="checkFiat.icon" />
              <span>{{ checkFiat.name }}</span>
            </div>
            <Select
              :visible.sync="fiatVisible"
              @change="onFiatChange"
              :list="fiats"
              :fielProps="{ value: 'name', label: 'name' }"
              :styles="styles"
            />
          </div>
        </div>
        <div class="cell">
          <div class="lb">
            <span>{{ $t("bankTransfer.t4") }} ≈</span>
            <span
              >{{ $t("bankTransfer.t5") }} {{ timeDown }}
              {{ $t("bankTransfer.t6") }}</span
            >
          </div>
          <div class="txtField">
            <input
              disabled
              v-model="coinValue"
              @input="$event => onChange($event, 'coinValue', 'change')"
              @blur="$event => onChange($event, 'coinValue', 'blur')"
            />
            <div class="suf" @click="coinVisible = !coinVisible">
              <img :src="checkCoin.icon" />
              <span>{{ checkCoin.coinUnit }}</span>
            </div>
            <Select
              :visible.sync="coinVisible"
              @change="onCoinChange"
              :list="coins"
              :fielProps="{ value: 'coinUnit', label: 'coinUnit' }"
              :styles="styles"
            />
          </div>
          <div class="tps">
            {{ $t("bankTransfer.t19")
            }}<span
              >1{{ checkCoin.coinUnit }}≈{{ rateFixed
              }}{{ checkFiat.name }}</span
            >
          </div>
        </div>
        <div class="cell">
          <div class="lb">{{ $t("bankTransfer.t7") }}</div>
          <div class="idCard">
            <img src="@/assets/imgsV1/icon-card-sepa.png" />
            <span>{{ $t("bankTransfer.t8") }}</span>
          </div>
        </div>
        <div class="btn" :class="{ disabled: getDisabled }" @click="onBuy()">
          {{ $t("bankTransfer.t9") }}
        </div>
      </div>
    </div>

    <Dialog v-model="visible" v-if="visible">
      <template #header>{{
        isAuth.email && isAuth.kyc
          ? $t("bankTransfer.t10")
          : $t("bankTransfer.t11")
      }}</template>
      <template #content>
        <template v-if="isAuth.email && isAuth.kyc"
          >{{ $t("bankTransfer.t12") }}？</template
        >
        <template v-else>
          <div class="section">
            <img src="@/assets/imgsV1/icon-video.png" />
            <div>{{ $t("bankTransfer.t13") }}</div>
            <router-link to="/account/information" v-if="!isAuth.kyc">{{
              $t("bankTransfer.t14")
            }}</router-link>
          </div>
          <div class="section">
            <img src="@/assets/imgsV1/icon-email.png" />
            <div>{{ $t("bankTransfer.t15") }}</div>
            <router-link to="/account/center" v-if="!isAuth.email">{{
              $t("bankTransfer.t16")
            }}</router-link>
          </div>
        </template>
      </template>
      <template #footer v-if="isAuth.email && isAuth.kyc">
        <div class="foot">
          <div class="btn" @click="visible = false">
            {{ $t("bankTransfer.t17") }}
          </div>
          <div class="btn submit" @click="onBuyNow()">
            {{ $t("bankTransfer.t18") }}
          </div>
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script>
import Head from "./components/header";
import Dialog from "@/components/dialog";
import Select from "@/components/selectSearch";

var timer = null;

export default {
  components: {
    Head,
    Dialog,
    Select
  },
  data() {
    return {
      visible: false,
      coinVisible: false,
      coins: [],
      checkCoin: {},
      fiatVisible: false,
      fiats: [],
      checkFiat: {},
      rate: "",
      timeDown: 30,
      coinValue: "",
      fiatValue: "",
      goldMinLimit: 100,
      goldMaxLimit: 5000,
      isAuth: {
        email: false,
        kyc: false
      },
      styles: {
        position: "absolute",
        left: 0,
        top: "64px",
        right: 0,
        zIndex: 1
      }
    };
  },
  computed: {
    rateFixed() {
      if (!this.rate) return 0;
      return Number(this.rate).toFixed(2);
    },
    getDisabled() {
      return !this.coinValue || !this.fiatValue;
    }
  },
  async created() {
    await this.getCoins(), this.getRate();
    // this.isCheck();
  },
  methods: {
    isCheck() {
      this.$Server.post("/ucenter/web/card/order/pre-check");
    },
    async getCoins() {
      // const { data } = await this.$Server.get("/ucenter/web/car/coin", {
      //   showErr: true
      // });
      const { data } = await this.$Server.post("/web/card/trade/queue/V2", {
        channelType: "PaytendBigAccount"
      });
      const { coinList = [], fiatList = [] } = data.data;

      this.coins = coinList;
      this.checkCoin = coinList[0];

      this.fiats = fiatList;
      this.checkFiat = fiatList[0];
      this.getNum();
    },
    onCoinChange($event) {
      this.coinVisible = false;
      if ($event.id === this.checkCoin.coinUnit) return;

      this.checkCoin = $event;
      this.getRate();
      this.getNum();
    },
    onFiatChange($event) {
      this.fiatVisible = false;
      if ($event.id === this.checkFiat.name) return;

      this.checkFiat = $event;
      this.getRate();
      this.getNum();
    },
    async getNum(){
      const coinName = this.checkCoin.coinUnit;
      const fiatName = this.checkFiat.name;
      const { data } = await this.$Server.post("/uc/card/trade/queue", {
        coin: coinName,
        fiat: fiatName,
        channelType: "PaytendBigAccount"
      });
      
      if (data.data) {
        this.goldMinLimit = data.data.goldMinLimit || 100;
        this.goldMaxLimit = data.data.goldMaxLimit || 5000;
      }
    },
    async getRate(s) {
      const coinName = this.checkCoin.coinUnit;
      const fiatName = this.checkFiat.name;
      const { data } = await this.$Server.post("/web/card/trade/queue/rate", {
        coin: coinName,
        fiat: fiatName
      });

      this.rate = data.data;
      this.timeDown = 30;

      if (this.fiatValue) {
        this.coinValue = Number(this.fiatValue * (1 / this.rate)).toFixed(2);
      }

      if (timer) {
        clearTimeout(timer);
        timer = null;
      }

      this.setTimeDown();
    },
    setTimeDown() {
      if (this.timeDown == 0) {
        timer = null;
        this.getRate();
        return;
      }

      this.timeDown--;

      timer = setTimeout(this.setTimeDown, 1000);
    },
    onChange($event, key, type) {
      const value = $event.target.value.trim();

      if (type == "blur") {
        let num = Number(value);
        if (num < this.goldMinLimit) {
          num = this.goldMinLimit;
          this.$message.warning(this.$t("bankTransfer.t20") + this.goldMinLimit);
        } else if (num > this.goldMaxLimit) {
          num = this.goldMaxLimit;
          this.$message.warning(this.$t("bankTransfer.t21") + this.goldMaxLimit);
        }
        this[key] = num;
      } else if (isNaN(value)) {
        return;
      }

      if (key == "fiatValue") {
        this.coinValue = Number(this.fiatValue * (1 / this.rate)).toFixed(2);
      } else {
        this.fiatValue = Number(this.coinValue * (1 / this.rate)).toFixed(2);
      }
    },
    async onBuy() {
      if (this.getDisabled) return;

      const coinName = this.checkCoin.coinUnit;
      const fiatName = this.checkFiat.name;
      const predictAmount = this.coinValue;
      const amount = this.fiatValue;
      const { data } = await this.$Server.post(
        "/web/PaytendBigAccount/createOrder",
        {
          coin: coinName,
          fiat: fiatName,
          predictAmount: predictAmount,
          amount: amount
        },
        { showErr: true }
      );
      console.log(
        "跳转路径：",
        `/bankTransfer/orderDetail/${data.data}?creat=1`
      );
      const lang = localStorage.getItem("language");
      this.$router.push(
        `/${lang}/bankTransfer/orderDetail/${data.data}?creat=1`
      );

      // this.isAuth = {
      //   email: data.data.email,
      //   kyc: data.data.kyc
      // };
      // this.visible = true;
    },
    async onBuyNow() {
      const coinName = this.checkCoin.coinUnit;
      const fiatName = this.checkFiat.name;

      const { data } = await this.$Server.post(
        "/ucenter/web/card/order/buy",
        {
          coin: coinName,
          fiat: fiatName,
          amount: Number(this.coinValue)
        },
        { showErr: true }
      );

      this.$router.push(`/bankTransfer/orderDetail/${data.data}?creat=1`);
    }
  },
  beforeDestroy() {
    if (timer) clearTimeout(timer);
  }
};
</script>

<style lang="less" scoped>
.menus {
  display: flex;
  align-items: center;
  font-size: 14px;
  gap: 48px;

  a {
    color: var(--font-subtitle);
  }
}

.formCard {
  width: 526px;
  border-radius: 8px;
  border: 1px solid var(--border-tag-gray);
  background: var(--background-pure-white);
  box-sizing: border-box;
  padding: 40px 48px 48px 48px;
  margin: 40px auto;

  .cell {
    margin-bottom: 24px;
  }

  .lb {
    font-size: 14px;
    color: var(--text-primary-color);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .txtField {
    display: flex;
    gap: 5px;
    height: 64px;
    box-sizing: border-box;
    padding: 10px;
    border: 1px solid var(--border-tag-gray);
    border-radius: 32px;
    margin-top: 10px;
    position: relative;
    background-color: var(--background-input-gray);

    input {
      width: 100%;
      border: none;
      font-size: 16px;
      color: var(--text-primary-color);
      background: transparent;
    }

    .suf {
      display: flex;
      gap: 4px;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      min-width: 94px;
      height: 100%;
      padding: 0 10px;
      box-sizing: border-box;
      font-size: 14px;
      color: var(--text-primary-color);
      border-radius: 24px;
      background: var(--background-select-bg);
      cursor: pointer;

      img {
        width: 16px;
        height: 16px;
      }

      span {
        display: flex;
        align-items: center;
        gap: 6px;

        &::after {
          content: "";
          display: block;
          width: 0;
          height: 0;
          border-style: solid;
          border-width: 5px 5px 0 5px;
          border-color: var(--text-primary-color) transparent transparent transparent;
        }
      }
    }
  }

  .tps {
    font-size: 12px;
    color: var(--text-primary-color);
    margin-top: 10px;
  }

  .idCard {
    height: 60px;
    display: flex;
    gap: 10px;
    align-items: center;
    font-size: 14px;
    color: var(--text-primary-color);
    border-radius: 8px;
    padding: 0 10px;
    margin-top: 10px;
    border: 1px solid var(--border-tag-gray);
    background-color: var(--background-input-gray);

    img {
      height: 20px;
      background: #d8d8d8;
    }
  }

  .btn {
    line-height: 44px;
    text-align: center;
    font-size: 14px;
    color: #fff;
    background: var(--background-primary-color);
    border-radius: 22px;
    cursor: pointer;
    margin-top: 40px;

    &.disabled {
      background: #ccc;
      cursor: no-drop;
    }
  }
}

.section {
  height: 64px;
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 0 8px;
  border-bottom: 1px solid #f4f6f8;

  &:hover {
    background: rgba(0, 0, 0, 0.02);
  }

  img {
    width: 24px;
    height: 24px;
  }

  div {
    flex: 1;
    font-size: 20px;
    color: rgba(0, 0, 0, 0.85);
  }

  a {
    font-size: 14px;
    color: var(--font-primary-color);
  }
}

.foot {
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  padding: 0 16px;

  .btn {
    height: 32px;
    line-height: 31px;
    font-size: 14px;
    color: rgba(0, 0, 0, 0.85);
    padding: 0 21px;
    border-radius: 16px;
    background: rgba(0, 0, 0, 0.04);
    cursor: pointer;

    &.submit {
      color: #fff;
      background: var(--background-primary-color);
    }
  }
}
</style>
