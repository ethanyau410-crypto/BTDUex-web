<template>
  <div class="cardBuyCoins_bar">
    <div class="container">
      <div class="left-content">
        <a
          v-for="(item, idx) in links"
          :key="idx"
          :class="{ active: $route.path.indexOf(item.url) != -1 }"
          @click="changeClass(idx, item)"
        >
          <img
            src="@/assets/imgs/cardBuyCoins/order.png"
            class="order-img"
            alt=""
            v-if="item.id == 1 && $route.path.indexOf(item.url) != -1"
          />
          <img
            src="@/assets/imgs/cardBuyCoins/order2.png"
            class="order-img"
            alt=""
            v-if="item.id == 1 && $route.path.indexOf(item.url) == -1"
          />
          {{ item.label }}
        </a>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      links: [
        {
          id: 0,
          label: this.$t("cardBuyCoins.t18"),
          path: "/cardbuycoins/buyCoins",
          url: "cardbuycoins/buyCoins"
        },
        {
          id: 1,
          label: this.$t("cardBuyCoins.t17"),
          path: "/cardbuycoins/coinsOrder",
          url: "/cardbuycoins/coinsOrder"
        }
      ],
      orderList: []
    };
  },
  created() {},
  methods: {
    changeClass(i, item) {
      this.isActive = i;
      this.$router.push({ path: item.path });
    }
  }
};
</script>

<style lang="less" scoped>
.cardBuyCoins_bar {
  width: 100%;
  height: 50px;
  background: #dff0fe;
  // opacity: 0.9;

  .container {
    padding: 0 275px 0 223px;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .left-content {
      display: flex;
      align-items: center;
      width: 100%;
      justify-content: space-between;
      .order-img {
        width: 14px;
        height: 17px;
      }
      a {
        cursor: pointer;
        white-space: nowrap;
        line-height: normal;
        font-size: 14px;
        color: #73799a;
        margin-right: 33px;
        &.active {
          color:var(--font-primary-color);
        }
      }
    }
    .right-content {
      display: flex;
      align-items: center;
      .user-nav {
        display: flex;
        align-items: center;
        // .click_a {
        .active {
          color:var(--font-primary-color) !important;
        }
        // }
        a,
        .a {
          margin: 0 10px;
          font-size: 12px;
          color: #73799a;
          cursor: pointer;
        }

        .order_a {
          position: relative;
          z-index: 8;
          top: 0;
          left: 0;
          padding: 0 10px;
          font-size: 12px;
          color: #73799a;
          cursor: pointer;
          // overflow: hidden;
          .click_a {
            height: 50px;
            display: flex;
            align-items: center;
          }

          &:hover {
            // overflow: visible;
            // .click_a {
            //   height: 50px;
            //   display: flex;
            //   align-items: center;
            // }
            .po_list_block {
              visibility: visible;
            }
          }
          .num-icon {
            position: absolute;
            z-index: 999;
            top: 6px;
            right: -6px;
            min-width: 18px;
            height: 18px;
            line-height: 18px;
            text-align: center;
            border-radius: 9px;
            color: #fff;
            background-color: #ef5656;
          }
          .po_list_block {
            visibility: hidden;
            position: absolute;
            top: 50px;
            right: 0px;
            z-index: 999;
            width: 310px;
            // height: 402px;
            background-color: #fff;
            box-shadow: 0px 2px 4px 0px rgba(43, 70, 79, 0.28);

            border-radius: 6px;
            .list_tit_row {
              width: 100%;
              height: 47px;
              display: flex;
              align-items: center;
              justify-content: space-between;
              padding: 0 12px;
              box-sizing: border-box;
              .tit {
                font-size: 14px;

                font-weight: 500;
                color: #666666;
              }
              .right_check {
                display: flex;
                align-items: center;
                .iconfont {
                  margin-right: 4px;
                  margin-top: 2px;
                  font-size: 14px;
                  &.yes {
                    color:var(--font-primary-color);
                  }
                }
                font-size: 12px;

                font-weight: 500;
                color: #999999;
              }
            }
            .oreder_list {
              width: 100%;

              .li {
                padding: 0 12px;
                box-sizing: border-box;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                width: 100%;
                height: 60px;
                border-bottom: 1px solid #f1f1f1;
                &:hover {
                  background-color: #2b464f;
                  .li_top {
                    .li_top_item {
                      color: #fff;
                    }
                  }
                  .li_bottom {
                    .li_bottom_item {
                      color: #fff;
                    }
                  }
                }
                .li_top {
                  width: 100%;
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  .li_top_item {
                    display: flex;
                    align-items: center;
                    font-size: 10px;

                    font-weight: 500;
                    color: #333333;
                    .green {
                      margin-right: 10px;
                      font-size: 14px;

                      font-weight: 500;
                      color: #00c27a;
                    }
                    .red {
                      margin-right: 10px;
                      font-size: 14px;

                      font-weight: 500;
                      color: #e45555;
                    }
                    .right_icon {
                      margin-right: 4px;
                      width: 20px;
                      height: 20px;
                      line-height: 20px;
                      text-align: center;
                      color:var(--font-primary-color);
                      border-radius: 50%;
                      background: #dff0fe;
                    }
                    .right_text {
                      max-width: 80px;
                      box-sizing: border-box;
                      overflow: hidden;
                      text-overflow: ellipsis;
                      white-space: nowrap;
                    }
                  }
                }
                .li_bottom {
                  width: 100%;
                  margin-top: 4px;
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  .li_bottom_item {
                    font-size: 12px;

                    font-weight: 500;
                    color: #333;
                    .green {
                      margin: 0 6px;
                      color: #5cfae4;
                    }
                    .blue {
                      margin-right: 14px;
                      color:var(--font-primary-color);
                    }
                    .right_text {
                      &.red {
                        color: #e45555;
                      }
                      &.green {
                        color: #00c27a;
                      }
                    }
                  }
                }
              }
            }
            .list_more_row {
              margin: 18px 0;
              text-align: center;
              font-size: 14px;

              font-weight: 500;
              color:var(--font-primary-color);
            }
          }
        }
        .user-tip {
          position: relative;
          display: inline-block;
          line-height: normal;
        }
      }
      .divider {
        position: relative;
        display: inline-block;
        margin: 0 20px;
        background: rgb(115, 121, 154, 0.35);
        height: 30px;
        width: 1px;
      }
    }
  }
}
</style>
