<template>
  <div class="account-home-wrap">
    <div class="main-wraps">
      <el-row class="contain-wrap bgColor">
        <el-col :span="24"><div class="justTitle">{{$t('account.t1')}}</div></el-col>
        <el-col :span="24" class="justBt">
          <el-col :span="6"
            ><div>
              {{$t('account.t2')}}
              <p>{{ dataFile.realName || "--" }}</p>
            </div></el-col
          >
          <el-col :span="6"
            ><div class="justBtColor">
              UID
              <p>{{ dataFile.id }}</p>
            </div></el-col
          >
          <el-col :span="6"
            ><div>
              {{$t('account.t3')}}
              <p v-if="dataFile.emailVerify">{{ dataFile.email|filEmail }}</p>
              <p v-else>{{$t('account.t4')}}</p>
            </div></el-col
          >
          <el-col :span="4"
            ><div>
              {{$t('account.t5')}}
              <p>{{ dataFile.phone|filPhone }}</p>
            </div></el-col
          >
        </el-col>
      </el-row>
      <el-row class="contain-wrap">
        <div @click="goAq()">
          <el-col :span="10" class="justAq">
            <el-col :span="22">
              <el-col :span="12"
                ><span>{{$t('account.t6')}}</span>
                <p>{{$t('account.t7')}}</p>
              </el-col>
              <el-col :span="12"
                ><img class="justImg" src="@/assets/imgs/userinfo/icon_002.png" alt=""
              /></el-col>
            </el-col>
            <el-col :span="24"> {{$t('account.t8')}}</el-col>
          </el-col>
        </div>
        <div @click="goInf()">
          <el-col :span="10" class="justAq ml20">
            <el-col :span="22">
              <el-col :span="12"
                ><span>{{$t('account.t9')}}</span>
                <p v-if="dataFile.memberLevel == 0">{{$t('account.t10')}}：KYC0</p>
                <p v-if="dataFile.memberLevel == 1">{{$t('account.t10')}}：KYC2</p>
                <p v-if="dataFile.memberLevel == 2">{{$t('account.t10')}}：KYC3</p>
                <p v-if="dataFile.memberLevel == 3">
                  {{$t('account.t10')}}：{{$t('account.t11')}}
                </p>
              </el-col>
              <el-col :span="12"
                ><img class="justImg1" src="@/assets/imgs/userinfo/icon_001.png" alt=""
              /></el-col>
            </el-col>
            <el-col :span="24">{{$t('account.t12')}}</el-col>
          </el-col>
        </div>
        <div @click="goSetting()">
          <el-col :span="10" class="justAq mt20">
            <el-col :span="22">
              <el-col :span="12"
                ><span>{{$t('account.t13')}}</span>
                <p>{{$t('account.t14')}}</p>
              </el-col>
              <el-col :span="12"
                ><img class="justImg" src="@/assets/imgs/userinfo/icon_003.png" alt=""
              /></el-col>
            </el-col>
            <el-col :span="24">{{$t('account.t15')}}</el-col>
          </el-col>
        </div>
      </el-row>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      dataFile: [],
    };
  },
  created() {
    this.initFile();
  },

  methods: {
    goAq() {
      this.$router.push("/account/center");
    },
    goInf() {
      this.$router.push("/account/information");
    },
    goSetting() {
      this.$router.push("/account/setting");
    },
    initFile() {
      let self = this;
      self.$Server.post("/ucenter/web/member/detail").then((res) => {
        if (res.data.code == 0) {
          this.dataFile = res.data.data;
          this.$store.commit("user/setUserInfo", res.data.data);
        } else {
          self.$message.error(res.data.message);
        }
      });
    },
  },
};
</script>
<style lang="less" scope>
.account-home-wrap {
  background-color: #eef7fe;
  //background: linear-gradient(270deg, #5cfae4 0%, #4b5aff 100%);
  .bgColor {
    background-color: #fff;
  }
  .main-wraps {
    min-height: 620px;
    width: 1200px;
    margin: 20px auto;
    box-sizing: border-box;
    background: #dff0fe;
    border-radius: 9px;
    .contain-wrap {
      width: 1160px;
      margin: 20px 20px 0 20px;
      height: 174px;
      float: left;
      .justTitle {
        font-size: 24px;
        font-family: PingFangSC-Semibold, PingFang SC;
        color: #666666;
        margin: 30px 20px 20px 25px;
      }
      .justBt {
        font-size: 16px;
        margin: 12px 25px;

        color: #999999;
        p {
          margin-top: 12px;
          color: #333333;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
      }
      .justAq {
        width: 570px;
        height: 182px;
        background: #ffffff;
        border-radius: 9px;
        cursor: pointer;
        .el-col-22 {
          height: 132px;
          margin-left: 20px;
          .el-col-12 {
            span {
              font-size: 24px;
              font-family: PingFangSC-Semibold, PingFang SC;
              color: #666666;
              margin: 30px 0 18px 8px;
              display: inline-block;
            }
            p {
              font-size: 16px;
              margin-left: 8px;

              color: #999999;
            }
            .justImg {
              width: 60px;
              height: 60px;
              float: right;
              margin-top: 30px;
            }
            .justImg1 {
              width: 70px;
              height: 45px;
              float: right;
              margin-top: 30px;
            }
          }
        }
        .el-col-24 {
          height: 50px;
          background: #cfdeff;
          font-size: 16px;
          font-family: PingFangSC-Semibold, PingFang SC;
          color:var(--font-primary-color);
          line-height: 50px;
          padding-left: 30px;
          &:hover {
            text-decoration: underline;
          }
        }
      }
      .ml20 {
        margin-left: 20px;
      }
      .mt20 {
        margin-top: 20px;
      }
    }
  }
}
</style>
