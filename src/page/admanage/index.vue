<template>
  <div class="allad_manage_page">
    <div class="page_container">
      <div class="top_block">
        <div class="title_h">
          <div class="left">
            {{ $t("bar.t4") }}
          </div>
          <div class="right" @click.stop="toAddAd()">
            {{ $t("admanage.t1") }}
          </div>
        </div>

        <div class="top_row">
          <div class="trade_cate">
            <div
              class="li"
              :class="{ active: params.status == item.id }"
              v-for="(item, index) in tabCoinList"
              :key="index"
              @click.stop="tabStatus(item.id)"
            >
              {{ item.name }}
              <div class="col seven">
                <el-tooltip
                  class="pay_account_tool"
                  effect="dark"
                  placement="bottom"
                  v-if="item.id == 4"
                >
                  <img @click.stop src="@/assets/imgs/currency/tip.png" alt="" />
                  <div class="admanage_tip_style" slot="content">
                    <div>{{ $t("admanage.t16") }}</div>
                    <div>{{ $t("admanage.t17") }}</div>
                  </div>
                </el-tooltip>
              </div>
            </div>
          </div>
          <div class="right_btns">
            <!-- <div
              class="li first active"
              v-if="params.status == 0"
              @click.stop="offShelf()"
            >
              全部下架
            </div> -->
<!--            <div class="li active" @click.stop="toAddAd()">-->
<!--              {{ $t("admanage.t1") }}-->
<!--            </div>-->
          </div>
        </div>
        <div class="bottom_row">
          <div class="li">
            <div class="name">{{ $t("admanage.t2") }}</div>
            <div class="select_box">
              <el-select
                v-model="params.advertiseType"
                @change="reGetAdList()"
                :placeholder="$t('admanage.t3')"
              >
                <el-option
                  v-for="item in tradeType"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </div>
          </div>

          <div class="li" v-show="coinList.length">
            <div class="name">{{ $t("admanage.t26") }}</div>
            <div class="select_box">
              <el-select
                v-model="params.coin"
                @change="reGetAdList()"
                :placeholder="$t('admanage.t3')"
              >
                <el-option
                  v-for="item in coinList"
                  :key="item.id"
                  :label="item.unit"
                  :value="item.id"
                >
                </el-option>
              </el-select>
            </div>
          </div>

          <div class="li" v-show="fiatCoinList.length">
            <div class="name">{{ $t("admanage.t4") }}</div>
            <div class="select_box">
              <el-select
                v-model="params.fiat"
                @change="reGetAdList()"
                :placeholder="$t('admanage.t3')"
              >
                <el-option
                  v-for="item in fiatCoinList"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                >
                </el-option>
              </el-select>
            </div>
          </div>
        </div>
      </div>

      <div class="bottom_block">
        <div class="list_container">
          <div class="tit_row" :class="params.status == 4 ? 'flexall' : null">
            <div class="col one">{{ $t("admanage.t5") }}</div>
            <div class="col two">{{ $t("admanage.t6") }}</div>
            <div class="col three">{{ $t("admanage.t7") }}</div>
            <div class="col foure">{{ $t("admanage.t8") }}</div>
            <div class="col five">{{ $t("admanage.t9") }}</div>
            <div class="col six">
              {{ $t("admanage.t10") }}
            </div>
            <div class="col seven" v-if="params.status != 4"></div>
            <div v-if="params.status != 4" class="col eight">
              {{ $t("admanage.t11") }}
            </div>
            <div class="col nine"></div>
          </div>
          <div
            class="list"
            v-if="adList.length"
            :class="params.status == 4 ? 'flexall' : null"
          >
            <div class="li" v-for="(item, index) in adList" :key="index">
              <div class="col one two_row">
                <div class="first">
                  {{ item.createTime | globalFiltimeDay }} {{ item.createTime | globalFiltimeS }}
                </div>
                <!-- <div class="second"></div> -->
              </div>

              <div class="col two">
                <div class="first">
                  <span class="tit" v-if="item.advertiseType == 0">{{
                    $t("admanage.t12")
                  }}</span>
                  <span class="tit red" v-if="item.advertiseType == 1">{{
                    $t("admanage.t13")
                  }}</span>
                  <span class="desc"> {{ item.coinUnit }}</span>
                </div>
                <!-- <div class="second">
                  GSS6516F1SA6ASA1D
                </div> -->
              </div>

              <div class="col three">
                <img
                  v-for="(it, i) in item.payMode"
                  :key="i"
                  class="img_two"
                  :src="it.url"
                  alt=""
                />
              </div>

              <div class="col foure two_row">
                <div class="first">{{ item.fiatSymbol }}{{ item.price }}</div>
                <div class="second" v-if="item.priceType == 0">
                  {{ $t("admanage.t14") }}
                </div>
                <div class="second" v-if="item.priceType == 1">
                  {{ $t("admanage.t15") }}
                </div>
              </div>

              <div class="col five two_row">
                <div class="first">{{ item.quantity }}</div>
                <div class="second">{{ item.number }}</div>
              </div>

              <div class="col six">
                {{ item.fiatSymbol
                }}{{ item.minFiatLimit | formatFiatNumber }}~{{ item.fiatSymbol
                }}{{ item.maxFiatLimit | formatFiatNumber }}
              </div>

              <div
                class="col eight"
                v-if="item.status == 0"
                @click.stop="offShelf(item.id)"
              >
                {{ $t("admanage.t18") }}
              </div>
              <!-- -------------已下架-end--------------- -->
              <!-- @click.stop="editAd(item)" -->
              <div class="col eight" v-if="item.status == 1">
                <!-- {{ $t("admanage.t19") }} -->

                <span class="btn edit" @click.stop="editAd(item)">
                  {{ $t("admanage.t19") }}</span
                >
                <span class="btn" @click.stop="delAd(item)">{{
                  $t("admanage.t31")
                }}</span>
              </div>
              <!-- <div
                class="col eight"
                v-if="item.status == 1"
                @click.stop="delAd(item)"
              >
                {{ $t("admanage.t31") }}
              </div> -->

              <!-- --------------end--------------- -->

              <div
                class="col eight"
                v-if="item.status == 2"
                @click.stop="adActive(item.id)"
              >
                {{ $t("admanage.t20") }}
              </div>
              <!-- <div
                class="col eight"
                v-if="item.status == 4"
                @click.stop="offShelf(item.id)"
              >
                {{ $t("admanage.t18") }}
              </div> -->

              <!-- <div class="col nine">
                <div class="iconfont icon-gengduo1"></div>
              </div> -->
            </div>
          </div>

          <!-- <div class="no_list_box" v-if="!adList.length">
            <img src="@/assets/imgs/currency/no_list.png" alt="" />
            <div class="tip_text">暂无数据</div>
          </div> -->

          <listNone v-if="!adList.length" :text="$t('admanage.t21')" />
          <!-- 分页 -->
          <div class="pagination_row" v-if="adList.length">
            <el-pagination
              background
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              :current-page.sync="params.pageModel.pageNo"
              :page-size="params.pageModel.pageSize"
              layout="prev, pager, next"
              :total="totalNum"
            >
            </el-pagination>
          </div>
        </div>
      </div>
    </div>
    <confirm-pop
      class="confirmPop"
      ref="confirmPop"
      :showClose="false"
      :tipText="confirmPopTit"
      :delTip="popCenterText"
      :cancelText="$t('admanage.t27')"
      :confirmText="$t('admanage.t28')"
      @toConfirm="offShelfFunc"
    />
  </div>
</template>

<script>
import myUtils from "@/lib/utils/myutils.js";
export default {
  components: {
    ConfirmPop: () => {
      return import("@/components/confirmpop/index.vue");
    }
  },
  data() {
    return {
      popCenterText: false,
      totalPage: 10,
      totalNum: 100,
      isLast: false,
      curCoin: 0, //tab栏当前币种
      tabCoinList: [
        { id: 0, name: this.$t("admanage.t22") },
        { id: 1, name: this.$t("admanage.t23") },
        { id: 2, name: this.$t("admanage.t24") },
        { id: 4, name: this.$t("admanage.t30") }
      ],
      // curBtn: 1, //当前按钮,0全部下架,1,发布

      params: {
        advertiseType: "2", //买卖,0买,1卖,2全部
        pageModel: {
          pageNo: 1,
          pageSize: 10
        },
        status: "0",
        coin: 1,
        fiat: 1
      },
      adList: [], //广告列表

      // 类型
      tradeType: [
        {
          value: "2",
          label: this.$t("admanage.t25")
        },
        {
          value: "0",
          label: this.$t("admanage.t12")
        },
        {
          value: "1",
          label: this.$t("admanage.t13")
        }
      ],
      coinList: [],
      fiatCoinList: [],

      currentPage: 3,
      delId: 0,
      confirmPopTit: "",
      confirmBtnObj: 1 //1：下架事件，2：删除事件
    };
  },
  created() {
    this.getAllCoin();
    // this.getAdList();

    // this.getCoinlist();
    // this.getFiatlist();
  },
  methods: {
    // 获得币种列表
    getCoinList() {
      var that = this;
      return that.$Server.post("/pass/otc/coin/list");
    },
    // 法币列表
    getFiatList() {
      var that = this;
      return that.$Server.post("/pass/fiat/list");
    },
    // 获取正常币法币币种
    getAllCoin() {
      var that = this;
      Promise.all([this.getCoinList(), this.getFiatList()]).then(res => {
        if (res[0].data.code == 0) {
          var coinData =
            res[0] && res[0].data && res[0].data.data && res[0].data.data.coin
              ? res[0].data.data.coin
              : [];
          this.coinList = coinData;
          var allCoin = {
            id: 0,
            unit: this.$t("admanage.t25")
          };
          this.coinList.unshift(allCoin);
          this.params.coin = coinData[0].id;
        } else {
          that.$message.error(res.data.message);
        }

        if (res[1].data.code == 0) {
          var fiatData =
            res[1] && res[1].data && res[1].data.data && res[1].data.data.fiat
              ? res[1].data.data.fiat
              : [];
          this.fiatCoinList = fiatData;
          var allFiat = {
            id: 0,
            name: this.$t("admanage.t25")
          };
          this.fiatCoinList.unshift(allFiat);
          this.params.fiat = fiatData[0].id;
        } else {
          that.$message.error(res.data.message);
        }

        that.getAdList();
      });
    },
    // 分页
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    // 切换页码
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      // if (!this.adList.last) {
      //   return;
      // }
      this.getAdList();
    },
    // tab栏状态切换
    tabStatus(id) {
      this.params.status = id;
      // this.params.pageModel.pageNo = 1;
      // this.adList = [];
      // this.getAdList();
      this.reGetAdList();
    },
    // 正常币切换
    // tabCoin() {
    //   this.params.pageModel.pageNo = 1;
    //   this.adList = [];
    //   this.getAdList();
    // },
    // 买卖切换
    // tabType() {
    //   this.params.pageModel.pageNo = 1;
    //   this.adList = [];
    //   this.getAdList();
    // },
    // 法币切换
    // tabFiat() {
    //   this.params.pageModel.pageNo = 1;
    //   this.adList = [];
    //   this.getAdList();
    // },
    // 切换币种,状态
    reGetAdList() {
      this.params.pageModel.pageNo = 1;
      this.adList = [];
      this.getAdList();
    },
    // 发布广告
    toAddAd() {
      this.$router.push({ path: "/advertising" });
    },

    // 广告激活
    adActive: myUtils.throttle(function(id) {
      this.adActiveFunc(id);
    }),
    adActiveFunc(id) {
      var that = this;
      that.$Server
        .post("/pass/order/active", { id: id })
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.$message.success(res.data.message);
            that.getAdList();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t('http.t1'));
        });
    },

    // 广告列表
    getAdList() {
      var that = this;

      var newParams = {};
      for (const key in this.params) {
        if (this.params[key] || this.params[key] === 0) {
          newParams[key] = this.params[key];
        }
      }

      if (newParams.advertiseType == 2) {
        delete newParams.advertiseType;
      }

      if (this.params.coin) {
        newParams.coinId = this.params.coin;
      }
      if (this.params.fiat) {
        newParams.fiatId = this.params.fiat;
      }
      console.log("newParams", newParams);
      that.$Server
        .post("/pass/advertise/manage/list", newParams)
        .then(res => {
          console.log("res.data-11", res.data);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.totalPage = resData.totalPage;
            that.totalNum = resData.totalNum;
            that.isLast = resData.last;
            that.adList = resData.content || [];
            console.log(" that.adList", that.adList);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t('http.t1'));
        });
    },

    //下架
    // offShelf: myUtils.throttle(function(id) {
    //   this.offShelfFunc(id);
    // }),
    // 已上架-下架
    offShelf(id) {
      this.delId = id;
      this.confirmPopTit = this.$t("admanage.t29");
      this.popCenterText = false;
      this.confirmBtnObj = 1;
      this.$refs.confirmPop.showPop();
    },
    offShelfFunc() {
      var that = this;
      // 下架
      if (this.confirmBtnObj == 1) {
        that.$Server
          .post("/pass/advertise/off/shelves", { id: this.delId })
          .then(res => {
            if (res.data.code == 0) {
              that.getAdList();
            }
            that.$message.success(res.data.message);
          })
          .catch(err => {
            // that.$message.error(this.$t('http.t1'));
          });
      } else {
        // 删除
        that.$Server
          .post("/pass/advertise/remove", { id: this.delId })
          .then(res => {
            console.log("res---2", res);
            if (res.data.code == 0) {
              that.$message.success(that.$t("admanage.t36"));
              that.getAdList();
            } else {
              that.$message.success(res.data.message);
            }
          })
          .catch(err => {
            // that.$message.error(this.$t('http.t1'));
          });
      }
    },
    // 修改广告
    editAd(item) {
      this.getAdDtaile(item.id);
    },
    // 已下架广告-删除
    delAd(item) {
      console.log("item.id");
      this.delId = item.id;
      this.confirmPopTit = this.$t("admanage.t32");
      this.popCenterText = true;
      this.confirmBtnObj = 2;
      this.$refs.confirmPop.showPop();
    },
    getAdDtaile(id) {
      var that = this;
      console.log("id", id);
      that.$Server
        .post("/ucenter/web/advertise/detail", { id })
        .then(res => {
          console.log("222-res", res);
          if (res.data.code == 0) {
            console.log("3---res", res.data.data);
            let curAdData = res.data.data;

            sessionStorage.setItem("curAd", JSON.stringify(curAdData));

            this.$router.push({
              path: "/upAdvertising"
            });
            // query: { item: JSON.stringify(item) }
          }
          // that.$message.success(res.data.message);
        })
        .catch(err => {
          // that.$message.error(this.$t('http.t1'));
        });
    }
  }
};
</script>
<style lang="less" scoped>
@import '../../confirmPop.less';
.admanage_tip_style {
  font-size: 12px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: #fff;
}
.allad_manage_page {
  width: 100%;
  padding: 20px 0 76px;
  box-sizing: border-box;
  // background: linear-gradient(270deg, #5cfae4 0%, #4b5aff 100%);
  background-color: #fff;
  .page_container {
    margin: 0 auto;
    width: 1400px;

    .top_block {
      width: 100%;
      .title_h {
        display: flex;
        background: #fff;
        justify-content: space-between;
        padding: 20px;
        .left {
          font-size: 32px;
          font-weight: bold;
        }
        .right {
          background: var(--background-primary-color);
          color: #fff;
          border-radius: 18px;
          height: 35px;
          width: 110px;
          text-align: center;
          line-height: 32px;
          cursor: pointer;
        }
      }
      .top_row {
        display: flex;
        align-items: center;
        padding: 0 24px;
        box-sizing: border-box;
        width: 100%;
        height: 54px;
        // background: rgba(8, 11, 122, 0.51);
        background-color: #fff;
        border-radius: 9px 9px 0px 0px;
        .trade_cate {
          flex: 1;
          height: 100%;
          display: flex;
          align-items: center;
          .li {
            position: relative;
            margin-right: 30px;
            padding: 4px 0 4px;
            box-sizing: border-box;
            border-bottom: 3px solid transparent;
            cursor: pointer;
            font-size: 14px;

            font-weight: 500;
            padding-bottom: 10px;
            color: #999;
            &.active {
              color: #000;
              border-color: var(--border-primary-color);
              transition: all 0.5s ease;
            }
            img {
              position: absolute;
              top: 4px;
              right: -24px;
              width: 20px;
              height: 20px;
            }
          }
        }
        .right_btns {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          .li {
            width: 135px;
            height: 30px;
            line-height: 30px;
            text-align: center;
            // background: #38E2CB;
            border-radius: 6px;
            font-size: 14px;
            font-family: PingFangSC-Semibold, PingFang SC;
            font-weight: 600;
            color: #ffffff;
            cursor: pointer;
            &.first {
              margin-right: 20px;
            }
            &.active {
              background: #38e2cb;
            }
          }
        }
      }
      .bottom_row {
        display: flex;
        align-items: center;
        padding: 0 24px;
        box-sizing: border-box;
        width: 100%;
        height: 86px;
        // background: rgba(255, 255, 255, 0.51);
        background-color: #fff;
        padding-bottom: 10px;
        border-radius: 0px 0px 9px 9px;
        .li {
          margin-right: 48px;
          //display: flex;
          align-items: center;
          .name {
            margin-right: 10px;
            font-size: 14px;
            margin-bottom: 10px;

            font-weight: 500;
            color: #999999;
          }
          .select_box {
            height: 40px;
            /deep/ .el-select {
              height: 100%;
              width: 160px;
              height: 40px;
              background: rgba(0,0,0,0.04);
              border-radius: 20px;
              .el-input {
                height: 100%;
                input {
                  padding-left: 10px;
                  height: 100%;
                  outline: none;
                  border: none;
                  background-color: transparent;
                }

                .el-select__caret {
                  line-height: 32px;
                }
              }
            }
          }
        }
      }
    }
    .bottom_block {
      // height: 824px;
      background: #ffffff;
      border-radius: 9px;
      .list_container {
        //margin-top: 20px;
        padding: 26px 24px;
        box-sizing: border-box;
        width: 100%;
        .tit_row {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          &.flexall {
            .col {
              &.one {
                width: 158px;
              }
              &.two {
                width: 188px;
              }
              &.three {
                width: 186px;
              }
              &.foure {
                width: 182px;
                text-align: right;
                padding-right: 24px;
              }
              &.six {
                flex: 1;
                text-align: right;
              }
            }
          }
          .col {
            font-size: 14px;

            font-weight: 500;
            color: rgba(0,0,0,0.45);
            &.one {
              width: 140px;
            }
            &.two {
              width: 148px;
            }
            &.three {
              width: 136px;
            }
            &.foure {
              width: 122px;
              text-align: right;
              padding-right: 24px;
            }
            &.five {
              width:217px;
            }
            &.six {
              width: 241px;
            }
            &.seven {
              width: 121px;
            }
            &.eight {
              // width: 90px;
              flex: 1;
              text-align: right;
            }
            // &.nine {
            //   flex: 1;
            // }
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
            color: #999999;
          }
          .tip_btn {
            font-size: 14px;

            font-weight: 500;
            color:var(--font-primary-color);
            cursor: pointer;
          }
        }
        .list {
          width: 100%;
          color: rgba(0,0,0,0.85);
          &.flexall {
            .li {
              .one {
                width: 158px;
              }
              .two {
                width: 188px;
              }
              .three {
                width: 186px;
              }
              .foure {
                width: 182px;
                text-align: right;
                padding-right: 24px;
              }
              .six {
                flex: 1;
                text-align: right;
              }
            }
          }
          .li {
            height: 68px;
            background: #ffffff;
            display: flex;
            align-items: center;
            border-bottom: 1px solid #e0e0e0;
            box-sizing: border-box;
            .two_row {
              .first {
                font-size: 14px;
                font-weight: 500;
                /* color: #333333; */
              }
              .second {
                font-size: 14px;
                font-weight: 500;
                /* color: #999999; */
              }
            }
            .one {
              width: 140px;
            }
            .two {
              width: 148px;
            }
            .three {
              width: 136px;
            }
            .foure {
              width: 122px;
              text-align: right;
              padding-right: 24px;
            }
            .five {
              width: 217px;
            }
            .six {
              width: 241px;
            }
            .seven {
              width: 121px;
            }
            .eight {
              flex: 1;
              text-align: right;
              cursor: pointer;
              .edit {
                margin-right: 10px;
              }
            }
            .nine {
              flex: 1;
            }
            .two {
              .first {
                .tit {
                  font-size: 14px;
                  font-weight: 500;
                }
                .desc {
                  font-size: 14px;
                  font-weight: 500;
                  margin-top: 4px;
                }
              }
              .second {
                font-size: 12px;

                font-weight: 500;
              }
            }

            .three {
              display: flex;
              align-items: center;
              .img_one {
                width: 22px;
                height: 16px;
              }
              .img_two {
                margin-right: 10px;
                width: 20px;
                height: 20px;
              }
              .img_three {
                margin: 0 10px;
                width: 22px;
                height: 20px;
              }
            }
            .six {
              font-size: 14px;

              font-weight: 500;
              color: #333333;
            }
            .seven {
              .el-switch {
                width: 34px;
                height: 20px;
              }
              img {
                width: 20px;
                height: 20px;
              }
            }
            .eight {
              font-size: 14px;

              font-weight: 500;
              color:var(--font-primary-color);
            }
            .nine {
              flex: 1;
            }
          }
        }
        .pagination_row {
          width: 100%;
          text-align: right;
          margin-top: 24px;
        }
      }
    }
  }
}
</style>
