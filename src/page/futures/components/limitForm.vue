<template>
  <el-form :model="limitForm"  ref="ruleFormLimit">
    <el-form-item v-if="formType == 'limit'">
      <el-input v-model.trim="limitForm.price" @input="limitInput($event,'price')"><template slot="prefix">价格</template><template slot="suffix">USDT</template></el-input>
    </el-form-item>
    <el-form-item class="trade-input-left" v-else>
      <el-input placeholder="以当前市场最优价格下单" disabled style="text-align: center;"></el-input>
    </el-form-item>
    <el-form-item v-if="formType != 'fee'">
      <el-input v-model="limitForm.mount" @input="mountChangeInput"><template slot="prefix">数量</template><template slot="suffix">USDT</template></el-input>
    </el-form-item>
    <el-form-item class="trade-select-fee" v-else>
      <el-select v-model="limitForm.fee" placeholder="体验金">
        <el-option label="体验金10USDT" value="10"></el-option>
        <el-option label="体验金20USDT" value="20"></el-option>
      </el-select>
      <div class="fee-tip">{{ $t('future.TrialFundsAvailable') }}<span>5</span>{{ $t('future.张') }}</div>
    </el-form-item>
    <!-- 滑块 -->
    <div class="slider-bar" v-if="formType != 'fee'">
      <el-slider
        style="padding:0 5px;"
        @input="mountChange"
        v-model="processBar"
        :format-tooltip="formatTooltip"
        tooltip-class="tipBlue"
        :step="25"
        show-stops>
      </el-slider>
      <div class="slidertip">
        <span>0</span>
        <span>100%</span>
      </div>
    </div>

    <!-- 止盈止损 -->
    <div class="trade-profitor-loss" v-if="hasLogin">
      <el-checkbox v-model="profitorLoss">止盈止损</el-checkbox>
      <div v-if="profitorLoss">
        <el-form-item>
          <el-input v-model.trim="limitForm.profitor" @input="limitInput($event,'profitor')"><template slot="prefix">止盈价格</template><template slot="suffix">USDT</template></el-input>
        </el-form-item>
        <el-form-item>
          <el-input v-model.trim="limitForm.loss" @input="limitInput($event,'loss')"><template slot="prefix">止损价格</template><template slot="suffix">USDT</template></el-input>
        </el-form-item>
      </div>
    </div>
    <!-- 按钮组 -->
    <div class="buy-btns"  v-if="hasLogin">
      <el-button class="buy-up" @click="submitFormLimit('ruleFormLimit','up')">开多</el-button>
      <el-button class="buy-down" @click="submitFormLimit('ruleFormLimit','down')">开空</el-button>
    </div>
    <div class="buy-btns-login" v-else>
      <el-button class="btn-rigister" @click="toRegister">立即注册</el-button>
      <el-button class="btn-login" @click="toLogin">登录</el-button>
    </div>
    <!-- 提示 -->
    <div class="trade-buy-tips"  v-if="hasLogin">
      <div class="buy-tips-view"><span>可开多 <b>{{mount}}</b> USDT</span><span>可开空 <b>{{mount}}</b> USDT</span></div>
      <div class="buy-tips-view"><span>保证金 <b>{{deposit}}</b> USDT</span><span>保证金 <b>{{deposit}}</b> USDT</span></div>
    </div>
  </el-form>
</template>
<script>
// 浮点数计算方法
import computeFloatNum from '@/lib/utils/floatNumCompute'
import { mapGetters } from "vuex";
export default {
  name:'limitForm',
  props: {
    formRules:{
      type:Object,
      default: () => ({
        price:[{required: true, message: '请输入', trigger: 'blur'}],
        mount:[{required: true, message: '请输入', trigger: 'blur'}],
        profitor:[{required: true, message: '请输入', trigger: 'blur'}],
        loss:[{required: true, message: '请输入', trigger: 'blur'}]
      })
    },
    formItem:{
      type:Object,
      default: () => ({
        price:null,
        mount:null,
        profitor:null,
        loss:null,
        fee:null
      })
    },
    formType:{
      type:String,
      default:'limit'
    },
    ticker:{
      type:Object,
      default: () => ({})
    },
    assetsData:{
      type:Object,
      default: () => ({})
    }
  },
  data() {
    var priceInit =(rule,value,callback)=>{
      if (!value) {
        return callback(new Error('价格不能为空'));
      }
    }
    var mountInit =(rule,value,callback)=>{
      if (!value) {
        return callback(new Error('数量不能为空'));
      }
    }
    return {
      profitorLoss:false,//止盈止损
      wallet:3489.34,//账户信息
      mount:0,
      deposit:0,
      tradeType:'limit',
      price:400,
      limitForm:{
        mount:null,
        price:null,
      },
      processBar:0,
      rulesLimit: {
        price: [
          { validator: priceInit, trigger: 'blur' }
        ],
        mount: [
          { validator: mountInit, trigger: 'blur' }
        ] 
      },
      infodata:{}
    }
  },
  computed: {
    ...mapGetters(["userInfo","assetsInfo","coinInfo","hasLogin"])
  },
  created () {
    this.infodata = JSON.parse(localStorage.getItem("coinInfo"));
    this.mountFormat(this.assetsData.balance);
  },
  methods: {
    depositFormat(val){
      let takerFee = Number(this.infodata.takerFee); //手续费
      let mul = 5
      // 占用保证金：占用保证金= 数量*（1/杠杆+taker手续费率）
      let deposit =  computeFloatNum.multiply(Number(val),(1/mul)+takerFee,2)
      this.deposit = deposit
      
    },
    mountFormat(val){
      let takerFee = Number(this.infodata.takerFee); //手续费
      let mul = 1
      // 可开多：可开多=可用/（1/杠杆+taker手续费率）
      // 可开空：可开多=可用/（1/杠杆+taker手续费率）
      let mount  = val/((1/mul)+takerFee)
      this.mount = Number(mount.toFixed(2));
    },
    toLogin(){
      this.$router.push({
        path:'/login',
        query:{
          redirect:'futures'
        }
      })
    },
    toRegister(){
      this.$router.push({
        path:'/register'
      })
    },
    limitInput(value, name) {
      this.limitForm[name] =
        ("" + value) // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
          .match(/^\d*(\.?\d{0,2})/g)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
    },
    mountChangeInput(val){
      this.limitForm.mount  = val // 第一步：转成字符串
          .replace(/[^\d^\.]+/g, "") // 第二步：把不是数字，不是小数点的过滤掉
          .replace(/^0+(\d)/, "$1") // 第三步：第一位0开头，0后面为数字，则过滤掉，取后面的数字
          .replace(/^\./, "0.") // 第四步：如果输入的第一位为小数点，则替换成 0. 实现自动补全
          .match(/^\d*(\.?\d{0,2})/g)[0] || ""; // 第五步：最终匹配得到结果 以数字开头，只有一个小数点，而且小数点后面只能有0到2位小数
      let processNum = val/this.mount*100;
      this.$nextTick(function(){
        this.processBar = processNum
      })
      if(processNum>=100){
        this.$nextTick(function(){
          this.processBar = 100
        })
      }
      this.depositFormat(this.limitForm.mount)
    },
    mountChange(val){
      this.limitForm.mount =  computeFloatNum.multiply(this.mount,(val/100),2)
      this.depositFormat(this.limitForm.mount)
    },
    submitFormLimit(submitForm,type){
      let buytype = type&&type=='up'?0:1;
      this.$refs[submitForm].validate((valid) => {
        if (valid) {
          console.log(this.limitForm)
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    formatTooltip(val){
      return val+'%';
    }
  },
  filters: {
    
    
  },
  mounted () {
   
    
  },
  watch: {
    assetsData:{
      handler:function(n){
       this.mountFormat(n.balance);
      },
      deep:true
    }
  }

}
</script>

<style lang="less" scoped>

.trade-form{
  position: relative;
  .slider-bar{
    margin-bottom:16px;
  }
  .slidertip{
    display: flex;
    justify-content: space-between;
    align-items: center;
    span{
      color:#99A0AF;
      font-size: 12px;
      transform: scale(0.8);
    }
  }
  .el-form-item{
    margin-bottom:16px;    
  }
  .buy-btns{
    display: flex;
    justify-content: center;
    margin-bottom:8px;
    .buy-up,.buy-down{
      flex: 1;
      color:#ffffff;
      height: 40px;
      &:hover{
        opacity: 0.8;
      }
    }
    .buy-up{
      margin-right: 8px;
      background-color: var(--up-color);
    }
    .buy-down{
      margin-right: 0;
      background-color: var(--down-color);
    }
  }
  .trade-buy-tips{
    .buy-tips-view{
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      line-height: 16px;;
      color:#5E697B;
      b{
        color:#1C1C1E;
      }
    }
  }
  .trade-profitor-loss{
    margin-bottom:12px;
    overflow: hidden;
    .el-checkbox{
      margin-bottom:8px
    }
    .el-form-item:last-child{
      margin-bottom:8px;
    }
  }
  .trade-select-fee{
    .el-select{
      width: 100%;
    }
    /deep/.el-input__inner{
      text-align: left;
    }
  }
  .trade-input-left{
    /deep/.el-input__inner{
      text-align: left;
    }
  }
  .buy-btns-login{
    .btn-login,.btn-rigister{
      width: 100%;
      height: 40px;
      line-height: 40px;
      font-size:14px;
      text-align:center;
      font-weight: 500;
      margin-left:0;
      padding:0;
    }
    .btn-rigister{
      background-color: var(--background-primary-color);
      color:#fff;
      margin-bottom: 16px;
    }
    .btn-login{
      background: #EEF1F8;
    }
  }
  .fee-tip{
    padding-top:8px;
    line-height: 16px;
    color:#5E697B;
    font-size: 12px;
    span{
      color:#1C1C1E
    }
  }
}
/deep/.el-slider__runway{
  margin:6px 0;
  margin-bottom:5px;
  height: 2px;
  background-color: #E7E9F2;
}
/deep/.el-input--suffix{
  // right:8px;
}
/deep/.el-input--suffix .el-input__inner{
  padding-right:50px;
  font-size: 14px;
  font-weight: 500;
}
/deep/.el-input--prefix .el-input__inner{
  padding-left:50px;
  font-size: 14px;
  font-weight: 500;
}
/deep/.el-input__prefix{
  left:8px;
}
/deep/.el-input__suffix{
  color: #060B10;
  right:8px;
}
/deep/.el-input__inner{
  border:1px solid #E7E9F2;
  text-align: right;
  color: #060B10;
}
/deep/.el-slider__button-wrapper{
  width: 12px;
  height:12px;
  top:-8px;
  .el-slider__button{
    width:8px;
    height:8px;
    border:2px solid var(--border-primary-color)
  }
  
}
/deep/.el-checkbox__label{
  padding-left: 8px;
}
/deep/.el-slider__bar{
  background-color:var(--background-primary-color);
  height: 2px;
}
/deep/.el-slider__stop{
  top:-4px;
  background-color: #E7E9F2;
  border:2px solid #fff;

}
.tipBlue{
  background:var(--background-primary-color) !important;
  padding:2px 5px;
}


</style>
