<template>
  <div class="overlay" v-show="show">
    <div class="trade-panel" :class="{ show: show }" v-loading="isLoading">
      <div class="close-button" @click.stop="close">
        <i class="el-icon-close close-img"></i>
      </div>
      <div class="content-buts">
        <div class="title">{{ $t("spot.调整杠杆") }}</div>
      </div>
      <div class="content">
        <div class="mulinput">
          <el-input-number
            v-model="mulNum"
            @change="handleChangeBar"
            :min="1"
            :max="maxMul"
            label="x"
          ></el-input-number>
        </div>
        <vue-slider
          ref="slider3"
          v-bind="demo9"
          v-model="mulNum"
          :marks.sync="marks"
          :max="maxMul"
          :tooltip-formatter="formatTooltip2"
          @change="handleChangeBar"
        >
          <!-- <template slot="label" slot-scope="{ label, active }">
            <span :class="['custom-label', { active }]" v-if="label % 25 === 0">
              {{ label }}
            </span>
          </template> -->
        </vue-slider>
        <div class="mul-tips">
          <div class="bm">
            <span>{{ $t("future.Maximum") }}: </span
            ><span
              ><b>{{ mount ? mount : "--" }}</b
              >USDT</span
            >
          </div>
          <div class="tips">
            {{ $t("futurePhone.杠杆调整将同时影响当前仓位和挂单的杠杆") }}
          </div>
        </div>
      </div>
      <div class="btn bm bm-ac bm-pc" @click="cancelMul">
        {{ $t("spot.确认") }}
      </div>
    </div>
  </div>
</template>
<script>
//slider 滑块
import vueSlider from "vue-slider-component";
import "vue-slider-component/theme/default.css";
import { timestampToTimeByFormat } from "@/lib/utils/date.js";
// 浮点数计算方法
import computeFloatNum from "@/lib/utils/floatNumCompute";
// 弹窗
export default {
  props: {
    showMul: {
      type: Boolean,
      default: false
    },
    mul: {
      type: Number | String,
      default: 5
    }
  },
  components: {
    vueSlider
  },
  data() {
    return {
      show: false,
      isLoading: false,
      mulNum: 5, //杠杆默认值
      maxMul: 125, //杠杆最大值
      marksNum: {
        0: "0%",
        25: "25%",
        50: "50%",
        75: "75%",
        100: "100%"
      },
      marks: {
        1: "1x",
        25: "25x",
        50: "50x",
        75: "75x",
        100: "100x",
        125: "125x"
      }, //杠杆默认标记
      mount: 0, //可开数量
      demo9: {
        height: 2,
        dotSize: 12,
        contained: true,

        min: 1,
        show: true,
        useKeyboard: true,
        // tooltip: 'always',
        tooltipDir: ["bottom", "top"],
        // enableCross: false,
        // mergeFormatter: '¥{value1} ~ ¥{value2}',

        tooltipStyle: {
          backgroundColor: "var(--background-primary-color)",
          borderColor: "var(--border-primary-color)"
        },
        processStyle: {
          backgroundColor: "var(--background-primary-color)"
        },
        piecewiseLabel: true
      }
    };
  },

  watch: {
    showMul(val) {
      this.show = val;
      this.mulNum = this.mul;
    },
    mul: {
      handler(val) {
        this.mulNum = val;
      },
      immediate: true
    }
  },
  created() {
    let isHasCoinInfo = JSON.parse(localStorage.getItem("coinInfo"));
    if (isHasCoinInfo) {
      this.infodata = isHasCoinInfo;
      this.resetData(isHasCoinInfo);
    }
  },
  methods: {
    handleChangeBar(val) {
      // this.mountFormat(val);
    },

    formatTooltip2(val) {
      val = parseFloat(val.toFixed(2));
      return val + "x";
    },
    resetData(data) {
      this.mulMaxMark(data.maxMul);

      this.formReset();
    },
    mulMaxMark(val) {
      //计算杠杆倍数分段
      let marks = {};
      let step = val / 5;
      for (let i = 0; i <= val; i++) {
        if (i % step === 0) {
          if (i == 0) {
            marks[i + 1] = `${i + 1}x`;
          } else {
            marks[i] = `${i}x`;
          }
        }
      }
      this.marks = marks;
      this.maxMul = val;
      // this.$forceUpdate()   // 强制刷新视图
    },
    cancelMul() {
      this.$emit("cancelMul", this.mulNum);
    },
    close() {
      this.$emit("closeSybol");
    }
  }
};
</script>
<style scoped lang="less">
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 99;
  /*    display: flex;
    justify-content: center;
    align-items: center;*/
  opacity: 1; // 添加这一行
  transition: opacity 0.3s ease-in-out; // 添加这一行
  &.hide {
    opacity: 0; // 添加这一行
  }
  .trade-panel {
    position: fixed;
    bottom: 0;
    width: 100%;
    height: 0;
    background: white;
    display: flex;
    flex-direction: column;
    transition: height 0.3s ease-in-out;
    border-radius: 0.2133rem 0.2133rem 0rem 0rem;
    .content-buts {
      margin-top: 0rem;
      padding: 0.4533rem 0.4267rem 0.4267rem 0.4267rem;
      // height: 1.3867rem;
      display: flex;
      align-items: center;
      .title {
        font-size: 0.4267rem;
        color: #04091a;
        line-height: 0.5067rem;
        font-weight: 500;
      }
    }
  }
  .content {
    padding: 0 0.4rem;
    .mulinput {
      text-align: center;
      margin-bottom: 0.32rem;
      /deep/.el-input__inner {
        text-align: center;
        font-size: 0.4267rem;
        background: #f5f7fa;
        border: 0;
      }
      .el-input-number {
        width: 100%;
      }
      /deep/ .el-input-number__decrease {
        border: 0;
        color: #8d93a6;
      }
      /deep/ .el-input-number__decrease.is-disabled {
        border: 0;
        color: #c0c4cc;
      }
      /deep/ .el-input-number__increase {
        border: 0;
        color: #8d93a6;
      }
      /deep/ .el-input-number__increase.is-disabled {
        border: 0;
        color: #c0c4cc;
      }
      /deep/.el-input-number__decrease:hover,
      /deep/.el-input-number__increase:hover {
        color: var(--font-primary-color);
      }
      /deep/.el-input-number__decrease:hover:not(.is-disabled)
        ~ .el-input
        .el-input__inner:not(.is-disabled),
      /deep/.el-input-number__increase:hover:not(.is-disabled)
        ~ .el-input
        .el-input__inner:not(.is-disabled) {
        border-color: var(--border-primary-color);
      }
    }
    .vue-slider {
      width: auto !important;
      margin-bottom: 0.8533rem;
      color: #e7e9f2;
    }
    .mul-tips {
      // margin-top: 0.32rem;
      // justify-content: space-between;

      font-size: 0.32rem;
      color: #8d93a6;
      line-height: 0.4267rem;
      .tips {
        margin-top: 0.2133rem;
      }
    }
  }
  .btn {
    width: calc(100% - 0.8rem);
    height: 1.0667rem;
    background: #0053ff;
    border-radius: 0.16rem;
    font-size: 0.3733rem;
    color: #ffffff;
    line-height: 0.4533rem;
    margin: 0.64rem auto 0 auto;
  }
  .trade-panel.show {
    min-height: 7.4667rem; /* 2/3 of the viewport height */
    overflow-y: auto;
  }
  .close-button {
    position: absolute;
    top: 0.5333rem;
    right: 0.4267rem;
    cursor: pointer;
    .close-img {
      font-size: 0.4533rem;
      color: #8d93a6;
      font-weight: 700;
    }
  }
}
</style>
