<template>
  <div class="market-all">
    <div class="content">
      <div class="market-header">
        <div class="market-title">{{ $t("future.市场概览") }}</div>
        <div class="tabs">
          <div class="tab tab-1">
            <div class="title">{{ $t("home.market.remenbang") }}</div>
            <div class="list-data">
              <el-skeleton :rows="3" animated v-if="loading0" />
              <div
                v-else
                v-for="(item, index) in dataFile0"
                class="item-one"
                :key="index"
                @click.once="toTrade(item)"
              >
                <div class="coin-info1">
                  <div class="img-icon">
                    <img
                      referrer="no-referrer|origin|unsafe-url"
                      :src="item.icon"
                      alt=""
                    />
                  </div>
                  <span class="name">{{ item.symbol }}</span>
                </div>
                <div class="coin-info2 black">${{ item.indexPrice }}</div>
                <div class="coin-info3">
                  <span class="trend add " v-if="item.upRate > 0"
                    >+{{ item.upRate }}%</span
                  >
                  <span class="trend reduce" v-else>{{ item.upRate }}%</span>
                </div>
              </div>
            </div>
          </div>
          <div class="tab tab-2">
            <div class="title">{{ $t("home.market.zhangfubang") }}</div>
            <div class="list-data">
              <el-skeleton :rows="3" animated v-if="loading1" />
              <div
                v-else
                v-for="(item, index) in dataFile1"
                class="item-one"
                :key="index"
                @click.once="toTrade(item)"
              >
                <div class="coin-info1">
                  <div class="img-icon">
                    <img
                      referrer="no-referrer|origin|unsafe-url"
                      :src="item.icon"
                      alt=""
                    />
                  </div>
                  <span class="name">{{ item.symbol }}</span>
                </div>
                <div class="coin-info2 black">${{ item.indexPrice }}</div>
                <div class="coin-info3">
                  <span class="trend add " v-if="item.upRate > 0"
                    >+{{ item.upRate }}%</span
                  >
                  <span class="trend reduce" v-else>{{ item.upRate }}%</span>
                </div>
              </div>
            </div>
          </div>
          <div class="tab tab-3">
            <div class="title">{{ $t("home.market.diefubang") }}</div>
            <div class="list-data">
              <el-skeleton :rows="3" animated v-if="loading2" />
              <div
                v-else
                v-for="(item, index) in dataFile2"
                class="item-one"
                :key="index"
                @click.once="toTrade(item)"
              >
                <div class="coin-info1">
                  <div class="img-icon">
                    <img
                      referrer="no-referrer|origin|unsafe-url"
                      :src="item.icon"
                      alt=""
                    />
                  </div>
                  <span class="name">{{ item.symbol }}</span>
                </div>
                <div class="coin-info2 black">${{ item.indexPrice }}</div>
                <div class="coin-info3">
                  <span class="trend add " v-if="item.upRate > 0"
                    >+{{ item.upRate }}%</span
                  >
                  <span class="trend reduce" v-else>{{ item.upRate }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="market-table">
        <div class="coin-list active">
          <div class="coin-list-tabs">
            <span
              :class="tabIndex == 0 ? 'active' : ''"
              @click="handleChangeTabs('0')"
              >{{ $t("future.favorites") }}</span
            >
            <span
              :class="tabIndex == 2 ? 'active' : ''"
              @click="handleChangeTabs('2')"
              >{{ $t("spot.现货") }}</span
            >
            <span
              :class="tabIndex == 1 ? 'active' : ''"
              @click="handleChangeTabs('1')"
              >USDT{{ $t("future.合约") }}</span
            >
          </div>
          <div class="markets-info animationCross">
            <div class="maxWidth sides">
              <div v-show="tabIndex == 0" class="currencyList">
                <div class="tabs-button">
                  <div
                    :class="buttonType == 1 ? 'but-item-active' : 'but-item'"
                    @click="() => changeType(1)"
                  >
                    {{ $t("spot.现货") }}
                  </div>
                  <div
                    :class="buttonType == 2 ? 'but-item-active' : 'but-item'"
                    @click="() => changeType(2)"
                  >
                    {{ $t("future.合约") }}
                  </div>
                </div>
                <el-table
                  v-show="buttonType == 1"
                  :data="spotListSelfData"
                  style="width: 100%"
                  v-loading="loading"
                >
                  <el-table-column
                    prop="name"
                    :label="$t('home.market.jiaoyidui')"
                  >
                    <template slot-scope="scope">
                      <div class="coin-info" style="width:300px;">
                        <i
                          v-if="isLogin"
                          :class="{ 'icon-star-active': scope.row.isSelf == true }"
                          class="iconfont-new icon-bianzu-14 icon-star"
                          @click="handStar(scope.row, 2)"
                        ></i>
                        <img
                          referrer="no-referrer|origin|unsafe-url"
                          :src="scope.row.icon"
                          alt=""
                        />
                        <span class="name"
                          >{{ scope.row.coinName }}
                          <span class="name-2"
                            >/{{ scope.row.payCoinName }}</span
                          ></span
                        >
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column :label="$t('home.market.hangqing')">
                    <template slot-scope="scope">
                      <div
                        style="height: 30px;"
                        :id="'sparklineSpotSelf' + scope.$index"
                      />
                      {{
                        drawChartsSpot(
                          scope.row.littleKline,
                          scope.$index,
                          scope.row.range,
                          `sparklineSpotSelf${scope.$index}`
                        )
                      }}
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="indexPrice"
                    :label="$t('home.market.jiage')"
                  >
                    <template slot-scope="scope">
                      <span class="black">${{ scope.row.price || "--" }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column :label="$t('home.market.zhangdiefu')">
                    <template slot-scope="scope">
                      <span class="trend add " v-if="scope.row.range > 0"
                        >+{{ scope.row.range }}%</span
                      >
                      <span class="trend reduce" v-else
                        >{{ scope.row.range }}%</span
                      >
                    </template>
                  </el-table-column>
                  <el-table-column
                    :label="$t('home.market.caozuo')"
                    width="100px"
                    align="right"
                    header-align="right"
                    class="lastAction"
                  >
                    <template slot-scope="scope">
                      <div
                         type="primary"
                        class="transactionBtn"
                        @click.stop="toSpot(scope.row)"
                        >{{ $t("home.market.jiaoyi") }} <i class="el-icon-right"></i>
                      </div>
                    </template>
                  </el-table-column>
                </el-table>
                <el-table
                  v-show="buttonType == 2"
                  :data="coinListSelfData"
                  style="width: 100%"
                  v-loading="loading"
                >
                  <el-table-column
                    prop="name"
                    :label="$t('home.market.jiaoyidui')"
                  >
                    <template slot-scope="scope">
                      <div class="coin-info" style="width:300px;">
                        <i
                          v-if="isLogin"
                          :class="{ 'icon-star-active': scope.row.isSelf == true }"
                          class="iconfont-new icon-bianzu-14 icon-star"
                          @click="handStar(scope.row, 1)"
                        ></i>
                        <img
                          referrer="no-referrer|origin|unsafe-url"
                          :src="scope.row.icon"
                          alt=""
                        />
                        <span class="name">{{ scope.row.symbol }}</span>
                        <span class="name-2">{{ $t("future.永续") }}</span>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column :label="$t('home.market.hangqing')">
                    <template slot-scope="scope">
                      <div
                        style="height: 30px;"
                        :id="'sparklineSelf' + scope.$index"
                      />
                      {{
                        drawCharts(
                          scope.row.littleKline,
                          scope.$index,
                          scope.row.upRate,
                          `sparklineSelf${scope.$index}`
                        )
                      }}
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="indexPrice"
                    :label="$t('home.market.jiage')"
                  >
                    <template slot-scope="scope">
                      <span class="black">${{ scope.row.indexPrice }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column :label="$t('home.market.zhangdiefu')">
                    <template slot-scope="scope">
                      <span class="trend add " v-if="scope.row.upRate > 0"
                        >+{{ scope.row.upRate }}%</span
                      >
                      <span class="trend reduce" v-else
                        >{{ scope.row.upRate }}%</span
                      >
                    </template>
                  </el-table-column>
                  <el-table-column
                    :label="$t('home.market.caozuo')"
                    width="100px"
                    align="right"
                    header-align="right"
                    class="lastAction"
                  >
                    <template slot-scope="scope">
                      <div
                        type="primary"
                        class="transactionBtn"
                        @click.once="toTrade(scope.row)"
                        >{{ $t("home.market.jiaoyi") }}<i class="el-icon-right"></i>
                        </div>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
              <div v-show="tabIndex == 1" class="currencyList">
                <el-table
                  :data="coinListData"
                  style="width: 100%"
                  v-loading="loading"
                >
                  <el-table-column
                    prop="name"
                    :label="$t('home.market.jiaoyidui')"
                  >
                    <template slot-scope="scope">
                      <div class="coin-info" style="width:300px;">
                        <i
                          v-if="isLogin"
                          :class="{ 'icon-star-active': scope.row.isSelf == true }"
                          class="iconfont-new icon-bianzu-14 icon-star"
                          @click="handStar(scope.row, 1)"
                        ></i>
                        <img
                          referrer="no-referrer|origin|unsafe-url"
                          :src="scope.row.icon"
                          alt=""
                        />
                        <span class="name">{{ scope.row.symbol }}</span>
                        <span class="name-2">{{ $t("future.永续") }}</span>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column :label="$t('home.market.hangqing')">
                    <template slot-scope="scope">
                      <div
                        style="height: 30px;"
                        :id="'sparklineq' + scope.$index"
                      />
                      {{
                        drawCharts(
                          scope.row.littleKline,
                          scope.$index,
                          scope.row.upRate,
                          `sparklineq${scope.$index}`
                        )
                      }}
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="indexPrice"
                    :label="$t('home.market.jiage')"
                  >
                    <template slot-scope="scope">
                      <span class="black">${{ scope.row.indexPrice }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column :label="$t('home.market.zhangdiefu')">
                    <template slot-scope="scope">
                      <span class="trend add " v-if="scope.row.upRate > 0"
                        >+{{ scope.row.upRate }}%</span
                      >
                      <span class="trend reduce" v-else
                        >{{ scope.row.upRate }}%</span
                      >
                    </template>
                  </el-table-column>
                  <el-table-column
                    :label="$t('home.market.caozuo')"
                    width="100px"
                    align="right"
                    header-align="right"
                    class="lastAction"
                  >
                    <template slot-scope="scope">
                      
                      <div
                        type="primary"
                        class="transactionBtn"
                        @click.stop="toTrade(scope.row)"
                        >{{ $t("home.market.jiaoyi") }} <i class="el-icon-right"></i>
                      </div>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
              <div v-show="tabIndex == 2" class="currencyList">
                <el-table
                  :data="coinSpotList"
                  style="width: 100%"
                  v-loading="loading"
                >
                  <el-table-column
                    prop="name"
                    :label="$t('home.market.jiaoyidui')"
                  >
                    <template slot-scope="scope">
                      <div class="coin-info" style="width:300px;">
                        <i
                          v-if="isLogin"
                          :class="{ 'icon-star-active': scope.row.isSelf == true }"
                          class="iconfont-new icon-bianzu-14 icon-star"
                          @click="handStar(scope.row, 2)"
                        ></i>
                        <img
                          referrer="no-referrer|origin|unsafe-url"
                          :src="scope.row.icon"
                          alt=""
                        />
                        <span class="name"
                          >{{ scope.row.coinName }}
                          <span class="name-2"
                            >/{{ scope.row.payCoinName }}</span
                          ></span
                        >
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column :label="$t('home.market.hangqing')">
                    <template slot-scope="scope">
                      <div
                        style="height: 30px;"
                        :id="'sparklinespot' + scope.$index"
                      />
                      {{
                        drawChartsSpot(
                          scope.row.littleKline,
                          scope.$index,
                          scope.row.range,
                          `sparklinespot${scope.$index}`
                        )
                      }}
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="indexPrice"
                    :label="$t('home.market.jiage')"
                  >
                    <template slot-scope="scope">
                      <span class="black">${{ scope.row.price || "--" }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column :label="$t('home.market.zhangdiefu')">
                    <template slot-scope="scope">
                      <span class="trend add " v-if="scope.row.range > 0"
                        >+{{ scope.row.range }}%</span
                      >
                      <span class="trend reduce" v-else
                        >{{ scope.row.range }}%</span
                      >
                    </template>
                  </el-table-column>
                  <el-table-column
                    :label="$t('home.market.caozuo')"
                    width="100px"
                    align="right"
                    header-align="right"
                    class="lastAction"
                  >
                    <template slot-scope="scope">
                      <div
                        type="primary"
                        class="transactionBtn"
                        @click.stop="toSpot(scope.row)"
                        >{{ $t("home.market.jiaoyi") }} <i class="el-icon-right"></i>
                      </div>
                    </template>
                  </el-table-column>
                </el-table>
                <!-- 现货列表分页 -->
                <div class="pagination-wrapper" v-if="pageConfig.total > 0" style="margin-top: 20px; text-align: center; display: flex; justify-content: center;">
                  <el-pagination
                    @size-change="handleSpotSizeChange"
                    @current-change="handleSpotPageChange"
                    :current-page="pageConfig.pageNum"
                    :page-sizes="[20, 50, 100, 200]"
                    :page-size="pageConfig.pageSize"
                    layout="total, sizes, prev, pager, next, jumper"
                    :total="pageConfig.total"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// import sparkline from "@fnando/sparkline";
import myUtils from "@/lib/utils/myutils.js";
export default {
  data() {
    return {
      loading0: true,
      dataFile0: [],
      loading1: false,
      dataFile1: [],
      loading2: false,
      dataFile2: [],
      hotListTimer: null,
      tabIndex: 2,
      buttonType: 1, // 自选里的现货 1:现货 2:合约
      coinListData: [],
      coinListSelfData: [],
      coinSpotList: [],
      spotListSelfData: [],
      dataType: "1",
      loading: false,
      isLogin: false,
      pageConfig:{
        pageSize: 50,
        pageNum: 1,
        total: 0
      }
    };
  },
  created() {
    this.hotTimeFn();
    this.getCoinList();
    this.getSpotList();
    let userInfo = localStorage.getItem("userInfo") || {};
    if (typeof userInfo === "string") {
      userInfo = JSON.parse(userInfo);
    }
    this.isLogin = !!userInfo.username;
  },
  methods: {
    changeType(type) {
      this.buttonType = type;
      if (type == 1) {
        this.getSpotListSelf();
      }
      if (type == 2) {
        this.getCoinListSelf();
      }
    },
    hotTimeFn() {
      let _that = this;
      _that.getHotData();
      _that.getUpData();
      _that.getDownData();
      // 轮询
      /*     _that.hotListTimer = setInterval(() => {
        // 倒计时结束后需要执行的操作
        _that.getHotData();
        _that.getUpData();
        _that.getDownData();
      }, 5000);*/
    },
    getUpData() {
      let params = {
        isNeedKLine: false,
      };
      this.loading1 = true;
      this.$Server.get("/uswap/api/contractIncreaseList", params).then(res => {
        const list = res.data.data || [];
        this.dataFile1 = list.length > 3 ? list.slice(0, 3) : list;
        this.loading1 = false;
      });
    },
    handStar(mdata, type) {
      if (type === 1) {
        this.debounceClick(mdata);
      } else if (type === 2) {
        this.debounceClickSpot(mdata);
      }
    },
    debounceClick: myUtils.debounce(function(data) {
      this.addList(data);
    }, 1000),
    async addList(coindata) {
      let params = {
        swapId: coindata.swapId
      };
      if (coindata.isSelf == true) {
        const { data } = await this.$Server.post(
          "/uswap/api/cancelSelfSwap",
          params
        );
        if (data.code == 200) {
          this.$notify({
            title: this.$t("future.取消成功"),
            type: "success",
            position: "top-left"
          });
          if (this.tabIndex == 0) {
            this.getCoinListSelf();
          } else if (this.tabIndex == 1) {
            this.getCoinList();
          } else if (this.tabIndex == 2) {
            this.getSpotList();
          }
        }
      } else {
        const { data } = await this.$Server.post(
          "/uswap/api/setSelfSwap",
          params
        );
        if (data.code == 200) {
          this.$notify({
            title: this.$t("future.添加成功"),
            type: "success",
            position: "top-left"
          });
          if (this.tabIndex == 0) {
            this.getCoinListSelf();
          } else if (this.tabIndex == 1) {
            this.getCoinList();
          } else if (this.tabIndex == 2) {
            this.getSpotList();
          }
        }
      }
    },
    debounceClickSpot: myUtils.debounce(function(data) {
      this.addListSpot(data);
    }, 1000),
    async addListSpot(coindata) {
      let params = {
        swapId: coindata.id
      };
      if (coindata.isSelf == true) {
        const { data } = await this.$Server.post(
          "/spot/trade/cancelSelfSwap",
          params
        );
        if (data.code == 200) {
          this.$notify({
            title: this.$t("spot.取消成功"),
            type: "success",
            position: "top-left"
          });
          if (this.tabIndex == 0) {
            this.getSpotListSelf();
          } else if (this.tabIndex == 2) {
            this.getSpotList();
          }
        }
      } else {
        const { data } = await this.$Server.post(
          "/spot/trade/setSelfSwap",
          params
        );
        if (data.code == 200) {
          this.$notify({
            title: this.$t("spot.添加成功"),
            type: "success",
            position: "top-left"
          });
          if (this.tabIndex == 0) {
            this.getSpotListSelf();
          } else if (this.tabIndex == 2) {
            this.getSpotList();
          }
        }
      }
    },
    // 现货列表查询
    getSpotList() {
      this.loading = true;
      const params = {
        pageSize: this.pageConfig.pageSize,
        pageNum: this.pageConfig.pageNum
      };
      this.$Server.get("/spot/web/coinTradeInfoPage", params).then(res => {
        if (res.data.code == 200) {
          console.log("res.data.data.list ====>", res.data.data.list);
          this.coinSpotList = res.data.data.list || [];
          this.pageConfig.total = res.data.data.total || 0;
        }
        this.loading = false;
      });
    },
    toTrade(data) {
      let symbol = data.symbol;
      this.$router.push({
        path:
          "/" +
          this.$route.params.lang +
          "/futures/" +
          symbol.replace(/\//g, "")
      });
    },
    toSpot(data) {
      let symbol = data.symbol;
      this.$router.push({
        path:
          "/" + this.$route.params.lang + "/spots/" + symbol.replace(/\//g, "")
      });
    },
    getDownData() {
      let params = {
        isNeedKLine: false,
      };
      this.loading2 = true;
      this.$Server.get("/uswap/api/contractDeclineList", params).then(res => {
        const list = res.data.data || [];
        this.dataFile2 = list.length > 3 ? list.slice(0, 3) : list;
        this.loading2 = false;
      });
    },
    getHotData() {
      this.loading0 = true;
      let params = {
        isNeedKLine: false
      };
      this.$Server.get("/uswap/api/contractHotList", params).then(res => {
        const list = res.data.data || [];
        this.dataFile0 = list.length > 3 ? list.slice(0, 3) : list;
        this.loading0 = false;
      });
    },
    handleChangeTabs(val) {
      this.tabIndex = val;
      this.dataType = val;
      if (val == 0) {
        this.getCoinListSelf();
        this.getSpotListSelf();
      } else if (val == 1) {
        this.getCoinList();
      } else if (val == 2) {
        this.getSpotList();
      }
    },

    drawCharts(row, index, upRate, idStr) {
      let lineData = [];
      row.map(item => {
        lineData.push(item.close);
      });
      lineData = lineData.reverse();
      const min = Math.min(...lineData);
      lineData = lineData.map(item => {
        return item - min;
      });
      this.$nextTick(function() {
        const stroke = upRate > 0 ? "rgba(46,175,112,1)" : "rgba(227,73,73,1)";
        const fill =
          upRate > 0 ? "rgba(46,175,112,0.15)" : "rgba(227,73,73,0.18)";
        const updatingChart = $(`#${idStr}`).peity("line", {
          width: 100,
          height: 30,
          stroke,
          fill
        });
        updatingChart.text(lineData).change();
      });
    },
    drawChartsSpot(row, index, range, idStr) {
      let lineData = [];
      row.map(item => {
        lineData.push(item.close);
      });
      lineData = lineData.reverse();
      const min = Math.min(...lineData);
      lineData = lineData.map(item => {
        return item - min;
      });
      this.$nextTick(function() {
        const stroke = range > 0 ? "rgba(46,175,112,1)" : "rgba(227,73,73,1)";
        const fill =
          range > 0 ? "rgba(46,175,112,0.15)" : "rgba(227,73,73,0.18)";
        const updatingChart = $(`#${idStr}`).peity("line", {
          width: 100,
          height: 30,
          stroke,
          fill
        });
        updatingChart.text(lineData).change();
      });
    },

    // 合约列表查询
    getCoinList(type) {
      let that = this;
      this.loading = true;
      that.$Server.get("/uswap/web/contractList",{...this.pageConfig}).then(res => {
        this.loading = false;
        if (res.data.code == 200) {
          that.coinListData = res.data.data.list || [];
          let symbolList = [];
          that.coinListData.map(item => {
            symbolList.push(item.symbol);
            item.indexPrice = parseFloat(item.indexPrice); //转换数字类型
            item.upRate = parseFloat(item.upRate); //转换数字类型
          });
          that.symbolList = symbolList;
          that.$store.commit("user/saveCoinList", symbolList);
          if (type) {
            that.checkSymbol(symbolList);
          }
        } 
      });
    },
    // 合约自选列表查询
    getCoinListSelf() {
      let that = this;
      that.$Server.get("/uswap/web/selfContractList",{...this.pageConfig}).then(res => {
        if (res.data.code == 200) {
          that.coinListSelfData = res.data.data.list || [];
        } else {
          that.coinListSelfData = [];
        }
      });
    },
    // 现货自选列表查询
    getSpotListSelf() {
      let that = this;
      that.$Server.get("/spot/web/selfCoinTradeInfoPage",{...this.pageConfig}).then(res => {
        if (res.data.code == 200) {
          that.spotListSelfData = res.data.data.list || [];
        } else {
          that.spotListSelfData = [];
        }
      });
    },
    symbolChange(data, type) {
      if (type == 1) {
        this.debounceClick(data);
      } else {
        let symbol = data.symbol;
        this.$router.push({
          name: "futures",
          query: { symbol: symbol.replace(/\//g, "") }
        });
      }
    },
    // 现货列表分页处理
    handleSpotPageChange(currentPage) {
      this.pageConfig.pageNum = currentPage;
      this.getSpotList();
    },
    // 现货列表每页显示数量变化
    handleSpotSizeChange(size) {
      this.pageConfig.pageSize = size;
      this.pageConfig.pageNum = 1;
      this.getSpotList();
    }
  }
};
</script>
<style lang="less" scoped>
/deep/.el-table__empty-text {
  margin-top: 70px;
}
/deep/.el-table__header-wrapper {
  margin-bottom: 12px;
}
.market-all {
  display: flex;
  justify-content: center; /* 居中排列 start：从行首开始排列；end：从行尾开始排列 */
  align-items: center; // 居中对齐弹性盒-纵轴上居中
  min-width: 1248px;
  overflow: auto;
  // margin-top: 46px;
  padding: 46px 0 0 0;
  scrollbar-width: none; /* firefox /-ms-overflow-style: none; / IE 10+ */
  overflow-x: hidden;
  overflow-y: auto;
  background-color: var(--background-pure-white);
  // 去掉右侧滚动条
  ::-webkit-scrollbar {
    display: none; /* Chrome Safari */
  }
  .content {
    width: 1248px;
    .market-header {
      width: 100%;
      .market-title {
        height: 33px;
        font-size: 28px;
        color: var(--font-title);
        line-height: 33px;
        font-style: normal;
      }
      .tabs {
        margin-top: 28px;
        display: flex;
        justify-content: space-between;
        .tab {
          width: 370px;
          border-radius: 12px;
          // border: 1px solid var(--border-color);
          padding: 16px 16px 8px 16px;
          min-height: 135px;
          background-color: var(--background-tablecell-bg);
          &:hover {
            background-color: var(--background-table-hover);
          }
          .title {
            height: 15px;
            font-size: 12px;
            color: var(--font-title);
            line-height: 15px;
            display: flex;
            font-style: normal;
            font-weight: 500;
          }
          .list-data {
            margin-top: 11px;
            height: 120px;
            .item-one {
              display: flex;
              align-items: center; // 居中对齐弹性盒-纵轴上居中
              justify-content: space-between;
              line-height: 40px;
              height: 40px;
              font-size: 14px;
              color: var(--font-title);
              text-align: left;
              font-style: normal;
              .coin-info1 {
                width: 160px;
                display: inline-flex;
                font-weight: 400;
                .img-icon {
                  width: 24px;
                  height: 24px;
                  margin: 8px 8px 0 0;
                  //background-image: url("../../../assets/userasset/bi.svg");
                  background-repeat: no-repeat;
                  > img {
                    width: 24px;
                    height: 24px;
                  }
                }
                .name {
                  color: var(--font-title);
                  font-weight: 500;
                }
              }
              .coin-info2 {
                width: 140px;
                direction: ltr;
                display: inline-block;
              }
            }
          }
          .trend {
            font-size: 14px;
            font-weight: 500;
            color: var(--trend-up);
            line-height: 24px;
          }

          .add {
            color: var(--trend-up);
            direction: ltr;
            display: inline-block;
          }

          .reduce {
            color: var(--trend-down);
            direction: ltr;
            display: inline-block;
          }
        }
      }
    }
    .market-table {
      margin-top: 68px;
      width: 100%;
      min-height: 600px;
      background-color: var(--background-pure-white);
      .coin-list {
        .coin-list-tabs {
          font-size: 16px;
          color: var(--font-subtitle);
          font-style: normal;
          span {
              color: var(--font-subtitle);
               font-size: 16px;
               display: inline-block;
               margin-right: 28px;
               padding: 8px 20px;
               border-radius: 36px;
               transition: all 0.3s ease;
               cursor: pointer; // 添加鼠标悬浮手型指针样式

               &.active {
                 background-color: var(--button-register-bg);
                 color: var(--font-black);
                 font-weight: 500;
               }
          }
        }
        .active {
          color: var(--font-title);
          font-weight: 500;
        }
      }
    }
    .markets-info {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 24px;

      ul {
        display: flex;
        justify-content: space-between;
      }
      .maxWidth1 {
        width: calc(100% + 48px);
        margin: 0 -24px;
      }
    }
    .markets-info {
      background: var(--background-pure-white);
      padding-top: 0;
      padding-bottom: 70px;

      .icon-star {
        cursor: pointer;
        font-size: 16px;
        color: #B3B3B3;
      }

      .icon-star-active { 
        color: var(--font-primary-color);
      }

      .title {
        font-size: 36px;
        font-weight: bold;
        color: var(--font-dark-black);
        line-height: 50px;
        margin-bottom: 28px;
        padding: 0 16px;
      }

      .desc {
        font-size: 14px;
        font-weight: 400;
        color: rgba(0, 0, 0, 0.85);
        line-height: 17px;
        margin-bottom: 64px;
      }

      .currencyList {
        .currencyType {
          margin-bottom: 40px;
          padding: 0 16px;
          a {
            color: var(--font-default-color);
            font-size: 24px;
            display: inline-block;
            margin-right: 32px;
            font-weight: 500;
          }

          a.active {
            color: var(--font-dark-black);
          }
        }

        .transactionBtn {
          // border: 1px solid var(--border-primary-color) !important;
          background: none !important;
          color: var(--font-whit) !important;
          border-radius: 6px !important;
          height: 24px;
          padding: 0 12px;
          &:hover {
            // background: var(--background-primary-color) !important;
            color: var(--button-register-bg) !important;
          }
        }
        .up {
          animation: colorChangeUp 0.3s;
        }
        .down {
          animation: colorChangeDown 0.3s;
        }
        .add {
          color: var(--up-color);
          direction: ltr;
          display: inline-block;
          font-weight: 500;
        }

        .reduce {
          color: var(--down-color);
          direction: ltr;
          display: inline-block;
          font-weight: 500;
        }
        .black {
          font-size: 16px;
          color: var(--font-title);
          font-weight: 500;
        }

        /deep/.el-button {
          width: 76px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /deep/ .el-table::before {
          display: none;
        }
        /deep/ .el-loading-mask{
          background: var(--background-dark) !important; 
        }
        /deep/ .el-table {
        background-color: var(--background-pure-white) !important;
        border-collapse: separate !important;
        border-spacing: 0 8px !important;
        overflow: hidden;
        .el-table_body{
          -webkit-border-vertical-spacing: 10px !important;
        }
        
      }
      /deep/ .el-table__body{
        -webkit-border-vertical-spacing: 10px !important;
      }
      /deep/ .el-table th {
        background-color: var(--background-pure-white) !important;
      }
      /deep/ .el-table td {
        border-radius: 0 !important;
        position: relative;
      }
      /deep/ .el-table__row {
        background-color: transparent !important;
        border-radius: 20px !important;
        overflow: hidden !important;
      }

      /deep/ .el-table__row td:first-child {
        border-start-start-radius: 20px !important;
        border-end-start-radius: 20px !important;
      }

      /deep/ .el-table__row td:last-child {
        border-start-end-radius: 20px !important;
        border-end-end-radius: 20px !important;
      }
        /deep/ .el-table .cell {
          padding-left: 0;
          font-size: 16px;
          color: var(--font-title);
          .has-no-kline {
            margin-top: -35px;
          }
        }
        /deep/.el-table .el-table__cell.is-right {
          padding-right: 0;
          margin-right: 0;
        }
        /deep/.el-table .el-table__cell {
          text-align: unset;
        }

        /deep/ .el-table th > .cell {
          font-size: 14px;
          font-weight: 400;
          color: var(--font-subtitle);
          padding-right: 15px;
        }
        /deep/ .el-table--enable-row-hover .el-table__body tr:hover > td {
          background-color: var(--background-table-hover) !important;
          border: none !important;
        }
        /deep/ .is-right {
          .cell {
            text-align: right;
          }
        }
      //   /deep/ .el-table__row td:first-child {
      //   border-radius: 12px 0 0 12px !important;
      // }

      // /deep/ .el-table__row td:last-child {
      //   border-radius: 0 12px 12px 0 !important;
      // }
        /deep/ .el-table th:first-child > .cell {
          padding: 0 24px !important;
        }
        /deep/ .el-table th:nth-last-child(2) > .cell {
          padding-right: 24px !important;
        }
        /deep/ .el-table tr td:first-child .cell {
          padding-left: 24px;
        }
        /deep/ .el-table tr td:nth-last-child(2) > .cell {
          padding-right: 24px;
        }

        /deep/ .el-table--enable-row-hover .el-table__body tr:hover > td {
          background-color: var(--background-table-hover);
        }
        /deep/
          .el-table--enable-row-hover
          .el-table__body
          tr:hover
          > td:first-child {
          border-radius: 6px 0 0 6px;
        }

        /deep/
          .el-table--enable-row-hover
          .el-table__body
          tr:hover
          > td:last-child {
          border-radius: 0 6px 6px 0;
        }

        /deep/ .el-table td {
          padding: 20px 0;
        }

        /deep/ .el-table th {
          padding: 0;
          color: var(--font-default-color);
        }
        /deep/ .el-table tr td,
        /deep/ .el-table tr th {
          &:last-child {
            padding-right: 0;
          }
        }

        /deep/.el-table .cell {
          padding-right: 0 !important;
        }

        /deep/ .el-table td,
        /deep/ .el-table th.is-leaf {
          border-bottom: 0;
        }

        /deep/ .el-table tr {
          border-radius: 50px;
          background: var(--background-tablecell-bg)!important;
        }
        /deep/ .el-table__row {
          border-radius: 50px;
        }

        .coin-info {
          display: flex;
          align-items: center;
          //margin-left: 24px;
          img {
            width: 26px;
            height: 26px;
            margin: 0 12px;
          }

          .name {
            height: 19px;
            font-size: 16px;
            color: var(--font-title);
            line-height: 19px;
            text-align: left;
            font-style: normal;
            font-weight: 500;
          }
          .name-2 {
            height: 17px;
            font-size: 14px;
            color: var(--font-subtitle);
            line-height: 17px;
            text-align: left;
            font-style: normal;
          }
        }
        .tabs-button {
          display: flex;
          margin-bottom: 24px;
          .but-item {
            height: 30px;
            padding: 0 12px;
            margin-right: 16px;
            border-radius: 16px;
            font-size: 14px;
            color: var(--font-default-color);
            font-style: normal;
            display: flex;
            justify-content: center;
            align-items: center;
            font-weight: 500;
            border: 1px solid var(--border-color);
            &:hover {
              cursor: pointer;
            }
          }
          .but-item-active {
            height: 30px;
            padding: 0 12px;
            margin-right: 16px;
            border-radius: 16px;
            font-size: 14px;
            color: #000000;
            font-style: normal;
            display: flex;
            justify-content: center;
            align-items: center;
            font-weight: 500;
            background: var(--primary-color);
            &:hover {
              cursor: pointer;
            }
          }
        }
      }

      ul {
        li {
          text-align: left;
          width: 25%;
          height: 136px;
          box-sizing: border-box;
          padding-top: 24px;

          .coin-info {
            display: flex;
            align-items: top;

            img {
              width: 32px;
              height: 32px;
              margin: 0 12px;
            }

            .name {
              height: 17px;
              font-size: 14px;
              color: var(--font-title);
              line-height: 17px;
              text-align: left;
              font-style: normal;
              font-weight: 500;
            }

            .trend {
              font-size: 14px;
              font-weight: 500;
              color: var(--trend-up);
              line-height: 24px;
            }

            .add {
              color: var(--trend-up);
              direction: ltr;
              display: inline-block;
            }

            .reduce {
              color: var(--trend-down);
              direction: ltr;
              display: inline-block;
            }
          }

          .price {
            padding-left: 44px;
            font-size: 30px;
            font-weight: 500;
            color: rgba(0, 0, 0, 0.85);
            line-height: 30px;
            margin-bottom: 4px;
          }

          .cny-wrap {
            padding-left: 44px;
            font-size: 16px;
            font-family: Helvetica;
            font-weight: 500;
            color: rgba(0, 0, 0, 0.45);
            line-height: 24px;
          }
        }
      }
    }
  }
}
/deep/.el-skeleton {
  .el-skeleton__item {
    margin-top: 17px;
  }
}
.fa-style {
  .name {
    margin: 0 8px;
  }
  .coin-info2 {
    text-align: right;
  }

  .coin-list-tabs {
    span {
      margin-right: 0px !important;
      margin-left: 16px;
    }
  }
  .icon-star {
    margin-right: 0 !important;
  }
  .coin-info {
    margin-right: 24px;
  }
}
</style>
