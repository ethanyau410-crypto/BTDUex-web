<template>
  <div class="order-box">
    <div class="order-tabs">
      <div class="order-tabs-nav">
        <span v-for="item,index in tabsData" :class="item.name == activeName?'on':''" @click="changeTabs(item.name)" :key="item.name+index">{{item.label}}{{  item.name=='OrderList'&&orderLen>0?'('+orderLen+')':'' }}{{  item.name=='Delegate'&&delegationLen>0?'('+delegationLen+')':'' }} {{  item.name=='OrderList2'&&orderLenOther>0?'('+orderLenOther+')':'' }} {{  item.name=='OrderList2'&&orderLenLeader>0?'('+orderLenLeader+')':'' }}</span>
      </div>
      <div class="order-tabs-action" v-if="activeName=='Delegate'||activeName=='OrderList'||activeName=='OrderList2'&&hasLogin">
        <el-checkbox v-model="checked" @change="checkedChange">{{ $t('future.只看当前合约') }}</el-checkbox> <span @click="channelAll" v-if="activeName=='Delegate'">{{ $t('future.全部撤销') }}</span> <span @click="sellAll" v-else>{{ $t('future.一键全平') }}</span>
      </div>
    </div>
    <div v-if="hasLogin" class="tableCon">
      <component :is="activeName" :symbol="symbol||symbolData.symbol" :isSingle="checked" :isChannelAll="isChannelAll" :isSellAll="isSellAll" @submitCallback="submitCallback" @positionCountChange="handlePositionCountChange" v-if="visible" :socketTableData="socketTableData" :orderListType="orderListType" :currentPlaceType="currentPlaceType" ></component>
    </div>
    <div v-else class="logintip">
      <router-link :to="{name:'login',params:{lang:$route.params.lang},query:{redirect:$route.path}}">{{ $t('future.登录') }}</router-link> {{ $t('future.或') }} <router-link :to="{name:'register',params:{lang:$route.params.lang}}">{{ $t('future.注册') }}</router-link> {{ $t('future.后开启交易') }}
    </div>

  </div>
  
</template>

<script>
import { mapGetters } from "vuex";
import OrderList from './orderList';
import OrderList2 from './orderList';
import Delegate from './delegate';
import DelegateList from './delegateList';
import TransactionList from './transactionList';

// order 
export default {
  name:"order",
  props: {
    symbolData:{
      type:Object,
      default: () => ({})
    },
    socketTableData:{
      type:Object,
      default: () => ({})
    },
    isPostDone:{
      type:Boolean,
      default:false
    },
    currentPlaceType:{
      type:Object,
      default: () => ({
        placeType: 1,
        label: "合约价值",
        mount: 0
      })
    }
  },
  components: {
    OrderList,Delegate,DelegateList,TransactionList,OrderList2
  },
  computed: {
    ...mapGetters(["userInfo","orderLen","delegationLen", "hasLogin","orderLenOther","orderLenLeader"])
  },
  data() {
    return {
      activeName: 'OrderList',
      tabsData:[{
        name:'OrderList',
        label:this.$t('future.仓位')
      },{
        name:'Delegate',
        label:this.$t('future.当前委托')
      },{
        name:'DelegateList',
        label:this.$t('future.委托记录')
      },{
        name:'TransactionList',
        label:this.$t('future.成交记录')
      },
      // {
      //   name:'OrderList2',
      //   label:this.$t('future.Copy')+'/'+this.$t('future.Leader')
      // }
    ],
      symbol:this.symbolData.symbol,
      checked:false,
      infodata:{},
      isChannelAll:false,//一键取消
      isSellAll:false,//一键平仓
      visible:true,
      timer:null,
      count:2,
      orderListType:'0',
      // 逻辑 - 从orderList接收的持仓数据
      positionData: {
        count: 0,
        hasPositions: false,
        positionList: [],
        error: null
      }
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
    // 逻辑 - 处理来自OrderList的持仓数量变化
    handlePositionCountChange(positionData) {
      // 更新本地持仓数据并转发给父组件
      this.positionData = positionData;
      this.$emit('positionDataChange', positionData);
    },
    sellAll(){
      if(this.$store.state.user.orderLen==0&&this.$store.state.user.orderLenOther==0&&this.$store.state.user.orderLenLeader==0) return false;
      const h = this.$createElement;
      this.$msgbox({
        title: this.$t('future.一键全平'),
        message: h('div', null, [
          h('p', null, this.$t('future.请确认是否一键全平')+'?'),
          h('p', null, this.$t('future.一键全平将会撤销所有挂单')),
        ]),
        showCancelButton: true,
        confirmButtonText: this.$t('future.确认'),
        cancelButtonText: this.$t('future.取消'),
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
      this.$confirm(this.$t('future.请确认是否撤销所有委托单')+'。', this.$t('future.全部撤销'), {
          confirmButtonText: this.$t('future.确认'),
          cancelButtonText: this.$t('future.取消'),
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
      color: var(--font-white);
      font-weight: 500;
    }
    /deep/.el-checkbox__label{
      font-size: 12px;
      color: var(--font-default-color);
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
  .order-tabs .order-tabs-action{
    right: auto;
    left: 16px;
  }
  .order-tabs .order-tabs-action span{
    margin-left:0;
    margin-right:30px;
  }
  .order-tabs .order-tabs-action /deep/.el-checkbox__label{
    padding-right: 6px;
    padding-left: 0;
  }
  .order-tabs .order-tabs-nav span{
    margin-right: 0;
    margin-left: 28px;
  }
}

</style>