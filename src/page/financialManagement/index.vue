<template>
  <div class="finance-page">
    <div class="finance-content" v-loading="loading">
      <div class="finance-poster">
        <div class="finance-poster-left">
          <div class="finance-poster-title">
            {{ $t("finance.t45") }}
          </div>
          <div class="finance-poster-data">
            <div class="finance-poster-databox">
              <div class="finance-poster-databox-value">
                {{
                  financialHoldTotal && financialHoldTotal.amountTotalUsdt
                    ? financialHoldTotal.amountTotalUsdt
                    : 0
                }}
              </div>
              <div class="finance-poster-databox-lable">{{$t("userasset.t1")}}（USDT）</div>
            </div>
            <div class="finance-poster-databox">
              <div class="finance-poster-databox-value" id="up-color">
                {{
                  financialHoldTotal && financialHoldTotal.profitYesterday
                    ? financialHoldTotal.profitYesterday
                    : 0
                }}
              </div>
              <div class="finance-poster-databox-lable">{{ $t("finance.t46") }}（USDT）</div>
            </div>
            <div class="finance-poster-databox">
              <div class="finance-poster-databox-value" id="up-color">
                {{
                  financialHoldTotal && financialHoldTotal.profitTotal30
                    ? financialHoldTotal.profitTotal30
                    : 0
                }}
              </div>
              <div class="finance-poster-databox-lable">
                {{ $t("finance.t47") }}（USDT）
              </div>
            </div>
          </div>
          <div class="finance-poster-btn">
            <div class="finance-poster-btn-item" @click="jumpFn(0)">
              {{ $t("finance.t48") }}
            </div>
            <div class="finance-poster-btn-item" @click="jumpFn(1)">
              {{ $t("finance.t49") }}
            </div>
          </div>
        </div>
        <div class="finance-poster-right">
          <img src="@/assets/Refactor/finance/1.png" alt="" />
        </div>
      </div>
      <div class="finance-product">
        <div class="finance-product-title">{{ $t("finance.t50") }}</div>
        <div class="swiper-boxs">
          <swiper
          :options="swiperOptions"
          ref="mySwiperRef"
          class="my-swiper"
        >
          <swiper-slide v-for="item in hotAllList" :key="item.id">
            <div class="finance-product-card">
              <div class="card-header">
                <div class="token-info">
                  <img class="token-icon" :src="item.icon" alt="" />
                  <span class="token-name">{{ item.coin }}</span>
                  <img
                    v-if="item.hot"
                    class="hot-icon"
                    src="@/assets/imgs/finance/3.png"
                    alt="hot"
                  />
                  <span class="token-tag">
                    {{ item.type === 1 ? $t("finance.t51") : $t("finance.t52") }}
                  </span>
                </div>
              </div>
              
              <div class="card-content">
                <div class="rate-section">
                  <div class="rate-label">{{ $t("finance.t53") }}</div>
                  <div class="rate-value">{{ item.rate }}%</div>
                </div>
                
                <div class="time-section">
                  <div class="time-label">{{ $t("finance.t55") }}</div>
                  <div class="time-value">{{ item.days }}{{ $t("finance.t56") }}</div>
                </div>
              </div>
              
              <div class="card-footer">
                <button class="invest-btn" @click="buyProductFn(item, true)">
                  {{ $t("finance.t57") }}
                </button>
              </div>
            </div>
          </swiper-slide>
          </swiper>
          <!-- <div class="finance-product-banner-left">
            <img src="@/assets/imgs/finance/left.png" alt="" />
          </div>
          <div class="finance-product-banner-right">
            <img src="@/assets/imgs/finance/right.png" alt="" />
          </div> -->
        </div>

        <!-- <div class="finance-product-banner">
          <div
            class="finance-product-banner-item"
            v-for="(item, index) in hotList"
            :key="index"
          >
            <div class="finance-product-banner-item-token">
              <img class="banner-icon" :src="item.icon" alt="" />
              <div class="banner-token">{{ item.coin }}</div>
              <img
                v-if="item.hot"
                class="banner-hot"
                src="@/assets/imgs/finance/3.png"
                alt=""
              />
              <div class="banner-tag">
                {{ item.type === 1 ? $t("finance.t51") : $t("finance.t52") }}
              </div>
            </div>
            <div class="finance-product-banner-item-rate">
              <div class="rate-lable">{{ $t("finance.t53") }}</div>
              <div class="rate-value">{{ item.rate }}%</div>
            </div>
            <div class="finance-product-banner-item-time">
              <div class="time-box">

              </div>
              <div class="time-box">
                <template v-if="item.type === 2">
                  <div class="time-box-lable">{{ $t("finance.t55") }}</div>
                  <div class="time-box-value">{{ item.days }}{{ $t("finance.t56") }}</div>
                </template>
              </div>
            </div>
            <div
              class="finance-product-banner-item-btn"
              @click="buyProductFn(item, true)"
            >
              {{ $t("finance.t57") }}
            </div>
          </div>
          <div class="finance-product-banner-left" @click="changePage(0)">
            <img src="@/assets/imgs/finance/left.png" alt="" />
          </div>
          <div class="finance-product-banner-right" @click="changePage(1)">
            <img src="@/assets/imgs/finance/right.png" alt="" />
          </div>
        </div> -->
      </div>
      <div class="finance-table">
        <div class="finance-table-tabs">
          <div class="finance-table-tabs-main">
            <div
              class="finance-table-tabs-item"
              :id="activeName === 1 ? 'tabs-active' : ''"
              @click="handleClick(1)"
            >
              <div class="tabs-item-text">{{ $t("finance.t51") }}</div>
              <div class="tabs-item-active"></div>
            </div>
            <div
              class="finance-table-tabs-item"
              :id="activeName === 2 ? 'tabs-active' : ''"
              @click="handleClick(2)"
            >
              <div class="tabs-item-text">{{ $t("finance.t52") }}</div>
              <div class="tabs-item-active"></div>
            </div>
          </div>
          <div class="finance-table-tabs-search">
            <el-input
              :placeholder="$t('userasset.t9')"
              prefix-icon="el-icon-search"
              v-model="searchVaule"
              @keyup.enter.native="searchFn"
              class="finance-table-tabs-search-input"
            >
            </el-input>
          </div>
        </div>
        <el-table
          :data="filteredTableData"
          :header-cell-style="{ fontSize: '12px !important', color: 'var(--font-subtitle)' }"
          style="width: 100%"
        >
          <template slot="empty">
            <div class="custom-empty-wrapper">
              <listnone :text="$t('head.t18')" />
            </div>
          </template>
          <el-table-column prop="icon" :label="$t('finance.t58')" :align="language === 'ar-ae' ? 'right' : 'left'">
            <template slot-scope="scope">
              <div class="table-product-name">
                <img class="table-icon" :src="scope.row.icon" alt="" />
                <div class="table-token">{{ scope.row.coin }}</div>
                <!-- <div class="table-tag" v-if="activeName === 1">{{ $t('finance.t59') }}</div> -->
                <div class="table-tag-hot" v-if="scope.row.hot">{{ $t('finance.t83') }}</div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="rate" :label="$t('finance.t53')" width="200px">
            <template slot-scope="scope">
              <div class="table-rate">
                {{
                  scope.row.type === 1
                    ? scope.row.rate
                    : scope.row.products.find(
                        p => p.days === scope.row.tagValue
                      ).rate
                }}%
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="date" :label="$t('finance.t60')">
            <template slot-scope="scope">
              <div class="table-tag-h" v-if="activeName === 1">
                {{ $t('finance.t51') }}
              </div>
              <div v-else class="table-tag-box">
                <div
                  class="table-tag-box-item"
                  v-for="(item, index) in scope.row.products"
                  :key="index"
                  :class="
                    scope.row.tagValue === item.days
                      ? 'table-tag-box-item-active'
                      : ''
                  "
                  @click="tableTagClick(scope.row, item.days)"
                >
                  {{ item.days }}{{ $t('finance.t56') }}
                  <img
                    v-if="scope.row.tagValue === item.days"
                    class="table-tag-box-item-img"
                    src="@/assets/Refactor/finance/5.png"
                    alt=""
                  />
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="date" :label="$t('finance.t61')" width="100px"  :align="language === 'ar-ae' ? 'left' : 'right'">
            <template slot-scope="scope">
              <div class="table-btn" @click="buyProductFn(scope.row)">
                {{ $t('finance.t57') }}
              </div>
            </template>
          </el-table-column>
        </el-table>
        
        <!-- 自定义空状态 -->
        <div v-if="filteredTableData.length === 0" class="custom-table-empty">
          <listnone :text="$t('head.t18')" />
        </div>
        
        <div class="table-more" v-if="(activeName===1&&currentList.length > tableData.length) || (activeName===2&&fixList.length > tableData.length)" @click="pushAllData()">
          <div class="table-more-text">{{ $t('bar.t16') }}</div>
          <img class="table-more-icon" src="@/assets/imgs/finance/2.png" alt="" />
        </div>
      </div>
    </div>
    <div class="finance-modal"></div>
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="484px"
      :before-close="handleClose"
      custom-class="finance-dialog"
    >
      <div class="my-dialog">
        <div class="my-dialog-buy" v-if="!buyOrSucceed">
          <div class="time-limits">
            <div class="time-limits-title">{{ $t('finance.t60') }}</div>
            <div class="time-limits-main">
              <div
                class="time-limits-item"
                v-for="(item, index) in dialogData"
                :key="index"
                :class="
                  dialogActive && dialogActive.id === item.id
                    ? 'time-limits-item-active'
                    : ''
                "
                @click="timeClick(item)"
              >
                <div class="time-limits-item-value">{{ item.rate }}%</div>
                <div class="time-limits-item-lable">
                  {{
                    item.days
                      ? item.days + $t('finance.t56')
                      : item.type === 1
                      ? $t('finance.t51')
                      : $t('finance.t52')
                  }}
                </div>
              </div>
            </div>
          </div>
          <div class="sg-quantity">
            <div class="sg-quantity-title">{{ $t('finance.t62') }}</div>
            <div class="sg-quantity-input">
              <el-input
                :placeholder="
                  $t('finance.t67') + ': ' +
                    (dialogActive && dialogActive.minPrice
                      ? dialogActive.minPrice
                      : 0)
                "
                v-model="sgValue"
                class="sg-quantity-input-main"
                @input="handleNumberInput"
              >
              </el-input>
              <div class="sg-quantity-token">
                {{ dialogActive && dialogActive.coin ? dialogActive.coin : "" }}
              </div>
              <div class="sg-quantity-max" @click="maxsgFn">{{$t('finance.t64')}}</div>
            </div>
            <div class="sg-quantity-balance">
              <div>{{ $t('finance.t65') }}</div>
              <div class="sg-quantity-balance-value">{{ lcbalance }}</div>
              <img
                @click="sgquantityFn"
                class="sg-quantity-transfer"
                src="@/assets/Refactor/finance/7.png"
                alt=""
              />
            </div>
          </div>
          <div class="single-kz">
            <div class="single-kz-title">
              {{ $t('finance.t66') }}
            </div>
            <div class="single-kz-main">
              <div class="single-kz-row">
                <div class="single-kz-lable">{{ $t('finance.t67') }}</div>
                <div class="single-kz-value">
                  {{
                    dialogActive && dialogActive.minPrice
                      ? dialogActive.minPrice
                      : 0
                  }}
                  {{
                    dialogActive && dialogActive.coin ? dialogActive.coin : ""
                  }}
                </div>
              </div>
              <div class="single-kz-row">
                <div class="single-kz-lable">{{ $t('finance.t68') }}</div>
                <div class="single-kz-value">
                  {{
                    dialogActive && dialogActive.maxPrice
                      ? dialogActive.maxPrice
                      : 0
                  }}
                  {{
                    dialogActive && dialogActive.coin ? dialogActive.coin : ""
                  }}
                </div>
              </div>
              <div class="single-kz-row">
                <div class="single-kz-lable">{{ $t('finance.t69') }}</div>
                <div class="single-kz-value">
                  {{
                    dialogActive && dialogActive.coin ? dialogActive.coin : ""
                  }}
                </div>
              </div>
              <div class="single-kz-row">
                <div class="single-kz-lable">{{ $t('finance.t70') }}</div>
                <div class="single-kz-value single-kz-value-green">
                  {{ estimateValue }}
                  {{
                    dialogActive && dialogActive.coin ? dialogActive.coin : ""
                  }}
                </div>
              </div>
            </div>
          </div>
          <div class="sg-rule">
            <div class="sg-rule-title">
              {{ $t('finance.t71') }}
            </div>
            <div class="sg-rule-main">
              <div class="sg-rule-row">
                <div class="sg-rule-lable">{{ $t('finance.t72') }}</div>
                <div class="sg-rule-value">
                  {{
                    dialogActive && dialogActive.currentTime
                      ? momentFn(dialogActive.currentTime)
                      : ""
                  }}
                </div>
              </div>
              <div class="sg-rule-row">
                <div class="sg-rule-lable">{{ $t('finance.t73') }}</div>
                <div class="sg-rule-value">
                  {{
                    dialogActive && dialogActive.tomorrowTime
                      ? momentFn(dialogActive.tomorrowTime)
                      : ""
                  }}
                </div>
              </div>
              <div class="sg-rule-row">
                <div class="sg-rule-lable">
                  {{
                    dialogActive && dialogActive.type === 1
                      ? $t('finance.t74')
                      : $t('finance.t75')
                  }}
                </div>
                <div class="sg-rule-value">
                  {{
                    dialogActive
                      ? dialogActive.type === 1
                        ? momentFn(dialogActive.startIncomeTime)
                        : momentFn(dialogActive.endTime)
                      : ""
                  }}
                </div>
              </div>
            </div>
          </div>
          <div :class="`sg-radio sgradio-${language}`">
            <el-checkbox v-model="sgradio" />
            <div>{{ $t('finance.t76') }}</div>
            <div @click="openFn" class="sg-radio-link">{{ formatTextByLocale($t('pageContent.aiCopyUserAgreement')) }}</div>
          </div>
          <div class="sg-foot">
            <div class="sg-foot-btn" @click="dialogVisible = false">{{ $t('finance.t78') }}</div>
            <div class="sg-foot-ok" @click="buyFn()">{{ $t('finance.t79') }}</div>
          </div>
        </div>
        <div class="my-dialog-succeed" v-else>
          <div align="center">
            <img
              class="succeed-logo"
              src="@/assets/Refactor/finance/6.png"
              alt=""
            />
          </div>

          <div class="succeed-title">
            {{ $t('finance.t80') }}
          </div>
          <div class="sg-num">
            <div>{{ $t('finance.t62') }}</div>
            <div class="sg-num-value">
              {{ sgValue }}
              {{ dialogActive && dialogActive.coin ? dialogActive.coin : "" }}
            </div>
          </div>
          <div class="sg-rule">
            <div class="sg-rule-title">
              {{ $t('finance.t71') }}
            </div>
            <div class="sg-rule-main">
              <div class="sg-rule-row">
                <div class="sg-rule-lable">{{ $t('finance.t72') }}</div>
                <div class="sg-rule-value">
                  {{
                    dialogActive && dialogActive.currentTime
                      ? momentFn(dialogActive.currentTime)
                      : ""
                  }}
                </div>
              </div>
              <div class="sg-rule-row">
                <div class="sg-rule-lable">{{ $t('finance.t73') }}</div>
                <div class="sg-rule-value">
                  {{
                    dialogActive && dialogActive.tomorrowTime
                      ? momentFn(dialogActive.tomorrowTime)
                      : ""
                  }}
                </div>
              </div>
              <div class="sg-rule-row">
                <div class="sg-rule-lable">
                  {{
                    dialogActive && dialogActive.type === 1
                      ? $t('finance.t74')
                      : $t('finance.t75')
                  }}
                </div>
                <div class="sg-rule-value">
                  {{
                    dialogActive
                      ? dialogActive.type === 1
                        ? momentFn(dialogActive.startIncomeTime)
                        : momentFn(dialogActive.endTime)
                      : ""
                  }}
                </div>
              </div>
            </div>
          </div>
          <div class="sg-foot">
            <div class="sg-foot-btn" @click="buyOrSucceed=0">{{ $t('finance.t81') }}</div>
            <div class="sg-foot-ok" @click="jumpFn(0)">{{ $t('pageContent.goToAiCopyAccount') }}</div>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import moment from "moment";
import { Swiper, SwiperSlide } from "vue-awesome-swiper";
import "swiper/css/swiper.css";
import listnone from "@/components/base/listnone.vue";
import { formatTextByLocale } from '@/util/common.js';
import { mapGetters } from "vuex";
export default {
  name: "finance-index",
  components: {
    Swiper,
    SwiperSlide,
    listnone
  },
  data() {
    return {
      activeName: 1, // 1活期 2定期
      searchVaule: "",
      tableData: [],
      hotAllList: [],
      hotPage: 1,
      hotList: [],
      fixList: [],
      currentList: [],
      loading: false,
      dialogVisible: false,
      sgradio: false,
      sgValue: "",
      dialogTitle: "",
      coin: "",
      dialogData: [],
      dialogActive: null,
      buyOrSucceed: 0, // 0是买 1是成功
      lcbalance: 0,
      financialHoldTotal: null,
      swiperOptions: {
        slidesPerView: 3, // 显示3个滑块
        spaceBetween: 15, // 滑块间距
        loop: true, // 循环模式
        pagination: {
          el: '.swiper-pagination',
          clickable: true
        },
        navigation: {
          nextEl: '.finance-product-banner-right',
          prevEl: '.finance-product-banner-left'
        },
        breakpoints: {
          // 响应式配置
          1024: {
            slidesPerView: 3
          },
          768: {
            slidesPerView: 2
          },
          640: {
            slidesPerView: 1
          }
        },
        on: {
          click: (e) => {
            if (e.target.closest('.invest-btn')) {
              const slideEl = e.target.closest('.swiper-slide');
              if (slideEl) {
                const index = parseInt(slideEl.getAttribute('data-swiper-slide-index') || 0);
                const item = this.hotAllList[index];
                if (item) {
                  this.buyProductFn(item, true);
                }
              }
            }
          }
        }
      }
    };
  },
  computed: {
    ...mapGetters(["language"]),
    estimateValue() {
      if(Number(this.sgValue)> Number(this.lcbalance)) {
        this.sgValue = this.lcbalance;
      }
      return this.calcFn(this.dialogActive, this.sgValue)
    },
    filteredTableData() {
      const filtered = this.tableData.filter(data => !this.searchVaule || ( data.coin.toLowerCase().includes(this.searchVaule.toLowerCase()) || data.rate.toLowerCase().includes(this.searchVaule.toLowerCase())));
      // 如果过滤后没有数据，返回空数组但不显示Element UI默认的空状态
      return filtered.length === 0 ? [] : filtered;
    }
  },
  async created() {
    this.getInit();
    const { data } = await this.$Server.post(
      "/ucenter/financial/financialHoldTotal"
    );
    console.log(data, "产品列表");
    this.financialHoldTotal = data.data;
  },
  methods: {
    formatTextByLocale,
    async getInit() {
      this.loading = true;
      try {
        const { data } = await this.$Server.post("/ucenter/financial/home");
        // this.tableData = this.activeName === 1 ? data.data.currentList : data.data.fixList
        console.log(data.hotList);
        if (this.activeName === 1) {
          this.currentList = data.data.currentList;
          if (this.currentList.length && this.currentList.length > 6) {
            this.tableData = data.data.currentList.slice(0, 6);
          } else {
            this.tableData = data.data.currentList;
          }

        } else {
          // 定期产品，设置默认选中的期限 tagValue
          this.fixList = data.data.fixList.map(item => {
            this.$set(item, "type", 2);
            if (item.products && item.products.length > 0) {
              this.$set(item, "tagValue", item.products[0].days); // 默认选中第一个期限
              // this.$set(item, "tagValue", item.products[0].days);
              this.$set(item, "rate", item.products[0].rate);
            } else {
              this.$set(item, "tagValue", null);
            }
            return item;
          });
          if (this.fixList.length && this.fixList.length > 6) {
            this.tableData = data.data.fixList.slice(0, 6);
          } else {
            this.tableData = data.data.fixList;
          }
        }
        this.hotAllList = data.data.hotList;
        this.hotPage = 1
        this.hotPageFn()
        console.log(this.hotList);
        console.log(data, "如意");
        this.loading = false;
      } catch (error) {
        console.error("捕获到错误:", error);
        this.loading = false;
      }
    },
    hotPageFn() {
      const start = (this.hotPage - 1) * 3
      const end = this.hotPage * 3
      this.hotList = this.hotAllList.slice(start, end)
    },
    changePage(type) { // 0是上一页 1是下一页
      const total = Math.ceil(this.hotAllList.length/3)
      if (type) {
        if (this.hotPage === total) {
          this.hotPage = 1
        } else {
          this.hotPage ++
        }
      } else {
        if (this.hotPage === 1) {
          this.hotPage = total
        } else {
          this.hotPage --
        }
      }
      this.hotPageFn()
    },
    handleClick(num) {
      // console.log(tab)
      this.searchVaule = ''
      this.activeName = num;
      this.getInit();
    },
    tableTagClick(row, val) {
      row.tagValue = val;
    },
    searchFn() {
      console.log(this.searchVaule);
    },
    async buyProductFn(row, bol) {
      console.log("申购", row);
      this.dialogTitle = row.coin + " " + this.$t('finance.t57');
      this.sgradio = "";
      this.buyOrSucceed = 0
      this.sgValue = ""
      this.dialogActive = null
      const { data } = await this.$Server.post(
        "/ucenter/financial/productInfoList",
        {
          coin: row.coin
        }
      );
      this.getBalance(row.coin);
      console.log(data, "详情");
      this.dialogData = data.data.filter(item => {
        if (item.type === 1) {
          return item.type === Number(row.type);
        } else if (Array.isArray(row.products) && row.products.length > 0) {
          return item.type === row.products[0].type;
        }else if (bol){
          return item.type === row.type
        }
      });
      if (row.type === 2) {
        const days = bol ? row.days : row.tagValue
        // console.log(days)
        const obj = this.dialogData.find(i => {
          return i.days === days
        })
        this.timeClick(obj)
      } else if (row.type === 1) {
        // 活期产品默认选中第一个
        if (this.dialogData && this.dialogData.length > 0) {
          this.timeClick(this.dialogData[0])
        }
      }
      // console.log(this.dialogData,'this.dialogData')
      this.dialogVisible = true;
    },
    handleClose() {
      this.dialogVisible = false;
    },
    timeClick(item) {
      this.dialogActive = item;
    },
    async getBalance(coin) {
      var sendParams = {};
      sendParams.type = 3;
      sendParams.fiat = "usd";
      sendParams.coin = coin;
      const res = await this.$Server.post(
        "/ucenter/web/asset/balance",
        sendParams
      );
      console.log(res.data, "余额");
      this.lcbalance = res.data.data.balance;
      this.coin = coin;
    },
    momentFn(val) {
      if (val) {
        return moment(val).format("yyyy-MM-DD");
      } else {
        return "";
      }
    },
    maxsgFn() {
      this.sgValue = this.lcbalance;
    },
    buyFn() {
      if(!this.sgValue) {
        this.$message.error(this.$t('finance.t63'))
        return
      }
      if(Number(this.sgValue) > Number(this.lcbalance)) {
        this.$message.error(this.$t('pageContent.aiCopyAccountInsufficientBalance'))
        return
      }
      if(Number(this.sgValue) < Number(this.dialogActive.minPrice)) {
        this.$message.error(this.$t('finance.t67') + this.dialogActive.minPrice)
        return
      }
      
      const obj = {};
      obj.num = this.sgValue;
      obj.financialProductId = this.dialogActive.id;
      this.$Server.post("/ucenter/financial/buyProduct", obj).then(res => {
        console.log(res);
        if(res.data.code == 0) {
          this.buyOrSucceed = 1;
          this.getBalance(this.coin)
        }else{
          this.$message.error(res.data.message)
        }
      });
    },
    calcFn(obj, val) {
      console.log(obj, val, '计算');
      const rate = obj && obj.rate ? obj.rate : 0
      const value = val ? val * 1 : 0
      const num = this.accMul(rate,value)
      let numValue = null
      if(obj && obj.type == 2){
         numValue = num * obj.days / 365 / 100
      }else{
        numValue = num / 100 / 365
      }
      return this.truncateToFourDecimals(numValue)
    },
    truncateToFourDecimals(num) {
      return parseFloat(num.toFixed(8));
    },
    accMul(arg1, arg2) {
      if (arg1 == null || arg1 == undefined || arg1 === "") {
        arg1 = 0;
      }
      if (arg2 == null || arg2 == undefined || arg2 === "") {
        arg2 = 0;
      }
      var m = 0,
        s1 = arg1.toString(),
        s2 = arg2.toString();
      try {
        m += s1.split(".")[1].length;
      } catch (e) {}
      try {
        m += s2.split(".")[1].length;
      } catch (e) {}
      return (
        (Number(s1.replace(".", "")) * Number(s2.replace(".", ""))) /
        Math.pow(10, m)
      );
    },
    jumpFn(bol) {
      if(bol == 0){
        window.location.href =
          "/" + this.$route.params.lang + "/userasset/v2?menu=6";
      }else{
        window.location.href =
          "/" + this.$route.params.lang + "/userasset/v2?menu=3&financialType=fourth";
      }
    },
    pushAllData() {
      this.tableData = this.activeName===1 ? this.currentList : this.fixList
    },
    sgquantityFn() {
      window.location.href =
        "/" + this.$route.params.lang + "/userasset/v2?menu=6";
    },
    openFn() {
      window.open('https://support.BTDUex.com/hc/en-us/articles/40203158479635-BTDUex-Earn-Program-User-Agreement')
    },
    handleNumberInput(value) {
      // 只允许输入数字和小数点
      const filteredValue = value.replace(/[^\d.]/g, '');
      
      // 确保只有一个小数点
      const parts = filteredValue.split('.');
      if (parts.length > 2) {
        this.sgValue = parts[0] + '.' + parts.slice(1).join('');
      } else {
        this.sgValue = filteredValue;
      }
    }
  }
};
</script>
<style lang="less" scoped>

.finance-page {
  background-color: var(--background-dark);
}

/deep/ .finance-dialog {
  background-color: var(--background-secondary);
  border-radius: 12px;
  
  .el-dialog__header {
    .el-dialog__title {
      color: var(--font-title) !important;
    }
  }
 
}
.finance-content {
  /* width: calc(100% - 480px); */
  max-width: 1200px;  
  margin: 0 auto;
  padding: 0 20px;
  padding-bottom: 100px;
  .finance-poster {
    color: var(--font-title);
    display: flex;
    justify-content: space-between;
    .finance-poster-left {
      .finance-poster-title {
        font-size: 56px;
        font-size: 500;
        margin: 101px 0px 40px 0px;
      }
      .finance-poster-data {
        display: flex;
        gap: 60px;
        .finance-poster-databox {
          .finance-poster-databox-value {
            font-size: 24px;
            font-weight: 600;
            color: var(--primary-text-color);
          }
          .finance-poster-databox-lable {
            font-size: 14px;
            font-weight: 400;
            color: var(--text-primary-color);
            margin: 16px 0px 40px 0px;
          }
        }
      }
      .finance-poster-btn {
        display: flex;
        gap: 12px;
        .finance-poster-btn-item {
          width: 183px;
          height: 42px;
          line-height: 42px;
          text-align: center;
          background-color: var(--background-input-gray);
          border-radius: 12px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
        }
        .finance-poster-btn-item:nth-child(1) {
          background-color: var(--background-primary-color);
          color: var(--font-black);
        }
      }
    }
    .finance-poster-right {
      width: 339px;
      height: 358px;
      margin-top: 53px;
      margin-bottom: 114px;
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
  .finance-product {
    .finance-product-title {
      font-size: 46px;
      font-weight: 500;
      // margin-top: 40px;
      margin-bottom: 40px;
      color: var(--font-title);
    }
    .finance-product-banner {
      position: relative;
      // display: flex;
      // justify-content: space-between;
      // gap: 15px;
      .finance-product-banner-item {
        display: flex;
        flex-direction: column;
        max-width: 468px;
        min-height: 289px;
        color: var(--font-title);
        border-radius: 20px;
        background-color: var( --background-secondary);
        border: 1px solid var(--border-color);
        padding: 30px;
        box-sizing: border-box;
        position: relative;
        z-index: 0;
        .finance-product-banner-item-token {
          display: flex;
          align-items: center;
          margin-bottom: 19px;
          .banner-icon {
            width: 24px;
            height: 24px;
            margin-right: 6px;
          }
          .banner-token {
            font-size: 16px;
            margin-right: 16px;
          }
          .banner-hot {
            width: 13px;
            height: 16px;
            margin-right: 10px;
          }
          .banner-tag {
            width: 43px;
            height: 22px;
            text-align: center;
            color: var(--font-primary-color);
            line-height: 22px;
            border-radius: 12px;
            background-color: var(--background-light-blue);
          }
        }
        .finance-product-banner-item-rate {
          margin-bottom: 16px;
          .rate-lable {
            font-size: 14px;
            height: 20px;
            line-height: 20px;
            color: var(--font-subtitle);
          }
          .rate-value {
            font-size: 24px;
            height: 34px;
            line-height: 34px;
            color: var(--primary-text-color);
          }
        }
        .finance-product-banner-item-time {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          .time-box-lable {
            height: 20px;
            line-height: 20px;
            color: var(--font-subtitle);
          }
          .time-box-value {
            margin-top: 8px;
            margin-bottom: 26px;
          }
        }
        .finance-product-banner-item-btn {
          margin-top: auto;
          width: 100%;
          height: 40px;
          color: var(--font-white);
          line-height: 40px;
          background-color: var(--background-primary-color);
          border-radius: 12px;
          text-align: center;
          cursor: pointer;
        }
      }
      // .finance-product-banner-left {
      //   width: 24px;
      //   height: 24px;
      //   position: absolute;
      //   left: -24px;
      //   top: 133px;
      //   cursor: pointer;
      // }
      // .finance-product-banner-right {
      //   width: 24px;
      //   height: 24px;
      //   position: absolute;
      //   right: -24px;
      //   top: 133px;
      //   cursor: pointer;
      // }
    }
    
    // 新的卡片样式
    .finance-product-card {
      background: var(--background-secondary);
      border: 1px solid var(--border-tag-gray);
      border-radius: 16px;
      padding: 20px;
      height: 180px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: all 0.3s ease;
      
      &:hover {
        border-color: var(--primary-color);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      }
      
      .card-header {
        .token-info {
          display: flex;
          align-items: center;
          gap: 8px;
          
          .token-icon {
            width: 24px;
            height: 24px;
            border-radius: 50%;
          }
          
          .token-name {
            font-size: 16px;
            font-weight: 600;
            color: var(--font-title);
          }
          
          .hot-icon {
            width: 16px;
            height: 16px;
          }
          
          .token-tag {
            width: 43px;
            height: 22px;
            text-align: center;
            color: var(--font-primary-color);
            line-height: 22px;
            border-radius: 12px;
            background-color: var(--button-info-bg);
            font-size: 10px;
          }
        }
      }
      
      .card-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 12px;
        
        .rate-section {
          .rate-label {
            font-size: 12px;
            color: var(--font-subtitle);
            margin-bottom: 4px;
          }
          
          .rate-value {
            font-size: 24px;
            // font-weight: 700;
            color: var(--primary-text-color);
          }
        }
        
        .time-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          
          .time-label {
            font-size: 12px;
            color: var(--font-subtitle);
          }
          
          .time-value {
            font-size: 14px;
            color: var(--font-title);
            font-weight: 500;
          }
        }
      }
      
      .card-footer {
        .invest-btn {
          width: 100%;
          height: 36px;
          background: var(--primary-color);
          color: var(--font-black);
          border: none;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover {
            background: var(--primary-hover);
            transform: translateY(-1px);
          }
          
          &:active {
            transform: translateY(0);
          }
        }
      }
    }
    
    .swiper-boxs{
      position: relative;
      .finance-product-banner-left {
        width: 24px;
        height: 24px;
        position: absolute;
        left: -24px;
        top: 133px;
        cursor: pointer;
      }
      .finance-product-banner-right {
        width: 24px;
        height: 24px;
        position: absolute;
        right: -24px;
        top: 133px;
        cursor: pointer;
      }
    }
  }
  .finance-table {
    margin-top: 60px;
    
    /deep/ .el-table {
      background-color: var(--background-color);
      color: var(--font-content);
      
      // 移除表格边框和下划线
      &::before,
      &.el-table--border::after,
      &.el-table--group::after {
        background-color: transparent !important;
      }
      
      .el-table__header-wrapper {
        .el-table__header {
          background-color: var(--background-dark);
          
          th {
            background-color: var(--background-dark);
            // border-bottom: 1px solid var(--border-color);
            border: none;
          }
        }
      }
      
      .el-table__body-wrapper {
        .el-table__body {
          background-color: var(--background-dark);
          
          tr {
            background-color: var(--background-dark);
            // &:hover > td.el-table__cell {
            //   background-color: var(--background-inline-bg) !important;
            //   border: none;
            // }
            
            td {
              border-bottom: 1px solid var(--border-dark);
              border: none;
              &:first-child {
                border-top-left-radius: 8px;
                border-bottom-left-radius: 8px;
              }
              &:last-child {
                border-top-right-radius: 8px;
                border-bottom-right-radius: 8px;
              }
            }
          }
        }
      }
      
      .el-table__empty-block {
        background-color: var(--background-dark) !important;
        padding: 40px 0 !important;
        
        .el-table__empty-text {
          display: none !important;
        }
        
        .custom-empty-wrapper {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }
      }
    }
    
    .custom-table-empty {
      width: 100%;
      padding: 60px 0;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: var(--background-dark);
    }
    .table-more {
      width: 104px;
      margin: 10px auto;
      display: flex;
      cursor: pointer;
      align-items: center;
      .table-more-text {
        width: 72px;
        height: 25px;
        line-height: 25px;
        text-align: center;
        font-size: 18px;
        color: var(--font-subtitle);
      }
      .table-more-icon {
        width: 22px;
        height: 15px;
        margin-left: 10px;
      }
    }
    .finance-table-tabs {
      display: flex;
      justify-content: space-between;
      color: var(--font-subtitle);
      .finance-table-tabs-main {
        font-size: 24px;
        display: flex;
        gap: 48px;
        .finance-table-tabs-item {
          // width: 48px;
          height: 28px;
          text-align: center;
          line-height: 28px;
          cursor: pointer;
        }
        #tabs-active {
          .tabs-item-text {
            color: var(--font-title);
          }
          .tabs-item-active {
            // width: 20px;
            height: 3px;
            margin-left: 0px;
            background-color: var(--background-primary-color);
            border-radius: 2px;
          }
        }
      }
      .finance-table-tabs-search {
        width: 290px;
        height: 40px;
        .finance-table-tabs-search-input {
          width: 100%;
        }
        /deep/ .el-input--prefix .el-input__inner {
          background: var(--background-input-gray);
          border-radius: 20px;
          border: 1px solid var(--border-tag-gray);
        }
      }
    }
    .table-product-name {
      display: flex;
      align-items: center;
      .table-icon {
        width: 32px;
        height: 32px;
        margin-right: 10px;
      }
      .table-token {
        color: var(--font-title);
        font-size: 20px;
        height: 23px;
        line-height: 23px;
        margin-right: 10px;
      }
      .table-tag {
        width: 88px;
        height: 28px;
        line-height: 28px;
        text-align: center;
        font-size: 17px;
        color: var(--primary-text-color);
        // border: 1px solid var(--status-success);
        border-radius: 4px;
      }
      .table-tag-hot {
        width: 52px;
        height: 27px;
        font-size: 16px;
        color: var(--primary-text-color);
        text-align: center;
        line-height: 27px;
        border-radius: 4px;
        // border: 1px solid var(--status-error);
        margin-left: 14px;
      }
    }
    .table-rate {
      font-size: 24px;
      color: var(--primary-text-color);
    }
    .table-tag-h {
      width: 52px;
      height: 27px;
      line-height: 27px;
      border-radius: 4px;
      color: var(--font-title);
      font-size: 14px;
      // border: 1px solid var(--border-color);
    }
    .table-tag-box {
      display: flex;
      .table-tag-box-item {
        width: 58px;
        height: 27px;
        line-height: 27px;
        text-align: center;
        border-radius: 4px;
        color: var(--font-title);
        font-size: 14px;
        border: 1px solid var(--border-color);
        margin-right: 10px;
        position: relative;
        .table-tag-box-item-img {
          width: 10px;
          height: 9px;
          position: absolute;
          right: 0px;
          bottom: 0px;
        }
      }
      .table-tag-box-item-active {
        border: 1px solid var(--border-primary-color);
        color: var(--font-primary-color);
      }
    }
    /deep/ .cell {
      display: inline-block;
    }
    .table-btn {
      // width: 82px;
      // height: 27px;
      // line-height: 27px;
      color: var(--primary-text-color);
      // background-color: var(--background-primary-color);
      // text-align: center;
      font-size: 14px;
      // border-radius: 12px;
      // margin: 0 auto;
      cursor: pointer;
      // display: flex;
      // align-items: center;
      // justify-content: center;
    }
  }
}
.finance-modal {
  width: 100%;
  height: 690px;
  background: linear-gradient(180deg, var(--background-light-blue) 0%, var(--background-color) 100%);
  position: absolute;
  top: 0px;
  left: 0px;
  z-index: -1;
}
.my-dialog {
  color: var(--font-title);
  font-size: 14px;
  .my-dialog-buy {
    .time-limits {
      .time-limits-title {
        font-size: 16px;
        margin-bottom: 14px;
      }
      .time-limits-main {
        display: flex;
        flex-wrap: wrap;
        .time-limits-item {
          width: 76px;
          height: 65px;
          border: 1px solid var(--border-color);
          border-radius: 6px;
          margin-right: 11px;
          text-align: center;
          box-sizing: border-box;
          margin-bottom: 10px;
          cursor: pointer;
          .time-limits-item-value {
            font-size: 14px;
            height: 20px;
            line-height: 20px;
            margin-top: 15px;
          }
          .time-limits-item-lable {
            font-size: 12px;
            color: var(--font-subtitle);
            height: 20px;
            line-height: 20px;
          }
        }
        .time-limits-item-active {
          border: 1px solid var(--border-primary-color);
          .time-limits-item-value {
            color: var(--font-primary-color);
          }
        }
      }
    }
    .sg-quantity {
      .sg-quantity-title {
        font-size: 16px;
        margin-top: 20px;
        margin-bottom: 18px;
      }
      .sg-quantity-input {
        width: 432px;
        height: 44px;
        line-height: 44px;    
        background: var(--background-input-gray);
        border: 1px solid var(--border-tag-gray);
        border-radius: 20px;
        display: flex;
        margin-bottom: 13px;
        .sg-quantity-input-main {
          width: 328px;
          /deep/ .el-input__inner {
            background-color: var(--background-input-gray) !important;
          }
        }
        .sg-quantity-token {
          color: var(--font-subtitle);
        }
        .sg-quantity-max {
          color: var(--font-primary-color);
          cursor: pointer;
          margin-left: 31px;
        }
      }
      .sg-quantity-balance {
        font-size: 12px;
        color: var(--font-subtitle);
        display: flex;
        align-items: center;
        margin-bottom: 22px;
        .sg-quantity-balance-value {
          font-size: 14px;
          color: var(--font-title);
          margin-left: 8px;
        }
        .sg-quantity-transfer {
          width: 15px;
          height: 15px;
          margin-left: 10px;
          cursor: pointer;
        }
      }
    }
    .single-kz {
      .single-kz-title {
        height: 22px;
        line-height: 22px;
        font-size: 16px;
        color: var(--font-title);
        margin-bottom: 15px;
      }
      .single-kz-main {
        .single-kz-row {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          margin-bottom: 22px;
          .single-kz-lable {
            color: var(--font-subtitle);
          }
          .single-kz-value-green {
            color: var(--status-success);
          }
        }
      }
    }
    .sg-rule {
      .sg-rule-title {
        height: 22px;
        line-height: 22px;
        font-size: 16px;
        color: var(--font-title);
        margin-bottom: 15px;
      }
      .sg-rule-main {
        .sg-rule-row {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          margin-bottom: 22px;
          .sg-rule-lable {
            color: var(--font-subtitle);
          }
        }
      }
    }
    .sg-radio {
      /deep/ .el-checkbox__input .el-checkbox__inner{
        border-radius: 50% !important;
      }
      /deep/ .el-checkbox__input.is-checked .el-checkbox__inner{
        border-radius: 50% !important;
      }
      /deep/ .el-checkbox__input.is-indeterminate .el-checkbox__inner{
        border-radius: 50% !important;
      }
      .sg-radio-link {
        color: var(--font-primary-color);
        cursor: pointer;
      }
      > div {
        display: inline;
        word-break: break-all;
        &:nth-child(2) {
          margin: 0 4px;
        }
      }
    }
    .sgradio-zh-tw {
      > div {
        &:nth-child(2) {
          margin-right: 0;
        }
      }
    }
    .sg-foot {
      display: flex;
      justify-content: space-between;
      margin-top: 20px;
      .sg-foot-btn {
        width: 212px;
        height: 40px;
        line-height: 40px;
        text-align: center;
        background-color: var(--background-input-gray);
        border-radius: 20px;
        cursor: pointer;
      }
      .sg-foot-ok {
        width: 212px;
        height: 40px;
        line-height: 40px;
        color: var(--font-white);
        text-align: center;
        background-color: var(--background-primary-color);
        border-radius: 20px;
        cursor: pointer;
      }
    }
  }
  .my-dialog-succeed {
    .succeed-logo {
      width: 147px;
      height: 140px;
    }
    .succeed-title {
      font-size: 16px;
      text-align: center;
      margin-top: 12px;
    }
    .sg-num {
      font-size: 16px;
      display: flex;
      justify-content: space-between;
      margin-bottom: 20px;
      margin-top: 40px;
      .sg-num-value {
        font-size: 14px;
      }
    }
    .sg-rule {
      .sg-rule-title {
        height: 22px;
        line-height: 22px;
        font-size: 16px;
        color: var(--font-title);
        margin-bottom: 15px;
      }
      .sg-rule-main {
        .sg-rule-row {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          margin-bottom: 22px;
          .sg-rule-lable {
            color: var(--font-subtitle);
          }
        }
      }
    }
    .sg-foot {
      display: flex;
      justify-content: space-between;
      margin-top: 20px;
      .sg-foot-btn {
        width: 212px;
        height: 40px;
        line-height: 40px;
        text-align: center;
        background-color: var(--background-light-grey);
        border-radius: 20px;
        cursor: pointer;
      }
      .sg-foot-ok {
        width: 212px;
        height: 40px;
        line-height: 40px;
        color: var(--font-black);
        text-align: center;
        background-color: var(--background-primary-color);
        border-radius: 20px;
        cursor: pointer;
      }
    }
  }
  /deep/ .el-input__inner {
    width: 328px;
    background-color: var(--background-input) !important;
    border: none;
    border-radius: 20px;
    color: var(--font-white);
  }
}
/deep/ .el-dialog__body {
  padding: 26px 24px;
}
</style>
