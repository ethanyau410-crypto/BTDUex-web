<template>
  <div class="form-page">
    <form id="firstForm" method="post" action="https://wallet.advcash.com/sci/">
      <input
        type="hidden"
        name="ac_account_email"
        v-model.trim="params.acAccountEmail"
      />
      <input type="hidden" name="ac_sci_name" v-model.trim="params.acSciName" />
      <input type="text" name="ac_amount" v-model.trim="params.acAmount" />
      <input type="text" name="ac_currency" v-model.trim="params.acCurrency" />
      <input type="text" name="ac_order_id" v-model.trim="params.acOrderId" />
      <input type="text" name="ac_sign" v-model.trim="params.acSign" />
      <input type="text" name="ac_ps" v-model.trim="params.acPs" />
      <!-- Optional Fields -->
      <input
        type="hidden"
        name="ac_success_url"
        value="https://api.BTDUex.com"
      />
      <input
        type="hidden"
        name="ac_success_url_method"
        v-model.trim="params.acSuccessUrlMethod"
      />
      <input type="hidden" name="ac_fail_url" v-model.trim="params.acFailUrl" />
      <input
        type="hidden"
        name="ac_fail_url_method"
        v-model.trim="params.acFailUrlMethod"
      />
      <input
        type="hidden"
        name="ac_status_url"
        v-model.trim="params.acStatusUrl"
      />
      <input
        type="hidden"
        name="ac_status_url_method"
        v-model.trim="params.acStatusUrlMethod"
      />
      <input type="text" name="ac_comments" v-model.trim="params.acComments" />
      <input type="submit" />
    </form>

    <loading />
  </div>
</template>

<script>
import Loading from "./loading.vue";
export default {
  components: {
    Loading
  },
  data() {
    return {
      params: {
        acAccountEmail: "",
        acSciName: "",
        acAmount: "",
        acCurrency: "",
        acOrderId: "",
        acSign: "",
        acPs: "",
        acSuccessUrl: "",
        acSuccessUrlMethod: "",
        acFailUrl: "",
        acFailUrlMethod: "",
        acStatusUrl: "",
        acStatusUrlMethod: "",
        acComments: ""
      }
    };
  },
  methods: {
    getUrlParams() {
      const q = {};
      location.search.replace(/([^?&=]+)=([^&]+)/g, (_, k, v) => (q[k] = v));

      return q;
    }
  },
  created() {
    // var params = this.getUrlParams();

    var params = this.$route.query;
    console.log("acAmount", params.acAmount);

    console.log("params", params);

    if (params) {
      this.params.acAccountEmail = params.acAccountEmail;
      this.params.acSciName = params.acSciName;
      this.params.acAmount = params.acAmount;
      this.params.acCurrency = params.acCurrency;
      this.params.acOrderId = params.acOrderId;
      this.params.acSign = params.acSign;
      this.params.acPs = params.acPs;
      this.params.acSuccessUrl = params.acSuccessUrl;
      this.params.acSuccessUrlMethod = params.acSuccessUrlMethod;
      this.params.acFailUrl = params.acFailUrl;
      this.params.acFailUrlMethod = params.acFailUrlMethod;
      this.params.acStatusUrl = params.acStatusUrl;
      this.params.acStatusUrlMethod = params.acStatusUrlMethod;
      this.params.acComments = params.acComments;
    }

    console.log("send-params", this.params);
    this.$nextTick(() => {
      document.getElementById("firstForm").submit();
    });
  }
  //   mounted() {
  //    document.getElementById('firstForm').submit()
  //   },
};
</script>
<style lang="less" scoped>
.form-page {
  opacity: 1;
}
</style>
