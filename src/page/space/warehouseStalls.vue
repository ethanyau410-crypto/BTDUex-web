<script>
import MenuLayout from "@/page/space/MenuLayout.vue";
import Title from "@/page/space/compontents/Title.vue";
export default {
  components: {MenuLayout, Title},
  data() {
    return {
      coin: null,
      coinListData: [],
      list: []
    }
  },
  created() {
    this.getCoinList()
  },
  methods: {
    getCoinList(type) {
      this.$Server.get("/uswap/api/contractList").then(res => {
        if (res.data.code == 200) {
          this.coinListData = res.data.data || [];
          if (this.coinListData.length) {
            this.coin = this.coinListData[0].symbol
            this.getMulRule(this.coin)
          }
        }
      });
    },
    getMulRule(value){
      this.$Server.get("/uswap/api/mulRule", {symbol: value}).then(res => {
        if (res.data.code == 200) {
          this.list = res.data.data || [];
        }
      });
    }
  }
}
</script>

<template>
  <MenuLayout active="stalls">
    <template>
      <Title>仓位档位</Title>
      <div class="rules-line">
        <el-select v-model="coin" :placeholder="$t('admanage.t3')" @change="getMulRule" >
          <el-option
              v-for="item in coinListData"
              :key="item.symbol"
              :label="item.symbol"
              :value="item.symbol">
          </el-option>
        </el-select>
      </div>
      <div class="table-content">
        <el-table
            :data="list"
            style="width: 100%">
          <el-table-column
              prop="sort"
              label="档位"
              width="100">
          </el-table-column>
          <el-table-column
              prop="name"
              label="合约价值范围"
              width="220">
            <template slot-scope="scope">
              <div>
                {{scope.row.positionValueMin}} ~ {{scope.row.positionValueMax}}
              </div>
            </template>
          </el-table-column>
          <el-table-column
              prop="mulMax"
              label="最大杠杆倍数">
          </el-table-column>
          <el-table-column
              prop="positionNumRate"
              label="维持保证金率">
            <template slot-scope="scope">
              <div>
                {{scope.row.positionNumRate}}%
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </template>
  </MenuLayout>
</template>

<style scoped lang="less">
.table-content{
  margin-top: 30px;
}
/deep/.el-table{
  th.el-table__cell>.cell{
    font-size: 12px;
    font-weight: 400;
    color: #8D93A6
  }
 td.el-table__cell div{
  color: #04091A;
  font-size: 14px;
 }
td.el-table__cell,th.el-table__cell.is-leaf{
  border-color: #E7E9F2;
}
}
</style>
