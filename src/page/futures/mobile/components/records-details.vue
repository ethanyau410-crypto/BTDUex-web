<template>
  <div
    class="tradeDetail"
    :class="{ 'fa-style': $store.state.app.language === 'fa' }"
  >
    <headerVue />
    <div class="card-view-head bm bm-pj">
      <div class="bm bm-ac">
        {{ baseInfoData.symbol }} 永续
        <div
          :class="
            baseInfoData.side == 'LONG'
              ? 'card-side  up'
              : baseInfoData.compactType == 'BUY'
              ? 'card-side  up'
              : 'card-side down'
          "
        >
          <font v-if="orderListType == 2 || orderListType == 3">
            {{
              baseInfoData.close == "0" && baseInfoData.compactType == "BUY"
                ? $t("future.开多")
                : baseInfoData.close == "1" && baseInfoData.compactType == "BUY"
                ? $t("future.平空")
                : baseInfoData.close == "0" &&
                  baseInfoData.compactType == "SELL"
                ? $t("future.开空")
                : baseInfoData.close == "1" &&
                  baseInfoData.compactType == "SELL"
                ? $t("future.平多")
                : ""
            }}
          </font>
          <font v-else-if="orderListType == 4">
            {{ initMarket(baseInfoData) }}
          </font>
          <font v-else>{{
            baseInfoData.side == "LONG"
              ? $t("future.多")
              : baseInfoData.compactType == "BUY"
              ? $t("future.多")
              : $t("future.空")
          }}</font>
        </div>
      </div>
      <div
        class="head-right bm bm-ac"
        :class="
          baseInfoData.status == 2 || baseInfoData.status == 3
            ? 'up'
            : baseInfoData.status == 4
            ? 'down'
            : ''
        "
      >
        {{ statusFormat(baseInfoData.status) }}
      </div>
    </div>
    <div class="order">
      <div class="order-number bm bm-ac">
        <div class="label">订单号：</div>
        <div class="value">{{ baseInfoData.orderNo }}</div>
        <div class="copy" @click="copy(baseInfoData.orderNo)"></div>
      </div>
      <div class="order-info bm w100">
        <div class="order-row">
          <div class="value">{{ baseInfoData.avgPrice }}</div>
          <div class="label">成交价(USDT)</div>
        </div>
        <div class="order-row ">
          <div class="value">{{ baseInfoData.filledNums }}</div>
          <div class="label">成交量(USDT)</div>
        </div>
        <div class="order-row bm bm-ver bm-ae">
          <div class="value">{{ baseInfoData.fee }}</div>
          <div class="label">手续费(USDT)</div>
        </div>
      </div>
    </div>
    <div class="card-view-style" v-for="item in infoData" :key="item.id">
      <div class="card-view">
        <span>{{ $t("spot.成交时间") }}</span>
        <b>{{ Number(item.time) | ts }}</b>
      </div>
      <div class="card-view">
        <span>{{ $t("spot.成交价格") }}</span>
        <b>{{ item.price }}</b>
      </div>
      <div class="card-view">
        <span>{{ $t("spot.成交量") }}</span>
        <b>{{ item.amount }}</b>
      </div>
      <div class="card-view">
        <span>{{ $t("spot.类型") }}</span>
        <b>{{ item.type }}</b>
      </div>
      <div class="card-view">
        <span>{{ $t("spot.手续费") }}</span>
        <b>{{ item.fee }}</b>
      </div>
    </div>
    <vue-element-loading
      :active="loading"
      spinner="bar-fade-scale"
      color="#07F0FF"
      size="32"
      :is-full-screen="false"
    />
  </div>
</template>

<script>
import { timestampToTimeByFormat } from "@/lib/utils/date.js";
import headerVue from "@/components/header.vue";
import VueElementLoading from "vue-element-loading";
import myutils from "@/lib/utils/myutils.js";
export default {
  data() {
    return {
      infoData: [],
      loading: false,
      orderListType: "3",
      statusType: [
        { label: this.$t("future.全部"), id: 0 },
        { label: this.$t("future.委托中"), id: 1 },
        { label: this.$t("future.部分成交"), id: 2 },
        { label: this.$t("future.完全成交"), id: 3 },
        { label: this.$t("future.已撤单"), id: 4 }
      ]
    };
  },
  components: {
    VueElementLoading,
    headerVue
  },
  created() {
    let params = {
      orderNo: this.$route.query.orderNo
    };
    this.getOutCoin(params);
  },
  computed: {
    baseInfoData() {
      if (this.$route.query.item) {
        return JSON.parse(this.$route.query.item);
      }
      return {};
    }
  },
  filters: {
    ts: function(num) {
      return timestampToTimeByFormat(num, "yyyy-MM-dd hh:mm:ss");
    }
  },
  methods: {
    getOutCoin(params) {
      this.loading = true;
      this.$Server
        .post(`/uswap/api/orderFillDetail?orderNo=${this.$route.query.orderNo}`)
        .then(res => {
          if (res.data.code == 200) {
            this.infoData = res.data.data || [];
          } else {
            this.$message.error(res.data.message);
          }
          this.loading = false;
        })
        .catch(err => {
          // this.$message.error(this.$t("http.t1"));
          this.loading = false;
        });
    },
    statusFormat(status) {
      status = Number(status);
      let data = this.statusType.find(v => status === v.id);
      if (data) {
        return data.label;
      }
      return "";
    },
    // 复制
    copy(value) {
      const copyMsg = myutils.h5Copy(value);
      this.$message({
        type: copyMsg == 1 ? "success" : "error",
        message:
          copyMsg == 1 ? this.$t("orderdetail.t70") : this.$t("orderdetail.t71")
      });
    }
  }
};
</script>

<style lang="less" scoped>
.tradeDetail {
  min-height: 50vh;
  padding-top: 1.28rem;
  background-color: #fff;
  .card-side {
    font-size: 0.32rem;
    margin-left: 0.1067rem;
  }
  .head-right {
    font-size: 0.32rem;
    font-weight: 500;
  }
  .up {
    color: #2eaf70;
  }
  .down {
    color: #e34949;
  }
}
.order {
  font-size: 0.32rem;
  color: #04091a;
  line-height: 0.4267rem;
  padding: 0 0.4rem;
  border-bottom: 0.0267rem solid #e7e9f2;
  .copy {
    width: 0.32rem;
    height: 0.32rem;
    background: url(~@/assets/mobile/copy.png);
    background-size: 100% 100%;
    margin-left: 0.1067rem;
  }
  .order-info {
    margin: 0.4267rem 0;
    .order-row {
      flex: 0 0 33.3%;
      .value {
        font-family: IBMPlexSans, IBMPlexSans;
        font-size: 0.4267rem;
        color: #04091a;
        line-height: 0.5333rem;
      }
      .label {
        margin-top: 0.1067rem;
        font-weight: 400;
        font-size: 0.32rem;
        color: #8d93a6;
        line-height: 0.4267rem;
      }
    }
  }
}
.card-view-head {
  font-size: 0.4267rem;
  font-weight: 500;
  padding: 0 0.4rem;
  padding-top: 0.4rem;
  margin-bottom: 0.32rem;
}
.card-view-style {
  padding: 0.4267rem 0.4rem 0.5333rem 0.4rem;
  font-size: 0.32rem;
  border-bottom: 0.0267rem solid #e7e9f2;
}
.card-view {
  display: flex;
  justify-content: space-between;
  align-items: center;
  line-height: 0.64rem;
  height: 0.64rem;
  span {
    color: #8d93a6;
  }
  b {
    font-weight: 500;
    color: #04091a;
  }
}
.fa-style.tradeDetail {
  .card-side {
    margin: 0 0.1067rem 0 0;
  }
  .order {
    .copy {
      margin: 0 0.1067rem 0 0;
    }
  }
}
</style>
