<template>
  <div class="text_tip_container">
    <!-- 买 -->
    <div class="bottom_section" v-if="buyOrSell == 1">
      <!-- 待付款 -->
      <div class="list" v-if="status == 1">
        <div class="li" v-for="(item, index) in tipList" :key="index">
          <div class="tit">
            <span class="dian"></span>
            <div class="text">{{ item.tit }}</div>
          </div>
          <div class="desc">
            {{ item.desc }}
          </div>
        </div>
      </div>

      <!-- 已付款-不可申诉状态 -->
      <div class="list" v-if="status == 2 && canAppeal > 0">
        <div class="li" v-for="(item, index) in tipList2" :key="index">
          <div class="tit">
            <span class="dian"></span>
            <div class="text">{{ item.tit }}</div>
          </div>
          <div class="desc">
            {{ item.desc }}
          </div>
        </div>
      </div>

      <!-- 已付款-可申诉状态 -->
      <div class="list" v-if="status == 2 && canAppeal == 0">
        <div class="li" v-for="(item, index) in tipList3" :key="index">
        <!-- <div class="li" v-for="(item, index) in tipList2" :key="index"> -->
          <div class="tit">
            <span class="dian"></span>
            <div class="text">{{ item.tit }}</div>
          </div>
          <div class="desc">
            {{ item.desc }}
          </div>
        </div>
      </div>

      <!-- 申诉提示 -->
      <div class="list" v-if="status == 4">
        <div class="li" v-for="(item, index) in tipList3" :key="index">
          <div class="tit">
            <span class="dian"></span>
            <div class="text">{{ item.tit }}</div>
          </div>
          <div class="desc">
            {{ item.desc }}
          </div>
        </div>
      </div>

      <!-- 订单已完成 -->
      <div class="list" v-if="status == 3">
        <div class="li" v-for="(item, index) in tipList4" :key="index">
          <div class="tit">
            <span class="dian"></span>
            <div class="text">{{ item.tit }}</div>
          </div>
          <div class="desc">
            {{ item.desc }}
            <span
              v-if="index == tipList4.length - 1"
              class="desc"
              style="color:var(--font-primary-color); cursor: pointer"
              @click.stop="toOrderList()"
              >{{$t('tiptext.t57')}}</span
            >
          </div>
        </div>
      </div>

      <!-- 订单已取消 -->
      <div class="list" v-if="status == 0">
        <div class="li" v-for="(item, index) in tipList5" :key="index">
          <div class="tit">
            <span class="dian"></span>
            <div class="text">{{ item.tit }}</div>
          </div>
          <div class="desc">
            {{ item.desc }}
          </div>
        </div>
      </div>
    </div>
    <!-- 卖 -->
    <div class="bottom_section" v-if="buyOrSell == 2">
      <!-- 订单已取消 -->
      <div class="list" v-if="status == 0">
        <div class="li" v-for="(item, index) in tipList5" :key="index">
          <div class="tit">
            <span class="dian"></span>
            <div class="text">{{ item.tit }}</div>
          </div>
          <div class="desc">
            {{ item.desc }}
          </div>
        </div>
      </div>
      <!-- 待付款 -->
      <div class="list" v-if="status == 1">
        <div class="li" v-for="(item, index) in sellTipList" :key="index">
          <div class="tit">
            <span class="dian"></span>
            <div class="text">{{ item.tit }}</div>
          </div>
          <div class="desc">
            {{ item.desc }}
          </div>
        </div>
      </div>

      <!-- 已付款- -->
      <div class="list" v-if="status == 2">
        <div class="li" v-for="(item, index) in sellTipList2" :key="index">
          <div class="tit">
            <span class="dian"></span>
            <div class="text">{{ item.tit }}</div>
          </div>
          <div class="desc">
            {{ item.desc }}
          </div>
        </div>
      </div>
      <!-- 订单已完成 -->
      <div class="list" v-if="status == 3">
        <div class="li" v-for="(item, index) in tipList4" :key="index">
          <div class="tit">
            <span class="dian"></span>
            <div class="text">{{ item.tit }}</div>
          </div>
          <div class="desc">
            {{ item.desc }}
            <span
              v-if="index == tipList4.length - 1"
              class="desc"
              style="color:var(--font-primary-color); cursor: pointer"
              @click.stop="toOrderList()"
              >{{$t('tiptext.t57')}}</span
            >
          </div>
        </div>
      </div>

      <!-- 申诉提示 -->
      <div class="list" v-if="status == 4">
        <div class="li" v-for="(item, index) in tipList3" :key="index">
          <div class="tit">
            <span class="dian"></span>
            <div class="text">{{ item.tit }}</div>
          </div>
          <div class="desc">
            {{ item.desc }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    isMerchant: {
      type: Boolean,
      default: false,
    },
    buyOrSell: {
      type: [Number, String],
      default: 1,
    },
    canAppeal: {
      type: [Number, String],
      default: 0,
    },
    // tipList: {
    //   type: Array,
    //   default: () => {
    //     return []
    //   }
    // }
    status: {
      type: Number,
      default: 1,
    },
  },
  data() {
    return {
      // 买
      tipList: [
        {
          tit: this.$t('tiptext.t1'),
          desc: this.$t('tiptext.t2'),
        },
        {
          tit: this.$t('tiptext.t3'),
          desc: this.$t('tiptext.t4'),
        },
        {
          tit: this.$t('tiptext.t5'),
          desc: this.$t('tiptext.t6'),
        },
        {
          tit: this.$t('tiptext.t7'),
          desc: this.$t('tiptext.t8'),
        },
        {
          tit: this.$t('tiptext.t9'),
          desc: this.$t('tiptext.t10'),
        },
      ],
      tipList2: [
        {
          tit: this.$t('tiptext.t11'),
          desc: this.$t('tiptext.t12'),
        },
        {
          tit: this.$t('tiptext.t13'),
          desc: this.$t('tiptext.t14'),
        },
        {
          tit: this.$t('tiptext.t15'),
          desc: this.$t('tiptext.t16'),
        },
        {
          tit: this.$t('tiptext.t17'),
          desc: this.$t('tiptext.t18'),
        },
      ],
      tipList3: [
        {
          tit: this.$t('tiptext.t19'),
          desc: this.$t('tiptext.t20'),
        },
        {
          tit: this.$t('tiptext.t21'),
          desc: this.$t('tiptext.t22'),
        },
        {
          tit: this.$t('tiptext.t23'),
          desc: this.$t('tiptext.t24'),
        },
        {
          tit: this.$t('tiptext.t25'),
          desc:this.$t('tiptext.t26'),
        },
        {
          tit: this.$t('tiptext.t27'),
          desc: this.$t('tiptext.t28'),
        },
      ],
      //订单完成
      tipList4: [
        {
          tit: this.$t('tiptext.t29'),
          desc: this.$t('tiptext.t30'),
        },
        {
          tit: this.$t('tiptext.t31'),
          desc: this.$t('tiptext.t32'),
        },
      ],
      // 订单取消
      tipList5: [
        {
          tit: this.$t('tiptext.t33'),
          desc: this.$t('tiptext.t34'),
        },
        {
          tit: this.$t('tiptext.t35'),
          desc: this.$t('tiptext.t36'),
        },
        {
          tit:this.$t('tiptext.t37'),
          desc: this.$t('tiptext.t38'),
        },
        {
          tit: this.$t('tiptext.t39'),
          desc: this.$t('tiptext.t40'),
        },
      ],

      // 卖
      sellTipList: [
        {
          tit: this.$t('tiptext.t41'),
          desc: this.$t('tiptext.t42'),
        },
        {
          tit: this.$t('tiptext.t43'),
          desc: this.$t('tiptext.t44'),
        },
        {
          tit: this.$t('tiptext.t45'),
          desc: this.$t('tiptext.t46'),
        },

        {
          tit: this.$t('tiptext.t47'),
          desc: this.$t('tiptext.t48'),
        },
      ],
      sellTipList2: [
        {
          tit: this.$t('tiptext.t49'),
          desc: this.$t('tiptext.t50'),
        },
        {
          tit: this.$t('tiptext.t51'),
          desc: this.$t('tiptext.t52'),
        },
        {
          tit: this.$t('tiptext.t53'),
          desc: this.$t('tiptext.t54'),
        },
        {
          tit: this.$t('tiptext.t55'),
          desc: this.$t('tiptext.t56'),
        },
      ],
    };
  },
  methods: {
    toOrderList() {
      if (this.isMerchant) {
        this.$router.push({
          path: "/order/businessOrder",
          query: { from: "finish" },
        });
      } else {
        this.$router.push({ path: "/order/index", query: { from: "finish" } });
      }
    },
  },
};
</script>
<style  lang="less">
.text_tip_container {
  .bottom_section {
    margin-top: 24px;
    width: 100%;
    .list {
      width: 100%;
      .li {
        margin-bottom: 16px;
        &:last-child {
          margin-bottom: 0;
        }

        .tit {
          margin-bottom: 8px;
          width: 100%;
          display: flex;
          align-items: center;
          .dian {
            /* margin-right: 14px;
            width: 4px;
            height: 4px; */
            border-radius: 2px;
            /* background-color: #5cfae4; */
          }
          .text {
            //   height: 12px;
            font-size: 12px;

            font-weight: 500;
            // color: #ecf1ff;
            color: #999999;
            // line-height: 12px;
          }
        }
      }
      .desc {
        // height: 36px;
        font-size: 12px;

        font-weight: 500;
        // color: #ecf1ff;
        color: #999999;
        // line-height: 18px;
      }
    }
  }
}
</style>
