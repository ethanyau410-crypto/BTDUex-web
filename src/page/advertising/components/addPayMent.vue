<template>
  <div class="add-payment">
    <el-dialog
      :close-on-click-modal="false"
      :title="popTitle"
      :visible.sync="isShowOptionPop"
      custom-class="option_mask_card"
      width="418px"
      center
    >
      <!-- 确认添加 -->
      <div class="addpay_card_block" v-loading="isUpdata">
        <div class="select_item">
          <div class="first">{{ $t("setting.t16") }}</div>
          <div class="second">
            <el-select v-model="params.pmId" :placeholder="$t('setting.t40')">
              <el-option
                v-for="item in allPayMentList"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              >
              </el-option>
            </el-select>
          </div>
        </div>

        <!-- <div class="select_item">
          <div class="first">{{ $t("setting.t29") }}</div>
          <div class="second">
            <input
              class="border_input"
              :class="{ red_border: !params.user && startCheck }"
              @change="fileChange"
              type="file"
            />
          </div>
        </div> -->

        <!-- <div class="select_item ">
          <div class="first">收款方式</div>
          <div class="second">
            <input class="border_input" type="text" />
          </div>
        </div> -->

        <div class="select_item">
          <div class="first">{{ $t("setting.t29") }}</div>
          <div class="second">
            <!-- <div class="border_input">{{ params.user }}</div> -->
            <input
              class="border_input"
              :class="{ red_border: !params.user && startCheck }"
              v-model.trim="params.user"
              type="text"
            />
          </div>
        </div>

        <div class="select_item" v-if="params.pmId == 1">
          <div class="first">{{ $t("setting.t30") }}</div>
          <div class="second">
            <input
              class="border_input"
              :class="{ red_border: !params.bank && startCheck }"
              v-model.trim="params.bank"
              type="text"
            />
          </div>
        </div>

        <div class="select_item" v-if="params.pmId == 2">
          <div class="first">{{ $t("setting.t34") }}</div>
          <div class="second">
            <input
              class="border_input"
              :class="{ red_border: !params.account && startCheck }"
              v-model.trim="params.account"
              type="text"
            />
          </div>
        </div>
        <div class="select_item" v-if="params.pmId == 3">
          <div class="first">{{ $t("setting.t35") }}</div>
          <div class="second">
            <input
              class="border_input"
              :class="{ red_border: !params.account && startCheck }"
              v-model.trim="params.account"
              type="text"
            />
          </div>
        </div>
        <div class="select_item" v-if="params.pmId == 4">
          <div class="first">{{ $t("setting.t36") }}</div>
          <div class="second">
            <input
              class="border_input"
              :class="{ red_border: !params.account && startCheck }"
              v-model.trim="params.account"
              type="text"
            />
          </div>
        </div>
        <div class="select_item" v-if="params.pmId == 5">
          <div class="first">{{ $t("setting.t59") }}</div>
          <div class="second">
            <input
              class="border_input"
              :class="{ red_border: !params.account && startCheck }"
              v-model.trim="params.account"
              type="text"
            />
          </div>
        </div>
        <div class="select_item" v-if="params.pmId != 1">
          <div class="first up">
            {{ $t("setting.t37") }}({{ $t("setting.t32") }})
            <span
              v-if="curShowQrCode"
              class="del-btn iconfont icon-guanbi2fill"
              @click.stop="clearUpFile"
            >
            </span>
          </div>

          <!-- action="https://jsonplaceholder.typicode.com/posts/" -->
          <el-upload
            ref="upload"
            class="avatar-uploader"
            :headers="myHeaders"
            :action="upLoadAction"
            :show-file-list="false"
            :on-success="handleAvatarSuccess"
            :on-error="uplaodError"
            :limit="1"
            :multiple="false"
            :before-upload="beforeAvatarUpload"
            :auto-upload="false"
            :on-change="onAddPriceChange"
          >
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
            <input
              class="border_input"
              v-model.trim="params.branch"
              type="text"
            />
          </div>
        </div>

        <div class="select_item" v-if="params.pmId == 1">
          <div class="first">{{ $t("setting.t33") }}</div>
          <div class="second">
            <input
              class="border_input"
              :class="{ red_border: !params.account && startCheck }"
              v-model.trim="params.account"
              type="text"
            />
          </div>
        </div>

        <div class="select_item">
          <div class="first">{{ $t("setting.t39") }}</div>
          <div class="second">
            <input
              class="border_input"
              :class="{ red_border: !params.jyPassword && startCheck }"
              v-model.trim="params.jyPassword"
              type="password"
            />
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
  props: {
    list: {
      type: Array,
      default: () => {
        return [];
      }
    }
  },
  data() {
    return {
      curShowQrCode: "",
      curSendQrCode: "",
      curPopType: 1, //1删除框,2.修改框
      isUpdata: false,
      allPayMentList: [], //所有支付方式
      popTitle: this.$t("setting.t15"),
      isShowOptionPop: false,
      myPayMentList: [],
      params: {
        user: "",
        pmId: 0,
        bank: "",
        branch: "",
        account: "",
        jyPassword: "",
        qrCode: ""
      },
      startCheck: false, //非空检查
      myHeaders: {},

      curPmId: "",
      curEditItem: {}, //当前要修改的支付方式

      // imageUrl: "", //上传图片地址
      upLoadAction: "/ucenter/web/comm/upload" //上传图片地址
    };
  },
  watch: {
    isShowOptionPop(value) {
      if (!value) {
        this.$emit("closeUpload");
      }
    }
    // list(value) {
    //   if (value && value.length) {
    //     this.curPmId = this.list[0].pmId;
    //     this.curEditItem = this.list[0];
    //     this.curShowQrCode = this.curEditItem.qrCode
    //       ? this.curEditItem.qrCode
    //       : "";
    //   }
    // },
  },
  created() {


    if (this.$store.state.user.userInfo.token) {
      // 每次发送请求之前判断是否存在token，如果存在，则统一在http请求的header都加上token，不用每次请求都手动添加了
      this.myHeaders[
        "access-auth-token"
      ] = this.$store.state.user.userInfo.token;
    }
    var fiat = localStorage.getItem("curFiatItem");
    fiat = JSON.parse(fiat);
    this.myHeaders.fiat = fiat.name;

    var lang = localStorage.getItem("language");
    this.myHeaders.lan = lang;
    this.getAllPayMentList();
  },
  methods: {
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
    //   支付方式下拉选择
    // selectType(e) {
    //   this.$nextTick(() => {
    //     this.list.forEach((ele) => {
    //       if (Number(ele.pmId) == Number(this.curEditItem.pmId)) {
    //         this.curEditItem = ele;
    //       }
    //     });
    //   });

    // },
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
        // this.$refs["addupload"].clearFiles();
        // this.$refs.upload.clearFiles();

        // console.log('this.$refs["addupload"]', this.$refs["addupload"]);
        // this.$refs["addupload"].uploadFiles=[]
        // this.fileList[0].status = 'ready'
        // console.log("this.fileList", this.filelist);
      } else {
        this.$message.error(res.message);
        this.isShowOptionPop = false;
      }
    },
    // 确认提交
    confirmAddPay: myUtils.throttle(function() {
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
            that.$message.success(that.$t("setting.t58"));
            // that.getMyPayMentList();
            that.isShowOptionPop = false;
            that.params.account = "";
            that.params.bank = "";
            that.params.branch = "";
            that.params.jyPassword = "";
            that.params.qrCode = "";
            // if (that.myPayMentList && that.myPayMentList.length < 3) {
            //   that.openPayMentFace();
            // }
            // that.$emit("regetpayment");
          } else {
            that.$message.error(res.data.message);
            // that.isShowOptionPop = false;
            // this.$refs["addupload"].clearFiles();
            // console.log('this.$refs["addupload"]',this.$refs["addupload"])
            // var oldCode=this.curShowQrCode
            if (that.params.qrCode) {
              that.curShowQrCode = that.params.qrCode;
            }
            // that.curShowQrCode = oldCode;
            console.log("that.curShowQrCode", that.curShowQrCode);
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
            // this.getMyPayMentList();
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    ShowUpdatePayList() {
      this.isShowOptionPop = !this.isShowOptionPop;
    },

    // 获取图片本地地址
    onAddPriceChange(file, fileList) {
      this.curShowQrCode = URL.createObjectURL(file.raw);

      // this.curSendQrCode = file.raw;
    },
    // 上传前验证格式，大小
    beforeAvatarUpload(file) {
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
    }
  }
};
</script>
<style lang="less" scoped>
.add-payment {
  .addpay_card_block {
    width: 100%;
    background-color: #ffffff;
    // &.update_block {
    //   .select_item.one {

    //   }
    // }
    .select_item {
      margin-top: 16px;
      &:first-child {
        margin-top: 0;
      }
      .first {
        margin-bottom: 8px;
        font-size: 12px;

        font-weight: 500;
        color: #666666;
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
        height: 32px;
        border-radius: 6px;

        .border_input {
          padding: 0 12px;
          width: 100%;
          height: 100%;
          line-height: 32px;
          outline: none;
          border: 1px solid #f1f1f1;
          box-sizing: border-box;
          font-size: 12px;

          font-weight: 500;
          color: #999999;
          border-radius: 16px;
          &.red_border {
            border-color: #e45555;
          }
        }
        /deep/.el-select {
          width: 100%;
          .el-input {
            width: 100%;
            border-radius: 20px;
            input {
              padding-left: 12px;
              box-sizing: border-box;
              width: 100%;
              height: 32px;
              // border: none;
              outline: none;
              border: 1px solid #f1f1f1;
              font-size: 12px;

              font-weight: 500;
              color: #999999;
              border-radius: 16px;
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
        font-size: 12px;

        font-weight: 500;
        color: #999;
      }
    }
    .aabtn{
      display: flex;
      justify-content: flex-end;
    }
    .three_btn {
      margin-top: 22px;
      padding: 0 10px;
      width: 61px;
      height: 32px;
      line-height: 32px;
      border-radius: 16px;

      text-align: center;
      color: #ffffff;
      background: var( --background-primary-color);
      cursor: pointer;
    }
  }
  .avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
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
    color: #8c939d;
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
}
</style>
