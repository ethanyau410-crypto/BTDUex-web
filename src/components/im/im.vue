<template>
  <div class="im-page">
    <div class="imchart-page">
      <div class="chart-content">
        <!-- im已登录 -->
        <!-- <div id="im-panel-around" style="height: 100%" v-show="showChartPanel"> -->
        <div id="im-panel-around">
          <!-- 1.标题栏  -->

          <!-- my聊天对象 -->
          <div class="chart-header" v-if="showHeader && orderData.otherSide">
            <!-- <div class="chart-icon" v-if="!leftIcon">
              {{ orderData.otherSide.slice(0, 1) }}
            </div> -->
            <!-- <img class="chart-icon" v-if="leftIcon" :src="leftIcon" alt="" /> -->
            <div class="chart-tit-text">
              <div class="chart-tit">{{ orderData.otherSide }}</div>
              <!-- <div class="chart-name">阿大撒</div> -->
            </div>
            <!-- 2.socket连接状态 -->
            <!-- <div
              id="im-panel-userlist-bottom"
              class="im-panel-userlist-bottom_warn"
            >
              <p class="fl">
                {{ $t("imchart.t5") }}：
                <span id="im-panel-userlist-bottom-imnetworkstatusicon"></span>
                <span
                  id="im-panel-userlist-bottom-imnetworkstatusdesc"
                  v-text="gImSocketStatus ? $t('imchart.t1') : $t('imchart.t2')"
                ></span>
              </p> -->
            </div>
          </div>
          <!-- mysocket连接状态 -->
          <!-- <div class="chart-socket-status" v-show="!showChartPanel"> -->
          <!-- <div class="chart-socket-status" v-show="showReloadPage"> -->
          <div class="chart-socket-status" v-show="!gImSocketStatus">
            {{ $t("imchart.t3") }}
            <span
              style="color:var(--font-primary-color); cursor: pointer"
              @click.stop="reload()"
              >{{ $t("imchart.t4") }}</span
            >
          </div>

          <!-- my中间聊天内容显示区 -->
          <!-- <el-scrollbar style="height:744px" ref="msgScrollBox"> -->
          <div
            id="new_message"
            class="chart-list"
            :class="{
              tabheight: !showHeader && gImSocketStatus,
              mintabheight: !showHeader && !gImSocketStatus,
              minheight: showHeader && !gImSocketStatus
            }"
          >
            <!-- && item.msgType == 0 && !item.imgUrl -->
            <div
              class="li"
              :class="item.uid == curUserUid ? 'right' : ''"
              v-for="(item, index) in imChartList"
              :key="index"
            >
              <!-- 靠左 -->
              <div
                class="left-pop"
                v-if="item.uid != curUserUid && item.uid != '0'"
              >
                <!-- 头像 -->
                <div class="user-icon" v-if="!leftIcon && orderData.otherSide">
                  {{ orderData.otherSide.slice(0, 1) }}
                </div>
                <img class="user-icon" v-if="leftIcon" :src="leftIcon" alt="" />

                <!-- 文字消息 -->
                <div
                  class="chart-text"
                  v-if="item.msgType != 1 && item.msgType != 2"
                >
                  <div class="text">
                    {{ item.text }}
                  </div>

                  <div class="time-row">{{ item.date | formatDate }}</div>
                </div>

                <!-- 语音消息 -->
                <div class="chart-text" v-if="item.msgType == 2">
                  <div
                    class="text sound"
                    @click.stop="toPlay(item.playUrl, index)"
                  >
                    <img
                      v-if="playIndex != index"
                      style="margin-top:2px;width: 16px; height: 16px; cursor: pointer"
                      src="@/assets/imgs/left-audio3.png"
                      alt=""
                    />
                    <img
                      v-if="playIndex == index && curPlayImg == 3"
                      style="margin-top:2px;width: 16px; height: 16px; cursor: pointer"
                      src="@/assets/imgs/left-audio3.png"
                      alt=""
                    />
                    <img
                      v-if="playIndex == index && curPlayImg == 2"
                      style="margin-top:2px;width: 16px; height: 16px; cursor: pointer"
                      src="@/assets/imgs/left-audio2.png"
                      alt=""
                    />
                    <img
                      v-if="playIndex == index && curPlayImg == 1"
                      style="margin-top:2px;width: 16px; height: 16px; cursor: pointer"
                      src="@/assets/imgs/left-audio1.png"
                      alt=""
                    />
                    {{ item.duration }} ″
                  </div>

                  <div class="time-row">{{ item.date | formatDate }}</div>
                </div>

                <!-- 图片消息 -->
                <div class="chart-text nobg" v-if="item.msgType == 1">
                  <el-image
                    class="msg-img"
                    :src="item.imgUrl"
                    alt=""
                    :preview-src-list="msgPhotos"
                  />
                  <div class="time-row">{{ item.date | formatDate }}</div>
                </div>
              </div>
              <!-- 靠右 -->
              <div class="right-pop" v-if="item.uid == curUserUid">
                <!-- 文本消息 -->
                <div
                  class="chart-text"
                  v-if="item.msgType != 1 && item.msgType != 2"
                >
                  <div class="text">
                    {{ item.text }}
                  </div>

                  <div class="time-row">{{ item.date | formatDate }}</div>
                </div>
                <!-- 语音消息 -->
                <div class="chart-text" v-if="item.msgType == 2">
                  <div
                    class="text sound"
                    @click.stop="toPlay(item.playUrl, index)"
                  >
                    {{ item.duration }} ″
                    <img
                      v-if="playIndex != index"
                      style="margin-top:2px;width: 16px; height: 16px; cursor: pointer"
                      src="@/assets/imgs/right-audio3.png"
                      alt=""
                    />
                    <img
                      v-if="playIndex == index && curPlayImg == 3"
                      style="margin-top:2px;width: 16px; height: 16px; cursor: pointer"
                      src="@/assets/imgs/right-audio3.png"
                      alt=""
                    />
                    <img
                      v-if="playIndex == index && curPlayImg == 2"
                      style="margin-top:2px;width: 16px; height: 16px; cursor: pointer"
                      src="@/assets/imgs/right-audio2.png"
                      alt=""
                    />
                    <img
                      v-if="playIndex == index && curPlayImg == 1"
                      style="margin-top:2px;width: 16px; height: 16px; cursor: pointer"
                      src="@/assets/imgs/right-audio1.png"
                      alt=""
                    />
                  </div>

                  <div class="time-row">{{ item.date | formatDate }}</div>
                </div>
                <!-- 图片消息 -->
                <div class="chart-text nobg" v-if="item.msgType == 1">
                  <el-image
                    class="msg-img"
                    :src="item.imgUrl"
                    alt=""
                    :preview-src-list="msgPhotos"
                  />
                  <div class="time-row">{{ item.date | formatDate }}</div>
                </div>
                <!-- 头像 -->
                <img
                  class="user-icon"
                  v-if="gloablUserInfo && gloablUserInfo.avatar"
                  :src="gloablUserInfo.avatar"
                  alt=""
                />
                <div
                  class="user-icon"
                  v-if="
                    gloablUserInfo &&
                      !gloablUserInfo.avatar &&
                      (gloablUserInfo.nickname || gloablUserInfo.username)
                  "
                >
                  {{
                    gloablUserInfo.nickname.slice(0, 1) ||
                      gloablUserInfo.username.slice(0, 1)
                  }}
                </div>

                <div class="user-icon" v-if="!gloablUserInfo">
                  {{ item.name.slice(0, 1) }}
                </div>
              </div>

              <!-- 居中--服务端聊天记录里的---系统消息 -->
              <div
                class="tip-text"
                v-if="
                  item.uid == '0' &&
                    item.msgType != 0 &&
                    item.msgType != 1 &&
                    item.text
                "
              >
                {{ item.date | formatDate }} {{ item.text | filText }}
              </div>
            </div>
          </div>
          <!-- </el-scrollbar> -->
        </div>
        <!-- 聊天输入框 -->
        <div class="chart-input-box">
          <div class="left-input">
            <!-- 聊天消息文本输入框 -->
            <!-- @keydown="inputMessage" -->

            <input
              type="text"
              id="im-panel-inputcontent"
              class="ember-text-area js-message-content"
              maxlength="270"
              autocomplete="off"
              v-model.trim="curSendMsg"
              @keyup="inputMessage"
              :placeholder="$t('imchart.t6')"
            />
            <!-- 聊天消息输入框下方的发送按钮功能区 -->
            <div
              class="bottom-bar js-drag-handle ui-draggable-handle"
              style="height: 50px"
              @click.stop="clickSend()"
            >
              <!-- "发送"按钮功能 -->
              <div class="send">
                <a id="im-panel-sendbutton">{{ $t("imchart.t7") }}</a>

                <!-- 快捷消息下拉小箭头 -->
                <!-- <span id="im-panel-main-chatcontentpane-shortwordsbtn">
                  <i class="icon-expand-more"></i>
                </span> -->

                <!-- 快快捷消息菜单项 -->
                <!-- <div
                  id="im-panel-main-chatcontentpane-shortwords"
                  class="send-pop kchat-pop"
                  style="display: none"
                  tabindex="-1"
                >
                  <ul>
                    <li id="im-panel-main-chatcontentpane-shortwords-1">
                      快捷回复：“正在处理紧急事情”
                    </li>
                    <li id="im-panel-main-chatcontentpane-shortwords-2">
                      快捷回复：“有事先离开一会儿”
                    </li>
                  </ul>
                </div> -->
              </div>
            </div>
          </div>
          <!-- 上传图片--------------- -->

          <upload
            :orderData="orderData"
            upMode="url"
            :uploadParams="uploadParams"
            @onbefore="upLoadBefore()"
            @onsuccess="upLoadSuccess"
          />

          <!-- 上传图片---end------------ -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import upload from "@/components/im/upload.vue";
export default {
  props: {
    leftIcon: {
      type: String,
      default: ""
    },
    showHeader: {
      type: Boolean,
      default: true
    },
    orderData: {
      type: Object,
      default: () => {
        return {};
      }
    }
  },
  components: {
    upload
  },
  filters: {
    // 格式化时间戳
    formatDate: value => {
      if (value) {
        var date = new Date(Number(value)); //时间戳为10位需*1000，时间戳为13位的话不需乘1000
        var Y = date.getFullYear() + "-";
        var M =
          (date.getMonth() + 1 < 10
            ? "0" + (date.getMonth() + 1)
            : date.getMonth() + 1) + "-";
        var D =
          (date.getDate() < 10 ? "0" + date.getDate() : date.getDate()) + " ";
        var h =
          (date.getHours() < 10 ? "0" + date.getHours() : date.getHours()) +
          ":";
        var m =
          (date.getMinutes() < 10
            ? "0" + date.getMinutes()
            : date.getMinutes()) + ":";
        var s =
          date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
        // return Y + M + D + h + m + s;
        return M + D + h + m + s;
      } else {
        return "";
      }
    },
    filText(value) {
      if (value) {
        if (typeof value == "string") {
          try {
            var obj = JSON.parse(value);
            //服务端聊天记录-订单消息返回json格式

            return obj.message;
          } catch (e) {
            //socket推送返回订单信息字符串格式
            return value;
          }
        } else {
          return value;
        }
      }
    }
  },
  data() {
    return {
      curUserUid: "", //当前im uid
      audioPlayer: "",
      playIndex: -1,
      curPlayImg: 3, //当前语音图片
      imgIndextimer: null,
      uploadParams: {}, //上传地址,参数
      showReloadPage: false,
      // im连接成功后显示聊天面板
      showChartPanel: false,
      curSendMsg: "", //发送输入框文本
      imChartList: [],
      msgPhotos: [],
      queryOrderId: 0 //要查找的订单号,显示对应聊天记录
    };
  },

  created() {
    let curImINfo = localStorage.getItem("userim") || JSON.stringify({});
    curImINfo = JSON.parse(curImINfo);
    // console.log(
    //   "user_uid111------------------------------",
    //   curImINfo.user_uid
    // );
    this.curUserUid = curImINfo.user_uid.toString();

    // 重新连接，未发送的草噶
    var willSendMsg = localStorage.getItem("tempsendMsg") || "";
    if (willSendMsg) {
      this.curSendMsg = willSendMsg;
      this.$store.commit("user/saveCurMsg", this.curSendMsg);
      localStorage.removeItem("tempsendMsg");
    }

    this.init();
  },
  mounted() {
    // setTimeout(() => {
    //   console.log("this.orderData.merchantId", this.orderData.merchantId);
    // }, 2000);
    if (this.$store.state.user.imSocketStatus) {
      var currentStatusOBJ = $("#im-panel-userlist-bottom");
      var destOBJ = $("#im-panel-userlist-bottom-imnetworkstatusdesc");
      currentStatusOBJ.removeClass("im-panel-userlist-bottom_warn");
      currentStatusOBJ.addClass("im-panel-userlist-bottom_ok");
      currentStatusOBJ.attr("title", "网络连接：[连接正常]");
      // destOBJ.text("通信正常");
    } else {
      var currentStatusOBJ = $("#im-panel-userlist-bottom");
      var destOBJ = $("#im-panel-userlist-bottom-imnetworkstatusdesc");
      currentStatusOBJ.removeClass("im-panel-userlist-bottom_ok");
      currentStatusOBJ.addClass("im-panel-userlist-bottom_warn");
      currentStatusOBJ.attr("title", "网络连接：[已断开]");
      // destOBJ.text("连接已断开");
    }
  },

  computed: {
    // 是否播放
    isPlay() {
      return !!this.audioPlayer;
    },
    theCurMsg() {
      return this.$store.state.user.curMsg;
    },
    // 标题网络状态标示---
    gImSocketStatus() {
      return this.$store.state.user.imSocketStatus;
    },
    gMsgList() {
      return this.$store.state.user.msgList;
    }
  },
  watch: {
    isPlay(value) {
      if (value) {
        this.startTimer();
      } else {
        this.endTimer();
      }
    },
    theCurMsg(value) {
      if (!value) {
        this.curSendMsg = "";
      }
    },
    gImSocketStatus(value) {
      if (!value) {
        this.showReloadPage = true;
      } else {
        this.showReloadPage = false;
      }
    },
    gMsgList(value) {
      console.log("vuex消息更新了", value);
      var curOrder = this.queryOrderId;
      console.log("当前curOrder", curOrder);
      var list = [];
      for (const key in value) {
        if (Number(key) == Number(curOrder)) {
          list = value[key];
        }
      }
      // value.forEach(ele => {
      //   if (ele[curOrder]) {
      //     console.log("ele[curOrder]", ele[curOrder]);
      //     list = ele[curOrder];
      //   }
      // });\
      console.log("list", list);

      // var list = value;
      this.fitMsgList(list);
      this.msgScrollToBottom();
    }
  },
  methods: {
    startTimer() {
      console.log("isplay true");
      if (this.imgIndextimer) {
        clearInterval(this.imgIndextimer);
        this.imgIndextimer = null;
      }
      this.imgIndextimer = setInterval(() => {
        if (this.curPlayImg == 3) {
          this.curPlayImg = 0;
        }
        this.curPlayImg++;
      }, 500);
    },
    endTimer() {
      console.log("isplay false");
      console.log("this.imgIndextimer", this.imgIndextimer);
      if (this.imgIndextimer) {
        clearInterval(this.imgIndextimer);
        this.imgIndextimer = null;
        this.playIndex = -1;
      }
      console.log(" this.imgIndextimer", this.imgIndextimer);
    },

    //判断是否为json字符串
    isJSON(str) {
      // if (typeof str == 'string') {
      try {
        JSON.parse(str);
        return true;
      } catch (e) {
        return false;
      }
      // }
      // console.log('It is not a string!')
    },

    //遍历生成图片url
    fitMsgList(list) {
      var curList = list;
      var tempPhotos = [];
      // 是否是该订单商户
      let isOrderMerchant =
        Number(this.orderData.merchantId) == Number(this.gloablUserInfo.id)
          ? true
          : false;

      // 是否是申诉方
      let isAppeal =
        Number(this.orderData.appealUid) == Number(this.gloablUserInfo.id)
          ? true
          : false;

      curList.forEach((ele, index) => {
        // ele.isOrderMerchant = isOrderMerchant;
        // console.log("this.orderData", ele.text);
        console.log("ele", ele);
        //判断是否为json字符串
        if (typeof ele.text == "string" && this.isJSON(ele.text)) {
          //  let isJsonStr= this.isJSON(ele.text);
          let tempText = JSON.parse(ele.text);

          //未付款状态- 卖端
          // if (
          //   tempText.state &&
          //   this.orderData.type &&
          //   tempText.state == "orderNew"
          // ) {
          //   tempText.message = "您已成功下单，请等待买方付款！";

          //   ele.text = JSON.stringify(tempText);
          // }

          //未付款状态- 买端
          if (
            tempText.state &&
            !this.orderData.type &&
            tempText.state == "orderNew"
          ) {
            if (isOrderMerchant) {
              tempText.message = this.$t("imchart.t8");
            } else {
              tempText.message = this.$t("imchart.t9");
            }

            ele.text = JSON.stringify(tempText);
          }
          //未付款状态- 卖端
          if (
            tempText.state &&
            this.orderData.type &&
            tempText.state == "orderNew"
          ) {
            if (isOrderMerchant) {
              tempText.message = this.$t("imchart.t10");
            } else {
              tempText.message = this.$t("imchart.t11");
            }

            ele.text = JSON.stringify(tempText);
          }

          //延迟支付状态- 买端
          if (
            tempText.state &&
            !this.orderData.type &&
            tempText.state == "delayedPay"
          ) {
            tempText.message = this.$t("imchart.t21");

            ele.text = JSON.stringify(tempText);
          }

          //延迟支付状态- 卖端
          if (
            tempText.state &&
            this.orderData.type &&
            tempText.state == "delayedPay"
          ) {
            tempText.message = this.$t("imchart.t22");

            ele.text = JSON.stringify(tempText);
          }

          //已确认付款状态- 卖端
          if (
            tempText.state &&
            this.orderData.type &&
            tempText.state == "orderPay"
          ) {
            tempText.message = this.$t("imchart.t12");

            ele.text = JSON.stringify(tempText);
          }

          //已确认付款状态- 买端
          if (
            tempText.state &&
            !this.orderData.type &&
            tempText.state == "orderPay"
          ) {
            tempText.message = this.$t("imchart.t13");

            ele.text = JSON.stringify(tempText);
          }

          //发起申诉状态- 用户发起
          if (
            tempText.state &&
            tempText.state == "userAppeal" &&
            isOrderMerchant
          ) {
            tempText.message = this.$t("imchart.t14");

            ele.text = JSON.stringify(tempText);
          }

          //发起申诉状态- 用户发起
          if (
            tempText.state &&
            tempText.state == "userAppeal" &&
            !isOrderMerchant
          ) {
            tempText.message = this.$t("imchart.t15");

            ele.text = JSON.stringify(tempText);
          }

          //发起申诉状态- 商户发起
          if (
            tempText.state &&
            tempText.state == "merchantAppeal" &&
            isOrderMerchant
          ) {
            tempText.message = this.$t("imchart.t15");

            ele.text = JSON.stringify(tempText);
          }

          //发起申诉状态- 商户发起
          if (
            tempText.state &&
            tempText.state == "merchantAppeal" &&
            !isOrderMerchant
          ) {
            tempText.message = this.$t("imchart.t14");

            ele.text = JSON.stringify(tempText);
          }

          //取消申诉状态- 用户发起
          if (
            tempText.state &&
            tempText.state == "userCancelAppeal" &&
            isOrderMerchant
          ) {
            tempText.message = this.$t("imchart.t16");

            ele.text = JSON.stringify(tempText);
          }

          //取消申诉状态- 用户发起
          if (
            tempText.state &&
            tempText.state == "userCancelAppeal" &&
            !isOrderMerchant
          ) {
            tempText.message = this.$t("imchart.t17");

            ele.text = JSON.stringify(tempText);
          }

          //取消申诉状态- 商户发起
          if (
            tempText.state &&
            tempText.state == "merchantCancelAppeal" &&
            isOrderMerchant
          ) {
            tempText.message = this.$t("imchart.t17");

            ele.text = JSON.stringify(tempText);
          }

          //取消申诉状态- 商户发起
          if (
            tempText.state &&
            tempText.state == "merchantCancelAppeal" &&
            !isOrderMerchant
          ) {
            tempText.message = this.$t("imchart.t16");

            ele.text = JSON.stringify(tempText);
          }

          //已完成状态- 卖端
          if (
            tempText.state &&
            this.orderData.type &&
            tempText.state == "orderFinish"
          ) {
            tempText.message = this.$t("imchart.t18");

            ele.text = JSON.stringify(tempText);
          }

          //已完成状态- 买端
          if (
            tempText.state &&
            !this.orderData.type &&
            tempText.state == "orderFinish"
          ) {
            tempText.message = this.$t("imchart.t19");

            ele.text = JSON.stringify(tempText);
          }

          //取消状态- 买/卖端
          if (
            (tempText.state && tempText.state == "memberCancel") ||
            (tempText.state && tempText.state == "merchantCancel") ||
            (tempText.state && tempText.state == "systemCancel")
          ) {
            tempText.message = this.$t("imchart.t20");

            ele.text = JSON.stringify(tempText);
          }

          //后台判定申诉结果-完成/取消订单状态-
          if (tempText.state && tempText.state == "OrderAppealCarryOut") {
            //订单已完成
            // tempText.message = this.$t("imchart.t19");
            // ele.text = JSON.stringify(tempText);
          }
          //后台判定申诉结果-取消订单状态-
          if (tempText.state && tempText.state == "OrderAppealCancel") {
            //订单已取消
            tempText.message = this.$t("imchart.t20");

            ele.text = JSON.stringify(tempText);
          }
        }

        var localImUrls = localStorage.getItem("imUrl");
        localImUrls = localImUrls ? JSON.parse(localImUrls) : {};

        //  图片/语音下载基地址
        let downUrl = localImUrls.http
          ? localImUrls.http + "/BinaryDownloader"
          : "";

        //图片1,
        if (ele.msgType == 1) {
          // ele.imgUrl =
          //   RBChatConfig.BBONERAY_DOWNLOAD_CONTROLLER_URL_ROOT +
          //   "?action=image_d" +
          //   // 要下载图片的本地用户uid（非必须参数）
          //   "&user_uid=" +
          //   IMSDK.getLoginInfo().loginUserId +
          //   "&file_name=" +
          //   ele.text +
          //   "&need_dump=0";
          ele.imgUrl =
            downUrl +
            "?action=image_d" +
            // 要下载图片的本地用户uid（非必须参数）
            "&user_uid=" +
            IMSDK.getLoginInfo().loginUserId +
            "&file_name=" +
            ele.text +
            "&need_dump=0";

          tempPhotos.push(ele.imgUrl);
        }
        // 语音2
        if (ele.msgType == 2) {
          // ele.playUrl =
          //   RBChatConfig.BBONERAY_DOWNLOAD_CONTROLLER_URL_ROOT +
          //   "?action=voice_mp3_d" +
          //   // 要下载文件的本地用户uid（非必须参数）
          //   "&user_uid=" +
          //   IMSDK.getLoginInfo().loginUserId +
          //   "&file_name=" +
          //   ele.text +
          //   "&need_dump=0";
          ele.playUrl =
            downUrl +
            "?action=voice_mp3_d" +
            // 要下载文件的本地用户uid（非必须参数）
            "&user_uid=" +
            IMSDK.getLoginInfo().loginUserId +
            "&file_name=" +
            ele.text +
            "&need_dump=0";

          var duration = 0;

          if (ele.text && ele.text.indexOf("_") != -1) {
            var durationInMillsecond = ele.text.substring(
              0,
              ele.text.indexOf("_")
            );

            if (durationInMillsecond) {
              // 返回的时长需要转换成秒（而非毫秒）
              duration = parseInt(durationInMillsecond / 1000);
              ele.duration = duration;
            }
          }
        }
      });
      this.msgPhotos = tempPhotos;

      this.imChartList = curList;
      console.log("this.imChartList", this.imChartList);
    },
    //-------------im----start----------------
    upLoadBefore() {
      console.log("上传前");
    },
    upLoadSuccess(url) {
      console.log("上传成功", url);
      RBChatChattingContentPaneUI.doSendImageMessage4IM(url);
    },
    // 播放语音
    toPlay(url, index) {
      console.log("播放的语音", url);

      // 正在播放,则停止
      if (this.audioPlayer) {
        this.audioPlayer.pause();
        // url相同 return 不同播放新url
        if (this.audioPlayer.src == url) {
          this.audioPlayer = "";
          return;
        }
      }
      this.playIndex = this.playIndex == index ? -1 : index;
      if (this.playIndex == -1) return;

      this.curPlayImg = 1;
      this.audioPlayer = new Audio();
      this.audioPlayer.src = url;

      this.audioPlayer.play();
      this.audioPlayer.onended = () => {
        console.log("播放完毕");
        this.audioPlayer = "";
      };
    },
    reload() {
      // 重新连接，如果有草稿
      if (this.curSendMsg) {
        localStorage.setItem("tempsendMsg", this.curSendMsg);
      }
      this.$router.go(0);
    },
    // 消息框滚动到底部
    msgScrollToBottom() {
      this.$nextTick(() => {
        // this.$refs.msgScrollBox.wrap.scrollTop = this.$refs.msgScrollBox.wrap.scrollHeight;
        var container = this.$el.querySelector("#new_message");
        container.scrollTop = container.scrollHeight + 3000;
      });
    },
    // 连接群聊
    init() {
      //1.查询订单群组id,没有则新建群组
      //2.拿到群组id,查找群组聊天记录

      console.log("im-init当前订单号", this.orderData.orderSn);
      this.queryOrderId = this.orderData.orderSn;

      // 查找订单群组
      this.queryChartTeam(this.orderData.orderSn);

      var upParams = {
        url: RBChatConfig.WEB_FILE_UPLOAD_CONTROLLER_URL_ROOT,
        action: 0,
        user_uid: IMSDK.getLoginInfo().loginUserId
      };
      var localImgSendUrls = localStorage.getItem("imUrl");
      localImgSendUrls = localImgSendUrls ? JSON.parse(localImgSendUrls) : {};
      if (localImgSendUrls.http) {
        upParams.url = localImgSendUrls.http + "/FileUploader4Web";
      }

      console.log("上传参数", upParams);
      this.uploadParams = upParams;
    },
    // 消息输入框keydown事件
    inputMessage(event) {
      this.$store.commit("user/saveCurMsg", this.curSendMsg);
      // localStorage.setItem("sendMsg", this.curSendMsg);
      // Auto-focus the current input when a key is typed
      if (!(event.ctrlKey || event.metaKey || event.altKey)) {
        if (!IMSDK.isLogined()) {
          //that.$inputMessage.focus();
          RBChatUtils.setTextFocus(that.$inputMessage);
        }
      }
      // When the client hits ENTER on their keyboard
      if (event.which === 13 && this.curSendMsg) {
        event.preventDefault();

        // 超过48不能聊天
        if (this.orderData && !this.orderData.canChat) {
          this.$message.error(this.$t("imchart.t23"));
          return;
        }

        if (!this.gImSocketStatus) {
          this.$message.error(this.$t("imchart.t3") + this.$t("imchart.t4"));
          return;
        }
        RBChatChattingContentPaneUI.doSendTextMessage4IM();
        this.curSendMsg = "";
      }
    },

    // 点击发送事件
    clickSend() {
      console.log("this.orderData ", this.orderData);
      // 超过48不能聊天
      if (this.orderData && !this.orderData.canChat) {
        this.$message.error(this.$t("imchart.t23"));
        return;
      }

      // console.log('gloablUserInfo',this.gloablUserInfo.avatar)
      //连接断开，可能是被移动端挤下来，

      if (!this.gImSocketStatus) {
        this.$message.error(this.$t("imchart.t3") + this.$t("imchart.t4"));

        return;
      }
      if (this.curSendMsg) {
        RBChatChattingContentPaneUI.doSendTextMessage4IM();
        this.curSendMsg = "";
      }
    },

    // 查询订单群组，不存在则创建
    queryChartTeam(id) {
      var that = this;
      var myuserInfo = localStorage.getItem("userInfo");
      myuserInfo = JSON.parse(myuserInfo);
      var sendData = {
        processorId: MyProcessorConst.PROCESSOR_GROUP_CHAT,
        jobDispatchId: "25",
        actionId: "8",
        newData: {
          gid: id,
          my_user_id: myuserInfo.id
        }
      };
      sendData.newData = JSON.stringify(sendData.newData);
      sendData = JSON.stringify(sendData);
      console.log("sendData", sendData);
      console.log(
        "window.$urlConfig.imUrl",
        window.$urlConfig.imUrl + "rest_post"
      );

      $.ajax({
        type: "POST",
        url: window.$urlConfig.imUrl + "rest_post",
        data: sendData,
        contentType: "application/json; charset=utf-8",
        success: function(json) {
          var isSuccess = json.success;
          console.log("11111-json.returnValue", json.returnValue);
          var returnValueJSONString = JSON.parse(json.returnValue);

          console.log("查询群组接口json", json);
          console.log("已找到订单群组id", returnValueJSONString);

          //isSuccess=true 查询操作成功
          if (isSuccess) {
            // 查询操作成功-有该群组数据成
            if (returnValueJSONString) {
              localStorage.setItem(
                "orderChartData",
                JSON.stringify(returnValueJSONString)
              );

              console.log(
                "returnValueJSONString.g_id",
                returnValueJSONString.g_id
              );
              var gid = returnValueJSONString.g_id;

              // 拿到群id，显示聊天界面（即打开聊天界面）

              //正式版开启-------------------

              RBChatGroupsUI.selectedGroup(gid); //选中当前群组//查找本地聊天记录/服务端聊天记录
              RBChatChattingContentPaneUI.showRightChatContent(); //显示当前群组聊天
              // RBChatChattingContentPaneUI.scrollToBottom4IM();//滚到底部
              //正式版开启--------end-----------
            }
            // 查询操作成功-无该群组数据成
            else {
              console.log("订单群组不存在");

              // 创群
              that.oldCreateChartTeam(id, that);
              // that.createChartTeam(id);
            }
          } else {
            console.log("查询群组失败");
          }
        },
        error: function() {
          console.log("im查询订单群组接口失败");
        },
        dataType: "json"
      });
    },

    //建群源代码
    oldCreateChartTeam(gid) {
      var that = this;
      // var localUser = LocalUserInfo.getObj();
      var localUser = localStorage.getItem("userim");
      localUser = JSON.parse(localUser);

      RBChatRestHelper.submitCreateGroupToServer(
        localUser.user_uid,
        that.orderData.hisId + "@BTDUex.com",
        gid,
        // 成功后的回调
        function(returnValue) {
          if (returnValue) {
            // 返回值“0”表示服务端虽成功处理完成接口请求，但建群是失败的！(详见"【接口1016-24-7】"文档)
            if ("0" == returnValue) {
              // RBChatDialogHelper.showAlertDialog_WARN(
              //   "失败提示",
              //   "建群失败，请稍后再试！"
              // );
              console.log("建群失败，请稍后再试！");
              return;
            }
            // 建群成功
            else {
              // 建成功时，服务端返回的是封装了新群基本信息的GroupEntity对象，
              // GroupEntity对象详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/GroupEntity.html
              var newGroup = JSON.parse(returnValue);
              console.log("建群成功", newGroup);
              if (newGroup) {
                // 先关闭成员选择对话框
                // RBChatDialogHelper.closeDialog(dialogId);
                // 显示一个toast提示
                // RBChatToastHelper.showToast_OK("建群成功了！", null);

                // 新群组基本信息对象放入本地群组列表缓存中
                GroupsProvider.putGroup(0, newGroup);
                // 在群组列表中的UI中显示出该新建的群组item
                RBChatGroupsUI.add(newGroup, true);
                // 往聊天界面中显示一条被"我"邀请入群成功的系统通知给"自已"看（此通知并非服务器发出，而是本地准备好的，仅用UI显示）
                // 格式  members=[{user_ui:111,nickname:'asd'},]
                // GChatDataHelper.addSystenInfo_inviteMembersSucessForLocalUser(
                //   members,
                //   newGroup.g_id,
                //   newGroup.g_name
                // );

                // 进入刚建好的这个群组聊天界面
                // RBChatAlarmsUI.selectedItem(
                //   AlarmMessageType.groupChatMessage,
                //   newGroup.g_id
                // );

                localStorage.setItem(
                  "orderChartData",
                  JSON.stringify(returnValue)
                );
                // var gid = returnValue.g_id;
                var gid = newGroup.g_id;

                console.log("创建成功的gid", gid);
                // 创建群组后，重新查询该群组聊天记录
                that.init();

                // 拿到群id，显示聊天界面（即打开聊天界面）
                //------------------------------正式版开启-----------------------------------------------------------------------------------------------
                // RBChatGroupsUI.selectedGroup(gid);
                // RBChatChattingContentPaneUI.showRightChatContent();
                // RBChatChattingContentPaneUI.scrollToBottom4IM();
                //-----------------正式版开启------------end-----------------------------------------------------------------------------------
              } else {
                RBChatUtils.logToConsole_WARN(
                  "[submitCreateGroupAsyncTask] 建群请求完成，但 newGroup 是空！(" +
                    newGroup +
                    ")"
                );
              }
            }
          } else {
            RBChatUtils.logToConsole_WARN(
              "[submitCreateGroupAsyncTask] 建群请求完成，但服务端返回值是空！(" +
                returnValue +
                ")"
            );
          }
        },
        // 失败后的回调
        function(errorThrownStr) {
          console.log("建群失败");
          // RBChatDialogHelper.showAlertDialog_WARN(
          //   "创建失败",
          //   "创建群组失败了，可能是网络故障，请稍后再试！"
          // );
        }
      );
    },
    emojiClick() {
      var emojiPopObj = $("#im-panel-main-chat-textarea_emojipopup");
      var emojiOpenBtnObj = $("#im-panel-main-chat-textarea_emojiopenbtn");
      console.log("11111111111111111emojiOpenBtnObj", emojiOpenBtnObj);
      // 点情表情打开按钮则打开表情择面板

      emojiOpenBtnObj.click(function() {
        emojiPopObj.toggle();
      });
    }

    //-------------im----end-------------------
  }
};
</script>
<style lang="less" scoped>
#im-panel-userlist-bottom-imnetworkstatusicon {
  height: 8px;
  width: 8px;
  display: inline-block;
  border-radius: 100%;
  margin-right: 2px;
  background-color: #91e43c;
  border: 1px solid #75c920;
}

#im-panel-userlist-bottom-imnetworkstatusicon.light {
  height: 8px;
  width: 8px;
  display: inline-block;
  border-radius: 100%;
  margin-right: 2px;
  background-color: #e4bd3c;
  border: 1px solid #94bd3c;
}
.im-panel-userlist-bottom_warn #im-panel-userlist-bottom-imnetworkstatusicon {
  height: 8px;
  width: 8px;
  display: inline-block;
  border-radius: 100%;
  margin-right: 2px;
  background-color: #ff8c6f;
  border: 1px solid #f26c4f;
}

.im-panel-userlist-bottom_ok #im-panel-userlist-bottom-imnetworkstatusdesc {
  color: #55a900;
}
.im-panel-userlist-bottom_warn #im-panel-userlist-bottom-imnetworkstatusdesc {
  color: #f26c4f;
}
.im-page{
  height: 100%;
  position: relative;
}
.imchart-page {
  .chart-content {
    display: flex;
    flex-direction: column;
    height: 100%;
    .chart-header {
      padding: 20px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      /* background: linear-gradient(270deg, #e8f8fa 0%, #dff0fe 100%); */
      box-shadow: 0px 2px 4px 0px rgba(31, 123, 199, 0.26);
      border-radius: 9px 9px 0px 0px;
      height: 64px;
      justify-content: center;
      .chart-icon {
        margin-right: 20px;
        width: 44px;
        height: 44px;
        text-align: center;
        line-height: 44px;
        color: #fff;
        // font-size: 14px;
        border-radius: 50%;
        /* background-color: #8998c5; */
      }
      .chart-tit-text {
        .chart-tit {
          font-size: 20px;
          font-weight: 400;
          color: rgba(0,0,0,0.85);
          line-height: 28px;
        }
        .chart-name {
          font-size: 14px;

          font-weight: 500;
          color: #666666;
        }
      }
      #im-panel-userlist-bottom {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: flex-end;
      }
    }
    .chart-socket-status {
      width: 100%;
      text-align: center;
      height: 50px;
      line-height: 50px;
      font-size: 14px;

      font-weight: 500;
      color: #999999;
      border-bottom: 2px solid #dff0fe;
    }



    .chart-list {
      // margin: 4px 0 4px;
      padding: 0 20px;
      box-sizing: border-box;
      overflow-y: scroll;
      height: 744px;
      //商户也高度
      &.tabheight {
        height: 636px;
      }
      &.mintabheight {
        height: 576px;
      }
      &.minheight {
        height: 686px;
      }
      // height: 80%;
      // background-color: #f00;
      .ul {
        width: 100%;
        height: 100%;
        box-sizing: border-box;
      }

      // flex: 1;
      // height: 0;
      width: 100%;

      box-sizing: border-box;
      .li {
        margin: 10px auto;
        display: flex;
        &.right {
          justify-content: flex-end;
        }
      }
      .right-pop,
      .left-pop {
        display: flex;

        .chart-text {
          // display: flex;
          // flex-direction: column;
          // padding: 10px;
          // box-sizing: border-box;
          // .text {
          display: flex;
          align-items: center;
          flex-direction: column;
          .text {
            padding: 8px 10px;
            box-sizing: border-box;
            // display: flex;
            // align-items: center;
            // flex-direction: column;
            max-width: 322px;
            // height: 50px;
            line-height: 20px;
            border-radius: 10px;
            font-size: 12px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            word-wrap: break-word;
          }
          .sound {
            cursor: pointer;
            user-select: none;
          }
          .time-row {
            margin: 6px 0 20px;
            font-size: 12px;
            color: #999;
            //   // background-color: #fff;
          }
        }
      }
      .left-pop {
        .user-icon {
          margin-right: 10px;
          text-align: center;
          line-height: 34px;
          color: #fff;
          font-size: 14px;
          width: 34px;
          height: 34px;
          border-radius: 17px;
          background-color: #8998c5;
        }
        .chart-text {
          align-items: flex-start;
          .text {
            color: #666666;
            background-color: #edf7ff;
          }
          &.nobg {
            background-color: #fff;
            .msg-img {
              max-width: 100px;
              height: auto;
            }
          }
        }
      }
      .right-pop {
        .user-icon {
          margin-left: 10px;
          text-align: center;
          line-height: 34px;
          color: #fff;
          font-size: 14px;
          width: 34px;
          height: 34px;
          border-radius: 17px;

          background-color: #5dcfba;
        }
        .chart-text {
          align-items: flex-end;
          .text {
            color: #fff;
            background-color: #5dcfba;
          }
          &.nobg {
            background-color: #fff;
            .msg-img {
              max-width: 100px;
              height: auto;
            }
          }
        }
      }
      .tip-text {
        padding: 10px 0px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        color: #999999;
        font-size: 12px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
      }
    }
    .el-scrollbar__wrap {
      overflow-x: hidden;
    }
    // 网络状态图标
    .fl {
      color: #999999;
      font-size: 14px;
    }

    //----------------end-------------

    // display: flex;
    // flex-direction: column;
    #im-panel-loginbox,
    #im-panel-around {
      height: 100%;
    }
    #im-panel-around {
      display: flex;
      flex-direction: column;
      // position: relative;
      // top: 0;
      // left: 0;
      // background-color: #f0adaa;
      #im-panel-userlist-bottom {
        height: 50px;
      }
      .kchat-im-panel-body {
        // width: 200px;
        width: 100%;
        .kchat-im-panel-main {
          flex: 1;
          .top-bar {
            margin-top: 10px;
          }
        }
      }
    }
    .tit {
      height: 40px;
      line-height: 40px;
    }

    .fix-full-height {
      height: 100%;
    }

    .kchat-pop.db {
      display: block;
    }
    a.f-list-toggle-label:focus {
      outline: none;
    }
  }

  #im-panel-around {
    width: 100% !important;
  }

  #im-panel-main-chatcontentpane-toplevel {
    // height: 100%;
    // height: 750px;
    border-right: none !important;
    flex: 1;
    position: relative;
    top: 0;
    left: 0;
  }
  // #im-panel-main-chatcontentpane-wrap {
  // height: 400px !important;
  // }
}
.chart-input-box {
  position: absolute;
  bottom: 0;
  left: 0;
  margin: 0 auto;
  width: 100%;
  height: 82px;
  padding: 0 16px;
  background: #FFFFFF;
  box-shadow: 0px 4px 32px 4px rgba(0,0,0,0.03), 0px 1px 20px 0px rgba(0,0,0,0.05);
  display: flex;
  align-items: center;
  box-sizing: border-box;

  .left-input {
    flex: 1;
    display: flex;
    align-items: center;
    height: 48px;
    border-bottom: 1px solid #f1f1f1;
    #im-panel-inputcontent {
      padding: 0 10px;
      flex: 1;
      height: 100%;
      font-size: 14px;
      color: #666;
      outline: none;
      border: none;
      box-sizing: border-box;
      border-radius: 5px;
      border-radius: 0;
      border-right: none;
      padding-left: 0;
      &::placeholder{
        font-size: 14px;
        font-family: DIN-Regular, DIN;
        font-weight: 400;
        color: rgba(0,0,0,0.25);
        line-height: 17px;
      }
    }
    .bottom-bar {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 96px;
      height: 32px !important;
      background: #14B298;
      border-radius: 16px;
      font-weight: 500;
      font-size: 14px;
      font-weight: 400;
      color: #FFFFFF;
      cursor: pointer;
      box-sizing: border-box;
      border: 0;
    }
  }
  .right-upload {
    margin-left: 6px;
    margin-bottom: 4px;
    width: 32px;
    height: 32px;
  }
}
</style>
