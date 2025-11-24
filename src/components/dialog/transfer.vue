<template>
  <el-dialog
    :close-on-click-modal="false"
    :title="popTitle"
    :visible.sync="localVisible"
    @close="onClose"
    @opened="onOpen"
    custom-class="option_mask_card"
    width="484px"
    center
    :append-to-body="appendToBody"
    destroy-on-close>
    <div class="asset_card_block">
      <div class="first_row">{{ $t("userasset.t20") }}</div>

      <div class="second_row">
        <!-- <div class="left_section">
            <div class="text">{{ $t("userasset.t29") }}</div> -->
        <!-- <div class="transfer_icon"></div> -->
        <!-- <i class="el-icon-bottom"></i>
            <div class="text">{{ $t("userasset.t23") }}</div>
          </div> -->
        <div class="right_section">
          <div class="select_item">
            <div class="text">{{ $t("userasset.t29") }}</div>
            <el-select :value="acount1Active" :placeholder="$t('admanage.t3')" @change="acount1Change">
              <div v-for="item in filteredAcount1" :key="item.id">
                <el-option :key="item.id" :label="item.label" :value="item.value">
                </el-option>
              </div>
            </el-select>
          </div>
          <div class="rightTab">
            <div class="text"></div>
            <!-- <img @click.stop="tabTradeTypeNew()" class="transfer_icon" src="@/assets/Refactor/currency/icon-switch@2x.svg"
              alt="" /> -->
              <i class="iconfont-new icon-Frame" @click.stop="tabTradeTypeNew()"></i>
          </div>
          <div class="select_item">
            <div class="text">{{ $t("userasset.t23") }}</div>
            <el-select :value="acount2Active" :placeholder="$t('admanage.t3')" @change="acount2Change">
              <div v-for="item in filteredAcount2" :key="item.id">
                <el-option :key="item.id" :label="item.label" :value="item.value">
                </el-option>
              </div>
            </el-select>
          </div>
        </div>
      </div>

      <div class="three_row_inputs">
        <div class="select_item">
          <div class="first">{{ $t("userasset.t12") }}</div>
          <div class="second">
            <el-select v-model="params.coin"  @change="tabTradeCoin" :placeholder="$t('userasset.t24')" :disabled="isCoinDisabled">
              <el-option v-for="item in allFiatBalance" :key="item.coinName" :label="item.coinName"
                :value="item.coinName">
              </el-option>
            </el-select>
          </div>
        </div>
        <div class="select_item">
          <div class="first flex">
            {{ $t("userasset.t25") }}

          </div>
          <div class="second">
            <div class="border_input" :class="{ red: checkForm && !Number(params.num) }">
              <input type="text" @input="inputTradeNum" v-model.trim="params.num" />
              <div class="all_btn" @click.stop="allTrade()">
                {{ $t("userasset.t26") }}
              </div>
            </div>
          </div>
        </div>
        <!-- 划转余额 -->
        <div class="select_item isblance">
          <div class="first">{{ $t("userasset.t13") }} <span><b>{{ tradeBalance }}</b>
            {{ acount1Active!='ub'?curTradeCoinItem.coinName:'USDT' }}</span></div>
        </div>

      </div>
      <div class="bottom">

        <div class="three_btn" v-if="params.num > 0&&tradeBalance>0" @click.stop="transferFunc()">
          {{ $t("userasset.t27") }}
        </div>
        <div class="three_btn desible" v-else>
          {{ $t("userasset.t27") }}
        </div>
      </div>
    </div>
    <vue-element-loading
        :active="loading"
        spinner="bar-fade-scale"
        color="#07F0FF"
        size="64"
        :is-full-screen="false"
        zIndex="99"
      />
  </el-dialog>
</template>

<script>
import myUtils from "@/lib/utils/myutils.js";
import VueElementLoading from "vue-element-loading";
export default {
  name: "transferDialog",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    appendToBody: {
      type: Boolean,
      default: false
    },
    current: {
      type: Object,
      default: () => {
        return {};
      }
    }
  },
  data() {
    return {
      // isShowOptionPop: true,
      localVisible: this.visible,
      popTitle: this.$t("userasset.t28"),
      acount1: [{
        id: 0,
        value: 'fb',
        label: this.$t("userasset.t22"),
        active: false
      }, {
        id: 1,
        value: 'bb',
        label: this.$t("userasset.t21"),
        active: false
      }, {
        id: 2,
        value: 'ub',
        label: this.$t("userasset.t35"),
        active: true
      },
      {
        id: 3,
        value: 'wb',
        label: this.$t("pageContent.aiCopyAccount"),
        active: true
      }
    ],
      acount2: [{
        id: 0,
        value: 'fb',
        label: this.$t("userasset.t22"),
        active: false
      }, {
        id: 1,
        value: 'bb',
        label: this.$t("userasset.t21"),
        active: true
      }, {
        id: 2,
        value: 'ub',
        label: this.$t("userasset.t35"),
        active: false
      },
       {
        id: 3,
        value: 'wb',
        label: this.$t("pageContent.aiCopyAccount"),
        active: false
      }
    ],
      acount1Active: 'bb',
      acount2Active: 'ub',
      params: {
        coin: "",
        direction: "bb_ub",
        num: ""
      },
      curTradeCoinItem: {}, //当前划转币种
      allFiatBalance: [], //法币列表余额
      allCoinBalance: [], //币币列表余额
      curShowList:[],
      checkForm: false,
      tradeBalance:0,
      loading: true
    }
  },
  components: {
    VueElementLoading
  },
  computed: {
    isCoinDisabled() {
      return this.acount2Active == "ub" || this.acount1Active == "ub";
    },
    
    // 获取理财账户显示状态
    financeAccountVisible() {
      return this.$store.getters.financeAccountVisible;
    },
    filteredAcount1() {
      return this.acount1
    },
    filteredAcount2() {
      return this.acount2
    }
    
    // // 过滤后的账户1选项
    // filteredAcount1() {
    //   return this.acount1.filter(item => {
    //     // 如果是理财账户(wb)且理财账户不可见，则过滤掉
    //     if (item.value === 'wb' && !this.financeAccountVisible) {
    //       return false;
    //     }
    //     return true;
    //   });
    // },
    
    // // 过滤后的账户2选项
    // filteredAcount2() {
    //   return this.acount2.filter(item => {
    //     // 如果是理财账户(wb)且理财账户不可见，则过滤掉
    //     if (item.value === 'wb' && !this.financeAccountVisible) {
    //       return false;
    //     }
    //     return true;
    //   });
    // }
  },
  created() {
  },
  watch: {
    // 监听理财账户显示状态变化
    financeAccountVisible(newVal) {
      if (!newVal) {
        // 如果理财账户被隐藏，检查当前选中的账户
        this.handleFinanceAccountHidden();
      }
    },
    visible(val) {
      this.localVisible = val
      if (val && this.current.coinId) {
        this.curTradeCoinItem = this.current
      }
    }
  },
  methods: {
    onClose() {
      this.localVisible = false;
      this.$emit('close', false);

      // 重置表单参数
      this.params = {
        coin: "",
        direction: "bb_ub",
        num: ""
      };

      // 重置账户列表状态
      this.acount1 = [
        { id: 0, value: 'fb', label: this.$t("userasset.t22"), active: false },
        { id: 1, value: 'bb', label: this.$t("userasset.t21"), active: false },
        { id: 2, value: 'ub', label: this.$t("userasset.t35"), active: true },
        { id: 3, value: 'wb', label: this.$t("pageContent.aiCopyAccount"), active: true }
      ];

      this.acount2 = [
        { id: 0, value: 'fb', label: this.$t("userasset.t22"), active: false },
        { id: 1, value: 'bb', label: this.$t("userasset.t21"), active: true },
        { id: 2, value: 'ub', label: this.$t("userasset.t35"), active: false },
        { id: 3, value: 'wb', label: this.$t("pageContent.aiCopyAccount"), active: false }
      ];

      // 默认选中状态
      this.acount1Active = 'bb';
      this.acount2Active = 'ub';

      // 清空当前币种和余额信息
      this.curTradeCoinItem = {};
      this.allFiatBalance = [];
      this.curShowList = [];
      this.tradeBalance = 0;
      this.checkForm = false;

      // 重置加载状态
      setTimeout(() => {
        this.loading = true
      }, 100)
    },

    onOpen() {
      this.getAssetList();
      // 获取理财账户显示配置
      this.getFinanceAccountConfig();
    },
    
    // 获取理财账户显示配置
    async getFinanceAccountConfig() {
      try {
        await this.$store.dispatch('app/getFinanceAccountControl');
      } catch (error) {
        console.error('获取理财账户配置失败:', error);
        // 接口调用失败时不影响正常功能，使用默认配置
      }
    },
    
    // 处理理财账户被隐藏的情况
    handleFinanceAccountHidden() {
      // 检查当前选中的账户1是否是理财账户
      if (this.acount1Active === 'wb') {
        // 切换到第一个可用的非理财账户
        const availableAccount = this.filteredAcount1.find(item => item.value !== 'wb');
        if (availableAccount) {
          this.acount1Active = availableAccount.value;
          this.acount1Change(availableAccount.value);
        }
      }
      
      // 检查当前选中的账户2是否是理财账户
      if (this.acount2Active === 'wb') {
        // 切换到第一个可用的非理财账户
        const availableAccount = this.filteredAcount2.find(item => item.value !== 'wb');
        if (availableAccount) {
          this.acount2Active = availableAccount.value;
          this.acount2Change(availableAccount.value);
        }
      }
    },
    acount1Change(value) {
      // let activeId = 0;
      // this.acount2.map(item => {
      //   if (item.value == value) {
      //     item.active = true;
      //     activeId = item.id
      //   } else {
      //     item.active = false;
      //   }
      // })
      console.log(222, this.acount2Active, value, this.acount1Active)
      if (this.acount2Active == value) {
        const acount1Active = JSON.parse(JSON.stringify(this.acount1Active));
        this.acount2Active = acount1Active;
        // // 找到下一个可用的账户，考虑理财账户的可见性
        // const availableAccounts = this.filteredAcount2.filter(item => item.value !== value);
        // if (availableAccounts.length > 0) {
        //   this.acount2Active = availableAccounts[0].value;
        // } else {
        //   // 如果没有可用账户，使用原逻辑作为后备
        //   this.acount2Active = activeId >= 2 ? this.acount2[activeId - 1].value : this.acount2[activeId + 1].value
        // }
      }
      this.acount1Active = value;
      this.params.num = '';
      this.params.direction = value + '_' + this.acount2Active;

      if(this.acount1Active=="ub"){
        this.allFiatBalance.forEach(ele => {
          if (ele.coinName == 'USDT') {
            this.curTradeCoinItem = ele;
          }
        });
      }
      this.queryTradeBalance();
    },
    acount2Change(value) {
      // let activeId = 0;
      // this.acount1.map(item => {
      //   if (item.value == value) {
      //     item.active = true;
      //     activeId = item.id;
      //   } else {
      //     item.active = false;
      //   }
      // })
      console.log(222, this.acount1Active, value, this.acount2Active)
      if (this.acount1Active == value) {
        const acount2Active = JSON.parse(JSON.stringify(this.acount2Active));
        this.acount1Active = acount2Active;
        // // 找到下一个可用的账户，考虑理财账户的可见性
        // const availableAccounts = this.filteredAcount1.filter(item => item.value !== value);
        // if (availableAccounts.length > 0) {
        //   this.acount1Active = availableAccounts[0].value;
        // } else {
        //   // 如果没有可用账户，使用原逻辑作为后备
        //   this.acount1Active = activeId >= 2 ? this.acount1[activeId - 1].value : this.acount1[activeId + 1].value
        // }
      }
      this.acount2Active = value;
      this.params.num = ''
      this.params.direction = this.acount1Active + '_' + value
      console.log(this.params.direction)

      // 如果目标账户是 ub，确保币种设置为 USDT
      if (this.acount2Active === 'ub') {
        this.params.coin = 'USDT';
        this.curShowList.forEach(ele => {
          if (ele.coinName === 'USDT') {
            this.curTradeCoinItem = ele;
          }
        });
      }

      this.queryTradeBalance();
    },
    // 查询划转余额
    queryTradeBalance() {
      let that = this;
      let sendParams = {};
      that.loading = true;

      if (this.params.direction.startsWith('fb')) {
        //法币
        sendParams.type = 1;
      }else if(this.params.direction.startsWith('ub')) {
        sendParams.type = 2;
      }else if(this.params.direction.startsWith('wb')) {
        sendParams.type = 3;
      } else {
        sendParams.type = 0;
      }
      sendParams.coin = this.params.coin;
      sendParams.fiat = this.gloablCurShowFiat.name.toLowerCase();

      // tradeBalance
      if(sendParams.type == 2){
        that.getAssetInfoData()
      }else{
        that.$Server.post("/ucenter/web/asset/balance", sendParams).then(res => {
            if (res.data.code == 0) {
              var resData = res && res.data && res.data.data ? res.data.data : {};
              console.log("resData", resData);
              that.tradeBalance = resData.balance;
              that.loading = false;
            } else {
              that.$message.error(res.data.message);
            }
          })
        .catch(err => {
          that.loading = false;
          // that.$message.error(that.$t("http.t1"));
        });
      }

    },
    // 划转方式切换
    tabTradeTypeNew(){
      this.params.num = null;
      if(this.acount1Active=="ub"){
        this.allFiatBalance.forEach(ele => {
          if (ele.coinName == 'USDT') {
            this.curTradeCoinItem = ele;
          }
        });
      }
      
      // 检查切换后的账户是否可见
      const canSwitchToAccount1 = this.financeAccountVisible || this.acount2Active !== 'wb';
      const canSwitchToAccount2 = this.financeAccountVisible || this.acount1Active !== 'wb';
      
      if (!canSwitchToAccount1 || !canSwitchToAccount2) {
        // 如果理财账户不可见且涉及理财账户的切换，则不执行切换
        this.$message.warning('理财账户当前不可用');
        return;
      }
      
      let getA = this.acount1Active
      let getB = this.acount2Active
      let getAData = this.acount1;
      let getBData = this.acount2;
      this.acount1Active = getB;
      this.acount1 = getBData
      this.acount2Active = getA;
      this.acount2 = getAData
      this.params.direction = this.acount1Active+'_'+this.acount2Active
      this.queryTradeBalance();
    },
    async getAssetInfoData(){
     let {data} = await this.$Server.post("/uswap/api/swapAvailableAsset");
     this.$store.commit("user/saveAssets", data.data);
     this.tradeBalance = data.data.balance;
     this.params.coin = data.data.balanceUnit
     this.loading = false;
    },
    async getAssetInfo(){
     let {data} = await this.$Server.post("/uswap/api/assets");
     this.$store.commit("user/saveAssetsAll", data.data);
    },
    // 所有资产列表
    getAssetList() {
      let that=this;
      // 兑换-划转，-无需调此接口
      let sendParams = {
        "type": 0,
      };
      that.$Server.post("/ucenter/web/asset/query", sendParams).then(res => {
        if (res.data.code == 0) {
          var resData = res && res.data && res.data.data ? res.data.data : [];
          that.allFiatBalance = resData;
          that.curShowList = resData;
          this.params.coin = 'USDT';
          that.curShowList.forEach(ele => {
            if (ele.coinName === 'USDT') {
              that.curTradeCoinItem = ele;
            }
          });
          // that.params.coin = that.curShowList[2].coinName;
          // that.curTradeCoinItem = that.curShowList[2];
          this.queryTradeBalance();

        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    // 切换划转币种
    tabTradeCoin(e) {
      this.curShowList.forEach(ele => {
        if (ele.coinName == e) {
          this.curTradeCoinItem = ele;
        }
      });
      this.params.num = "";
      this.queryTradeBalance();
    },
    // 划转输入
    inputTradeNum() {
      var reg = /^(\.*)(\d+)(\.?)(\d{0,8}).*$/g;
      if (reg.test(this.params.num)) {
        //正则匹配通过，提取有效文本
        this.params.num = this.params.num.replace(reg, "$2$3$4");
      } else {
        //正则匹配不通过，直接清空
        this.params.num = "";
      }
      if(Number(this.params.num)>Number(this.tradeBalance)){
        this.params.num = this.tradeBalance
      }
      return this.params.num
    },
    //全部划转
    allTrade() {
      // this.params.num = this.curTradeCoinItem.balance;
      this.params.num = this.tradeBalance;
    },
    // 划转接口
    transferFunc: myUtils.throttle(async function() {
      if (this.acount1Active != "bb") {
        this.transferFace();
        return;
      }
      let { data } = await this.$Server.get(
        "/ucenter/web/tradingContest/participateSpotTradingCompetition"
      );
      if (data.code === 0 && data.data.spotCompete) {
        // 判断是否在交易大赛比赛期间
        this.$confirm(
          data.data.tradingContestTips,
          this.$t("charge.t37"),
          {
            confirmButtonText: this.$t("TradingCompetitionDialog.t26"),
            cancelButtonText: this.$t("express.t19"),
            center: true,
            showClose: false
          }
        )
          .then(() => {
            this.$Server.post("/ucenter/web/tradingContest/asset/spotRemoval").then(res => {
              if (res.data.code == 0) {
                this.transferFace()
              } else{
                this.$message.error(res.data.message);
              }
            });
          })
          .catch(() => { });
      } else {
        this.transferFace();
      }
    }),
    transferFace() {
      var that = this;
      that.loading = true;
      if (!this.params.coin) {
        this.$message.error(this.$t("userasset.t35"));
      }
      if (!Number(this.params.num)) {
        this.checkForm = true;
        return;
      }
      this.params.num = Number(this.params.num);
      that.$Server
        .post("/ucenter/web/asset/transfer", this.params)
        .then(res => {
          that.loading = false;
          if (res.data.code == 0) {
            that.$message.success(this.$t("userasset.t37"));
            that.onClose();
            that.getAssetList();
            that.getAssetInfo();
            that.getAssetInfoData();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          that.loading = false;
          that.$message.error(that.$t("http.t1"));
        });
    },
  },
}
</script>

<style lang="less" scoped>
  /deep/ .option_mask_card {
    background-color: var(--background-secondary) !important;
    .el-input__inner{
      text-align: left;
    }
    border-radius: 12px;
   
    
    .el-dialog__header {
      padding: 22px 24px;
      padding-bottom: 0;
      text-align: left;
      .el-dialog__title {
        font-size: 20px;
        font-weight: 500;
        color: var(--font-dark-black);
        line-height: 28px;
      }
      .el-dialog__headerbtn {
        top: 26px;
        .el-dialog__close {
          font-weight: bold;
          color: var(--font-default-color);
        }
      }
    }
    .el-dialog__body {
      padding: 24px;
      .asset_card_block {
        width: 100%;
        background-color: var(--background-secondary);
        .first_row {
          font-size: 14px;
          font-family: DIN-Regular, DIN;
          font-weight: 400;
          color: var(--font-dark-black);
          line-height: 17px;
          &.margin {
            margin: 48px 0 82px;
            font-size: 14px;
            text-align: center;
          }
        }

        .second_row {
          margin: 24px 0 24px;
          border-radius: 8px;
          .left_section {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            padding-right: 40px;
            .text{
              font-size: 12px;
              font-family: DIN-RegularAlternate, DIN;
              font-weight: normal;
              color: var(--font-default-color);
              line-height: 18px;
              width: 100%;
            }
            i{
              color: var(--font-hint);
              margin: 8px 0;
            }
          }
          .right_section {
            display: flex;
            justify-content: space-between;
            align-items: center;
            .select_item {
              width: 42%;
              .text{
                font-size: 14px;
                font-weight: 500;
                color: var(--font-dark-black);
                line-height: 20px;
                width: 100%;
                margin-bottom: 8px;
              }

            }
            .el-input__inner{
              border: none;
              background: var(--background-input);
              text-align: left;
              border-radius: 20px;
              color: var(--font-white);
              // border: 1px solid var(--border-color);
            }
            .select_item  + .select_item {
                .border_input{
                  padding-top: 15px;
                  padding-bottom: 0;
                  border-top: 1px solid var(--border-section);
                }
              }
          }
          .rightTab{
            width: 20px;
            .text{
              height: 20px;
              margin-bottom: 8px;
            }
            img{
              width: 16px;
              height: 16px;
              cursor: pointer;
            }
            i {
              font-size: 16px;
              color: var(--text-primary-color);
              transform: rotate(90deg);
              display: block;
              cursor: pointer;
            }
          }
        }
        .three_row_inputs {
          flex: 1;
          .select_item {
            margin-top: 16px;
            &:first-child {
              margin-top: 0;
            }
            .first {
              margin-bottom: 8px;
              font-size: 14px;
              font-weight: 500;
              color: var(--font-dark-black);
              line-height: 20px;
              &.flex {
                display: flex;
                align-items: center;
                justify-content: space-between;
                .right {
                  font-size: 14px;
                  font-weight: 400;
                  color: var(--font-dark-black);
                  line-height: 17px;
                }
              }
            }
            .second {
              width: 100%;
              height: 40px;
              background: var(--background-input);
              border-radius: 20px;
              .border_input {
                display: flex;
                align-items: center;
                width: 100%;
                height: 40px;
                border-radius: 4px;
                // border: 1px solid var(--border-color);
                box-sizing: border-box;
                border-radius: 20px;
                &.red {
                  border-color: var(--status-error);
                }

                input {
                  box-sizing: border-box;
                  flex: 1;
                  padding-left: 12px;
                  line-height: 30px;
                  height: 100%;
                  outline: none;
                  border: none;
                  font-size: 14px;
                  border-radius: 4px;
                  font-weight: 500;
                  border-radius: 20px;
                  background-color: var(--background-input);
                  color: var(--font-white);
                }
                .all_btn {
                  cursor: pointer;
                  margin: 0 16px;
                  box-sizing: border-box;
                  font-size: 14px;
                  font-weight: 500;
                  font-weight: normal;
                  color: var(--font-primary-color);
                  line-height: 18px;
                }
              }
              .el-select {
                width: 100%;
                height: 40px;
                .el-input {
                  width: 100%;
                  height: 40px;
                  input {
                    padding-left: 12px;
                    box-sizing: border-box;
                    width: 100%;
                    height: 40px;
                    outline: none;
                    border-radius: 4px;
                    border: none;
                    background: var(--background-input);
                    font-size: 16px;
                    font-weight: 400;
                    color: var(--font-dark-black);
                    line-height: 24px;
                    border-radius: 20px;
                    // border: 1px solid var(--border-color);
                  }
                  .el-select__caret {
                    line-height: 32px;
                  }
                }
              }
            }
          }

        }
        .isblance .first{
          display: flex;
          justify-content: space-between;
          color: var(--font-default-color) !important;
          font-weight: 400;
          b{
            color: var(--font-dark-black);
          }
        }
        .bottom{
          margin-top: 14px;
          padding-top: 10px;
          display: flex;
          justify-content: flex-end;
        }
        .three_btn {
          width: 100%;
          height: 40px;
          background: var(--background-primary-color);
          border-radius: 20px;
          text-align: center;
          font-size: 16px;
          font-weight: 500;
          line-height: 40px;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          color: var(--font-black);
          &.desible{
            background: var(--background-input-gray);
            cursor: not-allowed;
            color: var(--font-default-color);
          }
          &.convert {
            width: 342px;
          }
        }
      }
    }
  }
</style>
