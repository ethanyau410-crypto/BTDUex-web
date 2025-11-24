<template>
  <div>
    <Head :title="$t('bankTransfer.order.t0')" />
    <div class="maxWidth sides">
      <div class="notice" v-if="isCreat">
        <el-alert
          type="warning"
          :title="$t('bankTransfer.order.t1')"
          :closable="false"
          show-icon
        ></el-alert>
      </div>
      <div class="details">
        <div>
          <span>{{ $t("bankTransfer.order.t2") }}</span>
          {{ info.amount }} {{ info.coinFiat }}
        </div>
        <div class="tr" v-if="info.status == 1">
          <span>{{ $t("bankTransfer.order.t3") }}</span>
          {{ getCountdown }}
        </div>
        <div class="tr" v-else-if="info.status == 0">
          <span>{{ $t("bankTransfer.order.t27") }}</span>
        </div>
        <div class="tr" v-else-if="info.status == 2">
          <span>{{ $t("bankTransfer.order.t29") }}</span>
        </div>
        <div class="tr" v-else-if="info.status == 3">
          <span>{{ $t("bankTransfer.order.t30") }}</span>
        </div>
      </div>
      <div class="orderDetail">
        <div class="cell">
          <div class="title">{{ $t("bankTransfer.order.t4") }}</div>
          <div class="dl">
            <div class="dt">
              {{ $t("bankTransfer.order.t5") }}：
              <div class="copy" @mouseenter="onCopy" @click="onCopy">
                {{ info.accountName }}
              </div>
            </div>
            <div class="dt">
              {{ $t("bankTransfer.order.t6") }}：
              <div class="copy" @mouseenter="onCopy" @click="onCopy">
                {{ info.iban }}
              </div>
            </div>
            <div class="dt">
              {{ $t("bankTransfer.order.t7") }}：
              <div class="copy" @mouseenter="onCopy" @click="onCopy">
                {{ info.bic }}
              </div>
            </div>
          </div>
          <div class="notice" v-if="!isCreat && info.status == 1">
            <el-alert
              type="warning"
              :title="$t('bankTransfer.order.t8')"
              :closable="false"
              show-icon
            ></el-alert>
          </div>
        </div>
        <div class="cell">
          <div class="title">{{ $t("bankTransfer.order.t9") }}</div>
          <div class="dl">
            <div class="dt">
              {{ $t("bankTransfer.order.t10") }}：
              <div class="copy" @mouseenter="onCopy" @click="onCopy">
                {{ info.bankCountry }}
              </div>
            </div>
            <div class="dt">
              {{ $t("bankTransfer.order.t11") }}：
              <div class="copy" @mouseenter="onCopy" @click="onCopy">
                {{ info.bankName }}
              </div>
            </div>
            <div class="dt">
              {{ $t("bankTransfer.order.t12") }}：
              <div class="copy" @mouseenter="onCopy" @click="onCopy">
                {{ info.bankAddress }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="tips">{{ $t("bankTransfer.order.t13") }}</div>
      <div class="btns" v-if="info.status == 1">
        <el-popconfirm
          :title="$t('bankTransfer.order.t14')"
          @confirm="onCancel()"
        >
          <div class="btn" slot="reference">
            {{ $t("bankTransfer.order.t15") }}
          </div>
        </el-popconfirm>
        <el-popconfirm
          :title="$t('bankTransfer.order.t40')"
          @confirm="onPayment()"
        >
          <div class="btn primary" slot="reference">
            {{ $t("bankTransfer.order.t16") }}
          </div>
        </el-popconfirm>
      </div>
    </div>
  </div>
</template>

<script>
import Head from "./components/header.vue";
import Clipboard from "clipboard";

function formatSeconds2(a) {
  var hh = parseInt(a / 3600);
  if (hh < 10) hh = "0" + hh;
  var mm = parseInt((a - hh * 3600) / 60);
  if (mm < 10) mm = "0" + mm;
  var ss = parseInt((a - hh * 3600) % 60);
  if (ss < 10) ss = "0" + ss;
  var length = hh + ":" + mm + ":" + ss;
  if (a > 0) {
    return length;
  } else {
    return "00:00:00";
  }
}

var showToast = false;
var timer = null;
export default {
  components: {
    Head
  },
  data() {
    return {
      isCreat: false,
      countdown: 0,
      info: {}
    };
  },
  computed: {
    getCountdown() {
      return formatSeconds2(this.countdown);
    }
  },
  created() {
    this.isCreat = !!this.$route.query.creat;
    this.getDetails(this.$route.params.id);
  },
  methods: {
    async getDetails(id) {
      const { data } = await this.$Server.post(
        "/web/card/order/detail",
        {
          orderNo: id
        },
        {
          showErr: true
        }
      );

      this.info = data.data;
      this.countdown = data.data.countdown;

      // 0已取消1未付款2已付款3已完成4已过期
      if (data.data.status != 1) {
        return;
      }

      this.setCountDown();
    },
    setCountDown() {
      if (this.countdown == 0) {
        this.getDetails(this.info.orderNo);
        return;
      }
      this.countdown--;

      timer = setTimeout(this.setCountDown, 1000);
    },
    onCopy(e) {
      const clip = new Clipboard(e.target, {
        text() {
          return e.target.innerText;
        }
      });

      clip.on("success", () => {
        clip.destroy();

        if (showToast) return;
        showToast = true;

        this.$message.success(this.$t("bankTransfer.order.t17"));

        setTimeout(() => {
          showToast = false;
        }, 500);
      });

      clip.on("error", e => {
        clip.destroy();
      });
    },
    async onCancel() {
      const { data } = await this.$Server.post("/web/card/order/close", {
        orderNo: this.info.orderNo
      });

      if (data.code !== 0) {
        this.$alert(data.message, this.$t("bankTransfer.order.t18"), {
          confirmButtonClass: "primaryBtn"
        });
        return;
      }

      await this.$alert(
        this.$t("bankTransfer.order.t19"),
        this.$t("bankTransfer.order.t17"),
        {
          confirmButtonClass: "primaryBtn"
        }
      );
      this.getDetails(this.info.orderNo);
    },
    async onPayment() {
      await this.$Server.post(
        "/web/card/order/paid",
        {
          orderNo: this.info.orderNo
        },
        { showErr: true }
      );
      const lang = localStorage.getItem("language");
      this.$router.replace(`/${lang}/bankTransfer/orders`);
    }
  },
  beforeDestroy() {
    if (timer) clearTimeout(timer);
  }
};
</script>

<style lang="less" scoped>
.notice {
  border: 1px solid #ffd666;
  border-radius: 2px;
  margin-top: 10px;

  /deep/ .el-alert__title {
    font-size: 14px;
    color: rgba(0, 0, 0, 0.45);
  }
}

.details {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 20px;
  font-weight: bold;
  color: rgba(0, 0, 0, 0.85);
  margin-top: 24px;

  span {
    display: block;
    font-size: 14px;
    color: rgba(0, 0, 0, 0.45);
    margin-bottom: 6px;
  }

  .tr {
    text-align: right;
  }
}

.orderDetail {
  border-top: 1px solid #f4f6f8;
  margin-top: 40px;

  .cell {
    padding: 40px 0;
    border-bottom: 1px solid #f4f6f8;
  }

  .title {
    font-size: 24px;
    font-weight: bold;
    color: rgba(0, 0, 0, 0.85);
  }

  .dl {
    display: flex;
    align-items: center;
    margin-top: 24px;
  }

  .dt {
    flex: 1;
    display: flex;
    align-items: center;
    font-size: 14px;
    color: rgba(0, 0, 0, 0.85);
  }

  .copy {
    padding-right: 16px;
    background: url("~@/assets/imgsV1/icon-copy.png") right center / contain
      no-repeat;
    cursor: pointer;
  }

  .notice {
    margin-top: 16px;
  }
}

.tips {
  font-size: 14px;
  color: rgba(0, 0, 0, 0.45);
  margin-top: 16px;
}

.btns {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 40px 0 20px 0;

  .btn {
    line-height: 40px;
    min-width: 109px;
    text-align: center;
    box-sizing: border-box;
    padding: 0 34px;
    border-radius: 20px;
    background: rgba(0, 0, 0, 0.04);
    cursor: pointer;

    &.primary {
      color: #fff;
      background: var(--background-primary-color);
    }
  }
}
</style>
