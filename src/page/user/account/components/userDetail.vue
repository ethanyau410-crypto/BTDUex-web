<template>
    <!-- 个人信息 -->
    <div class="user-page">
        <div class="user-container maxWidth">
            <div class="user-left">
                <img class="avatar-img" :src="userInfo.avatar || avatars"/>
            </div>
            <div class="user-right">
                <div class="user-right-user-name">
                    {{ userInfo.nickname || "--" }}
                </div>
                <div class="user-right-user-many">
                    <div class="user-right-user-many-li">
                        <div class="user-right-user-many-attr">UID:</div>
                        <div class="user-right-user-many-val">{{ userInfo.uid || '--' }}</div>
                    </div>
                    <div class="user-right-user-many-li">
                        <div class="user-right-user-many-attr">{{$t('account.t3')}}:</div>
                        <div class="user-right-user-many-val">{{ userInfo.email || '--' }}</div>
                    </div>
                    <div class="user-right-user-many-li">
                        <div class="user-right-user-many-attr">{{$t('account.t5')}}:</div>
                        <div class="user-right-user-many-val">{{ userInfo.phone || '--' }}</div>
                    </div>
                    <div class="user-right-user-many-li">
                        <div class="user-right-user-many-attr">{{$t('account.t16')}}:</div>
                        <div class="user-right-user-many-val">{{ formatTimestamp(userInfo.registrationTimestamp) || '--' }}</div>
                    </div>
                     <div class="user-right-user-many-li">
                        <div class="user-right-user-many-attr">KYC2:</div>
                        <div class="user-right-user-many-val">--</div>
                    </div>
                    <div class="user-right-user-many-li">
                        <div class="user-right-user-many-attr">KYC3:</div>
                        <div class="user-right-user-many-val">--</div>
                    </div>
                </div>
            </div>
        </div>
        <div class="tab-container" ref="tabContainer">
            <div class="tab-content maxWidth">
                <div class="tab-li" :class="[$route.name == 'accountInvite'? 'active tab-li' : 'tab-li']">
                    <router-link class="a" :to="{name:'accountInvite'}"
                  >{{ $t("invite.inviteFriend") }}</router-link
                >
                </div>
                <div class="tab-li" :class="[$route.name == 'accountCenter'? 'active tab-li' : 'tab-li']">
                    <router-link class="a" :to="{name:'accountCenter'}"
                  >{{ $t("head.t12") }}</router-link
                >
                </div>
                <div class="tab-li" :class="[$route.name == 'accountInformation'? 'active tab-li' : 'tab-li']">
                    <router-link class="a" :to="{name:'accountInformation'}"
                    >{{ $t("head.t13") }}</router-link
                    >
                </div>

                <div class="tab-li" :class="[$route.name == 'accountSetting'? 'active tab-li' : 'tab-li']">
                    <router-link class="a" :to="{name:'accountSetting'}"
                  >{{ $t("head.t14") }}</router-link
                >
                </div>

                <div class="tab-li" :class="[$route.name == 'apiKey'? 'active tab-li' : 'tab-li']" v-if="isOpenApi">
                    <router-link class="a" :to="{name:'apiKey'}"
                  >{{ $t("head.t22") }}</router-link
                >
                </div>
                <!-- <div class="tab-li" :class="[$route.path == '/businessmanage'? 'active tab-li' : 'tab-li']"  @click.stop="toBusinessPage()">
                    <a>{{ $t("head.t16") }}</a>
                </div> -->
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters } from "vuex";
import avatars from '@/assets/Refactor/userinfo/user.png'
import { formatTimestamp } from "@/lib/utils/date";

export default {

    data () {
        return {
            routeList: ['/account/center'],
            avatars,
            isOpenApi:false
        }
    },
    watch: {
        route: {
            handler: function(val, oldVal){
                setTimeout(() => {
                    console.log(val)
                } ,100)
            console.log(val,6666); // 这种可能拿不到this
                },
                // 深度观察监听
                deep: true
            }
    },
    created () {
      this.apiPermissions()  
    },
    // 滚动监听
    mounted () {
        console.log(this.userInfo,111)
        if(!this.isPage()) {
            return
        }
        window.addEventListener('scroll', this.handleScroll) // 监听页面滚动

    },
    // destoryed  () {
    //     window.removeEventListener('scroll', this.handleScroll) // 监听页面滚动
    // },

    methods: {
        // 格式化13位时间戳
        formatTimestamp(timestamp) {
        return formatTimestamp(timestamp);
        },
        apiPermissions(){
            let that = this;
            that.$Server.get("/ucenter/web/apikey/permissions").then(res=>{
                if(res.data.code == 0){
                    that.isOpenApi = true;
                }
            })
        },
        // 商户后台
        toBusinessPage() {
            if (this.gloablUserInfo && this.gloablUserInfo.memberLevel == 3) {
                this.$router.push({ path: "/businessmanage" });
            } else {
                // 非商户查询申请状态,在跳转对应页面
                this.queryStatus();
            }
        },
        queryStatus() {
            var that = this;
            that.$Server
                .post("/ucenter/web/approve/certified/business/status")
                .then(res => {
                if (res.data.code == 0) {
                    var resData = res && res.data && res.data.data ? res.data.data : {};

                    // 申请状态不为0,说明已申请
                    if (resData.certifiedBusinessStatus) {
                    localStorage.setItem("applyStatus", JSON.stringify(resData));
                    that.$router.push({
                        path: "/applyformdata",
                        query: { type: resData }
                    });
                    } else {
                    that.$router.push({ path: "/applybusiness" });
                    }
                } else {
                    that.$message.error(res.data.message);
                }
                })
                .catch(err => {
                //   that.$message.error(that.$t("http.t1"));
                });
        },
        removeEvent () {
            console.log('卸载')
            window.removeEventListener('scroll', this.handleScroll) // 监听页面滚动
        },
		// 获取页面滚动距离
	    handleScroll () {
	        let scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop
            if (scrollTop >= 254) {
                this.$refs.tabContainer && this.$refs.tabContainer.classList.add('fixed')
            } else {
                this.$refs.tabContainer && this.$refs.tabContainer.classList.remove('fixed')
            }
            // 如果不在滚动页面上卸载事件
            this.removeScroll()
	    },
        isPage() {
            const result = this.routeList.includes(this.$route.path)
            return result
        },
        // 卸载事件
        removeScroll () {
            const result = this.isPage
            if (!result) {
                this.removeEvent()
            }
        }
	},
    computed: {
        ...mapGetters(["userInfo"]),
    }
}


</script>

<style lang="less" scoped>
.user-page {
    position: relative;
    // position: sticky;
    // float: left;
    // left: 0;
    // right: 0;
    overflow: visible;
    // top: 0;
    // position: sticky;
    // overflow: hidden;
    // width: 100vw;
    background-color: var(--background-pure-white);
    // box-shadow: 0px 1px 8px 0px rgba(0,0,0,0.12);
    padding: 30px 0 0;
    // margin-bottom: 24px;
    // height: 130px;
  .user-container {
    // padding: 0 16px;
    display: flex;
    align-items: flex-start;
    .user-left {
        width: 60px;
        height: 60px;
        background-color: var(--background-light-grey);
        border-radius: 50%;
        overflow: hidden;
        //
        // box-sizing: border-box;
        .avatar-img {
            width: 60px;
            height: 60px;
        }
    }
    .user-right {
        margin-left: 26px;
        .user-right-user-name {
            line-height: 1;
            // width: 142px;
            // height: 60px;
            font-size: 24px;
            font-family: DIN-Bold, DIN;
            font-weight: 500;
            color: var(--text-primary-color);
            // line-height: 60px;
            margin-bottom: 20px;
        }
        .user-right-user-many {
            height: 17px;
            font-size: 14px;
            font-family: DIN-Regular, DIN;
            font-weight: 400;
            color: var(--font-subtitle);
            line-height: 17px;
            display: flex;
            &-li {
                display: flex;
                align-items: center;
                margin-right: 48px;
                .user-right-user-many-attr{
                    margin-right: 4px;
                }
                // .user-right-user-many-val{

                // }
            }
        }
    }
    }
    .tab-container {
        position: relative;
        width: 100vw;
        left: 50%;
        transform: translateX(-50%);
        margin-left: 0;
        margin-right: 0;
        overflow-x: hidden;
        margin-top: 20px;
        font-size: 14px;
        color: var(--font-primary);
        // position: sticky;
        // left: 0;  /* 注释掉，避免与上面的 left: 50% 冲突 */
        right: 0;
        top: 0;
        height: fit-content;
        background-color: var(--background-input-gray);
        
        // RTL 布局特殊处理
        [dir="rtl"] & {
            left: 50%;
            transform: translateX(-50%);
            margin-left: 0;
            margin-right: 0;
        }
        
        .tab-content {
            display: flex;
            padding: 16px 16px 0 16px;
            max-width: 1240px;  /* 移除100%限制，保持与maxWidth类一致 */
            width: 100%;
            margin: 0 auto;
            overflow-x: auto;
            @media (max-width: 750px) {
                min-width: 0;
                max-width: 100%;  /* 小屏幕时才使用100% */
                padding: 16px;
                overflow-x: auto;
            }
        }

        .tab-li {
            padding-bottom: 14px;
            height: 17px;
            line-height: 17px;
            margin-right: 48px;
            font-size: 16px;
            cursor: pointer;
            color: #777E90;
            font-weight: 400;
            a {
               color: var(--font-hint);
            }
            &.active {
                border-bottom: 2px solid var(--border-primary-color);
                a {
                    color: var(--text-primary-color);
                    font-weight: 500;
                }
            }
        }
    }

}
.tab-container::before {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    transform: none;
    z-index: 1;
    content: '';
    height: 4px;
    background-image: linear-gradient(var(--background-shadow-start), var(--background-shadow-end));
    /* box-shadow:0 5px 10px -5px rgba(0,0,0,0.12); */
    /* box-shadow: 0px 1px 8px 0px rgba(0,0,0,0.12); */
}
.fixed {
    position: fixed!important;
    top: 0;
    z-index: 999;
    margin-bottom: 44px;
    background-color: var(--background-dark);
}

.fa-style{
  .user-page .user-container .user-right{
    margin-right: 26px;
    margin-left: 0;
  }
  .user-page .user-container .user-right .user-right-user-many-li{
    margin-left: 48px;
    margin-right: 0px;
  }
  .user-page .tab-container .tab-content .tab-li{
    margin-right: 0;
    margin-left: 48px;
  }
  
  // RTL 布局的 tab 容器居中处理
  .user-page .tab-container {
    margin-left: calc(50% - 50vw);
    margin-right: calc(50% - 50vw);
    transform: none;
  }
}

// 通用的 RTL 布局处理
[dir="rtl"] {
  .user-page .tab-container {
    margin-left: calc(50% - 50vw);
    margin-right: calc(50% - 50vw);
    transform: none;
  }
  
  .user-page .user-container .user-right {
    margin-right: 26px;
    margin-left: 0;
  }
  
  .user-page .user-container .user-right .user-right-user-many-li {
    margin-left: 48px;
    margin-right: 0px;
  }
  
  .user-page .tab-container .tab-content .tab-li {
    margin-right: 0;
    margin-left: 48px;
  }
}
</style>
