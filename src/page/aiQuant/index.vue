<template>
  <div class="ai-quant-page">
    <div class="ai-quant-content" v-loading="loading">
      <div class="ai-quant-poster">
        <div class="ai-quant-poster-left">
          <div class="ai-quant-poster-title">
            {{ $t('quant.t1') }}，{{ $t('quant.t4') }}
          </div>
          <div class="ai-quant-poster-info">
            <p class="text">{{ $t('quant.t5') }}</p>
            <p class="text">{{ $t('quant.t6') }}</p>
            <p class="text">{{ $t('quant.t7') }}</p>
          </div>
          <div class="ai-quant-poster-btn">
            <div class="ai-quant-poster-btn-title">
              {{ $t('quant.t8') }}
            </div>
            <div class="ai-quant-poster-btn-main">
              <div class="ai-quant-poster-btn-item" >
                <span>
                  {{ $t('quant.t9') }} (USDT)
                </span>
                <span>
                  +{{ topProfitData.totalProfit || 0 }}
                </span>
              </div>
              <div class="ai-quant-poster-btn-item">
                <span>
                  {{ $t('pageContent.aiQuant.yesterdayTotalProfit') }}（USDT）
                </span>
                <span>
                  +{{ topProfitData.todayProfit || 0 }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="ai-quant-poster-right">
          <img src="@/assets/Refactor/aiQuant/bg.png" alt="" />
        </div>
      </div>
      <div class="ai-quant-product">
        <div class="ai-quant-product-title">{{ $t("finance.t50") }}</div>
        <div class="swiper-boxs">
          <swiper
            :options="swiperOptions"
            ref="mySwiperRef"
            class="my-swiper"
          >
          <swiper-slide v-for="item in currentList" :key="item.id">
            <div class="ai-quant-product-banner">
                <div
                class="ai-quant-product-banner-item"
              >
                <div class="ai-quant-product-banner-item-token">
                  <img class="banner-icon" :src="item.icon" alt="" />
                  <div class="banner-token">{{ item.productName }}</div>
                  <img
                    v-if="item.hot"
                    class="banner-hot"
                    src="@/assets/imgs/finance/3.png"
                    alt=""
                  />
                  <!-- <div class="banner-tag">
                    {{ item.type === 1 ? $t("finance.t51") : $t("finance.t52") }}
                  </div> -->
                </div>
                <div class="ai-quant-product-banner-item-infos">
                  <span>
                    {{ $t('quant.t11') }}：{{ item.minMonthlyRate || 0 }}%-{{ item.maxMonthlyRate || 0 }}%
                  </span>
                  <span>
                    {{ $t('quant.t12') }}：{{ item.minAmount || 0 }}-{{ item.maxAmount || 0 }}USDT
                  </span>
                </div>
                <div class="ai-quant-product-banner-item-participate">
                  <span>
                    {{ $t('quant.t13') }}：
                  </span>
                  <span>
                    {{ $t('quant.t3', { num: item.participants || 0 }) }}
                  </span>
                </div>
                <div class="ai-quant-product-banner-item-des" v-if="item.tradableTimes <= 0">
                  {{ $t('quant.t15', { d: item.againTime.days, h: item.againTime.hours, m: item.againTime.minutes }) }}
                </div>
                <div class="ai-quant-product-banner-item-des" v-else>
                  <!-- {{ $t('quant.t16', { num: item.totalTradableTimes }) }} -->
                  {{ $t('quant.t16', { num: item.tradableTimes }) }}
                </div>
                <div
                  class="ai-quant-product-banner-item-btn"
                  :class="{ 'disabled': item.tradableTimes <= 0 ? true : false }"
                  @click="buyProductFn(item)"
                  >
                  {{ item.tradableTimes <= 0 ? item.monthParticipants ?  $t('quant.t58') : $t('quant.t59') : $t('quant.t14') }}
                </div>
              </div>
            </div>
          </swiper-slide>
          </swiper>
          <div class="ai-quant-product-banner-left" @click="prevSlide">
            <!-- <img src="@/assets/Refactor/aiQuant/ai-swipler-arrow.svg" alt="" /> -->
            <i class="el-icon-arrow-left"></i>
          </div>
          <div class="ai-quant-product-banner-right" @click="nextSlide">
            <!-- <img src="@/assets/Refactor/aiQuant/ai-swipler-arrow.svg" alt="" /> -->
            <i class="el-icon-arrow-right"></i>
          </div>
        </div>

        <!-- <div class="ai-quant-product-banner">
          <div
            class="ai-quant-product-banner-item"
            v-for="(item, index) in hotList"
            :key="index"
          >
            <div class="ai-quant-product-banner-item-token">
              <img class="banner-icon" :src="item.icon" alt="" />
              <div class="banner-token">{{ item.coin }}</div>
              <img
                v-if="item.hot"
                class="banner-hot"
                src="@/assets/imgs/finance/3.png"
                alt=""
              />
              <div class="banner-tag">
                {{ item.type === 1 ? $t("finance.t51") : $t("finance.t52") }}
              </div>
            </div>
            <div class="ai-quant-product-banner-item-rate">
              <div class="rate-lable">{{ $t("finance.t53") }}</div>
              <div class="rate-value">{{ item.rate }}%</div>
            </div>
            <div class="ai-quant-product-banner-item-time">
              <div class="time-box">

              </div>
              <div class="time-box">
                <template v-if="item.type === 2">
                  <div class="time-box-lable">{{ $t("finance.t55") }}</div>
                  <div class="time-box-value">{{ item.days }}{{ $t("finance.t56") }}</div>
                </template>
              </div>
            </div>
            <div
              class="ai-quant-product-banner-item-btn"
              @click="buyProductFn(item, true)"
            >
              {{ $t("finance.t57") }}
            </div>
          </div>
          <div class="ai-quant-product-banner-left" @click="changePage(0)">
            <img src="@/assets/imgs/finance/left.png" alt="" />
          </div>
          <div class="ai-quant-product-banner-right" @click="changePage(1)">
            <img src="@/assets/imgs/finance/right.png" alt="" />
          </div>
        </div> -->
      </div>
      <div class="ai-quant-table">
        <div class="ai-quant-table-tabs">
          <div class="ai-quant-table-tabs-main">
            <div
              class="ai-quant-table-tabs-item"
              :id="activeName === 1 ? 'tabs-active' : ''"
              @click="handleClick(1)"
            >
              <div class="tabs-item-text">{{ $t('quant.t8') }}</div>
              <div class="tabs-item-active"></div>
            </div>
            <div
              class="ai-quant-table-tabs-item"
              :id="activeName === 2 ? 'tabs-active' : ''"
              @click="handleClick(2)"
            >
              <div class="tabs-item-text">{{ $t('quant.t2') }}</div>
              <div class="tabs-item-active"></div>
            </div>
          </div>
        </div>

        <div class="ai-quant-table-main" v-if="activeName === 1">
          <div class="ai-quant-no-data-intro" v-if="!tableData || tableData.length === 0">
            <div class="ai-quant-no-data-intro-title">
                 <img src="@/assets/Refactor/aiQuant/photo.png" alt="">
            </div>

            <div class="ai-quant-no-data-intro-title">
              {{ $t('quant.t17') }}
            </div>
            
            <div class="ai-quant-no-data-intro-sub-title">
              {{ $t('quant.t18') }}
            </div>
            <div class="ai-quant-no-data-intro-sub-title">
              {{ $t('quant.t19') }}
            </div>

            <div class="ai-quant-no-data-intro-main">
              <div class="ai-quant-no-data-intro-main-item">
                <img src="@/assets/Refactor/aiQuant/intro.svg" alt="" class="item-icon">
                <div class="item-content">
                  <div class="item-title">{{ $t('pageContent.aiQuant.intro.highYield') }}</div>
                  <div class="item-description">{{ $t('quant.t21', { num: 18 }) }}</div>
                </div>
              </div>
              <div class="ai-quant-no-data-intro-main-item">
                <img src="@/assets/Refactor/aiQuant/intro.svg" alt="" class="item-icon">
                <div class="item-content">
                  <div class="item-title">{{ $t('pageContent.aiQuant.intro.flexible') }}</div>
                  <div class="item-description">{{ $t('quant.t23') }}</div>
                </div>
              </div>
              <div class="ai-quant-no-data-intro-main-item">
                <img src="@/assets/Refactor/aiQuant/intro.svg" alt="" class="item-icon">
                <div class="item-content">
                  <div class="item-title">{{ $t('pageContent.aiQuant.intro.aiStrategy') }}</div>
                  <div class="item-description">{{ $t('quant.t25') }}</div>
                </div>
              </div>
            </div>

            <!-- <div class="ai-quant-no-data-intro-btn" @click="scrollToProducts">
              {{ $t('quant.t27') }}
            </div> -->
          </div>
          <div class="ai-quant-table-main-stat" v-if="tableData && tableData.length > 0">
            <div class="ai-quant-table-main-stat-item">
              <div class="ai-quant-table-main-stat-item-title">
                {{ $t('quant.t9') }} (USDT)
              </div>
              <div class="ai-quant-table-main-stat-item-value">
                {{ financialHoldTotal && financialHoldTotal.totalProfit ? financialHoldTotal.totalProfit : 0 }}
              </div>
            </div>
            <div class="ai-quant-table-main-stat-item">
              <div class="ai-quant-table-main-stat-item-title">
                {{ $t('pageContent.aiQuant.yesterdayProfit') }} (USDT)
              </div>
              <div class="ai-quant-table-main-stat-item-value">
                {{ financialHoldTotal && financialHoldTotal.todayProfit ? financialHoldTotal.todayProfit : 0 }}
              </div>
            </div>
            <div class="ai-quant-table-main-stat-item">
              <div class="ai-quant-table-main-stat-item-title">
                {{ $t('quant.t30') }} (USDT)
              </div>
              <div class="ai-quant-table-main-stat-item-value">
                {{ financialHoldTotal && financialHoldTotal.totalAmount ? financialHoldTotal.totalAmount : 0 }}
              </div>
            </div>
          </div>
          <el-table
            v-if="tableData && tableData.length > 0"
            :data="tableData"
            :border="false"
            cell-class-name="table-cell"
            :header-cell-style="{ 
              fontSize: '12px !important', 
              color: 'var(--font-subtitle)', 
              fontWeight: 400, 
              fontFamily: 'HarmonyOS Sans',
            }"
            style="width: 100%;"
          >
            <el-table-column prop="icon" :label="$t('future.名称')" align="left">
              <template slot-scope="scope">
                <div class="table-normal-text">
                  {{ scope.row.productName }}
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="amount" :label="$t('quant.t35')" width="200px" align="center">
              <template slot-scope="scope">
                <div class="table-currency-text">
                  {{ scope.row.amount || '-' }} {{ scope.row.coin }}
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="incomeAmount" :label="$t('quant.t61')" align="center">
              <template slot-scope="scope">
                <div class="table-currency-text">
                  {{ scope.row.incomeAmount || 0 }} {{ scope.row.coin }}
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="rate" :label="$t('quant.t62')" align="center">
              <template slot-scope="scope">
                <div class="table-normal-text">
                  {{ scope.row.rate || '-' }}%
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="incomeTime" :label="$t('future.时间')" align="right">
              <template slot-scope="scope">
                <div class="table-date-text">
                  {{ scope.row.incomeTime ? formatDateTime(scope.row.incomeTime) : '-' }}
                </div>
              </template>
            </el-table-column>
            <el-table-column :label="$t('future.操作')" width="120px" align="center">
              <template slot-scope="scope">
                <!--  v-if="scope.row.status === 1" -->
                <div 
                  class="redeem-button" 
                  @click="openRedeemDialog(scope.row)"
                >
                  {{ $t('quant.t37') }}
                </div>
                <!-- <div v-else class="redeem-disabled">
                  {{ $t('quant.t43') }}
                </div> -->
              </template>
            </el-table-column>
          </el-table>
        </div>

        <div class="ai-quant-table-main-rules" v-else>
          <div class="ai-quant-table-main-rules-title">
            {{ $t('quant.t2') }}
          </div>
          <div class="ai-quant-table-main-rules-content">
            <h3>{{ $t('quant.rules1') }}</h3>
            <div class="rules-section">
              {{ $t('quant.rules2') }}<br>
              {{ $t('quant.rules3') }}<br>
              {{ $t('quant.rules4') }}<br>
              {{ $t('quant.rules5') }}<br>
              {{ $t('quant.rules6') }}<br>
              {{ $t('quant.rules7') }}<br>
              {{ $t('quant.rules8', { singleLimit: financeConfig.monthSingleFinanceProductTimes, totalLimit: financeConfig.monthTotalFinanceProductTimes }) }}<br>
              {{ $t('quant.rules9') }}<br>
              {{ $t('quant.rules10') }}<br>
              {{ $t('quant.rules11') }}<br>
            </div>
            <h3>{{ $t('quant.rules12') }}</h3>
            <div class="rules-section">
              {{ $t('quant.rules13') }}<br>
              {{ $t('quant.rules14') }}<br>
              {{ $t('quant.rules15') }}<br>
              {{ $t('quant.rules16') }}<br>
              {{ $t('quant.rules17') }}<br>
              {{ $t('quant.rules18') }}<br>
              {{ $t('quant.rules19') }}<br>
              {{ $t('quant.rules20') }}<br>
              {{ $t('quant.rules21') }}<br>
              {{ $t('quant.rules22') }}<br>
              {{ $t('quant.rules23') }}<br>
              {{ $t('quant.rules24') }}<br>
            </div>
            <h3>{{ $t('quant.rules25') }}</h3>
            <div class="rules-section">
              {{ $t('quant.rules26') }}<br>
              {{ $t('quant.rules27') }}<br>
            </div>
            <h3>{{ $t('quant.rules28') }}</h3>
            <div class="rules-section">
              {{ $t('quant.rules29') }}<br>
              {{ $t('quant.rules30') }}<br>
              {{ $t('quant.rules31') }}<br>
              {{ $t('quant.rules32') }}<br>
            </div>
          </div>
        </div>  

      </div>
    </div>
    <div class="ai-quant-modal"></div>
    <el-dialog
      :title="$t('quant.t1')"
      :visible.sync="dialogVisible"
      width="500px"
      :before-close="handleClose"
    >
      <div class="my-dialog">
        <div class="my-dialog-buy" v-if="!buyOrSucceed">
          <div class="product-name">
            <div class="title">{{ $t('future.名称') }}</div>
            <div class="name">{{ dialogActive && dialogActive.productName ? dialogActive.productName : '' }}</div>
          </div>
          <div class="sg-quantity">
            <div class="sg-quantity-title">{{ $t('finance.t62') }}</div>
            <div class="sg-quantity-input">
              <el-input
                :placeholder="$t('finance.t67') + ': ' +
                  (dialogActive && dialogActive.minPrice
                    ? dialogActive.minPrice
                    : 0)
                  "
                v-model="sgValue"
                class="sg-quantity-input-main"
                @input="handleInputChange"
                @blur="handleInputBlur"
                @keypress.native="handleKeyPress"
              >
              </el-input>
              <div class="sg-quantity-token">
                {{ dialogActive && dialogActive.coin ? dialogActive.coin : "" }}
              </div>
              <div class="sg-quantity-max" @click="maxsgFn">{{ $t('finance.t64') }}</div>
            </div>
            <div class="sg-quantity-balance">
              <div>{{ $t('finance.t65') }}</div>
              <div class="sg-quantity-balance-value">{{ lcbalance }}</div>
              <img
                @click="sgquantityFn"
                class="sg-quantity-transfer"
                src="@/assets/Refactor/finance/7.png"
                alt=""
              />
            </div>
          </div>
          <div class="single-kz">
            <div class="single-kz-title">
              {{ $t('finance.t66') }}
            </div>
            <div class="single-kz-main">
              <div class="single-kz-row">
                <div class="single-kz-lable">{{ $t('finance.t67') }}</div>
                <div class="single-kz-value">
                  {{
                    dialogActive && dialogActive.minPrice
                      ? dialogActive.minPrice
                      : 0
                  }}
                  {{
                    dialogActive && dialogActive.coin ? dialogActive.coin : ""
                  }}
                </div>
              </div>
              <div class="single-kz-row">
                <div class="single-kz-lable">{{ $t('finance.t68') }}</div>
                <div class="single-kz-value">
                  {{
                    dialogActive && dialogActive.maxPrice
                      ? dialogActive.maxPrice
                      : 0
                  }}
                  {{
                    dialogActive && dialogActive.coin ? dialogActive.coin : ""
                  }}
                </div>
              </div>
              <div class="single-kz-row">
                <div class="single-kz-lable">{{ $t('finance.t69') }}</div>
                <div class="single-kz-value">
                  {{
                    dialogActive && dialogActive.coin ? dialogActive.coin : ""
                  }}
                </div>
              </div>
              <div class="single-kz-row">
                <div class="single-kz-lable">{{ $t('finance.t70') }}</div>
                <div class="single-kz-value single-kz-value-green">

                  {{ $t('quant.t57', { value: `${estimateValue} ${dialogActive && dialogActive.coin ? dialogActive.coin : ""}` }) }}
                </div>
              </div>
            </div>
          </div>
          <div class="sg-rule">
            <div class="sg-rule-title">
              {{ $t('quant.t63') }}
            </div>
            <div class="sg-rule-main">
              <div class="sg-rule-row">
                <!-- <img src="@/assets/Refactor/aiQuant/dot.svg" class="sg-rule-dot" alt=""> -->
                <span class="sg-rule-dot"></span>
                <div class="sg-rule-lable">{{ $t('quant.t64') }}</div>
                <div class="sg-rule-value">
                  {{
                    dialogActive && dialogActive.currentTime
                      ? momentFn(dialogActive.currentTime)
                      : ""
                  }}
                </div>
              </div>
              <div class="sg-rule-row">
                <!-- <img src="@/assets/Refactor/aiQuant/dot.svg" class="sg-rule-dot" alt=""> -->
                <span class="sg-rule-dot"></span>
                <div class="sg-rule-lable">{{ $t('quant.t65') }}</div>
                <div class="sg-rule-value">
                  {{
                    dialogActive && dialogActive.tomorrowTime
                      ? momentFn(dialogActive.tomorrowTime)
                      : ""
                  }}
                </div>
              </div>
              <div class="sg-rule-row">
                <!-- <img src="@/assets/Refactor/aiQuant/dot.svg" class="sg-rule-dot" alt=""> -->
                <span class="sg-rule-dot"></span>
                <div class="sg-rule-lable">
                  {{
                    dialogActive && dialogActive.type === 1
                      ? $t('quant.t66')
                      : $t('finance.t75')
                  }}
                </div>
                <div class="sg-rule-value">
                  {{
                    dialogActive
                      ? dialogActive.type === 1
                        ? momentFn(dialogActive.startIncomeTime)
                        : momentFn(dialogActive.endTime)
                      : ""
                  }}
                </div>
              </div>
            </div>
          </div>
          <div class="sg-radio">
            <el-checkbox  v-model="sgradio" />
            <div class="sg-radio-content">
              {{ $t('finance.t76') }}
              <span @click="openUserAgreement" class="sg-radio-link">{{ formatTextByLocale($t('pageContent.aiCopyUserAgreement')) }}</span>
              {{ $t('pageContent.and') }}
              <span @click="openRiskAgreement" class="sg-radio-link">{{ formatTextByLocale($t('pageContent.aiCopyRiskAgreement')) }}</span>
            </div>
          </div>
          <div class="sg-foot">
            <div class="sg-foot-btn" @click="dialogVisible = false">{{ $t('finance.t78') }}</div>
            <div class="sg-foot-ok" @click="buyFn()" v-loading="applyIng">{{ $t('finance.t79') }}</div>
          </div>
        </div>
        <div class="my-dialog-succeed" v-else>
          <div align="center">
            <img
              class="succeed-logo"
              src="@/assets/Refactor/finance/6.png"
              alt=""
            />
          </div>

          <div class="succeed-title">
            {{ $t('finance.t80') }}
          </div>
          <div class="sg-num">
            <div>{{ $t('finance.t58') }}</div>
            <div class="sg-num-value">
              {{ dialogActive && dialogActive.productName ? dialogActive.productName : "" }}
            </div>
          </div>
          <div class="sg-num">
            <div>{{ $t('finance.t62') }}</div>
            <div class="sg-num-value">
              {{ sgValue }} {{ dialogActive && dialogActive.coin ? dialogActive.coin : "" }}
            </div>
          </div>
          <div class="sg-rule">
            <div class="sg-rule-title">
              {{ $t('finance.t71') }}
            </div>
            <div class="sg-rule-main">
              <div class="sg-rule-row">
                <!-- <img src="@/assets/Refactor/aiQuant/dot.svg" class="sg-rule-dot" alt=""> -->
                <span class="sg-rule-dot"></span>
                <div class="sg-rule-lable">{{ $t('quant.t64') }}</div>
                <div class="sg-rule-value">
                  {{
                    dialogActive && dialogActive.currentTime
                      ? momentFn(dialogActive.currentTime)
                      : ""
                  }}
                </div>
              </div>
              <div class="sg-rule-row">
                <!-- <img src="@/assets/Refactor/aiQuant/dot.svg" class="sg-rule-dot" alt=""> -->
                <span class="sg-rule-dot"></span>
                <div class="sg-rule-lable">{{ $t('quant.t65') }}</div>
                <div class="sg-rule-value">
                  {{
                    dialogActive && dialogActive.tomorrowTime
                      ? momentFn(dialogActive.tomorrowTime)
                      : ""
                  }}
                </div>
              </div>
              <div class="sg-rule-row">
                <!-- <img src="@/assets/Refactor/aiQuant/dot.svg" class="sg-rule-dot" alt=""> -->
                <span class="sg-rule-dot"></span>
                <div class="sg-rule-lable">
                  {{
                    dialogActive && dialogActive.type === 1
                      ? $t('quant.t66')
                      : $t('finance.t75')
                  }}
                </div>
                <div class="sg-rule-value">
                  {{
                    dialogActive
                      ? dialogActive.type === 1
                        ? momentFn(dialogActive.startIncomeTime)
                        : momentFn(dialogActive.endTime)
                      : ""
                  }}
                </div>
              </div>
            </div>
          </div>
          <div class="sg-foot">
            <div class="sg-foot-btn" @click="handleClose()">{{ $t('finance.t81') }}</div>
            <div class="sg-foot-ok" @click="jumpFn(0)">{{ $t('pageContent.goToAiCopyAccount') }}</div>
          </div>
        </div>
      </div>
    </el-dialog>

    <!-- 赎回弹窗 -->
    <el-dialog
      :title="$t('pageContent.aiQuant.redeem.title')"
      :visible.sync="redeemDialogVisible"
      width="484px"
      :before-close="handleRedeemClose"
    >
      <div class="redeem-dialog">
        <!-- 产品信息 -->
        <div class="product-info">
          <div class="info-row">
            <span class="info-label">{{ $t('pageContent.aiQuant.redeem.productName') }}</span>
            <span class="info-value profit-text">{{ redeemProduct && redeemProduct.productName ? redeemProduct.productName : '' }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">{{ $t('pageContent.aiQuant.redeem.totalProfit') }}</span>
            <span class="info-value">{{ redeemProduct && redeemProduct.incomeAmount ? redeemProduct.incomeAmount : 0 }} {{ redeemProduct && redeemProduct.coin ? redeemProduct.coin : '' }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">{{ $t('pageContent.aiQuant.redeem.monthlyRate') }}</span>
            <span class="info-value">{{ redeemProduct && redeemProduct.rate ? redeemProduct.rate : '-' }}%</span>
          </div>
          <div class="info-row">
            <span class="info-label">{{ $t('pageContent.aiQuant.redeem.status') }}</span>
            <span class="info-value">{{ $t('pageContent.aiQuant.redeem.earning') }}</span>
          </div>
        </div>

        <!-- 赎回类型选择 -->
        <div class="redeem-type-section">
          <div class="redeem-type-buttons">
            <div 
              class="redeem-type-btn" 
              :class="{ 
                active: redeemType === 'partial', 
                disabled: isPartialRedeemDisabled 
              }"
              @click="handlePartialClick"
              style="height: 44px; min-height: 44px; line-height: 44px;"
            >
              <div class="radio-icon">
                <i class="el-icon-check" v-if="redeemType === 'partial'"></i>
              </div>
              {{ $t('pageContent.aiQuant.redeem.partialRedeem') }}
            </div>
            <div 
              class="redeem-type-btn"
              :class="{ active: redeemType === 'full' }"
              @click="handleFullClick"
              style="height: 44px; min-height: 44px; line-height: 44px;"
            >
              <div class="radio-icon">
                <i class="el-icon-check" v-if="redeemType === 'full'"></i>
              </div>
              {{ $t('pageContent.aiQuant.redeem.fullRedeem') }}
            </div>
          </div>
        </div>

        <!-- 赎回金额输入 -->
        <div class="redeem-amount-section">
          <div class="section-title">{{ $t('pageContent.aiQuant.redeem.redeemAmount') }}</div>
          <div class="amount-input-container">
            <div class="input-group">
              <el-input
                v-model="redeemAmount"
                :placeholder="redeemType === 'full' ? '全部金额' : $t('pageContent.aiQuant.redeem.enterAmount')"
                :readonly="redeemType === 'full'"
                class="amount-input"
                :class="{ 'readonly-input': redeemType === 'full' }"
                @input="handleRedeemAmountInput"
              >
              </el-input>
              <div class="input-suffix-group">
                <span class="currency">USDT</span>
                <span 
                  class="max-btn" 
                  @click="setMaxRedeem" 
                  v-if="redeemType === 'partial'"
                >
                  {{ $t('pageContent.aiQuant.redeem.maximum') }}
                </span>
              </div>
            </div>
          </div>

          <!-- 限额提示 - 部分赎回时显示 -->
          <div class="limit-info" v-if="redeemType === 'partial'">
            <div class="limit-row">{{ $t('pageContent.aiQuant.redeem.maxRedeemAmount', { amount: calculateMaxRedeem() }) }}</div>
            <div class="limit-row">{{ $t('pageContent.aiQuant.redeem.currentAmount', { amount: redeemProduct && (redeemProduct.effectiveAmount || redeemProduct.totalAmount || redeemProduct.amount) ? (redeemProduct.effectiveAmount || redeemProduct.totalAmount || redeemProduct.amount) : 0 }) }}</div>
            <div class="limit-row">{{ $t('pageContent.aiQuant.redeem.minAmount', { amount: redeemProduct && redeemProduct.minAmount ? redeemProduct.minAmount : getMinAmount() }) }}</div>
          </div>

          <!-- 全部赎回信息提示 -->
          <div class="limit-info" v-else>
            <div class="limit-row">{{ $t('pageContent.aiQuant.redeem.currentAmount', { amount: redeemProduct && (redeemProduct.effectiveAmount || redeemProduct.totalAmount || redeemProduct.amount) ? (redeemProduct.effectiveAmount || redeemProduct.totalAmount || redeemProduct.amount) : 0 }) }}</div>
          </div>

          <!-- 注意事项 -->
          <div class="notice-text">
            {{ redeemType === 'partial' ? $t('pageContent.aiQuant.redeem.partialNotice') : $t('pageContent.aiQuant.redeem.fullNotice') }}
          </div>
        </div>

        <!-- 按钮区域 -->
        <div class="dialog-footer">
          <div class="footer-btn cancel-btn" @click="handleRedeemClose">{{ $t('pageContent.aiQuant.redeem.cancel') }}</div>
          <div class="footer-btn confirm-btn" @click="confirmRedeem">{{ $t('pageContent.aiQuant.redeem.confirm') }}</div>
        </div>
      </div>
    </el-dialog>

    <!-- 赎回确认弹窗 -->
    <el-dialog
      :title="$t('pageContent.aiQuant.redeem.confirmTitle')"
      :visible.sync="confirmRedeemDialogVisible"
      width="430px"
      :before-close="handleConfirmClose"
    >
      <div class="confirm-redeem-dialog">
        <div class="confirm-message">
          {{ $t('pageContent.aiQuant.redeem.confirmMessage') }}
        </div>
        <div class="confirm-footer">
          <div class="confirm-btn cancel-btn" @click="handleConfirmClose">{{ $t('pageContent.aiQuant.redeem.cancel') }}</div>
          <div class="confirm-btn redeem-btn" @click="executeRedeem">{{ $t('pageContent.aiQuant.redeem.confirmRedeem') }}</div>
        </div>
      </div>
    </el-dialog>

    <!-- 二次确认弹窗 -->
    <el-dialog
      :title="$t('pageContent.pleaseReadAndAgreeTerms')"
      :visible.sync="confirmDialogVisible"
      width="400px"
      :before-close="cancelConfirm"
    >
      <div class="confirm-redeem-dialog">
        <div class="confirm-message">
          <span>{{$t('finance.t76')}}</span>
          <a href="#" @click.prevent="openUserAgreement" class="agreement-link">
            {{ formatTextByLocale($t('pageContent.aiCopyUserAgreement')) }}
          </a> 
          <span>{{ $t('pageContent.and') }}</span>
          <a href="#" @click.prevent="openRiskAgreement" class="agreement-link">
            {{ formatTextByLocale($t('pageContent.aiCopyRiskAgreement')) }}
          </a>
        </div>
        <div class="confirm-footer">
          <div class="confirm-btn cancel-btn" @click="cancelConfirm">{{ $t('pageContent.disagree') }}</div>
          <div class="confirm-btn redeem-btn" @click="checkAgreement" >{{$t('register.t11')}}</div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import moment from "moment";
import { Swiper, SwiperSlide } from "vue-awesome-swiper";
import "swiper/css/swiper.css";
import { formatTextByLocale } from '@/util/common.js';
import { getZendeskLocale } from '@/lib/utils/lang'
export default {
  name: "ai-quant-index",
  components: {
    Swiper,
    SwiperSlide
  },
  data() {
    return {
      activeName: 1, // 1活期 2定期
      searchVaule: "",
      applyIng: false,
      tableData: [],
      currentList: [],
      loading: false,
      dialogVisible: false,
      confirmDialogVisible: false,
      sgradio: false,
      sgValue: "",
      dialogTitle: "",
      coin: "",
      dialogData: [],
      dialogActive: null,
      buyOrSucceed: 0, // 0是买 1是成功
      lcbalance: 0,
      // 赎回相关变量
      redeemDialogVisible: false,
      confirmRedeemDialogVisible: false,
      redeemType: 'partial', // partial: 部分赎回, full: 全部赎回
      redeemAmount: '',
      redeemProduct: null,
      financialHoldTotal: null,
      topProfitData: {
        totalProfit: 0,
        todayProfit: 0
      },
      financeConfig: {
        monthSingleFinanceProductTimes: 1,
        monthTotalFinanceProductTimes: 4
      },
      swiperOptions: {
        slidesPerView: 3, // 显示3个滑块
        spaceBetween: 15, // 滑块间距
        loop: false, // 关闭循环模式，避免重复渲染
        pagination: {
          el: '.swiper-pagination',
          clickable: true
        },
        navigation: {
          nextEl: '.ai-quant-product-banner-right',
          prevEl: '.ai-quant-product-banner-left'
        },
        breakpoints: {
          // 响应式配置
          1024: {
            slidesPerView: 3
          },
          768: {
            slidesPerView: 2
          },
          640: {
            slidesPerView: 1
          }
        },
        on: {
          click: (e) => {
            if (e.target.closest('.ai-quant-product-banner-item-btn')) {
              const slideEl = e.target.closest('.swiper-slide');
              if (slideEl) {
                const index = parseInt(slideEl.getAttribute('data-swiper-slide-index') || 0);
                const item = this.currentList[index];
                if (item) {
                  this.buyProductFn(item);
                }
              }
            }
          }
        }
      }
    };
  },
  computed: {
    estimateValue() {
      // 如果没有输入金额或没有产品信息，返回空
      if (!this.sgValue || !this.dialogActive) {
        return '0';
      }

      // 使用实际金额或余额的较小值来计算，但不修改sgValue
      const amount = Math.min(parseFloat(this.sgValue) || 0, parseFloat(this.lcbalance) || 0);
      const minRate = this.dialogActive.minMonthlyRate || 0;
      const maxRate = this.dialogActive.maxMonthlyRate || 0;

      // 计算每日收益范围（月化率 / 30）
      const minDailyIncome = (amount * minRate / 100 / 30).toFixed(2);
      const maxDailyIncome = (amount * maxRate / 100 / 30).toFixed(2);

      // 如果最小和最大相同，只显示一个值
      if (minRate === maxRate) {
        return parseFloat(minDailyIncome).toString();
      }

      // 显示范围
      return `${parseFloat(minDailyIncome)}-${parseFloat(maxDailyIncome)}`;
    },

    // 是否禁用部分赎回
    isPartialRedeemDisabled() {
      if (!this.redeemProduct) {
        return false;
      }
      const effectiveAmount = this.redeemProduct.effectiveAmount || this.redeemProduct.totalAmount || this.redeemProduct.amount || 0;
      const minAmount = this.redeemProduct.minAmount || this.getMinAmount();
      const isDisabled = effectiveAmount <= minAmount;
      // 当有效金额小于等于最小金额时，禁用部分赎回
      return isDisabled;
    }
  },
  async created() {
    this.getInit();
    this.getFinanceProductData();
    this.getFinanceConfig(); 
    
    if (this.activeName === 1) {
      this.getIncomeDetail();
    }
  },
  methods: {
    formatTextByLocale,
    // 处理赎回金额输入，限制小数点后8位
    handleRedeemAmountInput(value) {
      // 如果是只读状态，不处理
      if (this.redeemType === 'full') {
        return;
      }
      
      // 移除非数字字符（保留数字和小数点）
      let cleanValue = value.replace(/[^\d.]/g, '');
      
      // 防止多个小数点
      const dotIndex = cleanValue.indexOf('.');
      if (dotIndex !== -1) {
        // 保留第一个小数点，移除后续的小数点
        cleanValue = cleanValue.substring(0, dotIndex + 1) + 
                    cleanValue.substring(dotIndex + 1).replace(/\./g, '');
        
        // 限制小数点后8位
        if (cleanValue.length > dotIndex + 9) {
          cleanValue = cleanValue.substring(0, dotIndex + 9);
        }
      }
      
      // 防止以小数点开头
      if (cleanValue.startsWith('.')) {
        cleanValue = '0' + cleanValue;
      }
      
      // 更新值
      this.redeemAmount = cleanValue;
    },
    
    jumpFn(bol) {
      if (bol == 0) {
        window.location.href =
          "/" + this.$route.params.lang + "/userasset/v2?menu=6";
      } else {
        window.location.href =
          "/" + this.$route.params.lang + "/userasset/v2?menu=3&financialType=fourth";
      }
    },
    prevSlide() {
      if (this.$refs.mySwiperRef && this.$refs.mySwiperRef.$swiper) {
        this.$refs.mySwiperRef.$swiper.slidePrev();
      }
    },
    nextSlide() {
      if (this.$refs.mySwiperRef && this.$refs.mySwiperRef.$swiper) {
        this.$refs.mySwiperRef.$swiper.slideNext();
      }
    },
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
    },
    async getFinanceProductData() {
      try {
        const { data } = await this.$Server.get("/ucenter/app/financeProduct/data");
        if (data.code === 0 && data.data) {
          const profitData = data.data;
          // 更新顶部收益数据（使用响应式数据）
          this.topProfitData = {
            totalProfit: profitData.totalProfit || 0,
            todayProfit: profitData.todayProfit || 0
          };
          // 更新表格统计区域的数据
          this.financialHoldTotal = {
            totalProfit: profitData.totalProfit || 0,
            todayProfit: profitData.todayProfit || 0,
            totalAmount: profitData.totalAmount || 0
          };
        }
      } catch (error) {
        console.error("获取理财产品收益数据失败:", error);
      }
    },
    async getInit() {
      this.loading = true;
      try {
        // 获取理财产品列表
        const { data } = await this.$Server.get("/ucenter/app/financeProduct/list", {
          current: 1,
          pageSize: 20
        });


        if (data.code === 0 && data.data) {
        
          const productList = data.data.records || [];

          // 格式化产品数据以适配现有UI
          const formattedList = productList.map(item => ({
            id: item.id,
            coin: item.coin || 'USDT',
            productName: item.productName,
            icon: item.icon, // 使用默认图标
            hot: item.participants > 1000, // 参与人数大于1000标记为热门
            type: 1, // 默认为活期类型
            rate: `${item.minMonthlyRate}-${item.maxMonthlyRate}`,
            minMonthlyRate: item.minMonthlyRate,
            maxMonthlyRate: item.maxMonthlyRate,
            minAmount: item.minAmount,
            maxAmount: item.maxAmount,
            participants: item.participants,
            saveNo: item.saveNo,
            minPrice: item.minAmount, // dialog中使用的字段
            maxPrice: item.maxAmount, // dialog中使用的字段
            isLimited: item.tradableTimes <= 0, // 是否限制购买
            againTime: this.calculateRemainingTime(item.againTradeTime), // 计算剩余时间
            ...item
          }));

          // 直接使用所有产品数据
          this.currentList = formattedList;

          // 设置表格数据
          if (this.activeName === 1) {
            // 切换到收益明细
            this.getIncomeDetail();
          } else {
            this.tableData = [];
          }

          this.loading = false;
        } else {
          // 如果请求失败也要设置 loading 为 false
          this.loading = false;
        }
      } catch (error) {
        console.error("获取理财产品列表失败:", error);
        this.loading = false;
      }
    },
    async getIncomeDetail() {
      try {
        const { data } = await this.$Server.get("/ucenter/app/financeProduct/orders", {
          current: 1,
          pageSize: 1000
        });

        if (data.code === 0 && data.data && data.data.financeProductOrders) {
          // 格式化订单数据
          this.tableData = data.data.financeProductOrders.map(item => ({
            coin: item.coin || '',
            productName: item.financeProductName || '',
            amount: item.effectiveAmount || item.totalAmount || '-', // 优先使用有效金额，部分赎回后会更新
            incomeAmount: item.totalIncomeAmount || 0, // 使用总收益金额
            incomeTime: item.lastIncomeTime || item.createTime || Date.now(), // 使用最后收益时间或创建时间
            rate: `${item.minMonthlyRate || 0}-${item.maxMonthlyRate || 0}`, // 月化利率范围
            financeProductId: item.financeProductId,
            orderId: item.id,
            orderNo: item.orderNo,
            id: item.id,
            type: 1,
            status: item.status || 1,
            totalAmount: item.totalAmount || 0, // 保留总投资金额
            effectiveAmount: item.effectiveAmount || 0, // 有效金额
            lastIncomeAmount: item.lastIncomeAmount || 0, // 最后收益金额
            ransomAmount: item.ransomAmount || 0 // 赎回金额
          }));
        }
      } catch (error) {
        console.error("获取订单列表失败:", error);
      }
    },
    handleClick(num) {
      this.searchVaule = ''
      this.activeName = num;
      
      if (num === 1) {
        this.getIncomeDetail(); // 获取收益明细
      } else {
        this.getInit(); // 获取产品列表
      }
    },
    tableTagClick(row, val) {
      row.tagValue = val;
    },
    searchFn() {
    },
    async buyProductFn(row) {
      // 检查是否还有可交易次数
      if (row.tradableTimes <= 0) {
        console.log('交易次数已用完，无法购买:', row.tradableTimes);
        return;
      }

      this.dialogTitle = row.coin + " " + this.$t('finance.t57');
      this.sgradio = "";
      this.buyOrSucceed = 0;
      this.sgValue = "";
      this.dialogActive = row; // 直接使用产品信息

      // 设置弹窗数据
      this.dialogData = [{
        id: row.id,
        coin: row.coin,
        productName: row.productName, // 添加 productName
        rate: row.rate,
        type: row.type,
        minPrice: row.minAmount,
        maxPrice: row.maxAmount,
        minMonthlyRate: row.minMonthlyRate,
        maxMonthlyRate: row.maxMonthlyRate,
        ...row,
        days: 0
      }];

      this.getBalance(row.coin);
      this.timeClick(this.dialogData[0]);
      this.dialogVisible = true;
    },
    handleClose() {
      this.dialogVisible = false;
      this.getInit();
      this.getFinanceProductData();
      this.getIncomeDetail();
    },
    timeClick(item) {
      this.dialogActive = item;
    },
    async getBalance(coin) {
      var sendParams = {};
      sendParams.type = 3;
      sendParams.fiat = "usd";
      sendParams.coin = coin;
      const res = await this.$Server.post(
        "/ucenter/web/asset/balance",
        sendParams
      );
      this.lcbalance = res.data.data.balance;
      this.coin = coin;
    },
    momentFn(val) {
      if (val) {
        return moment(val).format("yyyy-MM-DD HH:mm");
      } else {
        return "";
      }
    },
    formatDateTime(val) {
      if (val) {
        return moment(val).format("YYYY-MM-DD HH:mm:ss");
      } else {
        return "-";
      }
    },
    maxsgFn() {
      this.sgValue = this.lcbalance;
    },
    checkAgreement() {
      this.confirmDialogVisible = false;
      this.sgradio = true;
      this.buyFn();
    },
    buyFn() {
      if (!this.sgradio) {
        // 显示二次确认弹窗
        this.confirmDialogVisible = true;
        // this.$message.error(this.$t('pageContent.aiQuant.agreeAgreement'))
        return
      }
      if (!this.sgValue) {
        this.$message.error(this.$t('finance.t63'))
        return
      }
      if (Number(this.sgValue) > Number(this.lcbalance)) {
        this.$message.error(this.$t('pageContent.aiCopyAccountInsufficientBalance'))
        return
      }
      if (Number(this.sgValue) < Number(this.dialogActive.minPrice)) {
        this.$message.error(this.$t('finance.t67') + this.dialogActive.minPrice)
        return
      }
      if (Number(this.sgValue) > Number(this.dialogActive.maxPrice)) {
        this.$message.error(this.$t('finance.t68') + this.dialogActive.maxPrice)
        return
      }

      // 显示二次确认弹窗
      // this.confirmDialogVisible = true;
      this.confirmBuy();
    },
    // 二次确认购买
    confirmBuy() {
      const obj = {
        amount: Number(this.sgValue),
        financeProductId: this.dialogActive.id,
        saveNo: String(this.dialogActive.saveNo || '')
      };

      this.applyIng = true;
      this.$Server.post("/ucenter/app/financeProduct/apply", obj).then(res => {
        if (res.data && res.data.code === 0) {
          this.buyOrSucceed = 1;
          this.getBalance(this.coin);
          this.getFinanceProductData();
          this.confirmDialogVisible = false;
        } else {
          this.$message.error(res.data.message);
        }
      }).catch(() => {
        this.$message.error(this.$t('finance.t54'));
      }).finally(() => {
        this.applyIng = false;
      });
    },
    // 取消二次确认
    cancelConfirm() {
      this.confirmDialogVisible = false;
    },
    calcFn(obj, val) {
      let rate = 0;
      if (obj && obj.rate) {
        if (typeof obj.rate === 'string' && obj.rate.includes('-')) {
          // 如果是 "5-10" 这种格式，取中间值
          const [min, max] = obj.rate.split('-').map(v => parseFloat(v));
          rate = (min + max) / 2;
        } else {
          rate = parseFloat(obj.rate);
        }
      }
      const value = val ? val * 1 : 0
      const num = this.accMul(rate, value)
      let numValue = null
      if (obj && obj.type == 2) {
        numValue = num * obj.days / 365 / 100
      } else {
        numValue = num / 100 / 365
      }
      return this.truncateToFourDecimals(numValue)
    },
    truncateToFourDecimals(num) {
      return parseFloat(num.toFixed(8));
    },
    accMul(arg1, arg2) {
      if (arg1 == null || arg1 == undefined || arg1 === "") {
        arg1 = 0;
      }
      if (arg2 == null || arg2 == undefined || arg2 === "") {
        arg2 = 0;
      }
      var m = 0,
        s1 = arg1.toString(),
        s2 = arg2.toString();
      try {
        m += s1.split(".")[1].length;
      } catch (e) { }
      try {
        m += s2.split(".")[1].length;
      } catch (e) { }
      return (
        (Number(s1.replace(".", "")) * Number(s2.replace(".", ""))) /
        Math.pow(10, m)
      );
    },
    sgquantityFn() {
      window.location.href =
        "/" + this.$route.params.lang + "/userasset/v2?menu=6";
    },
    openFn() {
      window.open(getZendeskLocale('https://btduex2025.zendesk.com/hc/{locale}/articles/40536587883665-AI-COPY-User-Agreement'), '_blank')
    },
    openUserAgreement() {
      window.open(getZendeskLocale("https://btduex2025.zendesk.com/hc/{locale}/articles/40536587883665-AI-COPY-User-Agreement"), '_blank')
    },
    openRiskAgreement() {
      window.open(getZendeskLocale('https://btduex2025.zendesk.com/hc/{locale}/articles/40575544993553-AI-COPY-Risk-Agreement'), '_blank')
    },
    scrollToProducts() {
      // 滚动到产品列表区域
      const productElement = document.querySelector('.ai-quant-product');
      if (productElement) {
        productElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    calculateRemainingTime(againTradeTime) {
      // 如果没有再次交易时间，返回默认值
      if (!againTradeTime) {
        return { days: 0, hours: 0, minutes: 0 };
      }

      // 计算时间差（毫秒）
      const now = Date.now();
      const targetTime = new Date(againTradeTime).getTime();
      const diff = targetTime - now;

      // 如果时间已过，返回0
      if (diff <= 0) {
        return { days: 0, hours: 0, minutes: 0 };
      }

      // 计算天、小时、分钟
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      return {
        days: days,
        hours: hours,
        minutes: minutes
      };
    },
    handleInputChange(value) {
      // 只允许数字和一个小数点
      let cleanValue = value.replace(/[^\d.]/g, '');

      // 确保只有一个小数点
      const dotCount = (cleanValue.match(/\./g) || []).length;
      if (dotCount > 1) {
        // 保留第一个小数点，移除后面的
        const firstDotIndex = cleanValue.indexOf('.');
        cleanValue = cleanValue.substring(0, firstDotIndex + 1) + 
                     cleanValue.substring(firstDotIndex + 1).replace(/\./g, '');
      }

      // 不允许以小数点开头
      if (cleanValue.startsWith('.')) {
        cleanValue = cleanValue.substring(1);
      }

      // 移除前导零（但保留小数情况，如0.123）
      if (cleanValue.includes('.')) {
        // 有小数点的情况，只移除整数部分的前导零
        const parts = cleanValue.split('.');
        parts[0] = parts[0].replace(/^0+/, '') || '0';
        
        // 限制小数点后面只能两位
        if (parts[1] && parts[1].length > 2) {
          parts[1] = parts[1].substring(0, 2);
        }
        
        cleanValue = parts.join('.');
      } else {
        // 没有小数点，正常移除前导零
        cleanValue = cleanValue.replace(/^0+/, '') || '';
      }

      // 如果值发生变化，更新v-model
      if (cleanValue !== value) {
        this.sgValue = cleanValue;
      }
    },
    handleKeyPress(event) {
      // 获取按键的字符
      const char = String.fromCharCode(event.which);
      const currentValue = this.sgValue || '';

      // 允许数字和小数点
      if (!/[0-9.]/.test(char)) {
        event.preventDefault();
        return;
      }

      // 如果是小数点，检查是否已经有小数点
      if (char === '.') {
        if (currentValue.includes('.')) {
          event.preventDefault();
          return;
        }
        
        // 如果当前值为空，不允许以小数点开头
        if (currentValue === '') {
          event.preventDefault();
          return;
        }
      } else if (/[0-9]/.test(char)) {
        // 如果是数字，检查小数位数限制
        if (currentValue.includes('.')) {
          const parts = currentValue.split('.');
          if (parts[1] && parts[1].length >= 2) {
            event.preventDefault();
            return;
          }
        }
      }
    },
    handleInputBlur() {
      // 在失去焦点时检查值是否超过最大金额
      // 只有当余额大于0时才进行自动修正，避免余额为0时输入被清空
      if (this.sgValue && this.lcbalance && parseFloat(this.lcbalance) > 0) {
        const inputValue = parseFloat(this.sgValue);
        const maxValue = parseFloat(this.lcbalance);
        
        // 如果输入值大于最大可用余额，设置为最大值
        if (inputValue > maxValue) {
          this.sgValue = String(maxValue);
        }
      }
      
      // 同时检查是否超过产品的最大限额
      if (this.sgValue && this.dialogActive && this.dialogActive.maxPrice) {
        const inputValue = parseFloat(this.sgValue);
        const productMaxValue = parseFloat(this.dialogActive.maxPrice);
        
        // 如果输入值大于产品最大限额，设置为产品最大限额
        if (inputValue > productMaxValue) {
          this.sgValue = String(productMaxValue);
        }
      }
    },
    
    // 赎回相关方法
    async openRedeemDialog(row) {
      try {
        // 先获取订单详情，参考 financialDetails.vue 的逻辑
        const { data } = await this.$Server.get("/ucenter/app/financeProduct/order", {
          orderId: row.orderId || row.id
        });

        if (data.code === 0 && data.data) {
          // 设置详细订单信息，合并原有数据和详情数据
          this.redeemProduct = {
            ...row,           // 原列表数据
            ...data.data,     // 详情接口返回的数据
            // 确保关键字段存在
            productName: data.data.financeProductName || row.productName,
            incomeAmount: data.data.totalIncomeAmount || row.incomeAmount,
            amount: data.data.totalAmount || row.amount,
            effectiveAmount: data.data.effectiveAmount || data.data.totalAmount || 0,
            totalAmount: data.data.totalAmount || 0,
            lastIncomeAmount: data.data.lastIncomeAmount || 0,
            minAmount: data.data.minAmount || 0,
            maxAmount: data.data.maxAmount || 0,
            orderId: row.orderId || row.id,
            financeProductId: data.data.financeProductId || row.financeProductId
          };

          // 判断赎回类型逻辑
          const effectiveAmount = this.redeemProduct.effectiveAmount || 0;
          const minAmount = this.redeemProduct.minAmount || 0;


          if (effectiveAmount <= minAmount) {
            // 如果有效金额小于等于最低限额，只能全部赎回
            this.redeemType = 'full';
            this.redeemAmount = effectiveAmount.toString();
          } else {
            // 如果大于最低限额，默认选择部分赎回，允许用户切换
            this.redeemType = 'partial';
            this.redeemAmount = '';
          }

          this.redeemDialogVisible = true;
        } else {
          this.$message.error(data.message || this.$t('pageContent.aiQuant.redeem.getDetailFailed'));
        }
      } catch (error) {
        console.error('获取订单详情失败:', error);
        this.$message.error(this.$t('pageContent.aiQuant.redeem.getDetailFailed'));
      }
    },

    // 选择赎回类型
    selectRedeemType(type) {
      
      this.redeemType = type;
      
      if (type === 'full') {
        // 全部赎回时，自动填入全部有效金额（不扣除最小金额）
        const effectiveAmount = this.redeemProduct && (this.redeemProduct.effectiveAmount || this.redeemProduct.totalAmount || this.redeemProduct.amount) ? 
                               (this.redeemProduct.effectiveAmount || this.redeemProduct.totalAmount || this.redeemProduct.amount) : 0;
        this.redeemAmount = effectiveAmount.toString();
      } else {
        // 部分赎回时，清空输入
        this.redeemAmount = '';
      }
      
    },
    
    // 处理部分赎回按钮点击
    handlePartialClick() {
      // 强制触发禁用检查以获取详细信息
      const effectiveAmount = (this.redeemProduct && this.redeemProduct.effectiveAmount) || (this.redeemProduct && this.redeemProduct.totalAmount) || (this.redeemProduct && this.redeemProduct.amount) || 0;
      const minAmountFromProduct = (this.redeemProduct && this.redeemProduct.minAmount) || 0;
      const minAmountFromMethod = this.getMinAmount();
      const finalMinAmount = minAmountFromProduct || minAmountFromMethod;
      
      
      if (!this.isPartialRedeemDisabled) {
        this.selectRedeemType('partial');
      } else {
      }
    },
    
    // 处理全额赎回按钮点击
    handleFullClick() {
      this.selectRedeemType('full');
    },
    
    // 关闭第一个赎回弹窗（取消赎回操作）
    handleRedeemClose() {
      this.redeemDialogVisible = false;
      this.redeemProduct = null;
      this.redeemAmount = '';
      this.redeemType = 'partial';
    },
    
    calculateMaxRedeem() {
      if (!this.redeemProduct) return 0;
      const effectiveAmount = this.redeemProduct.effectiveAmount || this.redeemProduct.totalAmount || this.redeemProduct.amount || 0;
      const minAmount = this.redeemProduct.minAmount || this.getMinAmount();
      return Math.max(0, effectiveAmount - minAmount);
    },
    
    getMinAmount() {
      // 如果有产品配置，优先从配置获取
      if (this.financeConfig && this.financeConfig.minAmount) {
        return this.financeConfig.minAmount;
      }
      // 否则返回默认值
      return 50;
    },
    
    setMaxRedeem() {
      if (this.redeemType === 'partial') {
        const maxRedeem = this.calculateMaxRedeem();
        this.redeemAmount = String(maxRedeem);
      } else if (this.redeemType === 'full') {
        const effectiveAmount = this.redeemProduct.effectiveAmount || this.redeemProduct.totalAmount || this.redeemProduct.amount || 0;
        this.redeemAmount = String(effectiveAmount);
      }
    },
    
    confirmRedeem() {
      if (this.redeemType === 'partial') {
        // 部分赎回验证
        if (!this.redeemAmount || parseFloat(this.redeemAmount) <= 0) {
          this.$message.error(this.$t('pageContent.aiQuant.redeem.enterAmount'));
          return;
        }
        
        const redeemAmount = parseFloat(this.redeemAmount);
        const maxRedeem = this.calculateMaxRedeem();
        
        if (redeemAmount > maxRedeem) {
          this.$message.error(`${this.$t('pageContent.aiQuant.redeem.maxRedeemError')}：${maxRedeem} USDT`);
          return;
        }
        
        // 检查赎回后剩余金额是否满足最低要求
        const effectiveAmount = this.redeemProduct.effectiveAmount || this.redeemProduct.totalAmount || this.redeemProduct.amount || 0;
        const remainingAmount = effectiveAmount - redeemAmount;
        const minAmount = this.redeemProduct.minAmount || this.getMinAmount();
        
        if (remainingAmount < minAmount) {
          this.$message.error(this.$t('pageContent.aiQuant.redeem.partialNotice'));
          return;
        }
      } else {
        // 全部赎回验证
        if (!this.redeemAmount || parseFloat(this.redeemAmount) <= 0) {
          this.$message.error(this.$t('pageContent.aiQuant.redeem.enterAmount'));
          return;
        }
        
        // 全部赎回时，验证金额是否等于有效金额
        const effectiveAmount = this.redeemProduct.effectiveAmount || this.redeemProduct.totalAmount || this.redeemProduct.amount || 0;
        const redeemAmount = parseFloat(this.redeemAmount);
        
        if (Math.abs(redeemAmount - effectiveAmount) > 0.01) {
          this.$message.error(this.$t('pageContent.aiQuant.redeem.fullRedeemAmountError'));
          return;
        }
      }
      
      // 验证通过后，显示二次确认弹窗
      this.confirmRedeemDialogVisible = true;
    },

    // 关闭第二个确认弹窗（取消最终确认）
    handleConfirmClose() {
      this.confirmRedeemDialogVisible = false;
    },

    // 执行实际的赎回操作（第二个确认弹窗的确认按钮）
    executeRedeem() {
      this.confirmRedeemDialogVisible = false;
      
      if (this.redeemType === 'partial') {
        this.submitRedeem('partial', parseFloat(this.redeemAmount));
      } else {
        // 全部赎回
        const effectiveAmount = this.redeemProduct.effectiveAmount || this.redeemProduct.totalAmount || this.redeemProduct.amount || 0;
        this.submitRedeem('full', parseFloat(effectiveAmount));
      }
    },
    
    // 立即更新本地数据，提供即时用户反馈
    updateLocalDataAfterRedeem(type, redeemAmount) {
      try {
        // 找到当前赎回的产品在表格数据中的位置
        const productIndex = this.tableData.findIndex(item => 
          item.orderId === this.redeemProduct.orderId || item.id === this.redeemProduct.id
        );
        
        if (productIndex !== -1) {
          const currentProduct = this.tableData[productIndex];
          
          if (type === 'full') {
            // 全部赎回：从列表中移除或标记为已赎回
            this.tableData.splice(productIndex, 1);
            console.log('本地数据已更新：产品已全部赎回');
          } else {
            // 部分赎回：更新有效金额
            const currentAmount = parseFloat(currentProduct.amount) || 0;
            const newAmount = Math.max(0, currentAmount - redeemAmount);
            
            // 使用Vue.set确保响应式更新
            this.$set(this.tableData, productIndex, {
              ...currentProduct,
              amount: newAmount,
              effectiveAmount: newAmount
            });
            
            console.log(`本地数据已更新：${currentAmount} -> ${newAmount}`);
          }
          
          // 立即触发响应式更新
          this.$forceUpdate();
          
          // 更新收益统计数据（减去赎回金额）
          if (this.financialHoldTotal && this.financialHoldTotal.totalAmount) {
            this.financialHoldTotal.totalAmount = Math.max(0, 
              (this.financialHoldTotal.totalAmount || 0) - redeemAmount
            );
          }
          
          // 同时更新顶部收益数据
          if (this.topProfitData && this.topProfitData.totalAmount) {
            this.topProfitData.totalAmount = Math.max(0,
              (this.topProfitData.totalAmount || 0) - redeemAmount
            );
          }
          
          console.log('本地数据立即更新完成');
        }
      } catch (error) {
        console.error('本地数据更新失败:', error);
      }
    },
    
    async submitRedeem(type, amount) {
      try {
        // 参考 financialDetails.vue 的接口调用逻辑
        const params = {
          financeProductId: this.redeemProduct.financeProductId,
          financeProductOrderId: this.redeemProduct.orderId || this.redeemProduct.id,
          redeemAmount: amount
        };
        
        
        // 调用赎回API - 使用与 financialDetails.vue 相同的接口
        const response = await this.$Server.post('/ucenter/app/financeProduct/redeem', params);
        
        if (response.data && response.data.code === 0) {
          this.$message.success(this.$t('pageContent.aiQuant.redeem.success'));
          
          // 立即更新本地数据，提供即时反馈
          this.updateLocalDataAfterRedeem(type, amount);
          
          this.handleRedeemClose();
          
          // 异步刷新确认数据准确性（缩短延时）
          setTimeout(async () => {
            try {
              console.log('后台确认刷新数据...');
              
              // 刷新表格数据确认准确性
              await this.getIncomeDetail();
              // 刷新收益统计数据
              await this.getFinanceProductData();
              // 如果当前在产品列表页，也刷新产品列表
              if (this.activeName === 0) {
                await this.getInit();
              }
              
              console.log('后台数据确认完成');
              
            } catch (error) {
              console.error('后台刷新失败:', error);
              // 如果确认刷新失败，提示用户手动刷新页面
              this.$message.warning('数据同步异常，请刷新页面查看最新数据');
            }
          }, 500); // 缩短到500ms，仅用于后台确认
          
        } else {
          this.$message.error(response.data.message || this.$t('pageContent.aiQuant.redeem.failed'));
        }
      } catch (error) {
        console.error('赎回失败:', error);
        this.$message.error(this.$t('pageContent.aiQuant.redeem.failed'));
      }
    }
  }
};
</script>
<style lang="less" scoped>

.ai-quant-page {
  background-color: var(--background-dark);
}

/deep/ .el-dialog {
  background-color: var(--background-secondary);
  border-radius: 12px;
  
  .el-dialog__header {
    .el-dialog__title {
      color: var(--font-title) !important;
    }
  }
 
}

.ai-quant-content {
  // width: calc(100% - 480px);
  max-width: 1434px;
  padding: 0 60px;
  // max-width: calc(100% - 480px);
  margin: 0 auto;

  #up-color {
    color: var(--status-success);
  }

  #down-color {
    color: var(--status-error);
  }

  .ai-quant-poster {
    color: var(--font-title);
    display: flex;
    justify-content: space-between;
    gap: 24px;

    .ai-quant-poster-left {
      .ai-quant-poster-title {
        font-size: 56px;
        font-size: 500;
        margin: 101px 0px 40px 0px;
      }

      .ai-quant-poster-info {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-start;
        align-items: center;
        padding-left: 10px;

        .text {
          font-family: 'PingFang SC';
          font-size: 16px;
          margin-right: 60px;
          white-space: nowrap;
          text-align: center;
          color: var(--font-title);
          line-height: 22.40px;
          font-weight: 600;
          position: relative;

          &::before {
            content: '';
            position: absolute;
            left: -10px;
            top: 50%;
            transform: translateY(-49%);
            width: 6px;
            height: 6px;
            flex-shrink: 0;
            border-radius: 100%;
            background-color: var(--background-primary-color);
          }
        }
      }

      .ai-quant-poster-btn {
        margin-top: 31px;

        .ai-quant-poster-btn-title {
          color: var(--font-title);
          font-family: "PingFang SC";
          margin-bottom: 20px;
          font-size: 24px;
          font-style: normal;
          font-weight: 500;
          line-height: normal;
        }

        .ai-quant-poster-btn-main {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          flex-shrink: 0;
        }

        .ai-quant-poster-btn-item {
          min-width: 300px; /* 增加最小宽度以适应长文本 */
          flex: 1; /* 两个按钮平分宽度，保持一致 */
          height: 60px; /* 恢复固定高度保持紧凑 */
          flex-shrink: 1; /* 允许收缩以防止重叠 */
          cursor: pointer;
          display: flex;
          align-items: center; /* 恢复居中对齐 */
          justify-content: space-between;
          padding-left: 22px;
          padding-right: 17px;
          font-family: "PingFang SC";
          font-size: 16px; /* 进一步缩小字体以适应长文本 */
          font-style: normal;
          color: var(--font-title);
          font-weight: 500;
          border-radius: 12px;
          line-height: 1.3; /* 稍微调整行高 */
          gap: 15px;
          background-color: var(--background-color);
          
          /* 左侧文本样式 */
          span:first-child {
            flex: 1; /* 左侧文本占据剩余空间 */
            white-space: normal; /* 允许文本换行 */
            min-width: 0; /* 确保flex子元素可以缩小 */
            word-wrap: break-word; /* 长单词可以换行 */
            line-height: 1.2; /* 调整行高以适应多行文本 */
            overflow: hidden; /* 隐藏溢出 */
            display: -webkit-box;
            -webkit-line-clamp: 2; /* 限制最多2行 */
            line-clamp: 2; /* 标准属性，提高兼容性 */
            -webkit-box-orient: vertical;
          }
          
          /* 右侧数值样式 */
          span:last-child {
            flex-shrink: 0;
            white-space: nowrap;
            margin-left: 15px; /* 与左侧文本保持间距 */
          }
          
          /* 响应式设计 - 中等屏幕 */
          @media (max-width: 768px) {
            min-width: 250px;
            padding-left: 18px;
            padding-right: 14px;
            gap: 12px;
            
            span:first-child {
              font-size: 11px;
            }
            
            span:last-child {
              font-size: 13px;
              margin-left: 12px;
            }
          }
          
          /* 响应式设计 - 小屏幕 */
          @media (max-width: 600px) {
            min-width: 200px;
            padding-left: 16px;
            padding-right: 12px;
            gap: 10px;
            
            span:first-child {
              font-size: 10px;
            }
            
            span:last-child {
              font-size: 12px;
              margin-left: 10px;
            }
          }
          
          /* 响应式设计 - 超小屏幕 */
          @media (max-width: 480px) {
            min-width: 150px;
            flex-basis: 100%; /* 在超小屏幕下垂直堆叠 */
            max-width: 100%;
            padding-left: 12px;
            padding-right: 10px;
            
            span:first-child {
              font-size: 9px;
            }
            
            span:last-child {
              font-size: 11px;
              margin-left: 8px;
            }
          }

        }

        .ai-quant-poster-btn-item:nth-child(1) {
          background-color: var(--background-primary-color);
          color: var(--font-black);
          
          span:nth-child(1) {
            color: var(--text-primary-color) !important;
            background: none;
            -webkit-text-fill-color: var(--font-black);
          }
          
          span:nth-child(2) {
            color: var(--text-primary-color) !important;
            background: none;
            -webkit-text-fill-color: var(--font-black);
          }
        }
        
        .ai-quant-poster-btn-item:nth-child(2) {
          background-color: var(--background-input-gray);
          span:nth-child(1) {
            color: var(--font-title) !important;
            background: none;
            -webkit-text-fill-color: var(--font-title);
          }
          
          span:nth-child(2) {
            color: var(--primary-text-color) !important;
            background: none;
            -webkit-text-fill-color: var(--primary-text-color);
          }
        }
      }
    }

    .ai-quant-poster-right {
      width: 225px;
      height: 276px;
      flex-shrink: 0;
      margin-top: 100px;

      img {
        width: 100%;
        height: 100%;
      }
    }
  }

  .ai-quant-product {
    margin-top: 114px;

    .ai-quant-product-title {
      font-size: 46px;
      font-weight: 500;
      // margin-top: 40px;
      margin-bottom: 40px;
    }

    .ai-quant-product-banner {
      position: relative;

      // display: flex;
      // justify-content: space-between;
      // gap: 15px;
      .ai-quant-product-banner-item {
        display: flex;
        flex-direction: column;
        width: 100%;
        min-height: 289px;
        color: var(--font-title);
        border-radius: 20px;
        background-color: var(--background-secondary);
        border: 1px solid var(--border-tag-gray);
        padding: 30px;
        box-sizing: border-box;
        position: relative;
        z-index: 0;

        .ai-quant-product-banner-item-token {
          display: flex;
          align-items: center;
          margin-bottom: 19px;

          .banner-icon {
            width: 24px;
            height: 24px;
            margin-right: 6px;
          }

          .banner-token {
            font-size: 16px;
            margin-right: 16px;
          }

          .banner-hot {
            width: 13px;
            height: 16px;
            margin-right: 10px;
          }

          .banner-tag {
            width: 43px;
            height: 22px;
            text-align: center;
            color: var(--font-primary-color);
            line-height: 22px;
            border-radius: 12px;
            background-color: var(--background-light-blue);
          }
        }

        .ai-quant-product-banner-item-infos {
          display: flex;
          flex-direction: column;
          gap: 8px;
          color: var(--font-title);
          font-family: "PingFang SC";
          font-size: 14px;
          font-style: normal;
          font-weight: 400;
          line-height: 150%;
        }

        .ai-quant-product-banner-item-participate {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: var(--font-title);
          font-family: "PingFang SC";
          font-size: 14px;
          font-style: normal;
          margin-top: 20px;
          font-weight: 500;
          line-height: normal;
          gap: 10px;

          span:nth-child(1) {
            font-weight: 400;
            color: var(--font-subtitle);
          }
        }

        .ai-quant-product-banner-item-des {
          color: var(--font-title);
          font-family: "PingFang SC";
          font-size: 12px;
          font-style: normal;
          text-align: center;
          margin-top: 23px;
          font-weight: 400;
          line-height: 150%;
        }

        .ai-quant-product-banner-item-btn {
          margin-top: 16px;
          width: 100%;
          height: 40px;
          color: var(--font-black);
          line-height: 40px;
          background-color: var(--background-primary-color);
          border-radius: 20px;
          text-align: center;
          cursor: pointer;
          font-size: 16px;

          &.disabled {
            background-color: var(--background-input);
            color: var(--font-subtitle);
            cursor: not-allowed;
            pointer-events: none; /* 阻止所有点击事件 */
            opacity: 0.6; /* 增加视觉反馈 */
          }
        }
      }

      // .ai-quant-product-banner-left {
      //   width: 24px;
      //   height: 24px;
      //   position: absolute;
      //   left: -24px;
      //   top: 133px;
      //   cursor: pointer;
      // }
      // .ai-quant-product-banner-right {
      //   width: 24px;
      //   height: 24px;
      //   position: absolute;
      //   right: -24px;
      //   top: 133px;
      //   cursor: pointer;
      // }
    }

    .swiper-boxs {
      position: relative;

      .ai-quant-product-banner-right,
      .ai-quant-product-banner-left {
        width: 24px;
        height: 24px;
        position: absolute;
        right: -40px;
        top: 50%;
        transform: translateY(-50%);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10;
        > i {
          font-size: 24px;
          color: var(--text-primary-color);
        }
        img {
          width: 24px;
          height: 24px;
        }

        &.swiper-button-disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      }

      .ai-quant-product-banner-left {
        right: unset;
        left: -40px;

        img {
          transform: rotate(180deg);
        }
      }
    }
  }

  .ai-quant-table {
    margin-top: 60px;
    padding-bottom: 40px;

    .ai-quant-table-tabs {
      display: flex;
      justify-content: space-between;
      color: var(--font-subtitle);

      .ai-quant-table-tabs-main {
        font-size: 24px;
        display: flex;

        .ai-quant-table-tabs-item {
          // width: 48px;
          height: 28px;
          text-align: center;
          line-height: 28px;
          margin-right: 48px;
          cursor: pointer;
        }

        #tabs-active {
          .tabs-item-text {
            color: var(--font-title);
          }

          .tabs-item-active {
            // width: 20px;
            height: 3px;
            margin-left: 0px;
            background-color: var(--background-primary-color);
            border-radius: 2px;
          }
        }
      }

    }


    .ai-quant-table-main-rules {
      width: 100%;
      height: 100%;
      background-color: var(--background-color);
      border-radius: 20px;
      padding: 30px;
      margin-top: 30px;
      border: 1px solid var(--border-color);
      // margin-bottom: 162px;

      .ai-quant-table-main-rules-title {
        color: var(--font-title);
        font-family: "PingFang SC";
        font-size: 24px;
        font-style: normal;
        font-weight: 600;
        line-height: normal;
        margin-bottom: 30px;
      }

      .ai-quant-table-main-rules-content {
        color: var(--font-title);
        font-family: "PingFang SC";
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 24px;

        h3 {
          color: var(--font-title);
          font-size: 18px;
          font-weight: 600;
          margin: 20px 0 15px 0;

          &:first-child {
            margin-top: 0;
          }
        }

        .rules-section {
          margin-bottom: 20px;
          color: var(--font-subtitle);
          line-height: 22px;
        }
      }
    }

    .ai-quant-table-main {
      // background-color: var(--background-secondary);
      border-radius: 20px;
      padding: 30px 0;
      margin-top: 30px;
      // margin-bottom: 162px;

      .ai-quant-table-main-stat {
        display: flex;
        justify-content: space-between;
        margin: 0 0 30px 0;
        align-items: center;
        border-radius: 20px 0 20px 20px;
        border: 1px solid var(--border-card-gray);
        background: var(--background-tablecell-bg);
        padding: 30px;

        .ai-quant-table-main-stat-item {
          display: flex;
          flex-direction: column;
          gap: 27px;

          .ai-quant-table-main-stat-item-title {
            color: var(--font-title);
            font-family: "PingFang SC";
            font-size: 16px;
            font-style: normal;
            font-weight: 400;
            line-height: normal;
          }

          .ai-quant-table-main-stat-item-value {
            font-family: "PingFang SC";
            font-size: 24px;
            font-style: normal;
            font-weight: 600;
            line-height: normal;
            // background: var(--1, linear-gradient(97deg, #2AE698 0.66%, #0AC5D6 93.99%));
            background-color: var(--background-primary-color);
            background-clip: text;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
        }
      }

    }

    .ai-quant-no-data-intro {
      width: 100%;
      background-color: var(--background-dark);
      border-radius: 20px;
      // margin: 60px 0;
      padding: 80px 30px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 50px;

      .ai-quant-no-data-intro-title {
        color: var(--font-title);
        text-align: center;
        font-family: "PingFang SC";
        font-size: 40px;
        font-style: normal;
        font-weight: 600;
        line-height: normal;
      }

      .ai-quant-no-data-intro-sub-title {
        color: var(--font-title);
        text-align: center;
        font-family: "PingFang SC";
        font-size: 32px;
        font-style: normal;
        font-weight: 600;
        line-height: 22px;
      }

      .ai-quant-no-data-intro-main {
        display: flex;
        flex-direction: row;
        gap: 40px;
        align-items: flex-start;
        width: 100%;
        max-width: 1100px;

        .ai-quant-no-data-intro-main-item {
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          gap: 20px;
          flex: 1;
          min-width: 200px;

          .item-icon {
            width: 24px;
            height: 24px;
            flex-shrink: 0;
            margin-top: 2px;
          }

          .item-content {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 8px;

            .item-title {
              color: var(--font-title);
              font-family: "PingFang SC";
              font-size: 16px;
              font-style: normal;
              font-weight: 600;
              line-height: 22px;
            }

            .item-description {
              color: var(--font-subtitle);
              font-family: "PingFang SC";
              font-size: 14px;
              font-style: normal;
              font-weight: 400;
              line-height: 20px;
            }
          }
        }

      }

      .ai-quant-no-data-intro-btn {
        min-width: 167.5px;
        cursor: pointer;
        padding: 0 20px;
        height: 44px;
        flex-shrink: 0;
        border-radius: 6px;
        background: var(--primary-color);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #FFF;
        text-align: center;
        font-family: "PingFang SC";
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: normal;

        &:hover {
          opacity: 0.8;
        }
      }
    }

    /deep/ .el-table {
      background-color: var(--background-dark) !important;
      
      &::before {
        display: none !important;
      }
      
      .el-table__header-wrapper {
        background-color: var(--background-dark) !important;
        
        .el-table__header {
          background-color: var(--background-dark) !important;
          
          th {
            background-color: var(--background-dark) !important;
            // border-bottom: 1px solid var(--border-color) !important;
          }
        }
      }
      
      .el-table__body-wrapper {
        background-color: var(--background-dark) !important;
        
        .el-table__body {
          background-color: var(--background-dark) !important;
          
          tr.el-table__row {
            border-radius: 20px;
            overflow: hidden;
            background-color: var(--background-pure-white) !important;
            border-collapse: separate;
            // &:hover {
              // background-color: var(--background-table-hover) !important;
              
              // td {
              //   background-color: var(--background-table-hover) !important;
              // }
            // }
            
            // td {
              // background-color: var(--background-dark) !important;
              // border-bottom: 1px solid var(--border-color) !important;
            // }
          }
        }
      }
    }

    /deep/ .el-table__cell {
      border-bottom: none !important;
      padding: 24px 0;
      background-color: unset !important;
    }

    .table-currency-text,
    .table-date-text,
    .table-normal-text {
      color: var(--font-title);
      font-family: "PingFang SC";
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: normal;
    }

    .table-currency-text {
      // background: var(--1, linear-gradient(97deg, #2AE698 0.66%, #0AC5D6 93.99%));
      background-color: var(--background-primary-color);
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .table-date-text {
      color: var(--font-subtitle);
      font-weight: 400;
    }
  }
}

.ai-quant-modal {
  width: 100%;
  height: 690px;
  background: linear-gradient(180deg, var(--background-light-blue) 0%, var(--background-color) 100%);
  position: absolute;
  top: 0px;
  left: 0px;
  z-index: -1;
}

.my-dialog {
  color: var(--font-title);
  font-size: 14px;

  .my-dialog-buy {
    .product-name {
      display: flex;
      justify-content: space-between;
      margin-bottom: 28px;
      align-items: center;

      .title {
        color: var(--font-subtitle);
        font-family: "PingFang SC";
        font-size: 12px;
        font-style: normal;
        font-weight: 400;
        line-height: 16px;
      }

      .name {
        color: var(--primary-text-color);
        font-family: "HarmonyOS Sans";
        font-size: 14px;
        font-style: normal;
        font-weight: 500;
        line-height: normal;
      }
    }

    .sg-quantity {
      .sg-quantity-title {
        font-size: 16px;
        margin-top: 20px;
        margin-bottom: 18px;
      }

      .sg-quantity-input {
        width: 432px;
        height: 44px;
        line-height: 44px;
        background-color: var(--background-input-gray) !important;
        border: 1px solid var(--border-tag-gray);
        border-radius: 6px;
        display: flex;
        margin-bottom: 13px;
        padding-right: 10px;
        border-radius: 20px;
        .sg-quantity-input-main {
          flex: 1;
        }

        .sg-quantity-token {
          color: var(--font-subtitle);
          flex-shrink: 0;
          white-space: nowrap;
        }

        .sg-quantity-max {
          color: var(--primary-text-color);
          cursor: pointer;
          flex-shrink: 0;
          white-space: nowrap;
          margin-left: 10px;
        }
      }

      .sg-quantity-balance {
        font-size: 12px;
        color: var(--font-subtitle);
        display: flex;
        align-items: center;
        margin-bottom: 22px;

        .sg-quantity-balance-value {
          font-size: 14px;
          color: var(--font-title);
          margin-left: 8px;
        }

        .sg-quantity-transfer {
          width: 15px;
          height: 15px;
          margin-left: 10px;
          cursor: pointer;
        }
      }
    }

    .single-kz {
      .single-kz-title {
        height: 22px;
        line-height: 22px;
        font-size: 16px;
        color: var(--font-title);
        margin-bottom: 15px;
      }

      .single-kz-main {
        .single-kz-row {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          margin-bottom: 22px;

          .single-kz-lable {
            color: var(--font-title);
          }

          .single-kz-value-green {
            color: var(--status-success);
          }
        }
      }
    }

    .sg-rule {
      .sg-rule-title {
        height: 22px;
        line-height: 22px;
        font-size: 16px;
        color: var(--font-title);
        margin-bottom: 15px;
      }

      .sg-rule-main {
        position: relative;
        margin-bottom: 65px;

        &::before {
          content: '';
          display: block;
          width: 1px;
          height: calc(100% - 22px);
          background-color: var(--background-light-grey);
          position: absolute;
          top: 10px;
          left: 4px;
        }

        .sg-rule-row {
          display: flex;
          font-size: 14px;
          align-items: center;
          margin-bottom: 22px;

          .sg-rule-dot {
            width: 10px;
            height: 10px;
            margin-right: 8px;
            position: relative;
            z-index: 2;
            border-radius: 50%;
            background-color: var(--primary-text-color);
          }

          .sg-rule-lable {
            color: var(--font-subtitle);
            margin-right: auto;
          }
        }
      }
    }

    .sg-radio {
      display: flex;
      align-items: center;
      gap: 6px;
      line-height: 1.5;
      margin: 0 -8px;
      
      /deep/ .el-checkbox__input .el-checkbox__inner{
        border-radius: 50% !important;
        background-color: unset !important;
        border-color: #B8BDCC !important;
      }
      /deep/ .el-checkbox__input.is-checked .el-checkbox__inner{
        border-radius: 50% !important;
        background-color: var(--primary-text-color) !important;
        border-color: var(--primary-text-color) !important;
        &::after{
          border-color: #000000 !important;
        }
      }
      /deep/ .el-checkbox__input.is-indeterminate .el-checkbox__inner{
        border-radius: 50% !important;
      }

      .el-radio {
        margin-right: 0px;
      }

      .sg-radio-content {
        flex: 1;
        word-wrap: break-word;
        overflow-wrap: break-word;
        white-space: normal;
        text-align: justify;
        line-height: 1.4;
        padding: 0 8px;
      }
      
      .sg-radio-link {
        color: var(--primary-text-color);
        cursor: pointer;
      }
    }

    .sg-foot {
      display: flex;
      justify-content: space-between;
      margin-top: 20px;

      .sg-foot-btn {
        width: 212px;
        height: 40px;
        line-height: 40px;
        text-align: center;
        background-color: var(--background-input-gray);
        border-radius: 4px;
        cursor: pointer;
        border-radius: 20px;
        color: var(--font-content);
      }

      .sg-foot-ok {
        width: 212px;
        height: 40px;
        line-height: 40px;
        color: var(--font-white);
        text-align: center;
        background-color: var(--background-primary-color);
        border-radius: 4px;
        cursor: pointer;
        border-radius: 20px;
        color: var(--font-black);
      }
    }
  }

  .my-dialog-succeed {
    .succeed-logo {
      width: 147px;
      height: 140px;
    }

    .succeed-title {
      font-size: 16px;
      text-align: center;
      margin-top: 12px;
    }

    .sg-num {
      font-size: 16px;
      display: flex;
      justify-content: space-between;
      margin-bottom: 20px;
      margin-top: 40px;

      .sg-num-value {
        font-size: 14px;
      }
    }

    .sg-rule {
      .sg-rule-title {
        height: 22px;
        line-height: 22px;
        font-size: 16px;
        color: var(--font-title);
        margin-bottom: 15px;
      }

      .sg-rule-main {
        position: relative;
        margin-bottom: 65px;

        &::before {
          content: '';
          display: block;
          width: 1px;
          height: calc(100% - 22px);
          background-color: var(--background-light-grey);
          position: absolute;
          top: 10px;
          left: 4px;
        }

        .sg-rule-row {
          display: flex;
          font-size: 14px;
          margin-bottom: 22px;
          align-items: center;

          .sg-rule-dot {
            width: 10px;
            height: 10px;
            margin-right: 8px;
            position: relative;
            z-index: 2;
          }

          .sg-rule-lable {
            color: var(--font-subtitle);
            margin-right: auto;
          }
        }
      }
    }

    .sg-foot {
      display: flex;
      justify-content: space-between;
      margin-top: 20px;

      .sg-foot-btn {
        width: 212px;
        height: 40px;
        line-height: 40px;
        text-align: center;
        background-color: var(--background-light-grey);
        border-radius: 4px;
        cursor: pointer;
        color: var(--font-content);
        border-radius: 20px;
      }

      .sg-foot-ok {
        width: 212px;
        height: 40px;
        line-height: 40px;
        color: var(--font-white);
        text-align: center;
        background-color: var(--background-primary-color);
        border-radius: 4px;
        cursor: pointer;
        color: var(--text-primary-color) !important;
        border-radius: 20px;
      }
    }
  }

  /deep/ .el-input__inner {
    width: 100%;
    background-color: var(--background-input-gray);
    border: none;
    border-radius: 20px;
    color: var(--font-white) !important;
  }
}

/deep/ .el-dialog__body {
  padding: 26px 24px;
}

// 赎回确认弹窗样式
.confirm-redeem-dialog {
  text-align: center;

  .confirm-message {
    color: var(--font-title);
    font-size: 16px;
    line-height: 24px;
    margin-bottom: 30px;
    text-align: left;
    .agreement-link {
      color: var(--primary-color);
      text-decoration: none;
      cursor: pointer;
      
      &:hover {
        text-decoration: underline;
      }
    }
  }

  .confirm-footer {
    display: flex;
    justify-content: center;
    gap: 16px;

    .confirm-btn {
      // width: 120px;
      flex: 1;
      height: 40px;
      line-height: 40px;
      text-align: center;
      border-radius: 20px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.3s ease;

      &.cancel-btn {
        background-color: var(--background-input-gray);
        color: var(--font-content);
        
        &:hover {
          opacity: 0.8;
        }
      }

      &.redeem-btn {
        background-color: var(--primary-color);
        color: var(--font-black);
        
        &:hover {
          opacity: 0.9;
        }
      }
    }
  }
}

// 赎回操作按钮样式
.redeem-button {
  color: var(--primary-color);
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  
  &:hover {
    opacity: 0.8;
  }
}

.redeem-disabled {
  color: var(--font-subtitle);
  font-size: 14px;
}

// 赎回弹窗样式
.redeem-dialog {
  color: var(--font-title);
  font-family: "PingFang SC";

  .product-info {
    // background-color: var(--background-input);
    border-radius: 12px;
    padding: 20px 0;
    margin-bottom: 20px;

    .info-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      
      &:last-child {
        margin-bottom: 0;
      }

      .info-label {
        color: var(--font-subtitle);
        font-size: 12px;
        font-weight: 400;
      }

      .info-value {
        color: var(--font-title);
        font-size: 14px;
        font-weight: 500;

        &.profit-text {
          color: var(--primary-text-color);
        }

        &.status-earning {
          color: var(--status-success);
        }
      }
    }
  }

  .redeem-type-section {
    margin-bottom: 20px;

    .redeem-type-buttons {
      display: flex;
      flex-direction: column;
      gap: 12px;

      .redeem-type-btn {
        width: 100%;
        flex: none;
        height: 44px !important;
        min-height: 44px;
        max-height: 44px;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        padding: 0 16px;
        box-sizing: border-box;
        border: 1px solid var(--border-light-gray);
        border-radius: 25px;
        // background-color: var(--background-input-dark);
        color: var(--font-hint);
        cursor: pointer;
        font-size: 14px;
        font-weight: 400;
        transition: all 0.3s ease;

        &.active {
          border-color: var(--primary-color);
          // background-color: var(--background-input-dark);
          color: var(--text-primary-color);
          // border-width: 2px;
        }

        &.disabled {
          opacity: 0.8;
          cursor: not-allowed;
          color: var(--font-disabled);
        }

        &:hover:not(.disabled) {
          opacity: 0.8;
        }

        .radio-icon {
          position: absolute;
          top: 50%;
          right: 12px;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          transition: all 0.3s ease;

          .el-icon-check {
            font-size: 10px;
            font-weight: bold;
          }
        }

        &.active .radio-icon {
          background-color: var(--primary-color);
          
          .el-icon-check {
            color: var(--font-black);
          }
        }

        &:not(.active) .radio-icon {
          border: 1px solid var(--border-light-gray);
          background-color: transparent;
          
          .el-icon-check {
            display: none;
          }
        }

        &.disabled .radio-icon {
          opacity: 0.5;
        }
      }
    }
  }

  .redeem-amount-section {
    margin-bottom: 20px;

    .section-title {
      color: var(--font-title);
      font-size: 16px;
      font-weight: 500;
      margin-bottom: 16px;
    }

    .amount-input-container {
      margin-bottom: 12px;

      .input-group {
        position: relative;
        display: flex;
        align-items: center;
        background-color: var(--background-input);
        border: 1px solid var(--border-input);
        border-radius: 12px;
        height: 44px;
        border-radius: 20px;
        
        /deep/ .el-input {
          flex: 1;
          .el-input__inner {
            background-color: transparent;
            border: none;
            height: 42px;
            color: var(--font-title);
            font-size: 14px;
            padding-right: 120px; // 为右侧元素预留空间
            border-radius: 20px;
            background-color: var(--background-input-gray);
          }
        }

        .readonly-input {
          /deep/ .el-input__inner {
            background-color: var(--background-input-gray);
            color: var(--font-subtitle);
            cursor: not-allowed;
          }
        }

        .input-suffix-group {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          gap: 12px;

          .currency {
            color: var(--font-subtitle);
            font-size: 14px;
            white-space: nowrap;
          }

          .max-btn {
            color: var(--primary-color);
            cursor: pointer;
            font-size: 14px;
            white-space: nowrap;
            
            &:hover {
              opacity: 0.8;
            }
          }
        }
      }
    }

    .limit-info {
      margin-bottom: 16px;
      
      .limit-row {
        color: var(--font-subtitle);
        font-size: 12px;
        line-height: 18px;
      }
    }

    .notice-text {
      color: var(--text-primary-color);
      font-size: 12px;
      line-height: 16px;
      // background-color: var(--background-hover-light);
      // padding: 12px;
      border-radius: 32px;
    }
  }

  .full-redeem-notice {
    margin-bottom: 20px;

    .notice-text {
      color: var(--font-subtitle);
      font-size: 12px;
      line-height: 16px;
      background-color: var(--background-hover-light);
      padding: 12px;
      border-radius: 8px;
    }
  }

  .dialog-footer {
    display: flex;
    gap: 12px;
    margin-top: 32px;

    .footer-btn {
      flex: 1;
      height: 40px;
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.2s;

      &.cancel-btn {
        background-color: var(--background-input-gray);
        color: var(--font-content);

        &:hover {
          opacity: 0.8;
        }
      }

      &.confirm-btn {
        background-color: var(--background-primary-color);
        color: var(--font-black);

        &:hover {
          opacity: 0.8;
        }
      }
    }
  }
}
</style>
