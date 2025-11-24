<template>
  <div class="security">
    <div class="pc" v-if="!$device.mobile">
      <div class="banner bm">
        <div class="maxWidth bm">
          <div class="left bm bm-ac bm-pc">
            <div class="">
              <div class="banner-title" :class="locale ? 'en-lang' : ''">
                {{ $t("security.bannerTitle") }}
              </div>
              <div class="banner-text">
                {{ $t("security.bannerText") }}
              </div>
            </div>
          </div>
          <div class="right bm bm-ver bm-pe">
            <img src="@/assets/security/banner.png" />
          </div>
        </div>
      </div>
      <div class="ptaqjz">
        <div class="maxWidth">
          <div class="ptaqjz-title">{{ $t("security.ptaqjzTitle") }}</div>
          <div class="bm bm-pj bm-wrap">
            <div class="jz-li" v-for="item in ptaqjzList" :key="item.title">
              <div class="li-img">
                <img :src="item.src" alt="" />
              </div>
              <div class="li-title">{{ item.liTile }}</div>
              <div class="li-content">
                {{ item.liContent1 }}
              </div>
              <div class="li-content">
                {{ item.liContent2 }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="jgrk">
        <div class="maxWidth">
          <div class="title">{{ $t("security.jgrk.title") }}</div>
          <div class="jgrk-text bm bm-pc bm-ac">
            {{ $t("security.jgrk.jgrkText") }}
          </div>
          <div class="jgzs bm bm-pj">
            <div class="img-li bm bm-ver">
              <div class="img-box bm bm-pc">
                <el-image
                  style="width: 100%;"
                  class="bm bm-ac"
                  :src="require('@/assets/security/zs1.png')"
                  :preview-src-list="[require('@/assets/security/zs1.png')]"
                >
                </el-image>
              </div>
              <div class="gj bm bm-pc">{{ $t("security.jgrk.mg") }}</div>
              <div class="zsContent">
                {{ $t("security.jgrk.mgzs") }}
              </div>
            </div>
            <div class="img-li bm bm-ver">
              <div class="img-box bm bm-pc">
                <el-image
                  style="width: 100%;display:flex"
                  class="bm-ac"
                  :src="require('@/assets/security/zs2.png')"
                  :preview-src-list="[require('@/assets/security/zs2.png')]"
                >
                </el-image>
              </div>
              <div class="gj bm bm-pc">{{ $t("security.jgrk.jnd") }}</div>
              <div class="zsContent">
                {{ $t("security.jgrk.jndZs") }}
              </div>
            </div>
            <div class="img-li bm bm-ver">
              <div class="img-box bm bm-pc">
                <el-image
                  style="width: 100%;"
                  :src="require('@/assets/security/zs3.png')"
                  :preview-src-list="[require('@/assets/security/zs3.png')]"
                >
                </el-image>
              </div>
              <div class="gj bm bm-pc">{{ $t("security.jgrk.oz") }}</div>
              <div class="zsContent">
                {{ $t("security.jgrk.ozzc") }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="hyzxrk">
        <div class="hyzxrk-box bm bm-ver bm-pc bm-ac">
          <div class="hyzxrk-title">{{ $t("security.hyzxrk.title") }}</div>
          <div class="hyzxrk-content">
            <el-image
              style="width: 100%;"
              :src="require('@/assets/security/zxpt.png')"
              :preview-src-list="[require('@/assets/security/zxpt.png')]"
            >
            </el-image>
            <div class="order">
              {{ $t("security.hyzxrk.order")
              }}<span style="color:#0053FF">26</span
              >{{ $t("security.hyzxrk.order2") }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="iphone">
      <div class="banner">
        <img src="@/assets/security/banner.png" />
        <div class="left">
          <div class="banner-title">{{ $t("security.bannerTitle") }}</div>
          <div class="banner-text">
            {{ $t("security.bannerText") }}
          </div>
        </div>
      </div>
      <div class="ptaqjz">
        <div class="maxWidth">
          <div class="ptaqjz-title">{{ $t("security.ptaqjzTitle") }}</div>
          <div class="bm bm-pj bm-wrap">
            <div class="jz-li" v-for="item in ptaqjzList" :key="item.title">
              <div class="li-img">
                <img :src="item.src" alt="" />
              </div>
              <div class="li-title">{{ item.liTile }}</div>
              <div class="li-content">
                {{ item.liContent1 }}
              </div>
              <div class="li-content">
                {{ item.liContent2 }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="jgrk">
        <div class="">
          <div class="title" :class="locale ? 'en-title' : ''">
            {{ $t("security.jgrk.title") }}
          </div>
          <div class="jgrk-text bm bm-pc bm-ac">
            {{ $t("security.jgrk.jgrkText") }}
          </div>
          <div class="jgzs">
            <div class="img-li bm bm-ver">
              <div class="img-box bm bm-pc">
                <el-image
                  style="width: 100%;"
                  class="bm bm-ac"
                  :src="require('@/assets/security/zs1.png')"
                  :preview-src-list="[require('@/assets/security/zs1.png')]"
                >
                </el-image>
              </div>
              <div class="gj bm bm-pc">{{ $t("security.jgrk.mg") }}</div>
              <div class="zsContent">
                {{ $t("security.jgrk.mgzs") }}
              </div>
            </div>
            <div class="img-li bm bm-ver">
              <div class="img-box bm bm-pc">
                <el-image
                  style="width: 100%;display:flex"
                  class="bm-ac"
                  :src="require('@/assets/security/zs2.png')"
                  :preview-src-list="[require('@/assets/security/zs2.png')]"
                >
                </el-image>
              </div>
              <div class="gj bm bm-pc">{{ $t("security.jgrk.jnd") }}</div>
              <div class="zsContent">
                {{ $t("security.jgrk.jndZs") }}
              </div>
            </div>
            <div class="img-li bm bm-ver">
              <div class="img-box bm bm-pc">
                <el-image
                  style="width: 100%;"
                  :src="require('@/assets/security/zs3.png')"
                  :preview-src-list="[require('@/assets/security/zs3.png')]"
                >
                </el-image>
              </div>
              <div class="gj bm bm-pc">{{ $t("security.jgrk.oz") }}</div>
              <div class="zsContent">
                {{ $t("security.jgrk.ozzc") }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="hyzxrk">
        <div class="hyzxrk-box bm bm-ver bm-pc bm-ac">
          <div class="hyzxrk-title">{{ $t("security.hyzxrk.title") }}</div>
          <div class="hyzxrk-content">
            <el-image
              style="width: 100%;"
              :src="require('@/assets/security/zxpt.png')"
              :preview-src-list="[require('@/assets/security/zxpt.png')]"
            >
            </el-image>
            <div class="order">
              {{ $t("security.hyzxrk.order")
              }}<span style="color:#0053FF">26</span
              >{{ $t("security.hyzxrk.order2") }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      ptaqjzList: [
        {
          src: require("@/assets/security/jz1.png"),
          liTile: this.$t("security.zcaq.liTile"),
          liContent1: this.$t("security.zcaq.liContent1"),
          liContent2: this.$t("security.zcaq.liContent2")
        },
        {
          src: require("@/assets/security/jz2.png"),
          liTile: this.$t("security.zcaq.liTiles"),
          liContent1: this.$t("security.zcaq.liContent1s"),
          liContent2: this.$t("security.zcaq.liContent2s")
        },
        {
          src: require("@/assets/security/jz3.png"),
          liTile: this.$t("security.zcaq.liTiles2"),
          liContent1: this.$t("security.zcaq.liContent1s2"),
          liContent2: this.$t("security.zcaq.liContent2s2")
        },
        {
          src: require("@/assets/security/jz4.png"),
          liTile: this.$t("security.zcaq.liTiles3"),
          liContent1: this.$t("security.zcaq.liContent1s3"),
          liContent2: this.$t("security.zcaq.liContent2s3")
        }
      ],
      ptaqjzList2: [
        {
          src: require("@/assets/security/jz1.png"),
          liTile: this.$t("security.zcaq.liTile"),
          liContent1: this.$t("security.zcaq.liContent1"),
          liContent2: this.$t("security.zcaq.liContent2")
        },
        {
          src: require("@/assets/security/jz2.png"),
          liTile: this.$t("security.zcaq.liTiles"),
          liContent1: this.$t("security.zcaq.liContent1s"),
          liContent2: this.$t("security.zcaq.liContent2s")
        },
        {
          src: require("@/assets/security/jz3.png"),
          liTile: this.$t("security.zcaq.liTiles2"),
          liContent1: this.$t("security.zcaq.liContent1s2"),
          liContent2: this.$t("security.zcaq.liContent2s2")
        },
        {
          src: require("@/assets/security/jz4.png"),
          liTile: this.$t("security.zcaq.liTiles3"),
          liContent1: this.$t("security.zcaq.liContent1s3"),
          liContent2: this.$t("security.zcaq.liContent2s3")
        }
      ]
    };
  },
  computed: {
    locale() {
      let lang = localStorage.getItem("language");
      if (lang == "en" || lang == "en-gb") {
        return true;
      }
      return false;
    }
  }
};
</script>

<style scoped lang="less">
.security {
  background: #fff;
}
.maxWidth {
  max-width: 1366px;
  padding: 0 20px;
  box-sizing: border-box;
  overflow: hidden;
}
.pc {
  /* padding: 15px; */
  width: 100%;
  height: 100%;
  background: #fff;
  .banner {
    background: linear-gradient(90deg, #e1e9f8 0%, #fcfdff 100%);
    height: 460px;
    .left {
      flex: 0 0 50%;
      .banner-title {
        font-size: 56px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #1c1c1e;
        line-height: 78px;
        margin-bottom: 16px;
      }
      .en-lang {
        font-size: 40px;
        line-height: 40px;
      }
      .banner-text {
        font-size: 24px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #5E697B;
        line-height: 32px;
      }
    }
    .right {
      flex: 0 0 50%;
      // background: url("~@/assets/security/banner.png") no-repeat;
      background-size: 100% 100%;
      img {
        width: 100%;
        // height: 100%;
      }
    }
  }
  .ptaqjz {
    margin: 80px 0 40px 0;
    padding: 0 0;
    .ptaqjz-title {
      font-size: 46px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #1c1c1e;
      line-height: 66px;
      margin-bottom: 60px;
    }
    .jz-li {
      // width: 600px;
      flex: 0 0 42%;
      margin-bottom: 40px;
      .li-img {
        width: 88px;
        height: 88px;
        img {
          width: 100%;
          height: 100%;
        }
      }
      .li-title {
        margin: 12px 0 8px 0;
        font-size: 24px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #1c1c1e;
        line-height: 32px;
      }
      .li-content {
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #5e697b;
        line-height: 20px;
      }
    }
  }
  .jgrk {
    background: #f9fafd;
    padding: 80px 0 80px 0;
    .title {
      font-size: 46px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #1c1c1e;
      line-height: 66px;
    }
    .jgrk-text {
      margin-top: 60px;
      font-size: 36px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #1c1c1e;
      line-height: 50px;
    }
    .jgzs {
      margin-top: 40px;
      .img-li {
        max-width: 410px;
        flex: 0 0 calc(33.33% - 73.33px);
        background: #ffffff;
        box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.08);
        border-radius: 12px;
        padding: 24px 20px;
        margin-right: 50px;
        margin-bottom: 20px;
        &:last-of-type {
          margin-right: 0;
        }
        .img-box {
          height: 490px;
          /deep/ .el-image__inner {
            height: auto;
          }
        }
        img {
          width: 100%;
        }
        .gj {
          margin-top: 20px;
          font-size: 24px;
          font-family: PingFangSC-Medium, PingFang SC;
          font-weight: 500;
          color: #1c1c1e;
          line-height: 32px;
        }
        .zsContent {
          margin-top: 12px;
          font-size: 14px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #5e697b;
          line-height: 20px;
        }
      }
    }
  }
  .hyzxrk {
    padding: 80px 0 100px 0;
    .hyzxrk-title {
      font-size: 36px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #1c1c1e;
      line-height: 50px;
      margin-bottom: 32px;
    }
    .hyzxrk-content {
      width: 660px;
      padding: 31px 20px 54px 12px;
      background: #ffffff;
      box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.08);
      border-radius: 12px;
    }
    .order {
      margin-top: 20px;
      font-size: 16px;
      padding-left: 8px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #1c1c1e;
      line-height: 22px;
    }
  }
}
.iphone {
  .banner {
    width: 100%;
    background: linear-gradient(153deg, #e1e9f8 0%, #fcfdff 100%);
    padding-bottom: 0.64rem;
    img {
      width: 100%;
      height: 100%;
    }
    .left {
      flex: 0 0 50%;
      padding: 0 0.4rem;
      .banner-title {
        margin-top: 0.64rem;
        // height: 0.88rem;
        font-size: 0.64rem;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #1c1c1e;
        line-height: 0.88rem;
      }
      .banner-text {
        margin-top: 0.4267rem;
        font-size: 0.3733rem;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #5e697b;
        line-height: 0.5333rem;
      }
    }
  }
  .ptaqjz {
    margin-top: 0.7467rem;
    padding: 0 0;
    .ptaqjz-title {
      font-size: 0.64rem;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #1c1c1e;
      line-height: 0.88rem;
      margin-bottom: 0.64rem;
    }
    .jz-li {
      // width: 600px;
      margin-bottom: 0.8533rem;
      .li-img {
        width: 1.8133rem;
        height: 1.8133rem;
        img {
          width: 100%;
          height: 100%;
        }
      }
      .li-title {
        margin: 0.32rem 0 0.4267rem 0;
        font-size: 0.4267rem;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #1c1c1e;
        line-height: 0.5867rem;
      }
      .li-content {
        font-size: 0.32rem;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #5e697b;
        line-height: 0.5333rem;
      }
    }
  }
  .jgrk {
    background: #f9fafd;
    padding: 0.7467rem 0 0 0;
    overflow: hidden;
    .title {
      width: 5.5rem;
      font-size: 0.64rem;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #1c1c1e;
      line-height: 0.88rem;
      padding: 0 0.4rem;
    }
    .en-title {
      width: 100%;
      font-size: 0.48rem;
      line-height: 0.8rem;
    }
    .jgrk-text {
      margin-top: 0.8533rem;
      font-size: 0.4rem;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #1c1c1e;
      line-height: 0.5867rem;
    }
    .jgzs {
      margin-top: 0.4267rem;
      padding: 0 0.4rem;
      .img-li {
        background: #ffffff;
        box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.08);
        border-radius: 8px;
        padding: 0.64rem 0.32rem;
        margin-bottom: 0.7467rem;
        &:last-of-type {
          margin-right: 0;
        }
        .img-box {
          /deep/ .el-image__inner {
            height: auto;
          }
        }
        img {
          width: 100%;
        }
        .gj {
          margin-top: 0.5333rem;
          font-size: 0.4267rem;
          font-family: PingFangSC-Medium, PingFang SC;
          font-weight: 500;
          color: #1c1c1e;
          line-height: 0.5867rem;
        }
        .zsContent {
          margin-top: 0.32rem;
          font-size: 0.32rem;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #5e697b;
          line-height: 0.4533rem;
        }
      }
    }
  }
  .hyzxrk {
    padding: 0.7467rem 0.4rem 0 0.4rem;
    .hyzxrk-title {
      margin-bottom: 0.4267rem;
      font-size: 0.4267rem;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #1c1c1e;
      line-height: 0.5867rem;
    }
    .hyzxrk-content {
      padding: 0.64rem 0.32rem;
      background: #ffffff;
      box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.08);
      border-radius: 8px;
    }
    .order {
      font-size: 0.3733rem;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #1c1c1e;
      margin-top: 0.5333rem;
      line-height: 0.5333rem;
    }
  }
}
</style>
