<template>
  <div class="footer-wrap" :class="{'dark-theme': isTradeCompetition}">
    <div class="container maxWidth sides">
      <div class="link-wrap" v-if="!$device.mobile">
        <div class="company-info">
          <!-- <img src="@/assets/Refactor/header/logo.svg" alt="BTDUex Exchange" v-if="isTradeCompetition" />
          <img src="@/assets/Refactor/header/logo.svg" alt="BTDUex Exchange" v-else /> -->
          <img
            src="@/assets/Refactor/header/logo-default.svg"
            alt="BTDUex Exchange"
            v-if="theme === 'default'"
          />
          <img
            src="@/assets/Refactor/header/logo.svg"
            alt="BTDUex Exchange"
            v-else
          />
          <div class="desc">
            {{ $t("footer.t42") }}
            <p>{{ config.businessEmail }}</p>
          </div>
        </div>

        <div class="info-item" v-for="item in links" :key="item.name">
          <p class="title">{{ item.label }}</p>
          <ul class="list-wrap">
            <li v-for="(childrenItem, index) in item.children" :key="`${childrenItem.name}-${index}`">
              <!-- 官方验证通道点击时打开客服弹窗，上币申请跳转到表单 -->
              <span
                @click.stop="openCustomerService()"
                v-if="childrenItem.name === 'officialVerification' && childrenItem.label === $t('footer.t51')"
                class="customer-service-link">{{ childrenItem.label }}</span>
              <!-- 其他链接保持原有逻辑 -->
              <span @click.stop="toFriendLink(childrenItem.path)" v-else>{{ childrenItem.label }}</span>
            </li>
          </ul>
        </div>

        <div class="info-item friend">
          <p class="title">{{ $t("footer.t41") }}</p>
          <ul class="list-wrap">
            <li @click.stop="toFriendLink(item.channelUrl)" v-for="item in communitys" :key="item.id">
              <img :src="item.webIcon" alt="BTDUex Exchange Social Media">
            </li>
          </ul>
        </div>
      </div>
      <div v-else class="link-wrap-mobile">
        <div class="company-info">
          <img src="@/assets/Refactor/header/logo.svg" alt="BTDUex Exchange" />
          <p class="desc">
            {{ $t("footer.t42") }}：{{ config.businessEmail }}
          </p>
        </div>
        <div :class="['info-item',{active:activeName && activeName == item.name}]" v-for="item in links" :key="item.name">
          <p class="title" @click.stop="openChildren(item)">{{item.label}} <i class="el-icon-arrow-down"></i></p>
          <ul class="list-wrap">
            <li v-for="(childrenItem, index) in item.children" :key="`${childrenItem.name}-${index}`">
                <!-- 官方验证通道点击时打开客服弹窗，上币申请跳转到表单 -->
                <span
                  @click.stop="openCustomerService()"
                  v-if="childrenItem.name === 'officialVerification' && childrenItem.label === $t('footer.t51')"
                  class="customer-service-link">{{ childrenItem.label }}</span>
                <!-- 其他链接保持原有逻辑 -->
                <span @click.stop="toFriendLink(childrenItem.path)" v-else>{{ childrenItem.label }} </span>
            </li>
          </ul>
        </div>
        <div class="other-link">
          <p class="title">{{ $t("footer.t41") }}</p>
          <ul class="list-wrap">
            <li @click.stop="toFriendLink(item.channelUrl)" v-for="item in communitys" :key="item.id">
              <img :src="item.webIcon" alt="BTDUex Exchange Social Media">
            </li>
          </ul>
        </div>
        <div class="icp">{{ config.copyRight }}</div>
      </div>
    </div>
    <div class="icp_txt" v-if="!$device.mobile && icp">{{ config.copyRight }}</div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import config from '@/config'
export default {
  name: "BFooter",
  props: {
    icp: {
      type: Boolean,
      default: true,
    }
  },
  data() {
    return {
      contracts: [],
      config,
      contracts: [
        {
          icon: "iconfb",
          url: "https://www.facebook.com/profile.php?id=100068693002162",
        },
        {
          icon: "icon-twitter",
          url: "https://twitter.com/BTDUex3",
        },
        // {
        //   icon: "iconqq",
        // },
        // {
        //   icon: "iconwechat",
        // },
        {
          icon: "iconweibo",
          url: "https://weibo.com/u/7662659769?sudaref=btduex2025.zendesk.com",
        },
      ],
      activeName:undefined,
      links:[
        {
          label:this.$t('footer.t7'),
          name:'chanpin',
          children:[
            {
              label:this.$t('footer.t43'),
              name:'spots',
              path:'/'+this.$route.params.lang+'/spots/BTCUSDT'
            },
            {
              label:this.$t('footer.t44'),
              name:'futures',
              path:'/'+this.$route.params.lang+'/futures/BTCUSDT'
            },
            {
              label:this.$t('footer.t9'),
              name:'fabi',
              path:'/'+this.$route.params.lang+'/quickBuy'
            },
            // {
            //   label:this.$t('footer.t52'),
            //   name:'copy-trading',
            //   path:'/'+this.$route.params.lang+'/copy-trading',
            //   zhhkPath:'/'+this.$route.params.lang+'/copy-trading',
            //   enusPath:'/'+this.$route.params.lang+'/copy-trading'
            // },
          ]
        },
        {
          label:this.$t("footer.t45"),
          name:'zhichi',
          children:[
            // {
            //   label:this.$t("footer.t53"),
            //   name:'download',
            //   path:'/'+this.$route.params.lang+'/download',
            //   zhhkPath:'/'+this.$route.params.lang+'/download',
            //   enusPath:'/'+this.$route.params.lang+'/download'
            // },
            {
              label:this.$t("footer.t30"),
              name:'gonggao',
              path:'https://btduex2025.zendesk.com/hc/{lang}/categories/38619804619281-Official-Updates',
            },
            {
              label:this.$t("footer.t31"),
              name:'bangzhu',
              path:'https://btduex2025.zendesk.com/hc/{lang}',
            },
            {
              label:this.$t("footer.t47"),
              name:'jiaoyifeilv',
              path:'https://btduex2025.zendesk.com/hc/{lang}/articles/38630594923281-Spot-Trading-Fees',
            },
            // {
            //   label:this.$t("footer.t48"),
            //   name:'tibifeilv',
            //   path:'https://btduex2025.zendesk.com/hc/{lang}/articles/40088393241361-Funding-Fees-and-Funding-Rate',
            // },
            // {
            //   label:this.$t("footer.t49"),
            //   name:'jiaoyiliebiao',
            //   path:'https://btduex2025.zendesk.com/{lang}',
            // },
            {
              label:this.$t("footer.t51"),
              name:'officialVerification',
              path:'/'+this.$route.params.lang+'/officialVerification',
            },
            // {
            //   label:this.$t("footer.t54"),
            //   name:'officialVerification',
            //   path: 'https://docs.google.com/forms/d/e/1FAIpQLSdOIiUfoYhR1tSPITBt6KcDJfykbfVTpkSZJPZqYOCN-0DOKw/viewform',
            //   zhhkPath: 'https://docs.google.com/forms/d/e/1FAIpQLSdOIiUfoYhR1tSPITBt6KcDJfykbfVTpkSZJPZqYOCN-0DOKw/viewform',
            //   enusPath: 'https://docs.google.com/forms/d/e/1FAIpQLSdOIiUfoYhR1tSPITBt6KcDJfykbfVTpkSZJPZqYOCN-0DOKw/viewform'
            // },
          ]
        },
        {
          label:this.$t("footer.t3"),
          name:'guanyu',
          children:[
            // {
            //   label:this.$t("footer.t3"),
            //   name:'guanyu',
            //   path:'',
            // },
            {
              label:this.$t("footer.t28"),
              name:'xieyi',
              path:'https://btduex2025.zendesk.com/hc/{lang}/articles/38621094642449-Terms-of-Service',
            },
            {
              label:this.$t("footer.t29"),
              name:'yinsi',
              path:'https://btduex2025.zendesk.com/hc/{lang}/articles/38621042941841-Privacy-Policy',
            },
            {
              // 风险纰漏
              label:this.$t("footer.t55"),
              name:'fengxian',
              path:'https://btduex2025.zendesk.com/hc/{lang}/articles/38621134435985-Risk-Disclosure-Disclaimer',
            },
            // {
            //   label:this.$t("footer.t46"),
            //   name:'anquan',
            //   path:'/'+this.$route.params.lang+'/security',
            //   zhhkPath:'/'+this.$route.params.lang+'/security',
            //   enusPath:'/'+this.$route.params.lang+'/security'
            // },
            // {
            //   label:this.$t("footer.t50"),
            //   name:'audit',
            //   path:'http://odex.vip/?sign=33a594359193e8483badb69897e634bb',
            //   zhhkPath:'http://odex.vip/?sign=33a594359193e8483badb69897e634bb',
            //   enusPath:'http://odex.vip/?sign=33a594359193e8483badb69897e634bb',
            // }
          ]
        }
      ],
      communitys:[]
    };
  },
  computed: {
    ...mapGetters(["language", "theme"]),
    isTradeCompetition() {
      return this.$route.path.includes('trading-competition');
    }
  },
  created () {
    this.getCommunity();
  },
  methods: {
    noTips(){
      this.$message.warning(this.$t("head.t21"));
    },
    openChildren(item){
      if(this.activeName){
        if(this.activeName != item.name){
          this.activeName = undefined;
          this.activeName = item.name
        }else{
          this.activeName = undefined;
        }
      }else{
        this.activeName = item.name
      }
      console.log(item)
    },
    toFriendLink(url) {
      if (!url) {
        this.noTips();
        return
      }
      const language = {
        'zh-tw': 'zh-tw',
        'pt-br': 'pt',
        'en-au': 'en-gb',
        'fr-fr': 'fr',
        'de-de': 'en-gb', // zendesk目前没有德语，跳英语
        'es-max': 'es',
        'en-gb': 'en-gb',
        'es-es': 'es',
        'ja-jp': 'en-gb', // zendesk目前没有日语，跳英语
        'ar-ae': 'en-gb', // zendesk目前没有阿拉伯语，跳英语
      }
      url = url.replace('{lang}', language[this.language] || 'en-gb');
      console.log(111, url)
      window.open(url, "_blank");
    },
    // 接口多时区客服
    openLinkServiceInquiry() {
      var that = this;
      that.$Server.post("/ucenter/web/customer/service/inquiry").then(res => {
        if (res.data.code == 0) {
          const resData = res && res.data && res.data.data ? res.data.data : {};
          window.open(resData.link, '_blank');
        }
      });
    },
    // 打开客服弹窗
    openCustomerService() {
      try {
        if (typeof zE !== 'undefined') {
          const zendeskLangMap = {
            'zh-tw': 'zh-tw', 'pt-pt': 'pt', 'pt-br': 'pt-br', 'en-au': 'en',
            'fr-fr': 'fr', 'it-it': 'it', 'de-de': 'de', 'es-mx': 'es',
            'en-gb': 'en', 'es-es': 'es', 'ja-jp': 'ja'
          };
          let lang = (localStorage.getItem('language') || 'en-gb').toLowerCase().replace(/_/g, '-');
          let zendeskLang = zendeskLangMap[lang] || 'en';
          
          zE('messenger:set', 'locale', zendeskLang);
          zE('messenger', 'show');
          zE('messenger', 'open');
        } else {
          console.warn('Zendesk 客服系统未加载');
        }
      } catch (error) {
        console.error('打开客服时出错:', error);
      }
    },
    getCommunity(){
      let that = this;
      that.$Server.get('/ucenter/web/community').then(res => {
        console.log(res,'res-------------------');
        that.communitys = res.data.data;
      });
    }
  },
};
</script>
<style lang="less" scoped>
.footer-wrap {
  padding: 100px 0 0;
  border-top: 1px solid var(--border-tag-gray);
  background-color: var(--background-pure-white);
  // .sides.maxWidth{
  //   max-width: 1200px !important;
  // }
  .container {
    margin-bottom: 70px;
  }
  .link-wrap {
    padding:0 16px;
    display: flex;
    justify-content: space-between;
    .company-info{
      img{
        height: 32px;
        margin-bottom: 48px;
        /* SVG 清晰度优化 */
        image-rendering: -webkit-optimize-contrast;
        image-rendering: -moz-crisp-edges;
        image-rendering: crisp-edges;
        image-rendering: pixelated;
        /* 防止模糊 */
        transform: translateZ(0);
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        /* 确保 SVG 缩放质量 */
        shape-rendering: crispEdges;
      }
      .desc{
        font-size: 20px;
        font-weight: 500;
        color: var(--text-primary-color);
        line-height: 17px;
        margin-bottom: 15px;
        > p {
          font-size: 14px;
          font-weight: 400;
          margin-top: 4px;
        }
      }
    }
    .title {
      font-size: 20px;
      font-weight: bold;
      color: var(--text-primary-color);
      line-height: 24px;
      margin-bottom: 26px;
    }
    li {
      font-size: 14px;
      font-weight: 400;
      color: #777E90;
      line-height: 17px;
      margin-bottom: 12px;
      cursor: pointer;

      &:hover{
        color: var(--font-primary-color);
        opacity: .8;
      }
      &:active{
        color: var(--font-primary-color);
      }
      &:last-child {
        margin-bottom: 0;
      }
    }
    .friend {
      .list-wrap {
        display: grid;
        grid-template-columns: 24px 24px 24px 24px;
        grid-column-gap: 16px;
        li {
          display: inline-block;
          width: 24px;
          height: 24px;
          border-radius: 12px;
          margin-right: 16px;
          text-align: center;
          overflow: hidden;
          img{
            width: 100%;
            height: 100%;
            &:hover{
              opacity: 0.8;
            }
          }
          span {
            display: inline-block;
            width: 100%;
            height: 100%;
            background-size: 24px 24px;
            background-repeat: no-repeat;
          }
          span.twitter{
            background-image:url('~@/assets/imgsV2/twitter@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/twitter-hover@2x.png');
            }
          }
          span.telegram{
            background-image:url('~@/assets/imgsV2/telegram@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/telegram-hover@2x.png');
            }
          }
          span.discord{
            background-image:url('~@/assets/imgsV2/discord@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/discord-hover@2x.png');
            }
          }
          span.facebook{
            background-image:url('~@/assets/imgsV2/facebook@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/facebook-hover@2x.png');
            }
          }
          span.medium{
            background-image:url('~@/assets/imgsV2/medium@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/medium-hover@2x.png');
            }
          }
          span.youtube{
            background-image:url('~@/assets/imgsV2/youtube@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/youtube-hover@2x.png');
            }
          }
          span.reddit{
            background-image:url('~@/assets/imgsV2/reddit@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/reddit-hover@2x.png');
            }
          }
          span.ins{
            background-image:url('~@/assets/imgsV2/ins@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/ins-hover@2x.png');
            }
          }
        }
      }
    }
  }

  //手机版底部
  .link-wrap-mobile{
    padding:0 .4rem;
   .company-info{
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.426rem;
    align-items: center;
    img{
      height: 0.533rem;
      /* SVG 清晰度优化 */
      image-rendering: -webkit-optimize-contrast;
      image-rendering: -moz-crisp-edges;
      image-rendering: crisp-edges;
      image-rendering: pixelated;
      /* 防止模糊 */
      transform: translateZ(0);
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      /* 确保 SVG 缩放质量 */
      shape-rendering: crispEdges;
    }
    .desc{
      font-size: .3733rem;
    }

   }
    .title{
      width: 100%;
      padding:.4rem 0;
      font-size:16px;
      font-weight:500;
      height: .5333rem;
      line-height: .5333rem;
      position: relative;
      color: var(--font-title);
      i{
        color: var(--font-subtitle);
        position:absolute;
        right:0;
        line-height: .5333rem;
        font-size:.2667rem;
        font-weight:bold;
        -webkit-transition: all 0.3s ease-in-out;
        -o-transition: all 0.3s ease-in-out;
        transition: all 0.3s ease-in-out;
      }
    }
    ul{
      padding-left:0.533rem;
      display: none;
      li{
        padding:0.32rem 0;
        font-size:.3733rem;
        line-height: .48rem;
        color: var(--font-subtitle);
      }
    }
    .other-link{
      .title{
        margin-bottom: .2667rem;
      }
      ul{
        display: block;
        padding-left: 0;
        li{
          padding:0;
          float:left;
          margin-right: 0.266rem;
          width:.64rem;
          height:.64rem;
          line-height:.64rem;
          border-radius:.64rem;
          text-align: center;
          color: var(--font-white);
          display: flex;
          align-items: center;
          overflow: hidden;
          img {
            height: 0.64rem;
            width: 0.64rem;
            &:hover{
              opacity: 0.8;
            }
          }
          span {
            display: inline-block;
            width: 100%;
            height: 100%;
            background-size: .64rem .64rem;
            background-repeat: no-repeat;
          }
          span.twitter{
            background-image:url('~@/assets/imgsV2/twitter@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/twitter-hover@2x.png');
            }
          }
          span.telegram{
            background-image:url('~@/assets/imgsV2/telegram@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/telegram-hover@2x.png');
            }
          }
          span.discord{
            background-image:url('~@/assets/imgsV2/discord@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/discord-hover@2x.png');
            }
          }
          span.facebook{
            background-image:url('~@/assets/imgsV2/facebook@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/facebook-hover@2x.png');
            }
          }
          span.medium{
            background-image:url('~@/assets/imgsV2/medium@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/medium-hover@2x.png');
            }
          }
          span.youtube{
            background-image:url('~@/assets/imgsV2/youtube@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/youtube-hover@2x.png');
            }
          }
          span.reddit{
            background-image:url('~@/assets/imgsV2/reddit@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/reddit-hover@2x.png');
            }
          }
          span.ins{
            background-image:url('~@/assets/imgsV2/ins@2x.png');
            &:hover{
            background-image:url('~@/assets/imgsV2/ins-hover@2x.png');
            }
          }
        }
      }
    }
    .icp{
      clear: both;
      padding-top:.4rem
    }
    .active{
      .title{
        // color: var(--font-primary-color);
        i{
          transform: rotate(180deg);
          color: var(--font-title);
        }
      }
      ul{
        display: block;
      }
    }

  }
  @media (max-width: 768px) {
    padding:1.0667rem 0 1.0667rem;
    border-top:0;
    .container{
      margin-bottom:0
    }
  }
  .icp_txt{
    // border-top: 1px solid var(--border-color);
    height: 24px;
    line-height: 24px;
    padding: 13px 0;
    text-align: center;
    font-size: 14px;
    color: var(--font-dark-black);
    width: 100%;
    clear: both;
  }

  /* 客服链接样式 */
  .customer-service-link {
    position: relative;
    cursor: pointer;
    
    .service-icon {
      margin-left: 6px;
      font-style: normal;
      opacity: 0.8;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    
    &:hover {
      .service-icon {
        opacity: 1;
        transform: scale(1.1);
      }
    }
  }

  &.dark-theme {
    background-color: var(--background-pure-black);
    border-top: 1px solid var(--border-grey);
    
    .title, .desc, li, .icp_txt {
      color: var(--font-white) !important;
    }
    
    .link-wrap, .link-wrap-mobile {
      .title {
        color: var(--font-white);
      }
      
      li {
        color: var(--font-white);
        
        &:hover {
          opacity: 0.8;
        }
      }
    }
    
    .icp_txt {
      border-top: 1px solid var(--border-grey);
      color: var(--font-white);
    }
  }
}
.fa-style{
  .footer-wrap .link-wrap .friend .list-wrap li{
    margin-right: 0;
    margin-left: 16px;
  }
  .footer-wrap .link-wrap-mobile .other-link ul li{
    float: right;
    margin-right: 0;
    margin-left: 0.266rem;
  }
  .intro-wrap .ecology-info h2{
    text-align: right;
  }
}
</style>
