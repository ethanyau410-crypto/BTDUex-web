
<template>
  <div>
    <OrderTable :tableColumn="tableColumn" :tableData="tableData" @handleChangeSubmit="submitCallback" :orderListType="orderListType" :loading="tableloading"></OrderTable>
  </div>
</template>

<script>
//slider 滑块
import vueSlider from 'vue-slider-component';
import 'vue-slider-component/theme/default.css'
// vuex
import { mapGetters } from "vuex";
// 弹窗
import DialogF from '@/components/dialog/futures';
// 浮点数计算方法
import computeFloatNum from '@/lib/utils/floatNumCompute'
import OrderTable from './orderTable.vue'
// 持仓列表
export default {
  name:'orderList',
  props: {
    socketTableData:{
      type:Array,
      default: () => ([])
    },
    isSingle:{
      type:Boolean,
      default:false
    },
    symbol:{
      type:String,
    },
    orderListType:{
      type:String,
      default:'0'
    }
  },
  data() {
    return {
      tableloading:false,
      tableColumn:[
        {
          "prop": "symbol",
          "label":this.$t('spot.合约'),
          "width":"195",
          "type":"0"
        },
        {
          "width":"140",
          "prop": "tradePrice",
          "label":this.$t('spot.开仓均价')
        },
        {
          "width":"140",
          "prop": "markPrice",
          "label":this.$t('spot.标记价格')
        },
        {
          "width":"140",
          "prop": "positionValue",
          "label":this.$t('spot.持仓数量')
        },
        {
          "width":"140",
          "prop": "ablePositionValue",
          "label":this.$t('spot.AvailableQuantity')
        },
        {
          "width":"140",
          "prop": "positionNum",
          "label":this.$t('spot.MarginUsed')
        },
        {
          "width":"120",
          "prop": "positionNumRatio",
          "label":this.$t('spot.MarginRatio')
        },
        {
          "width":"120",
          "prop": "liquidationPrice",
          "label":this.$t('spot.预估强平价')
        },
        {
          "width":"120",
          "prop": "profit",
          "label":this.$t('spot.未实现盈亏')
        },
        {
          "width":"120",
          "prop": "profitRate",
          "label":this.$t('spot.收益率'),
        },
        {
          "prop": "stopProfit",
          "label":this.$t('spot.TPSL'),
          "width":"170",
        },
        {
          "prop": "action",
          "label": this.$t('spot.操作'),
          "align":"right",
          "width":"230",
          "type":"0",
          "fixed":"right"
        },
        
      ],
      tableData:[],
      orderInfo:{},
      loading:false,
      timer:null
    }
  },
  computed: {
    ...mapGetters(["assetsInfo","tickerInfo"])
  },
  components: {
    OrderTable,
    DialogF,
    vueSlider
  },
  created () {
    this.getList(this.isSingle);
    this.timeFn();
  },
  methods: {
    formatTooltip(val){
      if(!val) return 0+'%';
      val = parseFloat(val.toFixed(2))
      return val+'%';
    },
    timeFn() {
      let _that = this;
      this.timer=setInterval(()=>{
        _that.getList(_that.isSingle);
      },3000)
    },
    formatFiatNumber(value) {
      if (value && Number(value) != 0) {
        var numValue = Number(value);
        // 向下保留两位
        // var filNUmber = Math.floor(numValue * 100) / 100
        //解决小数计算 78.1 *100 =7809的问题

        var filNUmber =
          Math.floor(computeFloatNum.multiply(numValue, 100)) / 100;
        // var filNUmber = Math.floor(computeFloatNum.multiply(numValue, Math.pow(10,floatLength))) / Math.pow(10,floatLength)

        // Math.floor后结果为整数
        if (filNUmber.toString().indexOf(".") == -1) {
          return filNUmber + ".00";
        } else {
          // Math.floor后有小数 小数位不足2位
          var leng = filNUmber.toString().split(".")[1].length;

          if (leng == 1) {
            return filNUmber + "0";
          }
          // Math.floor后有小数 小数位满足2位
          return filNUmber;
        }
      } else {
        return "0.00";
      }
    },
    formatNum(row,type,addNum){
      // type 0：未实现盈亏 1:收益率 2:预估强平价
      // 实际杠杆 = 仓位价值/(初始保证金+追加保证金)
      // 收益率计算
      // 未实现盈亏=多空系数*(最新价格-开仓均价) * 仓位价值/开仓均价
      // 收益率=未实现盈亏/仓位保证金
      // 强平价（多）= 持仓均价*[1+taker手续费率+（维持系数-1）/实际杠杆] -- 废弃
      // 强平价（空）= 开仓价格*{1-taker手续费率-（维持保证金率-1）/  实际杠杆}	-- 废弃
      // 仓位保证金 =  row.addNum  + addNum
      // 强平价格公式(多)=持仓均价*[1+taker手续费率+(维护诗系数-1)/杠杆倍数-(追加保证金/成交数量)]
      // 强平价(空)=开仓价格*(1-taker手续费率-(维持系数-1)/杠杆倍数+(追加保证金/成交数量))

      let a = row.takerFee //多空
      let b = row.maintenanceCoefficient //维持系数
      let c = row.avgPrice //开仓均价
      let d = Number(row.markPrice )//最新价格
      let e = row.positionValue //仓位价值
      let f = row.addNum?computeFloatNum.add(row.positionNum,row.addNum):row.positionNum //仓位保证金
      let fn = null //增加或减少仓位保证金
      let j = computeFloatNum.add(row.addNum,addNum)
      if(this.setPositonform.type == 1){
        fn = addNum?computeFloatNum.subtract(f,addNum):f //增加或减少仓位保证金
      }else{
        fn = addNum?computeFloatNum.add(f,addNum):f
      }
      let g = b*(d-c)*e/c//未实现盈亏
      let h = e/fn //实际杠杆
      let num = g/f
      if(type == 0){
        num = g
      }else if(type == 1){
        num = g/f
      }else{
        if(row.side == 'LONG'){
          //多
          num = c*((1+Number(a)+Number(b-1)/row.mul)-(j/e))

        }else{
          //空
          num = c*((1-Number(a)-Number(b-1)/row.mul)+(j/e))
        }
      }
      num = parseFloat(num.toFixed(type == 2?row.priceScale:2))
      return num
    },
    
    calculation(orderInfo,val,percent){
      if(!val) return '--';
      let type = orderInfo.side; //多空类型
      let open = orderInfo.tradePrice; //开仓价
      let close = val?val:0;//平仓价
      let allprice = orderInfo.positionValue; //仓位价值
      let number = 0;
      let positionNum = orderInfo.addNum?computeFloatNum.add(orderInfo.positionNum,orderInfo.addNum):orderInfo.positionNum //保证金
      // 收益率计算
      // 多：预期收益 =（平仓价-开仓价）* 仓位价值/开仓价
      // 空：预期收益 =（开仓价-平仓价）* 仓位价值/开仓价
      // 预期收益率= 预期收益/保证金
      if(type == 'LONG'){
        number = (close-open)*allprice/open
      }
      if(type == 'SHORT'){
        number = (open-close)*allprice/open
      }
      number = parseFloat(number.toFixed(2))
      if(percent){
        number = (number/positionNum)*100
        number = parseFloat(number.toFixed(2))
      }
      return number
    },
    submitCallback(row){
      //table 按钮回调
      row.ablePositionValue = this.formatFiatNumber(row.ablePositionValue) //清除多余0
      this.orderInfo = row;
      
      if(row.submitType == 'sellOrder'){
        this.isSell = true;
        this.$nextTick(() => {
          this.$refs.sellInput.focus();
        });
        this.sellType = '0';
        this.sellform={
          unit:null, //交易价格
          close:1, //0:开仓，1:平仓
          coin:row.countUnit, //下单币种
          compactType:row.side == "LONG"?"SELL":"BUY", //BUY|SELL
          couponId:row.couponId?row.couponId:null,//体验金标识
          dealWay:this.sellType == '0'?'MARKET':'LIMIT',//MARKET（市）|LIMIT（限） 
          fromOrderNo:row.orderNo, //来源订单(针对平仓订单)
          mul:row.mul, //杠杆倍数
          numbers:row.ablePositionValue, //仓位价值
          stopLoss:row.stopLoss,//止损价
          stopProfit:row.stopProfit,//止盈价
          symbols:row.symbol,//交易对
          tradeType:row.tradeType, //1:全仓 2：逐仓
        };
      }
      if(row.submitType == 'setOrder'){
        this.isSetOrder = true;
        this.setform={
          from:1,//来源订单(仓位：1，订单：2)
          orderNo:row.orderNo,//来源订单(针对平仓订单)
          stopLoss:row.stopLoss?row.stopLoss:null,//止损价
          stopProfit:row.stopProfit?row.stopProfit:null,//止盈价
        }
        this.stoplossType2 = 0;
        this.stoplossType = 0;
        this.processBar = 0;
        this.processBar2 = 0;
      }
      if(row.submitType == 'setPostionOrder'){
        this.orderInfo = row;
        this.isSetPosition = true;
        this.setPositonform={
          orderNo:row.orderNo,//来源订单(针对平仓订单)
          type:0,
          addOrSubMargin:null,
        }
      }
    },
    
    async getList(isSingle){
      //仓位列表
      let params = {}
      if(isSingle == true){
        params = {
          symbol:this.symbol
        }
      }else{
        params = {}
      }
      await this.$Server.get("/uswap/api/currentPosition",params).then(res => {
        this.tableloading = false;
        let result = res.data.data;
        this.tableData = result;
        let lev1 = [];
        let lev2 = [];
        let lev3 = [];
        result.map(item=>{
          if(item.type==0){
            lev1.push(item)
          }
          if(item.type==1){
            lev2.push(item)
          }
          if(item.type==2){
            lev3.push(item)
          }
        })
        this.dataLenInit(result)
        
      }).catch(res=>{
        
      });
    },
    dataLenInit(data){
      let lev1 = [];
      data.map(item=>{
        if(item.type==0){
          lev1.push(item)
        }
      })
      let lev1len = lev1.length;

      this.$store.commit("user/setOrderLen", lev1len);
    },
    removeEmptyValues(obj) {
      for (const key in obj) {
        if (obj[key] === null || obj[key] === undefined || obj[key] === 0) {
          delete obj[key];
        } else if (typeof obj[key] === 'object' && Object.keys(obj[key]).length === 0) {
          delete obj[key];
        }
      }
      return obj;
    }
  },
  watch: {
    isSingle:function(n){
      this.getList(n);
      console.log(n)
    },
    socketTableData:{
      handler:function(n,o){
        if(n.channel == "position"){
          this.tableData = n.data
        }
      },
      deep:true
    },
    orderListType:function(n){
     this.tableloading = true;
    }
  },
  beforeDestroy() {
    clearInterval(this.timer)
  }
  
}
</script>
<style lang="less" scoped>
.form-box{
  .el-form-item{
    position: relative
  }
  /deep/.el-form-item__label{
  width: 100%;
  position: relative;
  z-index: 9;
  padding-right: 0;
  text-align: left;
  }
  /deep/.el-form-item__label div{
    display: flex;
    justify-content: space-between;
    text-align: left;

  }

}

.sellType-con{
  display: inline-flex;
  width: 100%;
  .noborder{
    margin-right: 12px;
    cursor: pointer;
    background: #F9FAFD;
    padding:0 12px;
  }
  .el-form-item{
    flex: 1;
    margin-bottom: 0 !important;
  }
}
.el-popper{
  margin-top: 5px;
}
.el-popper /deep/.popper__arrow{
  display: none;
}
  .order-info{
    .vue-slider{
      margin-bottom: 0;
      margin-top: 10px;
      
    }
    /deep/.vue-slider-dot-tooltip-inner{
      height: 22px;
      line-height: 22px;
    }
    .btn-all{
      position: absolute;
      right: 10px;
      color: var(--font-primary-color);
      cursor: pointer;
    }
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
        padding:0 2px;
        height: 16px;
        line-height: 16px;
        margin-right: 8px;
        font-size: 10px;
        font-style: normal;
        text-align: center;
        border-radius: 2px;
        position: relative;
        top: -1px;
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
        &.fee{
        color:#FEBC2E;
        background: rgba(254, 188, 46,0.12);
        font{
          display: inline-block;
          transform: scale(0.9);
        }
      }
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
      .price-view:last-child{
        text-align: right;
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
  
  .order-tabs{
    margin-bottom: 16px;
    span{
      margin-right: 24px;
      font-size: 16px;
      font-weight: 500;
      color: #5E697B;
      cursor: pointer;
      &.active{
        color: #1C1C1E;
      }
      
    }
  }
  .order-position-intro{
    font-size: 14px;
    .intro-view{
      display: flex;
      justify-content: space-between;
      color: #5E697B;
      line-height: 20px;
      margin-bottom: 12px;
      b{
        color: #1C1C1E;
      }
    }
  }
  
</style>