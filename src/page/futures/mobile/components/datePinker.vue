<template>
  <div
    class="overlay"
    v-show="show"
    :class="{ 'fa-style': $store.state.app.language === 'fa' }"
  >
    <div
      class="trade-panel"
      :class="{ show: show }"
      :style="show ? 'min-height:10.6667rem' : ''"
      v-loading="isLoading"
    >
      <div class="close-button" @click.stop="close">
        <i class="el-icon-close close-img"></i>
      </div>
      <div class="content-buts">
        <div class="title">{{ $t("futurePhone.时间筛选") }}</div>
      </div>
      <div class="content">
        <div class="search bm bm-acc">
          <div
            class="date-s bm bm-ac bm-pc"
            :class="{ active: dateActive == date.value }"
            v-for="date in searchList"
            :key="date.value"
            @click="dateSelect(date)"
          >
            {{ date.label }}
          </div>
        </div>
        <div class="date-input bm bm-ac">
          <el-input
            v-model="startDate"
            :placeholder="$t('bankTransfer.order.t38')"
            @focus="changeDate('1')"
            clearable
          />
          <span>-</span>
          <el-input
            v-model="endDate"
            :placeholder="$t('bankTransfer.order.t39')"
            @focus="changeDate('2')"
            clearable
          />
        </div>
        <div class="date-select-box">
          <van-datetime-picker
            ref="datePickerRef"
            v-model="currentDate"
            type="date"
            title="选择年月日"
            :visible-item-count="5"
            item-height="0.7467rem"
            :show-toolbar="false"
            :min-date="minDate"
            @change="datetimeChange"
          />
        </div>
      </div>
      <div class="btns bm bm-pj">
        <div class="btn btn1 bm bm-ac bm-pc" @click="reset">
          {{ $t("el.table.resetFilter") }}
        </div>
        <div class="btn btn2 bm bm-ac bm-pc" @click="sure">
          {{ $t("spot.确认") }}
        </div>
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
import Vue from "vue";
import { DatetimePicker } from "vant";
import "vant/lib/datetime-picker/style";
Vue.use(DatetimePicker);

export default {
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    data: {
      type: Object,
      default: () => {}
    }
  },
  components: {
    vueSlider
    // DatetimePicker
  },
  data() {
    return {
      show: false,
      isLoading: false,
      dateActive: "0",
      startDate: null,
      endDate: null,
      activeDate: "startDate",
      searchList: [
        {
          label: "近7天",
          value: "0"
        },
        {
          label: "近30天",
          value: "1"
        },
        {
          label: "近120天",
          value: "2"
        }
      ],
      minDate: new Date(1990, 0, 1),
      // maxDate: null,
      currentDate: new Date()
    };
  },

  watch: {
    isShow(val) {
      this.show = val;
      if (val) {
        this.dateActive = "-1";
        this.activeDate = "startDate";
        this.currentDate = new Date();
        if (this.data.startDate) {
          this.startDate = timestampToTimeByFormat(
            new Date(this.data.startDate),
            "yyyy/MM/dd"
          );
        }
        if (this.data.endDate) {
          this.endDate = timestampToTimeByFormat(
            new Date(this.data.endDate),
            "yyyy/MM/dd"
          );
        }
      }
    },
    activeDate: {
      handler(val) {
        if (val === "endDate" && this.startDate) {
          let time = timestampToTimeByFormat(
            new Date(this.startDate).getTime(),
            "yyyy,MM,dd"
          );
          this.minDate = new Date(time);
        } else {
          this.minDate = new Date(1990, 0, 1);
        }
      }
    }
  },
  created() {},
  methods: {
    dateSelect(date) {
      this.dateActive = date.value;
      let n = 0;
      switch (date.value) {
        case "0":
          n = 7;
          break;
        case "1":
          n = 30;
          break;
        case "2":
          n = 120;
          break;
        default:
          n = 7;
          break;
      }
      this.startDate = timestampToTimeByFormat(
        this.getTimestampForNDaysAgo(n),
        "yyyy/MM/dd"
      );
      this.endDate = timestampToTimeByFormat(
        new Date().getTime(),
        "yyyy/MM/dd"
      );
    },
    changeDate(type) {
      if (type == "2") {
        this.activeDate = "endDate";
        if (!this.startDate) {
          this.$message.error(this.$t("futurePhone.请先选择开始时间"));
        }
      } else {
        this.activeDate = "startDate";
      }
    },
    datetimeChange(date) {
      this.dateActive = -1;
      if (this.activeDate == "startDate") {
        this.endDate = "";
      }

      this[this.activeDate] = timestampToTimeByFormat(
        new Date(this.currentDate).getTime(),
        "yyyy/MM/dd"
      );
    },
    // 获取n天前的时间
    getTimestampForNDaysAgo(n) {
      const now = new Date();
      now.setDate(now.getDate() - n); // 直接在Date对象上减去天数
      return now.getTime(); // 返回时间戳
    },
    reset() {
      this.startDate = this.data.startDate;
      this.endDate = this.data.endDate;
      this.currentDate = new Date();
      this.dateActive = "-1";
    },
    sure() {
      this.$emit("sure", {
        startDate: this.startDate,
        endDate: this.endDate
      });
    },
    close() {
      this.$emit("close");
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

  .trade-panel.show {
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
  .content {
    margin-top: 0.32rem;
    padding: 0 0.4rem;
    .search {
      .date-s {
        height: 0.64rem;
        background: #fff;
        border-radius: 0.0533rem;
        font-size: 0.32rem;
        color: #8d93a6;
        line-height: 0.4267rem;
        font-weight: 500;
        padding: 0.1067rem 0.4rem;
        margin-left: 0.5333rem;
        &:first-of-type {
          margin-left: 0;
        }
      }
      .active {
        background: #eef1f8;
        color: #04091a;
      }
    }
    .date-input {
      margin-top: 0.4267rem;
      > span {
        padding: 0 0.1867rem;
      }
    }
    .date-select-box {
      margin-top: 0.4267rem;
      /deep/.van-picker-column__item {
        height: 0.7467rem !important;
      }
    }
  }
  .btns {
    margin-top: 0.6933rem;
    padding: 0 0.4rem;
    .btn {
      flex: 0 0 calc(50% - 0.1333rem);
    }
    .btn1 {
      height: 1.0667rem;
      background: #eef1f8;
      border-radius: 0.16rem;
      font-weight: 500;
      font-size: 0.3733rem;
      color: #04091a;
      line-height: 0.5333rem;
      text-align: center;
    }
    .btn2 {
      height: 1.0667rem;
      background: #0053ff;
      border-radius: 0.16rem;
      font-size: 0.3733rem;
      color: #ffffff;
      line-height: 0.4533rem;
      text-align: center;
      font-weight: 500;
    }
  }
}
.fa-style {
  .close-button {
    left: 0.4267rem;
    right: inherit;
  }
  .trade-panel {
    .content {
      .search {
        .date-s {
          margin: 0 0.5333rem 0 0;
          &:first-of-type {
            margin: 0;
          }
        }
      }
    }
  }
}
</style>
