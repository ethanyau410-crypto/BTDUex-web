<template>
  <div class="setting_page">
    <vue-element-loading
      :active="this.$store.state.user.vueElementLoading"
      spinner="bar-fade-scale"
      color="#07F0FF"
      size="64"
      :is-full-screen="true"
    />
    <div class="setting_container">
      <div class="top_block">
        <div class="first_row">
          <div class="left">
            <div class="col one">
              <!-- :style="{backgroundImage:'url('+userInfo.avatar+')'}" -->
              <div class="icon">
                <img v-if="userInfo.avatar" :src="userInfo.avatar" alt="" />
                <div
                  v-if="!userInfo.avatar && userInfo.nickname"
                  class="img_icon"
                >
                  {{ userInfo.nickname.slice(0, 1) }}
                </div>
                <div class="dian"></div>
              </div>

              <div class="right_box">
                <div class="tit">{{ userInfo.username }}</div>
                <div class="desc">
                  <div class="business_box" v-if="userInfo.memberLevel == 3">
                    <img src="@/assets/imgs/currency/business.png" alt="" />
                    <!-- <span v-if="userInfo.memberLevel != 3">{{$t('setting.t1')}}</span> -->
                    <span>{{ $t("setting.t2") }}</span>
                  </div>
                  {{ $t("setting.t3") }}：{{ userInfo.registrationTime }}
                </div>
              </div>
            </div>
          </div>
          <!-- <div class="right" v-if="userInfo.publishAdvertise == 0"> -->
          <div
            class="right"
            v-if="userInfo.memberLevel != 3"
            @click.stop="toApplybusiness()"
          >
            {{ $t("setting.t4") }}
          </div>
          <!-- <div class="right" v-if="userInfo.publishAdvertise == 1">
            解除广告权限
          </div> -->
        </div>
        <div class="second_row">
          <div class="li">
            <div class="value">
              {{ merInfo.txNumber }}
              <!-- (<span class="green">5146</span> | -->
              <!-- <span class="red">3025</span>) -->
            </div>
            <div class="name">{{ $t("setting.t5") }}</div>
          </div>

          <!-- <div class="li">
            <div class="value">
              8723(<span class="green">5146</span> |
              <span class="red">3025</span>)
            </div>
            <div class="name">30日总成单</div>
          </div> -->

          <div class="li">
            <div class="value">{{ merInfo.turnoverRate }}</div>
            <div class="name">{{ $t("setting.t6") }}</div>
          </div>

          <div class="li">
            <div class="value">{{ merInfo.peopleNumber }}</div>
            <div class="name">{{ $t("setting.t7") }}</div>
          </div>

          <div class="li">
            <div class="value">
              {{ merInfo.responseTime }}
              <!-- <span class="green">5'14</span> / -->
              <!-- <span class="red">3'25</span> -->
            </div>
            <div class="name">{{ $t("setting.t8") }}</div>
          </div>
        </div>
        <div class="three_row">
          <div class="li">
            {{ $t("setting.t9") }}
            <img
              v-if="merInfo.emailVerify != 1"
              src="@/assets/imgs/currency/5.png"
              alt=""
            />
            <img
              v-if="merInfo.emailVerify == 1"
              src="@/assets/imgs/currency/6.png"
              alt=""
            />
          </div>

          <div class="li">
            {{ $t("setting.t10") }}
            <img
              v-if="merInfo.phoneVerify != 1"
              src="@/assets/imgs/currency/5.png"
              alt=""
            />
            <img
              v-if="merInfo.phoneVerify == 1"
              src="@/assets/imgs/currency/6.png"
              alt=""
            />
          </div>

          <div class="li">
            {{ $t("setting.t11") }}
            <img
              v-if="merInfo.kyc2Verify != 1"
              src="@/assets/imgs/currency/5.png"
              alt=""
            />
            <img
              v-if="merInfo.kyc2Verify == 1"
              src="@/assets/imgs/currency/6.png"
              alt=""
            />
          </div>

          <div class="li">
            {{ $t("setting.t12") }}
            <img
              v-if="merInfo.kyc3Verify != 1"
              src="@/assets/imgs/currency/5.png"
              alt=""
            />
            <img
              v-if="merInfo.kyc3Verify == 1"
              src="@/assets/imgs/currency/6.png"
              alt=""
            />
          </div>
        </div>
        <!-- <div class="business_tip" v-if="isBusiness">
          已成为认证商户 <span>352</span>天
          ,商户信誉积分
          <span>99</span> 分,被投诉<span>10</span>次
        </div> -->
      </div>

<!--      <div class="bottom_block">-->
<!--        <div class="bottom_header">-->
<!--          <div class="left">-->
<!--            <div class="tit">{{ $t("setting.t13") }}</div>-->
<!--            <div class="desc">-->
<!--              {{ $t("setting.t14") }}-->
<!--            </div>-->
<!--          </div>-->
<!--          <div class="right" @click.stop="addPayMent()">-->
<!--            {{ $t("setting.t15") }}-->
<!--          </div>-->
<!--        </div>-->
<!--        <div class="list_container">-->
<!--          <div class="tit_row">-->
<!--            <div class="col one">{{ $t("setting.t16") }}</div>-->
<!--            <div class="col two">{{ $t("setting.t17") }}</div>-->
<!--            <div class="col three">{{ $t("setting.t18") }}</div>-->
<!--            <div class="col foure">{{ $t("setting.t19") }}</div>-->
<!--            <div class="col five">{{ $t("setting.t20") }}</div>-->
<!--            <div class="col six">{{ $t("setting.t21") }}</div>-->
<!--          </div>-->
<!--          <div class="list" v-if="myPayMentList.length">-->
<!--            <div class="li" v-for="(item, index) in myPayMentList" :key="index">-->
<!--              <div class="col one">-->
<!--                {{ item.pmIdName }}-->
<!--              </div>-->

<!--              <div class="col two">-->
<!--                {{ item.account }}-->
<!--              </div>-->

<!--              <div class="col three">-->
<!--                {{ item.user }}-->
<!--              </div>-->
<!--              &lt;!&ndash; 类型 &ndash;&gt;-->
<!--              <div class="col foure" v-if="item.pmId == 1">-->
<!--                {{ item.bank }}-->
<!--              </div>-->
<!--              <div class="col foure" v-if="item.pmId != 1">-->
<!--                {{ item.pmIdName }}-->
<!--              </div>-->
<!--              <div class="col five" v-if="item.pmId == 1">-->
<!--                {{ item.branch }}-->
<!--              </div>-->
<!--              <div class="col five" v-if="item.pmId != 1"></div>-->

<!--              <div class="col six">-->
<!--                <div class="li_btn" @click.stop="showDeletePop(item.id)">-->
<!--                  {{ $t("setting.t22") }}-->
<!--                </div>-->
<!--                <div class="li_btn" @click.stop="showUpdatePop(item)">-->
<!--                  {{ $t("setting.t23") }}-->
<!--                </div>-->
<!--                <el-switch-->
<!--                  class="swicth-style"-->
<!--                  :value="item.status == 1 ? true : false"-->
<!--                  @change="changePayMentStatus(item)"-->
<!--                  active-color="#3967f1"-->
<!--                  inactive-color="#cccccc"-->
<!--                >-->
<!--                </el-switch>-->
<!--              </div>-->
<!--            </div>-->
<!--          </div>-->
<!--          <div class="no_list_box" v-if="!myPayMentList.length">-->
<!--            <img src="@/assets/imgs/currency/no_list.png" alt="" />-->
<!--            <div class="tip_text">{{ $t("setting.t24") }}</div>-->
<!--            <div class="tip_btn" @click.stop="addPayMent()">-->
<!--              {{ $t("setting.t25") }}-->
<!--            </div>-->
<!--          </div>-->
<!--        </div>-->
<!--      </div>-->

      <!-- 屏蔽名单 -->
      <!-- <div class="shield_block" v-if="isBusiness">
        <div class="bottom_header">
          <div class="left">
            <div class="tit">屏蔽名单</div>
            <div class="desc">
              被屏蔽用户将无法与您进行交易
            </div>
          </div>
        </div>
        <div class="list_container">
          <div class="list" v-if="1 == 1">
            <div class="li" v-for="(item, index) in 4" :key="index">
              <div class="col one">
                <div class="user_icon"></div>
                JianShighfgd
              </div>

              <div class="col two">
                于2017-12-23 09:35:24屏蔽
              </div>

              <div class="col three">
                取消屏蔽
              </div>
            </div>
          </div>
          <div class="no_list_box" v-if="1 == 2">
            <img src="" alt="" />
            <div class="tip_text">您暂时没有添加任何收款方式</div>
            <div class="tip_btn" @click.stop="addPayMent()">
              点击添加收款方式
            </div>
          </div>
        </div>
      </div> -->
    </div>
    <!-- <check-pay-pass ref="checkPayPass" @checkPassDone="CheckPayPassFace" /> -->

    <!-- 订单确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="popTitle"
      :visible.sync="isShowOptionPop"
      custom-class="option_mask_card"
      width="480px"
      center
    >
      <!-- 确认删除 -->
      <div class="userinfo_card_block" v-if="curPopType == 1">
        <div class="first_row">{{ $t("setting.t26") }}</div>

        <div class="second_row">
          {{ $t("setting.t27") }}
        </div>
        <div class="w100">
          <div class="three_btn" @click.stop="confirmDel()">
            {{ $t("setting.t28") }}
          </div>
        </div>

      </div>
      <!-- 确认修改 -->
      <div
        class="addpay_card_block update_block"
        v-if="curPopType == 2"
        v-loading="isUpdata"
      >
        <div class="select_item">
          <div class="first">{{ $t("setting.t16") }}</div>
          <div class="second">
            <div class="border_input">{{ curEditItem.pmIdName }}</div>
          </div>
        </div>

        <div class="select_item">
          <div class="first">{{ $t("setting.t29") }}</div>
          <div class="second">
            <input
              class="border_input"
              v-model="curEditItem.user"
              maxlength="30"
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
        <div class="w100">
           <div class="three_btn" @click.stop="confirmUpdate()">
          {{ $t("setting.t28") }}
        </div>
        </div>

      </div>
      <!-- 确认添加 -->
      <div
        class="addpay_card_block"
        v-if="curPopType == 3"
        v-loading="isUpdata"
      >
        <div class="select_item">
          <div class="first">{{ $t("setting.t16") }}</div>
          <div class="second">
            <div class="tag-sele">
              <div
                  v-for="item in allPayMentList"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                  :class="[item.id == params.pmId ? 'active tags' : 'tags']"
                  @click="params.pmId = item.id"
                >
                {{item.name}}
            </div>
            </div>

            <!-- <el-select v-model="params.pmId" :placeholder="$t('setting.t40')">
              <el-option
                v-for="item in allPayMentList"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              >
              </el-option>
            </el-select> -->
          </div>
        </div>

        <div class="select_item">
          <div class="first">{{ $t("setting.t29") }}</div>
          <div class="second">
            <input
              class="border_input"
              :class="{ red_border: !params.user && startCheck }"
              v-model.trim="params.user"
              maxlength="30"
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
        <div class="w100">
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
import VueElementLoading from "vue-element-loading";

// import { uploadUrl } from "@/urlConfig.js";
export default {
  components: {
    VueElementLoading
    // checkPayPass: () => {
    //   return import("@/components/checkPayPass/index.vue");
    // }
  },
  data() {
    return {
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
  methods: {
    toApplybusiness() {
      this.$router.push({ path: "/applybusiness" });
    },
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
    // 确认删除按钮
    confirmDel: myUtils.throttle(function() {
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
    confirmUpdate: myUtils.throttle(function() {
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

    // toCheckPayPass() {
    //   if (!this.userInfo.jyPassword || this.userInfo.jyPassword != "1") {
    //     this.$message.error(this.$t("ofclient.t61"));
    //     return;
    //   }

    //   this.$refs.checkPayPass.showPops("del");
    // },

    // CheckPayPassFace(pass, type) {
    //   var that=this
    //   console.log("pass", pass);
    //   console.log("type", type);

    //   that.$Server
    //     .post('/api/update/jyPassword1', {
    //       password: pass
    //     })
    //     .then(res => {
    //       if (res.data.code == 0) {
    //         var resData = res && res.data && res.data.data ? res.data.data : [];

    //         console.log("resData", resData);
    //         if (resData) {
    //           that.addPayMent();
    //         }
    //       } else {
    //         that.$message.error('');
    //       }
    //     })
    //     .catch(err => {
    //       // that.$message.error(that.$t("http.t1"));
    //     });
    // },

    //添加支付方式-按钮
    addPayMent() {
      if (!this.userInfo.jyPassword || this.userInfo.jyPassword != "1") {
        this.$message.error(this.$t("ofclient.t61"));
        return;
      }

      this.popTitle = this.$t("setting.t50");
      this.isShowOptionPop = true;
      this.curPopType = 3;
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
    }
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

    // this.upLoadAction = uploadUrl + "comm/upload";
    this.upLoadAction = "/ucenter/web/comm/upload";

    this.getMerchantInfo();

    this.getUserMember();

    this.getMyPayMentList();

    this.getAllPayMentList();
  }
};
</script>
<style lang="less" scoped>
.setting_page {
  .setting_container {
    margin: 0 auto;
    width: 1200px;
    padding: 40px 0 76px;
    box-sizing: border-box;
    .top_block {
      padding:0 16px;
      margin-bottom: 20px;
      padding-top: 30px;
      box-sizing: border-box;
      width: 100%;
      // height: 244px;
      background: #ffffff;
      border-radius: 9px;
      overflow: hidden;
      .first_row {
        padding: 0 24px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .left {
          .one {
            display: flex;
            align-items: center;
            .icon {
              position: relative;
              margin: 0 10px 0 0px;

              img {
                width: 46px;
                height: 46px;
                border-radius: 50%;
              }
              .img_icon {
                width: 46px;
                height: 46px;
                line-height: 46px;
                text-align: center;
                color: #fff;
                background-color:var(--font-primary-color);
                border-radius: 50%;
              }
              .dian {
                position: absolute;
                bottom: 0;
                right: 0;
                width: 8px;
                height: 8px;
                background: #56db93;
                border: 1px solid #ffffff;
                border-radius: 50%;
              }
            }
            .right_box {
              .tit {
                margin-bottom: 10px;
                font-size: 16px;

                font-weight: 500;
                color:var(--font-primary-color);
                line-height: 16px;
              }
              .desc {
                font-size: 12px;

                font-weight: 500;
                color: #999999;
                line-height: 14px;
                display: flex;
                align-items: center;
                .business_box {
                  margin-right: 16px;
                  display: flex;
                  align-items: center;
                  font-size: 14px;

                  font-weight: 500;
                  color: #f19d30;
                  line-height: 14px;
                  img {
                    margin-right: 8px;
                    width: 18px;
                    height: 18px;
                  }
                }
              }
            }
          }
        }
        .right {
          width: 122px;
          height: 34px;
          line-height: 34px;
          text-align: center;
          background: var( --background-primary-color);
          border-radius: 6px;
          font-size: 14px;

          font-weight: 500;
          color: #ffffff;
          cursor: pointer;
        }
      }
      .second_row {
        padding: 0 24px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .li {
          margin-top: 36px;
          .value {
            font-size: 14px;

            font-weight: 500;
            color: #333333;
            line-height: 14px;
            .green {
              color: #00c27a;
            }
            .red {
              color: #e45555;
            }
          }
          .name {
            margin-top: 12px;
            font-size: 14px;

            font-weight: 500;
            color: #999999;
            line-height: 14px;
          }
        }
      }
      .three_row {
        padding: 0 164px 42px 24px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .li {
          margin-top: 36px;
          display: flex;
          align-items: center;
          font-size: 14px;

          font-weight: 500;
          color: #666666;
          line-height: 14px;
          img {
            margin-left: 8px;
            width: 20px;
            height: 20px;
          }
        }
      }
      .business_tip {
        padding: 0 24px;
        box-sizing: border-box;
        width: 100%;
        height: 46px;
        line-height: 46px;
        background: #fff7ec;
        font-size: 14px;

        font-weight: 500;
        color: #666666;
        span {
          font-size: 14px;

          font-weight: 500;
          color:var(--font-primary-color);
        }
      }
    }
    .bottom_block {
      width: 100%;
      // height: 412px;
      padding-bottom: 77px;
      box-sizing: border-box;
      background: #ffffff;
      border-radius: 9px;
      .bottom_header {
        display: flex;
        justify-content: space-between;
        padding: 30px 24px 16px;
        box-sizing: border-box;
        border-bottom: 1px solid #e0e0e0;
        .left {
          .tit {
            margin-bottom: 8px;
            font-size: 16px;

            font-weight: 500;
            color: #333333;
          }
          .desc {
            font-size: 14px;

            font-weight: 500;
            color: #999999;
            line-height: 14px;
          }
        }
        .right {
          font-size: 14px;

          font-weight: 500;
          color:var(--font-primary-color);
          cursor: pointer;
        }
      }
      .list_container {
        margin-top: 20px;
        padding: 0 24px;
        box-sizing: border-box;
        width: 100%;

        .tit_row {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          .col {
            font-size: 14px;

            font-weight: 500;
            color: #999999;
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
              width: 234px;
            }
            &.six {
              flex: 1;
            }
          }
        }
        .list {
          width: 100%;
          .li {
            height: 54px;
            line-height: 54px;
            background: #ffffff;
            display: flex;
            align-items: center;
            border-bottom: 1px solid #e0e0e0;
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
              width: 234px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
            .six {
              flex: 1;
            }

            .one {
              font-size: 14px;

              font-weight: 500;
              color: #333333;
            }
            .two {
              font-size: 14px;

              font-weight: 500;
              color: #666666;
            }
            .three {
              font-size: 14px;

              font-weight: 500;
              color: #666666;
            }
            .foure {
              font-size: 14px;

              font-weight: 500;
              color: #333333;
            }
            .five {
              font-size: 14px;

              font-weight: 500;
              color: #666666;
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
            color: #999999;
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
    .shield_block {
      margin-top: 20px;
      width: 100%;
      padding-bottom: 77px;
      box-sizing: border-box;
      background: #ffffff;
      border-radius: 9px;
      .bottom_header {
        display: flex;
        justify-content: space-between;
        padding: 30px 24px 16px;
        box-sizing: border-box;
        border-bottom: 1px solid #e0e0e0;
        .left {
          .tit {
            margin-bottom: 8px;
            font-size: 16px;

            font-weight: 500;
            color: #333333;
          }
          .desc {
            font-size: 14px;

            font-weight: 500;
            color: #999999;
            line-height: 14px;
          }
        }
      }
      .list_container {
        margin-top: 20px;
        padding: 0 24px;
        box-sizing: border-box;
        width: 100%;

        .list {
          width: 100%;
          .li {
            height: 54px;
            background: #ffffff;
            display: flex;
            align-items: center;
            border-bottom: 1px solid #e0e0e0;
            box-sizing: border-box;
            .one {
              width: 187px;
            }
            .two {
              width: 283px;
            }
            .three {
              flex: 1;
              text-align: right;
              font-size: 14px;

              font-weight: 500;
              color:var(--font-primary-color);
            }

            .one {
              display: flex;
              align-items: center;
              font-size: 14px;

              font-weight: 500;
              color: #333333;
              .user_icon {
                margin-right: 20px;
                width: 34px;
                height: 34px;
                border-radius: 50%;
                background-color:var(--font-primary-color);
              }
            }
            .two {
              font-size: 14px;

              font-weight: 500;
              color: #666666;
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
            color: #999999;
          }
          .tip_btn {
            font-size: 14px;

            font-weight: 500;
            color:var(--font-primary-color);
          }
        }
      }
    }
  }
  .option_mask_card {
    // border-radius: 12px;

    .el-dialog__header {
      text-align: left;
      border-bottom: 1px solid rgba(0,0,0,0.06);
      height: 24px;
      line-height: 24px;
      padding-top: 16px;
      padding-bottom: 16px;
      .el-dialog__title {
        font-size: 16px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 400;
        color: rgba(0,0,0,0.85);
        // color: #333333;
      }
      .el-dialog__headerbtn {
        .el-dialog__close {
          color: #b2c9db;
        }
      }
    }
    .el-dialog__body {
      padding-top: 14px;
      padding-bottom: 10px!important;
      padding-left: 0;
      padding-right: 0;

      // 内容区
      .userinfo_card_block {
        width: 100%;
        background-color: #ffffff;
        .first_row {
          padding: 0 24px;
          margin-top: 10px;
          font-size: 14px;
          font-family: PingFangSC-Semibold, PingFang SC;
          font-weight: 400;
          // color: #666666;
          color: rgba(0,0,0,0.85);
        }
        .second_row {
          margin: 8px 0 24px;
          padding: 0 24px;
          font-size: 14px;
          font-family: PingFangSC-Semibold, PingFang SC;
          font-weight: 400;
          // color: #999;
          color: rgba(0,0,0,0.45);
        }
        .w100 {
          width: 100%;
          display: flex;
          justify-content: flex-end;
          border-top: 1px solid rgba(0,0,0,0.06);
          padding-top: 9px;
          padding-right: 24px;
          box-sizing: border-box;
          margin-top: 28px;
        }
        .three_btn {
          width: 61px;
          height: 32px;
          line-height: 32px;
          background: var(--background-primary-color);
          text-align: center;
          border-radius: 16px;
          color: #fff;
          // width: 100%;
          // height: 40px;
          // box-sizing: border-box;
          // line-height: 40px;
          // text-align: center;
          // color: #ffffff;
          // background: var( --background-primary-color);
          // border-radius: 6px;
          cursor: pointer;
        }
      }
      .addpay_card_block {
        width: 100%;
        background-color: #ffffff;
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

            color: rgba(0,0,0,0.45);
            // color: #666666;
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
                background-color: rgba(0,0,0,0.04);
                color: rgba(0,0,0,0.85);
                height: 22px;
                padding: 5px 16px;
                border-radius: 16px;
                line-height: 22px;
              }
              .active {
              background-color: #222533;
              color: #fff
            }

            }

            .border_input {
              padding: 0 12px;
              width: 100%;
              // height: 100%;
              height: 40px;
              line-height: 40px;
              outline: none;
              // border: 1px solid #f1f1f1;
              border: 1px solid rgba(0,0,0,0.15);
              box-sizing: border-box;
              font-size: 12px;

              font-weight: 500;
              color: #999999;
              border-radius: 20px;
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
            color: rgba(0,0,0,0.85);
            line-height: 17px;
          }
        }
        .w100 {
          width: 100%;
          display: flex;
          justify-content: flex-end;
          border-top: 1px solid rgba(0,0,0,0.06);
          padding-top: 9px;
          padding-right: 24px;
          box-sizing: border-box;
          margin-top: 28px;
        }
        .three_btn {
          width: 61px;
          height: 32px;
          line-height: 32px;
          background: var(--background-primary-color);
          text-align: center;
          border-radius: 16px;
          color: #fff;
          // margin-top: 22px;
          // width: 100%;
          // height: 40px;
          // line-height: 40px;
          // text-align: center;
          // color: #ffffff;
          // background: var( --background-primary-color);
          // border-radius: 6px;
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
  }
}
</style>
