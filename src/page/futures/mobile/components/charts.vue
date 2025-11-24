<template>
  <div class="m-chart" ref="chart"></div>
</template>

<script>
import { createChart } from "lightweight-charts";
export default {
  name: "lightWeightChart",
  props: {
    tickerRes: {
      type: Object,
      default: () => ({})
    },
    coinInfo: {
      type: Object,
      default: () => ({})
    },

    klineData: {
      type: Object,
      default: () => ({})
    },
    depthPrice: {
      type: Object,
      default: () => ({})
    },
    symbolData: {
      type: Object,
      default: () => ({})
    },
    chartReset: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      kdata: [
        { value: 0, time: 1642425322 },
        { value: 8, time: 1642511722 },
        { value: 10, time: 1642598122 },
        { value: 20, time: 1642684522 },
        { value: 3, time: 1642770922 },
        { value: 43, time: 1642857322 },
        { value: 41, time: 1642943722 },
        { value: 43, time: 1643030122 },
        { value: 56, time: 1643116522 },
        { value: 46, time: 1643202922 }
      ],
      chart: null,
      lineSeries: null,
      lineColor: "#2eaf70"
    };
  },
  mounted() {
    this.initCharts();
  },
  methods: {
    initCharts() {
      const chartEle = this.$refs.chart;
      let chartOptions = {
        layout: {
          textColor: "black",
          background: { type: "solid", color: "white" }
        },
        height: chartEle.clientHeight,
        width: chartEle.clientWidth,
        lineStyle: {
          lineWidth: 1
        },
        watermark: {
          visible: true,
          fontSize: 24,
          horzAlign: "left",
          vertAlign: "bottom",
          color: "#ddd",
          text: "BTDUex"
        },
        grid: {
          vertLines: {
            color: "#D9D9D9",
            style: 1,
            visible: false
          },
          horzLines: {
            color: "#D9D9D9",
            style: 1,
            visible: false
          }
        },
        priceScale: {
          autoScale: true,
          borderColor: "#D9D9D9",
          visible: false
        },
        timeScale: {
          autoScale: true,
          borderColor: "#D9D9D9",
          visible: false
        },
        layout: {
          textColor: "#bbb",
          fontSize: 12
        }
      };
      this.chart = createChart(chartEle, chartOptions);
      this.lineSeries = this.chart.addLineSeries({
        color: this.lineColor,
        lineWidth: 1.5
      });
      this.lineSeries.setData(this.kdata);
    }
  },
  watch: {
    tickerRes: {
      handler(n, o) {
        let newMsg = n;
        if (newMsg.range && newMsg.range > 0) {
          this.isUp = true;
        } else {
          this.isUp = false;
        }
      },
      deep: true
    },
    isUp: {
      handler(n) {
        if (n) {
          console.log("图表", n);
        }
      }
    },
    coinInfo: {
      handler(n, o) {
        if (n.upRate > 0) {
          this.lineColor = "#2eaf70";
        } else {
          this.lineColor = "#e34949";
        }
        if (this.lineSeries) {
          this.lineSeries = this.chart.addLineSeries({
            color: this.lineColor,
            lineWidth: 1.5
          });
          this.lineSeries.setData(this.kdata);
        }
      },
      deep: true
    }
  }
};
</script>

<style lang="less" scoped>
.m-chart {
  width: 100%;
  height: 5.8667rem;
}
</style>
