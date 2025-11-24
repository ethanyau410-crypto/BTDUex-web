
<template>
  <div>
    <div  class="delegate-form-inline">
      <el-form :inline="true" :model="delegateForm">
      <el-form-item prop="symbol" >
        <el-select v-model="delegateForm.symbol" :placeholder="$t('future.全部合约')" clearable size="small"  @change="selectChange($event,'symbol')">
          <el-option :label="item" :value="item" v-for="item,index in symbolData" :key="item+index"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="side">
        <el-select v-model="delegateForm.side" :placeholder="$t('future.方向')" size="small" @change="selectChange($event,'side')">
          <el-option :label="item.label" :value="item.id" v-for="item,index in sideType" :key="item.id+index+index"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="exitType">
        <el-select v-model="delegateForm.exitType" :placeholder="$t('future.类型')" size="small"  @change="selectChange($event,'type')">
          <el-option :label="item.label" :value="item.id" v-for="item,index in statusType" :key="item.id+index"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-date-picker
         popper-class="picker-popper"
         size="small"
          v-model="timedate"
          @change="selectChange($event,'date')"
          value-format="timestamp"
          type="datetimerange"
          :default-time="['00:00:00', '23:59:59']"
          range-separator="-"
          :start-placeholder="this.$t('future.startDate')"
          :end-placeholder="this.$t('future.endDate')">
        </el-date-picker>
      </el-form-item>
    </el-form>
    </div>
    <OrderTable :tableColumn="tableColumn" :tableData="tableData" :loading="tableloading" :scrollDisabled="scrollDisabled" :height="275" :loadMore="true" @loadMore="loadMore" :orderListType="orderListType"></OrderTable>
  </div>
</template>

<script>
import OrderTable from './orderTable.vue'
// 成交纪录
export default {
  name:'transactionList',
  props: {
    symbol:{
      type:String,
      default:''
    },
    orderListType:{
      type:String,
      default:'4'
    }
  },
  data() {
    return {
      tableloading:false,
      scrollDisabled:false,
      tableColumn:[
        {
          "prop": "symbol",
          "label":this.$t('future.合约'),
          "width":"300"
        },
        {
          "prop": "tradePrice",
          "label":this.$t('future.成交价格')
        },
        {
          "prop": "numbers",
          "label": this.$t('future.成交数量')
        },
        {
          "prop": "fee",
          "label": this.$t('future.手续费')
        },
        {
          "prop": "profitLog",
          "label": this.$t('future.已实现盈亏')
        },
        {
          "prop": "createTime",
          "label": this.$t('future.成交时间'),
          "align":"right"
        },],
      tableData:[],
      pagedata:{},
      infodata:{},
      delegateForm:{
        side:0, //0全部；1开多；2开空；3平多；4平空
        exitType:0, //状态（0全部；1：手动平仓 2：止盈平仓 3：止损平仓 4：强制平仓）
        startTime:null,
        endTime:null,
        symbol:null
      },
      symbolData:this.$store.state.user.coinList,
      sideType:[{label:this.$t('future.全部'),id:0},{label:this.$t('future.开多'),id:1},{label:this.$t('future.开空'),id:2},{label:this.$t('future.平多'),id:3},{label:this.$t('future.平空'),id:4}],
      statusType:[{label:this.$t('future.全部'),id:0},{label:this.$t('future.ManualClose'),id:1},{label:this.$t('future.TakeProfitClose'),id:2},{label:this.$t('future.StopLossClose'),id:3},{label:this.$t('future.ForceClose'),id:4},{label:this.$t('pageContent.futures.adl.adlClose'),id:5}],
      timedate:[],
      count:0
    }
  },
  components: {
    OrderTable
  },
  watch: {
   
  },
  created () {

    this.getList()
  },
  methods: {
    loadMore(){
      let that = this;
      if(this.pagedata.total && this.tableData.length == this.pagedata.total){
        return false;
      }
      that.count += 1
      that.pagedata.pageNum = that.count;
      that.getList();
    },
    selectChange(val,type){
      if(val && type == 'date'){
        this.delegateForm.startTime = val[0]
        this.delegateForm.endTime = val[1]
      }
      if (!val && type == 'date') {
        // 清空时执行的操作
        this.delegateForm.startTime = null
        this.delegateForm.endTime = null
      }
      this.tableData = [];
      this.pagedata.pageNum=1
      this.count = 0; // 重置计数器
      this.getList();
    },
    getList(){
      if(this.tableloading == true) return false;
      this.tableloading = true;
      let postParams = {
        pageNum:this.pagedata.pageNum
        ,...this.delegateForm
      }
      this.$Server.get("/uswap/api/dealRecords",postParams).then(res => {
        // 检查响应状态
        if (res.data.code === 200) {
          this.tableData.push(...res.data.data.list);
          this.tableData=[...(new Set(this.tableData))]
          this.tableData.map(item=>{
            item.profitLog = item.profit
          })
          this.pagedata.pageNum = res.data.data.pageNum;
          this.pagedata.pageSize = res.data.data.pageSize;
          this.pagedata.total = res.data.data.total;
          this.pagedata.totalPage = res.data.data.totalPage;
          this.tableloading = false;

          res.data.data.total == 0 ?this.scrollDisabled = true:this.scrollDisabled = false;
        } else {
          // 后端返回错误码时显示错误信息
          this.$message.error(res.data.message);
          this.tableloading = false;
        }
      }).catch(err=>{
        this.tableloading = false;
        // 显示网络错误或其他异常
        if (err.response && err.response.data && err.response.data.message) {
          this.$message.error(err.response.data.message);
        }
        console.error('期货成交记录接口错误:', err);
      });
    }
  }
}
</script>

<style lang="less" scoped>
.delegate-form-inline{
  background: var(--background-secondary);
  padding:10px 16px;
  .el-form--inline .el-form-item{
    margin-bottom: 0;
  }
  /deep/.el-form-item__content{
    line-height: 28px;
    font-size: 12px;
  }
  /deep/.el-input__icon{
    line-height: 28px;
    height: 28px;
  }
  /deep/.el-input__inner {
    background: var(--background-input);
    border: 1px solid var(--border-color);
    color: var(--font-white);
   
  }
  /deep/.el-range-input{
    background: var(--background-input);
  }

  // 注意：时间选择器样式需要在全局样式中定义，因为 popper 挂载到 body 上
}

</style>

<!-- 全局样式 - 用于时间选择器，因为 popper 挂载到 body 上 -->

<style lang="less">


</style>