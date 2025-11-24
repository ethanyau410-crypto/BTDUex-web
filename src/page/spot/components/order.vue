<template>
  <div class="order-box">
    <div class="order-tabs">
      <div class="order-tabs-nav">
        <span v-for="item,index in tabsData" :class="item.name == activeName?'on':''" @click="changeTabs(item.name)" :key="item.name+index">{{item.label}}{{  item.name=='Delegate'&&spotLen>0?'('+spotLen+')':'' }}</span>
      </div>
    </div>
    <div v-if="hasLogin" class="tableCon">
      <component :is="activeName" :symbol="symbol||symbolData.symbol" :isSingle="checked" :isChannelAll="isChannelAll" :isSellAll="isSellAll" @submitCallback="submitCallback" v-if="visible" :socketTableData="socketTableData" :orderListType="orderListType" ></component>
    </div>
    <div v-else class="logintip">
      <router-link :to="{name:'login',params:{lang:$route.params.lang},query:{redirect:$route.path}}">{{ $t('spot.登录') }}</router-link> {{ $t('spot.或') }} <router-link :to="{name:'register',params:{lang:$route.params.lang}}">{{ $t('spot.注册') }}</router-link> {{ $t('spot.后开启交易') }}
    </div>

  </div>
  
</template>

<script>
import { mapGetters } from "vuex";
import OrderList2 from './orderList';
import Delegate from './delegate';
import DelegateList from './delegateList';
import TransactionList from './transactionList';
import Assets from './assets';//资产

// order 
export default {
  name:"order",
  props: {
    symbolData:{
      type:Object,
      default: () => ({})
    },
    socketTableData:{
      default: () => ({})
    },
    isPostDone:{
      type:Boolean,
      default:false
    }
  },
  components: {
    Delegate,DelegateList,TransactionList,OrderList2,Assets
  },
  computed: {
    ...mapGetters(["userInfo","delegationLen", "hasLogin","spotLen"])
  },
  data() {
    return {
      activeName: 'Assets',
      tabsData:[{
        name:'Assets',
        label:this.$t('spot.资产')
      },{
        name:'Delegate',
        label:this.$t('spot.当前委托')
      },{
        name:'DelegateList',
        label:this.$t('spot.委托记录')
      },{
        name:'TransactionList',
        label:this.$t('spot.成交记录')
      }],
      symbol:this.symbolData.symbol,
      checked:false,
      infodata:{},
      isChannelAll:false,//一键取消
      isSellAll:false,//一键平仓
      visible:true,
      timer:null,
      count:2,
      orderListType:'0'
    }
  },
  created () {
    let isHasCoinInfo = JSON.parse(localStorage.getItem("coinInfo"));
    if (isHasCoinInfo) {
      this.infodata = isHasCoinInfo;
    }
  },
  methods: {
    refresh() {
      this.visible = false;
      this.$nextTick(() => {
        this.visible = true;
      })
    },
    submitCallback(obj){
      this.$emit("assetsSubmitCallback",obj);
    },
    sellAll(){
      if(this.$store.state.user.orderLen==0&&this.$store.state.user.orderLenOther==0&&this.$store.state.user.orderLenLeader==0) return false;
      const h = this.$createElement;
      this.$msgbox({
        title: this.$t('spot.一键全平'),
        message: h('div', null, [
          h('p', null, this.$t('spot.请确认是否一键全平')+'?'),
          h('p', null, this.$t('spot.一键全平将会撤销所有挂单')),
        ]),
        showCancelButton: true,
        confirmButtonText: this.$t('spot.确认'),
        cancelButtonText: this.$t('spot.取消'),
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            this.isSellAll = true;
            done();
          } else {
            this.isSellAll = false;
            done();
          }
        }
      }).then(action => {
        this.isSellAll = false;     
      });
    },
    channelAll(){
      if(this.$store.state.user.delegationLen==0) return false;
      this.$confirm(this.$t('spot.请确认是否撤销所有委托单')+'。', this.$t('spot.全部撤销'), {
          confirmButtonText: this.$t('spot.确认'),
          cancelButtonText: this.$t('spot.取消'),
        }).then(() => {
          this.isChannelAll = true;
          this.$nextTick(function(){
            this.isChannelAll = false;
          })
        }).catch(() => {
          this.isChannelAll = false;     
      });
    },
    checkedChange(val){
      //当前委托 切换单个币对
      let isHasCoinInfo = JSON.parse(localStorage.getItem("coinInfo"));
      if (isHasCoinInfo) {
        this.infodata = isHasCoinInfo;
      }
      if(val == true){
        this.symbol = this.infodata.symbol
      }else{
        this.symbol = ''
      }
    },
    changeTabs(val){
      this.activeName = val;
      if(val == 'OrderList'){
        this.orderListType = '0'
      }else if(val == 'OrderList2'){
        this.orderListType = '1'
      }else if(val == 'Delegate'){
        this.orderListType = '2'
      }else if(val == 'DelegateList'){
        this.orderListType = '3'
      }else if(val == 'TransactionList'){
        this.orderListType = '4'
      }
      
    },
    handleClick(tab, event) {
      console.log(tab, event);
    },
    deleteRow(val,data){
      console.log(val)
    }
  },
  watch: {
    symbolData:{
      handler:function(n,o){
        this.symbol = n.symbol
      },
      deep:true
    },
    isPostDone:function(n){
      let dealWay = localStorage.getItem('dealWay');
      console.log(n,dealWay,'响应下单刷新事件')
      if(n == true){
        if(dealWay == 'MARKET'){
          this.activeName = 'OrderList';
        }else{
          if(this.isSellAll==true) return false;
          this.activeName = 'Delegate';
          // this.refresh();
        }
      }
    }
  }
}
</script>


<style lang="less" scoped>
::-webkit-scrollbar-track{
  background-color: transparent !important
}
::-webkit-scrollbar-track-piece{
  background-color: transparent !important
}
.logintip{
  text-align: center;
  padding-top:150px;
  color: var(--font-white);
  a{
    color:var(--font-primary-color);
  }
}
.tableCon{
  position: relative; 
  overflow-y: hidden; 
  overflow-x: scroll; 
  height: 320px;


}
.order-box{
  display: flex;
  flex-direction: column;
}
.order-box-table{
  width: 100%;
}
.order-tabs{
  padding: 0 16px;
  height: 39px;
  border-bottom:1px solid var(--border-grey);
  position: relative;
  background: var(--background-secondary);
  .order-tabs-nav{
    span{
      font-size: 14px;
      font-weight:500;
      line-height: 39px;
      display: inline-block;
      margin-right: 28px;
      color: var(--font-lang);
      cursor: pointer;
      &.on{
        color:var(--font-white)
      }
    }
  }
  .order-tabs-action{
    position: absolute;
    right: 16px;
    top:0;
    height: 39px;
    line-height: 39px;
    font-size: 12px;
    span{
      cursor: pointer;
      margin-left: 30px;
      color: var(--font-primary-color);
      font-weight: 500;
    }
    /deep/.el-checkbox__label{
      font-size: 12px;
      color: var(--font-secondary);
      padding-left: 4px;
    }
    /deep/.el-checkbox__inner{
      width: 12px;
      height: 12px;
    }
    /deep/.el-checkbox__inner::after{
      height: 6px;
      top: 1px;
      left: 3px;
    }
  }
}
.fa-style{
  .order-tabs .order-tabs-nav span{
    margin-left: 28px;
    margin-right:0;
  }
  
}
</style>