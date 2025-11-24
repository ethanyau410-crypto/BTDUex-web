<template>
  <div>

    <Head :title="$t('bankTransfer.t22')" />
    <div class="maxWidth sides">
      <div class="orders">
        <div class="forms">
          <!-- nick 只支持USDT,筛选框无用 -->
          <!-- <div>
            <div class="lb">{{ $t('bankTransfer.order.t21') }}</div>
            <el-select :placeholder="$t('bankTransfer.order.t22')" v-model="formData.coin" clearable @change="onSearch()">
              <el-option v-for="item in cryptoOption" :key="item.value" :value="item.value" :label="item.label" />
            </el-select>
          </div> -->
          <div>
            <div class="lb">{{ $t('bankTransfer.order.t23') }}</div>
            <el-select :placeholder="$t('bankTransfer.order.t22')" v-model="formData.status" clearable
              @change="onSearch()">
              <el-option v-for="item in statusOption" :key="item.value" :value="item.value" :label="item.label" />
            </el-select>
          </div>
          <div>
            <div class="lb">{{ $t('bankTransfer.order.t24') }}</div>
            <el-date-picker type="daterange" range-separator="~" :start-placeholder="$t('bankTransfer.order.t38')"
              :end-placeholder="$t('bankTransfer.order.t39')" format="yyyy-MM-dd" value-format="yyyy-MM-dd"
              v-model="formData.time" @change="onSearch()" />
          </div>
        </div>
        <ul class="list">
          <li class="thead">
            <div>{{ $t('bankTransfer.order.t31') }}</div>
            <div>{{ $t('bankTransfer.order.t32') }}</div>
            <div>{{ $t('bankTransfer.order.t33') }}</div>
            <div class="f2">{{ $t('bankTransfer.order.t34') }}</div>
            <div class="f2">{{ $t('bankTransfer.order.t35') }}</div>
            <div class="tr">{{ $t('bankTransfer.order.t36') }}</div>
          </li>
          <li v-for="item in list" :key="item.orderNo">
            <div>
              <router-link :to="`/${$i18n.locale}/bankTransfer/orderDetail/${item.orderNo}`">{{ item.orderNo }}</router-link>
            </div>
            <div>{{ item.orderType }}</div>
            <div>{{ statusMap[item.status] || '-' }}</div>
            <div class="f2">{{ item.amount }} {{ item.coinFiat }}</div>
            <div class="f2">{{ item.coinAmount }} {{ item.coinUnit }}</div>
            <div class="tr">{{ item.createTime | getTime }}</div>
          </li>
        </ul>
        <div class="noData" v-if="list.length == 0">{{ $t('bankTransfer.order.t37') }}</div>
        <div class="groupPage">
          <el-pagination layout="prev, pager, next" hide-on-single-page :total="total"
            :current-page.sync="formData.pageModel.pageNo" @current-change="getOrders()">
          </el-pagination>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Head from './components/header.vue';
import moment from 'moment';

export default {
  components: {
    Head,
  },
  data() {
    return {
      cryptoOption: [
        {
          value: this.$t('bankTransfer.order.t25'),
          label: this.$t('bankTransfer.order.t25')
        }
      ],
      statusOption: [
        {
          value: 0,
          label: this.$t('bankTransfer.order.t15')
        },
        {
          value: 1,
          label: this.$t('bankTransfer.order.t28')
        },
        {
          value: 2,
          label: this.$t('bankTransfer.order.t29')
        },
        {
          value: 3,
          label: this.$t('bankTransfer.order.t30')
        }
      ],
      formData: {
        coin: '',
        status: '',
        time: [],
        pageModel: {
          pageNo: 1,
          pageSize: 10
        }
      },
      statusMap: {
        0: this.$t('bankTransfer.order.t15'),
        1: this.$t('bankTransfer.order.t28'),
        2: this.$t('bankTransfer.order.t29'),
        3: this.$t('bankTransfer.order.t30')
      },
      list: [],
      total: 0,
    }
  },
  filters: {
    getTime(ns) {
      if (!ns) return '-';

      return moment(ns).format('yyyy-MM-DD HH:mm:ss');
    }
  },
  created() {
    this.getOrders();
  },
  methods: {
    async getOrders() {
      const formData = { ...this.formData };
      if (formData.time && formData.time.length > 0) {
        const [v1, v2] = formData.time;
        formData.timeStart = v1;
        formData.timeEnd = v2;
      }

      const { data } = await this.$Server.post('/web/card/order/list', formData);
      this.list = data.data.content;
      this.total = data.data.totalElements;
    },
    onSearch() {
      this.formData.pageModel.pageNo = 1;
      this.getOrders();
    }
  }
};
</script>

<style lang="less" scoped>
.orders {
  padding-bottom: 40px;
}

.forms {
  display: flex;
  gap: 24px;
  margin-top: 24px;

  .lb {
    font-size: 14px;
    color: rgba(0, 0, 0, 0.45);
    margin-bottom: 8px;
  }

  /deep/ .el-select,
  /deep/ .el-date-editor {
    border-radius: 20px;
    background: rgba(31, 19, 19, 0.04);
    border: none;

    input {
      border: none;
      font-size: 14px;
      color: rgba(0, 0, 0, 0.85);
      background: transparent;
    }
  }

  /deep/ .el-select {
    width: 160px;

    .el-icon-arrow-up {
      background: url('~@/assets/imgsV1/icon-select.png') center center / 14px no-repeat;
      transform: rotate(0);

      &.is-reverse {
        transform: rotate(180deg);
      }

      &::before {
        content: '';

      }
    }
  }

  /deep/ .el-date-editor {
    width: 240px;
    position: relative;

    .el-range__icon {
      position: absolute;
      right: 5px;
    }

    &:hover .el-icon-date {
      display: none;
    }
  }
}

.list {
  margin-top: 4px;

  li {
    display: flex;
    align-items: center;
    height: 66px;
    font-size: 14px;
    color: rgba(0, 0, 0, 0.85);
    border-bottom: 1px solid #F4F6F8;

    a {
      text-decoration: underline;
    }

    .tr {
      text-align: right;
    }

    &>div {
      flex: 1;

      &.f2 {
        flex: 1.5;
      }
    }


    &.thead {
      height: 49px;
      color: rgba(0, 0, 0, 0.45);
    }
  }
}

.noData {
  text-align: center;
  font-size: 16px;
  color: #ccc;
  font-weight: bold;
  padding: 100px 0;
}

.groupPage {
  margin-top: 20px;
}
</style>
