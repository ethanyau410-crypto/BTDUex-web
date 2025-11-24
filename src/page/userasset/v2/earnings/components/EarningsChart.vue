<template>
  <div class="earnings-chart">
    <div class="chart-header">
      <!-- 时间周期按钮组 -->
      <div class="time-tabs">
        <button 
          v-for="period in periodOptions" 
          :key="period.value"
          :class="['time-tab', { active: selectedPeriod === period.value }]"
          @click="handlePeriodChange(period.value)"
        >
          {{ period.label }}
        </button>
      </div>
    </div>
    
    <!-- ✅ 如果没有数据，显示自定义组件 -->
    <div
      class="chart-no-data-container"
      :style="{
        height: chartHeight + 'px',
      }"
      v-loading="loading"
      v-show="isEmptyData">
      <listnone :text="$t('invite.noData')" class="chart-no-data" />
    </div>
    
    <!-- ECharts图表容器 -->
    <div
      ref="chartContainer" 
      class="chart-container"
      :style="{
        height: chartHeight + 'px',
        opacity: this.chartData.length
      }"
      v-loading="loading"
    ></div>
  </div>
</template>

<script>
// 导入本地安装的ECharts
import * as echarts from 'echarts';
import listnone from '@/components/base/listnone.vue';
import moment from 'moment';
function throttle(fn, delay = 300) {
  let last = 0;
  let timer = null;
  return function (...args) {
    const now = Date.now();
    if (now - last < delay) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        last = now;
        fn.apply(this, args);
      }, delay);
    } else {
      last = now;
      fn.apply(this, args);
    }
  };
}
export default {
  name: 'EarningsChart',
  props: {
    selectedPeriod: {
      type: String,
      default: '1日'
    },
    chartData: {
      type: Array,
      default: () => []
    }
  },
  components: {
    listnone
  },
  data() {
    return {
      chartInstance: null,
      chartHeight: 400,
      periodOptions: [
        { label: this.$t('time.1日'), value: '1日' },
        { label: this.$t('time.1周'), value: '1周' },
        { label: this.$t('time.1月'), value: '1月' },
        { label: this.$t('time.半年'), value: '半年' }
      ],
      loading: false,
      symbol: '',
    };
  },
  computed: {
    currentChartData() {
      if (!Array.isArray(this.chartData) || this.chartData.length === 0) {
        return { xAxisData: [], seriesData: [] };
      }

      const formatDate = (timestamp) => {
        const d = new Date(timestamp);
        if (this.selectedPeriod === '1日') {
          return d.toLocaleTimeString('zh-CN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          });
        } else {
          return `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`;
        }
      };

      const total = this.chartData.length;
      const allSeriesData = this.chartData.map(item => item.amount);
      const allXAxisData = this.chartData.map(item => formatDate(item.xDate));
      if (this.chartData[0]){
        this.symbol = this.chartData[0].symbol;
      }

      let xAxisData = [];

      if (total <= 10) {
        // ✅ 少于等于10条，全部展示
        xAxisData = allXAxisData;
      } else {
        // ✅ 超过10条，取9个点：首尾 + 平均分布
        const labelCount = 9;
        const step = (total - 1) / (labelCount - 1);

        const labelIndexes = Array.from({ length: labelCount }, (_, i) =>
          Math.floor(i * step + 0.5) // 向中间靠近，更均匀
        );

        // 保证首尾一定存在
        labelIndexes[0] = 0;
        labelIndexes[labelIndexes.length - 1] = total - 1;

        // 去重并排序
        const uniqueIndexes = Array.from(new Set(labelIndexes)).sort((a, b) => a - b);

        // 根据索引填充x轴
        xAxisData = allXAxisData.map((label, idx) =>
          uniqueIndexes.includes(idx) ? label : ''
        );
      }

      return {
        xAxisData,
        seriesData: allSeriesData
      };
    },
    chartOption() {
      const currentData = this.currentChartData;
      return {
        backgroundColor: 'transparent',
        animation: true,
        animationDuration: 300,
        axisPointer: {
          link: { xAxisIndex: 'all' },
          label: {
            backgroundColor: '#777'
          }
        },
        grid: {
          left: '50px',
          right: '20px',
          top: '30px',
          bottom: '30px'
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: currentData.xAxisData,
          show: false,
          axisLabel: {
            show: true,
            color: '#aaa',
            fontSize: 12,
            interval: 0,
          },
          axisPointer: {
            type: 'line',
            label: {
              show: true,
              backgroundColor: '#07F0FF',
              color: '#000',
              padding: [2, 6],
              borderRadius: 3,
              fontSize: 11,
              fontWeight: 'bold'
            }
          },
          axisLine: {
            show: false
          },
          axisTick: {
            show: false
          },
          splitLine: {
            show: false
          }
        },
        yAxis: {
          type: 'value',
          min: 0,
          max: (() => {
            const maxVal = Math.max(...currentData.seriesData);
            if (!isFinite(maxVal) || maxVal <= 0) {
              return 1; // 默认最小高度
            }
            return Math.ceil(maxVal * 1.05);
          })(),
          interval: null,
          axisLabel: {
            show: true,
            color: '#aaa',
            fontSize: 12,
            formatter: '{value}'
          },
          axisPointer: {
            show: true,
            type: 'line',
            label: {
              show: true,
              backgroundColor: '#07F0FF',
              color: '#000',
              padding: [2, 6],
              borderRadius: 3,
              fontSize: 11,
              fontWeight: 'bold'
            }
          },
          axisLine: {
            show: false
          },
          axisTick: {
            show: false
          },
          splitLine: {
            show: false
          }
        },
        series: [
          {
            name: '价格',
            type: 'line',
            smooth: true,
            data: currentData.seriesData,
            symbol: 'circle',
            symbolSize: 8,
            showSymbol: false, // 平时隐藏圆点
            showAllSymbol: false,
            hoverAnimation: true,
            lineStyle: {
              normal: {
                color: '#07F0FF',
                width: 2
              }
            },
            itemStyle: {
              normal: {
                color: '#07F0FF',
                borderColor: 'rgba(7, 240, 255, 0.01)',
                borderWidth: 4
              }
            },
            areaStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  {
                    offset: 0,
                    color: 'rgba(7, 240, 255, 0.6)'
                  },
                  {
                    offset: 1,
                    color: 'rgba(7, 240, 255, 0.1)'
                  }
                ]
              }
            },
            emphasis: {
              focus: 'series',
              scale: true,
              showSymbol: true,
              symbol: 'circle',
              symbolSize: 25,
              itemStyle: {
                color: '#fff',
                borderColor: '#07F0FF',
                borderWidth: 4,
                shadowColor: 'rgba(7, 240, 255, 0.8)',
                shadowBlur: 15
              }
            }
          }
        ],
        tooltip: {
          trigger: 'axis',
          triggerOn: 'mousemove',
          position: function (point, params, dom, rect, size) {
            // 调整位置，为小三角留出空间
            return [point[0] - size.contentSize[0] / 2, point[1] - size.contentSize[1] - 16];
          },
          backgroundColor: 'transparent', // 设置为透明，使用自定义背景
          borderWidth: 0,
          padding: 0,
          textStyle: {
            color: '#fff',
            fontSize: 12,
            lineHeight: 16
          },
          extraCssText: 'border-radius: 6px;',
          formatter: (params) => {
            const currentItem = params[0];
            const xIndex = currentItem.dataIndex;
            const originalData = this.chartData[xIndex] || {};
            return `
              <div style="
                position: relative;
                background: #23262F;
                border-radius: 6px;
                padding: 8px 14px;
                box-shadow: 0 2px 8px rgba(7, 240, 255, 0.3);
              ">
                <div style="
                  position: absolute;
                  top: 100%;
                  left: 50%;
                  transform: translateX(-50%);
                  width: 0;
                  height: 0;
                  border-left: 8px solid transparent;
                  border-right: 8px solid transparent;
                  border-top: 8px solid #23262F;
                "></div>
                
                <div style="font-weight: 600; margin-bottom: 4px; font-size: 12px; white-space: nowrap;">
                  ${moment(originalData.xDate).format('YYYY-MM-DD HH:mm')}
                </div>
                <div style="color: #07F0FF; font-weight: 600; font-size: 13px; white-space: nowrap;">
                  ${this.symbol}${currentItem.value.toLocaleString()}
                </div>
              </div>
            `;
          },
          axisPointer: {
            type: 'cross',
            lineStyle: {
              color: '#07F0FF',
              width: 1,
              type: 'dashed'
            },
            crossStyle: {
              color: '#07F0FF',
              width: 1,
              type: 'dashed'
            }
          }
        }
      };
    },
    isEmptyData() {
      return (
        !Array.isArray(this.chartData) ||
        this.chartData.length === 0 ||
        this.chartData.every(item => item.amount === 0 || item.amount == null)
      );
    },
  },
  mounted() {
    this.$nextTick(() => {
      setTimeout(() => {
        this.initChart();
      }, 0);
    });
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy() {
    if (this.chartInstance) {
      this.chartInstance.dispose();
    }
    window.removeEventListener('resize', this.handleResize);
  },
  methods: {
    initChart() {
      const el = this.$refs.chartContainer;
      if (!el) return;

      const rect = el.getBoundingClientRect();

      // 🚨 如果宽/高为 0，则延迟重试
      if (rect.width === 0 || rect.height === 0) {
        setTimeout(() => this.initChart(), 60);
        return;
      }

      if (this.chartInstance) {
        this.chartInstance.dispose();
      }
      
      this.chartInstance = echarts.init(el);
      this.chartInstance.setOption(this.chartOption);

      // 修复首次渲染尺寸不稳定
      setTimeout(() => this.chartInstance.resize(), 50);
    },

    
    showFallbackChart() {
      // 备用方案：显示简单的占位符
      if (this.$refs.chartContainer) {
        this.$refs.chartContainer.innerHTML = `
          <div style="
            height: 100%; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            color: var(--font-light-gray);
            background: linear-gradient(135deg, rgba(7, 240, 255, 0.1) 0%, rgba(7, 240, 255, 0.05) 100%);
            border-radius: 8px;
          ">
            📊 图表加载中...
          </div>
        `;
      }
    },
    
    handleResize() {
      if (this.chartInstance) {
        this.chartInstance.resize();
      }
    },
    
    updateChart() {
      if (this.chartInstance) {
        this.chartInstance.dispose();
        this.initChart();
      }
    },
    // ✅ 节流版本（包装上面那个）
    throttledUpdateChart: throttle(function() {
      this.updateChart();
    }, 1000),
    
    handlePeriodChange(period) {
      this.$emit('period-change', period);
    }
  },
  
  watch: {
    chartData: {
      handler() {
        this.throttledUpdateChart();
      },
      deep: true
    },
    // currentChartData() {
    //   this.throttledUpdateChart();
    // }
  }
};
</script>

<style scoped>
.chart-no-data-container {
  width: 100%;
  position: absolute;
  z-index: 999;
}
.chart-no-data {
  width: calc(100% - 2px);
  height: calc(100% - 2px);
  padding-top: 0 !important;
  border-radius: 16px;
  background: var(--button-info-bg);
  border: 1px solid var(--border-card-gray);
}
.earnings-chart {
  /* background: var(--background-secondary); */
  border-radius: 12px;
  padding: 20px 0;
  margin-bottom: 20px;
  border: none;
  position: relative;
  z-index: 1;
  /* box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.15); */
}

.chart-header {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 16px;
}

.time-tabs {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-bottom: 10px;
}

.time-tab {
  margin-left: 10px;
  color: var(--font-lang);
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 400;
  transition: all 0.3s;
  border: 1px solid var(--border-grey);
  background: var(--background-pure-white);
}

.time-tab.active {
  background: var(--button-info-bg);
  color: var(--font-white);
}

.chart-container {
  width: 100%;
  min-height: 400px;
  position: relative;
}

/* ECharts容器样式 */
.chart-container > div {
  width: 100% !important;
  height: 100% !important;
}

/* Tooltip箭头样式 - 参考网上方法优化 */
:deep(.echarts-tooltip) {
  position: relative !important;
}

:deep(.echarts-tooltip::after) {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid #1E232A; /* 与tooltip背景色一致，确保能遮盖边框 */
  z-index: 1001;
}

:deep(.echarts-tooltip::before) {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-top: 6px solid var(--primary-color); /* 边框色的三角形 */
  z-index: 1000;
}

@media (max-width: 768px) {
  .earnings-chart {
    padding: 12px;
  }
  
  .chart-container {
    min-height: 300px;
  }
  
  .time-tabs {
    justify-content: center;
    gap: 8px;
  }
  
  .time-tab {
    font-size: 11px;
    padding: 3px 6px;
    margin-left: 0;
  }
}
</style>
