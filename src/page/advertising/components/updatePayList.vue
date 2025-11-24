<template>
  <div class="update-pay-list">
    <el-dialog
      :close-on-click-modal="false"
      :title="popTitle"
      :visible.sync="isShowOptionPop"
      custom-class="option_mask_card"
      width="418px"
      center
    >
      <!-- 确认修改 -->
      <div class="addpay_card_block update_block" v-loading="isUpdata">
        <div class="select_item">
          <div class="first">{{ $t("setting.t16") }}</div>
          <div class="second">
            <!-- v-model="curEditItem.pmId" -->
            <!-- @change="selectType" -->
            <el-select v-model="curPmId" :placeholder="$t('setting.t40')">
              <el-option
                v-for="item in list"
                :key="item.pmId"
                :label="item.pmIdName"
                :value="item.pmId"
              >
              </el-option>
            </el-select>
          </div>
        </div>

        <!-- <div class="select_item">
          <div class="first">{{ $t("setting.t16") }}</div>
          <div class="second">
            <div class="border_input">{{ curEditItem.pmIdName }}</div>
          </div>
        </div> -->

        <div class="select_item">
          <div class="first">{{ $t("setting.t29") }}</div>

          <div class="second">
            <!-- <div class="border_input">{{ curEditItem.user }}</div> -->
            <input
              class="border_input"
              v-model="curEditItem.user"
              type="text"
            />
          </div>
        </div>

        <div class="select_item" v-if="curEditItem.pmId == 1">
          <div class="first">{{ $t("setting.t30") }}</div>
          <div class="second">
            <input
              class="border_input"
              v-model="curEditItem.bank"
              type="text"
            />
          </div>
        </div>

        <div class="select_item" v-if="curEditItem.pmId == 1">
          <div class="first">
            {{ $t("setting.t31") }}({{ $t("setting.t32") }})
          </div>
          <div class="second">
            <input
              class="border_input"
              v-model="curEditItem.branch"
              type="text"
            />
          </div>
        </div>

        <div class="select_item" v-if="curEditItem.pmId == 1">
          <div class="first">{{ $t("setting.t33") }}</div>
          <div class="second">
            <input
              class="border_input"
              v-model="curEditItem.account"
              type="text"
            />
          </div>
        </div>

        <div class="select_item" v-if="curEditItem.pmId == 2">
          <div class="first">{{ $t("setting.t34") }}</div>
          <div class="second">
            <input
              class="border_input"
              v-model="curEditItem.account"
              type="text"
            />
          </div>
        </div>

        <div class="select_item" v-if="curEditItem.pmId == 3">
          <div class="first">{{ $t("setting.t35") }}</div>
          <div class="second">
            <input
              class="border_input"
              v-model="curEditItem.account"
              type="text"
            />
          </div>
        </div>

        <div class="select_item" v-if="curEditItem.pmId == 4">
          <div class="first">{{ $t("setting.t36") }}</div>
          <div class="second">
            <input
              class="border_input"
              v-model="curEditItem.account"
              type="text"
            />
          </div>
        </div>
        <div class="select_item" v-if="curEditItem.pmId == 5">
          <div class="first">{{ $t("setting.t59") }}</div>
          <div class="second">
            <input
              class="border_input"
              v-model.trim="curEditItem.account"
              type="text"
            />
          </div>
        </div>
        <div class="select_item" v-if="curEditItem.pmId != 1">
          <div class="first up">
            {{ $t("setting.t37") }}({{ $t("setting.t32") }})
            <span
              v-if="curShowQrCode"
              class="del-btn iconfont icon-guanbi2fill"
              @click.stop="clearUpFile"
            >
            </span>
          </div>

          <el-upload
            ref="editupload"
            class="avatar-uploader"
            :action="upLoadAction"
            :show-file-list="false"
            :on-success="editHandleAvatarSuccess"
            :on-error="uplaodError"
            :before-upload="beforeAvatarUpload"
            :auto-upload="false"
            :on-change="onAddPriceChange"
          >
            <img v-if="curShowQrCode" :src="curShowQrCode" class="avatar" />
            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
          </el-upload>
          <div class="qr_tip">{{ $t("setting.t38") }}</div>
        </div>

        <div class="select_item">
          <div class="first">{{ $t("setting.t39") }}</div>
          <div class="second">
            <input
              class="border_input"
              v-model="curEditItem.jyPassword"
              type="password"
            />
          </div>
        </div>
        <div class="three_btn" @click.stop="confirmUpdate()">
          {{ $t("setting.t28") }}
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
    parentList: {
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
      popTitle: this.$t("setting.t45"),
      isShowOptionPop: false,
      myPayMentList: [],

      curPmId: "",
      curEditItem: {}, //当前要修改的支付方式

      // imageUrl: "", //上传图片地址
      upLoadAction: "/ucenter/web/comm/upload" //上传图片地址
    };
  },
  computed: {
    list() {
      return JSON.parse(JSON.stringify(this.parentList));
    }
  },
  watch: {
    isShowOptionPop(value) {
      if (!value) {
        this.$emit("closeUpload");
      }
    },
    // list(value) {
    //   if (value && value.length) {
    //     this.curPmId = this.list[0].pmId;
    //     this.curEditItem = this.list[0];

    //     this.curShowQrCode = this.curEditItem.qrCode
    //       ? this.curEditItem.qrCode
    //       : "";
    //   }
    // },
    curPmId(value) {
      var newItem = {};
      this.list.forEach(ele => {
        if (Number(ele.pmId) == Number(value)) {
          newItem = ele;
        }
      });
      this.curEditItem = newItem;
      this.curShowQrCode =
        this.curEditItem && this.curEditItem.qrCode
          ? this.curEditItem.qrCode
          : "";
      this.curEditItem.jyPassword = "";
    }
  },

  methods: {
    //   支付方式下拉选择
    // selectType(e) {
    //   console.log("this.curPmId", this.curPmId);
    //   console.log(" this.curShowQrCode", this.curShowQrCode);
    //   //  this.curShowQrCode = this.curEditItem.qrCode

    //   // this.$nextTick(() => {
    //   //   this.list.forEach((ele) => {
    //   //     if (Number(ele.pmId) == Number(this.curEditItem.pmId)) {
    //   //       this.curEditItem = ele;
    //   //     }
    //   //   });
    //   // });
    // },
    // 确认修改按钮
    confirmUpdate: myUtils.throttle(function() {
      this.confirmUpdateFunc();
    }),
    confirmUpdateFunc() {
      this.curEditItem.pmId = this.curPmId;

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
        this.$refs.editupload.submit();
        this.isUpdata = true;
      } else {
        console.log("11111");
        this.editPayMentFace();
      }

      // this.isShowOptionPop = false;
    },

    ShowUpdatePayList() {
      if (this.list || this.list.length) {
        // var curitem=JSON.parse(JSON.stringify(this.list[0]))
        this.curPmId = this.list[0].pmId;
        // this.curPmId = curitem.pmId;

        for (const key in this.list[0]) {
          this.curEditItem[key] = this.list[0][key];
        }

        // this.curEditItem = JSON.parse(JSON.stringify(this.list[0]));
        // this.curPmId = this.curEditItem.pmId;
        console.log("this.list", this.list);
        console.log("this.curEditItem", this.curEditItem);
        // if (Number(this.list[0].pmId == 1)) {
        //   this.curEditItem.bank = this.list[0].bank;
        //   this.curEditItem.branch = this.list[0].branch;
        // }
        // this.curEditItem.user = this.list[0].user;
        // this.curEditItem.account = this.list[0].account;

        this.curShowQrCode = this.curEditItem.qrCode
          ? this.curEditItem.qrCode
          : "";
        // this.curEditItem.qrCode = "";
      }
      this.isShowOptionPop = !this.isShowOptionPop;
    },
    //  修改-图片上传请求完成回调
    editHandleAvatarSuccess(enRes, file) {
      this.isUpdata = false;
      // 上传接口解密
      var res = myUtils.uploadFaceDecrypt(enRes);

      // 上传接口解密
      if (res.code == 0) {
        this.curEditItem.qrCode = res.data.url;
        this.editPayMentFace();
      } else {
        this.$message.error(res.message);
        this.isShowOptionPop = false;
      }

      // if (enRes.responseData && enRes.sign) {
      //   // 1.res解出aes秘钥
      //   var aesKey = Utils.JSDecryptCommon(enRes.sign);
      //   //  2.aes解出返回数据
      //   var parseData = Utils.decrypt(enRes.responseData, aesKey);
      //   parseData = JSON.parse(parseData);

      //   var res = parseData;

      //   console.log("11222------res", res);
      //   // setTimeout(() => {
      //     if (res.code == 0) {
      //       this.curEditItem.qrCode = res.data.url;
      //       this.editPayMentFace();
      //     } else {
      //       this.$message.error(res.message);
      //       this.isShowOptionPop = false;
      //     }
      //   // }, 300);
      // }

      // this.curEditItem.qrCode = URL.createObjectURL(file.raw);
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
    },
    // 修改支付方式
    editPayMentFace() {
      var that = this;
      var sendParams = {};
      for (const key in this.curEditItem) {
        sendParams[key] = this.curEditItem[key];
      }
      // sendParams.qrCode = sendParams.newQrCode;
      if (!this.curShowQrCode) {
        sendParams.qrCode = "";
      }
      //   sendParams.qrCode = this.params.qrCode;
      sendParams.jyPassword = md5(sendParams.jyPassword);

      console.log("sendParams", sendParams);
      that.$Server
        .post("/ucenter/web/pay/edit", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            that.$message.success(this.$t("setting.t54"));

            that.isShowOptionPop = false;
          } else {
            that.$message.error(res.data.message);
            if (this.curEditItem.qrCode) {
              this.curShowQrCode = this.curEditItem.qrCode;
              console.log("this.curShowQrCode", this.curShowQrCode);
            }
            // that.isShowOptionPop = false;
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    }
  }
};
</script>
<style lang="less" scoped>
.update-pay-list {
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
          border-radius: 6px;
          &.red_border {
            border-color: #e45555;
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
              border: 1px solid #f1f1f1;
              font-size: 12px;

              font-weight: 500;
              color: #999999;
              border-radius: 6px;
            }
            .el-select__caret {
              line-height: 32px;
              color: var(--font-primary-color);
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
    .three_btn {
      margin-top: 22px;
      width: 100%;
      height: 40px;
      line-height: 40px;
      text-align: center;
      color: #ffffff;
      background: var(--background-primary-color);
      border-radius: 6px;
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
