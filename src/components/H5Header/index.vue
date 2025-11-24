<template>
    <div class="h5-header">
        <div @click="goBack" class="h5-back">
            <img v-if="isDark" src="@/assets/aiQuant/h5/backWhite.svg" alt="h5-header-left" />
            <img v-else src="@/assets/aiQuant/h5/back.svg" alt="h5-header-left" />
        </div>
        <div v-if="title" class="h5-title">{{ title }}</div>
        <!-- 右侧插槽 -->
        <div>
            <slot name="right"></slot>
        </div>
    </div>
</template>

<script>
    import { backToHome } from '@/lib/utils/native.js';
    export default {
        name: 'H5Header',
        inject: ['isDark'],
        props: {
            title: {
                type: String,
                default: ''
            },
            isBack: {
                type: Boolean,
                default: true
            }
        },
        methods: {
            goBack() {
                console.log(this.isBack, "isBack");
                if (!this.isBack) {
                    backToHome();
                } else {
                    this.$router.back();
                }
            }
        }
    }
</script>

<style lang="less" scoped>
    .h5-header {
        position: fixed;
        top: 0;
        left: 50%;
        z-index: 10;
        transform: translateX(-50%);
        width: 100vw;
        height: 48px;
        background-color: var(--ai-bg);
        color: var(--ai-color);
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 10px;
        box-sizing: border-box;

        .h5-back {
            width: 20px;
            height: 20px;
            cursor: pointer;

            img {
                width: 100%;
                height: 100%;
            }
        }

        .h5-title {
            max-width: 80%;
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            font-size: 20px;
            font-weight: 600;
            color: var(--ai-color);
            text-align: center;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            color: var(--ai-color);
            font-family: "PingFang SC";
            font-size: 18px;
            font-style: normal;
            font-weight: 600;
            line-height: 22px;
        }
    }
</style>