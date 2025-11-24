<template>
    <div class="test">
      <iframe
        src="https://lc-v2.stg.pg.blockdance.io"
        class="lc-iframe"
        allow="clipboard-read; clipboard-write; payment"
        ref="lcIframe"
      ></iframe>
  
      <button @click="handlePayment">调起支付</button>
    </div>
  </template>
  
  <script>
  export default {
    name: 'PaymentGateway1',
    data() {
      return {
        payload: {
          "type": "sso_login",
          "merchant_id": "5530",
          "sso_customer_id": "WYN_L_1925494926499254272",
          "address_line1": "hanghzou",
          "country": "DZ",
          "zip": "460000",
          "city": "HANGZHOU",
          "sso_hash": "7dc47ab30252fe3e93bd27ef647bdbe3db48dd2e6a2dc5018b8a9d9df33d7d5d",
          "email_address": "testeremail@gmail.com",
          "customer_first_name": "Tester",
          "customer_surname": "Test",
          "dob": "12/01/1985",
          "order_type": "0",
          "wallet_address": "0x08F73B47A2CDF03f7bFdEf0453846122525C03d2",
          "sso_order_id": "TEST-0fa626de",
          "order_amount": "10",
          "currency": "USD",
          "crypto_currency": "USDT",
          "include": "1",
        }
      }
    },
    methods: {
      handlePayment() {
        const iframe = this.$refs.lcIframe;
        // 使iframe可见
        iframe.style.display = "block";
        // 发送数据
        iframe.contentWindow.postMessage(this.payload, "*");
      }
    }
  }
  </script>
  
  <style scoped>
  .lc-iframe {
    display: none;
    width: 100%;
    height: 100%;
  }
  .test {
    height: 600px;
  }
  </style> 