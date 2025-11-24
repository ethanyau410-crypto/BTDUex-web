<template>
  <div
    class="follow_content"
    :class="language === 'fa' || language === 'ar-ae' ? 'rtl' : 'ltr'"
    v-loading="loading"
  >
    <div class="follow_content_box maxWidth">
      <div class="follow-user-info bm bm-pj">
        <div class="bm">
          <div class="img">
            <img
              :src="
                userInfo.headAddress
                  ? userInfo.headAddress
                  : require('@/assets/imgs/trader-avatar.png')
              "
              alt=""
            />
          </div>
          <div class="info-box">
            <div class="name bm bm-ac">
              {{ userInfo.name }}
              <img
                class="name-icon"
                src="@/assets/imgs/copy-trading/logo.png"
                alt=""
              />
            </div>
            <div class="jd">
              {{
                userInfo.personalProfile
                  ? userInfo.personalProfile
                  : $t("copyTrading.tips")
              }}
            </div>
            <div class="info bm bm-ac">
              <div class="label">{{ $t("copyTrading.followerNum") }}</div>
              <div class="value">
                {{ userInfo.followerNum }}/{{ userInfo.traderLimit }}
              </div>
              <div class="label">{{ $t("copyTrading.separateProfit") }}</div>
              <div class="value">
                {{ (userInfo.separateProfit * 100).toFixed(2) }}%
              </div>
              <div class="label">{{ $t("copyTrading.balance") }}</div>
              <div class="value">{{ userInfo.balance }}</div>
              <div class="label">{{ $t("copyTrading.aum") }}</div>
              <div class="value">{{ userInfo.aum }}</div>
            </div>
          </div>
        </div>
        <div>
          <div
            class="gendan"
            type="primary"
            v-if="!loading && !isTraderMember"
            @click="openFollowSettion()"
          >
            {{ $t("copyTrading.follow") }}
          </div>
        </div>
      </div>
      <div class="transaction-data">
        <div class="date-header bm bm-ac bm-pj">
          <div class="name">{{ $t("copyTrading.tradeNuber") }}</div>
          <div class="date">
            <el-dropdown @command="handleCommand" trigger="click">
              <span class="el-dropdown-link">
                {{ dropdownChecked.name
                }}<i class="el-icon-arrow-down el-icon--right"></i>
              </span>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item
                  v-for="(item, index) in dropdownList"
                  :key="index"
                  :command="item.value"
                  >{{ item.label }}</el-dropdown-item
                >
              </el-dropdown-menu>
            </el-dropdown>
          </div>
        </div>
        <div class="data-list bm bm-pj">
          <div class="li">
            <div class="label">
              {{ $t("copyTrading.profit", { num: dropdownChecked.name }) }}
            </div>
            <div class="value">
              <span class="moreColor" v-if="tradeData.profit >= 0"
                >+{{ tradeData.profit }}</span
              >
              <span class="lossColor" v-else-if="tradeData.profit < 0">{{
                tradeData.profit
              }}</span>
            </div>
          </div>
          <div class="li">
            <div class="label">
              {{ $t("copyTrading.profitRate", { num: dropdownChecked.name }) }}
            </div>
            <div class="value">
              <span class="moreColor" v-if="tradeData.profitRate >= 0"
                >+{{ (tradeData.profitRate * 100).toFixed(2) }}%</span
              >
              <span class="lossColor" v-else-if="tradeData.profitRate < 0"
                >{{ (tradeData.profitRate * 100).toFixed(2) }}%</span
              >
            </div>
          </div>
          <div class="li">
            <div class="label">{{ $t("copyTrading.winRate") }}</div>
            <div class="value2">
              <span v-if="tradeData.winRate >= 0">+</span
              >{{ tradeData.winRate * 100 }}%
            </div>
          </div>
          <div class="li">
            <div class="label">{{ $t("copyTrading.tradeDayNum") }}</div>
            <div class="value2">{{ tradeData.tradeDayNum }}</div>
          </div>
          <div class="li">
            <div class="label">{{ $t("copyTrading.followerNum2") }}</div>
            <div class="value2">{{ tradeData.followerNum }}</div>
          </div>
        </div>
      </div>
      <div class="follower_nav">
        <el-tabs
          v-model="follower_nav_index"
          @tab-click="handleChangeNav"
          :class="follower_nav_index"
        >
          <el-tab-pane
            :label="item.label"
            :name="item.name"
            v-for="item in follower_nav"
            :key="item.name"
          >
            <component :ref="item.name" :is="item.name"></component>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
    <followSettionDialogVue
      :isShow="followSettionData.isShow"
      :data="followSettionData.data"
      @cancelLog="followSettioncanceL"
      @sureLog="followSettionSure"
    />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import dataCharts from "./components/dataCharts"; //带单数据
import position from "./components/position"; //当前带单
import postionHistory from "./components/postionHistory"; //历史仓位
import noteHistory from "./components/noteHistory"; //历史操作
import follower from "./components/follower"; //跟单者
import followSettionDialogVue from "./components/followSettionDialog.vue";
export default {
  name: "Details",
  data() {
    return {
      detailLoading: true,
      follower_nav_index: "position",
      follower_nav: [
        {
          label: this.$t("copyTrading.position"),
          name: "position"
        },
        {
          label: this.$t("copyTrading.postionHistory"),
          name: "postionHistory"
        },
        {
          label: this.$t("copyTrading.follower"),
          name: "follower"
        }
      ],
      traderInfo: {},
      url: {
        traderIndex: "/uswap/trader/index",
        tradeData: "/uswap/trader/tradeData",
        followerTraderMember: "/uswap/follower/isTraderMember" //判断是否是交易达人
      },
      dropdownChecked: {
        name: this.$t("copyTrading.day1"),
        value: 0
      },
      dropdownList: [
        {
          label: this.$t("copyTrading.day1"),
          value: 0
        },
        {
          label: this.$t("copyTrading.day2"),
          value: 1
        }
      ],
      userInfo: {},
      tradeData: {},
      loading: false,
      isTraderMember: false,
      followSettionData: {
        isShow: false,
        data: {}
      }
    };
  },
  components: {
    dataCharts,
    position,
    postionHistory,
    noteHistory,
    follower,
    followSettionDialogVue
  },
  computed: {
    ...mapGetters(["hasLogin"]),
    language() {
      return this.$store.state.app.language;
    }
  },
  created() {
    this.getTraderIndex();
    this.getTradeData();
    this.getTraderMember();
  },
  mounted() {},
  methods: {
    handleChangeNav(tab, event) {
      // this.follower_nav_index = tab.name;
    },
    async getTraderIndex() {
      this.loading = true;
      let { data } = await this.$Server.get(this.url.traderIndex, {
        memberId: this.$route.query.id
      });
      this.loading = false;
      if (data.code == 200) {
        this.userInfo = data.data;
      }
    },
    async getTradeData() {
      let { data } = await this.$Server.get(this.url.tradeData, {
        memberId: this.$route.query.id,
        statisticType: this.dropdownChecked.value
      });
      if (data.code == 200) {
        this.tradeData = data.data;
      }
    },
    handleCommand(val) {
      let data = this.dropdownList.find(v => v.value === val);
      if (data) {
        this.dropdownChecked = {
          name: data.label,
          value: data.value
        };
        this.getTradeData();
      }
    },
    async getTraderMember() {
      let { data } = await this.$Server.get(this.url.followerTraderMember, {
        content: this.searchInfo
      });
      if (data.code == 200) {
        this.isTraderMember = data.data.isTraderMember;
      }
    },
    openFollowSettion() {
      this.followSettionData.data = this.userInfo;
      if (this.userInfo.tradeStyle) {
        this.userInfo.tradeStyle = this.userInfo.tradeStyle.split(",");
      } else {
        this.userInfo.tradeStyle = [];
      }
      this.followSettionData.data.labels = this.userInfo.tradeStyle;
      this.followSettionData.data.followerNumLimit = this.userInfo.traderLimit;

      this.followSettionData.isShow = true;
    },
    followSettioncanceL() {
      this.followSettionData.isShow = false;
    },
    followSettionSure() {
      this.getTraderIndex();
      this.getTradeData();
      this.$refs.position[0].getDataList();
      this.$refs.postionHistory[0].getDataList();
      this.$refs.follower[0].getDataList();
      this.followSettionData.isShow = false;
    }
  },
  filters: {
    formatRote(data) {
      return data * 100 + "%";
    }
  }
};
</script>

<style lang="less" scoped>
* {
  box-sizing: border-box;
}
.follow_content {
  border-top: 1px solid #e7e9f2;
  padding: 32px 0 100px;
}
.follow_content_box {
  // padding: 0 30px;
  margin: 0 auto;
}
.follow-user-info {
  .img {
    width: 96px;
    height: 96px;
    border-radius: 50%;
    margin-right: 32px;
    img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
    }
  }
  .info-box {
    // margin-left: 32px;
    .name {
      font-weight: 500;
      font-size: 24px;
      color: #04091a;
      line-height: 29px;
      font-style: normal;
      .name-icon {
        width: 20px;
        height: 20px;
        margin-left: 7px;
      }
    }
    .jd {
      margin-top: 18px;
      font-size: 14px;
      color: #565d73;
      line-height: 17px;
      font-style: normal;
    }
    .info {
      margin-top: 15px;
      .label {
        font-size: 14px;
        color: #8d93a6;
        line-height: 17px;
        font-style: normal;
      }
      .value {
        margin: 0 20px 0 8px;
        font-weight: 500;
        font-size: 14px;
        color: #04091a;
        line-height: 17px;
        font-style: normal;
      }
    }
  }
  .gendan {
    background: var(--background-primary-color);
    border-radius: 4px;
    font-size: 14px;
    height: 30px;
    color: #ffffff;
    text-align: center;
    font-style: normal;
    padding: 8px 16px;
    cursor: pointer;
  }
}
.transaction-data {
  margin-top: 40px;
  width: 100%;
  // height: 138px;
  padding: 24px 20px;
  background: rgba(245, 247, 250, 0);
  border-radius: 8px;
  border: 1px solid #e7e9f2;
  .name {
    font-size: 20px;
    color: #04091a;
    line-height: 24px;
    font-style: normal;
    font-weight: 500;
  }
  .date {
    /deep/ .el-dropdown-link {
      font-size: 12px;
      color: #04091a;
      line-height: 15px;
      font-style: normal;
      font-weight: 500;
      cursor: pointer;
    }
  }
  .data-list {
    margin-top: 20px;
    .li {
      flex: 0 0 20%;
    }
    .label {
      font-size: 14px;
      color: #8d93a6;
      line-height: 17px;
      font-style: normal;
    }
    .value {
      margin-top: 5px;
      font-size: 20px;
      color: var(--up-color);
      line-height: 24px;
      font-style: normal;
    }
    .value2 {
      margin-top: 5px;
      font-weight: 500;
      font-size: 20px;
      color: #04091a;
      line-height: 24px;
      font-style: normal;
      direction: ltr;
      text-align: left;
      display: inline-block;
    }
  }
}
.follower_nav {
  margin-top: 40px;
  padding: 21px 20px 32px 20px;
  background: rgba(245, 247, 250, 0);
  border-radius: 8px;
  border: 1px solid #e7e9f2;
  /deep/.el-tabs__nav-wrap::after {
    display: none;
  }
  /deep/ .el-tabs__item {
    font-size: 14px;
    color: #8d93a6;
    line-height: 17px;
    font-style: normal;
    padding: 0 14px;
    height: 31px;
    font-weight: 400;
  }
  /deep/ .el-tabs__item.is-active {
    color: #1f2f3d;
    font-size: 14px;
    font-weight: 500;
    color: #04091a;
    line-height: 17px;
    font-style: normal;
  }
}
.rtl {
  /deep/ .el-tabs__nav {
    float: right;
    .el-tabs__active-bar {
      right: 0;
    }
    #tab-position {
      padding-right: 0;
    }
  }
  .position {
    /deep/ .el-tabs__active-bar.is-top {
      transform: translateX(0px) !important;
    }
  }
  .postionHistory {
    /deep/ .el-tabs__active-bar.is-top {
      transform: translateX(-71px) !important;
    }
  }
  .follower {
    /deep/ .el-tabs__active-bar.is-top {
      transform: translateX(-146px) !important;
    }
  }
  .follow-user-info {
    .img {
      margin: 0 0 0 32px;
    }
    .info-box {
      .name {
        .name-icon {
          margin-right: 6px;
        }
      }
    }
  }
}
</style>
