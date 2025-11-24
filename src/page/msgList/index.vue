<template>
  <div class="msg-page">
    <div class="msg-bar">
      <div class="container maxWidth sides">
        <div class="left-content">
          <a href="#" style="cursor:text">
            {{$t('msgList.t1')}}
          </a>
        </div>

        <div class="right-content">
          <div class="user-nav">
            <div @click.stop="readAll()" class="blue a" v-if="msgList.length !== 0">
                {{$t('msgList.t2')}}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="msg-list maxWidth sides">
      <!-- 空状态提示 -->
      <listnone v-if="msgList.length === 0" :text="$t('pageContent.msgList.noData')" />
      
      <!-- 消息列表 -->
      <template v-else>
        <div
          class="li"
          :class="curLI == index ? 'active' : ''"
          v-for="(item, index) in msgList"
          :key="index"
        >
        <div class="msg-tit">
          <!-- <div class="dian" :class="item.readFlag ? '' : 'red'"></div> -->
          <div v-if="!item.readFlag" class="dian red"></div>
          <span class="tit-text">
            {{ item.title }}
          </span>
        </div>
        <div class="msg-content">
          <div class="left-content">
            <div
              class="msg-desc-row"
              :class="curLI == index ? '' : 'ellipsis-one'"
              v-text="item.content"
            >
            </div>
            <div class="msg-time">{{ item.time | globalFiltime }}</div>
          </div>
          <div class="right-content" @click.stop="openMsg(index, item.id)">
            <span v-if="curLI == index">{{$t('msgList.t3')}}</span>
            <span v-else>{{$t('msgList.t4')}}</span>
            <span
              v-if="curLI == index"
              class="iconfont icon-arrow-up-bold"
            ></span>
            <span v-else class="iconfont icon-arrow-down-bold"></span>
          </div>
        </div>
      </div>
      </template>
      <div class="pagination-wrapper" v-if="msgList.length">
        <el-pagination
          background
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page.sync="params.pageNo"
          :page-size="params.pageSize"
          layout="prev, pager, next"
          :total="totalNum"
        >
        </el-pagination>
      </div>
    </div>
  </div>
</template>

<script>
import listnone from "@/components/base/listnone.vue";

export default {
  components: {
    listnone
  },
  data() {
    return {
      params: {
        pageNo: 1,
        pageSize: 10
      },
      totalNum: 0,
      curLI: -1,

      msgList: []
    };
  },
  watch: {
    $route(to, from) {
      // 监听参数id变化,页面更新

      if (to.query.id && to.query.id != from.query.id) {
        this.params.pageNo = 1;
        this.init();
      }
    }
  },

  created() {
    this.init();
  },
  methods: {
    init() {
      console.log("this.$route.query.id", this.$route.query.id);

      if (this.$route.query.id) {
        console.log("this.$route.query.id", this.$route.query.id);
        this.getNoticeList(this.$route.query.id);
      } else {
        this.getNoticeList();
      }
    },
    // 站内信列表
    getNoticeList(id) {
      var that = this;

      that.$Server.post("/ucenter/web/notice/list", this.params).then(res => {
        if (res.data.code == 0) {
          var resData = res && res.data && res.data.data ? res.data.data : {};

          that.msgList = resData.content || [];
          that.totalNum = resData.totalElements || 0;

          // 展开当前详情
          if (id) {
            that.msgList.forEach((ele, index) => {
              if (ele.id == id) {
                that.curLI = index;
                that.readCurMsg(index, ele.id);
              }
            });
          }

          console.log("resData", resData);
        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    // 全部已读
    readAll() {
      var that = this;

      that.$Server.post("/ucenter/web/notice/markRead").then(res => {
        if (res.data.code == 0) {
          this.getNoticeList();
          // 告知header小红点
          that.$store.commit("user/msgChange", Math.random());
        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    // 单个已读
    readCurMsg(index, id) {
      var that = this;

      // 已经已读,不调接口
      if (this.msgList[index] && this.msgList[index].readFlag) {
        return;
      }

      that.$Server.post("/ucenter/web/notice/readNotice", { id }).then(res => {
        if (res.data.code == 0) {
          // 已读操作完成,,取消本地小红点
          this.msgList.forEach((ele, i) => {
            if (i == index) {
              ele.readFlag = true;
            }
          });

          // 告知header小红点
          that.$store.commit("user/msgChange", Math.random());
        } else {
          that.$message.error(res.data.message);
        }
      });
    },

    // 详情按钮
    openMsg(index, id) {
      if (index == this.curLI) {
        this.curLI = -1;
      } else {
        this.curLI = index;
        this.readCurMsg(index, id);
      }
    },

    // 分页
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.getNoticeList();
    },

  }
};
</script>
<style lang="less" scoped>
.msg-page {
  min-height: calc(70vh - 200px); // 设置最小高度，减去头部和底部导航的高度
  padding-bottom: 50px; // 添加底部内边距，确保与底部导航有间距
  background-color: var(--background-dark);
  .el-pagination.is-background .btn-next,
  .el-pagination.is-background .btn-prev,
  .el-pagination.is-background .el-pager li {
    background: var(--background-dark);
  }
  .msg-bar {
    width: 100%;
    .container {
      padding-top: 39px;
      margin-bottom: 15px;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .left-content {
        display: flex;
        align-items: center;
        a {
          cursor: pointer;
          font-size: 28px;
          font-family: DIN-Medium, DIN;
          font-weight: 500;
          color: var(--text-primary-color);
        }
      }
      .right-content {
        display: flex;
        align-items: center;
        .user-nav {
          .a {
            display: flex;
            align-items: center;
            justify-content: center;
            min-width: 120px;
            height: 40px;
            background: var(--background-primary-color);
            border-radius: 20px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 400;
            color: var(--font-black);
            line-height: 22px;
            padding:0 20px
          }
        }
      }
    }
  }
  .msg-list {
    padding: 12px 0;
    .li {
      width: 100%;
      padding: 20px 24px;
      box-sizing: border-box;
      margin-bottom: 12px;
      background: var(--background-tablecell-bg);
      border-radius: 12px;
      transition: all 0.2s ease;
      
      // &:hover {
      //   background: var(--background-table-hover);
      //   border-color: var(--border-hover);
      //   box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      // }
      
      &:last-child {
        margin-bottom: 0;
      }
      /* &:last-child {
        border: none;
      } */
      /* &.active {
        background-color: var(--background-light-blue);
        .msg-content {
          .left-content {
            .msg-desc-row {
              color: var(--font-default-color);
            }
            .msg-time {
              color: var(--font-default-color);
            }
          }
        }
      } */
      .msg-tit {
        width: 100%;
        display: flex;
        /* .dian {
          margin-top: 5px;
          margin-right: 4px;
          width: 6px;
          height: 6px;
          border-radius: 3px;
          &.red {
            background-color: var(--status-error);
          }
          &.grey {
            background-color: var(--font-disabled);
          }
        } */
        .tit-text {
          flex: 1;
          font-size: 16px;
          font-weight: 500;
          color: var(--text-primary-color);
          line-height: 18px;
        }
      }
      .msg-content {
        /* margin-top: 16px; */
        display: flex;
        justify-content: space-between;
        .left-content {
          flex: 1;

          .msg-desc-row {
            width: 100%;
            margin: 4px 0 8px;
            box-sizing: border-box;
            font-size: 14px;
            font-weight: 400;
            color: var(--font-lang);
            line-height: 18px;
            &.ellipsis-one {
              word-break: break-all;
              text-overflow: ellipsis;
              overflow: hidden;
              display: -webkit-box;
              -webkit-box-orient: vertical;
            }
          }
          .msg-time {
            box-sizing: border-box;
            font-size: 14px;
            font-weight: 400;
            color: var(--font-lang);
            line-height: 18px;
          }
        }
        .right-content {
          margin-left: 16px;
          font-size: 14px;
          font-weight: 400;
          color: var(--primary-text-color);
          line-height: 18px;
          cursor: pointer;
        }
      }

      // &:hover {
      //   background-color: var(--background-hover-dark);
      // }
    }
  }
  .pagination_row {
    // margin: 20px auto;
    // width: 1200px;
    text-align: right;
    margin: 14px 0;
  }
}
</style>
