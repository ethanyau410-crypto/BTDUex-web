<template>
  <div>
    <el-table
      class="table"
      :data="tableData"
      style="width: 100%"
      v-loading="loading"
      :class="language === 'fa' || language === 'ar-ae' ? 'rtl' : 'ltr'"
    >
      <el-table-column :label="$t('copyTrading.followerData.t1')">
        <template slot-scope="scope">
          <div class="bm bm-ac">
            <img
              class="img"
              :src="
                scope.row.avatar
                  ? scope.row.avatar
                  : require('@/assets/imgs/follower-avatar.png')
              "
              alt=""
            />
            <span class="name">{{ scope.row.nickname }}</span>
          </div>
        </template>
      </el-table-column>
       <el-table-column :label="$t('copyTrading.myFollowerData.t3')" prop="followAmount"></el-table-column>
      <!--<el-table-column label="跟随总收益(USDT)" prop="profit"></el-table-column>-->
      <el-table-column :label="$t('copyTrading.myFollowerData.t9')" :align="language === 'fa' || language === 'ar-ae'?'left':'right'" >
        <template slot-scope="scope">
          <el-button
            type="primary"
            size="mini"
            class="remove"
            @click="handleDelete(scope.$index, scope.row)"
            >{{ $t('copyTrading.followerData.t2') }}</el-button
          >
        </template>
      </el-table-column> 
    </el-table>
  </div>
</template>

<script>
export default {
  name: "follower",
  data() {
    return {
      url: {
        followerCancel: "/uswap/trader/cancel ",
        traderFollowers: "/uswap/trader/followers" //达人列表
      },
      tableData: [],
      loading: false
    };
  },
  created() {
    this.getDataList();
  },
  computed: {
    language() {
      return this.$store.state.app.language;
    }
  },
  methods: {
    async getDataList() {
      this.loading = true;
      let { data } = await this.$Server.get(this.url.traderFollowers, {
        memberId: this.$route.query.id,
        pageNum: 1,
        pageSize: 99999
      });
      this.loading = false;
      if (data.code == 200) {
        this.tableData = data.data.list;
      }
    },
    handleEdit(index, row) {
      console.log(index, row);
    },
    handleDelete(index, row) {
      this.$confirm(
        this.$t("copyTrading.followerData.t3"),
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
                message: this.$t("copyTrading.followerData.t4")
              });
              this.getDataList();
            } else {
              this.$message({
                type: "error",
                message: res.data.message
              });
            }
          });
      });
    }
  }
};
</script>

<style scoped lang="less">
.table {
  .img {
    width: 32px;
    height: 32px;
    border-radius: 50%;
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
  .name {
    margin-left: 6px;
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
    padding: 5px 0;
    height: 42px;
  }
  .el-table__cell {
    padding: 8px 0;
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
  .name {
    margin: 0 8px 0 0;
  }
  /deep/ .el-table__cell {
    text-align: right;
    &:last-child{
      text-align: left;
    }
    &.is-left{
      text-align: left;

    }
  }
}
</style>
