<template>
  <div class="trade-depth">
    <div class="trade-depth-head">
      <div class="depth-tabs">
        <img
          :src="getDepthIcon(0)"
          alt=""
          @click="handleChangeTabs(0)"
        />
        <img
          :src="getDepthIcon(1)"
          alt=""
          @click="handleChangeTabs(1)"
        />
        <img
          :src="getDepthIcon(2)"
          alt=""
          @click="handleChangeTabs(2)"
        />
      </div>
      <el-dropdown @command="handleCommand" class="depth-digits">
        <span class="el-dropdown-link">
          {{ digitsLabel }}<i class="el-icon-caret-bottom el-icon--right"></i>
        </span>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item
            v-for="(item, index) in digitsData"
            :key="index + 'iiu'"
            :command="item"
            >{{ item.label }}</el-dropdown-item
          >
        </el-dropdown-menu>
      </el-dropdown>
    </div>
    <div class="trade-depth-list">
      <div class="list-head">
        <div class="head-view">{{ $t('spot.价格') }}(<span>{{coinInfo.payCoinName}}</span>)</div>
        <div class="head-view">{{ $t('spot.数量') }}(<span>{{coinInfo.coinName}}</span>)</div>
        <div class="head-view">{{ $t('spot.合计') }}(<span>{{coinInfo.coinName}}</span>)</div>
      </div>
      <div class="list-data depth-all" v-if="tabIndex == 0">
        <ul class="depth-sell">
          <div v-if="depthData.selldata.length < 12">
            <li
              v-for="(item, index) in 12 - depthData.selldata.length"
              :key="'abk' + index"
            >
              <div class="barview">--</div>
              <div class="barview">--</div>
              <div class="barview">--</div>
            </li>
          </div>
          <li
            v-for="(item, index) in depthData.selldata"
            :key="index + 'uiuy'"
            @click="setPriceTo(item)"
          >
            <div
              class="barview"
              v-for="(itemA, index2) in item"
              :key="index2 + 'hhh'"
            >
              <div
                v-if="index2 == 3"
                class="processBar"
                :style="'width:' + itemA + ''"
              ></div>
              <div v-else>
                <font v-if="index2 == 2">{{ itemA | filMount(symbolData.amountPrecision) }}</font>
                <font v-else-if="index2 == 1">{{ itemA | filMount(symbolData.amountPrecision) }}</font>
                <font v-else>{{ changeTwoDecimal_f(itemA) }}</font>
              </div>
            </div>
          </li>
        </ul>
        <!-- <div :class="depthData.up == 1?'average-price up':(depthData.up == 0?'average-price':'average-price down')" @click="setPriceTo([depthData.index])">{{ depthData.index }} </div> -->
        <div :class="depthData.up == 1?'average-price up':(depthData.up == 0?'average-price':'average-price down')" @click="setPriceTo([currentKlinePrice])">{{ currentKlinePrice }} </div>
        <ul class="depth-buy">
          <li
            v-for="(item, index) in depthData.buydata"
            :key="index + 'mmm'"
            @click="setPriceTo(item)"
          >
            <div
              class="barview"
              v-for="(itemA, index2) in item"
              :key="index2 + 'nnn'"
            >
              <div
                v-if="index2 == 3"
                class="processBar"
                :style="'width:' + itemA + ''"
              ></div>
              <div v-else>
                <font v-if="index2 == 2">{{ itemA | filMount(symbolData.amountPrecision) }}</font>
                <font v-else-if="index2 == 1">{{ itemA | filMount(symbolData.amountPrecision) }}</font>
                <font v-else>{{ changeTwoDecimal_f(itemA) }}</font>
              </div>
            </div>
          </li>
          <div v-if="depthData.buydata.length < 12">
            <li
              v-for="(item, index) in 12 - depthData.buydata.length"
              :key="index + 'jjjj'"
            >
              <div class="barview">--</div>
              <div class="barview">--</div>
              <div class="barview">--</div>
            </li>
          </div>
        </ul>
      </div>
      <div class="list-data depth-up" v-else-if="tabIndex == 1">
        <div :class="depthData.up == 1?'average-price up':(depthData.up == 0?'average-price':'average-price down')">{{ depthData.index }}</div>
        <ul class="depth-buy">
          <li
            v-for="(item, index) in depthData.buydata"
            :key="index + 'hhgg'"
            @click="setPriceTo(item)"
          >
            <div
              class="barview"
              v-for="(itemA, index2) in item"
              :key="index2 + 'ggggf'"
            >
              <font v-if="index2 == 2">{{ itemA | filMount(symbolData.amountPrecision) }}</font>
              <font v-else-if="index2 == 1">{{ itemA | filMount(symbolData.amountPrecision) }}</font>
              <div
                v-else-if="index2 == 3"
                class="processBar"
                :style="'width:' + itemA + ''"
              ></div>
              <font v-else>{{ changeTwoDecimal_f(itemA) }}</font>
            </div>
          </li>
          <div v-if="depthData.buydata.length < 24">
            <li
              v-for="(item, index) in 24 - depthData.buydata.length"
              :key="index + 'bvb'"
            >
              <div class="barview">--</div>
              <div class="barview">--</div>
              <div class="barview">--</div>
            </li>
          </div>
        </ul>
      </div>
      <div class="list-data depth-down" v-else>
        <ul class="depth-sell">
          <div v-if="depthData.selldata.length < 24">
            <li
              v-for="(item, index) in 24 - depthData.selldata.length"
              :key="index + 'bcb'"
            >
              <div class="barview">--</div>
              <div class="barview">--</div>
              <div class="barview">--</div>
            </li>
          </div>
          <li
            v-for="(item, index) in depthData.selldata"
            :key="index + 'hhy'"
            @click="setPriceTo(item)"
          >
            <div
              class="barview"
              v-for="(itemA, index2) in item"
              :key="index2 + 'lkj'"
            >
              <font v-if="index2 == 2">{{ itemA | filMount(symbolData.amountPrecision) }}</font>
              <font v-else-if="index2 == 1">{{ itemA | filMount(symbolData.amountPrecision) }}</font>
              <div
                v-else-if="index2 == 3"
                class="processBar"
                :style="'width:' + itemA + ''"
              ></div>
              <font v-else>{{ changeTwoDecimal_f(itemA) }}</font>
            </div>
          </li>
        </ul>
        <div :class="depthData.up == 1?'average-price up':(depthData.up == 0?'average-price':'average-price down')">{{ depthData.index }} </div>
      </div>
    </div>
  </div>
</template>

<script>
// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";
import BigNumber from 'bignumber.js'
import { mapGetters } from 'vuex'
import {isValidTimestamp} from "@/lib/utils/timestampValidator";

// 导入深度图标
import iconDepth01 from '@/assets/Refactor/imgV2/icon-depth-01.svg'
import iconDepth01Active from '@/assets/Refactor/imgV2/icon-depth-01_active.svg'
import iconDepth02 from '@/assets/Refactor/imgV2/icon-depth-02.svg'
import iconDepth02Active from '@/assets/Refactor/imgV2/icon-depth-02_active.svg'
import iconDepth03 from '@/assets/Refactor/imgV2/icon-depth-03.svg'
import iconDepth03Active from '@/assets/Refactor/imgV2/icon-depth-03_active.svg'
import iconDepthDark01 from '@/assets/Refactor/imgV2/icon-depth-dark-01.svg'
import iconDepthDark01Active from '@/assets/Refactor/imgV2/icon-depth-dark-01_active.svg'
import iconDepthDark02 from '@/assets/Refactor/imgV2/icon-depth-dark-02.svg'
import iconDepthDark02Active from '@/assets/Refactor/imgV2/icon-depth-dark-02_active.svg'
import iconDepthDark03 from '@/assets/Refactor/imgV2/icon-depth-dark-03.svg'
import iconDepthDark03Active from '@/assets/Refactor/imgV2/icon-depth-dark-03_active.svg'
// 深度
export default {
  name: "depth",
  props: {
    depthRes: {
      type: Object,
      default: () => ({})
    },
    symbolData: {
      type: Object,
      default: () => ({})
    },
    klineData:{
      type: Object
    }
  },
  data() {
    return {
      tabIndex: 0,
      digits: null,
      digitsLabel: 0,
      digitsData: [],
      coinInfo: {},
      depthData: {
        buydata: [],
        selldata: [],
        markPrice: "--",
        index: "",
        up: 1
      },
      newdata: {},
      priceDecimals: 0,
      userSelectedDigits: null, // 记录用户手动选择的精度
      currentKlinePrice: null
    };
  },
  computed: {
    ...mapGetters(['theme'])
  },

  created() {
    // this.digits = newVal.priceDecimals;
    // this.digitsData = this.initDigits(newVal.priceDecimals)
    // this.digitsLabel = this.digitsData[0].label
  },
  methods: {
    getDepthIcon(index) {
      const iconPaths = {
        0: {
          normal: this.theme === 'dark' ? iconDepthDark01 : iconDepth01,
          active: this.theme === 'dark' ? iconDepthDark01Active : iconDepth01Active
        },
        1: {
          normal: this.theme === 'dark' ? iconDepthDark02 : iconDepth02,
          active: this.theme === 'dark' ? iconDepthDark02Active : iconDepth02Active
        },
        2: {
          normal: this.theme === 'dark' ? iconDepthDark03 : iconDepth03,
          active: this.theme === 'dark' ? iconDepthDark03Active : iconDepth03Active
        }
      };
      return this.tabIndex === index ? iconPaths[index].active : iconPaths[index].normal;
    },
    getDepthData() {
      let that = this;
      let params = {
        symbol: this.symbolData.tradeName
      };
      // that.$Server.get("/spot/coinTradeInfo/depth",params).then(res => {
      //   that.newdata = res
      //   that.unitData(0,2)
      // }).catch(res=>{

      // });
    },
    countDecimalPlaces(num) {
      if (Math.floor(num) === num) return 0;
      const str = num.toString();
      const decimalPlaces =
        str.indexOf(".") === -1 ? 0 : str.length - str.indexOf(".") - 1;
      return decimalPlaces;
    },
    changeTwoDecimal_f(x) {
      //根据数据精度补 0
      let dto = this.countDecimalPlaces(this.digitsLabel);

      var f_x = parseFloat(x);
      if (isNaN(f_x)) {
        return 0;
      }
      var f_x = Math.round(x * Math.pow(10, dto)) / Math.pow(10, dto);
      var s_x = f_x.toString();

      var pos_decimal = s_x.indexOf(".");
      if (pos_decimal < 0 && dto != 0) {
        pos_decimal = s_x.length;
        s_x += ".";
      }
      while (s_x.length <= pos_decimal + dto && dto != 0) {
        s_x += "0";
      }
      return s_x;
    },
    calculatePrecision(arr, dec) {
      // 初始化结果数组
      let dto = 0; //记录整数类型位数
      let result = [];
      // 遍历输入数组中的每个元素
      for (let i = 0; i < arr.length; i++) {
        let num = arr[i][0];
        // let numLen = num*Math.pow(10, dec)
        // console.log(numLen)
        let count = arr[i][1];
        // 将数字根据给定精度取整
        if (dec == -1) {
          dto = 1;
          num = Math.floor(num / Math.pow(10, dto));
        } else if (dec == -10) {
          dto = 2;
          num = Math.floor(num / Math.pow(10, dto));
        } else {
          dto = 0;
          num = Math.floor(num * Math.pow(10, dec)) / Math.pow(10, dec);
        }
        // num = Math.floor(num * Math.pow(10, dec)) / Math.pow(10, dec);
        // 检查结果数组中是否已经有这个四舍五入后的数字
        let key = num.toFixed(dto != 0 ? 0 : dec);
        if (!result[key]) {
          // 如果没有，则添加到结果数组中
          result[key] = [num * Math.pow(10, dto), Number(count)];
        } else {
          // 如果已经存在，则累加计数
          result[key][0] == num * Math.pow(10, dto);
          result[key][1] += Number(count);
          result[key][1] = Math.floor((result[key][1] * 100) / 100);
        }
      }

      // 将结果数组转换回二维数组，并按照四舍五入后的数字进行排序
      return Object.values(result).sort((a, b) => a[0] - b[0]);
    },
    setPriceTo(item) {
      this.$emit("changePrice", item[0]);
    },
    handleChangeTabs(val) {
      this.tabIndex = val;
      this.unitData(val, this.digits);
    },
    handleCommand(command) {
      console.log(command);
      this.digits = command.value;
      this.digitsLabel = command.label;
      sessionStorage.setItem('digits_'+ this.symbolData.tradeName, command.value);
      this.userSelectedDigits = command; // 记录用户手动选择的精度
      this.unitData(this.tabIndex, command.value); // 立即应用用户选择的精度
      this.$store.dispatch('app/setUpdateChart', command.value)
    },
    handleDigits(digits1){
      let digits = sessionStorage.getItem('digits_'+ this.symbolData.tradeName);
      if(!digits){
        this.digits = digits1;
        this.digitsLabel = this.digitsData[0].label;
        return;
      }
      for(let i in this.digitsData){
        if(this.digitsData[i].value == digits){
          this.digits = this.digitsData[i].value;
          this.digitsLabel = this.digitsData[i].label;
          break;
        }
      }
    },
    initDataDepth(data) {
      let newData = data.map(item => [item.price, item.amount]);
      return newData;
    },
    unitData(type, digits) {
      let len = 0;
      type == 0 ? (len = 12) : (len = 24); //类型关联长度

      let res = this.newdata.ticker;
      if (!res) return false;

      let buydata = res.bids 
      let selldata = res.asks 

      if (digits != null) {
        buydata = this.calculatePrecision(buydata, digits).reverse();
        selldata = this.calculatePrecision(selldata, digits).reverse();
      }

      let countbuyData = []; //总额
      let countsellData = []; //总额

      buydata.map((item, index) => {
        countbuyData.push(item[1]);
      });
      selldata.map(item => {
        countsellData.push(item[1]);
      });

      let countbuyMap2 = this.countPercentage2(
        countbuyData.reverse()
      ).reverse();
      let countsellMap2 = this.countPercentage2(countsellData);

      buydata.map((itemA, indexA) => {
        itemA.push(countbuyMap2[indexA]);
      });
      selldata.map((itemB, indexB) => {
        itemB.push(countsellMap2[indexB]);
      });
      //计算百分比
      let countbuyDataB = []; //百分比
      let countsellDataB = []; //百分比
      let initDataBuy = buydata.splice(0, len);
      let initDataSell = selldata.splice(-len);

      initDataBuy.map((item, index) => {
        countbuyDataB.push(item[1]);
      });
      initDataSell.map(item => {
        countsellDataB.push(item[1]);
      });
      let countbuyMap = this.countPercentage(countbuyDataB).reverse();
      let countsellMap = this.countPercentage(countsellDataB);

      initDataBuy.map((itemC, indexC) => {
        itemC.push(countbuyMap[indexC]);
      });
      initDataSell.map((itemD, indexD) => {
        itemD.push(countsellMap[indexD]);
      });
      this.depthData.buydata = initDataBuy;
      this.depthData.selldata = initDataSell;
      
      // 🔥 修复：让中间指数价格也按照用户选择的精度显示
      // 复用现有的格式化方法，保持与买卖盘显示一致
      this.depthData.index = res.index ? this.changeTwoDecimal_f(res.index) : res.index;
      
      // this.depthData.markPrice =  res.data.index;
      // this.depthData.up = res.data.up;
    },
    //计算数组所占百分比
    countPercentage(countArray) {
      let max = countArray.reduce((a, b) => computeFloatNum.add(a, b), 0); //总额
      let resultArray = [];

      for (let i = 0; i < countArray.length; i++) {
        let s = 0;
        for (let o = i; o < countArray.length; o++) {
          s += Number(countArray[o]);
        }
        let l = computeFloatNum.divide(s, max);
        let k = computeFloatNum.multiply(l, 100, 3) + "%";
        resultArray.push(k);
      }
      return resultArray;
    },

    countPercentage2(countArray) {
      let resultArray = [];

      for (let i = 0; i < countArray.length; i++) {
        let s = 0;
        for (let o = i; o < countArray.length; o++) {
          s += Number(countArray[o]);
        }
        resultArray.push(s);
      }
      return resultArray;
    },
    initDigits(val){
      let arr = []
      this.priceDecimals = val
      let len = 2;
      for(let i = val; i >= val - len; i--){
        const powerValue = new BigNumber(10).pow(-i)
        const a = new BigNumber(1).times(powerValue)
        arr.push({
          label: a,
          value: i
        })
      }
      return arr
    }
    // initDigits(val,len=2) {
    //   let arr = [];
    //   for(let i=val;i>=val-len;i--){
    //     let a = 1*Math.pow(10, -i);
    //     let result = String(a);
    //     // 判断一下有没有1e-8的-号
    //     if (result.indexOf('-') >= 0) {
    //         result = '0' + String(Number(result) + 1).substr(1);
    //     }
    //     arr.push({
    //       label:result,
    //       value:i
    //     })
    //   }

    //   return arr;
    // }
  },
  watch: {
    depthRes: {
      handler: function(val, oldVal) {
        this.newdata = val;
        this.unitData(this.tabIndex, this.digits);
      }
    },
    klineData:{
      deep:true,
      handler: function(n,o){
          if(!isValidTimestamp(n.date)) return false;
          let tickerBar = n.ticker
          if(!tickerBar.time) return false;
          if(n.ticker && n.ticker.close){
          this.currentKlinePrice = n.ticker.close
        }
      }
    },
    symbolData: {
      handler: function(newVal, oldVal) {
        // 检查是否真的是不同的交易对
        const isNewSymbol = !oldVal || !oldVal.tradeName || newVal.tradeName !== oldVal.tradeName;
        
        this.getDepthData();
        this.coinInfo = newVal;
        
        // 只有在交易对真正改变时才重置精度设置
        if (isNewSymbol) {
          this.digits = null;
          // this.digits = newVal.pricePrecision + Number(1);
          this.digitsData = this.initDigits(newVal.pricePrecision);
          // this.digitsLabel = this.digitsData[0].label;
          this.handleDigits(newVal.pricePrecision + Number(1))
          this.userSelectedDigits = null; // 清空用户选择记录
          // if (this.digitsData) {
          //   this.handleCommand(this.digitsData[0]);
          // }
        } else {
          // 交易对没变，但可能精度规格有更新，需要重新生成选项但保持用户选择
          this.digitsData = this.initDigits(newVal.pricePrecision);
          
          // 如果用户之前有手动选择过精度，尝试保持
          if (this.userSelectedDigits) {
            // 检查用户选择的精度是否还在新的选项中
            const userOption = this.digitsData.find(item => item.value === this.userSelectedDigits.value);
            if (userOption) {
              // 用户选择的精度仍然有效，保持不变
              console.log('保持用户选择的精度:', this.userSelectedDigits);
            } else {
              // 用户选择的精度已无效，重置为默认
              // this.digits = newVal.pricePrecision + Number(1);
              // this.digitsLabel = this.digitsData[0].label;
              this.handleDigits(newVal.pricePrecision + Number(1))
              this.userSelectedDigits = null;
              // if (this.digitsData) {
              //   this.handleCommand(this.digitsData[0]);
              // }
            }
          }
        }

      },
      deep: true
    }
  }
};
</script>

<style lang="less" scoped>
.trade-depth-head {
  padding: 0 16px;
  margin-bottom: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .depth-tabs {
    display: flex;
    align-items: center;
    img {
      width: 16px;
      height: 18px;
      cursor: pointer;
      margin-right: 12px;
    }
  }
}
.list-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  margin-bottom: 10px;
  color: #5e697b;
  line-height: 16px;
  height: 16px;
  .head-view {
    text-align: right;
    width: 110px;
    &:first-child {
      width: 100px;
      text-align: left;
    }
  }
}
.list-data {
  padding: 0 16px;
  ul {
    li {
      height: 20px;
      line-height: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      overflow: hidden;
      width: 100%;
      cursor: pointer;
      &:hover {
        background: var(--background-table-hover);
      }
      .barview {
        display: inline-block;
        text-align: right;
        width: 110px;
        position: relative;
        z-index: 1;
        font-weight: 500;
        color: var(--font-white);
        &:first-child {
          width: 100px;
          text-align: left;
        }
        &:nth-child(4) {
          position: absolute;
          z-index: 0;
          width: 100%;
          top: 0;
          right: 0;
        }
      }
      .processBar {
        position: absolute;
        z-index: 0;
        width: 0%;
        height: 20px;
        right: 0;
        top: 0;
      }
    }
  }
  &.depth-all .depth-sell,
  &.depth-down .depth-sell {
    margin-bottom: 8px;
  }
}
.list-data ul.depth-buy .barview:first-child {
  color: var(--up-color);
}
.list-data ul.depth-sell .barview:first-child {
  color: var(--down-color);
}

.depth-up,
ul.depth-buy {
  .processBar {
    background: var(--up-bg-color-12);
  }
}
.depth-down,
ul.depth-sell {
  .processBar {
    background: var(--down-bg-color-12);
  }
}
.average-price {
  font-size: 20px;
  line-height: 28px;
  margin-bottom: 10px;
  cursor: pointer;
  span {
    display: inline-block;
    margin-left: 8px;
    padding-left: 9px;
    font-size: 12px;
    color: #5e697b;
    background: url(~@/assets/imgsV2/icon-marker@2x.png) no-repeat left center;
    background-size: 7px 9px;
  }
}

.up {
  color: var(--up-color);
}
.down {
  color: var(--down-color);
}

.fa-style{
  .trade-depth-head .depth-tabs img{
    margin-right: 0;
    margin-left: 12px;
  }
  .list-head .head-view{
    text-align: left;
  }
  .list-head .head-view:first-child{
    text-align: right;
  }
  .list-data ul li .barview{
    text-align: left;
    &:first-child{
      text-align: right;
    }
    
  }
  .depth-digits{
    .el-icon-caret-bottom{
      margin-left: 0;
      margin-right: 5px;
    }
  }
}
</style>
