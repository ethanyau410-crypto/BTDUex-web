<template>
  <div class="business_order_page">
    <div class="page_container maxWidth sides">
      <div class="left_order_block">
        <div class="top_block">
          <div class="top_row">
            <div class="trade_cate">
              <div
                class="li"
                :class="{ active: curCoin == index }"
                v-for="(item, index) in orderStatusList"
                :key="index"
                @click.stop="tabStatus(index)"
              >
                {{ item.name }}
              </div>
            </div>
          </div>

          <div class="bottom_row">
            <div class="li">
              <div class="name">{{ $t("busorder.t1") }}</div>
              <div class="select_box">
                <el-select
                  v-model="curType"
                  :placeholder="$t('busorder.t2')"
                  @change="tabType()"
                >
                  <el-option
                    v-for="item in typeList"
                    :key="item.id"
                    :label="item.label"
                    :value="item.id"
                  >
                  </el-option>
                </el-select>
              </div>
            </div>

            <div class="li">
              <div class="name">{{ $t("busorder.t3") }}</div>
              <div class="select_box">
                <el-select
                  v-model="params.coin"
                  :placeholder="$t('busorder.t2')"
                  @change="tabParams()"
                >
                  <el-option
                    v-for="item in coinList"
                    :key="item.id"
                    :label="item.unit"
                    :value="item.id"
                  >
                  </el-option>
                </el-select>
              </div>
            </div>

            <div class="li">
              <div class="name">{{ $t("busorder.t4") }}</div>
              <div class="select_box">
                <el-select
                  v-model="params.fiat"
                  :placeholder="$t('busorder.t2')"
                  @change="tabParams('fiat')"
                >
                  <el-option
                    v-for="item in fiatCoinList"
                    :key="item.name"
                    :label="item.name"
                    :value="item.name"
                  >
                  </el-option>
                </el-select>
              </div>
            </div>

            <div class="li" v-if="params.classify == 1 || params.classify == 4">
              <div class="name">{{ $t("busorder.t5") }}</div>
              <div class="select_box">
                <el-select
                  v-model="params.status"
                  :placeholder="$t('busorder.t2')"
                  @change="tabParams()"
                >
                  <el-option
                    v-for="item in rightStatusList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  >
                  </el-option>
                </el-select>
              </div>
            </div>
          </div>
        </div>

        <div class="bottom_block">
          <div class="list_container">
            <div class="tit_row">
              <div class="col one">{{ $t("busorder.t6") }}</div>
              <div class="col two">{{ $t("busorder.t7") }}</div>
              <!-- <div class="col three">状态</div> -->
              <!-- <div class="col foure">总金额</div> -->
              <!-- <div class="col five">单价</div> -->
              <div class="col seven">{{ $t("busorder.t8") }}</div>
              <div class="col six">{{ $t("busorder.t9") }}</div>
              <div class="col eight">{{ $t("busorder.t10") }}</div>
            </div>
            <div class="list">
              <div
                class="li"
                :class="{
                  greybg: curOrderIndex == index,
                  noborder: curOrderIndex - 1 == index
                }"
                v-for="(item, index) in orderList"
                :key="index"
                @click.stop="tabOrder(item.orderSn, index)"
              >
                <div class="col one two_row">
                  <div class="first">
                    <div class="tit pointer" @click.stop="toOrderDetail(item)">
                      {{ item.orderSn }}
                    </div>
                    <div
                      class="tit margin-top"
                      style="color: #666; font-size: 10px"
                    >
                      {{ item.createTime | globalFiltime }}
                    </div>
                  </div>
                </div>

                <div class="col two two_row">
                  <div class="first" style="margin-bottom: 0px">
                    <span class="tit" v-if="item.type == 0">{{
                      $t("busorder.t11")
                    }}</span>
                    <span
                      class="tit margin-top"
                      style="color: #e45555"
                      v-if="item.type == 1"
                      >{{ $t("busorder.t12") }}</span
                    >
                    <span class="desc"> {{ item.unit }}</span>
                  </div>
                  <!-- {{ curFiatItem.symbol }} -->
                  <div class="second">
                    {{ item.price | formatFiatNumber }} {{ item.country }}
                  </div>
                </div>

                <div class="col seven two_row">
                  <div class="first" style="height: 20px; margin-bottom: 0">
                    {{ item.otherSide }}
                  </div>
                  <div
                    class="second margin-top"
                    style="color:#999;"
                    v-if="
                      !item.otherRealName || item.otherRealName === 'nullnull'
                    "
                  >
                    --
                  </div>
                  <div class="second margin-top" v-else>
                    {{ item.otherRealName }}
                  </div>
                </div>

                <div class="col six two_row">
                  <!-- {{ curFiatItem.symbol }} -->
                  <div class="first">
                    {{ item.amount | formatNumber }} {{ item.unit }}
                  </div>
                  <div
                    class="second margin-top"
                    v-if="item.commission || item.commission === 0"
                  >
                    {{ item.commission | formatNumber }}{{ item.unit }}
                  </div>
                </div>

                <div class="col eight two_row">
                  <div class="first">
                    {{ item.money | formatFiatNumber }} {{ item.country }}
                  </div>
                  <div class="second margin-top">
                    <span
                      class="color-a"
                      style="font-size: 10px"
                      v-if="item.status == 0"
                    >
                      {{ $t("busorder.t13") }}
                    </span>
                    <span
                      class="color-a"
                      style="font-size: 10px"
                      v-if="item.status == 1"
                    >
                      {{ $t("busorder.t14") }}
                    </span>
                    <span
                      class="color-b"
                      style="font-size: 10px"
                      v-if="item.status == 2"
                    >
                      {{ $t("busorder.t15") }}
                    </span>
                    <span
                      class="color-b"
                      style="font-size: 10px"
                      v-if="item.status == 3"
                    >
                      {{ $t("busorder.t16") }}
                    </span>
                    <span
                      class="color-a"
                      style="font-size: 10px"
                      v-if="item.status == 4"
                    >
                      {{ $t("busorder.t70") }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <listNone
              v-if="!orderList.length && loading"
              :text="$t('busorder.t17')"
            />
            <div class="pagination_row">
              <el-pagination
                background
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
                :current-page.sync="params.pageModel.pageNo"
                :page-size="params.pageModel.pageSize"
                layout="prev, pager, next"
                :total="totalNum"
              >
              </el-pagination>
            </div>
          </div>
        </div>
      </div>
      <div class="right_wechat_block" v-if="orderList.length">
        <div class="top_block">
          <div class="first_row">
            <div class="left">
              <div class="col one">
                <div class="left_flex">
                  <div
                    class="icon"
                    v-if="
                      (!orderList[curOrderIndex] ||
                        !orderList[curOrderIndex].avatar) &&
                        curOrder.otherSide
                    "
                  >
                    {{ curOrder.otherSide.slice(0, 1) }}
                    <!-- <div class="dian"></div> -->
                  </div>
                  <img
                    class="icon"
                    v-if="
                      orderList[curOrderIndex] &&
                        orderList[curOrderIndex].avatar
                    "
                    :src="orderList[curOrderIndex].avatar"
                    alt=""
                  />

                  <div class="right_box">
                    <div class="tit">{{ curOrder.otherSide }}</div>
                  </div>
                </div>
              </div>
            </div>
            <div
              class="pay_down"
              v-if="!curOrder.type && curOrder.status == 1 && payDownTime"
            >
              {{ payDownTime | filTime }}
            </div>
          </div>
        </div>

        <!-- 买单状态 -->
        <div class="status_block" v-if="curOrder.type == 0">
          <!-- 待付款状态-->
          <div class="three_col_row" v-if="curOrder.status == 1">
            <div
              class="col_btn"
              v-if="curOrder.status == 1"
              @click.stop="cancelOrder()"
            >
              {{ $t("busorder.t18") }}
            </div>
            <div
              class="col_btn"
              v-if="curOrder.status == 1"
              @click.stop="delayPayTime()"
            >
              {{ $t("busorder.t19") }}
            </div>
            <div
              class="col_btn"
              v-if="curOrder.status == 1"
              @click.stop="tradeOver(1)"
            >
              {{ $t("busorder.t20") }}
            </div>
          </div>

          <!-- 申诉，可申诉状态 -->
          <div class="one_row" v-if="curOrder.status == 2">
            <div
              @click.stop="showAppealPop()"
              class="col_btn blue"
              v-if="curOrder.status == 2 && appealDownTime == 0"
            >
              {{ $t("busorder.t21") }}
            </div>
            <div
              class="col_btn"
              v-if="curOrder.status == 2 && appealDownTime > 0"
            >
              {{ appealDownTime | filTime }}{{ $t("busorder.t22") }}
            </div>
          </div>

          <!-- 取消申诉 -->
          <div
            class="appeal_btn"
            v-if="
              curOrder.appealUid == gloablUserInfo.id && curOrder.status == 4
            "
            @click.stop="cancelAppealFace()"
          >
            {{ $t("busorder.t23") }}
          </div>

          <!-- 已完成 -->
          <div class="cancel_status_block" v-if="curOrder.status == 3">
            <div class="left_row">
              <div class="first">
                <img
                  class="appeal_icon"
                  style="width: 36px; height: 36px"
                  src="@/assets/imgs/currency/finish.png"
                  alt=""
                />
                <div class="right_text">
                  <div class="text two">{{ $t("busorder.t24") }}</div>
                  <div class="second">
                    {{ curOrder.coinUnit }}{{ $t("busorder.t25")
                    }}<router-link to="/userasset" style="color:var(--font-primary-color)">
                      {{ $t("busorder.t26") }} </router-link
                    >{{ $t("busorder.t27") }}
                    <router-link to="/userasset" style="color:var(--font-primary-color)">
                      {{ $t("busorder.t28") }} </router-link
                    >，{{ $t("busorder.t29") }}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- 已取消 -->
          <div class="cancel_status_block" v-if="curOrder.status == 0">
            <div class="left_row">
              <div class="first">
                <img
                  class="appeal_icon"
                  style="width: 36px; height: 36px"
                  src="@/assets/imgs/currency/cancel.png"
                  alt=""
                />
                <div class="right_text">
                  <div class="text two">{{ $t("busorder.t30") }}</div>
                  <div class="second">{{ $t("busorder.t31") }}</div>
                </div>
              </div>
            </div>
          </div>
          <!-- 申诉中 -->
          <div
            class="appeal_status_block"
            v-if="
              curOrder.status == 4 && curOrder.appealUid != gloablUserInfo.id
            "
          >
            <div class="left_row">
              <div class="first">
                <img
                  class="appeal_icon"
                  src="@/assets/imgs/currency/tip_m.png"
                  alt=""
                />
                <span class="text two">{{ $t("busorder.t32") }}</span>
              </div>

              <div
                class="left_text"
                v-if="
                  curOrder.status == 4 &&
                    curOrder.appealUid != gloablUserInfo.id
                "
              >
                <span v-if="curOrder.type == 1">{{ $t("busorder.t33") }}</span>
                <span v-else>{{ $t("busorder.t34") }}</span>
                ({{ curOrder.otherSide }}){{ $t("busorder.t35") }}：{{
                  filBuyAppealType
                }},{{ $t("orderdetail.t54") }}:{{ curOrder.reason
                }}{{ $t("busorder.t36") }}
              </div>
            </div>
          </div>
        </div>
        <!-- 卖单状态 -->
        <div class="status_block" v-if="curOrder.type == 1">
          <!-- 等待买家付款 -->
          <div class="create_status" v-if="curOrder.status == 1">
            <div class="createtime">{{ curOrder.createTime }}</div>
            <div class="createtime_text">{{ $t("busorder.t37") }}</div>
          </div>
          <!-- 确认放行 -->
          <div class="one_row" v-if="curOrder.status == 2">
            <div
              style="margin-right: 30px"
              class="col_btn blue"
              @click="showPassPop()"
            >
              {{ $t("busorder.t38") }}
            </div>

            <div class="col_btn blue" @click.stop="showAppealPop()">
              {{ $t("busorder.t21") }}
            </div>
          </div>
          <div
            class="appeal_btn"
            v-if="
              curOrder.appealUid == gloablUserInfo.id && curOrder.status == 4
            "
            @click.stop="cancelAppealFace()"
          >
            {{ $t("busorder.t23") }}
          </div>
          <!-- 已完成 -->
          <div class="cancel_status_block" v-if="curOrder.status == 3">
            <div class="left_row">
              <div class="first">
                <img
                  class="appeal_icon"
                  style="width: 36px; height: 36px"
                  src="@/assets/imgs/currency/finish.png"
                  alt=""
                />
                <div class="right_text">
                  <div class="text two">{{ $t("busorder.t24") }}</div>
                  <!-- <div class="second">
                    {{ curOrder.coinUnit }}{{ $t("busorder.t25")
                    }}<router-link to="/userasset" style="color:var(--font-primary-color)">
                      {{ $t("busorder.t26") }} </router-link
                    >{{ $t("busorder.t27") }}
                    <router-link to="/userasset" style="color:var(--font-primary-color)">
                      {{ $t("busorder.t28") }} </router-link
                    >，{{ $t("busorder.t29") }}
                  </div> -->
                </div>
              </div>
            </div>
          </div>
          <!-- 已取消 -->
          <div class="cancel_status_block" v-if="curOrder.status == 0">
            <div class="left_row">
              <div class="first">
                <img
                  class="appeal_icon"
                  style="width: 36px; height: 36px"
                  src="@/assets/imgs/currency/cancel.png"
                  alt=""
                />
                <div class="right_text">
                  <div class="text two">{{ $t("busorder.t30") }}</div>
                  <div class="second">{{ $t("busorder.t31") }}</div>
                </div>
              </div>
            </div>
          </div>
          <!-- 申诉中 -->
          <div
            class="appeal_status_block"
            v-if="
              curOrder.status == 4 && curOrder.appealUid != gloablUserInfo.id
            "
          >
            <div class="left_row">
              <div class="first">
                <img
                  class="appeal_icon"
                  src="@/assets/imgs/currency/tip_m.png"
                  alt=""
                />
                <span class="text two">{{ $t("busorder.t32") }}</span>
              </div>

              <div
                class="left_text"
                v-if="
                  curOrder.status == 4 &&
                    curOrder.appealUid != gloablUserInfo.id
                "
              >
                <span v-if="curOrder.type == 1">{{ $t("busorder.t33") }}</span>
                <span v-else>{{ $t("busorder.t34") }}</span>
                ({{ curOrder.otherSide }}){{ $t("busorder.t35") }}：{{
                  filSellAppealType
                }},{{ $t("orderdetail.t54") }}:{{ curOrder.reason
                }}{{ $t("busorder.t36") }}
              </div>
            </div>
          </div>
        </div>
        <!-- 聊天父元素 -->
        <div class="im-height">
          <im-chart
            ref="imChart"
            :orderData="curOrder"
            :leftIcon="leftIcon"
            v-if="curOrder.orderSn"
            :showHeader="false"
          />
        </div>
      </div>
      <div
        class="right_wechat_block"
        v-if="!orderList || orderList.length == 0"
      >
        <!-- <div class="top_block"></div> -->
      </div>
    </div>
    <!-- 订单确认框 -->
    <el-dialog
      :close-on-click-modal="false"
      :title="tadeMaskTit"
      :visible.sync="isShowOrderPop"
      custom-class="business_order_mask trade"
      width="418px"
      center
    >
      <!-- 转账 -->
      <div class="mask_card_block totrade" v-if="curShowPop == 1">
        <div class="time_row">
          <img class="time_icon" src="@/assets/imgs/currency/time.png" alt="" />
          <span class="pay_timedown">{{ payDownTime | filTime }}</span>
        </div>
        <div class="first">
          <div class="asset_col">
            <div class="name">{{ $t("busorder.t39") }}</div>
            <div class="num green">
              {{ curOrder.money }} {{ curOrder.fiat }}
            </div>
          </div>
        </div>
        <div class="second">
          <div class="first">
            <span>{{ $t("busorder.t40") }}</span>
            <span class="line"></span>
          </div>
        </div>
        <div class="three">
          <div
            class="li"
            v-for="(item, index) in curOrder.payinfo"
            :key="index"
            @click.stop="curTradePay = index"
          >
            <div class="bg_block">
              <div
                class="check_box"
                :class="{ active: curTradePay == index }"
              ></div>

              <div
                class="pay_name"
                :class="{
                  card: item.pmId == 1,
                  zfb: item.pmId == 2,
                  wx: item.pmId == 3
                }"
              >
                {{ item.payment }}
              </div>
            </div>

            <div class="pay_bank" v-if="item.pmId == 1">
              {{ item.bank }}
            </div>
            <div class="pay_account">
              {{ item.account }}
            </div>
          </div>
        </div>
        <div class="foure btn" @click.stop="confirmPay()">
          {{ $t("busorder.t15") }}
        </div>
      </div>

      <!-- 延长付款时间 -->
      <div class="mask_card_block totrade delay_paytime" v-if="curShowPop == 2">
        <div class="time_row">
          <img
            class="time_icon"
            src="@/assets/imgs/currency/time_blue.png"
            alt=""
          />
          <span class="pay_timedown">{{ payDownTime | filTime }}</span>
        </div>
        <div class="first">{{ $t("busorder.t41") }}</div>

        <div class="second">
          {{ $t("busorder.t42") }}
        </div>

        <div class="foure btn" @click.stop="confirmDelay()">
          {{ $t("busorder.t43") }}
        </div>
      </div>

      <!-- 取消订单 -->
      <div class="mask_card_block canceltrade" v-if="curShowPop == 6">
        <div class="first">{{ $t("busorder.t44") }}</div>
        <div class="second">
          <div class="name">{{ $t("busorder.t45") }}：</div>
          <div class="desc">
            {{ $t("busorder.t46") }}
          </div>
        </div>
        <div class="three">
          <div
            class="check_box"
            :class="{ active: isPayCheck }"
            @click.stop="isPayCheck = !isPayCheck"
          ></div>
          <div class="text">{{ $t("busorder.t47") }}</div>
        </div>
        <div class="foure btn" @click.stop="confirmCancelOrder()">
          {{ $t("busorder.t43") }}
        </div>
      </div>
      <!-- 放行-确认收款 -->
      <div class="mask_card_block confirm_pass" v-if="curShowPop == 21">
        <div class="first">
          {{ $t("busorder.t48") }}
        </div>
        <div class="second">
          <div class="xin">*</div>
          <div class="text">{{ $t("busorder.t49") }}</div>
        </div>
        <div class="three">
          <input
            v-if="!showPayPass"
            v-model.trim="releaseParams.jyPassword"
            type="password"
            :placeholder="$t('busorder.t50')"
          />
          <input
            v-if="showPayPass"
            v-model.trim="releaseParams.jyPassword"
            type="text"
            :placeholder="$t('busorder.t50')"
          />
          <span
            v-if="!showPayPass"
            class="eye iconfont icon-eye-slash"
            @click.stop="showPayPass = !showPayPass"
          ></span>
          <span
            v-if="showPayPass"
            class="eye iconfont icon-eyes"
            @click.stop="showPayPass = !showPayPass"
          ></span>
        </div>
        <div class="foure">
          <div
            class="check_box"
            :class="{ active: releaseParams.reConfirm }"
            @click.stop="releaseParams.reConfirm = !releaseParams.reConfirm"
          >
            <div class="child"></div>
          </div>
          <div class="text">{{ $t("busorder.t51") }}</div>
        </div>
        <div class="five" @click.stop="confirmPass()">
          {{ $t("busorder.t52") }}
        </div>
      </div>
      <!-- 发起申诉弹窗 -->
      <div class="mask_card_block toappeal" v-if="curShowPop == 3">
        <div class="first">{{ $t("busorder.t53") }}</div>
        <div class="second">
          <div class="li">
            <img class="left_icon" src="@/assets/imgs/appeal/msg.png" alt="" />
            <div class="right_text">
              {{ $t("busorder.t54") }}
            </div>
          </div>

          <div class="li">
            <img
              class="left_icon"
              src="@/assets/imgs/appeal/phone.png"
              alt=""
            />
            <div class="right_text">
              {{ $t("busorder.t55") }}
            </div>
          </div>

          <div class="li">
            <img class="left_icon" src="@/assets/imgs/appeal/kefu.png" alt="" />
            <div class="right_text">
              {{ $t("busorder.t56") }}
            </div>
          </div>
        </div>
        <div class="three">
          <div class="btn cancle_btn" @click.stop="isShowOrderPop = false">
            {{ $t("busorder.t57") }}
          </div>
          <div class="btn confirm_btn" @click.stop="confirmAppeal()">
            {{ $t("busorder.t58") }}
          </div>
        </div>
      </div>

      <!-- 提交申诉弹窗 -->
      <div class="mask_card_block submitappeal" v-if="curShowPop == 4">
        <div class="first">
          <div class="li">
            <div class="dian"></div>
            <div class="text">
              {{ $t("busorder.t59") }}
            </div>
          </div>

          <div class="li">
            <div class="dian"></div>
            <div class="text">
              {{ $t("busorder.t60") }}
            </div>
          </div>

          <div class="li">
            <div class="dian"></div>
            <div class="text">
              {{ $t("busorder.t61") }}
            </div>
          </div>
        </div>
        <div class="second">
          <div class="top_block">
            <div class="tit">
              <div class="dian"></div>
              <div class="text">{{ $t("busorder.t62") }}</div>
            </div>
            <el-select
              v-if="curOrder.type == 0"
              v-model="appealValue"
              popper-class="appeal_select"
              :placeholder="$t('busorder.t2')"
            >
              <el-option
                v-for="item in appealOptions"
                :key="item.label"
                :label="item.label"
                :value="item.type"
              >
              </el-option>
            </el-select>

            <el-select
              v-if="curOrder.type == 1"
              v-model="appealValue"
              popper-class="appeal_select"
              :placeholder="$t('busorder.t2')"
            >
              <el-option
                v-for="item in sellappealOptions"
                :key="item.label"
                :label="item.label"
                :value="item.type"
              >
              </el-option>
            </el-select>
          </div>
          <div class="bottom_block">
            <div class="tit">
              {{ $t("busorder.t63")
              }}<span v-if="Number(appealValue) != 5"
                >({{ $t("busorder.t64") }}</span
              ><span
                v-if="Number(appealValue) == 5 && appealParams.remark == ''"
                style="color: #e45555"
                >*</span
              >）
            </div>
            <textarea
              class="appeal_input"
              name=""
              id=""
              v-model.trim="appealParams.remark"
              @input="remarkInput()"
              cols="30"
              rows="10"
              :placeholder="$t('busorder.t65')"
            ></textarea>
            <div class="text_number">{{ appealParams.remark.length }}/100</div>
          </div>
        </div>

        <div class="three first">
          <div class="li">
            <div class="dian"></div>
            <div class="text">
              {{ $t("busorder.t66") }}
            </div>
          </div>
        </div>

        <div class="foure confirm_btn" @click.stop="submitAppeal()">
          {{ $t("busorder.t67") }}
        </div>
      </div>

      <!-- 取消申诉确认框 -->
      <div class="mask_card_block confirm_cancel_appeal" v-if="curShowPop == 5">
        <div class="first">{{ $t("busorder.t68") }}</div>
        <div class="second">
          <div class="desc">
            {{ $t("busorder.t69") }}
          </div>
        </div>

        <div class="foure btn" @click.stop="confirmCancelAppeal()">
          {{ $t("busorder.t43") }}
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import myUtils from "@/lib/utils/myutils.js";
import md5 from "md5";
export default {
  data() {
    return {
      totalPage: 10,
      totalNum: 10,
      isLast: false,
      loading: false,

      tadeMaskTit: "",
      isShowOrderPop: false,
      curShowPop: 0,

      isPayCheck: false,
      payDownTime: 900,
      payDown: null,
      appealDownTime: 300,
      appealDown: null,
      //  payTimeDown: 900,

      curOrderSn: 0, //当前详情订单号

      curCoin: 0, //tab栏当前币种
      orderStatusList: [
        { id: 1, name: this.$t("busorder.t71") },
        { id: 2, name: this.$t("busorder.t72") },
        { id: 3, name: this.$t("busorder.t73") },
        { id: 4, name: this.$t("busorder.t74") }
      ],
      rightStatusList: [
        { id: -1, name: this.$t("busorder.t74") },
        // { id: 0, name: "已取消" },
        { id: 1, name: this.$t("busorder.t14") },
        { id: 2, name: this.$t("busorder.t15") },
        //{ id: 3, name: "已完成" },
        { id: 4, name: this.$t("busorder.t70") }
      ],
      curBtn: 1, //当前按钮,0全部下架,1,发布
      params: {
        merchant: true,
        type: "-1",
        status: -1,
        classify: 1,
        // orderSn: "",
        pageModel: {
          pageNo: 1,
          pageSize: 10
        }
      },
      // 放行参数
      releaseParams: {
        jyPassword: "",
        orderSn: "",
        payId: "",
        reConfirm: false
      },

      appealParams: {
        remark: ""
      },

      fiatCoinList: [],
      curFiatItem: {}, //当前法币,符号等信息
      coinList: [],
      curOrder: {}, //当前订单
      curOrderIndex: 0, //当前订单索引
      orderList: [],
      curType: "-1",
      // curId:'',
      typeList: [
        {
          id: "-1",
          label: this.$t("busorder.t74")
        },
        {
          id: "0",
          label: this.$t("busorder.t11")
        },
        {
          id: "1",
          label: this.$t("busorder.t12")
        }
      ],

      currentPage: 3,
      // 申诉弹窗下拉--------------
      appealOptions: [
        // {
        //   label: this.$t("busorder.t75"),
        // },
        {
          type: 1,
          label: this.$t("busorder.t76")
        },
        { type: 2, label: this.$t("busorder.t77") },
        { type: 3, label: this.$t("busorder.t78") },
        { type: 4, label: this.$t("orderdetail.t98") },
        { type: 5, label: this.$t("busorder.t79") }
      ],
      sellappealOptions: [
        { type: 1, label: this.$t("busorder.t75") },
        // {
        //   label: this.$t("busorder.t76"),
        // },
        { type: 2, label: this.$t("busorder.t77") },
        { type: 3, label: this.$t("busorder.t78") },
        { type: 4, label: this.$t("orderdetail.t98") },
        { type: 5, label: this.$t("busorder.t79") }
      ],
      appealValue: "",

      myPayMentList: [],
      curTradePay: 0, //确认转账付款方式
      // 确认付款
      payParams: {
        payId: "",
        orderSn: ""
      },

      showPayPass: false
    };
  },
  components: {
    ImChart: () => {
      return import("@/components/im/im.vue");
    }
  },
  computed: {
    filBuyAppealType() {
      let type = Number(this.curOrder.appealType);
      //  if (type == 1) {
      //   return this.$t("orderdetail.t66");
      // }
      if (type == 1) {
        if (this.curOrder.type == 1) {
          return this.$t("orderdetail.t66");
        }
        if (this.curOrder.type != 1) {
          return this.$t("orderdetail.t65");
        }
      } else if (type == 2) {
        return this.$t("orderdetail.t67");
      } else if (type == 3) {
        return this.$t("orderdetail.t68");
      } else if (type == 4) {
        return this.$t("orderdetail.t98");
      } else if (type == 5) {
        return this.$t("orderdetail.t69");
      } else {
        return this.curOrder.appealType;
      }
    },
    filSellAppealType() {
      let type = Number(this.curOrder.appealType);
      // if (type == 1) {
      //   return this.$t("orderdetail.t65");
      // }
      if (type == 1) {
        if (this.curOrder.type == 1) {
          return this.$t("orderdetail.t66");
        }
        if (this.curOrder.type != 1) {
          return this.$t("orderdetail.t65");
        }
      } else if (type == 2) {
        return this.$t("orderdetail.t67");
      } else if (type == 3) {
        return this.$t("orderdetail.t68");
      } else if (type == 4) {
        return this.$t("orderdetail.t98");
      } else if (type == 5) {
        return this.$t("orderdetail.t69");
      } else {
        return this.curOrder.appealType;
      }
    },
    leftIcon() {
      if (
        this.orderList[this.curOrderIndex] &&
        this.orderList[this.curOrderIndex].avatar
      ) {
        return this.orderList[this.curOrderIndex].avatar;
      } else {
        return "";
      }
    },
    gImStsatus() {
      return this.$store.state.user.imStatus;
    }
  },
  watch: {
    isShowOrderPop(value) {
      if (!value) {
        this.appealValue = "";
        this.appealParams.remark = "";
        this.releaseParams.jyPassword = "";
        this.releaseParams.reConfirm = false;
      }
    },
    // im推送类型
    gImStsatus(value) {
      if (value.typeu == 81) {
        // console.log("订单更新了");
        this.getOrderList(this.curOrder.orderSn, "statuschange");
      }
    }
  },
  filters: {
    filTime(value) {
      var m = Math.floor(value / 60);
      var s = value % 60;
      if (m < 10) {
        m = "0" + m;
      }
      if (s < 10) {
        s = "0" + s;
      }
      return m + ":" + s;
    }
  },

  created() {
    if (this.$route.query.from && this.$route.query.from == "finish") {
      this.tabStatus(1);
    }

    this.getMyPayMentList();
    this.getCoinAndFiat();
  },
  methods: {
    //顶部状态切换
    tabStatus(index) {
      this.curOrderIndex = 0; //订单索引清零
      this.curCoin = index;
      this.params.pageModel.pageNo = 1;
      this.params.classify = this.orderStatusList[index].id;
      this.params.status = -1;
      this.getOrderList();
    },
    // 订单切换-------------聊天记录同时切换
    tabOrder(id, index) {
      var that = this;

      if (Number(that.curOrder.orderSn) == Number(id)) {
        // console.log("tab-已选中当前item");
        return;
      }

      //保存要查找的订单ID
      localStorage.setItem("curChartOrderId", id);
      this.curOrderIndex = index;
      // this.getPushOrder(id);
      // 查找要切换的聊天记录
      this.getOrderDetails(id, "tabOrder");
    },
    // 跳转订单详情页
    toOrderDetail(item) {
      var send = {
        orderSn: item.orderSn,
        isMerchant: true
      };
      if (item.otherAvatar) {
        send.leftIcon = item.otherAvatar;
      }

      this.$router.push({
        path: "/order/detail",
        query: send
      });
    },
    //买卖切换
    tabType() {
      this.curOrderIndex = 0; //订单索引清零
      this.params.pageModel.pageNo = 1;
      this.params.type = this.curType;

      //this.params.pageModel.pageNo = 1;
      //this.getOrderList();
      this.tabParams();
    },
    //下拉框切换
    tabParams(value) {
      this.curOrderIndex = 0; //订单索引清零
      if (value == "fiat") {
        this.fiatCoinList.forEach(ele => {
          if (ele.name == this.params.fiat) {
            this.curFiatItem = ele;
          }
        });
      }
      this.params.pageModel.pageNo = 1;
      this.getOrderList();
    },

    // 申诉描述
    remarkInput() {
      if (this.appealParams.remark.length > 100) {
        this.appealParams.remark = this.appealParams.remark.slice(0, 100);
      }
    },

    // 获取我的支付方式
    getMyPayMentList() {
      var that = this;
      that.$Server
        .post("/ucenter/web/pay/list")
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : [];
            this.myPayMentList = resData;
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 订单列表
    getOrderList(type, status) {
      var that = this;
      var newParams = {};
      // newParams.merchant = this.params.merchant;
      newParams.merchant = true;

      if (this.params.coin != -1) {
        newParams.coinId = this.params.coin;
      }
      if (this.params.fiat != this.$t("busorder.t74")) {
        newParams.fiat = this.params.fiat;
      }

      newParams.pageModel = this.params.pageModel;

      if (this.params.classify != 4) {
        newParams.classify = this.params.classify;
      }
      if (this.curType != -1) {
        newParams.type = this.curType;
      }
      if (this.params.status != -1) {
        newParams.status = this.params.status;
      }

      that.$Server
        .post("/pass/order/userMerchant", newParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            that.totalPage = resData.totalPages;
            that.totalNum = resData.totalElements;
            that.isLast = resData.last;

            var newList = resData.content || [];

            that.orderList = newList;

            that.loading = true;
            // 手动切换没有问题,订单变化重新查询,订单可能不在当前状态分类,不能索引应归零
            if (type && newList.length) {
              newList.forEach((ele, index) => {
                if (ele.orderSn == that.curOrder.orderSn) {
                  that.curOrderIndex = index;
                }
              });
            } else {
              that.curOrderSn =
                that.orderList &&
                that.orderList.length &&
                that.orderList[0].orderSn
                  ? that.orderList[0].orderSn
                  : 0;
            }

            if (that.curOrderSn) {
              // that.startPush();
              // console.log(
              //   "localStorage.setItem('curChartOrderId-that.curOrderSn')",
              //   that.curOrderSn
              // );
              localStorage.setItem("curChartOrderId", that.curOrderSn);

              that.getOrderDetails(that.curOrderSn, "tabOrder");
            }
            // 订单推送过来的,索引归零,避免该订单已进入其他状态分类
            if (status) {
              that.curOrderIndex = 0;
              that.curOrder = that.orderList[0];
            }
          } else {
            console.log("查询列表错误--then!");
            // that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
          console.log("查询列表错误!");
        });
    },
    // 订单详情
    getOrderDetails(orderId, type) {
      var that = this;

      that.$Server
        .post("/pass/order/details", { orderSn: orderId })
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            var newOrderDetails = resData;

            // 付款倒计时
            if (newOrderDetails.type == 0 && newOrderDetails.status == 1) {
              var canpayltime = newOrderDetails.countdown;

              if (canpayltime > 0) {
                that.payDownTime = canpayltime;
                if (that.payDown) {
                  clearInterval(that.payDown);
                  that.payDown = null;
                }

                that.payDown = setInterval(() => {
                  if (that.payDownTime > 0) {
                    that.payDownTime--;
                  } else {
                    // console.log("倒计时-获取getOrderDetails");
                    that.getOrderDetails(that.curOrder.orderSn);
                    clearInterval(that.payDown);
                    that.payDown = null;
                  }
                }, 1000);
              } else {
                that.payDownTime = 0;
              }
            }

            // 计算可申诉时间
            if (newOrderDetails.status == 2) {
              var curTime = Date.parse(new Date());
              var curPayTime = Date.parse(newOrderDetails.payTime);
              var canAppealTime = Math.floor(
                (curPayTime + 900 * 1000 - curTime) / 1000
              );
              if (canAppealTime > 0) {
                if (that.appealDown) {
                  clearInterval(that.appealDown);
                  that.appealDown = null;
                }
                that.appealDownTime = canAppealTime;
                that.appealDown = setInterval(() => {
                  if (that.appealDownTime > 0) {
                    that.appealDownTime--;
                  } else {
                    clearInterval(that.appealDown);
                    that.appealDown = null;
                  }
                }, 1000);
              } else {
                that.appealDownTime = 0;
              }
            }

            that.curOrder = newOrderDetails;

            // 初始化新订单聊天记录
            if (type == "tabOrder") {
              setTimeout(() => {
                that.$refs.imChart.init();
              }, 300);
            }
          } else {
            // that.$message.error(res.data.message);
            console.log("查询详情错误--then!");
          }
        })
        .catch(err => {
          //   that.$message.error(that.$t("http.t1"));
          console.log("查询详情错误!");
        });
    },
    // 法币列表
    getFiatlist() {
      var that = this;

      // new Promise((resolve, reject) => {
      return that.$Server.post("/pass/fiat/list");
    },
    // 获得币种列表
    getCoinlist() {
      var that = this;
      return that.$Server.post("/pass/otc/coin/list");
    },
    // 获取币种列表,及参考价
    getCoinAndFiat() {
      var that = this;
      Promise.all([this.getFiatlist(), this.getCoinlist()])
        .then(res => {
          if (res[0].data.code == 0) {
            var resData =
              res[0] && res[0].data && res[0].data.data && res[0].data.data.fiat
                ? res[0].data.data.fiat
                : [];
            that.fiatCoinList = resData;
            var all = {
              name: this.$t("busorder.t74"),
              id: -1
            };
            that.fiatCoinList.unshift(all);
            that.curFiatItem = that.fiatCoinList[0];
            that.params.fiat = that.fiatCoinList[0].name;
          } else {
            that.$message.error(res[0].data.message);
          }

          if (res[1].data.code == 0) {
            var resData =
              res[1] && res[1].data && res[1].data.data && res[1].data.data.coin
                ? res[1].data.data.coin
                : [];
            that.coinList = resData;
            var all = {
              unit: this.$t("busorder.t74"),
              id: -1
            };
            that.coinList.unshift(all);
            that.params.coin = that.coinList[0].id;
          } else {
            that.$message.error(res[1].data.message);
          }

          that.getOrderList();
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 确认收款
    showPassPop(value) {
      this.tadeMaskTit = this.$t("busorder.t80");
      this.curShowPop = 21;
      this.isShowOrderPop = true;
    },
    // 确定放行-
    confirmPass: myUtils.throttle(function() {
      this.confirmPassFunc();
    }),
    confirmPassFunc() {
      this.releaseParams.orderSn = this.curOrder.orderSn;
      this.releaseParams.payId = this.curOrder.payMode;

      if (!this.releaseParams.jyPassword) {
        this.$message.warning(this.$t("busorder.t81"));
        return;
      }

      if (!this.releaseParams.reConfirm) {
        this.$message.warning(this.$t("busorder.t82"));
        return;
      }

      this.getOrderRelease();
    },

    // 订单放行
    getOrderRelease() {
      var that = this;
      var sendParams = {};

      for (const key in this.releaseParams) {
        sendParams[key] = this.releaseParams[key];
      }
      sendParams.jyPassword = md5(sendParams.jyPassword);

      that.$Server
        .post("/pass/order/release", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            var resData = res && res.data && res.data.data ? res.data.data : {};

            //重新获取订单状态
            this.isShowOrderPop = false;
            this.curShowPop = 0;
            that.$message.success(res.data.message);
            that.getOrderList(that.curOrder.orderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 取消订单 6
    cancelOrder() {
      // this.clickCancelOrder = true
      this.tadeMaskTit = this.$t("busorder.t83");
      this.curShowPop = 6;
      this.isShowOrderPop = true;
    },
    // 确认取消订单
    confirmCancelOrder() {
      if (!this.isPayCheck) {
        this.$message.warning(this.$t("busorder.t84"));
        return;
      }
      this.cancelOrderFace();
    },
    // 取消订单
    cancelOrderFace() {
      var that = this;
      var curOrderSn = this.curOrder.orderSn;

      that.$Server
        .post("/pass/order/cancel", { orderSn: curOrderSn })
        .then(res => {
          if (res.data.code == 0) {
            this.isShowOrderPop = false;
            this.curShowPop = 0;
            //重新获取订单状态
            that.getOrderList(that.curOrder.orderSn);
            // that.getOrderDetails(that.curOrder.orderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 转账确认 1
    tradeOver(value) {
      this.tadeMaskTit = this.$t("busorder.t85");
      this.curShowPop = 1;
      this.isShowOrderPop = true;
      // this.tradeBtnStatus = 1
    },
    // 确认已付款
    confirmPay() {
      this.confirmPayFace();
    },
    //确认付款接口
    confirmPayFace() {
      var that = this;
      this.payParams.orderSn = this.curOrder.orderSn;
      this.payParams.payId = this.myPayMentList[this.curTradePay].id;
      that.$Server
        .post("/pass/order/pay", this.payParams)
        .then(res => {
          if (res.data.code == 0) {
            // var resData = res && res.data && res.data.data ? res.data.data : {};

            // this.tradeBtnStatus = 3;
            that.$message.success(res.data.message);
            this.isShowOrderPop = false;
            this.curShowPop = 0;
            //重新获取订单状态
            that.getOrderList(that.curOrder.orderSn);
            // that.getOrderDetails(that.curOrder.orderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 延长付款时间 2
    delayPayTime() {
      this.tadeMaskTit = this.$t("busorder.t86");
      this.curShowPop = 2;
      this.isShowOrderPop = true;
    },
    // 确认延迟
    confirmDelay() {
      this.extendTime();
    },
    // 申诉弹窗
    showAppealPop() {
      this.tadeMaskTit = this.$t("busorder.t87");
      this.isShowOrderPop = true;
      this.curShowPop = 3;
    },

    // 确认继续申诉
    confirmAppeal() {
      this.tadeMaskTit = this.$t("busorder.t87");
      this.curShowPop = 4;
      this.isShowOrderPop = true;
    },
    // 提交申诉
    submitAppeal() {
      this.orderAppealFace();
    },
    // 订单申诉
    orderAppealFace() {
      var that = this;
      var sendParams = {};
      sendParams.orderSn = this.curOrder.orderSn;
      sendParams.remark = this.appealParams.remark;
      if (!this.appealValue) {
        that.$message.warning(
          this.$t("orderdetail.t55") + this.$t("orderdetail.t54")
        );
        return;
      }
      if (Number(this.appealValue) == 5 && sendParams.remark == "") {
        that.$message.warning(this.$t("busorder.t88"));
        return;
      }

      if (this.appealValue) {
        sendParams.type = this.appealValue;
      }
      // if (sendParams.remark == "" && Number(this.appealValue) != 5) {
      //   sendParams.remark = this.appealValue;
      // }

      if (
        this.curOrder.type == 0 &&
        sendParams.remark == "" &&
        Number(this.appealValue) != 5
      ) {
        this.appealOptions.forEach(ele => {
          if (Number(ele.type) == Number(this.appealValue)) {
            sendParams.remark = ele.label;
          }
        });
      }

      if (
        this.curOrder.type == 1 &&
        sendParams.remark == "" &&
        Number(this.appealValue) != 5
      ) {
        this.sellappealOptions.forEach(ele => {
          if (Number(ele.type) == Number(this.appealValue)) {
            sendParams.remark = ele.label;
          }
        });
      }

      that.$Server
        .post("/pass/order/appeal", sendParams)
        .then(res => {
          if (res.data.code == 0) {
            that.$message.success(res.data.message);
            this.curShowPop = 0;
            this.isShowOrderPop = false;
            this.appealValue = "";
            this.appealParams.remark = "";
            //重新获取订单状态
            that.getOrderList(that.curOrder.orderSn);
            // that.getOrderDetails(that.curOrder.orderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 取消订单申诉
    cancelAppealFace() {
      var that = this;
      var curOrderSn = this.curOrder.orderSn;

      that.$Server
        .post("/pass/order/cancelAppeal", { orderSn: curOrderSn })
        .then(res => {
          if (res.data.code == 0) {
            this.isShowOrderPop = false;
            this.curShowPop = 0;
            that.$message.success(res.data.message);
            //重新获取订单状态
            that.getOrderList(that.curOrder.orderSn);
            // that.getOrderDetails(that.curOrderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },
    // 延长时间
    extendTime() {
      var that = this;
      var curOrderSn = this.curOrder.orderSn;

      that.$Server
        .post("/pass/order/extend", { orderSn: curOrderSn })
        .then(res => {
          if (res.data.code == 0) {
            that.$message.success(this.$t("busorder.t89"));
            that.isShowOrderPop = false;
            that.curShowPop = 0;
            that.getOrderList(that.curOrder.orderSn);
            // that.getOrderDetails(that.curOrderSn);
          } else {
            that.$message.error(res.data.message);
          }
        })
        .catch(err => {
          // that.$message.error(that.$t("http.t1"));
        });
    },

    // 分页
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);

      this.curOrderIndex = 0;
      this.getOrderList();
    }
  }
};
</script>
<style lang="less" scoped>
.business_order_page {
  width: 100%;
  padding: 20px 0 76px;
  box-sizing: border-box;
  // background: linear-gradient(270deg, #5cfae4 0%, #4b5aff 100%);
  background-color: #fff;

  .page_container {
    display: flex;
    justify-content: space-between;
    .left_order_block {
      width: 704px;
      height: 944px;
      .top_block {
        width: 100%;
        .top_row {
          display: flex;
          align-items: center;
          padding: 0 24px;
          box-sizing: border-box;
          width: 100%;
          height: 54px;
          // background: rgba(8, 11, 122, 0.51);
          background-color: #fff;
          border-radius: 9px 9px 0px 0px;
          .trade_cate {
            flex: 1;
            height: 100%;
            display: flex;
            align-items: center;
            .li {
              margin-right: 66px;
              padding: 4px 0 4px;
              box-sizing: border-box;
              border-bottom: 3px solid transparent;
              cursor: pointer;

              font-size: 14px;

              font-weight: 500;
              padding-bottom: 10px;
              color: #999;
              &.active {
                color: #000;
                border-color: var(--border-primary-color);
                transition: all 0.5s ease;
              }
            }
          }
        }
        .bottom_row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          box-sizing: border-box;
          width: 100%;
          height: 86px;
          // background: rgba(255, 255, 255, 0.51);
          background-color: #fff;
          padding-bottom: 10px;
          border-radius: 0px 0px 9px 9px;
          .li {
            // margin-right: 48px;
            //display: flex;
            align-items: center;
            .name {
              margin-right: 10px;
              font-size: 14px;
              margin-bottom: 10px;

              font-weight: 500;
              color: #999999;
            }
            .select_box {
              width: 150px;
              height: 32px;
              /deep/ .el-select {
                // width: 100%;
                height: 100%;
                .el-input {
                  height: 100%;
                  input {
                    padding-left: 10px;
                    height: 100%;
                    outline: none;
                    border: none;
                    font-size: 12px;
                  }

                  .el-select__caret {
                    line-height: 32px;
                  }
                }
              }
            }
          }
        }
      }
      .bottom_block {
        // min-height: 824px;
        min-height: 784px;
        background: #ffffff;
        border-radius: 9px;
        .list_container {
          margin-top: 14px;
          padding: 26px 14px;
          box-sizing: border-box;
          width: 100%;
          .tit_row {
            margin-bottom: 20px;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            .col {
              font-size: 14px;

              font-weight: 500;
              color: #999999;
              &.one {
                width: 200px;
              }
              &.two {
                width: 110px;
              }
              // &.three {
              //   width: 100px;
              // }
              &.foure {
                width: 140px;
              }
              &.five {
                width: 150px;
              }
              &.six {
                width: 120px;
              }
              &.seven {
                width: 120px;
                // text-align: center;
              }
              &.eight {
                // width: 180px;
                width: 126px;
                // flex: 1;
                text-align: right;
              }
              &.nine {
                flex: 1;
              }
            }
          }
          .list {
            width: 100%;
            font-size: 14px;
            .li {
              width: 100%;
              padding: 0 10px;
              box-sizing: border-box;
              height: 64px;
              background: #ffffff;
              display: flex;
              align-items: center;
              border-bottom: 1px solid #e0e0e0;
              border-left: 4px solid #fff;
              box-sizing: border-box;
              .margin-top {
                margin-top: 2px;
              }
              &.noborder {
                border-bottom: 1px solid #fff;
              }
              &.greybg {
                background-color: #edf7ff;
                border-bottom: 1px solid #fff;
                border-left: 4px solid #6883e3;
                border-radius: 3px;
              }
              .two_row {
                .first {
                  margin-bottom: 4px;
                  font-size: 14px;

                  font-weight: 500;
                  color: #333333;
                }
                .second {
                  font-size: 12px;

                  font-weight: 500;
                  color: #999999;
                }
              }
              .one {
                width: 200px;
                .pointer {
                  display: inline-block;
                  cursor: pointer;
                  &:hover {
                    color: #0f44e4;
                  }
                }
              }
              .two {
                width: 110px;
              }
              .three {
                width: 105px;
              }
              .foure {
                width: 140px;
              }
              .five {
                width: 155px;
              }
              .six {
                width: 120px;
              }
              .seven {
                width: 120px;
                // text-align: center;
                .first {
                  width: 80%;
                  box-sizing: border-box;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
                .second {
                  color:var(--font-primary-color);
                }
              }
              .eight {
                // width: 180px;
                width: 126px;
                // flex: 1;
                text-align: right;
              }
              .nine {
                flex: 1;
              }
              .two {
                .first {
                  margin-bottom: 10px;
                  .tit {
                    font-size: 14px;

                    font-weight: 500;
                    color: #00c27a;
                  }
                  .desc {
                    font-size: 14px;

                    font-weight: 500;
                    color: #333333;
                  }
                }
                .second {
                  font-size: 12px;

                  font-weight: 500;
                  color: #999999;
                }
              }

              .three {
                display: flex;
                align-items: center;
              }
              .six {
                font-size: 14px;

                font-weight: 500;
                color: #333333;
              }
              .seven {
                .el-switch {
                  width: 34px;
                  height: 20px;
                }
              }
              .eight {
                font-size: 14px;

                font-weight: 500;
              }
              .nine {
                flex: 1;
              }
              .color-a {
                font-size: 14px;

                font-weight: 500;
                color: #e45555;
              }
              .color-b {
                font-size: 14px;

                font-weight: 500;
                color: #00c27a;
              }
              .color-c {
                font-size: 14px;

                font-weight: 500;
                color: #666666;
              }
            }
          }
          .pagination_row {
            width: 100%;
            text-align: right;
            margin-top: 24px;
          }
        }
      }
    }
    .right_wechat_block {
      width: 478px;
      // height: 944px;
      height: 904px;
      background: linear-gradient(180deg, #ffffff 0%, #ffffff 100%);
      border-radius: 9px;
      .top_block {
        display: flex;
        align-items: center;
        width: 100%;
        height: 90px;
        background: linear-gradient(270deg, #e8f8fa 0%, #dff0fe 100%);
        box-shadow: 0px 2px 4px 0px rgba(31, 123, 199, 0.26);
        border-radius: 9px 9px 0px 0px;
        .first_row {
          width: 100%;
          padding: 0 24px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: space-between;
          .left {
            .left_flex {
              display: flex;
              align-items: center;
            }
            .one {
              display: flex;
              align-items: center;
              justify-content: space-between;
              .icon {
                position: relative;
                margin: 0 10px 0 0px;
                width: 46px;
                height: 46px;
                background: var( --background-primary-color);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #fff;
                // .dian {
                //   position: absolute;
                //   bottom: 0;
                //   right: 0;
                //   width: 8px;
                //   height: 8px;
                //   background: #56db93;
                //   border: 1px solid #ffffff;
                //   border-radius: 50%;
                // }
              }
              .right_box {
                .tit {
                  margin-bottom: 10px;
                  font-size: 16px;

                  font-weight: 500;
                  color:var(--font-primary-color);
                  line-height: 16px;
                }
                .desc {
                  font-size: 12px;

                  font-weight: 500;
                  color: #999999;
                  line-height: 14px;
                  display: flex;
                  align-items: center;
                  .business_box {
                    margin-right: 16px;
                    display: flex;
                    align-items: center;
                    font-size: 14px;

                    font-weight: 500;
                    color: #f19d30;
                    line-height: 14px;
                    img {
                      margin-right: 8px;
                      width: 18px;
                      height: 18px;
                    }
                  }
                }
              }
            }
          }
          .right {
            width: 122px;
            height: 34px;
            line-height: 34px;
            text-align: center;
            background: var( --background-primary-color);
            border-radius: 6px;
            font-size: 14px;

            font-weight: 500;
            color: #ffffff;
          }
          .pay_down {
            padding: 0 15px;
            // width: 56px;
            height: 20px;
            line-height: 20px;
            background: #ffffff;
            border-radius: 4px;
            border: 1px solid #fb9d48;
            font-size: 14px;
            font-family: PingFangSC-Semibold, PingFang SC;
            font-weight: 600;
            color: #fb9d48;
          }
        }
      }
      .status_block {
        height: 80px;
        // background-color: #f00;
        box-sizing: border-box;
        // padding-bottom: 20px;
        box-shadow: 0px 2px 4px 0px rgba(31, 123, 199, 0.06);
        .appeal_btn {
          margin: 12px auto 0;
          width: 438px;
          height: 36px;
          line-height: 36px;
          text-align: center;
          background: var( --background-primary-color);
          border-radius: 6px;
          font-size: 14px;

          font-weight: 500;
          color: #ffffff;
          cursor: pointer;
        }
        .create_status {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 20px 0;
          box-sizing: border-box;
          .createtime {
            margin-bottom: 8px;
            font-size: 14px;

            font-weight: 500;
            color: #333;
          }
          .createtime_text {
            font-size: 14px;

            font-weight: 500;
            color: #999999;
          }
        }
        .one_row {
          // margin: 12px auto 0;
          padding: 0 30px;
          box-sizing: border-box;
          // width: 438px;
          width: 100%;
          height: 100%;
          display: flex;
          // justify-content: center;
          align-items: center;
          .col_btn {
            // margin-top: 10px;
            width: 200px;
            height: 36px;
            line-height: 36px;
            text-align: center;
            // background: var( --background-primary-color);
            background: #9ea7b2;
            border-radius: 6px;
            font-size: 14px;

            font-weight: 500;
            color: #ffffff;

            &.active {
              background: var( --background-primary-color);
            }

            &.grey {
              background-color: #b9b9b9;
            }
            &.blue {
              cursor: pointer;
              background: var( --background-primary-color);
            }
          }
        }
        .three_col_row {
          // width: 438px;
          padding: 0 30px;
          box-sizing: border-box;
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          .col_btn {
            // margin-top: 10px;
            width: 100px;
            height: 36px;
            line-height: 36px;
            text-align: center;
            background: var( --background-primary-color);
            border-radius: 6px;
            font-size: 14px;

            font-weight: 500;
            color: #ffffff;
            cursor: pointer;
            // &.active {
            //   background: var( --background-primary-color);
            // }
          }
        }
        .cancel_status_block {
          // box-shadow: 0px 2px 4px 0px rgba(31, 123, 199, 0.06);
          padding: 0 30px;
          height: 100%;
          width: 100%;
          display: flex;
          align-items: center;
          // background-color: #f00;
          box-sizing: border-box;
          .left_row {
            .first {
              display: flex;
              align-items: center;
              .text {
                margin-right: 20px;
                font-size: 14px;

                font-weight: 500;
                color: #666666;
                &.two {
                  margin-right: 4px;
                }
              }
              .pay_down {
                padding: 0 15px;
                // width: 56px;
                height: 20px;
                line-height: 20px;
                background: #ffffff;
                border-radius: 4px;
                border: 1px solid #fb9d48;
                font-size: 14px;
                font-family: PingFangSC-Semibold, PingFang SC;
                font-weight: 600;
                color: #fb9d48;
              }
              .timedown_icon {
                width: 20px;
                height: 20px;
              }
              .appeal_icon {
                margin-right: 14px;
                width: 36px;
                height: 36px;
              }
            }
            .second {
              margin-top: 10px;
              font-size: 12px;
              font-family: PingFangSC-Regular, PingFang SC;
              font-weight: 400;
              color: #666666;
            }
          }
        }
        .appeal_status_block {
          padding: 10px 24px;
          box-sizing: border-box;
          .first {
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            .text {
              margin-right: 20px;
              font-size: 14px;

              font-weight: 500;
              color: #666666;
              &.two {
                margin-right: 4px;
              }
            }
            .pay_down {
              padding: 0 15px;
              // width: 56px;
              height: 20px;
              line-height: 20px;
              background: #ffffff;
              border-radius: 4px;
              border: 1px solid #fb9d48;
              font-size: 14px;
              font-family: PingFangSC-Semibold, PingFang SC;
              font-weight: 600;
              color: #fb9d48;
            }
            .timedown_icon {
              width: 20px;
              height: 20px;
            }
            .appeal_icon {
              margin-right: 14px;
              width: 36px;
              height: 36px;
            }
          }
          .left_text {
            font-size: 12px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            color: #666666;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
      }
    }
  }
  .business_order_mask {
    border-radius: 12px;
    &.trade {
      .el-dialog__body {
        padding-top: 0;
      }
    }

    .el-dialog__header {
      .el-dialog__title {
        font-size: 18px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: #333333;
      }
    }
    .mask_card_block {
      width: 100%;
      background-color: #ffffff;
      &.confirm_pass {
        width: 100%;
        .first {
          margin-top: 12px;
          margin-bottom: 24px;
          font-size: 12px;

          font-weight: 500;
          color: #666666;
        }
        .second {
          display: flex;
          align-items: center;

          .xin {
            margin-right: 7px;
            color: #d54343;
            font-size: 12px;
          }
          .text {
            font-size: 12px;

            font-weight: 500;
            color: #666666;
          }
        }
        .three {
          margin: 8px 0 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          height: 32px;
          border-radius: 6px;
          border: 1px solid #f1f1f1;
          input {
            padding: 0 14px;
            box-sizing: border-box;
            flex: 1;
            border: none;
            outline: none;
            font-size: 12px;

            font-weight: 500;
            color: #999999;
          }
          .eye {
            margin-right: 14px;
            color: #b2c9db;
            cursor: pointer;
          }
        }
        .foure {
          display: flex;
          align-items: center;
          .check_box {
            margin-right: 10px;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            border: 1px solid #b2c9db;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            .child {
              width: 8px;
              height: 8px;
              border-radius: 50%;
              background-color: #fff;
            }
            &.active {
              border-color: #46ad72;

              .child {
                background-color: #46ad72;
              }
            }
          }
          .text {
            font-size: 12px;

            font-weight: 500;
            color: #999999;
          }
        }
        .five {
          margin-top: 40px;
          width: 100%;
          height: 40px;
          background: var( --background-primary-color);
          border-radius: 6px;
          color: #ffffff;
          text-align: center;
          line-height: 40px;
          cursor: pointer;
        }
      }
      &.totrade {
        .time_row {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          .time_icon {
            width: 16px;
            height: 16px;
          }
          .pay_timedown {
            font-size: 16px;

            font-weight: 500;
            color: #fb9d48;
          }
        }
        .first {
          .asset_col {
            margin-right: 47px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            .name {
              font-size: 12px;

              font-weight: 500;
              color: #999999;
            }
            .num {
              margin-top: 4px;
              font-size: 14px;
              font-family: PingFangSC-Semibold, PingFang SC;
              font-weight: 600;
              color: #333333;
              &.green {
                color: #46ad72;
              }
            }
          }
        }
        .second {
          margin-top: 30px;
          width: 100%;

          .first {
            width: 100%;
            display: flex;
            align-items: center;

            span {
              font-size: 12px;

              font-weight: 500;
              color: #999999;
            }
            .line {
              flex: 1;
              margin-left: 4px;
              height: 1px;
              background: #f1f1f1;
              border-radius: 1px;
            }
          }
        }
        .three {
          margin-top: 28px;

          .li {
            margin-bottom: 18px;
            height: 40px;
            background: #f6fbff;
            border-radius: 6px;
            &:last-child {
              margin-bottom: 32px;
            }
            width: 100%;
            display: flex;
            align-items: center;
            .bg_block {
              margin-right: 20px;
              width: 82px;

              padding: 0 8px;
              box-sizing: border-box;
              display: flex;
              align-items: center;
              justify-content: space-between;
              height: 30px;
              //   background: #f6fbff;
              //   border-radius: 6px;
            }
            // .pay_icon {
            //   //   margin-right: 14px;
            //   width: 22px;
            //   height: 22px;
            //   &.card {
            //     height: 16px;
            //   }
            // }
            .check_box {
              width: 12px;
              height: 12px;
              border-radius: 50%;
              border: 1px solid #b2c9db;
              &.active {
                border-color: #46ad72;
                // background-color: #46ad72;
                background-color: rgba(70, 173, 114, 0.5);
              }
            }
            .pay_name {
              //   width: 72px;
              font-size: 12px;

              font-weight: 500;
              //   color:var(--font-primary-color);
              &.card {
                color:var(--font-primary-color);
              }
              &.zfb {
                color: #06b4fd;
              }
              &.wx {
                color: #09bb07;
              }
            }
            // .user_name {
            //   width: 64px;
            //   font-size: 12px;
            //
            //   font-weight: 500;
            //   color: #666666;
            // }
            .pay_bank {
              width: 100px;
              height: 14px;
              font-size: 12px;

              font-weight: 500;
              color: #666666;
            }
            .pay_account {
              flex: 1;
              font-size: 12px;

              font-weight: 500;
              color: #666666;
              border: none;
            }
            // .pay_qr {
            //   width: 14px;
            //   height: 14px;
            // }
          }
        }
        .foure {
          width: 370px;
          height: 40px;
          line-height: 40px;
          text-align: center;

          background: var( --background-primary-color);
          border-radius: 6px;
          font-size: 14px;

          font-weight: 500;
          color: #ffffff;
          cursor: pointer;
        }
      }
      &.totrade.delay_paytime {
        .time_row {
          .time_icon {
            width: 16px;
            height: 16px;
          }
          .pay_timedown {
            color:var(--font-primary-color);
          }
        }
        .first {
          margin-top: 40px;
        }
        .second {
          margin-bottom: 28px;
        }
      }
      &.canceltrade {
        width: 100%;
        .first {
          margin: 15px 0 30px;
          font-size: 14px;
          font-family: PingFangSC-Semibold, PingFang SC;
          font-weight: 600;
        }
        .second {
          font-size: 14px;
          font-family: PingFangSC-Semibold, PingFang SC;
          font-weight: 600;
          color: #999999;
          line-height: 20px;
        }
        .three {
          margin: 34px 0 18px;
          display: flex;
          align-items: center;
          .check_box {
            margin-right: 4px;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            border: 1px solid #b2c9db;
            &.active {
              border-color: #46ad72;
              // background-color: rgba($color: #46ad72, $alpha: 0.5);
              background-color: rgba(70, 173, 114, 0.5);
            }
          }
          .text {
            font-size: 14px;

            font-weight: 500;
            color: #999999;
          }
        }
        .foure {
          width: 370px;
          height: 40px;
          line-height: 40px;
          text-align: center;

          background: var( --background-primary-color);
          border-radius: 6px;
          font-size: 14px;

          font-weight: 500;
          color: #ffffff;
        }
      }
      &.toappeal {
        .first {
          margin-top: 4px;
          font-size: 14px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #666666;
        }
        .second {
          margin-top: 30px;
          width: 100%;
          .li {
            margin-bottom: 26px;
            width: 100%;
            padding: 0 18px;
            box-sizing: border-box;
            display: flex;
            align-items: center;
            height: 60px;
            background: #f6fbff;
            border-radius: 6px;
            &:last-child {
              margin-bottom: 0;
            }
            .left_icon {
              margin-right: 14px;
              width: 24px;
              height: 24px;
            }
            .right_text {
              font-size: 12px;
              line-height: 20px;

              font-weight: 500;
              color: #666666;
            }
          }
        }
        .three {
          margin-top: 26px;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          .btn {
            width: 140px;
            height: 40px;
            // background: #B9B9B9;
            border-radius: 6px;
            color: #fff;
            line-height: 40px;
            text-align: center;
            cursor: pointer;
          }
          .cancle_btn {
            background: #b9b9b9;
          }
          .confirm_btn {
            background: var( --background-primary-color);
          }
        }
      }
      &.submitappeal {
        .first {
          .li {
            margin-bottom: 8px;
            display: flex;
            align-items: center;
            .dian {
              margin-right: 8px;
              width: 4px;
              height: 4px;
              border-radius: 50%;
              background: var( --background-primary-color);
            }
            .text {
              flex: 1;
              font-size: 14px;
              font-family: PingFangSC-Regular, PingFang SC;
              font-weight: 400;
              color: #666666;
            }
          }
        }
        .second {
          .top_block {
            margin: 36px 0 14px;
            .tit {
              margin-bottom: 8px;
              display: flex;
              align-items: center;
              .dian {
                margin-right: 8px;
                width: 4px;
                height: 4px;
                border-radius: 50%;
                background: var( --background-primary-color);
              }
              .text {
                font-size: 12px;

                font-weight: 500;
                color: #666666;
              }
            }

            .el-select {
              width: 100%;
              height: 32px;
              border-color: #f1f1f1;
            }
          }
          .bottom_block {
            .tit {
              margin-bottom: 14px;
              font-size: 12px;

              font-weight: 500;
              color: #666666;
            }
            .appeal_input {
              padding: 6px 14px;
              box-sizing: border-box;
              resize: none;
              outline: none;
              width: 100%;
              height: 78px;
              border-radius: 6px;
              border: 1px solid #f1f1f1;
              font-size: 12px;

              font-weight: 500;
              color: #999999;
            }
            .text_number {
              width: 100%;
              font-size: 12px;

              font-weight: 500;
              color: #999999;
              text-align: right;
            }
          }
        }
        .three {
          margin: 30px 0 22px;
        }
        .foure {
          width: 100%;
          height: 40px;
          background: var( --background-primary-color);
          border-radius: 6px;
          color: #fff;
          text-align: center;
          line-height: 40px;
          cursor: pointer;
        }
      }
      &.confirm_cancel_appeal {
        width: 100%;
        .first {
          margin: 15px 0 30px;
          font-size: 14px;
          font-family: PingFangSC-Semibold, PingFang SC;
          font-weight: 600;
        }
        .second {
          font-size: 14px;
          font-family: PingFangSC-Semibold, PingFang SC;
          font-weight: 600;
          color: #999999;
          line-height: 20px;
        }

        .foure {
          margin-top: 64px;
          width: 370px;
          height: 40px;
          line-height: 40px;
          text-align: center;

          background: var( --background-primary-color);
          border-radius: 6px;
          font-size: 14px;

          font-weight: 500;
          color: #ffffff;
          cursor: pointer;
        }
      }
    }
  }
}
</style>
