<script>
import MenuLayout from "@/page/space/MenuLayout.vue";
import Title from "@/page/space/compontents/Title.vue";

export default {
  components: {MenuLayout, Title},
  data() {
    return {
      coin: null,
      coinListData: [],
      rulles: {}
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
            this.getRules(this.coin)
          }
        }
      });
    },
    getRules(value) {
      this.$Server.get("/uswap/api/swapRule", {symbol: value}).then(res => {
        if (res.data.code == 200) {
          this.rulles = res.data.data || {};
        }
      });
    },
  }
}
</script>

<template>
  <MenuLayout active="rules">
    <template>
      <Title>交易规则</Title>
      <div class="rules-line">
        <el-select v-model="coin" :placeholder="$t('admanage.t3')" @change="getRules" >
          <el-option
              v-for="item in coinListData"
              :key="item.symbol"
              :label="item.symbol"
              :value="item.symbol">
          </el-option>
        </el-select>
      </div>
      <div class="rulesMain">
        <el-form ref="form" :model="rulles" label-width="200px" label-position="left">
          <el-form-item label="参数">
            数值
          </el-form-item>
          <el-form-item label="价格精度">
            <div>
              {{ rulles.priceDecimals }}
            </div>
          </el-form-item>
          <el-form-item label="市价单价格限制">
            <div>
              {{ rulles.marketProtect }}
            </div>
          </el-form-item>
          <el-form-item label="限价单价格限制">
            <div>
              {{ rulles.priceProtect }}
            </div>
          </el-form-item>
          <el-form-item label="下单数量精度">
            <div>
              {{ rulles.coinDecimals }}
            </div>
          </el-form-item>
          <el-form-item label="单笔最小仓位价值">
            <div>
              {{ rulles.positionDecimals }}
            </div>
          </el-form-item>
          <el-form-item label="市价单单笔最大数量">
            <div>
              {{ rulles.marketProtect }}
            </div>
          </el-form-item>
          <el-form-item label="委托单单笔最大数量">
            <div>
              {{ rulles.limitMaxPosition }}
            </div>
          </el-form-item>
          <el-form-item label="最大持仓数量">
            <div>
              {{ rulles.maxPosition }}
            </div>
          </el-form-item>
          <el-form-item label="委托单最大数量">
            <div>
              {{ rulles.maxEntrustNum }}
            </div>
          </el-form-item>
        </el-form>
      </div>
    </template>
  </MenuLayout>
</template>

<style scoped lang="less">
.rules-line{
  width: 100%;
  padding: 0 0 20px 0;
  border-bottom: 1px solid #E7E9F2;
}
/deep/.el-form-item{
  margin-bottom: 1px;
  font-size: 14px;
  color: #04091A;
  .el-form-item__label{
    color: #04091A;
  }
}
.rulesMain{
  padding-top: 12px;
}

</style>
