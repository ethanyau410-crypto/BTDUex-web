<template>
  <div class="userasset_page">
    <div class="userasset_conteiner">
      <div class="top_block_wrap">
      <div class="top_block maxWidth">
        <div>
          <div class="first">
            {{ $t("userasset.t1") }}
          </div>
          <div class="second">
            {{ assetsData.balance | formatNumber }} {{ assetsData.coinName
            }}<span>
              ≈
              {{ assetsData.fiatBalance | formatFiatNumber }}
              {{ gloablCurShowFiat.name }}</span
            >
          </div>
        </div>
        <div class="three">
          <div class="right_btns">
            <!-- <router-link
              :to="{ path: '/charge', query: { type: 'fiat' } }"
              class="li"
            >
              {{ $t("userasset.t2") }}
            </router-link> -->

            <div class="li active" @click.stop="onChargePop()">
              {{ $t("userasset.t2") }}
            </div>
            <div class="li" @click.stop="onWithdrawalPop()">
              {{ $t("userasset.t3") }}
            </div>
            <!-- <router-link
              :to="{ path: '/withdrawal', query: { type: 'fiat' } }"
              class="li"
            >
              {{ $t("userasset.t3") }}
            </router-link> -->
            <!-- 划转 -->
            <div class="li" @click.stop="toTransfer()">
              {{ $t("userasset.t4") }}
            </div>
            <!-- 兑换 -->
            <!-- <router-link
              v-if="globalCanConvert"
              :to="{ path: '/exchange', query: { type: 'fiat' } }"
              class="li"
            >
              {{ $t("userasset.t30") }}
            </router-link> -->
            <!-- <div v-if="globalCanConvert" class="li" @click.stop="onExchangePop()">
              {{ $t("userasset.t30") }}
            </div> -->
            <!-- 兑换不可点击 -->
            <!-- <div class="li grey" v-else @click.stop="noCantConvertPop()">
              {{ $t("userasset.t30") }}
            </div> -->
          </div>
        </div>
      </div>
      <div class="wrap_nav maxWidth sides">
        <div
          class="li"
          :class="{ active: curCoin == index }"
          v-for="(item, index) in coinList"
          :key="index"
          @click.stop="tabCoin(index, item.id)"
        >
          {{ item.name }}
        </div>
        <!-- <router-link to="/finance" class="li">{{
          $t("userasset.t5")
        }}</router-link> -->
      </div>
      </div>
      <div v-show="coinId !=3 " class="bottom_block maxWidth sides">
        <div class="bottom_top_block">
          <!-- 币币 -->
          <div class="second" v-if="curCoin == 0">
            <div class="name">{{ $t("userasset.t6") }}</div>
            <div class="value">
              {{ curTabAssets.coinAmount | formatNumber }}
              USDT
              <span>
                ≈ {{ curTabAssets.fiatAmount | formatFiatNumber }}
                {{ gloablCurShowFiat.name }}</span
              >
            </div>
          </div>
          <!-- 合约 -->
          <div class="second" v-if="curCoin == 2">
            <div class="name">{{this.$t("userasset.t36")}}</div>
            <div class="value">
              {{ assetsDataFutures.totalAsset?assetsDataFutures.totalAsset + ' USDT':'--'}}

            </div>
          </div>
          <!-- 法币 -->
          <div class="second_flex" v-if="curCoin == 1">
            <div class="second left_width" v-if="curCoin == 1">
              <div class="name">{{ $t("userasset.t7") }}</div>
              <div class="value">
                {{ curTabAssets.coinAmount | formatNumber }}
                USDT
                <span>
                  ≈ {{ curTabAssets.fiatAmount | formatFiatNumber }}
                  {{ gloablCurShowFiat.name }}</span
                >
              </div>
            </div>
            <div
              class="second"
              v-if="
                curCoin == 1 &&
                  (curTabAssets.depositAmount ||
                    curTabAssets.depositAmount === 0)
              "
            >
              <div class="name">{{ $t("userasset.t8") }}</div>
              <div class="value">{{ curTabAssets.depositAmount }} USDT</div>
            </div>
          </div>
          <!-- 兑换账户-->
          <!-- <div class="second" v-if="curCoin == 2">
            <div class="name">{{ $t("userasset.t32") }}</div>
            <div class="value">
              {{ curTabAssets.coinAmount | formatNumber }}
              USDT
              <span>
                ≈ {{ curTabAssets.fiatAmount | formatFiatNumber }}
                {{ gloablCurShowFiat.name }}</span
              >
            </div>
          </div> -->

          <div class="three" v-if="curCoin!=2">
            <div class="three_left_box">
              <!-- <div class="name">{{ $t("userasset.t9") }}</div> -->
              <input type="text" v-model.trim="keywords"
                :placeholder="$t('userasset.t9')"
                @keyup="toSearch()" />
              <i class="el-icon-search"></i>
            </div>
            <div class="hidden_asset">
              <!-- <div
                class="check_dian"
                :class="{ active: isHiddenAsset }"
                @click.stop="tabHide()"
              ></div> -->
              <el-checkbox v-model="isHiddenAsset" class="check_dian" @change="tabHide()">{{ $t("userasset.t10") }}</el-checkbox>

            </div>
          </div>
        </div>
        <!-- <div class="bottom_center_block">{{ $t("userasset.t11") }}</div> -->
        <div class="bottom_bottom_block">
          <div class="list_container">
            <div class="tit_row">
              <div class="col one">{{ $t("userasset.t12") }}</div>
              <div class="col two">{{ $t("userasset.t13") }}</div>
              <div class="col three">{{ $t("userasset.t14") }}</div>
              <!-- <div class="col foure">{{ $t("userasset.t15") }}</div> -->
              <div class="col five">{{ $t("userasset.t16") }}</div>
            </div>
            <div class="list" v-if="curShowList.length">
              <div class="li" v-for="(item, index) in curShowList" :key="index">
                <div class="col one">
                  <div v-if="!item.icon" class="icon"></div>
                  <img
                    v-if="item.icon"
                    class="icon-img"
                    :src="item.icon"
                    alt=""
                  />
                  <div class="right_box">
                    <div class="tit" v-if="curCoin == 2">USDT</div>
                    <div class="tit" v-else>{{ item.coinName }}</div>
                    <!-- <div class="desc">
                      {{ gloablCurShowFiat.symbol }}
                    </div> -->
                    <div class="desc">
                      {{ item.coinId }}
                    </div>
                  </div>
                </div>
                <div class="col two one_row">
                  {{ item.balance | formatNumber }}
                </div>

                <div class="col three">
                  <div class="first"  v-if="curCoin==2">{{ item.freeze | formatNumber }}</div>
                  <div class="first"  v-else>{{ item.frozen | formatNumber }}</div>
                  <!-- <div class="second">≈ 0.00 {{ gloablCurShowFiat.name }}</div> -->
                </div>

                <!-- <div class="col four one_row">0.000000</div> -->

                <div class="col five">
                  <!-- <div class="btn green" v-if="curType == 1">购买BTC</div>
                  <div class="btn red" v-if="curType == 2">出售BTC</div> -->
                  <div
                    class="btn blue"
                    @click.stop="toTransfer(item)"
                    v-if="curCoin != 3"
                  >
                    {{ $t("userasset.t4") }}
                  </div>
                  <!-- 兑换按钮 -->
                  <!-- 不可兑换 -->
                  <!-- <div
                    @click.stop="isShowConvertPop = true"
                    v-if="curCoin == 2 && !item.canConvert"
                    class="btn active"
                  >
                    {{ $t("userasset.t30") }}
                  </div> -->
                  <!-- 可点击 -->
                  <!-- <router-link
                    v-if="curCoin == 2 && item.canConvert"
                    :to="{ path: '/exchange', query: { type: 'fiat' } }"
                    class="btn green"
                  >
                    {{ $t("userasset.t30") }}
                  </router-link> -->
                  <div v-if="curCoin == 2 && item.canConvert" class="btn green" @click.stop="onExchangePop()">
                    {{ $t("userasset.t30") }}
                  </div>
                  <!-- </div> -->

                  <!-- 币币 -->
                  <!-- 可提币 -->
                  <div
                    v-if="curCoin == 0 && item.canWithdraw"
                    class="margin btn green" @click.stop="onWithdrawalPop({ coinId: item.coinId })">
                    {{ $t("userasset.t3") }}
                  </div>
                  <!-- <router-link
                    v-if="curCoin == 0 && item.canWithdraw"
                    :to="{
                      path: '/withdrawal',
                      query: { coinId: item.coinId }
                    }"
                    class="margin btn green"
                    >{{ $t("userasset.t3") }}</router-link
                  > -->
                  <!-- 不可提币 -->
                  <div
                    v-if="curCoin == 0 && !item.canWithdraw"
                    class="margin btn green active"
                  >
                    {{ $t("userasset.t3") }}
                  </div>
                  <!-- 可充币 -->
                  <!-- <router-link
                    v-if="curCoin == 0 && item.canRecharge"
                    :to="{ path: '/charge', query: { coinId: item.coinId } }"
                    class="btn red"
                    >{{ $t("userasset.t2") }}</router-link
                  > -->
                  <div
                    v-if="curCoin == 0 && item.canRecharge"
                    class="btn red"
                    @click.stop="onChargePop({ coinId: item.coinId })">
                    {{ $t("userasset.t2") }}
                  </div>
                  <!-- 不可充币 -->
                  <div
                    v-if="curCoin == 0 && !item.canRecharge"
                    class="btn red active"
                  >
                    {{ $t("userasset.t2") }}
                  </div>

                  <!-- 法币 -->
                  <!-- <router-link
                    v-if="curCoin == 1"
                    :to="{
                      path: '/currency/freetrade',
                      query: { type: 'sell', coinId: item.coinId }
                    }"
                    class="btn red"
                    >{{ $t("userasset.t17") }}</router-link
                  >
                  <router-link
                    v-if="curCoin == 1"
                    :to="{
                      path: '/currency/freetrade',
                      query: { type: 'buy', coinId: item.coinId }
                    }"
                    class="btn green"
                    >{{ $t("userasset.t18") }}</router-link
                  > -->
                </div>
              </div>
            </div>
            <div class="no_list_box" v-if="!curShowList.length">
              <img src="@/assets/imgs/currency/no_list.png" alt="" />
              <div class="tip_text">{{ $t("userasset.t19") }}</div>
            </div>
          </div>
        </div>
      </div>
      <div v-show="coinId==3" class="bottom_block">
        <finance :recordsType="recordsType"></finance>
      </div>
    </div>
    <!-- 订单确认框 划转 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="popTitle"
      :visible.sync="isShowOptionPop"
      custom-class="option_mask_card"
      width="484px"
      center
    >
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
              <el-select v-model="acount1Active" :placeholder="$t('admanage.t3')" @change="acount1Change">
                <div  v-for="item in acount1" :key="item.id">
                  <el-option
                    :key="item.id"
                    :label="item.label"
                    :value="item.value"
                    v-if="item.active==false"
                    >
                  </el-option>
                </div>
              </el-select>
            </div>
            <div class="rightTab">
              <div class="text"></div>
              <img
                @click.stop="tabTradeTypeNew()"
                class="transfer_icon"
                src="@/assets/Refactor/finance/7.png"
                alt=""
              />
            </div>
            <div class="select_item">
              <div class="text">{{ $t("userasset.t23") }}</div>
              <el-select v-model="acount2Active" :placeholder="$t('admanage.t3')" @change="acount2Change">
                <div  v-for="item in acount2" :key="item.id">
                  <el-option
                    :key="item.id"
                    :label="item.label"
                    :value="item.value"
                    v-if="item.active==false"
                    >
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
              <el-select
                v-model="params.coin"
                @change="tabTradeCoin"
                :placeholder="$t('userasset.t24')"
              >
                <el-option
                  v-for="item in allFiatBalance"
                  :key="item.coinName"
                  :label="item.coinName"
                  :value="item.coinName"
                >
                </el-option>
              </el-select>
            </div>
          </div>
          <div class="select_item">
            <div class="first flex">
              {{ $t("userasset.t25") }}

            </div>
            <div class="second">
              <div
                class="border_input"
                :class="{ red: checkForm && !Number(params.num) }"
              >
                <input
                  type="text"
                  @input="inputTradeNum()"
                  v-model.trim="params.num"
                />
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

          <div class="three_btn" v-if="params.num>0&&tradeBalance>0" @click.stop="transferFunc()">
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

    <!-- 暂停兑换pop -->
    <el-dialog
      :close-on-click-modal="false"
      :title="$t('userasset.t33')"
      :visible.sync="isShowConvertPop"
      custom-class="option_mask_card"
      width="390px"
      center
    >
      <div class="asset_card_block">
        <div class="first_row margin">
          由于节点维护暂停兑换,给您带来不便,敬请谅解
        </div>

        <div class="three_btn convert" @click.stop="isShowConvertPop = false">
          {{ $t("userasset.t27") }}
        </div>
      </div>
    </el-dialog>
    <withdrawalPop ref="withdrawalPop" @onRecordsType="renewRecordsType"/>
    <chargePop ref="chargePop" @onRecordsType="renewRecordsType"/>
    <exchange ref="exchange" @onRecordsType="renewRecordsType"/>

  </div>
</template>

<script>
import VueElementLoading from "vue-element-loading";
import myUtils from "@/lib/utils/myutils.js";
import finance from "@/page/finance";
import withdrawalPop from "@/components/dialog/withdrawal.vue";
import chargePop from "@/components/dialog/charge.vue";
import exchange from "@/components/dialog/exchange.vue";
export default {
  components:{
    VueElementLoading,
    finance,
    withdrawalPop,
    chargePop,
    exchange,
  },
  data() {
    return {
      loading:false,
      acount1:[
        {
        id:0,
        value:'fb',
        label:this.$t("userasset.t22"),
        active:false
      },
      {
        id:1,
        value:'bb',
        label:this.$t("userasset.t21"),
        active:false
      },{
        id:2,
        value:'ub',
        label:this.$t("userasset.t35"),
        active:true
      }],
      acount2:[
      {
        id:0,
        value:'fb',
        label:this.$t("userasset.t22"),
        active:false
      },
      {
        id:1,
        value:'bb',
        label:this.$t("userasset.t21"),
        active:true
      },{
        id:2,
        value:'ub',
        label:this.$t("userasset.t35"),
        active:false
      }],
      acount1Active:'bb',
      acount2Active:'ub',
      recordsType: 0,
      // 划转资金余额
      //1.切换币种查询，
      // 2.切换划转方向查询
      tradeBalance: "",
      isFirstTrade: true,
      isShowOptionPop: false,
      isShowConvertPop: false,
      globalCanConvert: true,
      popTitle: this.$t("userasset.t28"),
      curCoin: 0, //tab栏当前币种
      allFiatBalance: [], //法币列表余额
      allCoinBalance: [], //币币列表余额
      coinList: [
        { id: 0, name: this.$t("userasset.t21") },
        { id: 1, name: this.$t("userasset.t22") },
        // { id: 2, name: this.$t("userasset.t31") },
        { id: 4, name: this.$t("userasset.t35")},
        { id: 3, name: this.$t("userasset.t5") }
      ],
      coinId: 0,
      assetsData: {},
      assetsDataFutures:{},
      curTabAssets: {},
      curShowList: [], //币种资产列表
      keywords: "", //搜索框
      isHiddenAsset: false, //是否隐藏资产
      // currentPage: 5, //分页
      //划转参数
      params: {
        coin: "",
        direction: "bb_ub",
        num: ""
      },

      curTradeCoinItem: {}, //当前划转币种
      checkForm: false
    };
  },
  watch: {
    isShowOptionPop(value) {
      if (!value) {
        this.checkForm = false;
        // this.params.direction = "bb_ub";
        this.params.num = "";
      }
    }
  },
  mounted() {
    this.$nextTick(()=>{
      let currentQueryParams = this.$route.query
      console.log(currentQueryParams,"currentQueryParams")
      if(currentQueryParams.isTransfer){
        window.history.replaceState(null, null, "/userasset");
        this.isShowOptionPop = true;
      }
    });
  },
  methods: {
    acount1Change(value){
      this.acount1Active = value;
      let activeId = 0;
      this.acount2.map(item=>{
        if(item.value == value){
          item.active = true;
          activeId = item.id
        }else{
          item.active = false;
        }
      })
      this.acount2Active = value
      if(this.acount2Active == value){
        this.acount2Active = activeId>=2?this.acount2[activeId-1].value:this.acount2[activeId+1].value
      }
      this.params.direction = value +'_'+this.acount2Active;
      console.log(this.params.direction)
      this.queryTradeBalance();
    },
    acount2Change(value){
      this.acount2Active = value;
      let activeId = 0;
      this.acount1.map(item=>{
        if(item.value == value){
          item.active = true;
        }else{
          item.active = false;
        }
      })
      if(this.acount1Active == value){
        this.acount1Active = activeId>=2?this.acount1[activeId-1].value:this.acount1[activeId+1].value
      }
      this.params.direction = this.acount1Active+'_'+value
      console.log(this.params.direction)
      this.queryTradeBalance();
    },
    renewRecordsType(type){
      console.log(type,"=====recordsType=")
      this.recordsType = type;
      this.curCoin = 3;
      this.coinId = 3;
    },
    noCantConvertPop() {
      this.isShowConvertPop = true;
    },
    // 查询划转余额
    queryTradeBalance() {
      var that = this;
      console.log(this.params.direction)
      var sendParams = {};
      if (this.params.direction == "fb_bb"||this.params.direction == "fb_ub") {
        //法币
        sendParams.type = 1;
      }else if(this.params.direction == "ub_bb"||this.params.direction == "ub_fb"){
        sendParams.type = 2;
      } else {
        sendParams.type = 0;
      }

      sendParams.coin = this.params.coin;
      sendParams.fiat = this.gloablCurShowFiat.name.toLowerCase();
      console.log("2222sendParams", sendParams);
      if(this.acount1Active == "ub"){
        this.getAssetInfoData()
      }else{
        that.loading = true;
        // tradeBalance
        that.$Server
        .post("/ucenter/web/asset/balance", sendParams)
        .then(res => {
          that.loading = false;
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            console.log("resData", resData);
            that.tradeBalance = resData.balance;
            // if (value) {
            //   this.curTabAssets = resData;
            // } else {
            //   this.assetsData = resData;
            // }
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

    // 币币/法币切换
    tabCoin(value, id) {
      this.curCoin = value;
      this.coinId = id;
      this.curShowList = [];
      if (id == 1) {
        this.getTabAssets("fiat");
        this.getAssetList();
        this.params.direction = "fb_ub";
        this.acount1Active = "fb";
        this.acount2Active = "ub";


      } else if (id == 0) {
        this.getTabAssets("coin");
        this.getAssetList();
        this.params.direction = "bb_ub";
        this.acount1Active = "bb";
        this.acount2Active = "ub";

      } else if (id == 2) {
        console.log("进入兑换------------");
        this.getTabAssets();
        // this.getExchangeList();
        //兑换getTabAssets
      }else if(id == 4){
        // this.getTabAssets("futures");
        this.getAssetInfo();
        this.params.direction = "ub_bb";
        this.acount1Active = "ub";
        this.acount2Active = "bb";
        // this.getAssetInfoData();

      }
      if(id!=4){
        this.acount1=[
        {
          id:0,
          value:'fb',
          label:this.$t("userasset.t22"),
          active:false
        },
        {
          id:1,
          value:'bb',
          label:this.$t("userasset.t21"),
          active:false
        },{
          id:2,
          value:'ub',
          label:this.$t("userasset.t35"),
          active:true
        }]
        this.acount2=[
        {
          id:0,
          value:'fb',
          label:this.$t("userasset.t22"),
          active:false
        },
        {
          id:1,
          value:'bb',
          label:this.$t("userasset.t21"),
          active:true
        },{
          id:2,
          value:'ub',
          label:this.$t("userasset.t35"),
          active:false
        }]
      }else{
        this.acount1=[
          {
          id:0,
          value:'fb',
          label:this.$t("userasset.t22"),
          active:false
        },
        {
          id:1,
          value:'bb',
          label:this.$t("userasset.t21"),
          active:true
        },{
          id:2,
          value:'ub',
          label:this.$t("userasset.t35"),
          active:false
        }]
        this.acount2=[
          {
          id:0,
          value:'fb',
          label:this.$t("userasset.t22"),
          active:false
        },
        {
          id:1,
          value:'bb',
          label:this.$t("userasset.t21"),
          active:false
        },{
          id:2,
          value:'ub',
          label:this.$t("userasset.t35"),
          active:true
        }]
      }
      // if (value) {
      //   this.params.direction = "fb_bb";
      // } else {
      //   this.params.direction = "bb_fb";
      // }
    },
    toSearch() {
      if (this.curCoin == 2) {
        // this.getExchangeList();
      } else if(this.curCoin != 2){
        this.getAssetList();
      }
    },
    async getAssetInfo(){
      // /uswap/api/assets
     let {data} = await this.$Server.post("/uswap/api/assets");
     this.$store.commit("user/saveAssetsAll", data.data);
     console.log(data.data,'币种列表')
     this.curShowList = data.data.wallets
     this.allFiatBalance = data.data.wallets
     this.assetsDataFutures = data.data
    },
    async getAssetInfoData(){
    this.loading = true;

      // ​/uswap​/api​/
     let {data} = await this.$Server.post("/uswap/api/swapAvailableAsset");
     this.tradeBalance = data.data.balance;
     this.params.coin = data.data.balanceUnit
    //  this.curTradeCoinItem.coinName = data.data.balanceUnit
     this.$store.commit("user/saveAssets", data.data);
     this.loading = false

    },
    //兑换资产列表
    getExchangeList(type) {
      var that = this;
      var sendParams = {};
      if (this.keywords) {
        sendParams.keywords = this.keywords;
      }
      sendParams.hideSmall = this.isHiddenAsset ? 1 : 0;
      console.log("", sendParams);
      that.$Server
        .post("/ucenter/web/convert/convertAssetList", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            console.log("兑换资产列表resData-----------", resData);
            if (!type) {
              that.allCoinBalance = resData;
              that.curShowList = resData;
              that.params.coin = that.curShowList[0].coinName;
              this.curTradeCoinItem = that.curShowList[0];
            }
            if (type == "first") {
              var hasOpen = resData.some(ele => {
                return ele.canConvert == true;
              });
              this.globalCanConvert = hasOpen;
            }
          } else {
            that.$message.error(res.data.message);
          }
        });
    },
    // 隐藏切换
    tabHide() {
      // this.isHiddenAsset = !this.isHiddenAsset;
      this.getAssetList();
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
      if(this.acount1Active!="ub"){
        this.getFiatList();
      }

    },
    tabTradeType() {
      if (this.params.direction == "bb_fb") {
        this.params.direction = "fb_bb";
        this.allFiatBalance.forEach(ele => {
          if (ele.coinName == this.params.coin) {
            this.curTradeCoinItem = ele;
          }
        });
      } else {
        this.params.direction = "bb_fb";
        this.allCoinBalance.forEach(ele => {
          if (ele.coinName == this.params.coin) {
            this.curTradeCoinItem = ele;
          }
        });
      }
      this.queryTradeBalance();
      this.params.num = "";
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
      return this.params.num; //返回符合要求的文本（为数字且最多有带2位小数）
    },

    //全部划转
    allTrade() {
      // this.params.num = this.curTradeCoinItem.balance;
      this.params.num = this.tradeBalance;
    },
    // 切换划转币种
    tabTradeCoin(val) {
      this.allFiatBalance.forEach(ele => {
        if (ele.coinName == val) {
          this.curTradeCoinItem = ele;
        }
      });
      this.params.num = "";
      this.queryTradeBalance();
    },

    // 划转按钮
    toTransfer(item) {
      // if (this.curCoin) {
      //   this.params.direction = "fb_bb";
      // } else {
      //   this.params.direction = "bb_fb";
      // }

      // 列表划转
      if (item) {
        this.curTradeCoinItem = item;
        this.params.coin = item.coinName;
        this.isShowOptionPop = true;
      } else {
        // 头部划转
        if (this.curCoin) {
          this.curTradeCoinItem = this.allFiatBalance[0];
          this.params.coin = this.allFiatBalance[0].coinName;
        } else {
          this.curTradeCoinItem = this.allCoinBalance[0];
          this.params.coin = this.allCoinBalance[0].coinName;
        }
        this.isShowOptionPop = true;
      }

      //查询划转余额
      this.queryTradeBalance();
    },

    // 获取总资产
    getAssets() {
      var that = this;
      var sendParams = {};

      // sendParams.fiat = this.gloablCurShowFiat.name.toLowerCase();
      sendParams.fiat = this.gloablCurShowFiat.name.toUpperCase();
      sendParams.coin = "USDT";
      console.log("333---- sendParams", sendParams);
      that.$Server
        .post("/ucenter/web/asset/balance", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};
            this.assetsData = resData;
            console.log("333----  this.assetsData", resData);
            // }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 获取比比资产或法币资产
    getTabAssets(value) {
      var that = this;
      var sendParams = {};

      if (value == "coin") {
        sendParams.type = 0;
        sendParams.coin = "USDT";
      } else if (value == "fiat") {
        sendParams.coin = "USDT";
        sendParams.type = 1;
      } else if (value == "futures"){
        sendParams.coin = "USDT";
        sendParams.type = 4;
      }
       else {
        sendParams.coin = "USDT";
        sendParams.type = 2;
      }
      sendParams.fiat = this.gloablCurShowFiat.name.toUpperCase();

      that.$Server
        .post("/ucenter/web/asset/convert", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            console.log("resData-------------", resData);
            this.curTabAssets = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 所有资产列表
    getAssetList() {
      // 兑换-划转，-无需调此接口
      if (this.curCoin == 2 || this.curCoin == 3) {
        return;
      }
      var that = this;
      var sendParams = {};
      if (this.keywords) {
        sendParams.keywords = this.keywords;
      }

      sendParams.type = this.curCoin;
      sendParams.hideSmall = this.isHiddenAsset ? 1 : 0;
      console.log("所有资产列表-sendParams", sendParams);

      that.$Server.post("/ucenter/web/asset/query", sendParams).then(res => {
        if (res.data.code == 0) {
          var resData = res && res.data && res.data.data ? res.data.data : [];
          console.log("resData", resData);
          if (sendParams.type == 1) {
            that.allFiatBalance = resData;
          } else {
            that.allCoinBalance = resData;
          }
          that.curShowList = resData;
          console.log(that.curShowList,'币种列表')

          if (!sendParams.keywords) {
            that.params.coin = that.curShowList[0].coinName;
            that.curTradeCoinItem = that.curShowList[0];
          }
        } else {
          that.$message.error(res.data.message);
        }
      });
    },

    // 法币资产列表
    getFiatList() {
      var that = this;
      var sendParams = {};
      sendParams.type = 1;
      sendParams.hideSmall = 0;

      console.log("法币资产列表-sendParams", sendParams);
      that.$Server.post("/ucenter/web/asset/query", sendParams).then(res => {
        if (res.data.code == 0) {
          var resData = res && res.data && res.data.data ? res.data.data : [];

          that.allFiatBalance = resData;

          if (
            this.isFirstTrade &&
            this.$route.query.isTrade &&
            this.$route.query.isTrade == "fb_bb"
          ) {
            this.curCoin = 1;
            this.params.direction = "fb_bb";
            this.toTransfer();
            this.isFirstTrade = false;
          }

          // 自选交易-出售-划转
          // if (that.$route.query.type && that.$route.query.type == "trade") {
          //   setTimeout(() => {
          //     that.toTransfer();
          //   }, 3000);
          // }
        } else {
          that.$message.error(res.data.message);
        }
      });
    },

    // 划转接口
    transferFunc: myUtils.throttle(async function () {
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
                this.transferFace();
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
      console.log("this.params", this.params);
      if (!this.params.coin) {
        this.$message.error(this.$t("userasset.t345"));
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
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.$message.success(this.$t("userasset.t37"));
            that.isShowOptionPop = false;


            if (that.curCoin == 0) {
              this.getTabAssets("coin");
            } else if (that.curCoin == 1) {
              this.getTabAssets("fiat");
            }
            if(this.curCoin==4){
              this.getAssetInfo()
            }else{
              that.getAssets();
              //底部货币列表
              that.getAssetList();
              // 法币余额列表，划转弹窗内部数据
              this.getFiatList();
            }

          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          that.loading = false;
          // that.$message.error(that.$t("http.t1"));
        });
    },
    onWithdrawalPop(obj){
      console.log(obj)
      this.$refs.withdrawalPop.show(obj);
    },
    onChargePop(obj){
      console.log(obj)
      this.$refs.chargePop.show(obj);
    },
    onExchangePop(obj){
      this.$refs.exchange.show(obj);
    }
  },
  created() {
    if (this.$route.query.type && this.$route.query.type == 2) {
      this.curCoin = 1;
      this.params.direction = "fb_bb";
      this.coinId = this.$route.query.type
    }else if(this.$route.query.type){
      this.coinId = this.$route.query.type
      this.curCoin = this.$route.query.type;
    }

    // 获取头部兑换按钮状态
    // 查询兑换列表,根据每项的禁用状态,判断是否置灰顶部兑换按钮
    // 只有在兑换相关页面才调用此接口，避免理财账户等页面报错
    // if (!this.$route.query.menu || this.$route.query.menu == 2) {
    //   this.getExchangeList("first");
    // }

    // 头部总资产
    this.getAssets();
    //币币总资产
    this.getAssetList();
    //获取币币资产
    this.getTabAssets("coin");
    //获取法币资产，// 法币余额列表，划转弹窗内部数据使用
    this.getFiatList();
  }
};
</script>
<style lang="less" scoped>
.userasset_page {
  box-sizing: border-box;
  background-color: #fff;
  .userasset_conteiner {
    .top_block_wrap{
      box-shadow: 0px 1px 2px rgba(0,0,0,0.12);
    }
    .top_block {
      // padding: 40px 16px;
      padding:0 16px;
      margin: 0 auto;
      height: 174px;
      border-radius: 9px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .first {
        font-size: 14px;
        font-weight: 500;
        color: #1c1c1c;
        line-height: 17px;
        margin-bottom: 8px;
      }
      .second {
        font-size: 40px;
        font-weight: bold;
        color: rgba(0,0,0,0.85);
        line-height: 60px;
        span {
          font-size: 24px;
          font-weight: 400;
          color: rgba(0,0,0,0.85);
          line-height: 29px;
        }
      }
      .three {
        .right_btns {
          display: flex;
          align-items: center;
          .li {
            margin-left: 15px;
            background: rgba(0, 0, 0, 0.04);
            font-size: 14px;
            word-break: break-word;
            white-space: nowrap;
            font-weight: normal;
            color: rgba(0, 0, 0, 0.85);
            line-height: 22px;
            cursor: pointer;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 0 10px;
            height: 32px;
            border-radius: 4px;
            &.active{
              background-color: var(--background-primary-color);
              color: #fff;
            }
            &:hover{
              opacity: 0.85;
            }
            &.grey {
              background-color: #b9b9b9;
            }
          }
        }
      }
    }
    .wrap_nav{
      display: flex;
      padding:0 16px;
      .li+.li{
        margin-left: 48px;
      }
      .li{
        font-size: 14px;
        font-family: DIN-Regular, DIN;
        font-weight: 400;
        color: rgba(0,0,0,0.45);
        line-height: 17px;
        padding-bottom: 16px;
        border-bottom: 2px solid transparent;
        cursor: pointer;
        &.active{
          color: rgba(0,0,0,0.85);
          border-color: var(--border-primary-color);
        }
      }
    }
    .bottom_block {
      .bottom_top_block {
        padding: 24px 0;
        padding-bottom: 0;
        box-sizing: border-box;
        width: 100%;
        min-height: 174px;
        .second {
          margin: 0 0 43px;
          .name {
            font-size: 14px;
            font-weight: 400;
            color: rgba(0,0,0,0.85);
            line-height: 17px;
            margin-bottom: 4px;
          }
          .value {
            font-size: 24px;
            font-weight: bold;
            color: rgba(0,0,0,0.85);
            line-height: 36px;
            span {
              font-size: 24px;
              font-weight: 400;
              color: rgba(0,0,0,0.85);
              line-height: 29px;
            }
          }
        }
        .second_flex {
          display: flex;
          .left_width {
            margin-right: 30px;
            min-width: 400px;
          }
        }
        .three {
          display: flex;
          align-items: center;
          .three_left_box {
            margin-right: 55px;
            width: 400px;
            display: flex;
            align-items: center;
            width: 240px;
            height: 40px;
            background: rgba(0,0,0,0.04);
            border-radius: 20px;
            position: relative;
          }
          .name {
            font-size: 14px;

            font-weight: 500;
            color: rgba(0,0,0,0.85);
          }
          input {
            margin: 0 34px 0 12px;
            padding: 0 10px;
            box-sizing: border-box;
            width: 266px;
            height: 32px;
            border: none;
            outline: none;
            background: transparent;
            border-radius: 4px;
            font-size: 14px;
            font-weight: normal;
            line-height: 22px;
            &::placeholder{
              color: rgba(0,0,0,0.25);
            }
          }
          i{
            position: absolute;
            right: 12px;
            color: rgba(0,0,0,0.45);
          }
          .hidden_asset {
            display: flex;
            align-items: center;
            font-size: 14px;
            font-family: DIN-Regular, DIN;
            font-weight: 400;
            color: rgba(0,0,0,0.85);
            margin-left: 0px;
            .check_dian {
              display: flex;
              align-items: center;
              /deep/ .el-checkbox__inner{
                width: 16px;
                height: 16px;
                border-radius: 2px;
                &::after{
                  left: 5px;
                  top: 2px;
                }
              }
              /*  */
              /* background: #FFFFFF;
              border: 1px solid rgba(0,0,0,0.15);
              box-sizing: border-box;
              margin-right: 6px; */
              /* &.active {
                background-color: #0053FF;
              } */
            }
          }
        }
      }
      .bottom_center_block {
        padding: 0 24px;
        box-sizing: border-box;
        width: 100%;
        height: 50px;
        line-height: 50px;
        background: #e7eeff;
        font-size: 14px;

        font-weight: 500;
        color: #333333;
      }
      .bottom_bottom_block {
        background: #ffffff;
        border-radius: 0px 0px 9px 9px;
        .list_container {
          /* padding: 26px 24px; */
          box-sizing: border-box;
          width: 100%;
          .tit_row {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            border-bottom: 1px solid #F4F6F8;
            .col {
              font-size: 14px;
              font-weight: 400;
              color: rgba(0,0,0,0.45);
              line-height: 17px;
              padding: 16px 0;
              &.five {
                text-align: right;
                // padding-right: 10px;
              }
            }
          }
          .one {
            flex: 2;
            /* width: 256px; */
          }
          .two {
            flex: 1;
            /* width: 256px; */
          }
          .three {
            flex: 1;
          }
          .foure {
            flex: 1;
            width: 108px;
          }
          .five {
            // flex: 1;
            width: 250px;
          }
          .no_list_box {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            img {
              margin-top: 100px;
              width: 95px;
            }
            .tip_text {
              margin: 24px 0 21px;
              font-size: 12px;

              font-weight: 500;
              color: #999999;
            }
            .tip_btn {
              font-size: 14px;

              font-weight: 500;
              color:var(--font-primary-color);
            }
          }
          .list {
            width: 100%;
            .li {
              height: 86px;
              background: #ffffff;
              display: flex;
              align-items: center;
              border-bottom: 1px solid #F4F6F8;
              .one {
                display: flex;
                align-items: center;
                .icon {
                  position: relative;
                  margin-right: 14px;
                  width: 24px;
                  height: 24px;
                  background: var( --background-primary-color);
                  border-radius: 50%;
                }
                .icon-img {
                  position: relative;
                  margin-right: 14px;
                  width: 24px;
                  height: 24px;
                  border-radius: 50%;
                  overflow: hidden;
                }
                .right_box {
                  width: 210px;
                  .tit {
                    font-size: 16px;
                    font-weight: normal;
                    color: rgba(0,0,0,0.85);
                    line-height: 26px;
                  }
                  .desc {
                    font-size: 14px;
                    font-weight: 400;
                    color: rgba(0,0,0,0.45);
                    line-height: 17px;
                  }
                }
              }
              .one_row {
                font-size: 14px;
                font-weight: 400;
                color: rgba(0,0,0,0.85);
                line-height: 17px;
              }
              .three {
                .first {
                  margin-bottom: 2px;
                  font-size: 14px;
                  font-weight: 400;
                  color: rgba(0,0,0,0.85);
                  line-height: 17px;
                }

                .second {
                  font-size: 14px;
                  font-weight: 400;
                  color: rgba(0,0,0,0.85);
                  line-height: 17px;
                }
              }

              .five {
                display: flex;
                align-items: center;
                justify-content: flex-end;
                .btn +.btn {
                  margin-left: 44px;
                }
                .btn {
                  font-size: 14px;
                  font-weight: 400;
                  color: var(--font-primary-color);
                  line-height: 17px;
                  cursor: pointer;
                  /* &blue {
                    color:var(--font-primary-color);
                  } */
                  /* &.green {
                    color: #00c27a;
                  } */
                  /* &.red {
                    color: #e45555;
                  } */
                  &.active{
                    color: #FFE2E2;
                    cursor: not-allowed
                  }
                }
              }
              &.active {
                .five {
                  .btn {
                    background: #b9b9b9;
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  /deep/ .option_mask_card {
    border-radius: 12px;
    .el-dialog__header {
      padding: 22px 24px;
      padding-bottom: 0;
      text-align: left;
      .el-dialog__title {
        font-size: 20px;
        font-weight: 500;
        color: rgba(0,0,0,0.85);
        line-height: 28px;
      }
      .el-dialog__headerbtn {
        top: 26px;
        .el-dialog__close {
          font-weight: bold;
          color: #5E697B;
        }
      }
    }
    .el-dialog__body {
      padding: 24px;
      .asset_card_block {
        width: 100%;
        background-color: #ffffff;
        .first_row {
          font-size: 14px;
          font-family: DIN-Regular, DIN;
          font-weight: 400;
          color: rgba(0,0,0,0.85);
          line-height: 17px;
          &.margin {
            margin: 48px 0 82px;
            font-size: 14px;
            text-align: center;
          }
        }

        .second_row {
          margin: 24px 0 24px;
          background: #FFFFFF;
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
              color: rgba(0,0,0,0.65);
              line-height: 18px;
              width: 100%;
            }
            i{
              color: rgba(0,0,0,0.45);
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
                color: #1c1c1c;
                line-height: 20px;
                width: 100%;
                margin-bottom: 8px;
              }

            }
            .el-input__inner{
              border: none;
              background: #F9FAFD;
            }
            .select_item  + .select_item {
                .border_input{
                  padding-top: 15px;
                  padding-bottom: 0;
                  border-top: 1px solid #F4F6F8;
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
              color: #1c1c1c;
              line-height: 20px;
              &.flex {
                display: flex;
                align-items: center;
                justify-content: space-between;
                .right {
                  font-size: 14px;
                  font-weight: 400;
                  color: rgba(0,0,0,0.85);
                  line-height: 17px;
                }
              }
            }
            .second {
              width: 100%;
              height: 40px;
              background: #FFFFFF;
              .border_input {
                display: flex;
                align-items: center;
                width: 100%;
                height: 40px;
                border-radius: 4px;
                border: 1px solid #E7E9F2;
                box-sizing: border-box;
                &.red {
                  border-color: #e45555;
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
                    background: #F9FAFD;
                    font-size: 16px;
                    font-weight: 400;
                    color: rgba(0,0,0,0.85);
                    line-height: 24px;
                  }
                  .el-select__caret {
                    line-height: 32px;
                    color:var(--font-primary-color);
                  }
                }
              }
            }
          }

        }
        .isblance .first{
          display: flex;
          justify-content: space-between;
          color: #5E697B !important;
          font-weight: 400;
          b{
            color: #1c1c1c;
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
          border-radius: 4px;
          text-align: center;
          font-size: 14px;
          font-weight: 400;
          color: #FFFFFF;
          line-height: 40px;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          &.desible{
            background: var(--background-card-dark);
            cursor:default;
            color: var(--font-default-color);
          }
          &.convert {
            width: 342px;
          }
        }
      }
    }
  }
}
.fa-style{
  .userasset_page .userasset_conteiner .bottom_block .bottom_top_block .three .three_left_box{
    margin-right: 0;
    margin-left: 55px;
  }
  .userasset_page .userasset_conteiner .bottom_block .bottom_bottom_block .list_container .list .li .five .btn + .btn{
    margin-left: 0;
    margin-right: 44px;
  }
  .bottom_top_block /deep/.el-checkbox__label{
    padding-left: 0;
    padding-right: 10px;
  }
  .userasset_page .userasset_conteiner .bottom_block .bottom_bottom_block .list_container .list .li .one .icon-img{
    margin-left: 10px;
    margin-right: 0;
  }
  .userasset_page .userasset_conteiner .wrap_nav .li.active{
    margin-left: 48px;
  }
  .userasset_page .userasset_conteiner .wrap_nav .li{
    margin-left: 48px;
  }
  .userasset_page .userasset_conteiner .bottom_block .bottom_top_block .second_flex .left_width{
    margin-right: 0;
  }
  .userasset_page .userasset_conteiner .bottom_block .bottom_bottom_block .list_container .list .li .one .icon{
    margin-right: 0;
    margin-left: 10px;
  }
  .userasset_page .userasset_conteiner .bottom_block .bottom_bottom_block .list_container .tit_row .col.five{
    text-align: left
  }
  .userasset_page .userasset_conteiner .top_block .second *{
    display: inline-block;
  }
  .userasset_page .userasset_conteiner .bottom_block .bottom_top_block .second .value *{
    display: inline-block;
  }
}
</style>
