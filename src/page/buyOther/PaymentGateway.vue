<template>
  <div class="container">
    <h1>支付网关示例</h1>
    <button id="startPayment" @click="startPayment">开始支付</button>

    <iframe
      id="lcIframe"
      src="https://lc-v2.stg.pg.blockdance.io"
      class="lc-iframe"
      allow="clipboard-read; clipboard-write; payment"
      ref="lcIframe"
    ></iframe>
  </div>
</template>

<script>
export default {
  name: "PaymentGateway",
  data() {
    return {
      // 定义事件类型常量
      EVENT_TYPE: {
        PAGE_LOADED: "page_loaded",
        SSO_LOGIN_SUCCESS: "logged_in_success",
        SSO_LOGIN_FAILURE: "logged_in_failure",
        KYC_REQUIRED: "kyc_required",
        ORDER_CANCELLED: "order_cancelled",
        ORDER_CONFIRMED: "order_confirmed",
        ORDER_COMPLETED: "order_completed",
        ADDRESS_COPIED: "addr_copied"
      },
      paymentStarted: false, // 添加标志变量跟踪支付是否已经开始
      urlParams: {} // 存储URL参数
    };
  },
  mounted() {
    // 初始化事件监听器
    window.addEventListener("message", this.handleMessage);

    // 解析URL参数
    this.parseUrlParams();
  },
  beforeUnmount() {
    // 组件销毁前移除事件监听器
    window.removeEventListener("message", this.handleMessage);
  },
  methods: {
    // 解析URL参数
    parseUrlParams() {
      const query = window.location.search.substring(1);
      if (query) {
        const pairs = query.split("&");
        for (let i = 0; i < pairs.length; i++) {
          const pair = pairs[i].split("=");
          this.urlParams[decodeURIComponent(pair[0])] = decodeURIComponent(
            pair[1] || ""
          );
        }
        console.log("从URL获取的参数:", this.urlParams);
      }
    },

    // 创建SSO哈希的函数 (客户端示例，实际应该在服务器端完成)
    async createSSOHash(ssoCustomerId, secretKey) {
      // 注意：在实际应用中，这应该在服务器端完成
      // 这里仅作为示例，客户端不应直接处理密钥
      const encoder = new TextEncoder();
      const data = encoder.encode(ssoCustomerId);
      const key = encoder.encode(secretKey);

      // 使用Web Crypto API创建哈希（仅作示例，实际应在服务器端完成）
      const cryptoKey = await crypto.subtle.importKey(
        "raw",
        key,
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign"]
      );

      const signature = await crypto.subtle.sign("HMAC", cryptoKey, data);

      return Array.from(new Uint8Array(signature))
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");
    },

    // 处理iframe消息的函数
    handleMessage(event) {
      const { data } = event;
      const { type } = data;

      if (!type) {
        return;
      }

      console.log("收到消息类型:", type);

      if (type === this.EVENT_TYPE.PAGE_LOADED) {
        console.log("页面已完全加载");
        // 页面加载完成后触发支付，并确保只触发一次
        if (!this.paymentStarted) {
          this.paymentStarted = true;
          this.startPayment();
        }
      }

      if (type === this.EVENT_TYPE.SSO_LOGIN_SUCCESS) {
        this.$refs.lcIframe.style.display = "block";
        console.log("登录成功");
      }

      if (type === this.EVENT_TYPE.SSO_LOGIN_FAILURE) {
        alert("登录失败: " + JSON.stringify(data.errorCode));
      }

      if (type === this.EVENT_TYPE.KYC_REQUIRED) {
        this.$refs.lcIframe.style.display = "block";
        console.log("需要KYC验证");
      }

      if (type === this.EVENT_TYPE.ORDER_CANCELLED) {
        this.$refs.lcIframe.style.display = "none";
        console.log("订单已取消");
      }

      if (type === this.EVENT_TYPE.ORDER_CONFIRMED) {
        console.log("订单已确认");
      }

      if (type === this.EVENT_TYPE.ORDER_COMPLETED) {
        this.$refs.lcIframe.src = "https://lc-v2.stg.pg.blockdance.io";
        this.$refs.lcIframe.style.display = "none";
        console.log("订单已完成");
      }

      if (type === this.EVENT_TYPE.ADDRESS_COPIED) {
        console.log("地址已复制");
      }
    },

    // 开始支付按钮事件
    async startPayment() {
      console.log("开始支付");

      const iframe = this.$refs.lcIframe;

      // 示例数据
      const merchantId = "5530"; // 使用文档中提供的商户ID
      //   // 如果URL中有参数，使用URL参数，否则使用默认值
      //   const ssoCustomerId =
      //     this.urlParams.sso_customer_id || "cust" + Date.now(); // 从URL参数获取
      //   const secretKey = "Z!1B!EvxT57clKY5uZy8Jv2jb4V741c#"; // 使用文档中提供的密钥
      //   let ssoCustomerId = this.urlParams.sso_customer_id;
      // 在实际应用中，应该从服务器获取哈希值
      //   const ssoHash =
      //     this.urlParams.sso_hash ||
      //     (await this.createSSOHash(ssoCustomerId, secretKey));
      // 准备支付数据
      const payload = {
        type: "sso_login",
        merchant_id: merchantId,
        sso_customer_id: this.urlParams.sso_customer_id,
        sso_hash: this.urlParams.sso_hash,
        email_address: this.urlParams.email_address,
        customer_first_name: this.urlParams.customer_first_name,
        customer_surname: this.urlParams.customer_surname,
        dob: this.urlParams.dob,
        order_type: "0",
        wallet_address: this.urlParams.wallet_address,
        sso_order_id: this.urlParams.sso_order_id,
        order_amount: this.urlParams.order_amount,
        currency: this.urlParams.currency,
        crypto_currency: this.urlParams.crypto_currency,
        include: true
      };

      console.log("发送支付数据:", payload);

      // 方法1: 使用postMessage
      iframe.style.display = "block";
      iframe.contentWindow.postMessage(payload, "*");

      // 方法2: 使用URL查询参数
      // const params = new URLSearchParams(payload);
      // const decodedQuery = decodeURIComponent(params.toString());
      // iframe.src = 'https://lc-v2.stg.pg.blockdance.io?' + decodedQuery;
      // iframe.style.display = 'block';
    }
  }
};
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  height: 600px;
  position: relative;
  font-family: Arial, sans-serif;
  padding: 20px;
}
.lc-iframe {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
  display: none;
  width: 100%;
  height: 100%;
  border: none;
}
button {
  padding: 10px 15px;
  background-color: #4caf50;
  color: white;
  border: none;
  cursor: pointer;
  margin-bottom: 20px;
}
</style>
