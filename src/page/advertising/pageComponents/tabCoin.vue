<template>
  <div class="tab-coin-section">
    <!-- v-if="!isUpdate" -->
    <div class="section_one section_style">
      <div class="col_one">
        {{ $t("advertising.t1")
        }}<span class="required_text">( {{ $t("advertising.t2") }})</span>
      </div>
      <div class="col_two">
        <!-- 出售/购买 -->
        <div class="select_box">
          <el-select
            v-model="curType"
            @change="typeChange"
            :placeholder="$t('advertising.t3')"
          >
            <el-option
              v-for="item in typeList"
              :key="item.value"
              :label="item.label"
              :value="item.id"
            >
            </el-option>
          </el-select>
        </div>
      </div>
      <div class="col_three">
        <div class="select_box">
          <el-select
            v-model.trim="coninParams.CurCoin"
            @change="changeCoin()"
            :placeholder="$t('advertising.t3')"
          >
            <el-option
              v-for="item in CoinList"
              :key="item.unit"
              :label="item.unit"
              :value="item.unit"
            >
            </el-option>
          </el-select>
        </div>
      </div>
      <div class="col_four">
        <div class="name" v-if="curType == 2">{{ $t("advertising.t4") }}</div>
        <div class="name" v-if="curType == 1">{{ $t("advertising.t5") }}</div>
        <div class="select_box">
          <el-select
            v-model.trim="coninParams.CurFiat"
            @change="changeFiat()"
            :placeholder="$t('advertising.t3')"
          >
            <el-option
              v-for="item in FiatList"
              :key="item.name"
              :label="item.name"
              :value="item.name"
            >
            </el-option>
          </el-select>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      curType: 1 //1买2卖
    };
  },
  methods: {
    // 买卖切换
    typeChange() {
    //   this.params.pay = [];
    //   if (this.curType == 1) {
    //     this.getAllPayMentList();
    //   } else {
    //     this.getMyPayMentList();
    //   }
    //   this.getPrice();
    //   this.params.quantity = "";
    //   this.params.price = "";
    //   this.params.minLimit = "";
    //   this.params.maxLimit = "";
    //   this.inputNum();
    },
    // 切换交易币种
    // changeCoin() {
    //   this.curCoinItem = this.CoinList[0];

    //   this.CoinList.forEach(ele => {
    //     if (ele.unit == this.coninParams.CurCoin) {
    //       console.log("elle", ele);
    //       this.curCoinItem = ele;
    //     }
    //   });
    //   this.params.quantity = "";
    //   this.params.price = "";
    //   this.params.minLimit = "";
    //   this.params.maxLimit = "";
    //   this.getPrice();

    //   if (this.curType == 1 && this.curPriceMent == 1) {
    //     // 购买-固定
    //     this.compuMaxTipPrice(1);
    //   }
    //   if (this.curType == 2 && this.curPriceMent == 1) {
    //     // 出售-固定
    //     this.compuMaxTipPrice(2);
    //   }
    //   if (this.curType == 1 && this.curPriceMent == 2) {
    //     // 购买-浮动
    //     this.compuMaxTipPrice(3);
    //   }
    //   if (this.curType == 2 && this.curPriceMent == 2) {
    //     // 出售-浮动
    //     this.compuMaxTipPrice(4);
    //   }
    // },
    // // 切换获取法币
    // changeFiat() {
    //   this.getPrice();
    // }
  }
};
</script>
<style lang="less" scoped>
.tab-coin-section {
  .section_one {
    font-size: 14px;

    font-weight: 500;
    color: #333333;

    .col_four {
      display: flex;
      align-items: center;
      .name {
        margin-right: 68px;
        font-size: 14px;

        font-weight: 500;
        color: #333333;
      }
    }
  }
  .section_stylea {
    padding: 28px 0;
    box-sizing: border-box;
    display: flex;
    //   align-items: center;
    border-bottom: 1px solid #e0e0e0;
    font-size: 14px;

    font-weight: 500;
    color: #333333;
    .required_text {
      margin-left: 6px;
      font-size: 12px;

      font-weight: 500;
      color: #999999;
    }
    .col_one {
      width: 190px;
      line-height: 20px;
    }
    .col_two {
      width: 164px;
    }
    .col_three {
      width: 248px;
    }
  }
}
</style>
