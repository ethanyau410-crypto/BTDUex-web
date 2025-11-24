<template>
  <div class="apikey-home-wrap">
    <div class="main-wrap maxWidth sides">
      <!-- api管理 -->
      <user-detail />
      <el-row class="contain-aq">
        <el-col :span="24" class="apikey-wrap">
          <div class="apikey-intro">
            <p>{{ $t('apiKey.intro.t1') }}</p>
            <p>{{ $t('apiKey.intro.t2') }}</p>
            <p>{{ $t('apiKey.intro.t3') }}</p>
          </div>
        </el-col>

      </el-row>
      <el-row class="contain-aq">
        <el-col :span="24" class="contain-aq-title list-head">
          <el-col :span="14">{{ $t('apiKey.我的密钥') }}</el-col>
          <el-col :span="10" align="right" class="right-btn-box">
            <el-button type="primary" @click="creatApi">{{ $t('apiKey.创建新Api') }}</el-button>
            <el-button type="info" plain @click="delDialog({},1)">{{ $t('apiKey.删除全部') }}</el-button>
          </el-col>
        </el-col>
        <el-col :span="24" class="contain-aq-con">
          <vue-element-loading
            :active="listLoading"
            spinner="bar-fade-scale"
            color="#07F0FF"
            size="64"
            style="z-index: 1;"
          />
          <div class="api-list" v-if="apiKeyList.length">
            <div class="api-list-view" v-for="item in apiKeyList" :key="item.id+item.updateTime">
              <div class="view-left">
                <div class="view-name">
                  {{item.rd}}
                </div>
                <div class="view-key" @click="copy(item.apikey)">
                  <i class="BTDUex-icon BTDUex-icon-copy">API KEY：{{item.apikey}} </i>
                </div>
                <div class="view-key">
                  SECRET Key：{{item.secretkey}}
                </div>
              </div>
              <div class="view-right">
                <el-button type="text" @click="openDetail(item)">{{ $t('apiKey.编辑权限') }}</el-button>
                <el-button type="text" @click="delDialog(item,0)">{{ $t('apiKey.删除') }}</el-button>
              </div>
            </div>
          </div>
          <div style=" text-align: center; width: 100%;"  v-else>
            <el-empty :image-size="100" :description="$t('future.暂无数据')" ></el-empty>
          </div>
        </el-col>

      </el-row>
    </div>
    <el-dialog :close-on-click-modal="false" :title="$t('apiKey.创建新Api')" :visible.sync="dialogFormVisible" width="440px" class="create-box" :amodal-append-to-body="false">
      <div class="tips">{{ $t('apiKey.请输入一个名字') }}</div>
      <el-form :model="form" ref="form">
        <el-form-item label="" prop="name" :rules="[{ required: true, message: $t('apiKey.请输入') }]" :show-message="false" style="margin-bottom: 10px;">
          <el-input v-model="form.name" :placeholder="$t('apiKey.请输入')"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('apiKey.取消') }}</el-button>
        <el-button type="primary" @click="submitFormVerify('form',1)" v-if="form.name">{{ $t('apiKey.下一步') }}</el-button>
        <el-button type="primary" disabled v-else>{{ $t('apiKey.下一步') }}</el-button>
      </div>

    </el-dialog>
    <el-dialog :close-on-click-modal="false" :title="$t('apiKey.安全验证')" :visible.sync="isShowVerify" width="1440px">
      <el-form :model="verifyForm" ref="verifyForm" >
        <el-form-item :label="$t('apiKey.请输入邮箱验证码')" prop="emailCode" :rules="[{ required: true, message: $t('apiKey.请输入') }]" :show-message="false" style="margin-bottom: 10px;">
          <el-input v-model="verifyForm.emailCode" :placeholder="$t('apiKey.请输入')"></el-input>
          <div class="all_btn" :disabled="smsEmailBtnDisabled">
          <el-button
            v-if="!smsEmailBtnDisabled"
            @click.stop="getEmailCode()"
            >{{ $t("forgetpaypass.t8") }}</el-button
          >
          <span v-else class="green sms-code-resend"
            >{{ $t("forgetpaypass.t3") }}({{ codeEmailSeconds }})
          </span>
        </div>
        </el-form-item>
        <div class="tips">{{ $t('apiKey.验证码',{email:userInfo.email}) }}</div>
        <el-form-item :label="$t('apiKey.请输入谷歌验证码')" prop="googleCode" :rules="[{ required: true, message: $t('apiKey.请输入') }]" :show-message="false">
          <el-input v-model="verifyForm.googleCode" :placeholder="$t('apiKey.请输入')"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="isShowVerify = false">{{ $t('apiKey.取消') }}</el-button>
        <el-button type="primary" @click="submitForm('verifyForm')" v-if="verifyForm.googleCode&&verifyForm.emailCode&&!emailSendLoading">{{ verifyType==1?$t('apiKey.创建'):$t('apiKey.保存') }}</el-button>
        <el-button type="primary" disabled v-else-if="emailSendLoading">loading...</el-button>
        <el-button type="primary" disabled v-else>{{ verifyType==1? $t('apiKey.创建'):$t('apiKey.保存')}}</el-button>
        
      </div>
    </el-dialog>
    <el-dialog :close-on-click-modal="false" :title="editForm.rd " :visible.sync="dialogFormEdit" width="558px">
      <el-form :model="editForm" ref="editForm">
        <el-form-item label="API KEY">
          <el-input v-model="editForm.apikey" :disabled="true"><el-button slot="append" icon="el-icon-copy-document" @click="copy(editForm.apikey)"></el-button></el-input>
        </el-form-item>
        <el-form-item label="SECRET KEY">
          <el-input v-model="editForm.secretkey" :disabled="true"></el-input>
        </el-form-item>
        <el-form-item :label="$t('apiKey.API权限')">
         <div class="checkbox-con">
          <el-checkbox v-model="isAuthorityType1" disabled>{{ $t('apiKey.读取行情') }}</el-checkbox>
          <el-checkbox v-model="isAuthorityType2" @change="checkChange">{{ $t('apiKey.允许合约交易') }}</el-checkbox>
         </div>
        </el-form-item>
        <el-form-item :label="$t('apiKey.授权IP')">
          <el-input v-model="editForm.whiteip" placeholder="IP地址多于一个时请用空格隔开"></el-input>
        </el-form-item>
      </el-form>
      <div class="tipRed">{{ $t('apiKey.为保证您的账户安全') }}</div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormEdit = false">{{ $t('apiKey.取消') }}</el-button>
        <el-button type="primary" @click="submitFormVerify('editForm',3)" >{{ $t('apiKey.下一步') }}</el-button>
      </div>

    </el-dialog>
    <el-dialog :close-on-click-modal="false" :title="$t('apiKey.删除密钥')" :visible.sync="dialogFormDel" width="384px">
      <div class="delinfo">
        {{ delType==0?$t('apiKey.是否确定要删除密钥',{name:editForm.rd})+'?':$t('apiKey.是否确定要删除全部密钥') }}
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormDel = false">{{ $t('apiKey.取消') }}</el-button>
        <el-button type="primary" @click="delKey(delType)" >{{ $t('apiKey.确认') }}</el-button>
      </div>

    </el-dialog>
    <!-- <el-dialog :close-on-click-modal="false" :title="$t('apiKey.提示')" :visible.sync="dialogFormDel" width="384px">
      <div class="delinfo">
        为保障你的账户安全，开通APIkey需要完成谷歌认证和邮箱验证
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormDel = false">{{ $t('apiKey.取消') }}</el-button>
        <el-button type="primary" @click="delKey(delType)" >{{ $t('apiKey.确认') }}</el-button>
      </div>

    </el-dialog> -->
   
  </div>
</template>

<script>
import VueElementLoading from "vue-element-loading";
import myUtils from "@/lib/utils/myutils.js";
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      verifyType:'1',
      delType:0,
      dialogFormDel:false,
      listLoading:false,
      emailSendLoading:false,
      popTitle: '创建API',
      dialogFormVisible: false,
      isShowVerify: false,
      emailTimer: null,
      codeEmailSeconds: 60, // 验证码发送时间间隔
      smsEmailBtnDisabled: false,
      form: {
        name: null
      },
      verifyForm: {
        emailCode: null,
        googleCode: null
      },
      dialogFormEdit:false,
      editForm:{
        rd:null
      },
      apiKeyList:[],
      pageInfo:{
        first:false,
        last:false,
        size:10,
        totalPages:1,
        totalElements:0
      },
      apiKeyInfo:{},
      isAuthorityType1:false,
      isAuthorityType2:false,
      
    }
  },
  computed: {
    ...mapGetters(["userInfo"]),
  },
  components: {
    UserDetail: () => {
      return import("@/page/user/account/components/userDetail.vue");
    },
    VueElementLoading
  },
  created () {
    this.getApiList()
  },
  methods: {
    delDialog(row,type){
      if(!this.apiKeyList.length) return false
      this.delType = type
      this.editForm = row;
      this.verifyType = 2;
      this.dialogFormDel = true;
    },
    checkChange(val){
      if(this.isAuthorityType1 == true){
        this.editForm.authority = 1
      }
      if(this.isAuthorityType1 == true&&this.isAuthorityType2 == true){
        this.editForm.authority = 2
      }
      console.log(this.editForm)
    },
    copy(value) {
      const copyMsg = myUtils.h5Copy(value);
      this.$message({
        type: copyMsg == 1 ? "success" : "error",
        message:
          copyMsg == 1 ? this.$t("withdrawal.t53") : this.$t("withdrawal.t54")
      });
    },
    openDetail(row){
      this.editForm = row;
      this.dialogFormEdit = true;
      if(row.authority == 1){
        this.isAuthorityType1 = true;
        this.isAuthorityType2 = false;
      }else{
        this.isAuthorityType1 = true;
        this.isAuthorityType2 = true;
      }
    },
    getApiList(){
      this.listLoading = true;
      let sendParams ={}
      this.$Server.get('/ucenter/web/apikey/queryApikeys', sendParams).then(res => {
       this.apiKeyList = res.data.data.content;
       this.listLoading = false;
       this.pageInfo={
        first:res.data.data.first,
        last:res.data.data.last,
        size:res.data.data.size,
        totalPages:res.data.data.totalPages,
        totalElements:res.data.data.totalElements
        }
      }).catch(err=>{
        this.listLoading = false;
      })
    },
    handleSmsEmailTime(time) {
      if (this.emailTimer) {
        clearInterval(this.emailTimer);
        this.emailTimer = null;
      }
      if (time > 0) {
        this.codeEmailSeconds = time;
        this.smsEmailBtnDisabled = true;
      }
      this.emailTimer = setInterval(() => {
        if (time <= 1) {
          clearInterval(this.emailTimer);
          this.emailTimer = null;
          this.smsEmailBtnDisabled = false;
          this.codeEmailSeconds = 60;
        } else {
          time--;
          this.codeEmailSeconds = time;
          this.smsEmailBtnDisabled = true;
        }
      }, 1000);
    },
    getEmailCode() {
      let url = "/ucenter/web/send/email/code";
      let sendParams =  {
          module: "apikey"
        };
      this.$Server.post(url, sendParams).then(res => {
        this.$message({
          message: "发送成功",
          type: "success"
        });
        this.handleSmsEmailTime(60)
      })
    },
    submitFormVerify(formName,type) {
      this.verifyType = type; //1 创建 2 修改
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.isShowVerify = true;
          this.getEmailCode()
          let _that = this;
          setTimeout(() => {
            _that.resetForm('verifyForm')
          }, 100);
         
        } else {
          console.log('error submit!!');
          return false;
        }
      });

    },
    delKey(type){
      let url = "/ucenter/web/apikey/del"
      // 删除
      let params = {
        apiKey:type==1?'all':this.editForm.apikey,
        rd:this.editForm.rd,
      }
      this.$Server.post(url, params).then(res => {
        if(res.data.code == 0){
          this.$message({
            message: "删除成功",
            type: "success"
          });
          this.getApiList()
        }else{
          this.$message({
            message: res.data.message,
            type: "error"
          });
        }
        this.dialogFormDel = false;
      })
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let params = {}
          let url = ""
          if(this.emailSendLoading == true) return false;
          this.emailSendLoading = true;
          if(this.verifyType == 1){
            //新增
            url="/ucenter/web/apikey/createApikey"
            params = {
              ...this.form,
              ...this.verifyForm
            }
          }
          if(this.verifyType == 3){
            // 修改
            url = '/ucenter/web/apikey/updateApikey'
            params = {
              apiKey:this.editForm.apikey,
              authority:this.editForm.authority,
              whiteip:this.editForm.whiteip,
              ...this.verifyForm
            }
          }

          this.$Server.post(url, params).then(res => {
            if(res.data.code == 0){
              this.$message({
                message: this.verifyType==1?"创建成功":this.verifyType==2?"删除成功":'修改成功',
                type: "success"
              });
              this.getApiList()
              if(this.verifyType == 1){
                this.dialogFormVisible = false;
              }
              if(this.verifyType == 3){
                this.dialogFormEdit = false;
              }
              this.isShowVerify = false;
            }else{
              this.$message({
                message: res.data.message,
                type: "error"
              });
              
            }
            this.emailSendLoading = false;
           
          })
        } else {
          console.log('error submit!!');
          return false;
        }
      })

    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    creatApi() {
      if(this.userInfo.emailVerify == 1&&this.userInfo.googleVerify==1){
        this.dialogFormVisible = true;
        let _that = this;
        setTimeout(() => {
          _that.resetForm('form')
        }, 100);
      }else{
        this.$message({
          // title: '警告',
          message: '为保障你的账户安全，开通APIkey需要完成谷歌认证和邮箱验证',
          type: 'warning'
        });
      }
     
    }
  }
}
</script>

<style lang="less" scoped>
.tipRed{
  color: var(--down-color);
  
}
.BTDUex-icon-copy{
  background: url(~@/assets/copy.png) no-repeat right 2px;
  background-size: 12px;
  padding-right: 18px;
  display: inline-block;
  font-style: normal;

}
.apikey-home-wrap {
  min-height: 800px;
  overflow: hidden;
  .el-button {
    padding: 0 12px;
  }

  .el-form-item{
    margin-bottom: 24px;
    &:last-child{
      margin-bottom: 20px;
    }
  }
  .create-box{
    .tips{
      margin-bottom: 8px;
      font-size: 14px;
    }
  }
  .tips{
    margin-bottom: 24px;
    line-height: 18px;
    font-size: 12px;
  }
  /deep/.el-dialog{
    border-radius: 6px;
    .el-dialog__title{
      font-size: 20px;
    }
    .el-input.is-disabled{
      opacity: 1 !important; 
    }
    .el-form-item__label{
      line-height: 18px;
      margin-bottom: 8px;
      color: #04091A;
      display: block;
    }
    .el-dialog__body{
      padding: 32px 24px 22px;

      .el-icon-copy-document{
        color: #04091A;
        font-weight: 700;
        &:hover{
          color:var(--font-primary-color);
        }
      }
      

    }
    .el-dialog__header{
      padding:24px 24px 0;
    }
    .el-dialog__footer{
      padding:10px 24px 24px;
    }
    .el-dialog__headerbtn .el-dialog__close{
      color: #8D93A6;
      font-size: 16px;
    }
    .el-dialog__headerbtn:focus .el-dialog__close, .el-dialog__headerbtn:hover .el-dialog__close{
      color:var(--font-primary-color);
    }
    .el-input__inner{
      height: 48px;
      line-height: 48px;
      border-color: #E7E9F2;
      background: #fff;
      color: #04091A;
      padding:0 12px;
    }
    .el-input.is-active .el-input__inner, .el-input__inner:focus{
      border-color:var(--border-primary-color)
    }
    .el-form-item.is-error .el-input__inner, .el-form-item.is-error .el-input__inner:focus, .el-form-item.is-error .el-textarea__inner, .el-form-item.is-error .el-textarea__inner:focus, .el-message-box__input input.invalid, .el-message-box__input input.invalid:focus{
      border-color: #F56C6C;
    }
    .el-button.is-disabled{
      opacity: 0.4 !important;
    }
  }
  .dialog-footer{
    display: flex;
    justify-content: space-between;
    .el-button{
      width:49%;
      height: 48px;
      font-size: 16px;
      border-radius: 6px;
      border:none;
      background: #EEF1F8;
      color: #04091A;
      font-weight: 500;
      &.el-button--primary{
        background: var(--background-primary-color);
        color: #fff;
      }
    }
  }
}

.contain-aq {
  margin: 16px 0 0 0;
  padding: 0 16px;
  height: auto;
  /* float: left; */
  background-color: #fff;
  .right-btn-box{
    .el-button{
      height: 40px;
      line-height: 40px;
      border: none;
      border-radius: 6px;
      min-width: 88px;
      padding:0 16px;
      font-size: 12px;
    }
    .el-button--info.is-plain{
      color:#04091A ;
      background-color: #EEF1F8;
      &:hover{
        opacity: 0.8;
      }
    }
    

  }
  .contain-aq-title {
    line-height: 40px;
    font-weight: 500;
    color: #04091A;
    font-size: 20px;
    margin-bottom: 16px;
    
  }
  .apikey-wrap{
    margin-bottom: 16px;
  }
  .contain-aq-con+.contain-aq-con {
    border-bottom: 1px solid #F4F6F8;
  }

  .contain-aq-con {
    width: 100%;
    border-top: 1px solid #F4F6F8;
    display: flex;
    justify-content: space-between;

    .el-col-2 {
      display: flex;
      align-items: center;
      height: 82px;
      justify-content: flex-start;
      width: 18px;

      img {
        width: 32px;
        height: 32px;
      }
    }

    .el-col-14 {
      display: flex;
      align-items: center;
      height: 82px;

      span {
        color: #000000D9;
        font-size: 16px;
        font-weight: bold;
      }

      p {
        margin-top: 5px;
        color: #00000073;
        font-size: 15px;
      }
    }

    .el-col-8 {
      height: 82px;
      text-align: right;
      line-height: 82px;
      cursor: pointer;
      color:var(--font-primary-color);

      span {
        font-size: 16px;

        font-weight: 500;
        color: #666666;
        margin-right: 10px;
      }

      .el-progress {
        line-height: 80px;
      }
    }
  }
}

.apikey-intro {
  background: #F5F7FA;
  border-radius: 8px;
  padding: 16px 12px;

  p {
    line-height: 20px;
    font-size: 14px;
    color: #04091A
  }
}
.el-button+.el-button, .el-checkbox.is-bordered+.el-checkbox.is-bordered{
  margin-left: 20px;
}
.api-list {
  width: 100%;

  .api-list-view {
    padding: 17px 20px;
    border: 1px solid #E7E9F2;
    border-radius: 8px;
    margin-bottom: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .view-name {
    font-size: 14px;
    color: #565D73;
    margin-bottom: 6px;
  }
  .view-key{
    font-size: 16px;
    color: #04091A;
    cursor: pointer;
    margin-bottom:8px;
    &:hover{
      opacity: 0.6;
    }
  }
  .el-button{
    color:var(--font-primary-color);
    font-size: 14px;
    padding: 0;
  }
  
}
.all_btn{
    position: absolute;
    right: 12px;
    top: 30px;
    .el-button{
      border:0
    }
  }
.list-view{
  margin-bottom: 15px;
  .view-label{
    margin-bottom:5px
  }
}
.checkbox-con{
  clear: both;
  line-height: 18px;

}
  
</style>