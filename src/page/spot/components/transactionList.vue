
<template>
  <div>
    <div  class="delegate-form-inline">
      <el-form :inline="true" :model="delegateForm">
      <el-form-item prop="symbol" >
        <el-select v-model="delegateForm.symbol" :placeholder="$t('spot.全部')" clearable size="small"  @change="selectChange($event,'symbol')">
          <el-option :label="item" :value="item" v-for="item,index in symbolData" :key="item+index"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="side">
        <el-select v-model="delegateForm.side" :placeholder="$t('spot.方向')" clearable size="small" @change="selectChange($event,'side')">
          <el-option :label="item.label" :value="item.id" v-for="item,index in sideType" :key="item.id+index+index"></el-option>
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
          :start-placeholder="this.$t('spot.startDate')"
          :end-placeholder="this.$t('spot.endDate')">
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
          "prop": "coinName",
          "label":this.$t('spot.币种'),
          "width":"300"
        },
        {
          "prop": "type",
          "label":this.$t('spot.类型')
        },
        {
          "prop": "price",
          "label":this.$t('spot.成交价格')
        },
        {
          "prop": "amount",
          "label": this.$t('spot.成交数量')
        },
        {
          "prop": "fee",
          "label": this.$t('spot.手续费')
        },
        {
          "prop": "dealTime",
          "label": this.$t('spot.成交时间'),
          "align":"right"
        },],
      tableData:[],
      pagedata:{
        pageNo:1
      },
      infodata:{},
      delegateForm:{
        side:null, //0全部；1开多；
        startTime:null,
        endTime:null,
        symbol:null
      },
      symbolData:this.$store.state.user.coinList,
      sideType:[{label:this.$t('spot.全部'),id:0},{label:this.$t('spot.买入'),id:1},{label:this.$t('spot.卖出'),id:2}],
      timedate:[],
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
      if(this.pagedata.pageNo >= this.pagedata.totalPage) return false
      this.pagedata.pageNo+=1
      this.getList();
    },
    selectChange(val,type){
      
      if(val&&type == 'date'){
        this.delegateForm.startTime = val[0]
        this.delegateForm.endTime = val[1]
      }
      if (!val&&type == 'date') {
        // 清空时执行的操作
        console.log('日期已清空');
        // 这里可以执行你需要的操作
        this.delegateForm.startTime = null
        this.delegateForm.endTime = null
      }
      this.tableData = [];
      this.pagedata.pageNo=1
      this.getList();
    },
    getList(){
      if(this.tableloading == true) return false;
      this.tableloading = true;
      let postParams = {
        pageNo:this.pagedata.pageNo
        ,...this.delegateForm
      }
      this.$Server.get("/spot/trade/historyDetailRecord",postParams).then(res => {
        // 检查响应状态
        if (res.data.code === 200) {
          this.tableData.push(...res.data.data.list);
          this.tableData=[...(new Set(this.tableData))]
          this.tableData.map(item=>{
            item.profitLog = item.profit
          })
          this.pagedata.pageNo = res.data.data.pageNum;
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
        console.error('现货成交记录接口错误:', err);
      });
    }
  }
}
</script>

<style lang="less" scoped>
.delegate-form-inline{
  padding:10px 16px;
  background: var(--background-secondary);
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
  /deep/.el-input__inner{
    background: var(--background-secondary);
    border: 1px solid var(--border-color);
    color: var(--font-title);
  }
  /deep/.el-date-editor .el-input__inner{
    background: var(--background-secondary);
    border: 1px solid var(--border-color);
    color: var(--font-title);
  }
  /deep/.el-date-editor .el-range-input{
    background: var(--background-secondary);
  }
}
/deep/.el-select-dropdown__item{
    font-size: 12px !important;
  }
</style>