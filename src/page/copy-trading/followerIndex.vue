<template>
  <div class="follow_content" :class="language === 'fa' ? 'rtl' : 'ltr'">
    <div class="follow_content_box follow_head_bg">
      <div class="follow_head bm bm-pj maxWidth">
        <div>
          <h1>{{ $t("copyTrading.hy") }}</h1>
          <div class="intro">{{ $t("copyTrading.hyTip") }}</div>

          <div class="btns bm">
            <div v-if="!loading && isTraderMember" class="bm">
              <div class="btn" @click="goMyOrderTracking">
                {{ $t("copyTrading.myFollower") }}
              </div>
              <div class="btn m16" @click="goMyTracking()">
                {{ $t("copyTrading.myTrades") }}
              </div>
            </div>
            <div v-else-if="!loading && !isTraderMember" class="bm">
              <div class="btn" @click="goMyOrderTracking">
                {{ $t("copyTrading.myFollower") }}
              </div>
              <div class="btn2" @click="tradingExpert">
                {{ $t("copyTrading.tradingExpert") }}
              </div>
            </div>
          </div>
        </div>
        <div class="header-right">
          <div class="img"></div>
        </div>
      </div>
    </div>
    <div class="follow_content_box">
      <div class="follow_list maxWidth">
        <h2>{{ $t("copyTrading.hydr") }}</h2>
        <div class="bm bm-pj bm-pe bm-ac search">
          <div class="typeBtns">
            <span
              v-for="item in dataType"
              :key="item.id"
              @click="handleChangeNav(item.id)"
              :class="dataTypeIndex == item.id ? 'active' : ''"
              >{{ item.label }}</span
            >
          </div>
          <div class="search_btn">
            <!-- <el-input
              placeholder="搜索达人"
              prefix-icon="el-icon-search"
              v-model="searchInfo"
              @keyup.enter.native="getDataList"
              class="input-with-select"
            >
            </el-input> -->
          </div>
        </div>

        <div class="table bm bm-pj  bm-wrap" v-loading="loading">
          <div
            class="li"
            v-for="item in tableData"
            :key="item.id"
            @click="goMyTracking(item.memberId)"
          >
            <div class="li-header bm bm-ac bm-pj">
              <div class="hl bm">
                <div class="hl-l">
                  <img
                    class="headAddress"
                    :src="
                      item.headAddress
                        ? item.headAddress
                        : require('@/assets/imgs/trader-avatar.png')
                    "
                    alt=""
                  />
                </div>
                <div class="hl-r">
                  <div class="name bm bm-ac">
                    {{ item.name }}
                    <img
                      class="name-icon"
                      src="@/assets/imgs/copy-trading/logo.png"
                      alt=""
                    />
                  </div>
                  <div class="label bm bm-ac">
                    <img
                      class="person-icon"
                      src="@/assets/imgs/copy-trading/person.png"
                      alt=""
                    />
                    <div class="bm bm-ac number">
                      <div class="hover">{{ item.followerNum }}</div>
                      /{{ item.followerNumLimit }}
                    </div>
                    <div class="label-text">
                      <span v-if="item.labels[0] == 1">{{
                        $t("copyTrading.label1")
                      }}</span>
                      <span v-if="item.labels[1] == 1">{{
                        $t("copyTrading.label2")
                      }}</span>
                      <span v-if="item.labels[2] == 1">{{
                        $t("copyTrading.label3")
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="hr">
                <div
                  class="gendan"
                  type="primary"
                  v-if="!loading && !isTraderMember"
                  @click.stop="openFollowSettion(item)"
                >
                  {{ $t("copyTrading.follow") }}
                </div>
              </div>
            </div>
            <div class="content bm bm-pj bm-wrap">
              <div class="content-li al">
                <div class="income ">
                  <span class="moreColor" v-if="item.profit > 0"
                    >+{{ item.profit }}</span
                  >
                  <span class="lossColor" v-if="item.profit < 0">{{
                    item.profit
                  }}</span>
                </div>
                <div class="text">{{ $t("copyTrading.t1") }}</div>
              </div>
              <div class="content-li ">
                <div class="income ac">
                  <span class="moreColor" v-if="item.profitRate > 0"
                    >+ {{ item.profitRate }}%</span
                  >
                  <span class="lossColor" v-if="item.profitRate < 0"
                    >{{ item.profitRate }}%</span
                  >
                </div>
                <div class="text ac">
                  {{ $t("copyTrading.t2") }}
                </div>
              </div>
              <div class="content-li ">
                <div class="income2 ar">{{ item.winRate }}%</div>
                <div class="text ar">{{ $t("copyTrading.t3") }}</div>
              </div>

              <div class="content-li">
                <div class="income2">{{ item.separateProfit }}%</div>
                <div class="text">{{ $t("copyTrading.separateProfit") }}</div>
              </div>
              <div class="content-li">
                <div class="income2 ac">{{ item.balance }}</div>
                <div class="text ac">{{ $t("copyTrading.balance") }}</div>
              </div>
              <div class="content-li">
                <div class="income2 ar">{{ item.aum }}</div>
                <div class="text ar">{{ $t("copyTrading.aum") }}</div>
              </div>
            </div>
          </div>
          <div class="li nothing" v-for="item in otherList" :key="item"></div>
        </div>
        <div class="bm bm-pc mt_20">
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page.sync="page.pageNum"
            :page-size="page.pageSize"
            layout="prev, pager, next"
            :total="page.total"
          >
          </el-pagination>
        </div>
      </div>
    </div>
    <tradingExpertDialog
      :isShow="tradingExpertData.isShow"
      @cancelLog="cancelLog"
      @sureLog="sureLog"
    />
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
import tradingExpertDialog from "./components/tradingExpertDialog.vue";
import followSettionDialogVue from "./components/followSettionDialog.vue";
export default {
  name: "follow",
  components: { tradingExpertDialog, followSettionDialogVue },
  data() {
    return {
      url: {
        followerList: "/uswap/follower/page",
        followerTraderMember: "/uswap/follower/isTraderMember" //判断是否是交易达人
      },
      dataType: [
        {
          label: this.$t("copyTrading.order1"),
          id: 1
        },
        {
          label: this.$t("copyTrading.t3"),
          id: 2
        },
        {
          label: this.$t("copyTrading.t2"),
          id: 3
        },
        {
          label: this.$t("copyTrading.order2"),
          id: 4
        }
      ],
      dataTypeIndex: 1,
      tableData: [],
      loading: false,
      page: {
        pageNum: 1,
        pageSize: 6,
        total: 0,
        totalPage: 0
      },
      searchInfo: "",
      tradingExpertData: {
        isShow: false
      },
      followSettionData: {
        isShow: false,
        data: {}
      },
      otherList: 0,
      isTraderMember: false
    };
  },
  computed: {
    ...mapGetters(["userInfo", "hasLogin"]),
    language() {
      return this.$store.state.app.language;
    }
  },
  created() {
    this.getDataList(this.dataTypeIndex, this.page.pageNum);
    this.getTraderMember();
  },
  methods: {
    handleChangeNav(type) {
      this.dataTypeIndex = type;
      this.getDataList();
    },
    async getDataList() {
      this.loading = true;
      let { data } = await this.$Server.get(this.url.followerList, {
        // content: this.searchInfo,
        type: this.dataTypeIndex,
        pageNum: this.page.pageNum,
        pageSize: this.page.pageSize
      });
      this.loading = false;
      if (data.code == 200) {
        data.data.list.map(v => {
          if (v.labels) {
            v.labels = v.labels.split(",");
          } else {
            v.labels = [];
          }
          v.profitRate = (v.profitRate * 100).toFixed(2);
          v.winRate = (v.winRate * 100).toFixed(2);
          v.separateProfit = (v.separateProfit * 100).toFixed(2);
        });
        this.tableData = data.data.list;
        if (this.tableData.length < 6) {
          this.otherList = 3 - (this.tableData.length % 3);
        }
        this.page = {
          pageNum: data.data.pageNum,
          pageSize: data.data.pageSize,
          total: data.data.total
          // totalPage: data.data.totalPage
        };
      } else {
        this.tableData = [];
        this.page = {
          pageNum: 1,
          pageSize: 6,
          total: 0
          // totalPage: data.data.totalPage
        };
      }
    },
    goMyOrderTracking() {
      this.$router.push({
        name: "my-order-tracking"
        // params: { id: row.memberId }
      });
    },
    goMyTracking(id) {
      this.$router.push({
        name: "trader-index",
        query: { id: id || this.$store.state.user.userInfo.id }
      });
    },

    async getTraderMember() {
      this.loading = true;
      let { data } = await this.$Server.get(this.url.followerTraderMember, {
        content: this.searchInfo
      });
      this.loading = false;
      if (data.code == 200) {
        this.isTraderMember = data.data.isTraderMember;
      }
    },
    async tradingExpert() {
      let isTure = await this.goLogin();
      if (isTure) {
        this.tradingExpertData.isShow = true;
      }
    },
    cancelLog() {
      this.tradingExpertData.isShow = false;
    },
    sureLog() {
      this.getDataList();
      this.tradingExpertData.isShow = false;
    },
    openFollowSettion(row) {
      this.followSettionData.data = row;
      this.followSettionData.isShow = true;
    },
    followSettioncanceL() {
      this.followSettionData.isShow = false;
    },
    followSettionSure() {
      this.getDataList();
      this.followSettionData.isShow = false;
    },
    formatRate(row, column) {
      return row.profitRate + "%";
    },
    formatImg(name) {
      let nameInit = "";
      nameInit = name.charAt(0);
      return nameInit;
    },

    handleSizeChange(val) {
      this.page.pageSize = val;
      this.getDataList();
    },
    handleCurrentChange(val) {
      this.page.pageNum = val;
      this.getDataList();
    },
    goLogin() {
      return new Promise(res => {
        if (!this.$store.state.user.userInfo.token) {
          this.$router.push({
            name: "login",
            query: {
              redirect: this.$route.path
            }
          });
          res(false);
        }
        res(true);
      });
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
  padding: 0 0 100px;
}
.follow_content_box {
  margin: 0 auto;
  // margin-bottom: 20px;
}
.follow_head {
  // padding: 0 30px;
  display: flex;
  // flex-direction: column;
  // justify-content: space-between;
  // align-items: center;
  // height: 300px;
  h1 {
    margin-top: 48px;
    font-size: 42px;
    color: #04091a;
    line-height: 50px;
    margin-bottom: 16px;
    font-weight: 500;
  }
  .intro {
    font-size: 20px;
    color: #04091a;
    line-height: 24px;

    font-style: normal;
  }
  .btns {
    margin-top: 24px;
  }
  .btn {
    font-weight: 500;
    font-size: 14px;
    height: 40px;
    color: #ffffff;
    line-height: 17px;
    padding: 12px 24px;
    background: var(--background-primary-color);
    border-radius: 20px;
    cursor: pointer;
  }
  .btn2 {
    margin-left: 16px;
    font-size: 14px;
    color: var(--font-primary-color);
    line-height: 17px;
    font-style: normal;
    font-weight: 500;
    height: 40px;
    padding: 12px 24px;
    background: rgba(0, 83, 255, 0.14);
    border-radius: 20px;
    cursor: pointer;
  }
  .m16 {
    margin-left: 16px;
  }
  .header-right {
    margin-top: 30px;
    width: 369px;
    height: 260px;
    background: url("~@/assets/imgs/copy-trading/banner.png") no-repeat;
    background-size: 100% 100%;
  }
}

.follow_info {
  padding: 0 30px;
  .follow_info_main {
    border: 1px solid #e7e9f2;
    border-radius: 4px;
    padding: 30px 24px 0;
    height: 160px;
  }
}
.search_btn {
  // position: absolute;
  // right: 30px;
  // top: 15px;
  width: 240px;
  height: 40px;
  border-radius: 8px;
  // border: 1px solid #e7e9f2;
  color: #8d93a6;
  line-height: 17px;
  //
  font-style: normal;
  /deep/ .el-icon-search {
    width: 30px;
  }
  /deep/ .el-input--prefix .el-input__inner {
    padding-left: 35px;
  }
}
.follow_list {
  // padding: 0 30px;
  position: relative;
  h2 {
    font-size: 32px;
    color: #04091a;
    line-height: 38px;

    font-style: normal;
    font-weight: 500;
    margin-bottom: 24px;
  }
  .search {
    margin-bottom: 24px;
  }
  .typeBtns {
    display: inline-flex;
    span {
      margin-right: 8px;
      font-size: 14px;
      color: #8d93a6;
      line-height: 16px;
      padding: 12px 16px;
      font-weight: 500;
      cursor: pointer;
      &.active,
      &:hover {
        background: #eef1f8;
        border-radius: 8px;
        color: #04091a;

        font-style: normal;
      }
    }
  }
}
/deep/.el-input-group__append,
/deep/.el-input-group__prepend {
  background-color: var(--background-primary-color);
  border-color: var(--border-primary-color);
  color: #fff;
  padding: 0 26px;
  font-size: 14px;
}
.follow_table {
  // font-size: 12px;
  .el-button {
    font-size: 12px;
    font-weight: 400;
    height: 28px;
  }
  /deep/thead {
    font-size: 12px;
    th {
      font-weight: 400;
    }
  }
}
.name_info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  .name_img {
    width: 50px;
    height: 50px;
    overflow: hidden;
    border: 1px solid #e7e9f2;
    border-radius: 25px;
    margin-right: 15px;
    position: relative;
    img {
      height: 50px;
      transform: translateX(-50%);
      position: absolute;
      left: 50%;
    }
    .name_bg {
      width: 50px;
      height: 50px;
      text-align: center;
      line-height: 50px;
      background: rgba(194, 217, 252, 0.227);
    }
  }
  .name_txt {
    flex: 1;
  }
}
.table {
  .li {
    width: 386px;
    height: 212px;
    flex: 0 0 386px;
    // margin-right: 20px;
    background: rgba(245, 247, 250, 0);
    border-radius: 8px;
    border: 1px solid #e7e9f2;
    padding: 24px 20px;
    margin-bottom: 20px;
    cursor: pointer;
    .li-header {
      .headAddress {
        width: 48px;
        height: 48px;
        border-radius: 50%;
      }
      .hl-r {
        padding-top: 4px;
        margin-left: 8px;
        .name {
          font-weight: 500;
          font-size: 16px;
          color: #04091a;
          line-height: 19px;
          font-style: normal;
          .name-icon {
            width: 18px;
            height: 18px;
            margin-left: 6px;
          }
        }
        .label {
          margin-top: 6px;
          .person-icon {
            width: 10px;
            margin-right: 2px;
            margin-top: -2px;
          }
          .number {
            font-size: 12px;
            color: #8d93a6;
            line-height: 15px;
            font-style: normal;
            .hover {
              color: #04091a;
            }
          }
          .label-text {
            margin-left: 8px;
            span {
              background: #eef1f8;
              border-radius: 2px;
              padding: 2px 5px;
              font-size: 10px;
              color: #565d73;
              line-height: 12px;

              font-style: normal;
            }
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
    .content {
      margin-top: 20px;
      .content-li {
        flex: 0 0 33.33%;
        margin-bottom: 20px;
        .income {
          font-weight: 500;
          font-size: 16px;
          line-height: 19px;
          height: 19px;
          font-style: normal;
        }
        .income2 {
          font-weight: 500;
          font-size: 16px;
          color: #04091a;
          line-height: 19px;
          font-style: normal;
        }
        .text {
          margin-top: 4px;
          font-size: 12px;
          color: #8d93a6;
          line-height: 15px;

          font-style: normal;
        }
        .al {
        }
        .ac {
          text-align: center;
        }
        .ar {
          text-align: right;
        }
      }
    }
  }
  .nothing {
    border: 0;
  }
  .li:nth-of-type(3n) {
    margin-right: 0;
  }
}

.rtl {
  .follow_head {
    .btn2 {
      margin: 0 16px 0 0;
    }
    .m16 {
      margin: 0 16px 0 0;
    }
    //
  }
  .search_btn {
    /deep/ .el-input--prefix .el-input__inner {
      padding: 0 35px 0 0;
    }
  }
  .follow_list {
    .typeBtns {
      span {
        margin-left: 8px;
      }
    }
  }
  .name_info {
    .name_img {
      margin: 0 0 0 15px;
    }
  }
  .table {
    .hl-r {
      margin: 0 8px 0 0 !important;
    }
    .name-icon {
      margin: 0 6px 0 0 !important;
    }
    .label-text {
      margin: 0 8px 0 0 !important;
    }
  }
}
</style>
