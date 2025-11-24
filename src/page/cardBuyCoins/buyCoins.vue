<template>
  <div>
    <Head :title="$t('cardBuyCoins.t18')">
      <div class="menus">
        <router-link to="/businessmanage">{{ $t('bankTransfer.t1') }}</router-link>
        <router-link to="/admanage">{{ $t('bankTransfer.t2') }}</router-link>
      </div>
    </Head>
    <div class="maxWidth sides">
      <div class="formCard">
        <div class="cell">
          <div class="lb">{{ $t('bankTransfer.t3') }}</div>
          <div class="txtField">
            <input placeholder="100~5000" v-model="fiatValue" max="5000" min="100" @input="$event => onChange($event, 'fiatValue', 'change')"
              @blur="$event => onChange($event, 'fiatValue', 'blur')" oninput="value=value.replace(/[^\d]/g,'')"/>
            <div class="suf" @click="fiatVisible = !fiatVisible">
              <img :src="checkFiat.icon" />
              <span>{{ checkFiat.name }}</span>
            </div>
            <Select :visible="fiatVisible" @change="onFiatChange" :list="fiats"
              :fielProps="{ value: 'name', label: 'name' }" :styles="styles" />
          </div>
        </div>
        <div class="cell">
          <div class="lb">
            <span>{{ $t('bankTransfer.t4') }} ≈</span>
            <span v-if="timeDown!=0">{{ $t('bankTransfer.t5') }} {{ timeDown }} {{ $t('bankTransfer.t6') }}</span>
            <span v-else>pending...</span>
          </div>
          <div class="txtField">
            <input disabled v-model="coinValue"
              @input="$event => onChange($event, 'coinValue', 'change')"
              @blur="$event => onChange($event, 'coinValue', 'blur')" />
            <div class="suf" @click="coinVisible = !coinVisible">
              <img :src="checkCoin.icon" />
              <span>{{ checkCoin.coinUnit }}</span>
            </div>
            <Select :visible="coinVisible" @change="onCoinChange" :list="coins"
              :fielProps="{ value: 'coinUnit', label: 'coinUnit' }" :styles="styles" />
          </div>
          <div class="tps">
            {{ $t('bankTransfer.t19') }} <span>1{{ checkCoin.coinUnit }}≈{{ rateFixed }}{{ checkFiat.name }}</span>
          </div>
        </div>
        <div class="cell">
          <div class="idCard" @click.stop="selectCard">
            <div class="left">
              <span>{{ cardInfo.cardAsn | hideCard }}</span>
            </div>
            <div class="right" >
              <i class="el-icon-sort"></i>
            </div>
          </div>
        </div>
        <div class="cell">
          <span @click="addNewCard" class="addCard">+Add Card</span>
        </div>
        <div class="cell">
          <div class="intro">You are visiting Fiat Services operated by BTDUex UAB. By clicking ‘Buy Now’, it represents that you have read and agreed to the Terms of Conditions and Privacy Policy of BTDUex UAB.</div>
        </div>
        <el-button type="primary" @click="onBuyNow" class="btn" :class="{ disabled: getDisabled }" :loading="loading">{{ $t('bankTransfer.t9') }}</el-button>
      </div>
    </div>
    <Dialog v-model="isdialog" v-if="isdialog" :loading="loading">
      <!-- card list -->
      <template slot="header">
        <div>Select card<a href="javascript:;" @click.stop="openEdit" class="headlink">Management Card</a></div>
      </template>
      <template slot="content">
        <el-checkbox-group v-model="checkList" @change="statusChange" class="selectCard">
            <el-checkbox :label="index+1" v-for="(item,index) in cardList" :key="index">
              <div class="title">{{item.nameOnCard}}</div>
              <!-- <div class="intro">Michael joy</div> -->
              <div class="cardnumber">{{ item.cardAsn }}</div>
            </el-checkbox>
        </el-checkbox-group>
      </template>
      <template slot="footer">

        <el-button type="info" @click="isdialog=false" round>取消</el-button>
        <el-button type="primary" @click="handleSelect" round>确认</el-button>

      </template>
    </Dialog>
    <Dialog v-model="isManagement" v-if="isManagement" :loading="loading">
      <!-- management card -->
      <template slot="header">
        <div>Management Card<a href="javascript:;" @click.stop="addNewCard" class="headlink">+ Add Bank Card</a></div>
      </template>
      <template slot="content-full">
        <div class="edit">
          <div class="editView" @click.stop="addNewCard('edit',item)" v-for="item in cardList" :key="item.id">
            <div class="left">
              <div class="title">{{item.nameOnCard}}</div>
              <div class="cardnumber">{{ item.cardAsn }}</div>
            </div>
            <div class="right">
              <i class="el-icon-edit-outline"></i>
            </div>
          </div>

        </div>
      </template>
      <!-- <template slot="footer">
        <el-button type="info" @click="isManagement=false">取消</el-button>
        <el-button type="primary">确认</el-button>
      </template> -->
    </Dialog>
    <Dialog v-model="isForm" v-if="isForm" :loading="loading">
      <!-- add or edit -->
      <template slot="header">
        <div>{{ isEdit?"Edit":"Add" }} Bank Card</div>
      </template>
      <template slot="content">
        <el-form label-position="top" :model="cardForm" ref="cardForm" class="cardForm">
          <el-form-item label="Card number">
            <el-input v-model="cardForm.cardAsn" placeholder="Please enter your account number"></el-input>
          </el-form-item>
          <el-form-item label="Expiry Date">
            <el-date-picker
              @change="dateChange"
              v-model="cardForm.date"
              type="month"
              placeholder="MM/YY"
              format="MM/yy">
            </el-date-picker>
          </el-form-item>
          <el-form-item label="CVV">
            <el-input v-model="cardForm.cvv" placeholder="Enter your cvv"></el-input>
          </el-form-item>
        </el-form>
      </template>
      <template slot="footer" v-if="isEdit">
        <el-button type="info" @click="isForm=false" round>取消</el-button>
        <el-button type="danger" @click.stop="delCardPost" :loading="loading" round>删除</el-button>
        <el-button type="primary" @click.stop="editCardPost"  :loading="loading" round>确认</el-button>
      </template>
      <template slot="footer" v-else>
        <el-button type="info" @click="isForm=false" round>取消</el-button>
        <el-button type="primary" @click.stop="addCardPost" round>确认</el-button>
      </template>
    </Dialog>
    <Dialog v-model="visible" v-if="visible">
      <template #header>{{ isAuth.email && isAuth.kyc ? $t('bankTransfer.t10') : $t('bankTransfer.t11') }}</template>
      <template #content>
        <template v-if="isAuth.email && isAuth.kyc">{{ $t('bankTransfer.t12') }}？</template>
        <template v-else>
          <div class="section">
            <img src="@/assets/imgsV1/icon-video.png" />
            <div>{{ $t('bankTransfer.t13') }}</div>
            <router-link to="/account/information" v-if="!isAuth.kyc">{{ $t('bankTransfer.t14') }}</router-link>
          </div>
          <div class="section">
            <img src="@/assets/imgsV1/icon-email.png" />
            <div>{{ $t('bankTransfer.t15') }}</div>
            <router-link to="/account/center" v-if="!isAuth.email">{{ $t('bankTransfer.t16') }}</router-link>
          </div>
        </template>
      </template>
      <template #footer v-if="isAuth.email && isAuth.kyc">
        <div class="foot">
          <div class="btn" @click="visible = false">{{ $t('bankTransfer.t17') }}</div>
          <div class="btn submit" @click="onBuyNow()">{{ $t('bankTransfer.t18') }}</div>
        </div>
      </template>
    </Dialog>


  </div>
</template>

<script>
import Head from '../bankTransfer/components/header'
import Dialog from '@/components/dialog';
import Select from '@/components/selectSearch';
import moment from "moment";
var timer = null;

export default {
  components: {
    Head,
    Dialog,
    Select,
  },
  data() {
    return {
      loading:false,
      isEdit:false,
      isForm:false,
      isManagement:false,
      isdialog:false,
      visible: false,
      coinVisible: false,
      coins: [],
      checkCoin: {},
      fiatVisible: false,
      fiats: [],
      checkFiat: {},
      rate: '',
      cardList:[],
      timeDown: 30,
      coinValue: '',
      fiatValue: '',
      checkList:[],
      isAuth: {
        email: false,
        kyc: false
      },
      styles: {
        position: 'absolute',
        left: 0,
        top: '64px',
        right: 0,
        zIndex: 1
      },
      cardForm:{
        cardAsn: null,
        cvv: null,
        month: null,
        year: null,
        date:null
      },
      cardInfo:{
        cardAsn:null
      },//当前卡信息
      cardSlect:{}
    }
  },
  computed: {
    rateFixed() {
      if (!this.rate) return 0;
      return Number(this.rate).toFixed(2);
    },
    getDisabled() {
      return !this.coinValue || !this.fiatValue;
    }
  },
  watch: {
    ['cardForm.cardAsn'](val) {
      if(!val) return false;
        this.$nextTick(() => {
            this.cardForm.cardAsn = val.replace(/\D/g,'').replace(/....(?!$)/g,'$& ');
        });
    }
  },
  async created() {
    await this.getCoins(),
    this.getCardList();
    this.getRate();
    this.isCheck();
  },
  filters: {
      hideCard(val) {
        if (!val) return '请添加卡';
        //卡号加密
        return `${val.substring(0, 4)}****${val.substring(val.length - 4)}`
      }
  },
  methods: {
    handleSelect(){
      this.cardInfo = this.cardSlect;
      console.log(this.cardInfo )
      this.isdialog = false
    },
    dateChange(data){
      if(!data) return false;
      let dateY = moment(data).format("YYYY");
      let dateM = moment(data).format("MM");
      this.cardForm.year = dateY;
      this.cardForm.month = dateM;
    },
    addNewCard(type,data){
      type&&type == 'edit'?this.isEdit = true: this.isEdit = false; //判断修改与新增
      this.isForm = true;
      if(data){
        this.cardForm = data;
        let date = data.year+'-'+data.month
        this.cardForm.date = date
      }else{
        //新增初始化
        this.cardForm = {
          cardAsn: null,
          cvv: null,
          month: null,
          year: null,
          date:null
        };
      }
    },
    openEdit(){
      this.isManagement = true;
    },
    statusChange(val){
        if(this.checkList.length > 1){
            this.checkList.splice(0,1);
        }
        let selecctdata = this.cardList[this.checkList[0]-1]
        if(selecctdata.id == this.cardInfo.id) return false;
        this.cardSlect = selecctdata;
    },
    isCheck() {
      this.$Server.post("/ucenter/web/card/order/pre-check");
    },
    selectCard(){
      if(this.cardList.length<=0){
        this.$message.error("请添加信用卡后选择")
      }else{
        this.isdialog = true;
      }
    },
    addCardPost(){
      this.$refs.cardForm.validate(async (valid) => {
        if (valid) {
            this.loading = true;
            let params = {
              cardAsn:this.cardForm.cardAsn.replace(/\s+/g,""),
              year:this.cardForm.year,
              month:this.cardForm.month,
              cvv:this.cardForm.cvv
            }
            let {data}= await this.$Server.post("/ucenter/web/credit/card/add",params,{
              showErr: true
            }).catch(err => {
              this.loading = false;
            });
            this.loading = false;
            this.$notify({
              title: 'Success',
              message: 'Cancelled in 3S',
              type: 'success'
            });
            this.isForm = false;
            this.resetForm();
          } else {
            this.loading = false;
            return false;
          }
      })
    },
    editCardPost(){
      this.$refs.cardForm.validate(async (valid) => {
        if (valid) {
            this.loading = true;
            let params = {
              ...this.cardForm,
              cardAsn:this.cardForm.cardAsn?this.cardForm.cardAsn.replace(/\s+/g,""):''
            }
            let {data} = await this.$Server.post("/ucenter/web/credit/card/edit",params,{
              showErr: true
            }).catch(err => {
              this.loading = false;
            });
            this.loading = false;
            this.$notify({
              title: 'Success',
              message: 'Cancelled in 3S',
              type: 'success'
            });
            this.isForm = false;
            this.resetForm();
          } else {
            return false;
          }
      })
    },
    async delCardPost(){
      let params = {
        id:this.cardForm.id
      }
      const { data } = await this.$Server.post("/ucenter/web/credit/card/del",params,{
        showErr: true
      }).catch(err => {
        this.loading = false;
      });
      this.$notify({
        title: 'Success',
        message: 'Cancelled in 3S',
        type: 'success'
      });
      this.isForm = false;
      this.resetForm();
    },
    resetForm(){
      // 重置表单
      this.cardForm = {
        cardAsn: null,
        cvv: null,
        month: null,
        year: null,
        date:null
      };
      this.getCardList();
    },
    async getCardList(){
      this.loading = true;
      const { data } = await this.$Server.get("/ucenter/web/credit/card", {
        showErr: true
      }).catch(err => {
        this.loading = false;
      });
      if(data.code == 0&&data.data.length>0){
        this.cardList = data.data;
        this.cardInfo = data.data?data.data[0]:'';
        this.checkList = [1]
        console.log(data,'获取卡列表')
      }
      this.loading = false;

    },
    async getCoins() {
      const { data } = await this.$Server.get("/ucenter/web/car/coin", {
        showErr: true
      });
      const {
        coinList = [],
        fiatList = []
      } = data.data;

      this.coins = coinList||[];
      this.checkCoin = coinList[0];

      this.fiats = fiatList;
      this.checkFiat = fiatList[0];
    },
    onCoinChange($event) {
      this.coinVisible = false;
      if ($event.id === this.checkCoin.coinUnit) return;

      this.checkCoin = $event;
      this.getRate();
    },
    onFiatChange($event) {
      this.fiatVisible = false;
      if ($event.id === this.checkFiat.name) return;

      this.checkFiat = $event;
      console.log($event,'-------')
      this.getRate();
    },
    async getRate(s) {
      const coinName = this.checkCoin.coinUnit;
      const fiatName = this.checkFiat.name;
      const { data } = await this.$Server.post("/ucenter/web/card/trade/queue/rate", {
        coin: coinName,
        fiat: fiatName
      });
      console.log('汇率---',data.data)
      this.rate = data.data;
      this.timeDown = 30;

      if (this.fiatValue) {
        this.coinValue = Number(this.fiatValue * (1 / this.rate)).toFixed(2);
      }

      if (timer) {
        clearTimeout(timer);
        timer = null;
      }

      this.setTimeDown();
    },
    setTimeDown() {
      if (this.timeDown == 0) {
        timer = null;
        this.getRate();
        return;
      }

      this.timeDown--;

      timer = setTimeout(this.setTimeDown, 1000);
    },
    onChange($event, key, type) {
      const value = $event.target.value.trim();

      if (type == 'blur') {
        let num = Number(value);
        if (num < 100) {
          num = 100;
          this.$message.warning(this.$t('bankTransfer.t20') + 100);
        } else if (num > 5000) {
          num = 5000;
          this.$message.warning(this.$t('bankTransfer.t21') + 5000);
        }
        this[key] = num;
      } else if(isNaN(value)){
        return;
      }

      if (key == 'fiatValue') {
        this.coinValue = Number(this.fiatValue *  ( 1 / this.rate)).toFixed(2);
      } else {
        this.fiatValue = Number(this.coinValue * ( 1 / this.rate)).toFixed(2);
      }
    },
    async onBuy() {
      if (this.getDisabled) return;

      const coinName = this.checkCoin.coinUnit;
      const fiatName = this.checkFiat.name;
      const { data } = await this.$Server.post('/ucenter/web/card/trade/queue', {
        coin: coinName,
        fiat: fiatName
      }, { showErr: true });

      this.isAuth = {
        email: data.data.email,
        kyc: data.data.kyc
      };
      this.visible = true;
    },
    async onBuyNow() {
      let params = {
        amount:this.fiatValue, //法币数量
        cardId:this.cardInfo.id, //卡id
        channelType:'Credit/DebitCard', //卡类型
        coin:this.checkCoin.coinUnit,//购买币种
        fiat:this.checkFiat.name,//法币名称
      };
      this.loading = true;
      const { data } = await this.$Server.post('/ucenter/web/pay/tend/buy', params, { showErr: true });
      if(data.data.payUrl){

        this.$router.push({path:"/cardBuyCoins/orderStatus", query:data.data})
        this.loading = false;
        this.fiatValue = null;
      }else{
        this.loading = false;
      }
    }
  },
  beforeDestroy() {
    if (timer) clearTimeout(timer);
  }
};
</script>

<style lang="less" scoped>
.headlink{
  display:inline-block;
  margin-left: 20px;
}
/deep/.el-checkbox,.editView{
  width: calc(100% - 34px);
  border:1px solid rgba(0, 0, 0, 0.15);
  border-radius:8px;
  padding:16px;
  margin-bottom: 8px;
  margin-right:0;
  &:last-child{ margin-bottom:0}

  .title{
    font-size: 14px;
    line-height: 21px;
    color:rgba(0, 0, 0, 0.85);
    margin-bottom: 2px;
  }
  .intro{
    font-size: 12px;
    color:rgba(0, 0, 0, 0.45);
    margin-bottom: 2px;
  }
  .cardnumber{
    font-size: 12px;
    color:rgba(0, 0, 0, 0.45);
  }
  &.is-checked{
    border-color:var(--border-primary-color);
  }
  .el-checkbox__input{
    float: right;
    height: 50px;
  }
  .el-checkbox__label{
    float: left;

  }
}
.selectCard{
  padding:20px 0;
  /deep/.el-checkbox{
    .el-checkbox__label{
      padding-left:0
    }
  }
}
.edit{
  // width: 480px;
  // position: relative;
  // left: -24px;
  // top:-24px;
}
.editView{
  display: flex;
  justify-content: space-between;
  border:0;
  border-radius:0;
  margin-bottom: 0;
  border-bottom:1px solid #F4F6F8;
  &:hover{
    cursor: pointer;
    background: rgba(0,0,0,0.02);
  }
}
.edit{
  .editView{
    padding:20px 24px;
    width:calc(100% - 48px)
  }
}
.menus {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #222533;
  gap: 48px;

  a {
    color: inherit;
  }
}

.formCard {
  width: 526px;
  border-radius: 8px;
  border: 1px solid rgba(0, 0, 0, 0.15);
  background: #fff;
  box-sizing: border-box;
  padding: 40px 48px 48px 48px;
  margin: 40px auto;

  .cell {
    margin-bottom: 24px;
    .intro{
      line-height: 20px;
    }
  }

  .lb {
    font-size: 14px;
    color: rgba(0, 0, 0, 0.45);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .txtField {
    display: flex;
    gap: 5px;
    height: 64px;
    box-sizing: border-box;
    padding: 10px;
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 32px;
    margin-top: 10px;
    position: relative;

    input {
      width: 100%;
      border: none;
      background: transparent;
    }

    .suf {
      display: flex;
      gap: 4px;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      min-width: 94px;
      height: 100%;
      padding: 0 10px;
      box-sizing: border-box;
      font-size: 14px;
      color: rgba(0, 0, 0, 0.85);
      border-radius: 24px;
      background: rgba(0, 0, 0, 0.04);
      cursor: pointer;

      img {
        width: 16px;
        height: 16px;
      }

      span {
        display: flex;
        align-items: center;
        gap: 6px;

        &::after {
          content: '';
          display: block;
          width: 0;
          height: 0;
          border-style: solid;
          border-width: 5px 5px 0 5px;
          border-color: rgba(0, 0, 0, 0.25) transparent transparent transparent;
        }
      }
    }
  }

  .tps {
    font-size: 12px;
    color: rgba(0, 0, 0, 0.45);
    margin-top: 10px;

    span {
      color: rgba(0, 0, 0, 0.85);
    }
  }

  .idCard {
    height: 60px;
    display: flex;
    gap: 10px;
    align-items: center;
    justify-content: space-between;
    font-size: 14px;
    color: rgba(0, 0, 0, 0.85);
    background: rgba(0, 0, 0, 0.04);
    border-radius: 8px;
    padding: 0 10px;
    margin-top: 10px;
    line-height: 20px;
    cursor: pointer;
    img {
      height: 20px;
      background: #D8D8D8;
    }

    .right{
      width:40px;
      text-align:center;
      i{
        transform: rotate(90deg);
        color: var(--font-primary-color);

      }
    }
  }
  .addCard{
    color: var(--font-primary-color);
    font-size:16px;
  }
  .btn {
    border:0;
    text-align: center;
    font-size: 14px;
    color: #fff;
    background: var(--background-primary-color);
    border-radius: 22px;
    cursor: pointer;
    height:44px;
    width:100%;
    &.disabled {
      background: #ccc;
      cursor: no-drop;
    }
  }
}

.section {
  height: 64px;
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 0 8px;
  border-bottom: 1px solid #F4F6F8;

  &:hover {
    background: rgba(0, 0, 0, 0.02);
  }

  img {
    width: 24px;
    height: 24px;
  }

  div {
    flex: 1;
    font-size: 20px;
    color: rgba(0, 0, 0, 0.85);
  }

  a {
    font-size: 14px;
    color: var(--font-primary-color);
  }
}

.foot {
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  padding: 0 16px;

  .btn {
    height: 32px;
    line-height: 31px;
    font-size: 14px;
    color: rgba(0, 0, 0, 0.85);
    padding: 0 21px;
    border-radius: 16px;
    background: rgba(0, 0, 0, 0.04);
    cursor: pointer;

    &.submit {
      color: #fff;
      background: var(--background-primary-color);
    }
  }
}

.cardForm{
  padding-top:20px;
  /deep/.el-date-editor.el-input, /deep/.el-date-editor.el-input__inner{
    width:100%;
  }
  /deep/.el-input{
    .el-input__inner{
      height: 40px;
      line-height: 40px;
      border-radius: 20px;
    }
  }
  /deep/.el-form-item{
    margin-bottom: 24px;
  }
  /deep/.el-form-item__label{
    line-height: 18px;
    color:rgba(0, 0, 0, 0.45)
  }
}
</style>
