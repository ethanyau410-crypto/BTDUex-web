<template>
    <div class="rules">
        <H5Header :title="$t('quant.t2')" />
        <div class="page-main">
            <h3>{{ $t('quant.rules1') }}</h3> 
            <div class="text">
                {{ $t('quant.rules2') }} <br>
                {{ $t('quant.rules3') }} <br>
                {{ $t('quant.rules4') }} <br>
                {{ $t('quant.rules5') }} <br>
                {{ $t('quant.rules6', { singleLimit: financeConfig.monthSingleFinanceProductTimes, totalLimit: financeConfig.monthTotalFinanceProductTimes }) }} <br>
                {{ $t('quant.rules7') }} <br>
                {{ $t('quant.rules8') }} <br>
                {{ $t('quant.rules9') }} <br>
            </div>
            <h3>{{ $t('quant.rules10') }}</h3> 
            <div class="text">
                {{ $t('quant.rules11') }} <br>
                {{ $t('quant.rules12') }} <br>
                {{ $t('quant.rules13') }} <br>
                {{ $t('quant.rules14') }} <br>
                {{ $t('quant.rules15') }} <br>
                {{ $t('quant.rules16') }} <br>
                {{ $t('quant.rules17') }} <br>
                {{ $t('quant.rules18') }} <br>
                {{ $t('quant.rules19') }} <br>
                {{ $t('quant.rules20') }} <br>
                {{ $t('quant.rules21') }} <br>
            </div>
            <h3>{{ $t('quant.rules22') }}</h3> 
            <div class="text">
                {{ $t('quant.rules23') }} <br>
                {{ $t('quant.rules24') }} <br>
                {{ $t('quant.rules25') }} <br>
            </div>
        </div>
    </div>
</template>
<script>
    import H5Header from '@/components/H5Header/index.vue';
    export default {
        name: 'Rules',
        components: {
            H5Header
        },
        data() {
            return {
                financeConfig: {
                    monthSingleFinanceProductTimes: 1,
                    monthTotalFinanceProductTimes: 4
                }
            }
        },
        created() {
            this.getFinanceConfig(); // 暂时注释掉API请求，使用硬编码数据
        },
        methods: {
            async getFinanceConfig() {
                try {
                    const { data } = await this.$Server.get("/ucenter/web/financeProduct/config");
                    if (data.code === 0 && data.data) {
                        this.financeConfig = {
                            monthSingleFinanceProductTimes: data.data.monthSingleFinanceProductTimes || 1,
                            monthTotalFinanceProductTimes: data.data.monthTotalFinanceProductTimes || 4
                        };
                    }
                } catch (error) {
                    console.error("获取理财产品配置失败:", error);
                }
                
                // 使用硬编码数据
                // this.financeConfig = {
                //     monthSingleFinanceProductTimes: 1,
                //     monthTotalFinanceProductTimes: 4
                // };
            }
        }
    }
</script>
<style scoped lang="less">
    .rules {
        width: 100%;
        max-width: 767px;
        margin: 0 auto;
        height: 100%;
        padding-top: 48px;
    }

    .page-main {
        padding: 15px;
        padding-bottom: 71px;
        font-family: "PingFang SC";
        font-size: 12px;
        font-style: normal;
        font-weight: 400;
        line-height: 22px;

        h3 {
            font-weight: 500;
        }

        .text {
            padding-bottom: 20px;
        }
    }
</style>