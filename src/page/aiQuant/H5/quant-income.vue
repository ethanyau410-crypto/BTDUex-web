<template>
    <div class="quant-income" ref="container">
        <H5Header :title="$t('quant.t28')" />
        <div v-if="isIncome" class="page-main">
            <div class="item-module">
                <div class="item-flex">
                    <div class="left">
                        {{ $t('quant.t9') }} (USDT)
                    </div>
                    <div class="right">
                        {{ quantIncome.totalProfit }}
                    </div>
                </div>
                <div class="item-flex">
                    <div class="left">
                        {{ $t('quant.t29') }}（USDT）
                    </div>
                    <div class="right">
                        {{ quantIncome.todayProfit }}
                    </div>
                </div>
                <div class="item-flex">
                    <div class="left">
                        {{ $t('quant.t30') }}（USDT）
                    </div>
                    <div class="right">
                        {{ quantIncome.totalAmount }}
                    </div>
                </div>
            </div>
            <div class="info-list">
                <div class="info-title">{{ $t('quant.t31') }}</div>
                <div class="info-list-item">
                    <div v-for="(item,index) in incomeList" :key="`income-${index}`" class="item-module">
                        <div class="item-flex">
                            <div class="left">
                                {{ item.financeProductName }}
                            </div>
                            <div class="right">
                                {{ item.incomeAmount }}
                            </div>
                        </div>
                        <div class="item-time">
                            {{ timestampToTimeByFormat(item.incomeTime) }}
                        </div>
                    </div>
                </div>
                
                <!-- 加载状态 -->
                <div v-if="loading" class="loading-container">
                    <div class="loading-spinner"></div>
                    <div class="loading-text">{{ $t('quant.t33') }}</div>
                </div>
                
                <!-- 没有更多数据 -->
                <div v-if="!hasMore" class="no-more">
                    {{ $t('quant.t34') }}
                </div>
            </div>
            
            <!-- 无限滚动触发区域 -->
            <div 
                v-infinite-scroll="loadMore"
                :infinite-scroll-disabled="loading || !hasMore"
                :infinite-scroll-distance="100"
                :infinite-scroll-immediate="false"
                class="infinite-scroll-trigger"
            ></div>
        </div>
        <div v-else class="page-main2">
            <div class="title">
                <div>{{ $t('quant.t17') }}</div>
                <div>{{ $t('quant.t18') }}</div>
            </div>
            <div class="sub-title">
                {{ $t('quant.t19') }}
            </div>
            <div class="list">
                <div class="item">
                    <img src="@/assets/aiQuant/h5/i_icon1.svg" alt="">
                    <div class="item-title">{{ $t('quant.t20') }}</div>
                    <div class="item-desc">
                        {{ $t('quant.t21', { num: 18 }) }}
                    </div>
                </div>
                <div class="item">
                    <img src="@/assets/aiQuant/h5/i_icon2.svg" alt="">
                    <div class="item-title">{{ $t('quant.t22') }}</div>
                    <div class="item-desc">
                        {{ $t('quant.t23') }}
                    </div>
                </div>
                <div class="item">
                    <img src="@/assets/aiQuant/h5/i_icon3.svg" alt="">
                    <div class="item-title">{{ $t('quant.t24') }}</div>
                    <div class="item-desc">
                        {{ $t('quant.t25') }}
                    </div>
                </div>
            </div>
            <div class="btn">
                <button @click="goBack">{{ $t('quant.t26') }}</button>
                <button @click="goBack" class="btn-primary">{{ $t('quant.t27') }}</button>
            </div>
        </div>
    </div>
</template>

<script>
    import H5Header from '@/components/H5Header/index.vue';
    import { timestampToTimeByFormat } from "@/lib/utils/date.js";
    export default {
        name: 'QuantIncome',
        components: {
            H5Header
        },
        data() {
            return {
                quantIncome: {
                    todayProfit: 0,  // 今日收益
                    totalAmount: 0,  // 总投入
                    totalProfit: 0,  // 总收益
                },
                incomeList: [],
                loading: false,
                hasMore: true,
                page: {
                    pageNum: 1,
                    pageSize: 10,
                },
            }
        },
        computed: {
            isIncome() {
                // const isJoin = this.quantIncome.totalAmount > 0 || this.quantIncome.totalProfit > 0;
                if(this.$route.query.income) {
                    return true;
                } else {
                    return false;
                }
            },
            
        },
        mounted() {
            if(this.$route.query.income){
                this.initData();
                this.getQuantIncome();
            }
        },
        methods: {
            timestampToTimeByFormat(time) {
                return timestampToTimeByFormat(time);
            },
            goBack() {
                this.$router.back();
            },
            // 理财产品收益数据
            async getQuantIncome() {
                try {
                    let { data } = await this.$Server.get('/ucenter/app/financeProduct/data');
                    console.log(data, "量化数据-------");
                    if (data.code === 0) {
                        this.quantIncome = data.data;
                    } else {
                        this.$message.error(data.message);
                    }
                } catch (error) {
                }
            },
            
            // 初始化数据
            async initData() {
                this.loading = true;
                try {
                    const data = await this.getQuantIncomeList();
                    if(data && data.length > 0) {
                        this.incomeList = data;
                        this.page.pageNum++;
                    }else{
                        this.hasMore = false;
                    }
                } catch (error) {
                    console.error('初始化数据失败:', error);
                } finally {
                    this.loading = false;
                }
            },
            
            // 加载更多数据
            async loadMore() {
                if (this.loading || !this.hasMore) return;
                this.loading = true;
                try {
                    const newData = await this.getQuantIncomeList();
                    if (!newData || newData.length === 0) {
                        this.hasMore = false;
                        this.loading = false;
                    } else {
                        this.incomeList.push(...newData);
                        this.page.pageNum++;
                    }
                } catch (error) {
                    console.error('加载更多失败:', error);
                } finally {
                    this.loading = false;
                }
            },
            // 理财产品收益数据
            async getQuantIncomeList() {
                try {
                    let res= await this.$Server.get('/ucenter/app/financeProduct/incomeDetail', {
                        current: this.page.pageNum,
                        pageSize: this.page.pageSize
                    });
                    const { data } = res;
                    let resData = data.data;
                    if (data.code === 0) {
                        console.log(resData.records);
                        return resData.records;
                    } else {
                        console.log(data.message);
                        this.$message.error(data.message);
                    }
                } catch (error) {
                    this.hasMore = false;
                    console.log(error);
                }
            },
        }
    }
</script>
<style scoped lang="less">
    .quant-income {
        width: 100%;
        max-width: 767px;
        margin: 0 auto;
        height: 100vh;
        padding-top: 48px;
        overflow-y: auto;
        position: relative;
    }

    .page-main {
        padding: 5px 15px;
        padding-bottom: 71px;

        .item-module {
            width: 100%;
            background-color: var(--ai-bg2);
            padding: 18px;
            border-radius: 17px;

            .item-flex {
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-family: "PingFang SC";
                font-size: 14px;
                font-style: normal;
                font-weight: 400;
                line-height: normal;

                .right {
                    flex-shrink: 0;
                    background: var(--1, linear-gradient(97deg, #2AE698 0.66%, #0AC5D6 93.99%));
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
            }

            .item-flex+.item-flex {
                margin-top: 22px;
            }

            .item-time {
                color: var(--ai-color3);
                font-family: "PingFang SC";
                font-size: 12px;
                font-style: normal;
                font-weight: 400;
                line-height: normal;
                margin-top: 6px;
            }
        }

        .item-module+.item-module {
            margin-top: 15px;
        }

        .info-list {
            padding-top: 18px;

            .info-title {
                font-family: "PingFang SC";
                font-size: 18px;
                font-style: normal;
                font-weight: 500;
                line-height: normal;
            }

            .info-list-item {
                padding-top: 18px;
            }

            .loading-container {
                display: flex;
                flex-direction: column;
                align-items: center;
                padding: 20px 0;
                color: var(--ai-color2);
                font-family: "PingFang SC";
                font-size: 14px;
                font-style: normal;
                font-weight: 400;
                line-height: normal;

                .loading-text {
                    margin-top: 8px;
                }
            }

            .loading-spinner {
                border: 4px solid rgba(255, 255, 255, 0.3);
                border-top: 4px solid var(--ai-primary);
                border-radius: 50%;
                width: 30px;
                height: 30px;
                animation: spin 1s linear infinite;
                margin-bottom: 10px;
            }

            .no-more {
                text-align: center;
                padding: 20px 0;
                color: var(--ai-color2);
                font-family: "PingFang SC";
                font-size: 14px;
                font-style: normal;
                font-weight: 400;
                line-height: normal;
                opacity: 0.6;
            }

            /* 无限滚动触发区域 */
            .infinite-scroll-trigger {
                height: 1px;
                width: 100%;
                margin-top: 20px;
            }
        }
    }

    .page-main2 {
        padding: 24px 15px;
        padding-bottom: 71px;

        .title {
            text-align: center;
            font-family: "PingFang SC";
            font-size: 24px;
            font-style: normal;
            font-weight: 600;
            line-height: normal;
        }

        .sub-title {
            padding-top: 35px;
            text-align: center;
            font-family: "PingFang SC";
            font-size: 20px;
            font-style: normal;
            font-weight: 600;
            line-height: 22px;
        }

        .list {
            display: flex;
            flex-direction: column;
            gap: 30px;
            padding-top: 30px;

            .item {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;

                img {
                    width: 44px;
                    height: 44px;
                    display: block;
                }

                .item-title {
                    margin-top: 10px;
                    text-align: center;
                    font-family: "PingFang SC";
                    font-size: 16px;
                    font-style: normal;
                    font-weight: 600;
                    line-height: 22px;
                }

                .item-desc {
                    margin-top: 5px;
                    color: var(--ai-color3);
                    text-align: center;
                    font-family: "PingFang SC";
                    font-size: 12px;
                    font-style: normal;
                    font-weight: 400;
                    line-height: 22px;
                }
            }
        }

        .btn {
            padding-top: 49px;
            display: flex;
            justify-content: space-between;
            align-items: center;

            button {
                width: 50%;
                height: 44px;
                border-radius: 6px;
                background: #232323;
                color: #FFF;
                text-align: center;
                font-family: "PingFang SC";
                font-size: 16px;
                font-style: normal;
                font-weight: 400;
                line-height: normal;
            }

            button+button {
                margin-left: 10px;
            }

            .btn-primary {
                background: var(--ai-primary);
            }
        }
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
</style>