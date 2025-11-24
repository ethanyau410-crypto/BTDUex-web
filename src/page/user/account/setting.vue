<template>
  <div class="setting-home-wrap ">
    <div class="main-wrap maxWidth sides">
      <!-- 个人信息 -->
      <user-detail />
      <el-row class="contain-aq">
        <el-col :span="24" class="contain-aq-title">
          {{ $t("accountset.t1") }}
        </el-col>
        <el-col :span="24" class="contain-aq-con">
          <el-col :span="2">
            <i class="iconfont-new icon-dollar-circle1"></i>
          </el-col>
          <el-col :span="14">
            <el-col><span> {{ $t("accountset.t2") }}</span>
              <p>
                {{ $t("accountset.t3") }}
              </p>
            </el-col>
          </el-col>
          <el-col :span="8">
            <p @click.stop="setConversion()">
              <span>{{ curShowFiatSymbol }}{{ curShowFiat }}</span>
              {{ $t("accountset.t4") }}
            </p>
            <!-- <p @click.stop="setConversion()">
              <span
                >{{ gloablCurShowFiat.symbol }}
                {{ gloablCurShowFiat.name }}</span
              >
              {{ $t("accountset.t4") }}
            </p> -->
          </el-col>
        </el-col>
        <!-- <el-col :span="24" class="contain-aq-con">
          <el-col :span="2"><img src="@/assets/imgs/userinfo/icon_015.png" alt="" /></el-col>
          <el-col :span="14">
            <el-col><span> {{ $t("accountset.t5") }}</span>
              <p>
                {{ $t("accountset.t6") }}
              </p>
            </el-col>
          </el-col>
          <el-col :span="8">
            <p>
              <el-switch v-model="value" active-color="var(--primary-color)" inactive-color="var(--background-disabled)" @change="onChange">
              </el-switch>
            </p>
          </el-col>
        </el-col> -->
      </el-row>
      <div style="margin: 20px;display: none;">
        <div class="bottom_block">
          <div class="bottom_header">
            <div class="left">
              <div class="contain-aq-title">{{ $t("setting.t13") }}</div>
              <div class="desc">
                {{ $t("setting.t14") }}
              </div>
            </div>
            <div class="right">
              <a href="javascript:;" @click.stop="addPayMent(1)"> {{ $t("setting.t15") }}</a>
            </div>
          </div>
          <div class="list_container">
            <div class="tit_row">
              <div class="col one">{{ $t("setting.t16") }}</div>
              <div class="col two">{{ $t("setting.t17") }}</div>
              <div class="col three">{{ $t("setting.t18") }}</div>
              <div class="col foure">{{ $t("setting.t19") }}</div>
              <div class="col five">{{ $t("setting.t20") }}</div>
              <div class="col six">{{ $t("setting.t21") }}</div>
            </div>
            <div class="list" v-if="myPayMentList.length">
              <div class="li" v-for="(item, index) in myPayMentList" :key="index">
                <div class="col one">
                  {{ item.pmIdName }}
                </div>

                <div class="col two">
                  {{ item.account }}
                </div>

                <div class="col three">
                  {{ item.user }}
                </div>
                <!-- 类型 -->
                <div class="col foure" v-if="item.pmId == 1">
                  {{ item.bank }}
                </div>
                <div class="col foure" v-if="item.pmId != 1">
                  {{ item.pmIdName }}
                </div>
                <div class="col five" v-if="item.pmId == 1">
                  {{ item.branch }}
                </div>
                <div class="col five" v-if="item.pmId != 1"></div>

                <div class="col six">
                  <div class="li_btn" @click.stop="showDeletePop(item.id)">
                    {{ $t("setting.t22") }}
                  </div>
                  <div class="li_btn" @click.stop="showUpdatePop(item)">
                    {{ $t("setting.t23") }}
                  </div>
                  <el-switch class="swicth-style" :value="item.status == 1 ? true : false"
                    @change="changePayMentStatus(item)" active-color="var(--primary-color)" inactive-color="var(--background-disabled)">
                  </el-switch>
                </div>
              </div>
            </div>
            <div class="no_list_box" v-if="!myPayMentList.length">
              <img src="@/assets/imgs/currency/no_list.png" alt="" />
              <div class="tip_text">{{ $t("setting.t24") }}</div>
              <div class="tip_btn" @click.stop="addPayMent()">
                {{ $t("setting.t25") }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 订单确认框 -->
    <el-dialog :close-on-click-modal="false" :title="popTitle" :visible.sync="isShowOptionPop"
      custom-class="account_mask_card" width="418px">
      <div class="center_card_block" v-if="popType == 5">
        <div class="three_row_inputs">
          <div class="select_item">
            <div class="first">{{ $t("accountset.t7") }}</div>
            <div class="second">
              <el-select v-model="curFiat" :placeholder="$t('accountset.t8')">
                <el-option v-for="item in setFiatList" :key="item.name" :label="item.symbol + ' ' + item.name"
                  :value="item.name">
                </el-option>
              </el-select>
            </div>
          </div>
        </div>
        <div class="aabtn">
          <div class="three_btn conversion" @click.stop="confirmSetFiat()">
            {{ $t("accountset.t9") }}
          </div>
        </div>

      </div>

      <div class="center_card_block userinfo_card_block" v-else-if="curPopType == 1">
        <div class="first_row">{{ $t("setting.t26") }}</div>

        <div class="second_row">
          {{ $t("setting.t27") }}
        </div>
        <div class="aabtn">
          <div class="three_btn" @click.stop="confirmDel()">
            {{ $t("setting.t28") }}
          </div>
        </div>

      </div>
      <!-- 确认修改 -->
      <div class="center_card_block addpay_card_block update_block" v-else-if="curPopType == 2" v-loading="isUpdata">
        <div class="select_item">
          <div class="first">{{ $t("setting.t16") }}</div>
          <div class="second">
            <div class="border_input">{{ curEditItem.pmIdName }}</div>
          </div>
        </div>

        <div class="select_item">
          <div class="first">{{ $t("setting.t29") }}</div>
          <div class="second">
            <input class="border_input" v-model="curEditItem.user" maxlength="30" type="text" />
          </div>
        </div>

        <div class="select_item" v-if="curEditItem.pmId == 1">
          <div class="first">{{ $t("setting.t30") }}</div>
          <div class="second">
            <input class="border_input" v-model="curEditItem.bank" type="text" />
          </div>
        </div>

        <div class="select_item" v-if="curEditItem.pmId == 1">
          <div class="first">
            {{ $t("setting.t31") }}({{ $t("setting.t32") }})
          </div>
          <div class="second">
            <input class="border_input" v-model="curEditItem.branch" type="text" />
          </div>
        </div>

        <div class="select_item" v-if="curEditItem.pmId == 1">
          <div class="first">{{ $t("setting.t33") }}</div>
          <div class="second">
            <input class="border_input" v-model="curEditItem.account" type="text" />
          </div>
        </div>

        <div class="select_item" v-if="curEditItem.pmId == 2">
          <div class="first">{{ $t("setting.t34") }}</div>
          <div class="second">
            <input class="border_input" v-model="curEditItem.account" type="text" />
          </div>
        </div>

        <div class="select_item" v-if="curEditItem.pmId == 3">
          <div class="first">{{ $t("setting.t35") }}</div>
          <div class="second">
            <input class="border_input" v-model="curEditItem.account" type="text" />
          </div>
        </div>

        <div class="select_item" v-if="curEditItem.pmId == 4">
          <div class="first">{{ $t("setting.t36") }}</div>
          <div class="second">
            <input class="border_input" v-model="curEditItem.account" type="text" />
          </div>
        </div>
        <div class="select_item" v-if="curEditItem.pmId == 5">
          <div class="first">{{ $t("setting.t59") }}</div>
          <div class="second">
            <input class="border_input" v-model.trim="curEditItem.account" type="text" />
          </div>
        </div>
        <div class="select_item" v-if="curEditItem.pmId != 1">
          <div class="first up">
            {{ $t("setting.t37") }}({{ $t("setting.t32") }})
            <span v-if="curShowQrCode" class="del-btn iconfont icon-guanbi2fill" @click.stop="clearUpFile">
            </span>
          </div>

          <el-upload ref="editupload" class="avatar-uploader" :action="upLoadAction" :show-file-list="false"
            :on-success="editHandleAvatarSuccess" :on-error="uplaodError" :before-upload="beforeAvatarUpload"
            :auto-upload="false" :on-change="onAddPriceChange">
            <img v-if="curShowQrCode" :src="curShowQrCode" class="avatar" />
            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
          </el-upload>
          <div class="qr_tip">{{ $t("setting.t38") }}</div>
        </div>

        <div class="select_item">
          <div class="first">{{ $t("setting.t39") }}</div>
          <div class="second">
            <input class="border_input" v-model="curEditItem.jyPassword" type="password" />
          </div>
        </div>
        <div class="aabtn">
          <div class="three_btn" @click.stop="confirmUpdate()">
            {{ $t("setting.t28") }}
          </div>
        </div>

      </div>
      <!-- 确认添加 -->
      <div class="center_card_block" v-else-if="curPopType == 3" v-loading="isUpdata">
        <div class="select_item">
          <div class="first">{{ $t("setting.t16") }}</div>
          <div class="second">
            <div class="tag-sele">
              <div v-for="item in allPayMentList" :key="item.id" :label="item.name" :value="item.id"
                :class="[item.id == params.pmId ? 'active tags' : 'tags']" @click="params.pmId = item.id">
                {{ item.name }}
              </div>
            </div>
          </div>
        </div>

        <div class="select_item">
          <div class="first">{{ $t("setting.t29") }}</div>
          <div class="second">
            <input class="border_input" :class="{ red_border: !params.user && startCheck }" v-model.trim="params.user"
              maxlength="30" type="text" />
          </div>
        </div>

        <div class="select_item" v-if="params.pmId == 1">
          <div class="first">{{ $t("setting.t30") }}</div>
          <div class="second">
            <input class="border_input" :class="{ red_border: !params.bank && startCheck }" v-model.trim="params.bank"
              type="text" />
          </div>
        </div>

        <div class="select_item" v-if="params.pmId == 2">
          <div class="first">{{ $t("setting.t34") }}</div>
          <div class="second">
            <input class="border_input" :class="{ red_border: !params.account && startCheck }"
              v-model.trim="params.account" type="text" />
          </div>
        </div>
        <div class="select_item" v-if="params.pmId == 3">
          <div class="first">{{ $t("setting.t35") }}</div>
          <div class="second">
            <input class="border_input" :class="{ red_border: !params.account && startCheck }"
              v-model.trim="params.account" type="text" />
          </div>
        </div>
        <div class="select_item" v-if="params.pmId == 4">
          <div class="first">{{ $t("setting.t36") }}</div>
          <div class="second">
            <input class="border_input" :class="{ red_border: !params.account && startCheck }"
              v-model.trim="params.account" type="text" />
          </div>
        </div>
        <div class="select_item" v-if="params.pmId == 5">
          <div class="first">{{ $t("setting.t59") }}</div>
          <div class="second">
            <input class="border_input" :class="{ red_border: !params.account && startCheck }"
              v-model.trim="params.account" type="text" />
          </div>
        </div>
        <div class="select_item" v-if="params.pmId != 1">
          <div class="first up">
            {{ $t("setting.t37") }}({{ $t("setting.t32") }})
            <span v-if="curShowQrCode" class="del-btn iconfont icon-guanbi2fill" @click.stop="clearUpFile">
            </span>
          </div>

          <!-- action="https://jsonplaceholder.typicode.com/posts/" -->
          <el-upload ref="upload" class="avatar-uploader" :headers="myHeaders" :action="upLoadAction"
            :show-file-list="false" :on-success="handleAvatarSuccess" :on-error="uplaodError" :limit="1"
            :multiple="false" :before-upload="beforeAvatarUpload" :auto-upload="false" :on-change="onAddPriceChange">
            <img v-if="curShowQrCode" :src="curShowQrCode" class="avatar" />
            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
          </el-upload>
          <div class="qr_tip">{{ $t("setting.t38") }}</div>
        </div>
        <div class="select_item" v-if="params.pmId == 1">
          <div class="first">
            {{ $t("setting.t31") }}({{ $t("setting.t32") }})
          </div>
          <div class="second">
            <input class="border_input" v-model.trim="params.branch" type="text" />
          </div>
        </div>

        <div class="select_item" v-if="params.pmId == 1">
          <div class="first">{{ $t("setting.t33") }}</div>
          <div class="second">
            <input class="border_input" :class="{ red_border: !params.account && startCheck }"
              v-model.trim="params.account" type="text" />
          </div>
        </div>

        <div class="select_item">
          <div class="first">{{ $t("setting.t39") }}</div>
          <div class="second">
            <input class="border_input" :class="{ red_border: !params.jyPassword && startCheck }"
              v-model.trim="params.jyPassword" minlength="8" maxlength="12" type="password" />
          </div>
        </div>

        <div class="aabtn">
          <div class="three_btn" @click.stop="confirmAddPay()">
            {{ $t("setting.t28") }}
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import myUtils from "@/lib/utils/myutils.js";
import md5 from "md5";
export default {
  components: {
    UserDetail: () => {
      return import("@/page/user/account/components/userDetail.vue");
    },
  },
  data() {
    return {
      value: true,
      curFiat: "",
      curShowFiat: "",
      curShowFiatSymbol: "",
      setFiatList: [], //法币列表
      isShowOptionPop: false, //模态框
      popTitle: this.$t("accountset.t7"),
      userInfo: {},
      myPayMentList: [],
      popType: 6, //1绑定邮箱,2,手机号.3修改登录密码,4.修改资金密码,5.设置折算货币,6认证

      filelist: [],
      myHeaders: {},
      curShowQrCode: "",
      curSendQrCode: "",
      isUpdata: false, //上传中
      userInfo: {},
      curTab: 2, //1买2卖
      isShowOptionPop: false, //确认框
      popTitle: this.$t("setting.t41"),
      curPopType: 1, //1删除框,2.修改框
      // isBusiness: true,
      merInfo: {}, //商户信息

      // addPayMentId: "", //新增支付方式id
      allPayMentList: [], //所有支付方式

      myPayMentList: [],

      curDelId: 0, //当前删除的id
      curEditItem: {}, //当前要修改的支付方式

      // imageUrl: "", //上传图片地址
      upLoadAction: "", //上传图片地址

      params: {
        user: "",
        pmId: 0,
        bank: "",
        branch: "",
        account: "",
        jyPassword: "",
        qrCode: ""
      },

      editParams: {
        user: "",
        pmId: 0,
        bank: "",
        branch: "",
        account: "",
        jyPassword: "",
        qrCode: ""
      },
      curImgType: "", //当前上传图片格式

      startCheck: false //非空检查
    };
  },
  watch: {
    isShowOptionPop(value) {
      if (!value) {
        this.startCheck = false;
        this.params.user = "";

        this.params.bank = "";
        this.params.branch = "";
        this.params.account = "";
        this.params.qrCode = "";
        this.params.jyPassword = "";
        this.editParams.jyPassword = "";
        this.curShowQrCode = "";
        this.isUpdata = false;
      }
    }
  },
  created() {
    this.getSettingFiat();

    this.getMyPayMentList();

    this.getAllPayMentList();
  },
  methods: {
    // 获取图片本地地址
    onAddPriceChange(file, fileList) {
      this.curShowQrCode = URL.createObjectURL(file.raw);
      //
      console.log("fileList", fileList);
      // if (fileList.length > 1) {
      //   fileList.splice(0, 1);
      // }
      // console.log("fileList", fileList);

      // this.curSendQrCode = file.raw;
    },
    // 上传前验证格式，大小
    beforeAvatarUpload(file) {
      console.log("13213123");
      const isJPG =
        file.type === "image/jpg" ||
        file.type === "image/jpeg" ||
        file.type === "image/png" ||
        file.type === "image/bmp";
      const isLt1M = file.size / 1024 / 1024 < 1;

      if (!isJPG) {
        this.isUpdata = false;
        this.$message.error(this.$t("setting.t42"));
      }
      if (!isLt1M) {
        this.isUpdata = false;
        this.$message.error(this.$t("setting.t43"));
      }
      // 加载中
      if (isJPG && isLt1M) {
        this.isUpdata = true;
      }

      return isJPG && isLt1M;
    },
    // 清除上传文件列表
    clearUpFile() {
      this.curShowQrCode = "";
      // this.$refs.editupload.clearFiles();
    },
    // 上传出错回调
    uplaodError() {
      this.$message.error(this.$t("setting.t44"));
      this.isUpdata = false;
    },

    //  新增-图片上传请求完成回调
    handleAvatarSuccess(enRes, file) {
      this.isUpdata = false;

      // 上传接口解密
      var res = myUtils.uploadFaceDecrypt(enRes);

      if (res.code == 0) {
        this.params.qrCode = res.data.url;
        this.addPayMentFace();
      } else {
        this.$message.error(res.message);
        this.isShowOptionPop = false;
      }
    },

    //  修改-图片上传请求完成回调
    editHandleAvatarSuccess(enRes, file) {
      this.isUpdata = false;
      var res = myUtils.uploadFaceDecrypt(enRes);
      if (res.code == 0) {
        this.params.qrCode = res.data.url;
        this.editPayMentFace();
      } else {
        this.$message.error(res.message);
        this.isShowOptionPop = false;
      }
      // this.params.qrCode = URL.createObjectURL(file.raw);
    },

    // 确认删除按钮
    confirmDel: myUtils.throttle(function () {
      this.confirmDelFunc();
    }),
    confirmDelFunc() {
      this.delPayMentFace(this.curDelId);
    },
    // 修改
    showUpdatePop(item) {
      // this.curEditItem = item;
      var newitem = {};
      for (const key in item) {
        newitem[key] = item[key];
      }
      this.curEditItem = newitem;

      if (item.pmId != 1 && item.qrCode) {
        this.curShowQrCode = item.qrCode;
      }

      this.editParams.jyPassword = "";
      // this.editParams.pmId = item.pmId;
      // this.editParams.user = item.user;
      this.popTitle = this.$t("setting.t45");
      this.isShowOptionPop = true;
      this.curPopType = 2;
    },
    // 确认修改按钮
    confirmUpdate: myUtils.throttle(function () {
      this.confirmUpdateFunc();
    }),
    confirmUpdateFunc() {
      if (!this.curEditItem.account) {
        this.$message.error(this.$t("setting.t46"));
        return;
      }

      // 银行卡
      if (this.curEditItem.pmId == 1) {
        if (!this.curEditItem.bank) {
          this.$message.error(this.$t("setting.t47"));
          return;
        }
      }
      if (!this.curEditItem.jyPassword) {
        this.$message.error(this.$t("setting.t48"));
        return;
      }
      if (
        this.curEditItem.pmId != 1 &&
        this.curShowQrCode &&
        this.curShowQrCode.indexOf("blob:http") != -1
      ) {
        console.log(" this.$refs.editupload.submit();");
        this.$refs.editupload.submit();
        this.isUpdata = true;
      } else {
        this.editPayMentFace();
      }

      // this.isShowOptionPop = false;
    },

    // 确认提交
    confirmAddPay: myUtils.throttle(function () {
      this.confirmAddPayFunc();
    }),
    confirmAddPayFunc() {
      this.startCheck = true;

      if (!this.params.user) {
        this.$message.error(this.$t("setting.t60"));
        return;
      }

      if (!this.params.account) {
        this.$message.error(this.$t("setting.t51"));
        return;
      }

      // 银行卡
      if (this.params.pmId == 1) {
        if (!this.params.bank) {
          this.$message.error(this.$t("setting.t52"));
          return;
        }
      }
      if (!this.params.jyPassword) {
        this.$message.error(this.$t("setting.t53"));
        return;
      }
      //上传图片
      if (
        this.params.pmId != 1 &&
        this.curShowQrCode &&
        this.curShowQrCode.indexOf("blob:http") != -1
      ) {
        // console.log("this.$refs.addupload.submit();");
        this.$refs.upload.submit();
      } else {
        this.addPayMentFace();
      }
    },

    //用户信息
    getUserMember() {
      var that = this;
      that.$Server
        .post("/ucenter/web/member/detail")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.userInfo = resData;
            console.log(" 444-that.userInfo", that.userInfo);
            // if (that.userInfo.realName) {
            //   that.params.user = that.userInfo.realName;
            //   that.editParams.user = that.userInfo.realName;
            // }
            that.$store.commit("user/setUserInfo", resData);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    //商户信息
    getMerchantInfo() {
      var that = this;
      that.$store.commit("user/updateLoading", true);
      that.$Server
        .post("/pass/merchant/home", { merchantId: this.gloablUserInfo.id })
        .then(res => {
          that.$store.commit("user/updateLoading", false);
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.merInfo = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    //获取可添加的支付方式列表
    getAllPayMentList() {
      var that = this;
      that.$Server
        .post("/ucenter/web/pay/available_list")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            this.allPayMentList = resData;
            this.params.pmId = this.allPayMentList[0].id;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    //获取我的支付方式列表
    getMyPayMentList() {
      var that = this;
      that.$Server
        .post("/ucenter/web/pay/list")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            this.myPayMentList = resData;
            this.myPayMentList.forEach(ele => {
              ele.swicthStatus = ele.status == 1 ? true : false;
            });
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 新增支付方式
    addPayMentFace() {
      var that = this;
      var sendParams = {};
      for (const key in this.params) {
        // if (key != "qrCode" || (key == "qrCode" && sendParams[key])) {
        if (key != "qrCode" || (key == "qrCode" && this.params[key])) {
          sendParams[key] = this.params[key];
        }
      }
      sendParams.jyPassword = md5(sendParams.jyPassword);
      that.$Server
        .post("/ucenter/web/pay/add", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            that.$message.success(this.$t("setting.t58"));
            this.getMyPayMentList();
            this.isShowOptionPop = false;
            this.params.account = "";
            this.params.bank = "";
            this.params.branch = "";
            this.params.jyPassword = "";
            this.params.qrCode = "";
          } else {
            that.$message.error(res.data.message);
            // that.isShowOptionPop = false;
            // this.$refs["addupload"].clearFiles();
            // console.log('this.$refs["addupload"]',this.$refs["addupload"])
            // var oldCode=this.curShowQrCode
            if (this.params.qrCode) {
              this.curShowQrCode = this.params.qrCode;
            }
            // this.curShowQrCode = oldCode;
            console.log("this.curShowQrCode", this.curShowQrCode);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 修改支付方式
    editPayMentFace() {
      var that = this;
      var sendParams = {};
      for (const key in this.curEditItem) {
        sendParams[key] = this.curEditItem[key];
      }
      sendParams.qrCode = this.params.qrCode;
      if (
        this.curShowQrCode.indexOf("http") != -1 &&
        this.curShowQrCode.indexOf("blob:http") == -1
      ) {
        sendParams.qrCode = this.curShowQrCode;
      }
      sendParams.jyPassword = md5(sendParams.jyPassword);
      that.$Server
        .post("/ucenter/web/pay/edit", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            that.$message.success(this.$t("setting.t54"));
            that.getMyPayMentList();
            that.isShowOptionPop = false;
          } else {
            if (this.params.qrCode) {
              this.curShowQrCode = this.params.qrCode;
            }
            that.$message.error(res.data.message);
            // that.isShowOptionPop = false;
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 删除支付方式
    delPayMentFace(id) {
      var that = this;
      that.$Server
        .post("/ucenter/web/pay/delete", { id: id })
        .then(res => {
          if (res.data.code == 0) {
            that.$message.success(this.$t("setting.t55"));
            this.getMyPayMentList();
            this.isShowOptionPop = false;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 关闭支付方式
    colsePayMentFace(id) {
      var that = this;
      that.$Server
        .post("/ucenter/web/pay/disable", { id: id })
        .then(res => {
          if (res.data.code == 0) {
            that.$message.success(this.$t("setting.t56"));
            this.getMyPayMentList();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 开启支付方式
    openPayMentFace(id) {
      var that = this;
      that.$Server
        .post("/ucenter/web/pay/enable", { id: id })
        .then(res => {
          if (res.data.code == 0) {
            that.$message.success(this.$t("setting.t57"));
            this.getMyPayMentList();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    //添加支付方式-按钮
    addPayMent() {
      if (!this.$store.state.user.userInfo.jyPassword || this.$store.state.user.userInfo.jyPassword != "1") {
        this.$message.error(this.$t("ofclient.t61"));
        return;
      }

      this.popTitle = this.$t("setting.t50");
      this.isShowOptionPop = true;
      this.curPopType = 3;
      this.popType = 6;
    },

    //swicth开关
    changePayMentStatus(item) {
      if (item.status != 1) {
        this.openPayMentFace(item.id);
      } else {
        this.colsePayMentFace(item.id);
      }
    },

    // 删除
    showDeletePop(id) {
      this.curDelId = id;
      this.popTitle = this.$t("setting.t41");
      this.isShowOptionPop = true;
      this.curPopType = 1;
    },

    // 法币列表
    getSettingFiat() {
      var that = this;

      that.$Server
        .post("/ucenter/web/setting/fiat")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            console.log("resData", resData);
            // 后台保存的当前用户法币单位，如果被禁用，则返回的flag都为false
            let showFiatCoin = resData.filter(ele => {
              return ele.flag;
            });
            console.log("showFiatCoin", showFiatCoin);

            // 未禁用
            if (showFiatCoin.length) {
              that.curShowFiatSymbol = showFiatCoin[0].symbol;
              that.curShowFiat = showFiatCoin[0].name;
              that.curFiat = showFiatCoin[0].name;
            } else {
              // 没有则取本地的，
              var localFiat = localStorage.getItem("curFiatItem");
              localFiat = localFiat ? JSON.parse(localFiat) : "";
              // if (that.gloablCurShowFiat.name) {

              // 用户法币是否被禁用
              let isDiabledUserFiat = true;
              if (localFiat) {
                resData.forEach(ele => {
                  if (ele.name == localFiat.name) {
                    isDiabledUserFiat = false;
                  }
                });
              } else {
                isDiabledUserFiat = true;
              }
              // 本地存在，且未被禁用
              if (localFiat && !isDiabledUserFiat) {
                that.curShowFiatSymbol = localFiat.symbol;
                that.curShowFiat = localFiat.name;
                that.curFiat = localFiat.name;
              } else {
                // that.curShowFiatSymbol = resData[0].symbol;
                // that.curShowFiat = resData[0].name;
                // that.curFiat = resData[0].name;

                that.curShowFiatSymbol = "";
                that.curShowFiat = "";
                that.curFiat = "";
              }
            }
            that.setFiatList = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error( that.$t('http.t1'));
        });
    },
    // 设置显示法币
    confirmSetFiat() {
      var curFiatItem = {};
      this.setFiatList.forEach(ele => {
        if (ele.name == this.curFiat) {
          curFiatItem = ele;
        }
      });
      this.curShowFiatSymbol = curFiatItem.symbol;
      this.curShowFiat = curFiatItem.name;

      this.$store.commit("user/setShowFiat", curFiatItem);
      localStorage.removeItem("freeFiat");
      localStorage.setItem("curFiatItem", JSON.stringify(curFiatItem));

      this.isShowOptionPop = false;
      this.$message.success(this.$t("accountset.t11"));
    },

    goAq() {
      this.$router.push("/account/center");
    },

    onChange(checked) {
      console.log(`${checked}`);
    },

    setConversion() {
      this.popTitle = this.$t("accountset.t10");
      this.popType = 5;
      this.isShowOptionPop = true;
    }
  }
};
</script>
<style lang="less" scope>
.setting-home-wrap {
  background-color: var(--background-dark);
  overflow-x: hidden;
  padding-top: 20px;
  min-height: calc(100vh - 513px);
  .bgColor {
    background-color: var(--background-dark);
  }

  .main-wrap {
    min-height: 500px;
    box-sizing: border-box;
    background: var(--background-dark);
    border-radius: 9px;

    .ml20 {
      margin-left: 20px;
    }

    .mt20 {
      margin-top: 20px;
    }

    .contain-aq {
      margin: 20px 0 0 0;
      // padding: 0 16px;
      height: auto;
      /* float: left; */
      background-color: var(--background-dark);

      .contain-aq-title {
        height: 71px;
        line-height: 71px;
        font-family: DIN-Bold, DIN;
        font-weight: bold;
        color: var(--font-white);
        font-size: 32px;
      }

      .contain-aq-con {
        height: 82px;
        display: flex;
        justify-content: space-between;
        color: var(--font-white);
        

        .el-col-2 {
          display: flex;
          align-items: center;
          height: 82px;
          justify-content: flex-start;
          width: 0;

          img {
            width: 32px;
            height: 32px;
          }
          > i {
            font-size: 24px;
          }
        }

        .el-col-14 {
          display: flex;
          align-items: center;
          height: 82px;
          

          span {
            color: var(--font-black)D9;
            font-size: 16px;
            font-weight: bold;
          }

          p {
            margin-top: 5px;
            color: var(--font-black)73;
            font-size: 15px;
          }
        }

        .el-col-8 {
          height: 82px;
          text-align: right;
          line-height: 82px;
          color:var(--font-primary-color);
          > p {
            cursor: pointer;
          }
          span {
            font-size: 16px;

            font-weight: 500;
            color: var(--font-secondary);
            margin-right: 10px;
          }

          .el-progress {
            line-height: 80px;
          }
        }
      }
    }

    .bottom_block {
      width: 100%;
      // height: 412px;
      padding-bottom: 77px;
      box-sizing: border-box;
      background: var(--background-white);
      border-radius: 9px;

      .bottom_header {
        display: flex;
        justify-content: space-between;
        padding: 30px 1px 16px 0;
        box-sizing: border-box;
        border-bottom: 1px solid var(--border-light-gray);

        .contain-aq-title {
          // width: 1160px;
          height: 71px;
          // padding-left: 24px;
          line-height: 71px;
          font-family: DIN-Bold, DIN;
          font-weight: bold;
          color: var(--font-primary);
          font-size: 32px;
        }

        .left {
          .tit {
            margin-bottom: 8px;
            font-size: 16px;

            font-weight: 500;
            color: var(--font-content);
          }

          .desc {
            font-size: 14px;

            font-weight: 500;
            color: var(--font-hint);
            line-height: 14px;
          }
        }

        .right {
          font-size: 14px;
          //margin-right: 40px;

          font-weight: 500;
          color:var(--font-primary-color);
          line-height: 85px;
          a{
            color:var(--font-primary-color);
          }
        }
      }

      .list_container {
        margin-top: 20px;
        box-sizing: border-box;
        width: 100%;
        padding-bottom: 15px;

        .tit_row {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;

          .col {
            font-size: 14px;
            white-space: nowrap;
            font-weight: 500;
            color: var(--font-hint);

            &.one {
              width: 160px;
            }

            &.two {
              width: 228px;
            }

            &.three {
              width: 142px;
            }

            &.foure {
              width: 206px;
            }

            &.five {
              width: 180px;
            }

            &.six {
              flex: 1;
              text-align: right;
            }
          }
        }

        .list {
          width: 100%;

          .li {
            height: 54px;
            line-height: 54px;
            background: var(--background-white);
            display: flex;
            align-items: center;
            border-bottom: 1px solid var(--border-light-gray);
            box-sizing: border-box;

            .one {
              width: 160px;
            }

            .two {
              width: 228px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            .three {
              width: 142px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            .foure {
              width: 206px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            .five {
              width: 180px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            .six {
              flex: 1;
              display: flex;
              justify-content: flex-end;
            }

            .one {
              font-size: 14px;

              font-weight: 500;
              color: var(--font-content);
            }

            .two {
              font-size: 14px;

              font-weight: 500;
              color: var(--font-secondary);
            }

            .three {
              font-size: 14px;

              font-weight: 500;
              color: var(--font-secondary);
            }

            .foure {
              font-size: 14px;

              font-weight: 500;
              color: var(--font-content);
            }

            .five {
              font-size: 14px;

              font-weight: 500;
              color: var(--font-secondary);
              line-height: 14px;
            }

            .six {
              display: flex;
              align-items: center;
              font-size: 14px;

              font-weight: 500;
              color:var(--font-primary-color);

              .li_btn {
                margin-right: 27px;
                cursor: pointer;
              }

              .el-switch {
                width: 34px;
                height: 20px;
              }
            }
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
            color: var(--font-hint);
          }

          .tip_btn {
            font-size: 14px;

            font-weight: 500;
            color:var(--font-primary-color);
            cursor: pointer;
          }
        }
      }
    }
  }

  .account_mask_card {
    border-radius: 12px;
    background-color: var(--background-secondary);

    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: var(--font-content);
      }

      .el-dialog__headerbtn {
        .el-dialog__close {
          color: var(--font-hint);
        }
      }
    }

    .el-dialog__body {
      padding-top: 14px;
      background-color: var(--background-secondary);

      // 内容区
      .center_card_block {
        width: 100%;
        background-color: var(--background-secondary);

        .first_row {
          margin-bottom: 24px;
          padding: 0 10px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          height: 30px;
          background: var(--background-secondary);
          border-radius: 6px;
          border: 1px solid var(--border-primary-color);

          font-size: 12px;

          font-weight: 500;
          color: var(--font-secondary);

          img {
            margin-right: 10px;
            width: 16px;
            height: 16px;
          }
        }

        .three_row_inputs {
          margin-bottom: 38px;
          flex: 1;

          .select_item {

            &.login,
            &.paypass {
              margin-top: 24px;
            }

            margin-top: 16px;

            &:first-child {
              margin-top: 0;
            }

            .first {
              margin-bottom: 8px;
              font-size: 12px;

              font-weight: 500;
              color: var(--font-secondary);

              &.flex {
                display: flex;
                align-items: center;
                justify-content: space-between;

                .right {
                  font-size: 10px;

                  font-weight: 500;
                  color: var(--font-secondary);
                }
              }
            }

            .second {
              width: 100%;
              height: 32px;
              border-radius: 6px;

              .border_input {
                display: flex;
                align-items: center;
                width: 100%;
                height: 32px;
                padding:0;
                border: 1px solid var(--background-input);
                box-sizing: border-box;
                background-color: var(--background-input);
                border-radius: 16px;

                &.no_border {
                  border: none;

                  input {
                    margin-left: 10px;
                    flex: 1;
                    height: 32px;
                    border: 1px solid var(--border-light-gray);
                  }
                }

                .el-dropdown {
                  width: 84px;
                  height: 32px;
                  border-radius: 6px;
                  border: 1px solid var(--border-light-gray);
                  box-sizing: border-box;

                  // text-align: center;
                  .el-dropdown-link {
                    padding: 0 10px;
                    box-sizing: border-box;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    width: 100%;
                    line-height: 32px;
                    font-size: 12px;

                    font-weight: 500;
                    color: var(--font-secondary);
                  }
                }

                input {
                  border-radius: 16px;
                  box-sizing: border-box;
                  flex: 1;
                  padding-left: 12px;
                  line-height: 30px;
                  height: 30px;
                  outline: none;
                  border: none;
                  font-size: 12px;
                  background-color: var(--background-input);
                  font-weight: 500;
                  color: var(--font-hint);
                }

                .all_btn {
                  cursor: pointer;
                  margin: 0 16px;
                  box-sizing: border-box;
                  font-size: 12px;

                  font-weight: 500;
                  color: var(--font-hint);
                }
              }

              .el-select {
                width: 100%;
                height: 32px;

                .el-input {
                  width: 100%;
                  height: 32px;

                  input {
                    padding-left: 12px;
                    box-sizing: border-box;
                    width: 100%;
                    height: 44px;
                    // border: none;
                    outline: none;
                    font-size: 12px;

                    font-weight: 500;
                    color: var(--font-white);
                    border-radius: 16px;
                    background-color: var(--background-input-gray);
                    border: 1px solid var(--border-tag-gray);
                  }

                  .el-select__caret {
                    line-height: 44px;
                    display: inherit;
                  }
                }
              }
            }

            .pass_tip {
              margin-top: 4px;
              font-size: 10px;

              font-weight: 500;
              color: var(--font-secondary);
            }

            .three_tip {
              margin-top: 5px;
              font-size: 10px;

              font-weight: 500;
              color: var(--status-error);
            }
          }
        }

        .aabtn {
          display: flex;
          justify-content: center;
        }

        .three_btn {
          &.conversion {
            margin-top: 136px;
          }

         width: 100% !important;
         height: 44px;
         background: var(--background-primary-color);
         border-radius: 32px !important;
         padding: 0 21px;
         display: flex;
         align-items: center;
         justify-content: center;
         font-size: 16px;
         font-weight: 500;
         color: var(--font-black);
         line-height: 22px;
        }

        .author_first {
          margin-bottom: 12px;
          font-size: 12px;

          font-weight: 500;
          color: var(--font-secondary);
        }

        .author_second {
          font-size: 12px;

          font-weight: 500;
          color: var(--font-secondary);
        }

        .author_three {
          margin-top: 42px;
          width: 100%;
          display: flex;
          justify-content: center;

          .img {
            width: 150px;
            height: 150px;
            background-color: var(--background-disabled);
          }
        }
      }
    }
  }
}


.center_card_block {
  width: 100%;

  .select_item {
    margin-top: 24px;

    &:first-child {
      margin-top: 0;
    }

    .first {
      margin-bottom: 8px;
      font-size: 14px;

      font-weight: 500;

      color: var(--font-hint);

      // color: var(--font-secondary);
      &.up {
        display: flex;
        align-items: center;

        .del-btn {
          margin-left: 10px;
          margin-top: 2px;
        }
      }
    }

    .second {
      // width: 370px;
      width: 100%;
      // height: 32px;
      // font-size: 33px;
      border-radius: 6px;

      .tag-sele {
        display: flex;
        flex-wrap: wrap;

        font-size: 14px;
        font-family: DIN-Regular, DIN;

        .tags {
          margin-right: 8px;
          margin-bottom: 8px;
          background-color: var(--background-disabled);
          color: var(--font-primary);
          height: 22px;
          padding: 5px 16px;
          border-radius: 16px;
          line-height: 22px;
        }

        .active {
          background-color: var(--background-dark);
          color: var(--font-white)
        }

      }

      .border_input {
        width: 100%;
        // height: 100%;
        height: 40px;
        line-height: 40px;
        outline: none;
        // border: 1px solid var(--border-light-gray);
        border: 1px solid var(--border-divider);
        box-sizing: border-box;
        font-size: 12px;

        font-weight: 500;
        color: var(--font-hint);
        border-radius: 20px;

        &.red_border {
          border-color: var(--status-error);
        }
      }

      .el-select {
        width: 100%;
        .el-input {
          width: 100%;
          .el-input__suffix {
            transform: rotate(180deg);
            display: inline-table;
            padding-left: 10px;
          }
          input {
            padding-left: 12px;
            box-sizing: border-box;
            width: 100%;
            height: 32px;
            // border: none;
            outline: none;
            border: 1px solid var(--background-input);
            font-size: 12px;

            font-weight: 500;
            color: var(--font-white);
            border-radius: 6px;
          }

          .el-select__caret {
            line-height: 32px;
            color:var(--font-white);
          }
        }
      }
    }

    .qr_tip {
      margin-top: 4px;
      // font-size: 12px;

      // font-weight: 500;
      // color: #999;
      // width: 293px;
      height: 17px;
      font-size: 12px;
      font-family: DIN-Regular, DIN;
      font-weight: 400;
      color: var(--font-primary);
      line-height: 17px;
    }
  }

  .addpay_card_block {
    width: 100%;
    background-color: var(--background-secondary);
    // &.update_block {
    //   .select_item.one {

    //   }
    // }
    .select_item {
      margin-top: 24px;
      padding: 0 24px;

      &:first-child {
        margin-top: 0;
      }

      .first {
        margin-bottom: 8px;
        font-size: 14px;

        font-weight: 500;

        color: var(--font-hint);

        // color: var(--font-secondary);
        &.up {
          display: flex;
          align-items: center;

          .del-btn {
            margin-left: 10px;
            margin-top: 2px;
          }
        }
      }

      .second {
        // width: 370px;
        width: 100%;
        // height: 32px;
        // font-size: 33px;
        border-radius: 6px;

        .tag-sele {
          display: flex;
          flex-wrap: wrap;

          font-size: 14px;
          font-family: DIN-Regular, DIN;

          .tags {
            margin-right: 8px;
            margin-bottom: 8px;
            background-color: var(--background-disabled);
            color: var(--font-primary);
            height: 22px;
            padding: 5px 16px;
            border-radius: 16px;
            line-height: 22px;
          }

          .active {
            background-color: var(--background-dark);
            color: var(--font-white)
          }

        }

        .border_input {
          padding: 0 12px;
          width: 100%;
          // height: 100%;
          height: 40px;
          line-height: 40px;
          outline: none;
          // border: 1px solid var(--border-light-gray);
          border: 1px solid var(--border-divider);
          box-sizing: border-box;
          font-size: 12px;

          font-weight: 500;
          color: var(--font-hint);
          border-radius: 20px;

          &.red_border {
            border-color: var(--status-error);
          }
        }

        .el-select {
          width: 100%;

          .el-input {
            width: 100%;
            
            input {
              padding-left: 12px;
              box-sizing: border-box;
              width: 100%;
              height: 32px;
              // border: none;
              outline: none;
              border: 1px solid var(--border-light-gray);
              font-size: 12px;
              background-color: var(--background-input);
              font-weight: 500;
              color: var(--font-white);
              border-radius: 6px;
            }

            .el-select__caret {
              line-height: 32px;
              color:var(--font-primary-color);
            }
          }
        }
      }

      .qr_tip {
        margin-top: 4px;
        // font-size: 12px;

        // font-weight: 500;
        // color: #999;
        // width: 293px;
        height: 17px;
        font-size: 12px;
        font-family: DIN-Regular, DIN;
        font-weight: 400;
        color: var(--font-primary);
        line-height: 17px;
      }
    }

    .w100 {
      width: 100%;
      display: flex;
      justify-content: flex-end;
      border-top: 1px solid var(--border-light);
      padding-top: 9px;
      padding-right: 24px;
      box-sizing: border-box;
      margin-top: 28px;
    }

    .three_btn {
         width: 100% !important;
         height: 44px;
         background: var(--background-primary-color);
         border-radius: 16px !important;
         padding: 0 21px;
         display: flex;
         align-items: center;
         justify-content: center;
         font-size: 14px;
         font-weight: 400;
         color: var(--font-black) !important;
    }
  }

  .avatar-uploader .el-upload {
    border: 1px dashed var(--border-light-gray);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }

  .avatar-uploader .el-upload:hover {
    border-color: var(--border-primary-color);
  }

  .avatar-uploader-icon {
    font-size: 28px;
    color: var(--font-hint);
    width: 100px;
    height: 100px;
    line-height: 100px;
    text-align: center;
  }

  .avatar {
    width: 100px;
    height: 100px;
    display: block;
  }

  // 内容区

  &.userinfo_card_block {
    width: 100%;
    background-color: var(--background-white);

    .first_row {
      padding: 0 24px;
      margin-top: 10px;
      font-size: 14px;
      font-family: PingFangSC-Semibold, PingFang SC;
      font-weight: 400;
      // color: var(--font-secondary);
      color: var(--font-primary);
    }

    .second_row {
      margin: 8px 0 24px;
      padding: 0 24px;
      font-size: 14px;
      font-family: PingFangSC-Semibold, PingFang SC;
      font-weight: 400;
      // color: #999;
      color: var(--font-hint);
    }

    .w100 {
      width: 100%;
      display: flex;
      justify-content: flex-end;
      border-top: 1px solid var(--border-light);
      padding-top: 9px;
      padding-right: 24px;
      box-sizing: border-box;
      margin-top: 28px;
    }

    .three_btn {
         width: 100% !important;
         height: 44px;
         background: var(--background-primary-color);
         border-radius: 16px !important;
         padding: 0 21px;
         display: flex;
         align-items: center;
         justify-content: center;
         font-size: 14px;
         font-weight: 400;
         color: var(--font-black) !important;
         line-height: 22px;
    }
  }

  .aabtn {
    margin-top: 16px;
  }
}

/deep/ .el-dialog {
  .el-dialog__header {
    text-align: left;
    border-bottom: 1px solid var(--border-light);
  }

  .el-dialog__body {
    padding-bottom: 0;

    .aabtn {
      width: 100%;
      margin: 0 -25px;
      padding: 10px 25px;
      display: flex;
      justify-content: flex-end;
      border-top: 1px solid var(--border-light);
      margin-top: 16px;

      .three_btn {
         width: 100% !important;
         height: 44px;
         background: var(--background-primary-color);
         border-radius: 16px !important;
         padding: 0 21px;
         display: flex;
         align-items: center;
         justify-content: center;
         font-size: 14px;
         font-weight: 400;
         color: var(--font-black) !important;
         line-height: 22px;

        &.cancle_btn {
          background: var(--background-disabled);
          color: var(--font-primary);
        }
      }

      .three_bt+.three_bt {
        margin-left: 16px;
      }
    }
  }
}
.fa-style{
  .setting-home-wrap .main-wrap .contain-aq .contain-aq-con .el-col-8{
    text-align: left;
  }
}
</style>
