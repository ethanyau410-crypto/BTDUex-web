<template>
  <div class="order-status-page">
    <div class="content-card">
      <img
        class="status-ok"
        src="@/assets/imgs/cardBuyCoins/status_ok2.png"
        alt=""
        v-if="orderData.status == 2||orderData.status == 3"
      />
      <img
        class="status-ok"
        src="@/assets/imgs/cardBuyCoins/status_wait.png"
        alt=""
        v-else-if="orderData.status == 5"
      />
      <img
        class="status-ok"
        src="@/assets/imgs/cardBuyCoins/status_error.png"
        alt=""
        v-else
      />
      <div class="msg-tit">{{orderData.status | formatstatus}}</div>
      <div class="msg-btn"><router-link to="/cardBuyCoins/buyCoins">返回</router-link></div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      typeStatic: 1,
      orderData:{
        amount: "",
        coinAmount: "",
        coinFiat: "",
        coinUnit: "",
        createTime: "",
        iban: "",
        status: 5 //"状态：0已取消1未付款2已付款3已完成4已过期,mv支付才有的：5支付处理中,6已退款 7支付失败"
      }
    }
  },
  created() {
    // this.typeStatic = this.$route.query.type;
    this.getOrderDetail();
    if( this.$route.query.payUrl){
      let routeData = this.$route.query.payUrl;
      window.location.href = routeData
    }
  },
  filters: {
    formatstatus(val){
      switch (val) {
        case 0:
          return this.$t("cardBuyCoins.t24");
        case 1:
          return '未付款';
        case 2:
          return 'Payment successful. You will receive the assetin a few seconds.';
        case 3:
          return 'Payment successful. You will receive the assetin a few seconds.';
        case 4:
          return '已过期';
        case 5:
          return 'Processing payment.Once your fund is received, BTDUex will release the asset to your account immediately.';
        case 6:
          return '已退款';
        default:
        return '支付失败';
      }

    }
  },
  methods: {
    async getOrderDetail(){
      if(this.$route.query.billNo =='') {
        this.$router.push('/cardbuycoins/buyCoins')
        return false;
      }
      let params={
        billNo : this.$route.query.billNo
      }
      const { data } = await this.$Server.post('/ucenter/web/pay/tend/detail', params, { showErr: true });
      this.orderData = data.data;
      if(!data.data.status){
        //没有状态强制跳转至购买页
        this.$router.push('/cardbuycoins/buyCoins')
      }
    }
  }
};
</script>
<style lang="less" scoped>
.order-status-page {
  width: 100%;
  padding: 12px 10px;
  box-sizing: border-box;
  min-height: 100vh;
  .content-card {
    margin: auto;
    width: 500px;
    background-color: #fff;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 89px;
    margin-bottom: 316px;
    text-align: center;
    .status-ok {
      margin-top: 108px;
      width: 102px;
    }
    .msg-tit {
      margin: 24px 0 110px;
      font-size: 20px;
      font-weight: 500;
      color: #42465b;
      line-height: 30px;

    }
    .msg-btn {
      margin-bottom: 44px;
      width: 325px;
      height: 45px;
      background: #2572ef;
      border-radius: 4px;
      line-height: 45px;
      text-align: center;
      font-size: 18px;
      font-weight: 500;
      color: #ffffff;
      a {
        color: #ffffff;
      }
    }
  }
}
</style>
