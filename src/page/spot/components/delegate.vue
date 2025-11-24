
<template>
  <div>
  <OrderTable :tableColumn="tableColumn" :tableData="tableData" @handleChangeSubmit="submitCallback" :orderListType="orderListType"></OrderTable>
  </div>

</template>

<script>
// 弹窗
import DialogF from '@/components/dialog/futures';
import OrderTable from './orderTable.vue'
// 当前委托
export default {
  name:'delegate',
  props: {
    isSingle:{
      type:Boolean,
      default:false
    },
    symbol:{
      type:String,
    },
    isChannelAll:{
      type:Boolean,
      default:false
    },
    orderListType:{
      type:String,
      default:'2'
    },
    socketTableData:{
      default:[]
    }
  },
  data() {
    return {
      isSetOrder:false, //止盈止损弹窗
      setform:{},
      tableColumn:[
      {
        "prop": "symbol",
        "label": this.$t('spot.币对'),
      },
      { 
        "prop": "type",
        "label": this.$t('spot.方向')
      },
      {
        "prop": "entrustPrice",
        "label":this.$t('spot.委托价格')
      },
      {
        "prop": "amount",
        "label": this.$t('spot.委托数量')
      },
      {
        "prop": "dealAmount",
        "label": this.$t('spot.成交数量')
      },
      {
        "prop": "dealTotalTransaction",
        "label": this.$t('spot.委托总额')+"("+(this.$store.state.user.coinInfo.payCoinName || 'USDT')+")"
      },
      {
        "prop": "status",
        "label": this.$t('spot.状态')
      },
      {
        "prop": "action",
        "label": this.$t('spot.操作'),
        "align":"right"
      }],
      tableData:[],
      infodata:{},
      orderInfo:{},
      channelform:{},
      tradeForm:{
        symbol:'',
        side:'',
        status:0,
        startTime:'',
        endTime:''
      },
      symbolName:'',
      loading:false,
      tableLoading:false,
    }
  },
  components: {
    OrderTable,DialogF
  },
  created () {
    let isHasCoinInfo = localStorage.getItem("coinInfo");
    if (isHasCoinInfo) {
      this.infodata =  JSON.parse(isHasCoinInfo);
    }
    this.getList();
  },
  beforeDestroy() {
  },
  methods: {
    timeFn() {
      let _that = this;
      this.timer=setInterval(()=>{
        _that.getList();
      },2000)
    },
    submitCallback(row){
      this.orderInfo = row;
      if(row.submitType == 'channelOrder'){
        this.channelform={
          entrustId:row.autoId, //来源订单(针对平仓订单)
        }
        this.channelOrderSingle()
      }
    },
    channelOrderSingle(){
      //单个撤单
      this.$confirm(this.$t('spot.请确认是否撤销委托单'), this.$t('spot.撤销'), {
          confirmButtonText: this.$t('spot.确认'),
          cancelButtonText: this.$t('spot.取消'),
        }).then(() => {
          this.$Server.post("/spot/trade/cancelEntrust",this.channelform).then((res)=>{
            if(res.data.code == 200){
              this.$notify({
                title: this.$t('spot.成功'),
                message: this.$t('spot.撤销成功'),
                type: 'success'
              });
              let _that = this;
              setTimeout(() => {
                _that.getList();
                _that.$emit("submitCallback")
              }, 500);
            }else{
              this.$notify.error({
                title: this.$t('spot.错误'),
                message: res.data.message,
              });
            }
          
          })
        }).catch((err) => {
          console.log(err)
        });
    },
    getList(){
      let that = this;
      that.$Server.get("/spot/trade/currentEntrust",this.tradeForm).then(res => {
        that.tableData = res.data.data;
        that.$store.commit("user/setSpotLen", that.tableData.length);
      }).catch(res=>{

      });
    },
  },
  watch: {
    socketTableData:function(n){
      this.tableData = n;
    }
  }
}
</script>

<style lang="less" scoped>
  .order-info{
    .percent{
      font-size: 12px;
      line-height: 16px;
      padding-top: 8px;
      color: #5E697B;

    }
    .up{
      color:var(--up-color);
    }
    .down{
      color:var(--down-color);
    }
    .name{
      font-size: 14px;
      margin-bottom: 16px;
      display: inline-flex;
      align-items: center;
      line-height: 16px;
      i{
        display: inline-block;
        min-width: 12px;
        height: 16px;
        line-height: 16px;
        margin-right: 8px;
        font-size: 10px;
        font-style: normal;
        text-align: center;
        border-radius: 2px;
        padding:0 3px;
        &.down{
          color: var(--down-color);
          background: rgba(251, 89, 94, .12);
        }
        &.up{
          color: var(--up-color);
          background: rgba(23, 200, 134, .12)
        }
      }
      span{
        display: inline-block;
        background-color: #F9FAFD;
        color: #5E697B;
        padding: 0 4px;
        line-height: 16px;
        height: 16px;;
        margin-left: 4px;
        font-size: 10px;
        border-radius: 2px;
      }
    }
    .price{
      display: flex;
      justify-content: space-between;
      margin-bottom: 16px;
      b{
        font-size: 14px;
        line-height: 18px;
      }
      .price-view div{
        color: #5E697B;
        font-size: 12px;
        line-height: 16px;
        margin-bottom: 4px;
      }
    }
    /deep/.el-form-item__label{
      line-height: 20px;
      margin-bottom: 8px;
      color: #1C1C1E;
      font-weight: 500;
    }
    .el-form-item{
      margin-bottom: 16px;
    }
  }
</style>