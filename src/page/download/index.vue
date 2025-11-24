<template>
    <div class="download-page">
        <GlobalHeader />
        <div class="download-wrap">
            <p class="title" v-html="homeBannerTitle"></p>
            <div class="download-ways">
                <div class="way" @click="openLink('iosUrl')">
                    <img src="~@/assets/imgsV2/apple@2x.png" alt="" v-if="theme == 'dark'">
                    <img src="~@/assets/imgsV2/apple@2x-default.png" alt="" v-else>
                    <div class="way-text">
                        <p>Download on the</p>
                        <p>App Store</p>
                    </div>
                </div>
                <div class="way" @click="openLink('googlePlayUrl')">
                    <img src="~@/assets/imgsV2/google-play@2x.png" alt="" v-if="theme == 'dark'">
                    <img src="~@/assets/imgsV2/google-play@2x-default.png" alt="" v-else>
                    <div class="way-text">
                        <p>Download on the</p>
                        <p>Google Play</p>
                    </div>
                </div>
            </div>
            <div class="phone-img">
                <img src="~@/assets/imgs/download/dark/phone.png" class="phone" alt="" v-if="theme == 'dark'">
                <img src="~@/assets/imgs/download/light/phone.png" class="phone" alt="" v-else >
                <img src="~@/assets/imgs/download/dark/bit.png" class="bit" alt="" v-if="theme == 'dark'">
                <img src="~@/assets/imgs/download/light/bit.png" class="bit" alt="" v-else>
            </div>
            <img src="~@/assets/imgs/download/dark/eth.png" class="img eth" alt="" v-if="theme == 'dark'">
            <img src="~@/assets/imgs/download/light/eth.png" class="img eth" alt="" v-else>
            <img src="~@/assets/imgs/download/dark/car.png" class="img car" alt="" v-if="theme == 'dark'">
            <img src="~@/assets/imgs/download/light/car.png" class="img car" alt="" v-else>
        </div>
        <BottomFooter />
    </div>
</template>
<script>
import { GlobalHeader, BottomFooter } from "@/components";
import { mapGetters } from "vuex";
export default {
  name: "download",
  components: {
    GlobalHeader,
    BottomFooter
  },
  data() {
    return {
    };
  },
  computed: {
    ...mapGetters([
        "theme",
        "iosUrl",
        "googlePlayUrl"
    ]),
    homeBannerTitle() {
      const title = this.$t("pageContent.home.title");
      // 匹配中英文逗号并在其后添加换行符
      return title.replace(/([,])/g, '$1<br>');
    },
  },
  created() {
    const { downloadUrl } = this.$store.state.app;
    if (!downloadUrl.usstore) {
        this.$store.dispatch("app/getDownloadUrl", "usstore");
    }
    if (!downloadUrl.google) {
        this.$store.dispatch("app/getDownloadUrl", "google");
    }
  },
  methods: {
    openLink(type) {
        console.log(this[type], type)
        window.open(this[type]);
    }
  },
};
</script>
<style lang="less" scoped>
.download-page {
    min-height: 100vh;
    position: relative;
    .download-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin: auto;
        padding-top: 112px;
        max-width: 800px;
        position: relative;
        .title {
            font-size: 48px;
            font-weight: 500;
            text-align: center;
            color: var(--text-primary-color);
        }
        .download-ways {
            display: flex;
            align-items: center;
            gap: 28px;
            margin-top: 50px;
            .way {
                display: flex;
                align-items: center;
                padding: 14px 24px;
                gap: 20px;
                border-radius: 16px;
                cursor: pointer;
                border: 1px solid var(--border-tag-gray);
                transition: all 0.1s ease-in-out;
                &:hover {
                    background-color: var(--background-tablecell-bg);
                    border-color: var(--background-tablecell-bg);
                }
                > img {
                    width: 32px;
                    flex-shrink: 0;
                }
                .way-text {
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    font-weight: 400;
                    > p:first-child {
                        color: var(--font-muted);
                        font-size: 14px;
                    }
                    > p:last-child {
                        color: var(--text-primary-color);
                        font-size: 22px;
                    }
                }
            }
        }
        .phone-img {
            position: relative;
            .phone {
                width: 100%;
            }
            .bit {
                position: absolute;
                width: 138px;
                top: 20px;
                right: 150px;
            }
        }
        .img {
            position: absolute;
        }
        .car {
            width: 53px;
            top: 54px;
            right: 100px;
        }
        .eth {
            width: 88px;
            top: 194px;
            left: 60px;
        }
    }
    .bottom-footer {
        position: absolute;
        bottom: 0;
        width: 100%;
        background: var(--background-pure-white);
    }
}
@media (max-width: 430px) {
    .download-page {
        .download-wrap {
            padding-top: 88px;
            .title {
                font-size: 32px;
            }
            .download-ways {
                gap: 16px;
                .way {
                    gap: 8px;
                    padding: 4px 8px;
                    > img {
                        width: 16px;
                    }
                    .way-text {
                        > p:first-child {
                            font-size: 12px;
                        }
                        > p:last-child {
                            font-size: 14px;
                        }
                    }
                }
            }
            .car {
                right: 20px;
            }
            .eth {
                width: 64px;
                top: 160px;
                left: 0;
            }
            .phone-img {
                .bit {
                    width: 100px;
                    top: 0;
                    right: 60px;
                }
            }
        }
    }
}
</style>