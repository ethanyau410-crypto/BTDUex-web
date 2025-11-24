<template>
  <div class="latest">
    <div class="list-head">
        <div class="head-view">{{ $t('spot.价格') }}(<span>{{symbolData.payCoinName}}</span>)</div>
        <div class="head-view">{{ $t('spot.数量') }}(<span>{{symbolData.coinName}}</span>)</div>
        <div class="head-view">{{ $t('spot.时间') }}</div>
      </div>
      <div class="list-data">
        <ul>
          <li v-for="item,index in latestData" :key="index">
            <div class="barview">
             <span :class="item.side == 'BUY'?'up':'down'">{{item.price|lastestFormatPrice(symbolData.pricePrecision)}}</span>
            </div>
            <div class="barview">
             <span >{{item.amount|filMount(symbolData.amountPrecision)}}</span>
            </div>
            <div class="barview">
             <span>{{item.time|ts}}</span>
            </div>
            
          </li>
        </ul>
      </div>
  </div>
</template>

<script>
// 时间格式化
import {timestampToTimeByFormat} from '@/lib/utils/date'
// 最新成交 latest
export default {
  name:"latest",
  props: {
    latestRes:{},
    symbolData:{
      type:Object,
      default: () => ({})
    },
  },
  data() {
    return {
      latestData:[]
    }
  },
  created () {
    let symbol = this.$route.params.symbol||'BTCUSDT';
    symbol = symbol.replace(/USDT/g,"/USDT").toUpperCase();
    // this.getList(this.symbolData.tradeName)
  },
  beforeDestroy() {
  },
  methods: {
    getList(name){
      let that = this;
      let params = {
        symbol:name
      }
      that.$Server.get("/spot/coinTradeInfo/getTradeDetails",params).then(res => {
        that.latestData = res.data
      }).catch(res=>{

      });
    }
  },
  filters: {
    ts: function(num) {
      return timestampToTimeByFormat(num,'hh:mm:ss')
    },
    lastestFormatPrice: function(price, precision) {
      if (!price && price !== 0) return '--';
      
      const num = Number(price);
      if (isNaN(num)) return '--';
      
      // 如果没有传入精度，默认使用2位小数
      const digits = precision !== undefined ? precision : 2;
      
      return num.toFixed(digits);
    }
  },
  mounted () {
  },
  watch: {
    latestRes:function(n,o){
      this.latestData = n.concat(this.latestData)
      this.latestData = this.latestData.splice(0,31)
    },
    symbolData: {
      handler: function(newVal, oldVal){
        // this.getList(this.symbolData.tradeName);
      },
      deep:true
      
    },
  }
}
</script>

<style lang="less" scoped>
.up{
  color:var(--up-color);
}
.down{
  color:var(--down-color);
}
  .list-head{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding:0 16px;
    margin-bottom: 10px;
    color:#5E697B;
    line-height: 16px;
    height: 16px;
    .head-view{
      text-align: right;
      width: 110px;
      &:first-child{
        width: 100px;
        text-align: left;
      }
    }
  }
  .list-data{
    padding: 0 16px;
    ul{
      li{
        height:18px;
        line-height: 18px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        position: relative;
        overflow: hidden;
        width: 100%;
        .barview{
          display: inline-block;
          text-align: right;
          width: 110px;
          position:relative;
          color: var(--font-white);
          z-index: 1;
          &:first-child{
            width: 100px;
            text-align: left;
          }
        }
      }
    }
  }
.fa-style{
  .list-head .head-view{
    text-align: left;
     &:first-child{
      text-align: right;
    }
  }
  .list-data ul li .barview{
    text-align: left;
    &:first-child{
      text-align: right;
    }
  }
}
</style>