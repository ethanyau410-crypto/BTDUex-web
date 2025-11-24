<template>
  <div class="userasset_container">
    <div class="left_menu" >
      <ul>
        <li
          v-for="item in filteredMenu"
          :key="item.id"
          :class="menuIndex.id == item.id ? 'active' : ''"
          @click="reloadHtml(item)"
        >
          <img
            class="icons"
            v-if="menuIndex.id == item.id"
            :src="require(`@/assets/Refactor/menu/${item.iconActived}`)"
          />
          <img
            class="icons"
            v-else
            :src="require(`@/assets/Refactor/menu/${item.icon}`)"
          />
          {{ item.name }}
        </li>
      </ul>
    </div>
    <div class="right_main">
      <div class="right_main_title" v-if="!showEarnings">
        {{ menuIndex.name }}
      </div>
      <!-- <div class="back_old_Lev" @click="$router.push('/userasset')">
        {{ $t("information.t45") }}
      </div> -->
      <div class="right_main_list">
        <accountOverview v-if="menuIndex.id == 5"></accountOverview>
        <finance v-else-if="menuIndex.id == 3"></finance>
        <financeAccount v-else-if="menuIndex.id == 6"></financeAccount>
        <userAssetEarnings 
          v-else-if="showEarnings"
          :selected-coin-info="selectedCoinInfo"
          :coin-list="curShowList"
          :is-open="isOpen"
          :account1-options="acount1"
          :account2-options="acount2"
          :coin-options="allFiatBalance"
          :finance-account-visible="financeAccountVisible"
          @transfer-success="handleTransferSuccess"
          @refresh-assets="handleRefreshAssets"
          @refresh-fiat-list="getFiatList"
        ></userAssetEarnings>
        <div
          class="bottom_top_block"
          v-else-if="
            menuIndex.id == 0 || menuIndex.id == 1 || menuIndex.id == 4
          "
          >
          <!-- 币币 -->
          <div class="second" v-show="menuIndex.id == 0">
            <div class="name">
              {{ $t("userasset.t6") }}(USDT)
              <i v-if="isOpen" @click="open" class="el-icon-view"></i>
              <img
                v-else
                @click="open"
                class="icon-view-close"
                src="@/assets/userasset/biyan.svg"
              />
            </div>
            <div class="value-all 111">
              <div class="value" v-show="isOpen">
                {{ curTabAssets.coinAmount | formatNumber }}
                <div class="other-value">
                  ≈ {{ curTabAssets.fiatAmount | formatFiatNumber }}
                  {{ gloablCurShowFiat.name }}
                </div>
              </div>
              <div class="value" v-show="!isOpen">
                ***
              </div>

              <div class="right_btns">
                <div class="li active" @click.stop="toRouter('buyOther')">
                  {{ $t("head.nav.maibi") }}
                </div>
                <div class="li" @click.stop="toRouter('charge2')">
                  {{ $t("head.nav.chongzhi") }}
                </div>
                <div class="li" @click.stop="toRouter('withdrawal2')">
                  {{ $t("finance.t10") }}
                </div>
                <div class="li" @click.stop="toTransfer()">
                  {{ $t("ofclient.t39") }}
                </div>
              </div>
            </div>
          </div>
          <!-- 法币 -->
          <div class="second" v-show="menuIndex.id == 1">
            <div class="name">
              {{ $t("userasset.t7") }}(USDT)
              <i v-if="isOpen" @click="open" class="el-icon-view"></i>
              <img
                v-else
                @click="open"
                class="icon-view-close"
                src="@/assets/userasset/biyan.svg"
              />
            </div>
            <div class="value-all">
              <div class="value" v-show="isOpen">
                {{ curTabAssets.coinAmount | formatNumber }}
                <div class="other-value">
                  ≈ {{ curTabAssets.fiatAmount | formatFiatNumber }}
                  {{ gloablCurShowFiat.name }}
                </div>
              </div>
              <div class="value" v-show="!isOpen">
                ***
              </div>
            </div>
          </div>
          <!-- 合约 -->
          <div class="second" v-show="menuIndex.id == 4">
            <div class="name">
              {{ this.$t("userasset.t36") }}(USDT)
              <i v-if="isOpen" @click="open" class="el-icon-view"></i>
              <img
                v-else
                @click="open"
                class="icon-view-close"
                src="@/assets/userasset/biyan.svg"
              />
            </div>
            <div class="value-all">
              <div class="value value4">
                {{
                  isOpen
                    ? assetsDataFutures.totalAsset
                      ? assetsDataFutures.totalAsset
                      : "--"
                    : "***"
                }}
              </div>
              <div class="right_btns right_btns4">
                <div class="li active" @click.stop="$router.push({name:'futures',params:{lang:$route.params.lang,symbol:'BTCUSDT'}})">
                  {{ $t("home.market.jiaoyi") }}
                </div>
                <div class="li" @click.stop="toTransfer()">
                  {{ $t("ofclient.t39") }}
                </div>
              </div>
            </div>
          </div>
          <!------>
          <div class="table-list">
            <div class="check-box-boll">
              <el-checkbox v-if="menuIndex.id !== 4" v-model="isHiddenAsset" @change="tabHide">{{
                $t("userasset.t42")
              }}</el-checkbox>
              <div class="back_old_list" @click="reloadHtml({id:3})">
                <i class="el-icon-document">
                  <span calss="history-text" style="padding-left: 8px">{{
                    $t("information.t47")
                  }}</span></i
                >
              </div>
            </div>
            <div class="bottom_bottom_block">
              <div class="list_container">
                <div class="tit_row">
                  <ul>
                    <li class="col one">
                      {{ $t("userasset.t12") }}
                    </li>
                    <!--                  列表    -->
                    <li class="col two" v-if="curCoin== 4">{{ $t("future.未实现盈亏") }}</li>
                    <li class="col two">{{ $t("userasset.t41") }}</li>
                    <li class="col two">{{ $t("userasset.t13") }}</li>
                    <li class="col three">{{ $t("userasset.t14") }}</li>
                    <li class="col five" v-if="false">
                      {{ $t("userasset.t16") }}
                    </li>
                  </ul>
                </div>
                <div class="list" v-loading="listLoading">
                  <div
                    class="li"
                    v-for="(item, index) in curShowList"
                    :key="index"
                    @click="handleRowClick(item)"
                    style="cursor: pointer;"
                    >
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
                        <div class="desc" v-show="false">
                          {{ item.coinId }}
                        </div>
                      </div>
                    </div>
                    <div class="col two one_row" v-if="curCoin == 4">
                      <span v-if="isOpen">{{assetsDataFutures.unrealizedAmount|formatNumber}}</span>
                      <span v-else>***</span>
                    </div>
                    <div class="col two one_row">
                      <span v-if="isOpen">{{ countNum(item, curCoin) | formatNumber }}</span>
                      <span v-else>***</span>
                      ≈
                      <span class="value-eq">
                        <span v-if="isOpen">{{ countTransNum(item, curCoin) | formatFiatNumber }}</span>
                        <span v-else>***</span>
                        {{ gloablCurShowFiat.name }}
                      </span>
                    </div>
                    <div class="col two one_row">
                      <span v-if="isOpen">{{ item.balance | formatNumber }}</span>
                      <span v-else>***</span>
                      ≈
                      <span class="value-eq">
                        <span v-if="isOpen">{{ item.usaFiatBalance | formatFiatNumber }}</span>
                        <span v-else>***</span>
                        {{ gloablCurShowFiat.name }}
                      </span>
                    </div>

                    <div class="col three">
                      <div class="first" v-if="curCoin == 4">
                        <span v-if="isOpen">{{ item.freeze | formatNumber }}</span>
                        <span v-else>***</span>
                        ≈
                        <span class="value-eq">
                          <span v-if="isOpen">{{ item.freeze | formatFiatNumber }}</span>
                          <span v-else>***</span>
                          {{ gloablCurShowFiat.name }}
                        </span>
                      </div>
                      <div class="first" v-else>
                        <span v-if="isOpen">{{ item.frozen | formatNumber }}</span>
                        <span v-else>***</span>
                        ≈
                        <span class="value-eq">
                          <span v-if="isOpen">{{ item.frozenFiatBalance | formatFiatNumber }}</span>
                          <span v-else>***</span>
                          {{ gloablCurShowFiat.name }}
                        </span>
                      </div>
                    </div>
                    <div class="col five" v-if="false">
                      <!-- <div class="btn green" v-if="curType == 1">购买BTC</div>
                      <div class="btn red" v-if="curType == 2">出售BTC</div> -->
                      <div
                        class="btn blue"
                        @click.stop="toTransfer(item)"
                        v-if="curCoin != 2"
                      >
                        {{ $t("userasset.t4") }}
                      </div>
                      <!-- 兑换按钮 -->
                      <!-- 不可兑换 -->
                      <div
                        @click.stop="isShowConvertPop = true"
                        v-if="curCoin == 2 && !item.canConvert"
                        class="btn active"
                      >
                        {{ $t("userasset.t30") }}
                      </div>
                      <!-- 可点击 -->
                      <!-- <router-link
                        v-if="curCoin == 2 && item.canConvert"
                        :to="{ path: '/exchange', query: { type: 'fiat' } }"
                        class="btn green"
                      >
                        {{ $t("userasset.t30") }}
                      </router-link> -->
                      <div
                        v-if="curCoin == 2 && item.canConvert"
                        class="btn green"
                        @click.stop="onExchangePop()"
                      >
                        {{ $t("userasset.t30") }}
                      </div>
                      <!-- </div> -->

                      <!-- 币币 -->
                      <!-- 可提币 -->
                      <div
                        v-if="curCoin == 0 && item.canWithdraw"
                        class="margin btn green"
                        @click.stop="onWithdrawalPop({ coinId: item.coinId })"
                      >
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
                        @click.stop="onChargePop({ coinId: item.coinId })"
                      >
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
                      <router-link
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
                      >
                    </div>
                  </div>
                </div>
              </div>
              <ListNone :text="$t('userasset.t19')" v-if="!curShowList.length && !listLoading"/>
            </div>
          </div>
          <!----->
        </div>
      </div>
      <GlobalFooter :icp="false" />
    </div>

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
    <!-- 订单确认框 划转 -->
    <transferDialog :visible="transferVisible" :current="curTradeCoinItem" @close="transferVisible = false" />
    
    <withdrawalPop ref="withdrawalPop" @onRecordsType="renewRecordsType" />
    <chargePop ref="chargePop" @onRecordsType="renewRecordsType" />
    <exchange ref="exchange" @onRecordsType="renewRecordsType" />

  </div>
</template>

<script>
import accountOverview from "./accountOverview";
import finance from "./finance";
import financeAccount from "./financeAccount";
import userAssetEarnings from "./earnings/index.vue";
import myUtils from "@/lib/utils/myutils.js";
import VueElementLoading from "vue-element-loading";
import transferDialog from "@/components/dialog/transfer";

import withdrawalPop from "@/components/dialog/withdrawal.vue";
import chargePop from "@/components/dialog/charge.vue";
import exchange from "@/components/dialog/exchange.vue";
import GlobalFooter from "@/components/GlobalFooter";
import ListNone from '@/components/base/listnone.vue';



export default {
  components: {
    VueElementLoading,
    finance,
    withdrawalPop,
    chargePop,
    exchange,
    accountOverview,
    financeAccount,
    userAssetEarnings,
    GlobalFooter,
    ListNone,
    transferDialog,
    ListNone,
  },
  provide() {
    return {
      handleBackFromEarnings: this.handleBackFromEarnings
    };
  },
  data() {
    return {
      isOpen: true,
      showEarnings: false,
      selectedCoinInfo: null,
      menu: [
        {
          id: 5,
          name: this.$t("future.zhanghuzonglan"),
          icon: "icon-all.svg",
          iconActived: "icon-all-active.svg"
        },
        {
          id: 0,
          name: this.$t("userasset.t21"),
          icon: "icon-qianbao.svg",
          iconActived: "icon-qianbao-active.svg"
        },
        {
          id: 1,
          name: this.$t("userasset.t22"),
          icon: "icon-fabi.svg",
          iconActived: "icon-fabi-active.svg"
        },
        {
          id: 4,
          name: this.$t("userasset.t35"),
          icon: "icon-heyue.svg",
          iconActived: "icon-heyue-active.svg"
        },
        {
          id: 6,
          name: this.$t("pageContent.aiCopy"),
          icon: "icon-aiCopy.svg",
          iconActived: "icon-aiCopy-active.svg"
        },
        {
          id: 3,
          name: this.$t("userasset.t5"),
          icon: "icon-caiwu.svg",
          iconActived: "icon-caiwu-active.svg"
        }
      ],
      menuIndex: {
        id: 5,
        name: this.$t("future.zhanghuzonglan")
      },
      loading: false,
      acount1: [
        {
          id: 0,
          value: "fb",
          label: this.$t("userasset.t22"),
          active: false
        },
        {
          id: 1,
          value: "bb",
          label: this.$t("userasset.t21"),
          active: false
        },
        {
          id: 2,
          value: "ub",
          label: this.$t("userasset.t35"),
          active: true
        }
      ],
      acount2: [
        {
          id: 0,
          value: "fb",
          label: this.$t("userasset.t22"),
          active: false
        },
        {
          id: 1,
          value: "bb",
          label: this.$t("userasset.t21"),
          active: true
        },
        {
          id: 2,
          value: "ub",
          label: this.$t("userasset.t35"),
          active: false
        },
        {
          id: 3,
          value: "wb",
          label: this.$t("pageContent.aiCopyAccount"),
          active: false
        }

      ],
      acount1Active: "bb",
      acount2Active: "ub",
      recordsType: 0,
      isFirstTrade: true,
      isShowOptionPop: false,
      transferVisible: false,
      isShowConvertPop: false,
      globalCanConvert: true,
      popTitle: this.$t("userasset.t28"),
      curCoin: 0, //tab栏当前币种
      allFiatBalance: [], //法币列表余额
      allCoinBalance: [], //币币列表余额
      coinList: [
        { id: 0, name: this.$t("userasset.t21") },
        { id: 1, name: this.$t("userasset.t22") },
        { id: 2, name: this.$t("userasset.t31") },
        { id: 3, name: this.$t("userasset.t5") },
        { id: 4, name: this.$t("userasset.t35") }
      ],
      listLoading: false,
      coinId: 0,
      assetsData: {},
      assetsDataFutures: {},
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

      curTradeCoinItem: {} //当前划转币种
    };
  },
  computed: {
    loadingColor() {
      // 获取CSS变量的值
      return getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#3967f1';
    },
    
    // 获取理财账户显示状态
    financeAccountVisible() {
      return this.$store.getters.financeAccountVisible;
    },
    
    
    // 过滤后的菜单选项
    filteredMenu() {
      return this.menu.filter(item => {
        // 如果是AI复制账户(id: 6)且理财账户不可见，则过滤掉
        if (item.id === 6 && !this.financeAccountVisible) {
          return false;
        }
        return true;
      });
    },
    
  },
  created() {
    // 初始化路由监听    
    this.initEarningsBackHandler();

    // 检查是否需要显示现货收益页面（最高优先级）
    const currentQueryParams = this.$route.query;
    if (currentQueryParams.view === 'earnings' && currentQueryParams.coin) {
      console.log('🔄 [created] 恢复现货收益页面:', currentQueryParams.coin);
      this.showEarnings = true;
      this.selectedCoinInfo = {
        coin: currentQueryParams.coin,
        coinId: currentQueryParams.coinId
      };
      this.menuIndex = {
        id: 'earnings',
        name: '现货收益'
      };
    }
    
    if (this.$route.query.type && this.$route.query.type == 2) {
      this.curCoin = 1;
      this.params.direction = "fb_bb";
      this.coinId = this.$route.query.type;
    } else if (this.$route.query.type) {
      this.coinId = this.$route.query.type;
      this.curCoin = this.$route.query.type;
    }

    // 获取理财账户显示配置
    this.getFinanceAccountConfig();
    

    // 获取头部兑换按钮状态
    // 查询兑换列表,根据每项的禁用状态,判断是否置灰顶部兑换按钮
    // 只有在兑换相关页面才调用此接口，避免理财账户页面报错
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
    const openTransfer = localStorage.getItem('openTransfer')
    if (openTransfer && openTransfer == 1) {
      localStorage.removeItem('openTransfer')
      this.toTransfer()
    }
  },
  watch: {
    // 监听理财账户显示状态变化
    financeAccountVisible(newVal) {
      if (!newVal) {
        // 如果理财账户被隐藏，检查当前选中的账户
        this.handleFinanceAccountHidden();
        // 同时检查AI复制账户页面
        this.handleAiCopyAccountHidden();
      }
    },
    
  },
  mounted() {
    const currentQueryParams = this.$route.query;
    
    // 如果已经在created中设置了showEarnings，则不执行其他逻辑
    if (this.showEarnings) {
      console.log('🔄 [mounted] 现货收益页面已激活，跳过其他逻辑');
      return;
    }
    
    this.$nextTick(() => {
      if (currentQueryParams.isTransfer) {
        window.history.replaceState(null, null, "/userasset");
        this.isShowOptionPop = true;
      }
    });
    
    const menuNo = this.$route.query.menu;
    if (menuNo) {
      const item = this.menu.find(item => item.id == menuNo);
      item && this.handleChangeMenu(item);
    }
  },
  methods: {
    /**
     * 初始化浏览器回退按钮逻辑
     */
     initEarningsBackHandler() {
      window.addEventListener('popstate', this.handleBackFromEarnings);
    },
    /**
     * 处理浏览器回退事件
     */
    handleBackFromEarnings(event) {
      const query = { ...this.$route.query };
      if (this.showEarnings) {
        // 取消显示现货收益页面
        this.showEarnings = false;

        // 返回默认 menuIndex（这里是 id = 0）
        const defaultMenu = this.menu.find(item => item.id === 0);
        if (defaultMenu) {
          this.menuIndex = defaultMenu;
        }

        // 更新路由，移除 earnings 相关参数
        delete query.view;
        delete query.coin;
        delete query.coinId;
        this.$router.replace({ path: this.$route.path, query });

        // 阻止默认浏览器回退行为（可选）
        // event.preventDefault();
      }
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
        const availableAccount = this.acount1.find(item => item.value !== 'wb');
        if (availableAccount) {
          this.acount1Active = availableAccount.value;
        }
      }
      
      // 检查当前选中的账户2是否是理财账户
      if (this.acount2Active === 'wb') {
        // 切换到第一个可用的非理财账户
        const availableAccount = this.acount2.find(item => item.value !== 'wb');
        if (availableAccount) {
          this.acount2Active = availableAccount.value;
        }
      }
    },
    
    // 处理理财账户被隐藏的情况（AI复制账户页面）
    handleAiCopyAccountHidden() {
      // 检查当前是否在AI复制账户页面
      if (this.menuIndex.id === 6) {
        // 切换到第一个可用的菜单项（通常是账户总览）
        const availableMenuItem = this.filteredMenu.find(item => item.id !== 6);
        if (availableMenuItem) {
          this.handleChangeMenu(availableMenuItem);
          // 更新路由
          this.$router.push({ query: { menu: availableMenuItem.id } });
        }
      }
    },
    
    reloadHtml(item) {
      this.$router.push({ query: { menu: item.id } });
      this.handleChangeMenu(item);
    },
    handleChangeMenu(item) {
      this.menuIndex = item;
      this.isOpen = true;
      this.showEarnings = false; // 切换菜单时隐藏earnings
      
      // 清除路由参数中的earnings状态
      if (this.$route.query.view === 'earnings') {
        const query = { ...this.$route.query };
        delete query.view;
        delete query.coin;
        delete query.coinId;
        this.$router.replace({
          path: this.$route.path,
          query
        });
      }
      
      this.tabCoin(item.id, item.id);
    },
    countNum(item, curCoin) {
      let value1 = item.balance;
      let value2 = curCoin === 4 ? item.freeze : item.freeze;
      return new Number(value1 || 0) + new Number(value2 || 0);
    },
    countTransNum(item) {
      let value1 = item.usaFiatBalance;
      let value2 = item.frozenFiatBalance
      return new Number(value1 || 0) + new Number(value2 || 0);
    },
    renewRecordsType(type) {
      this.recordsType = type;
      this.curCoin = 3;
      this.coinId = 3;
    },
    noCantConvertPop() {
      this.isShowConvertPop = true;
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
        this.getTabAssets();
        // this.getExchangeList();
        //兑换getTabAssets
      } else if (id == 4) {
        this.getAssetInfo();
        this.params.direction = "ub_bb";
        this.acount1Active = "ub";
        this.acount2Active = "bb";
      }
      if (id != 4) {
        this.acount1 = [
          {
            id: 0,
            value: "fb",
            label: this.$t("userasset.t22"),
            active: false
          },
          {
            id: 1,
            value: "bb",
            label: this.$t("userasset.t21"),
            active: false
          },
          {
            id: 2,
            value: "ub",
            label: this.$t("userasset.t35"),
            active: true
          }
        ];
        
        // 基础的acount2选项
        this.acount2 = [
          {
            id: 0,
            value: "fb",
            label: this.$t("userasset.t22"),
            active: false
          },
          {
            id: 1,
            value: "bb",
            label: this.$t("userasset.t21"),
            active: true
          },
          {
            id: 2,
            value: "ub",
            label: this.$t("userasset.t35"),
            active: false
          }
        ];
        
        // 根据理财账户可见性决定是否添加理财账户选项
        if (this.financeAccountVisible) {
          this.acount2.push({
            id: 3,
            value: "wb",
            label: this.$t("pageContent.aiCopyAccount"),
            active: false
          });
        }
      } else {
        this.acount1 = [
          {
            id: 0,
            value: "fb",
            label: this.$t("userasset.t22"),
            active: false
          },
          {
            id: 1,
            value: "bb",
            label: this.$t("userasset.t21"),
            active: true
          },
          {
            id: 2,
            value: "ub",
            label: this.$t("userasset.t35"),
            active: false
          }
        ];
        
        // 基础的acount2选项
        this.acount2 = [
          {
            id: 0,
            value: "fb",
            label: this.$t("userasset.t22"),
            active: false
          },
          {
            id: 1,
            value: "bb",
            label: this.$t("userasset.t21"),
            active: false
          },
          {
            id: 2,
            value: "ub",
            label: this.$t("userasset.t35"),
            active: true
          }
        ];
        
        // 根据理财账户可见性决定是否添加理财账户选项
        if (this.financeAccountVisible) {
          this.acount2.push({
            id: 3,
            value: "wb",
            label: this.$t("pageContent.aiCopyAccount"),
            active: false
          });
        }
      }
    },
    toSearch() {
      if (this.curCoin == 2) {
        // this.getExchangeList();
      } else if (this.curCoin != 2) {
        this.getAssetList();
      }
    },
    async getAssetInfo() {
      try {
        this.listLoading = true
        let { data } = await this.$Server.post("/uswap/api/assets");
        this.$store.commit("user/saveAssetsAll", data.data);
        console.log("777", data.data, "币种列表");
        this.curShowList = data.data.wallets;
        this.allFiatBalance = data.data.wallets;
        this.assetsDataFutures = data.data;
      } finally {
        this.listLoading = false
      }
      
    },
    async getAssetInfoData() {
      this.loading = true;
      let { data } = await this.$Server.post("/uswap/api/swapAvailableAsset");
      this.params.coin = data.data.balanceUnit;
      //  this.curTradeCoinItem.coinName = data.data.balanceUnit
      this.$store.commit("user/saveAssets", data.data);
      this.loading = false;
    },
    //兑换资产列表
    getExchangeList(type) {
      var that = this;
      var sendParams = {};
      if (this.keywords) {
        sendParams.keywords = this.keywords;
      }
      // 合约账户时不使用隐藏小额资产过滤
      if (this.menuIndex.id !== 4) {
        sendParams.hideSmall = this.isHiddenAsset ? 1 : 0;
      }
      console.log(666, sendParams);
      that.listLoading = true;
      that.$Server
        .post("/ucenter/web/convert/convertAssetList", sendParams)
        .then(res => {
          that.listLoading = false;
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            console.log("兑换资产列表resData-----------", resData);
            if (!type) {
              that.allCoinBalance = resData;
              that.curShowList = resData;
              // that.params.coin = that.curShowList[0].coinName;
              // this.curTradeCoinItem = that.curShowList[0];
              that.params.coin = 'USDT';
              that.curShowList.forEach(ele => {
                if (ele.coinName === 'USDT') {
                  that.curTradeCoinItem = ele;
                }
              });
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
        }).catch(err => {
          that.listLoading = false;
        });
    },
    // 隐藏切换
    tabHide() {
      this.getAssetList();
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
      this.params.num = "";
    },
    open() {
      this.isOpen = !this.isOpen;
    },
    toRouter(url) {
      this.$router.push({ name: url });
    },
    handleRowClick(item) {
      // 只有钱包账户（币币账户）才可以点击进入现货收益
      if (this.menuIndex.id !== 0) {
        return;
      }
      
      // 点击列表行显示现货收益
      console.log('🎯 [handleRowClick] 点击币种:', item.coinName || item.coinId);
      console.log('🎯 [handleRowClick] 点击币种数据:', item);
      console.log('🎯 [handleRowClick] 当前全局货币:', this.gloablCurShowFiat);
      this.showEarnings = true;
      this.selectedCoinInfo = {
        coin: item.coinName || item.coinId,
        coinId: item.coinId
      };
      // 更新页面标题
      this.menuIndex = {
        id: 'earnings',
        name: '现货收益'
      };
      
      // 更新路由参数以保持状态
      this.$router.push({
        path: this.$route.path,
        query: {
          ...this.$route.query,
          view: 'earnings',
          coin: item.coinName || item.coinId,
          coinId: item.coinId
        }
      });
    },
    // 划转按钮
    toTransfer(item) {
      this.curTradeCoinItem = item || {};
      this.transferVisible = true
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
      } else if (value == "futures") {
        sendParams.coin = "USDT";
        sendParams.type = 4;
      } else {
        sendParams.coin = "USDT";
        sendParams.type = 2;
      }
      sendParams.fiat = this.gloablCurShowFiat.name.toUpperCase();
      that.listLoading = true;
      that.$Server
        .post("/ucenter/web/asset/convert", sendParams)
        .then(res => {
          that.listLoading = false;
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            console.log("resData-------------", resData);
            this.curTabAssets = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          that.listLoading = false;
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
      sendParams.fiat = this.gloablCurShowFiat.name.toUpperCase();
      // 合约账户时不使用隐藏小额资产过滤
      if (this.menuIndex.id !== 4) {
        sendParams.hideSmall = this.isHiddenAsset ? 1 : 0;
      }
      // console.log("所有资产列表-sendParams", sendParams);
      that.listLoading = true;
      that.$Server.post("/ucenter/web/asset/query", sendParams).then(res => {
        that.listLoading = false;
        if (res.data.code == 0) {
          var resData = res && res.data && res.data.data ? res.data.data : [];
          console.log("resData333", resData);
          if (sendParams.type == 1) {
            that.allFiatBalance = resData;
          } else {
            that.allCoinBalance = resData;
          }
          that.curShowList = resData;
          // console.log(that.curShowList, "币种列表");

          if (!sendParams.keywords) {
            that.params.coin = 'USDT';
            that.curShowList.forEach(ele => {
              if (ele.coinName === 'USDT') {
                that.curTradeCoinItem = ele;
              }
            });
            // that.params.coin = that.curShowList[0].coinName;
            // that.curTradeCoinItem = that.curShowList[0];
          }
        } else {
          that.$message.error(res.data.message);
        }
      }).catch(err => {
        that.listLoading = false;
      });
    },

    // 法币资产列表
    getFiatList() {
      var that = this;
      var sendParams = {};
      sendParams.type = 1;
      sendParams.hideSmall = 0;

      // console.log("法币资产列表-sendParams", sendParams);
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

    // 处理划转成功事件
    handleTransferSuccess() {
      if (this.curCoin == 0) {
        this.getTabAssets("coin");
      } else if (this.curCoin == 1) {
        this.getTabAssets("fiat");
      }
      if (this.curCoin == 4) {
        this.getAssetInfo();
      } else {
        this.getAssets();
      }
      this.getAssetList();
    },

    // 处理刷新资产事件
    handleRefreshAssets() {
      this.getAssets();
      this.getAssetList();
      if (this.curCoin == 0) {
        this.getTabAssets("coin");
      } else if (this.curCoin == 1) {
        this.getTabAssets("fiat");
      } else if (this.curCoin == 4) {
        this.getAssetInfo();
      }
    },

    // 划转接口
    onWithdrawalPop(obj) {
      console.log("123:", obj);
      this.$refs.withdrawalPop.show(obj);
    },
    onChargePop(obj) {
      console.log("123:", obj);
      this.$refs.chargePop.show(obj);
    },
    onExchangePop(obj) {
      this.$refs.exchange.show(obj);
    }
  },
  beforeDestroy() {
    // 组件销毁时移除监听
    window.removeEventListener('popstate', this.handleBackFromEarnings);
  }
};
</script>
<style lang="less" scoped>
/* 使用标准 Element UI 复选框样式，与期货组件保持一致 */
.userasset_container {
  flex-grow: 1;
  display: flex;
  align-items: stretch;
  overflow-x: hidden;
  min-height: 100vh;
  background-color: var(--background-dark);
  .icon-view-close {
    margin: 6px 0 0 10px;
  }
  .left_menu {
    background: var(--background-meun-bg);
    font-size: 14px;
    flex-basis: 280px;
    min-width: 280px;
    flex-grow: 0;

    ul {
      padding-top: 12px;
    }

    ul > li {
      line-height: 48px;
      padding: 0 10px 0 16px;
      font-size: 14px;
      color: var(--font-white);
      display: flex; /* 设置容器为flex布局 */
      align-items: center; /* 垂直居中对齐内部元素 */
      .icons {
        margin-right: 8px;
        transition: color 0.3s ease;
      }
      &:hover {
        cursor: pointer;
        .icons {
          color: var(--icon-hover-cyan);
        }
      }
      &.active {
        position: relative;
        font-weight: 400;
        &::before {
          content: "";
          position: absolute;
          left: 0;
          top: 1px;
          width: 3px;
          height: 46px;
          background: var(--background-primary-color);
          border-radius: 0px 100px 100px 0px;
        }
      }

      &.active,
      &:hover {
        background: var(--background-select-menu-bg);
      }
    }
  }

  .right_main {
    flex-grow: 1;
    padding: 0 40px;
    background-color: var(--background-dark);
    display: flex;
    flex-direction: column;
    .right_main_list{
      flex: 1;
      min-height: 500px;
      // max-height: calc(100vh - 200px); // 减去标题和其他元素的高度
      overflow-y: auto;
      
      // 隐藏滚动条但保持滚动功能
      &::-webkit-scrollbar {
        width: 0;
        background: transparent;
      }
      
      // Firefox 隐藏滚动条
      scrollbar-width: none;
      
      // IE/Edge 隐藏滚动条
      -ms-overflow-style: none;
    }

    .right_main_title {
      font-size: 24px;
      line-height: 30px;
      padding-top: 32px;
      font-weight: 500;
      color: var(--font-white);
    }
    

    .bottom_top_block {
      padding: 24px 0 0 0;
      box-sizing: border-box;
      width: 100%;
      min-height: 130px;
      border-bottom: 1px solid var(--border-light-gray);
      .second {
        .name {

          font-size: 14px;
          color: var(--font-hint);
          line-height: 17px;

          font-style: normal;

          i {
            margin-left: 10px;
          }
        }

        .value-all {
          display: flex;
          width: 100%;
          justify-content: space-between;
          .value {

            font-size: 24px;
            color: var(--font-white);
            line-height: 29px;

            font-style: normal;
            margin-top: 10px;
            font-weight: 600;
            width: 300px;
            .other-value {

              font-size: 16px;
              color: var(--font-hint);
              line-height: 19px;

              font-style: normal;
              margin-top: 6px;
            }
          }
          .right_btns {
            display: flex;
            align-items: center;
            .li {
              margin-left: 15px;
              background: var(--background-meun-bg);
              font-size: 14px;

              font-weight: normal;
              color: var(--font-white);
              line-height: 22px;
              cursor: pointer;
              display: flex;
              word-break: break-word;
              white-space: nowrap;
              justify-content: center;
              align-items: center;
              height: 32px;
              border-radius: 4px;
              padding: 0 16px;
              &.active {
                background-color: var(--background-primary-color);
                color: var(--font-black);
              }
              &:hover {
                opacity: 0.85;
                background-color: var(--primary-color);
                color: var(--font-black);
              }
              &.grey {
                background-color: var(--background-disabled);
              }
            }
          }
        }
      }
    }

    .table-list {
      margin-top: 30px;
      padding-top: 30px;
      .check-box-boll {
        .back_old_list {
          float: right;
          color: var(--font-white);
          cursor: pointer;
          > i {
            font-size: 14px;
          }
        }
        .back_old_list:hover {
          color: var(--font-primary-color);
        }
      }
      .bottom_bottom_block {
        background: var(--background-dark);
        padding-top: 10px;
        border-radius: 0px 0px 9px 9px;
        .list_container {
          box-sizing: border-box;
          width: 100%;
          .tit_row {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            ul {
              display: flex;
              padding: 0 20px;
              flex: 1;
            }
            .col {
              width: 24px;
              height: 15px;

              font-size: 12px;
              color: var(--font-hint);
              line-height: 15px;

              font-style: normal;
              padding: 16px 0;
              &.five {
                text-align: right;
                padding-right: 10px;
              }
            }
          }
          .one {
            flex: 1;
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
            flex: 1;
            width: 300px;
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
              color: var(--font-hint);
            }
            .tip_btn {
              font-size: 14px;

              font-weight: 500;
              color:var(--font-primary-color);
            }
          }
          .list {
            width: 100%;
            min-height: 44px;
            .li {
              height: 72px;
              display: flex;
              align-items: center;
              color: var(--font-white);
              border-radius: 8px;
              padding: 0 20px;
              .one {
                display: flex;
                align-items: center;
                .icon {
                  position: relative;
                  margin-right: 8px;
                  width: 24px;
                  height: 24px;
                  background: var( --background-primary-color);
                  border-radius: 50%;
                }
                .icon-img {
                  position: relative;
                  margin-right: 8px;
                  width: 24px;
                  height: 24px;
                  border-radius: 50%;
                  overflow: hidden;
                }
                .right_box {
                  .tit {
                    margin-bottom: 2px;
                    font-size: 16px;
                    font-weight: normal;
                    color: var(--font-primary);
                    line-height: 24px;
                  }
                  .desc {
                    font-size: 14px;
                    font-weight: 400;
                    color: var(--font-hint);
                    line-height: 17px;
                  }
                }
              }
              .one_row {
                font-size: 14px;
                font-weight: 400;
                color: var(--font-primary);
                line-height: 17px;
              }
              .three {
                .first {
                  margin-bottom: 2px;
                  font-size: 14px;
                  font-weight: 400;
                  color: var(--font-primary);
                  line-height: 17px;
                }

                .second {
                  font-size: 14px;
                  font-weight: 400;
                  color: var(--font-primary);
                  line-height: 17px;
                }
              }
              .value-eq {

                font-size: 14px;
                color: var(--font-hint);
                line-height: 17px;

                font-style: normal;
              }

              .five {
                display: flex;
                align-items: center;
                justify-content: flex-end;
                .btn + .btn {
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
                  &.active {
                    color: #ffe2e2;
                    cursor: not-allowed;
                  }
                }
              }
              &.active {
                .five {
                  .btn {
                    background: var(--background-disabled);
                  }
                }
              }
            }
            .li:hover {
              background-color: var(--button-info-bg); 
            }
          }
        }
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
          color: var(--font-hint);
        }
        .tip_btn {
          font-size: 14px;

          font-weight: 500;
          color:var(--font-primary-color);
        }
      }
    }
  }
}

.back_old_Lev {
  position: absolute;
  right: 10px;
  top: 10px;
  padding: 4px 10px;
  border: 1px solid var(--border-primary-color);
  cursor: pointer;
  border-radius: 6px;
  font-size: 12px;
  line-height: 18px;
  height: 18px;

  &:hover {
    color: var(--font-primary-color);
  }
}
/deep/ .el-checkbox__label {
  color: var(--text-primary-color) !important;
  font-weight: 400;
}
/deep/ .option_mask_card {
  border-radius: 12px;
  background-color: var(--background-secondary);
  .el-dialog__header {
    padding: 22px 24px;
    padding-bottom: 0;

    .el-dialog__title {
      font-size: 20px;
      font-weight: 500;
      color: var(--font-white);
      line-height: 28px;
      text-align: left !important;
    }
    .el-dialog__headerbtn {
      top: 26px;
      .el-dialog__close {
        font-weight: bold;
        color: var(--font-hint);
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
        font-weight: 400;
        color: var(--font-white);
        line-height: 17px;
        &.margin {
          margin: 48px 0 82px;
          font-size: 14px;
          text-align: center;
        }
      }

      .second_row {
        margin: 24px 0 24px;
        background: var(--background-secondary);
        border-radius: 8px;
        .left_section {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding-right: 40px;
          .text {
            font-size: 12px;
            font-weight: normal;
            color: var(--font-secondary);
            line-height: 18px;
            width: 100%;
          }
          i {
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
            .text {
              font-size: 14px;
              font-weight: 500;
              color: var(--font-white);
              line-height: 20px;
              width: 100%;
              margin-bottom: 8px;
            }
          }
          .el-input__inner {
            border: none;    
            background-color: var(--background-input-gray) !important;
            border: 1px solid var(--border-tag-gray);
            border-radius: 20px;
            color: var(--font-white);
          }
          .select_item + .select_item {
            .border_input {
              padding-top: 15px;
              padding-bottom: 0;
              border-top: 1px solid var(--border-section);
              border-radius: 20px;
            }
          }
        }
        .rightTab {
          width: 20px;
          .text {
            height: 20px;
            margin-bottom: 8px;
          }
          img {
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
            color: var(--font-white);
            line-height: 20px;
            &.flex {
              display: flex;
              align-items: center;
              justify-content: space-between;
              .right {
                font-size: 14px;
                font-weight: 400;
                color: var(--font-white);
                line-height: 17px;
              }
            }
          }
          .second {
            width: 100%;
            height: 40px;
            background: var(--background-secondary);
            .border_input {
              display: flex;
              align-items: center;
              width: 100%;
              height: 40px;
              border-radius: 20px;
              box-sizing: border-box;
              background-color: var(--background-input-gray);
              border: 1px solid var(--border-tag-gray);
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
                border-radius: 20px;
                font-weight: 500;
                background-color: var(--background-input-gray);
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
                  border-radius: 20px;
                  border: none;
                  background-color: var(--background-input-gray) !important;
                  border: 1px solid var(--border-tag-gray);
                  font-size: 14px;
                  font-weight: 400;
                  color: var(--font-primary);
                  line-height: 24px;
                  color: var(--font-white);
                }
                .el-select__caret {
                  line-height: 32px;
                }
              }
            }
          }
        }
      }
      .isblance .first {
        display: flex;
        justify-content: space-between;
        color: var(--font-hint) !important;
        font-weight: 400;
        b {
          color: var(--font-primary);
        }
      }
      .bottom {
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
        font-size: 14px;
        font-weight: 400;
        color: var(--font-white);
        line-height: 40px;
        cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;
        color: var(--font-black);
        // &.desible {
        //   background: var(--background-card-dark);
        //   cursor: default;
        //   color: var(--font-default-color);
        // }
        &.convert {
          width: 342px;
        }
      }
    }
  }
}
/deep/ .border_input input{
  border-radius: 20px !important;
}
.fa-style{
  .userasset_container .left_menu ul > li{
    padding:0 16px 0 10px
  }
  .userasset_container .left_menu ul > li .icons{
    margin-right: 0;
    margin-left: 8px;
  }
  .userasset_container .left_menu ul > li.active::before{
    left: auto;
    right: 0;
  }
  .userasset_container .right_main .table-list .bottom_bottom_block .list_container .list .li .one .icon-img{
    margin-right: 0;
    margin-left: 8px;
  }
  .table-list /deep/.el-checkbox__label{
    padding-left: 0;
    padding-right: 10px;
  }
  .check-box-boll{
    display: flex;
    justify-content: space-between;
    align-items: center;
    .back_old_list{
      float:left;
    }
  }
  .history-text{
    padding-left: 0 !important;
    padding-right: 8px;
  }
}
</style>
