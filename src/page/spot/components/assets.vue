<template>
    <OrderTable :tableColumn="tableColumn" :tableData="$store.state.user.assetsData" :orderListType="orderListType" :loading="tableloading"></OrderTable>
</template>

<script>
import OrderTable from './orderTable.vue'
import { mapGetters } from "vuex";
// 资产
export default {
  name:"assets",
  props: {
    
  },
  computed: {
    ...mapGetters(["userInfo","assetsInfo","assetsInfoAll","hasLogin"])
  },
  components: {
    OrderTable
  },
  data() {
    return {
      tableloading:false,
      orderListType:'assets',
      tableData:[],
      tableColumn:[{
        "prop": "coinName",
        "label": this.$t('spot.币种'),
        "width":"220",
      },
      {
        "prop": "balance",
        "label": this.$t('spot.总额')
      },
      {
        "prop": "frozenBalance",
        "label": this.$t('spot.冻结')
      },
      {
        "prop": "usdtBalance",
        "label": this.$t('spot.折合')+"(USDT)"
      },
     
      {
        "prop": "usdtAvgPrice",
        // "label": this.$t('spot.成交均价')+'('+this.$t('spot.折合')+"USDT)"
        "label": this.$t('spot.成交均价')
      },
      {
        "prop": "incomeRate",  // 修改：使用不同的prop名称
        "label":this.$t('pageContent.profitAmount'),
       
      },
     
    ]
    }
  },
  created () {
    this.$emit("submitCallback");
  },
  methods: {
    
  }
}
</script>

<style lang="less" scoped>
.trade-assets-list{
  padding:0 16px;
  .assets-item{
    display: flex;
    justify-content: space-between;
    line-height: 16px;
    margin-bottom:8px;
    span{
      &:first-child{
        color:#5E697B;
      }
    }
  }
}
</style>