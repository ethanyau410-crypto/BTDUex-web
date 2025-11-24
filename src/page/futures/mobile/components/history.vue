<template>
  <div
    class="transaction-records"
    :class="{ 'fa-style': $store.state.app.language === 'fa' }"
  >
    <headerVue></headerVue>
    <div class="tabs-list">
      <div
        v-for="(tab, index) in tabs"
        :key="index"
        @click="selectWind(index)"
        :class="['tab-item', tab.key === topActive ? 'active' : '']"
      >
        {{ tab.title }}
      </div>
    </div>
    <div class="tabs-content">
      <el-form :inline="true" :model="form" label-width="40">
        <div class="bm bm-pj w100">
          <div class="bm">
            <el-form-item prop="symbol" :label="$t('spot.币对') + ':'">
              <span
                @click="sybolShowLog('symbolDialogData')"
                class="value bm bm-ac"
              >
                {{ form.symbol ? form.symbol : $t("spot.全部")
                }}<i class="el-icon-caret-bottom el-icon--right"></i>
              </span>
            </el-form-item>
            <el-form-item prop="side" :label="$t('spot.方向') + ':'">
              <span
                @click="sybolShowLog('sideDialogData')"
                class="value bm bm-ac"
              >
                {{ form.side ? sideFormat(form.side) : $t("spot.全部")
                }}<i class="el-icon-caret-bottom el-icon--right"></i>
              </span>
            </el-form-item>
            <el-form-item prop="status" :label="$t('spot.状态') + ':'">
              <span
                @click="sybolShowLog('statusDialogData')"
                class="value bm bm-ac"
              >
                {{ form.status ? statusFormat(form.status) : $t("spot.全部")
                }}<i class="el-icon-caret-bottom el-icon--right"></i>
              </span>
            </el-form-item>
          </div>
          <div class="bm bm-ac">
            <img
              width="16"
              @click.stop="openDateLog"
              src="@/assets/mobile/time.png"
              alt=""
            />
          </div>
        </div>
      </el-form>
      <div
        class="card-list"
        v-infinite-scroll="load"
        infinite-scroll-delay="300"
        infinite-scroll-distance="10"
        v-if="topActive == 1"
      >
        <div
          class="card-list-view"
          v-for="(item, index) in tableData"
          :key="item.id + 's' + index"
        >
          <div class="card-head">
            <div class="head-title bm bm-ac">
              {{ item.symbol }}{{ $t("future.永续") }}
              <div class="type bm bm-ac bm-pc">
                {{ $t("future.全仓") }}
              </div>
              <div class="mul">{{ item.mul }}x</div>
            </div>
          </div>
          <div
            :class="
              item.side == 'LONG'
                ? 'card-side  up'
                : item.compactType == 'BUY'
                ? 'card-side  up'
                : 'card-side down'
            "
          >
            <font v-if="orderListType == 2 || orderListType == 3">
              {{
                item.close == "0" && item.compactType == "BUY"
                  ? $t("future.开多")
                  : item.close == "1" && item.compactType == "BUY"
                  ? $t("future.平空")
                  : item.close == "0" && item.compactType == "SELL"
                  ? $t("future.开空")
                  : item.close == "1" && item.compactType == "SELL"
                  ? $t("future.平多")
                  : ""
              }}
            </font>
            <font v-else-if="orderListType == 4">
              {{ initMarket(item) }}
            </font>
            <font v-else>{{
              item.side == "LONG"
                ? $t("future.多")
                : item.compactType == "BUY"
                ? $t("future.多")
                : $t("future.空")
            }}</font>
          </div>
          <div class="card-view">
            <span>{{ $t("spot.成交价格") }}({{ item.priceUnit }})</span>
            <b>{{ item.tradePrice ? item.tradePrice : "--" }}</b>
          </div>
          <div class="card-view">
            <span>{{ $t("spot.成交数量") }}({{ item.numberUnit }})</span>
            <b>{{ item.numbers ? item.numbers : "--" }}</b>
          </div>
          <div class="card-view">
            <span>{{ $t("spot.手续费") }}({{ item.priceUnit }})</span>
            <b>{{ item.fee ? item.fee : "--" }}</b>
          </div>
          <div class="card-view">
            <span>{{ $t("spot.已实现盈亏") }}({{ item.priceUnit }})</span>
            <b>{{ item.profit ? item.profit : "--" }}</b>
          </div>
          <div class="card-view">
            <span>{{ $t("spot.成交时间") }}</span>
            <b>{{ item.createTime | ts }}</b>
          </div>
          <div class="card-view bm bm-ac">
            <span> {{ $t("finance.t30") }}</span>
            <b class="bm bm-ac"
              >{{ item.orderNo }}
              <img
                @click="copy(item.orderNo)"
                width="12"
                src="@/assets/mobile/copy.png"
                alt=""
            /></b>
          </div>
        </div>
      </div>
      <div
        class="card-list"
        v-infinite-scroll="load"
        infinite-scroll-delay="300"
        infinite-scroll-distance="10"
        v-else
      >
        <div
          class="card-list-view"
          v-for="(item, index) in tableData"
          :key="item.id + 'b' + index"
        >
          <div class="card-head">
            <div class="head-title bm bm-ac">
              {{ item.symbol }} {{ $t("future.永续") }}
              <div class="type bm bm-ac bm-pc">
                {{
                  item.tradeType == "1" ? $t("future.全仓") : $t("future.逐仓")
                }}
              </div>
              <div class="mul">{{ item.mul }}x</div>
            </div>
            <div
              class="head-right"
              @click="goDetail(item)"
              :class="
                item.status == 2 || item.status == 3
                  ? 'up'
                  : item.status == 4
                  ? 'down'
                  : ''
              "
            >
              {{ statusFormat(item.status) }}

              <i class="el-icon-arrow-right"></i>
            </div>
          </div>
          <div
            :class="
              item.side == 'LONG'
                ? 'card-side  up'
                : item.compactType == 'BUY'
                ? 'card-side  up'
                : 'card-side down'
            "
          >
            <font v-if="orderListType == 2 || orderListType == 3">
              {{
                item.close == "0" && item.compactType == "BUY"
                  ? $t("future.开多")
                  : item.close == "1" && item.compactType == "BUY"
                  ? $t("future.平空")
                  : item.close == "0" && item.compactType == "SELL"
                  ? $t("future.开空")
                  : item.close == "1" && item.compactType == "SELL"
                  ? $t("future.平多")
                  : ""
              }}
            </font>
            <font v-else-if="orderListType == 4">
              {{ initMarket(item) }}
            </font>
            <font v-else>{{
              item.side == "LONG"
                ? $t("future.多")
                : item.compactType == "BUY"
                ? $t("future.多")
                : $t("future.空")
            }}</font>
            /
            <font>
              {{ item | dealWayFormat(te) }}
            </font>
          </div>

          <div class="card-view-style2">
            <div class="card-view">
              <span>{{ $t("spot.委托价") }}({{ item.priceUnit }})</span>
              <b>{{ item.delegationPrice ? item.delegationPrice : "--" }}</b>
            </div>
            <div class="card-view">
              <span>{{ $t("spot.成交均价") }}({{ item.priceUnit }})</span>
              <b>{{ item.avgPrice ? item.avgPrice : "--" }}</b>
            </div>
            <div class="card-view right">
              <span> {{ $t("spot.已实现盈亏") }}</span>
              <div class="bm bm-ac bm-pe">
                <b>{{ item.profit ? item.profit : "--" }}</b>
                <img
                  @click.stop="openShare(item)"
                  width="12"
                  src="@/assets/mobile/share.png"
                  alt=""
                />
              </div>
            </div>
            <div class="card-view">
              <span>{{ $t("spot.委托数量") }}({{ item.numberUnit }})</span>
              <b>{{ item.numbers ? item.numbers : "--" }}</b>
            </div>
            <div class="card-view">
              <span>{{ $t("spot.成交数量") }}({{ item.numberUnit }})</span>
              <b>{{ item.filledNums ? item.filledNums : "--" }}</b>
            </div>

            <div class="card-view right">
              <span>{{ $t("spot.成交时间") }}</span>
              <b>{{ item.updateTime | ts }}</b>
            </div>

            <div class="card-view">
              <span>{{ $t("spot.委托时间") }}</span>
              <b>{{ item.createTime | ts }}</b>
            </div>
          </div>
        </div>
      </div>
    </div>
    <vue-element-loading
      :active="tableloading"
      spinner="bar-fade-scale"
      color="#07F0FF"
      size="32"
      :is-full-screen="true"
    />
    <!-- 选择币种 -->
    <dialogVue
      :isShow="symbolDialogData.isShow"
      @closeSybol="closeDialog('symbolDialogData')"
    >
      <div
        class="bm bm-pc bm-ac item"
        @click="formChange('', 'symbol', 'unit')"
        :class="{ active: '' == form.symbol }"
      >
        {{ $t("spot.全部") }}
      </div>
      <div
        v-for="(item, index) in symbolData"
        :key="index"
        class="bm bm-pc bm-ac item"
        @click="formChange(item, 'symbol', 'unit')"
        :class="{ active: item.unit + '/USTD' == form.symbol }"
      >
        {{ item.unit }}/USTD
      </div>
    </dialogVue>
    <!-- 选择方向 -->
    <dialogVue
      :isShow="sideDialogData.isShow"
      @closeSybol="closeDialog('sideDialogData')"
    >
      <div
        v-for="(item, index) in sideType"
        :key="index"
        class="bm bm-pc bm-ac item"
        @click="formChange(item, 'side', 'id')"
        :class="{ active: item.id == form.side }"
      >
        {{ item.label }}
      </div>
    </dialogVue>
    <!-- 选择状态-->
    <dialogVue
      :isShow="statusDialogData.isShow"
      @closeSybol="closeDialog('statusDialogData')"
    >
      <div v-if="topActive === 1">
        <div
          v-for="(item, index) in exitsType"
          :key="index"
          class="bm bm-pc bm-ac item"
          @click="formChange(item, 'exitType', 'id')"
          :class="{ active: item.id == form.status }"
        >
          {{ item.label }}
        </div>
      </div>
      <div v-else>
        <div
          v-for="(item, index) in statusType"
          :key="index"
          class="bm bm-pc bm-ac item"
          @click="formChange(item, 'status', 'id')"
          :class="{ active: item.id == form.status }"
        >
          {{ item.label }}
        </div>
      </div>
    </dialogVue>
    <datePinkerVue
      :isShow="datePinkerData.isShow"
      :data="datePinkerData.data"
      @sure="datePinkerSure"
      @close="datePinkerClose"
    ></datePinkerVue>
    <shareVue
      :isShow="shareData.isShow"
      :data="shareData.data"
      @sure="shareSure"
      @close="shareClose"
    ></shareVue>
  </div>
</template>

<script>
import { timestampToTimeByFormat } from "@/lib/utils/date.js";
import VueElementLoading from "vue-element-loading";
import headerVue from "@/components/header.vue";
import dialogVue from "./dialog.vue";
import myutils from "@/lib/utils/myutils.js";
import datePinkerVue from "./datePinker.vue";
import shareVue from "./share.vue";
export default {
  name: "TransactionRecords",
  components: {
    VueElementLoading,
    headerVue,
    dialogVue,
    datePinkerVue,
    shareVue
  },
  data() {
    return {
      topActive: 0,

      tabs: [
        {
          title: this.$t("spot.委托记录"),
          key: 0
        },
        {
          title: this.$t("spot.成交记录"),
          key: 1
        }
      ],
      symbolData: this.$store.state.user.coinList || [],
      sideType: [
        { label: this.$t("future.全部"), id: 0 },
        { label: this.$t("future.开多"), id: 1 },
        { label: this.$t("future.开空"), id: 2 },
        { label: this.$t("future.平多"), id: 3 },
        { label: this.$t("future.平空"), id: 4 }
      ],
      statusType: [
        { label: this.$t("future.全部"), id: 0 },
        { label: this.$t("future.委托中"), id: 1 },
        { label: this.$t("future.部分成交"), id: 2 },
        { label: this.$t("future.完全成交"), id: 3 },
        { label: this.$t("future.已撤单"), id: 4 }
      ],
      exitsType: [
        { label: this.$t("future.全部"), id: 0 },
        { label: this.$t("future.ManualClose"), id: 1 },
        { label: this.$t("future.TakeProfitClose"), id: 2 },
        { label: this.$t("future.StopLossClose"), id: 3 },
        { label: this.$t("future.ForceClose"), id: 4 }
      ],
      form: {
        symbol: "",
        side: "",
        status: 0,
        startTime: "",
        endTime: ""
      },
      pagedata: {
        pageNum: 1,
        pageSize: 20,
        total: 0,
        totalPage: 1
      },
      tableloading: false,
      tableData: [],
      count: 1,
      symbolDialogData: {
        isShow: false
      },
      sideDialogData: {
        isShow: false
      },
      statusDialogData: {
        isShow: false
      },
      datePinkerData: {
        data: {},
        isShow: false
      },
      shareData: {
        data: {},
        isShow: false
      }
    };
  },

  created() {
    this.getList(this.topActive);
    this.getOutCoin();
  },
  filters: {
    ts: function(num) {
      return timestampToTimeByFormat(num, "yyyy-MM-dd hh:mm:ss");
    },
    dealWayFormat: function(row, that) {
      let name = "";
      switch (row.dealWay) {
        case "LIMIT":
          name = that("future.限价委托");
          break;
        case "MARKET":
          name = that("future.市价委托");
          break;
      }
      switch (row.exitType) {
        case 2:
          name = that("future.止盈委托");
          break;
        case 3:
          name = that("future.止损委托");
          break;
        case 4:
          name = that("future.强平委托");
          break;
        case 5:
          name = that("future.ADL委托");
          break;
      }
      return name;
    }
  },
  computed: {
    orderListType() {
      if (this.topActive == 0) {
        return "3";
      } else {
        return "4";
      }
    }
  },
  methods: {
    goDetail(item) {
      this.$router.push({
        name: "records-details",
        query: {
          orderNo: item.orderNo,
          item: JSON.stringify(item)
        }
      });
    },
    te(arg) {
      const hasKey = this.$te(arg);
      if (hasKey) {
        const result = this.$t(arg);
        return result;
      }
      return arg;
    },
    load() {
      this.count++;
      this.pagedata.pageNum = this.count;
      this.getList(this.topActive);
    },
    selectWind(key) {
      this.topActive = key;
      this.form = {
        symbol: "",
        side: "",
        status: 0,
        startTime: "",
        endTime: ""
      };
      this.pagedata.pageNum = 1;
      this.count = 1;
      this.tableData = [];
      this.getList(key);
    },
    selectChange(val) {
      this.pagedata.pageNum = 1;
      this.count = 1;
      this.tableData = [];
      this.form[val.type] = val.vol;
      this.getList(this.topActive);
    },
    getList(type) {
      let url =
        type == 0 ? "/uswap/api/historyDelegation" : "/uswap/api/dealRecords";

      if (this.tableloading == true) return false;
      this.tableloading = true;
      let postParams = {
        pageNum: this.pagedata.pageNum,
        ...this.form
      };
      this.$Server
        .get(url, postParams)
        .then(res => {
          this.tableData.push(...res.data.data.list);
          this.tableData = [...new Set(this.tableData)];
          this.tableData.map(item => {
            item.profitLog = item.profit;
          });
          this.pagedata.pageNum = res.data.data.pageNum;
          this.pagedata.pageSize = res.data.data.pageSize;
          this.pagedata.total = res.data.data.total;
          this.pagedata.totalPage = res.data.data.totalPage;
          this.tableloading = false;
          this.count = res.data.data.pageNum;
        })
        .catch(res => {
          this.tableloading = false;
        });
    },
    getOutCoin() {
      this.$Server
        .post("/ucenter/web/coin/allowed", { type: 1 })
        .then(res => {
          if (res.data.code == 0) {
            const resData =
              res && res.data && res.data.data ? res.data.data : [];
            this.symbolData = resData;
          } else {
            this.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // this.$message.error(this.$t("http.t1"));
        });
    },
    sideFormat(side) {
      side = Number(side);
      let data = this.sideType.find(v => side === v.id);
      if (data) {
        return data.label;
      }
      return "";
    },
    statusFormat(status) {
      status = Number(status);

      let data = this.statusType.find(v => status === v.id);
      if (data) {
        return data.label;
      }
      return "";
    },
    initMarket(row) {
      // close :0|1 开仓，平仓
      //compactType：BUY|SELL 多，空
      let name = "";
      if (row.close == 0) {
        if (row.compactType == "BUY") {
          name = this.$t("future.开多");
        } else {
          name = this.$t("future.开空");
        }
      } else {
        if (row.compactType == "BUY") {
          name = this.$t("future.平空");
        } else {
          name = this.$t("future.平多");
        }
        if (row.exitType == 1) {
          name = name + "/" + this.$t("future.手动平仓");
        } else if (row.exitType == 2) {
          name = name + "/" + this.$t("future.止盈平仓");
        } else if (row.exitType == 3) {
          name = name + "/" + this.$t("future.止损平仓");
        } else if (row.exitType == 4) {
          name = name + "/" + this.$t("future.强制平仓");
        } else if (row.exitType == 5) {
          name = name + "/" + this.$t("future.ADL平仓");
        } else if (row.exitType == 6) {
          name = name + "/" + this.$t("future.跟单平仓");
        }
      }
      return name;
    },

    sybolShowLog(val) {
      this[val].isShow = true;
    },
    closeDialog(val) {
      this[val].isShow = false;
    },
    formChange(item, type, val) {
      this.pagedata.pageNum = 1;
      this.count = 1;
      this.tableData = [];
      this.form[type] = item[val];
      if (type == "symbol" && item[val]) {
        this.form[type] = item[val] + "/USTD";
      }
      this.getList(this.topActive);
      this.symbolDialogData.isShow = false;
      this.sideDialogData.isShow = false;
      this.statusDialogData.isShow = false;
    },
    // 分享
    // 复制
    copy(value) {
      const copyMsg = myutils.h5Copy(value);
      this.$message({
        type: copyMsg == 1 ? "success" : "error",
        message:
          copyMsg == 1 ? this.$t("orderdetail.t70") : this.$t("orderdetail.t71")
      });
    },
    openDateLog() {
      this.datePinkerData.isShow = true;
      this.datePinkerData.data = {
        startDate: this.form.startTimestartDate,
        endDate: this.form.endTime
      };
    },
    datePinkerSure(val) {
      this.form.startTime = new Date(val.startDate).getTime();
      this.form.endTime = new Date(val.endDate).getTime();
      this.getList(this.topActive);
      this.datePinkerData.isShow = false;
    },
    datePinkerClose() {
      this.datePinkerData.isShow = false;
    },
    openShare(data) {
      this.shareData.data = data;
      this.shareData.isShow = true;
    },
    shareSure(val) {
      this.shareData.isShow = false;
    },
    shareClose() {
      this.shareData.isShow = false;
    }
  }
};
</script>

<style lang="less" scoped>
* {
  box-sizing: border-box;
}
.transaction-records {
  padding-top: 1.28rem;
  background-color: #fff;
  .tabs-list {
    display: flex;
    padding: 0.3733rem 0.4rem 0 0.4rem;
    border-bottom: 0.0267rem solid #e7e9f2;
    .tab-item {
      font-size: 0.3733rem;
      color: #8d93a6;
      line-height: 0.5067rem;
      font-style: normal;
      font-weight: 500;
      padding: 0 0rem 0.4rem 0;
      white-space: nowrap;
      margin-right: 0.64rem;
    }
    .active {
      position: relative;
      color: #04091a;
      font-weight: 500;
      &::after {
        content: "";
        display: block;
        height: 0.0533rem;
        width: 1.0667rem;
        background: #0053ff;
        border-radius: 0.0267rem;
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
      }
    }
  }
  .tabs-content {
    padding-top: 0.1333rem;
  }
  /deep/.el-form-item {
    margin-bottom: 0;
    // margin: 0 0.2667rem;
    display: inline-flex;
    .el-input__inner {
      padding: 0;
      border: none;
      width: 1.7333rem;
    }
    .el-input__icon {
      width: auto;
    }
    .el-form-item__label {
      padding-right: 0.1333rem;
      font-size: 0.32rem;
      line-height: 0.7467rem;
      color: #8d93a6;
    }
    .el-form-item__content {
      line-height: 0.5867rem;
      font-size: 0.32rem;
    }
    .value {
      height: 0.7467rem;
      font-weight: 500;
      font-size: 0.32rem;
      color: #04091a;
      line-height: 0.4267rem;
    }
    .el-icon--right {
      color: #8d93a6;
      margin-left: 0.1067rem;
    }
  }

  /deep/.el-form--inline {
    display: flex;
    width: 100%;
    padding: 0 0.2667rem;
    // justify-content: space-between;
  }
  .card-list {
    padding: 0 0.4rem;
    font-size: 0.32rem;
    color: #04091a;
    height: 14.1333rem;
    overflow-y: auto;
    .up {
      color: #2eaf70;
    }
    .down {
      color: #e34949;
    }
    .card-head {
      line-height: 0.5067rem;
      margin-bottom: 0.0533rem;
      font-size: 0.4267rem;
      display: flex;
      justify-content: space-between;
      .head-title {
        font-weight: 500;
      }
      .type {
        padding: 0.0267rem 0.1067rem;
        background: #f5f7fa;
        border-radius: 0.0533rem;
        font-weight: 400;
        font-size: 0.2667rem;
        color: #8d93a6;
        line-height: 0.3733rem;
        margin-left: 0.1067rem;
      }
      .mul {
        padding: 0.0267rem 0.1067rem;
        background: #f5f7fa;
        border-radius: 0.0533rem;
        font-weight: 400;
        font-size: 0.2667rem;
        color: #8d93a6;
        line-height: 0.3733rem;
        margin-left: 0.1067rem;
      }
      i {
        display: none;
      }
      .up {
        color: #2eaf70;
        i {
          display: inline-block;
        }
      }
      .down {
        color: #e34949;
      }
    }
    .card-side {
      margin-bottom: 0.32rem;
      line-height: 0.4rem;
      font-weight: 500;
      margin-top: 0.1067rem;
    }
    .card-list-view {
      border-bottom: 0.0267rem solid #e7e9f2;
      padding: 0.4267rem 0;
      &:first-child {
        padding-top: 0.2667rem;
      }
    }
    .card-view {
      display: flex;
      justify-content: space-between;
      align-items: center;
      line-height: 0.5067rem;
      margin-bottom: 0.2133rem;
      span {
        color: #8d93a6;
      }
      b {
        font-weight: 500;
        font-size: 0.3733rem;
      }
      img {
        margin-left: 0.1067rem;
      }
    }
  }
  .head-right {
    font-size: 0.32rem;
    font-weight: 500;
  }
  .card-view-style2 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.2133rem 0.2133rem;
    .card-view {
      display: block;
      margin-bottom: 0;
      span {
        margin-bottom: 0.1067rem;
        display: block;
      }
      b {
        font-family: IBMPlexSans, IBMPlexSans;
        font-weight: normal;
        font-size: 0.3733rem;
        color: #04091a;
        line-height: 0.5333rem;
      }
    }
  }
  .el-dropdown {
    font-size: 0.32rem;
    height: 0.7467rem;
    line-height: 0.7467rem;
    color: #04091a;
    font-weight: 500;
  }
}
.right {
  text-align: right;
}
.fa-style.transaction-records {
  .tabs-list {
    .tab-item {
      margin: 0 0 0 0.64rem;
    }
  }
  .el-icon-arrow-right {
    transform: rotate(180deg);
  }
  /deep/.el-form-item {
    .el-form-item__label {
      padding: 0 0.1333rem 0 0;
    }
    .el-icon--right {
      margin: 0 0.1067rem 0 0;
      // transform: rotate(180deg);
    }
  }
  .card-list {
    .card-head {
      .type {
        margin: 0 0.1067rem 0 0;
      }
      .mul {
        margin: 0 0.1067rem 0 0;
      }
    }
    .card-view {
      img {
        margin: 0 0.1067rem 0 0;
      }
    }
  }
  .right {
    text-align: left;
  }
}
</style>
<style>
.el-popper {
  margin-top: 0.1333rem;
}
.el-dropdown-menu__item {
  font-size: 0.32rem;
  line-height: 0.7467rem;
  padding: 0 0.4rem;
}
</style>
