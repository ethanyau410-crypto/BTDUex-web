<template>
  <div class="my-follow" :class="language === 'fa' || language === 'ar-ae' ? 'rtl' : 'ltr'">
    <div class="info-box">
      <div class="title">{{ $t("copyTrading.myFollowerData.t17") }}</div>
      <div class="user-info bm ">
        <div class="left bm">
          <img
            :src="
              userInfo.avatar
                ? userInfo.avatar
                : require('@/assets/imgs/follower-avatar.png')
            "
            alt=""
          />
          <div class="info">
            <div class="name">{{ userInfo.nickname }}</div>
            <div class="id">
              {{ $t("copyTrading.myFollowerData.t1") }}：{{ userInfo.uid }}
            </div>
          </div>
        </div>
        <div class="center bm bm-ver bm-pc">
          <div class="label">{{ $t("copyTrading.myFollowerData.t2") }}</div>
          <div class="value">
            {{
              Number(incomeData.netProfit) > 0
                ? `+${incomeData.netProfit}`
                : incomeData.netProfit
            }}
          </div>
        </div>
        <div class="right bm-f1 bm bm-ver bm-pc">
          <div class="label">{{ $t("copyTrading.myFollowerData.t3") }}</div>
          <div class="value">
            {{
              Number(incomeData.totalAmount) > 0
                ? `+${incomeData.totalAmount}`
                : incomeData.totalAmount
            }}
          </div>
        </div>
      </div>
    </div>
    <el-table
      class="table"
      :data="tableData"
      style="width: 100%"
      v-loading="loading"
    >
      <el-table-column
        :width="300"
        :label="$t('copyTrading.myFollowerData.t4')"
      >
        <template slot-scope="scope">
          <div class="bm bm-ac">
            <img
              class="img"
              :src="
                scope.row.headAddress
                  ? scope.row.headAddress
                  : require('@/assets/imgs/trader-avatar.png')
              "
              alt=""
            />
            <div class="info-box2">
              <div class="name bm bm-ac">
                {{ scope.row.name }}
                <img
                  class="name-icon"
                  src="@/assets/imgs/copy-trading/logo.png"
                  alt=""
                />
              </div>
              <div class="labels">
                <span v-if="scope.row.labels[0] == 1">{{
                  $t("copyTrading.label1")
                }}</span>
                <span v-if="scope.row.labels[1] == 1">
                  {{ $t("copyTrading.label2") }}</span
                >
                <span v-if="scope.row.labels[2] == 1">
                  {{ $t("copyTrading.label3") }}</span
                >
              </div>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        :label="$t('copyTrading.myFollowerData.t5')"
        prop="separateProfit"
      ></el-table-column>
      <el-table-column
        :label="$t('copyTrading.myFollowerData.t6')"
        prop="followTime"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.followTime | ts }}</span>
        </template>
      </el-table-column>
      <el-table-column
        :label="$t('copyTrading.myFollowerData.t7')"
        prop="followNumbers"
      ></el-table-column>
      <el-table-column
        class="ltr-text"
        :label="$t('copyTrading.myFollowerData.t8')"
        prop="profit"
      >
        <template slot-scope="scope">
          <span class="ltr-text">
            {{ scope.row.profit }}
          </span>
        </template>
      </el-table-column>
      <el-table-column
        :label="$t('copyTrading.myFollowerData.t9')"
        :align="getDir()"
        width="300"
      >
        <template slot-scope="scope">
          <div class="btns bm bm-ac">
            <div class="sz" @click="followSetting(scope.row)">
              {{ $t("copyTrading.myFollowerData.t10") }}
            </div>
            <div class="qxgd" @click="cancelTracking(scope.row)">
              {{ $t("copyTrading.myFollowerData.t11") }}
            </div>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <followSettionDialogVue
      :isShow="followSettionData.isShow"
      :data="followSettionData.data"
      type="edit"
      @cancelLog="followSettioncanceL"
      @sureLog="followSettionSure"
    />
  </div>
</template>

<script>
import { timestampToTimeByFormat } from "@/lib/utils/date.js";
import followSettionDialogVue from "./followSettionDialog.vue";
export default {
  components: { followSettionDialogVue },
  data() {
    return {
      url: {
        followersIncome: "/uswap/follower/income",
        myTrader: "/uswap/follower/myTrader", //达人列表
        followerCancel: "uswap/follower/cancel"
      },
      query: {
        pageNum: 1,
        pageSize: 999
      },
      cancelTrackingData: {
        isShow: false
      },
      loading: true,
      tableData: [],
      incomeData: {},
      followSettionData: {
        isShow: false,
        data: {}
      }
    };
  },
  filters: {
    ts: function(num) {
      return timestampToTimeByFormat(num);
    }
  },
  created() {
    this.followersIncome();
    this.getDataList();
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
    language() {
      return this.$store.state.app.language;
    }
  },
  methods: {
    followersIncome() {
      this.$Server
        .get(this.url.followersIncome, {
          memberId: this.$store.state.user.userInfo.uid
        })
        .then(res => {
          if (res.data.code == 200) {
            this.incomeData = res.data.data;
          }
        });
    },
    async getDataList() {
      this.loading = true;
      let { data } = await this.$Server.get(this.url.myTrader, {
        pageNum: this.query.pageNum,
        pageSize: this.query.pageSize
      });
      this.loading = false;
      if (data.code == 200) {
        data.data.list.map(v => {
          if (v.labels) {
            v.labels = v.labels.split(",");
          } else {
            v.labels = [];
          }
        });
        this.tableData = data.data.list;
        this.page = {
          pageNum: data.data.pageNum,
          pageSize: data.data.pageSize,
          total: data.data.total
          // totalPage: data.data.totalPage
        };
      }
    },
    cancelTracking(row) {
      this.$confirm(
        this.$t("copyTrading.myFollowerData.t12"),
        this.$t("copyTrading.myFollowerData.t13"),
        {
          confirmButtonText: this.$t("copyTrading.myFollowerData.t14"),
          cancelButtonText: this.$t("copyTrading.myFollowerData.t15"),
          customClass: "cancel-tracking-box"
          // type: "info"
        }
      ).then(() => {
        this.$Server
          .post(this.url.followerCancel, {
            followId: row.followId
          })
          .then(res => {
            if (res.data.code == 200) {
              this.$message({
                type: "success",
                message: this.$t("copyTrading.myFollowerData.t16")
              });
              this.getDataList();
            } else {
              this.$message({
                type: "error",
                message: res.data.msg
              });
            }
          });
      });
    },
    followSetting(row) {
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
    getDir() {
      if (this.$store.state.app.language === "fa") {
        return "left";
      } else {
        return "right";
      }
    }
  }
};
</script>

<style scoped lang="less">
* {
  box-sizing: border-box;
}
.my-follow {
  margin-bottom: 100px;
  .info-box {
    margin-top: 25px;
    background: rgba(245, 247, 250, 0);
    border-radius: 8px;
    border: 1px solid #e7e9f2;
    padding: 24px 20px;
    .left {
      width: auto;
      padding-right: 100px;
      border-right: 1px solid #e7e9f2;
    }
    .title {
      font-size: 20px;
      color: #04091a;
      line-height: 24px;
      font-style: normal;
      font-weight: 500;
      margin-bottom: 20px;
    }
    img {
      width: 56px;
      height: 56px;
      background: #d8d8d8;
      border-radius: 50%;
    }
    .info {
      margin-left: 8px;
      .name {
        margin-top: 5px;
        font-size: 20px;
        color: #04091a;
        line-height: 24px;
        font-style: normal;
        font-weight: 500;
      }
      .id {
        margin-top: 5px;
        font-size: 14px;
        color: #8d93a6;
        line-height: 17px;
        font-style: normal;
      }
    }
    .center {
      padding-left: 100px;
      width: 420px;
      .label {
        font-size: 14px;
        color: #8d93a6;
        line-height: 17px;
        font-style: normal;
      }
      .value {
        margin-top: 5px;
        font-size: 20px;
        color: #04091a;
        line-height: 24px;
        font-style: normal;
        font-weight: 500;
        direction: ltr;
        text-align: left;
        display: inline-block;
      }
    }
    .right {
      // padding-left: 100px;
      .label {
        font-size: 14px;
        color: #8d93a6;
        line-height: 17px;
        font-style: normal;
      }
      .value {
        margin-top: 5px;
        font-size: 20px;
        color: #04091a;
        line-height: 24px;
        font-style: normal;
        font-weight: 500;
        direction: ltr;
        text-align: left;
        display: inline-block;
      }
    }
  }
}
.table {
  margin-top: 16px;
  .info-box2 {
    margin-left: 8px;
  }
  .img {
    width: 48px;
    height: 48px;
    border-radius: 50%;
  }
  .name {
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
  .labels {
    margin-top: 5px;
    > span {
      padding: 2px 5px;
      margin-right: 4px;
      font-size: 10px;
      color: #565d73;
      line-height: 12px;
      font-style: normal;
      background: #eef1f8;
      border-radius: 2px;
    }
  }
  .btns {
    justify-content: flex-end;
    > div {
      background: #eef1f8;
      border-radius: 4px;
      font-weight: 500;
      font-size: 14px;
      color: #04091a;
      line-height: 17px;
      text-align: center;
      font-style: normal;
      padding: 10px 16px;
    }
    .qxgd {
      margin-left: 12px;
    }
  }
  .remove {
    font-weight: 500;
    font-size: 14px;
    color: #ffffff;
    text-align: center;
    font-style: normal;
    font-weight: 400;
    height: 32px;
    line-height: 32px;
  }
  /deep/ td.el-table__cell,
  /deep/ th.el-table__cell.is-leaf {
    border: 0;
  }
}
/deep/ .el-table::before {
  height: 0;
}
/deep/ .el-table {
  th.el-table__cell {
    // padding: 13px 0;
    padding: 5px 0;
    height: 42px;
  }
  .el-table__cell {
    padding: 16px 0;
  }
  .cell {
    font-family: HarmonyOS_Sans_SC_Medium;
    font-size: 14px;
    color: #04091a;
    line-height: 17px;
    font-style: normal;
    font-weight: 500;
  }
  th.el-table__cell > .cell {
    font-size: 12px;
    color: #8d93a6;
    line-height: 16px;
    font-style: normal;
    font-weight: 400;
  }
}
.rtl {
  .info-box {
    .left {
      width: auto;
      padding: 0 0 0 100px;
      border: 0;
      border-left: 1px solid #e7e9f2;
    }
    .info {
      margin: 0 8px 0 0;
    }
    .center {
      margin: 0 100px 0 0px;
      direction: rtl;
      text-align: right;
      display: inline-block;
    }
    .right {
      .value {
        direction: rtl;
        text-align: right;
        display: inline-block;
      }
    }
  }
  .table {
    /deep/ .el-table__cell {
      text-align: right;
    }
    /deep/ .el-table__cell.is-left {
      text-align: left;
    }
    .info-box2 {
      margin: 0 8px 0 0;
    }
    .name {
      .name-icon {
        margin: 0 6px 0 0;
      }
    }
    .labels {
      > span {
        margin: 0 4px 0 0;
      }
    }
    .btns {
      justify-content: flex-end;
      .qxgd {
        margin: 0 12px 0 0;
      }
    }
  }
}
</style>
<style lang="less">
.cancel-tracking-box {
  background: #ffffff;
  box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.08);
  border-radius: 6px;
  .el-button {
    height: 48px;
    border-radius: 4px;
    font-size: 16px;
    color: #04091a;
    font-weight: 500;
  }
  .el-button--primary {
    background: var(--background-primary-color);
    border-radius: 4px;
    font-size: 16px;
    color: #ffffff;
    line-height: 19px;
    text-align: center;
    font-weight: 500;
  }
}
</style>
