<template>
  <div class="kyc-page" v-loading="isLoading">
    <div id="sumsub-websdk-container"></div>
  </div>
</template>

<script>
import snsWebSdk from "@sumsub/websdk";
// .onTestEnv()
function launchWebSdk(accessToken, applicantEmail, applicantPhone) {
  let snsWebSdkInstance = snsWebSdk
    .init(accessToken, () => getNewAccessToken())
    .withConf({
      lang: "en",
      email: applicantEmail,
      phone: applicantPhone,
      i18n: {
        document: {
          subTitles: { IDENTITY: "Upload a document that proves your identity" }
        }
      },
      onMessage: (type, payload) => {
        console.log("WebSDK onMessage", type, payload);
      },
      uiConf: {
        customCssStr:
          ":root {\n  --black: #000000;\n   --grey: #F5F5F5;\n  --grey-darker: #B2B2B2;\n  --border-color: #DBDBDB;\n}\n\np {\n  color: var(--black);\n  font-size: 16px;\n  line-height: 24px;\n}\n\nsection {\n  margin: 40px auto;\n}\n\ninput {\n  color: var(--black);\n  font-weight: 600;\n  outline: none;\n}\n\nsection.content {\n  background-color: var(--grey);\n  color: var(--black);\n  padding: 40px 40px 16px;\n  box-shadow: none;\n  border-radius: 6px;\n}\n\nbutton.submit,\nbutton.back {\n  text-transform: capitalize;\n  border-radius: 6px;\n  height: 48px;\n  padding: 0 30px;\n  font-size: 16px;\n  background-image: none !important;\n  transform: none !important;\n  box-shadow: none !important;\n  transition: all 0.2s linear;\n}\n\nbutton.submit {\n  min-width: 132px;\n  background: none;\n  background-color: var(--black);\n}\n\n.round-icon {\n  background-color: var(--black) !important;\n  background-image: none !important;\n}"
      },
      onError: error => {
        console.error("WebSDK onError", error);
      }
    })
    .withOptions({ addViewportTag: false, adaptIframeHeight: true })
    .on("stepCompleted", payload => {
      console.log("stepCompleted", payload);
    })
    .on("onApplicantLoaded", payload => {
      console.log("onApplicantLoaded", payload);
    })

    .on("onError", error => {
      console.log("onError", payload);
    })
    .onMessage((type, payload) => {
      try {
        console.log("onMessage", type, payload);
        if (type == "idCheck.onApplicantSubmitted") {
        
          noticeServe();
        }
        // if (type.toString() == "idCheck.onApplicantSubmitted") {
        //   console.log("已提交文件以供验证-toString");
        //   noticeServe();
        //   console.log("执行了noticeServe-toString方法");
        // }
      } catch (e) {}
    })
    .build();
  snsWebSdkInstance.launch("#sumsub-websdk-container");
}

async function getNewAccessToken() {
  let res = await getNewTokenFace();
  let newToken = "";

  if (res.data.data) {
    newToken = res.data.data.token;
  }

  return Promise.resolve(newToken);
}

function getNewTokenFace() {
  var sendParams = {
    status: 1,
    type: 1
  };
  return window.$Server.post("/ucenter/web/member/getFaceAuthToken", sendParams);
}
// 认证完成通知后台
function noticeServe() {
  window.$Server.post("/ucenter/web/member/updateFaceAuthStats").then(res => {
    console.log("通知后台的res", res);
  });
}

export default {
  data() {
    return {
      isLoading: true
    };
  },
  created() {
    //1.getToken
    this.getToken();
  },

  methods: {
    getToken() {
      var that = this;
      var sendParams = {
        status: 1,
        type: 2
      };
      this.isLoading = true;
      that.$Server
        .post("/ucenter/web/member/getFaceAuthToken", sendParams)
        .then(res => {
          this.isLoading = false;
          if (res.data.code == 0) {
            if (res.data.data) {
              //2.initSdk
              console.log("res.data.datares.data.data", res.data.data);
              launchWebSdk(res.data.data.token);
            }
          } else {
            that.$message.error(res.data.message);
          }
        });
    }
  }
};
</script>
<style lang="less" scope>
.kyc-page {
  min-height: 640px;
}
</style>
