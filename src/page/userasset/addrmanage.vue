<template>
  <div class="charge_page">
    <div class="charge_container">
      <div class="content_block">
        <!-- <div class="addr_top_block">
          <div class="tit_row">
            <div @click.stop="back()" class="back_btn">
              <div class="iconfont_back iconfont icon-arrow-left-bold"></div>
            </div>
            <div class="text">{{ $t("addrmanage.t1") }}</div>
          </div>
        </div> -->
        <div class="addr_bottom_block">
          <div class="tit_row">
            <!-- <div class="text">{{ $t("addrmanage.t9") }}</div> -->
            <div class="text">{{ $t("addrmanage.t1") }}</div>
            <div class="right_text">
              <div class="select_box">
                <el-select
                  v-model="params.coinId"
                  @change="tabListCoin()"
                  :placeholder="$t('addrmanage.t7')"
                >
                  <el-option
                    v-for="item in rightCoinList"
                    :key="item.coinId"
                    :label="item.unit"
                    :value="item.coinId"
                  >
                  </el-option>
                </el-select>
              </div>
              <div class="addShow" @click="showAddPop=true;">
                {{ $t("addrmanage.t8") }}
              </div>
          </div>
        </div>
        
        <!-- 使用 el-tabs 组件 -->
        <el-tabs :class="rtlTabsClass" v-model="curTab" @tab-click="handleTabClick">
          <el-tab-pane 
            v-for="(tabItem, tabIndex) in tabBar" 
            :key="tabIndex"
            :label="tabItem" 
            :name="tabIndex.toString()"
          >
            <div class="list_container">
              <div class="list_tit_row">
                <div class="col one">{{ $t("addrmanage.t2") }}</div>
                <div class="col two">{{ $t("addrmanage.t10") }}</div>
                <div class="col three">{{ $t("addrmanage.t6") }}</div>
                <div class="col four">{{ $t("addrmanage.t11") }}</div>
              </div>
              <div class="list" v-if="addrList.length">
                <template v-for="(item, index) in addrList">
                  <div class="li" v-for="(item2, index2) in item.addressLists" :key="'a'+index+index2">
                    <div class="col one one_row">
                      {{ item.unit }}({{ item.chainType }})
                    </div>
                    <div class="col two one_row">
                      <el-popover
                        placement="top-start"
                        trigger="hover">
                        <vue-qr
                          v-if="item2.address"
                          :text="item2.address"
                          class="max_qr"
                        ></vue-qr>
                        <i class="iconfont-new icon-erweima min_qr" slot="reference"></i>
                      </el-popover>

                      <el-tooltip :content="$t('addrmanage.t30')" placement="top">
                        <el-button
                          class="nostyle"
                          @click.stop="copeAddress(item2.address)"
                        >
                          {{ item2.address }}</el-button
                        >
                      </el-tooltip>
                      <!-- <span style="cursor:pointer"> {{ item.address }}</span> -->

                      <!-- <span style="margin: 0 10px 0 20px; color:var(--font-primary-color)">{{
                        $t("addrmanage.t29")
                      }}</span
                      > -->
                      <!-- <span
                        style="
                          width: 100px;
                          overflow: hidden;
                          text-overflow: ellipsis;
                          white-space: nowrap;
                        "
                        >{{ item.label }}</span
                      > -->
                    </div>

                    <div class="col three one_row">
                      {{ item2.remark || "--" }}
                    </div>

                    <div
                      class="col four one_row"
                      @click.stop="toDel(item2.id)"
                    >
                      {{ $t("addrmanage.t12") }}
                    </div>
                  </div>
                </template>

                <div class="pagination-wrapper " v-if="addrList.length > 10" style="padding: 30px 0;">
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
              <listNone v-if="!addrList.length" :text="$t('addrmanage.t27')" />
            </div>
          </el-tab-pane>
        </el-tabs>
        </div>
      </div>
    </div>
    <check-pay-pass ref="checkPayPass" @checkPassDone="confirmAdd" />
    <pop v-if="showAddPop" @input="showAddPop=false;">
      <template slot="header">{{ $t("addrmanage.t8") }}</template>
      <template slot="content">
        <div class="list_container">
          <div class="item_col">
            <div class="name">{{ $t("addrmanage.t2") }}</div>
            <div class="col">
              <div class="select_box">
                <el-select
                  v-model="addParams.coinId"
                  :placeholder="$t('addrmanage.t7')"
                  @change="tabCoin()"
                >
                  <el-option
                    v-for="item in coinList"
                    :key="item.coinId"
                    :label="item.unit"
                    :value="item.coinId"
                    :disabled="item.disabled"
                  >
                  </el-option>
                </el-select>
              </div>
            </div>
          </div>
          <div class="item_col">
            <div class="name">{{ $t("addrmanage.t3") }}</div>
            <div class="col">
              <div class="select_box">
                <el-select
                  v-model="addParams.mainNetId"
                  :placeholder="$t('addrmanage.t7')"
                >
                  <el-option
                    v-for="item in curCoinData.mainNet"
                    :key="item.mainNetId"
                    :label="item.mainNetId"
                    :value="item.mainNetId"
                  >
                  </el-option>
                </el-select>
              </div>
            </div>
          </div>
          <div class="item_col">
            <div class="name">{{ $t("addrmanage.t4") }}</div>
            <div class="col three">
              <input
                class="col border three_input"
                v-model.trim="addParams.address"
                type="text"
              />
            </div>
          </div>
          <div class="item_col">
            <div class="name">{{ $t("addrmanage.t6") }}</div>
            <div class="col five">
              <input
                maxlength="20"
                class="col border five_input"
                v-model.trim="addParams.remark"
                type="text"
              />
            </div>
          </div>
        </div>
        <!-- <div
          class="add_addr_btn"
          :class="addParams.address && addParams.remark ? 'blue' : ''"
          @click.stop="toAdd()"
        >
          {{ $t("addrmanage.t8") }}
        </div> -->
      </template>
      <template slot="footer">
        <div class="popBtn">
          <div
            class="foure_block"
            :class="addParams.address && addParams.remark ? 'blue' : ''"
            @click.stop="toAdd()"
          >
            {{ $t("addrmanage.t8") }}
          </div>
        </div>
      </template>
    </pop>
    <!-- <confirm-pop
      ref="confirmPop"
      :tipText="$t('addrmanage.t38')"
      :cancelText="$t('addrmanage.t36')"
      :confirmText="$t('addrmanage.t37')"
      @toConfirm="toDel"
    /> -->

    <!-- 未设置资金密码提示框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="$t('express.t33')"
      :visible.sync="showAddPayPop"
      custom-class="addr_mask_card"
      width="418px"
      center
    >
      <div class="ad_card_block">
        <div class="no_payment_tip">
          <img src="@/assets/Refactor/aiQuant/tip.svg" alt="">
          {{ $t("addrmanage.t33") }}
        </div>
        <div class="three_btn" @click.stop="toSetPayPass()">
          {{ $t("addrmanage.t34") }}
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import vueQr from "vue-qr";
import Myutils from "@/lib/utils/myutils.js";
import pop from "@/components/dialog/index.vue"
export default {
  components: {
    vueQr,
    pop,
    checkPayPass: () => {
      return import("@/components/checkPayPass/index.vue");
    },
  },
  data() {
    return {
      showAddPayPop:false,
      showAddPop: false,
      totalNum: 0, // 分页总数
      tabBar: [this.$t('withdrawal.t22'), this.$t('withdrawal.t64'), this.$t('withdrawal.t65')], // 标签栏选项
      curTab: '0', // 当前激活的标签 (el-tabs需要字符串)
      //new------------------
      isDevelopment: false, // 开发模式标志：true=使用假数据，false=调用真实接口
      isSubmit: false, //是否红色文本提示

      addParams: {
        coinId: "",
        mainNetId: "",
        address: "",
        label: "",
        remark: "",
        jyPwd: ""
      },

      coinList: [], //币种列表
      rightCoinList: [], //列表币种列表

      params: {
        coinId: "",
        pageNo: 1,
        pageSize: 10 // 每页显示条数
      },

      curCoinData: {}, //当前币种
      // loading: false,
      addrList: [], // 地址列表，从接口获取
      // addId: "",
      delId: ""
    };
  },
  computed: {
    rtlTabsClass() {
      return this.$store.state.app.language == 'ar-ae' ? `rtl-tabs rtl-tabs${this.curTab}` : '';
    }
  },
  created() {
    this.getInputCoin();
  },
  methods: {
    // el-tabs 标签切换
    handleTabClick(tab) {
      const index = parseInt(tab.name);
      console.log('切换到标签:', this.tabBar[index]);
      // 重新获取地址列表
      this.params.pageNo = 1;
      this.getAddrList();
    },
    // 分页
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.getAddrList();
    },
    toSetPayPass() {
      this.showAddPayPop = false;
      this.$router.push({ name: "accountCenter" });
    },
    // 检查地址是否存在
    checkAddress() {
      var that = this;
      var sendParams = {};
      sendParams.address = this.addParams.address;
      sendParams.chainType = this.addParams.mainNetId;

      this.coinList.forEach(ele => {
        if (ele.coinId == this.addParams.coinId) {
          sendParams.unit = ele.unit;
        }
      });

      that.$Server.post("/ucenter/web/address/checkAddress", sendParams).then(res => {
        console.log("res.data", res.data);
        if (res.data.code == 0) {
          if (res.data.data) {
            // that.isShowCheckPop = !that.isShowCheckPop;
            that.$refs.checkPayPass.showPops();
          } else {
            that.$message.error(res.data.message);
          }
        } else {
          that.$message.error(res.data.message);
        }
      });
    },
    async copeAddress(value) {
      try {
        const copyMsg = await Myutils.h5Copy(value);
        this.$message({
          type: copyMsg == 1 ? "success" : "error",
          message: copyMsg == 1 ? this.$t("orderdetail.t70") : this.$t("orderdetail.t71")
        });
      } catch (err) {
        this.$message({
          type: "error",
          message: this.$t("orderdetail.t71")
        });
      }
    },
    // 币种切换
    tabCoin() {
      this.coinList.forEach(ele => {
        if (ele.coinId == this.addParams.coinId) {
          this.curCoinData = ele;
          this.addParams.mainNetId = this.curCoinData.mainNet[0]
            ? this.curCoinData.mainNet[0].mainNetId
            : "";
        }
      });
    },
    // 下方表格币种选择下拉
    tabListCoin() {
      this.params.pageNo = 1;
      this.getAddrList();
    },

    back() {
      this.$router.go(-1);
    },

    // 确认添加地址
    confirmAdd(pass, type) {
      if (type && type == "del") {
        this.delAddrFace(pass, this.delId);
        return;
      }
      this.isSubmit = true;
      this.addParams.jyPwd = pass;
      this.addAddrFace();
    },
    // 添加按钮
    toAdd() {
      if (!this.addParams.address) {
        this.$message.error(this.$t("addrmanage.t25"));
        return;
      }
      if (!this.addParams.remark) {
        this.$message.error(this.$t("addrmanage.t32"));
        return;
      }

      console.log("addParams.mainNetId", this.addParams.mainNetId);
      console.log("addParams", this.addParams.address[0]);
      console.log("addParams", this.addParams.address[1] && this.addParams.address[1].toUpperCase());

      // 只允许数字加字母
      var uPattern = /^[a-zA-Z0-9]{20,80}$/;

      if (!uPattern.test(this.addParams.address)) {
        this.$message.error(this.$t("addrmanage.t35"));
        return;
      }

      // if (this.addParams.address.length < 20) {
      //   this.$message.error(this.$t("addrmanage.t35"));
      //   return;
      // }

      if (
        this.addParams.mainNetId == "TRC20" &&
        this.addParams.address[0].toUpperCase() != "T"
      ) {
        this.$message.error(this.$t("addrmanage.t35"));
        return;
      }

      if (
        this.addParams.mainNetId == "ERC20" &&
        (this.addParams.address[0] != "0" ||
          this.addParams.address[1].toUpperCase() != "X")
      ) {
        this.$message.error(this.$t("addrmanage.t35"));
        return;
      }
      //   if (
      //   this.addParams.mainNetId == "BTC" &&
      //   this.addParams.address[0] != "1"
      // ) {
      //   this.$message.error(this.$t("addrmanage.t35"));
      //   return;
      // }
      this.showAddPop = false;
      console.log(this.gloablUserInfo)
      if (this.gloablUserInfo.jyPassword != "1") {
        this.showAddPayPop = true;
        return;
      }
      this.checkAddress();
    },
    // 添加地址接口
    addAddrFace() {
      var that = this;
      this.addParams.chainType = this.addParams.mainNetId;
      that.$Server
        .post("/ucenter/web/address/addAddress", this.addParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.$message.success(res.data.message);
            that.getAddrList();
            // that.isShowCheckPop = false;
            that.addParams.address = "";
            that.addParams.remark = "";
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    },
    // 删除接口
    // toDelBtn(id) {
    //   this.delId = id;
    //   this.$refs.confirmPop.showPop();
    // },
    toDel(id) {
      var that = this;
      this.delId = id;
      if (this.gloablUserInfo.jyPassword != "1") {
        this.showAddPayPop = true;
        return;
      }
      that.$refs.checkPayPass.showPops("del");
    },
    delAddrFace(pass, id) {
      var that = this;

      console.log("删除接口", { jyPwd: pass, id: id });
      that.$Server
        .post("/ucenter/web/address/deleteAddress", { jyPwd: pass, id: id })
        .then(res => {
          console.log("删除接口-res.data", res.data);
          if (res.data.code == 0) {
            // var resData = res && res.data && res.data.data ? res.data.data : {};

            that.$message.success(res.data.message);
            that.getAddrList();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(this.$t("http.t1"));
        });
    },

    // 左边币种列表
    getInputCoin() {
      var that = this;

      that.$Server
        .post("/ucenter/web/coin/allowed", { type: 2 })
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];

            var tempRightCoinList = JSON.parse(JSON.stringify(resData));
            tempRightCoinList.unshift({
              coinId: -1,
              unit: that.$t("addrmanage.t31")
            });
            that.rightCoinList = tempRightCoinList;

            // 检查是否禁用
            resData.forEach(ele => {
              if (!ele.mainNet || ele.mainNet.length == 0) {
                ele.disabled = true;
              }
            });

            that.coinList = resData;

            that.params.coinId = that.rightCoinList[0].coinId;
            that.getAddrList();

            // 处理路由参数
            if (this.$route.query.couponId) {
              resData.forEach(ele => {
                if (ele.coinId == this.$route.query.couponId) {
                  that.curCoinData = ele;
                }
              });
              that.addParams.coinId = that.curCoinData.coinId;

              if (this.$route.query.curChargeCoin && that.curCoinData.mainNet && that.curCoinData.mainNet[this.$route.query.curChargeCoin]) {
                that.addParams.mainNetId = that.curCoinData.mainNet[this.$route.query.curChargeCoin].mainNetId;
              }
              this.addParams.coinId = this.$route.query.couponId;
            }
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          that.$message.error(that.$t("http.t1"));
        });
    },

    // 下方地址列表
    getAddrList() {
      var that = this;
      
      var sendParams = JSON.parse(JSON.stringify(that.params));
      if (sendParams.coinId == -1) {
        sendParams.coinId = "";
      }
      console.log("sendParams", sendParams);
      that.$Server
        .post("/ucenter/web/address/getAllList", sendParams)
        .then(res => {
          console.log("res", res.data);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            that.addrList = resData;
            console.log("地址列表数据", resData);
            that.totalNum = resData.totalElements;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          that.$message.error(that.$t("http.t1"));
        });
    }
  }
};
</script>
<style lang="less" scoped>
.charge_page {
  padding-top: 24px;
  box-sizing: border-box;
  min-height: calc(100vh - 493px);
  background-color: var(--background-dark) !important;
  .charge_container {
    width: 1368px;
    margin: 0 auto;
    .content_block {
      box-sizing: border-box;
      width: 100%;

      .addr_bottom_block {
        width: 100%;
        min-height: 310px;
        background: var(--background-dark) !important;
        .tit_row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-sizing: border-box;
          width: 100%;
          height: 71px;
          .text {
            font-size: 32px;
            font-family: DIN-Medium, DIN;
            font-weight: 500;
            color: var(--font-title);
            line-height: 41px;
          }
          
          .right_text {
            display: flex;
            .select_box {
              width: 160px;
              height: 40px;
              /deep/ .el-select {
                height: 100%;
               
                .el-input {
                  height: 100%;
                  input {
                    height: 100%;
                    /* border-color: #F4F6F8; */
                    background: var(--background-light-grey);
                    border-radius: 20px;
                    border: 0;
                    outline: none;
                    color: var(--font-white);
                  }
                  .el-select__caret {
                    line-height: 36px;
                  }
                }
              }
            }
            .addShow{
              margin-left: 16px;
              display: flex;
              justify-content: center;
              align-items: center;
              width: 120px;
              height: 40px;
              background: var(--background-primary-color);
              border-radius: 20px;
              font-size: 14px;
              font-weight: 400;
              color: var(--font-black);
              line-height: 22px;
              cursor: pointer;
            }
          }
        }
        .list_container {
          padding-top: 15px;
          box-sizing: border-box;
          width: 100%;
          .list_tit_row {
            display: flex;
            align-items: center;
            padding: 0 20px;
            justify-content: space-between;
            .col {
              font-size: 14px;
              font-weight: 400;
              color: var(--font-subtitle);
              line-height: 18px;

              &.one {
                width: 188px;
              }
              &.two {
                width: 628px;
              }
              &.three {
                width: 232px;
              }
              &.four {
                text-align: right;
                flex: 1;
              }
            }
          }
          .list {
            width: 100%;
            .li {
              height: 66px;
              background: var(--background-dark);
              display: flex;
              align-items: center;
              border-bottom: 1px solid var(--background-secondary);
              font-size: 12px;
              font-weight: 400;
              color: var(--font-title);
              line-height: 18px;
              transition: background-color 0.3s ease;
              padding: 0 20px;
              border-radius: 8px;
              margin-top: 10px;
              &:hover {
                background: var(--background-tablecell-bg);
                
                .nostyle {
                  background-color: transparent !important;
                }
              }
              .nostyle {
                border: none;
                padding: 0;
                background-color: transparent !important;
                color: var(--font-white);
                line-height: 25px; // 与二维码图标高度一致
                display: inline-flex;
                align-items: center;
                &:hover {
                  background: transparent !important;
                }
              }
              .one {
                width: 188px;
              }
              .min_qr {
                cursor: pointer;
                font-size: 24px;
                color: var(--text-primary-color);
                position: relative;
                top: 2px;
              }
              .two {
                display: flex;
                align-items: center;
                width: 628px;
                .left_qr_box {
                  position: relative;
                  margin-right: 8px;
                  width: 25px;
                  height: 25px;
                  overflow: hidden;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  &:hover {
                    overflow: visible;
                    // .max_qr {
                    //   top: 0px;
                    //   left: 20px;
                    // }
                  }
                }
              }
              .three {
                width: 232px;
              }
              .four {
                text-align: right;
                flex: 1;
              }
              .one_row {
                font-size: 14px;

                font-weight: 500;
                color: var(--font-white);
                &.four {
                  color:var(--font-primary-color);
                  cursor: pointer;
                }
              }
            }
          }
          .pagination-wrapper {
            width: 100%;
            text-align: right;
            margin-top: 24px;
            
            /deep/ .el-pagination {
              .el-pager .number {
                background-color: var(--background-color);
                color: var(--font-white);
                border: 1px solid var(--border-color);
                
                &:hover {
                  color: var(--primary-color);
                }
                
                &.active {
                  background-color: var(--primary-color);
                  color: var(--font-white);
                  border-color: var(--primary-color);
                }
              }
              
              .btn-prev, .btn-next {
                background-color: var(--background-color);
                color: var(--font-white);
                border: 1px solid var(--border-color);
                
                &:hover {
                  color: var(--primary-color);
                }
                
                &:disabled {
                  color: var(--font-subtitle);
                  background-color: var(--background-secondary);
                }
              }
            }
          }
        }
        
        // el-tabs 黑色主题样式
        .addr-tabs {
          margin-top: 20px;
          margin-left: 0; // 确保tabs容器左对齐
          padding-left: 0; // 移除可能的左填充
          
          /deep/ .el-tabs__header {
            margin: 0; // 确保header没有外边距
            
            .el-tabs__nav-wrap {
              margin: 0; // 移除nav-wrap的margin
              
              &::after {
                background-color: var(--border-grey);
                left: 0; // 确保底线从左边开始
              }
              
              .el-tabs__nav {
                margin: 0; // 移除nav的margin
                padding: 0; // 移除nav的padding
                
                .el-tabs__item {
                  color: var(--font-subtitle);
                  border-bottom: 2px solid transparent;
                  font-size: 16px;
                  font-weight: 500;
                  padding: 0 20px;
                  height: 40px;
                  line-height: 38px;
                  
                  // 第一个tab与表格左对齐
                  &:first-child {
                    padding-left: 0;
                    margin-left: 0; // 确保没有左边距
                    transform: translateX(0); // 重置任何可能的位移
                  }
                  
                  &:hover {
                    color: var(--font-title);
                  }
                  
                  // &.is-active {
                  //   color: var(--primary-color);
                  // }
                }
              }
            }
          }
          
          /deep/ .el-tabs__content {
            padding: 0; // 移除所有默认padding
          }
          
          // 移除tabs面板的默认padding
          /deep/ .el-tab-pane {
            padding: 0;
          }
        }
      }
    }
  }
  /deep/.el-tabs--bottom .el-tabs__item.is-bottom:nth-child(2), .el-tabs--bottom .el-tabs__item.is-top:nth-child(2), .el-tabs--top .el-tabs__item.is-bottom:nth-child(2), .el-tabs--top .el-tabs__item.is-top:nth-child(2) {
    padding-left: 0;
}
/deep/.el-tabs__nav-wrap::after{
    background-color: var(--border-grey);
   }
  /deep/.el-dialog {
    background-color: var(--background-secondary);
    border-radius: 20px;
    .el-dialog__header {
       text-align: left;
       .el-dialog__title{
        color: var(--font-white) !important;
       }
       
    }
    
  }
  .trade_mask_card {
    border-radius: 12px;
    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: var(--font-title);
      }
    }
    .el-dialog__body {
      padding-top: 14px;
    }
    .addr_mask_card_block {
      width: 100%;

      .row_style {
        margin-bottom: 28px;
        .flex-right {
          margin-bottom: 10px;
          width: 370px;
          display: flex;
          justify-content: flex-end;
          .right-send {
            margin-right: 15px;
          }
        }
        .input_box {
          width: 370px;
          height: 32px;
          border-radius: 6px;
          border: 1px solid var(--border-light-gray);
          display: flex;
          align-items: center;
          input {
            flex: 1;
            padding: 0 14px;
            box-sizing: border-box;
            height: 30px;
            border: none;
            outline: none;
          }
          .all_btn {
            cursor: pointer;
            margin: 0 16px;
            box-sizing: border-box;
            font-size: 12px;

            font-weight: 500;
            // color: var(--font-neutral);
            color:var(--font-primary-color);
            .green {
              color: #999;
            }
          }
          .send_btn {
            padding: 0 14px;
            font-size: 12px;

            font-weight: 500;
            color: var(--font-neutral);
            cursor: pointer;
          }
        }
        .input_tip {
          line-height: 20px;
          width: 100%;
          font-size: 10px;

          font-weight: 500;
          color: var(--status-error);
        }
        .input_text {
          width: 100%;
          line-height: 20px;
          font-size: 10px;

          font-weight: 500;
          color: var(--font-neutral);
        }
      }
      .three_btn {
        width: 370px;
        height: 40px;
        line-height: 40px;
        text-align: center;
        color: var(--font-black);
        background: var(--background-primary-color);
        border-radius: 20px;
        cursor: pointer;
      }
    }
  }
  .addr_mask_card {
    border-radius: 12px;
    background-color: var(--background-color);
    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: var(--font-title);
      }
      .el-dialog__headerbtn {
        .el-dialog__close {
          color: var(--font-subtitle);
        }
      }
    }
    .el-dialog__body {
      padding-top: 0px;
     
      // 内容区
      .ad_card_block {
        width: 100%;
        background-color: var(--background-color);

        .second_row {
          margin: 24px 0 16px;
          .li {
            margin-bottom: 10px;
            font-size: 14px;
            font-family: PingFangSC-Semibold, PingFang SC;
            font-weight: 500;
            color: var(--font-dark-gray);
            display: flex;
            align-items: center;
            span {
              margin-right: 6px;
              font-weight: 600;
              color:var(--font-primary-color);
            }
          }
        }
        .no_payment_tip {
          margin: 30px 0 40px;
          width: 100%;
          text-align: left;
          font-size: 14px;
          font-family: PingFangSC-Semibold, PingFang SC;
          font-weight: 500;
          color: var(--font-white);
          padding: 0 10px;
          display: flex;
          align-items: center;
          
          img {
            width: 16px;
            height: 16px;
            margin-right: 8px;
            flex-shrink: 0;
          }
        }
        .three_btn {
          margin-top: 26px;
          width: 370px;
          height: 40px;
          line-height: 40px;
          text-align: center;
          color: var(--font-black);
          background: var(--background-primary-color);
          border-radius: 20px;
          cursor: pointer;
        }
      }
    }
  }
}
.list_container {
  box-sizing: border-box;
  width: 100%;
  .item_col{
    margin-top: 24px;
    &:first-child{
      margin-top: 0;
    }
    .name{
      font-size: 14px;
      font-weight: 400;
      color: var(--font-subtitle);
      line-height: 17px;
      margin-bottom: 8px;
    }
    .col{
      /deep/ .el-select{
        width: 100%;
        height: 40px;
        background: var(--background-input);
        border-radius: 20px !important;
        input{
          border-radius: 20px;
          border: 1px solid var(--border-tag-gray);
          background-color: var(--background-input-gray);
          color: var(--font-white);

        }
      }
      input{
        width: 100%;
        height: 40px;
        background: var(--background-input-gray);
        border-radius: 20px;
        border: 1px solid var(--border-tag-gray);
        padding: 0 15px;
        box-sizing: border-box;
        color: var(--font-white);
      }
    }
  }
}
.popBtn{
  padding: 20px 10px;
  display: flex;
  justify-content: flex-end;
  .foure_block {
    cursor: pointer;
    width: 100%;
    height: 32px;
    background: var(--background-primary-color);
    border-radius: 20px;
    padding: 0 21px;
    box-sizing: border-box;
    height: 40px;
    line-height: 40px;
    color: var(--font-black);
    font-size: 14px;
    font-weight: 400;
    text-align: center;
    &:hover {
      opacity: .85;
    }
    &:active{
      opacity: 1;
    }
  }
}
.fa-style{
  .charge_page .charge_container .content_block .addr_bottom_block .tit_row .right_text .addShow{
    margin-left: 0;
    margin-right: 16px;
  }
}

.max_qr {
  width: 150px;
  height: 150px;
}
.rtl-tabs0 {
  /deep/ .el-tabs__active-bar {
    transform: translateX(202px) !important;
  }
}
.rtl-tabs1 {
  /deep/ .el-tabs__active-bar {
    transform: translateX(101px) !important;
  }
}
.rtl-tabs2 {
  /deep/ .el-tabs__active-bar {
    transform: translateX(0) !important;
  }
}
.rtl-tabs {
  /deep/ .is-top:nth-child(2) {
    padding-left: 20px !important;
  }
  /deep/ .is-top:last-child {
    padding-left: 0;
    padding-right: 20px !important;
  }
}

</style>
