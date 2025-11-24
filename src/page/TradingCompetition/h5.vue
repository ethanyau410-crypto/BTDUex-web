<template>
  <div class="trading-competition">
    <div v-if="loading" class="loading-wrap-trading"></div>
    <div class="trading-competition-content" v-else>
      <div class="trading-header">
        <div class="trading-header-content trading-wrap">
          <!-- <div class="header-left">
          <img src="@/assets/tradingCompetition/h5/back.png" alt="">
        </div> -->
          <!-- <div class="header-title"> -->
            <!-- {{ $t("TradingCompetition.t1") }} -->
            <!-- {{ this.$store.state.user.userInfo.token }} -->
          <!-- </div> -->
          <div class="right"></div>
        </div>
      </div>
      <div class="trading-banner trading-wrap">
        <div class="banner-bg">
          <img
            src="@/assets/tradingCompetition/h5/top-bg.png"
            alt=""
            class="bg-image"
          />
        </div>
        <div class="banner-content">
          <div class="banner-text">
            <h1 class="main-title">{{ $t("TradingCompetition.mainTitle") }}</h1>
            <div class="sub-title">
              <span class="amount">{{
                $t("TradingCompetition.subTitleAmount")
              }}</span>
              <span class="slogan">{{
                $t("TradingCompetition.subTitleSlogan")
              }}</span>
            </div>
          </div>
        </div>
      </div>
      <!-- 参赛信息区域 -->
      <div class="competition-info trading-wrap">
        <div class="time-section">
          <div class="time-content">
            <div class="time-label">
              {{ $t("TradingCompetition.competitionTime") }}
            </div>
            <div class="time-text-content">
              <img
                src="@/assets/tradingCompetition/time.png"
                class="time-icon"
                alt=""
              />
              <span class="time-text"
                >{{ startTime }} — {{ endTime }}
                {{ $t("TradingCompetition.timeFormat") }}</span
              >
            </div>
          </div>
        </div>

        <div class="action-section">
          <div class="join-btn" v-if="Registered">
            {{ $t("TradingCompetition.tradingNow") }}
          </div>
          <div @click="openTradingDialog" class="join-btn" v-else>
            {{ $t("TradingCompetition.joinNow") }}
          </div>
          <!-- <div @click="openDialog" class="join-btn" v-if="isCompetitionEnded">
            {{ $t("TradingCompetition.joinNow") }}
          </div>
          <div @click="openDialog" class="join-btn" v-else>
            {{ $t("TradingCompetition.tradingNow") }}
          </div>
          <div class="info-row" v-if="isCompetitionEnded">
            <span
              >{{ $t("TradingCompetition.yourFunds") }}{{ myAmount }} USDT</span
            ><img
              @click="openDialog"
              class="add-asset"
              src="@/assets/tradingCompetition/add.png"
              alt=""
            />
          </div> -->
          <div class="info-row">
            {{ $t("TradingCompetition.participantLimit") }}
            {{ spotCompetitionConfig.spotCompetitionNumber }}
            {{ $t("TradingCompetition.ming") }}
          </div>
        </div>
      </div>

      <!-- 总奖池 -->
      <div class="total-prize">
        <div class="total-prize-bg">
          <div class="total-prize-content trading-wrap competition-border">
            <div class="prize-title">
              <span>{{ $t("TradingCompetition.totalPrizePool") }}</span>
              <img src="@/assets/tradingCompetition/rank-line.png" alt="" />
            </div>
            <div
              class="prize-content"
              :class="rankingSwitch ? 'active' : 'noActive'"
            >
              <div class="all-prize">
                {{ $t("TradingCompetition.totalPrizeAmount") }}
              </div>
              <div class="prize-bottom-content">
                <div class="prize-line">
                  <!-- 排名奖励展示区域 -->
                  <div class="ranking-rewards-wrap">
                    <div class="ranking-rewards" ref="scrollContainer">
                      <div class="ranking-progress">
                        <div v-for="item in progressList" :key="item.id">
                          <div class="progress-bar">
                            <div
                              class="progress-line"
                              :class="{ active: item.isActive }"
                            ></div>
                            <div class="progress-step">
                              <img :src="item.indexIcon" alt="" />
                            </div>
                            <div
                              class="progress-line"
                              :class="{ active: item.isActive }"
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <!-- <div class="ranking-btn">
                  <img @click="scrollLeft" class="left" src="@/assets/tradingCompetition/left.png">
                  <img @click="scrollRight" class="right" src="@/assets/tradingCompetition/right.png">
                </div> -->
                    <div class="ranking-cards">
                      <div
                        class="ranking-cards-item"
                        v-for="item in visibleProgressList"
                        :key="item.id"
                      >
                        <!-- 第1名 -->
                        <div class="ranking-card">
                          <!-- <div class="trophy-icon"></div> -->
                          <img class="rankIcon" :src="item.rankIcon" alt="" />
                          <div class="rank-info">
                            <div class="rank-title">{{ item.priceName }}</div>
                            <img
                              class="rank-border"
                              src="@/assets/tradingCompetition/h5/rank-border.png"
                            />
                            <div class="rank-flex">
                              <div class="main-prize">
                                {{ item.priceTotal }}
                              </div>
                              <div class="prize-label">
                                {{ $t("TradingCompetition.cashReward") }}
                              </div>
                            </div>
                            <div class="rank-flex">
                              <div class="bonus-prize">
                                {{ item.valueTotal }}
                              </div>
                              <div class="bonus-label">
                                {{
                                  item.id > 4
                                    ? $t(
                                        "TradingCompetition.eachPersonPlatformTokenReward"
                                      )
                                    : $t(
                                        "TradingCompetition.platformTokenReward"
                                      )
                                }}
                              </div>
                            </div>
                          </div>
                          <div v-if="item.design" class="special-reward">
                            <div class="reward-text">
                              {{ item.design }}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        @click="rankingSwitch = !rankingSwitch"
                        class="ranking-cards-switch"
                      >
                        <div>
                          {{
                            rankingSwitch ? $t("msgList.t7") : $t("msgList.t6")
                          }}
                        </div>
                        <i
                          class="el-icon-arrow-right"
                          :class="{ active: rankingSwitch }"
                        ></i>
                      </div>
                    </div>

                    <div class="competition-note">
                      <p>
                        {{ $t("TradingCompetition.specialBenefits") }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="income-ranking trading-wrap">
        <div class="income-ranking-bg competition-border">
          <div class="income-title">
            <span>{{ $t("TradingCompetition.netIncomeRanking") }}</span>
            <img src="@/assets/tradingCompetition/rank-line.png" alt="" />
          </div>
          <div class="income-content">
            <div class="income-top-title income-item">
              <div>{{ $t("TradingCompetition.ranking") }}</div>
              <div>{{ $t("TradingCompetition.uid") }}</div>
              <div>{{ $t("TradingCompetition.principal") }}</div>
              <div>{{ $t("TradingCompetition.netIncome") }}</div>
            </div>
            <div class="income-list-wrap">
              <div
                v-if="!rankLoading"
                v-for="(item, index) in incomeList"
                :key="index"
              >
                <div class="income-list-item income-item">
                  <div>
                    <img
                      v-if="index === 0 && page.pageNum === 1"
                      src="@/assets//tradingCompetition/incomeIcon1.png"
                    />
                    <img
                      v-else-if="index === 1 && page.pageNum === 1"
                      src="@/assets//tradingCompetition/incomeIcon2.png"
                    />
                    <img
                      v-else-if="index === 2 && page.pageNum === 1"
                      src="@/assets//tradingCompetition/incomeIcon3.png"
                    />
                    <span v-else>{{ item.ranking }}</span>
                  </div>
                  <div>{{ item.uid }}</div>
                  <div>{{ item.principal }} USDT</div>
                  <div>{{ item.netIncome }} USDT</div>
                </div>
                <div class="income-bottom-border"></div>
              </div>
            </div>
            <div
              class="bm bm-pc income-pagination"
              v-if="incomeList.length > 0"
            >
              <el-pagination
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
                :pager-count="5"
                :current-page.sync="page.pageNum"
                :page-size="page.pageSize"
                layout="prev, pager, next"
                :total="page.total"
              >
              </el-pagination>
            </div>
            <div v-if="ownIncom" class="income-bottom">
              {{ $t("TradingCompetition.yourNetIncome") }}
              <span>{{ ownIncom.netIncome }} USDT</span>
              {{ $t("TradingCompetition.rankingText") }}
              <span>{{ ownIncom.ranking }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="rule-ranking">
        <div class="rule-title">
          <span>{{ $t("TradingCompetition.activityRules") }}</span>
          <img src="@/assets/tradingCompetition/rank-line.png" alt="" />
        </div>
        <div class="rule-ranking-bg">
          <div class="competition-border trading-wrap">
            <div class="rule-content">
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetitionRule.t1") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t2") }}</div>
                <div>{{ $t("TradingCompetitionRule.t3") }}</div>
                <div>{{ $t("TradingCompetitionRule.t4") }}</div>
                <div>{{ $t("TradingCompetitionRule.t6") }}</div>
                <div>{{ $t("TradingCompetitionRule.t7") }}</div>
                <div>{{ $t("TradingCompetitionRule.t8") }}</div>
                <div>{{ $t("TradingCompetitionRule.t9") }}</div>
                <div>{{ $t("TradingCompetitionRule.t11") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetitionRule.t13") }}</h3>
                <h3 class="title">{{ $t("TradingCompetitionRule.t14") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t15") }}</div>
                <div>{{ $t("TradingCompetitionRule.t16") }}</div>
                <h3 class="title">{{ $t("TradingCompetitionRule.t17") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t18") }}</div>
              </div>
              <!-- <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetitionRule.t13") }}</h3>
                <h3 class="title">{{ $t("TradingCompetitionRule.t14") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t15") }}</div>
                <div>{{ $t("TradingCompetitionRule.t16") }}</div>
                <h3 class="title">{{ $t("TradingCompetitionRule.t17") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t18") }}</div>
              </div> -->
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetitionRule.t20") }}</h3>
                <h3 class="title">{{ $t("TradingCompetitionRule.t21") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t22") }}</div>
                <div>{{ $t("TradingCompetitionRule.t23") }}</div>
                <h3 class="title">{{ $t("TradingCompetitionRule.t24") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t25") }}</div>
                <div>{{ $t("TradingCompetitionRule.t26") }}</div>
                <h3 class="title">{{ $t("TradingCompetitionRule.t27") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t28") }}</div>
                <div>{{ $t("TradingCompetitionRule.t29") }}</div>
                <h3 class="title">{{ $t("TradingCompetitionRule.t31") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t32") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetitionRule.t35") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t36") }}</div>
                <div>{{ $t("TradingCompetitionRule.t37") }}</div>
                <div>{{ $t("TradingCompetitionRule.t38") }}</div>
                <div>{{ $t("TradingCompetitionRule.t39") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetitionRule.t41") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t42") }}</div>
                <div>{{ $t("TradingCompetitionRule.t44") }}</div>
                <div>{{ $t("TradingCompetitionRule.t45") }}</div>
                <div>{{ $t("TradingCompetitionRule.t46") }}</div>
                <div>{{ $t("TradingCompetitionRule.t47") }}</div>
                <div>{{ $t("TradingCompetitionRule.t48") }}</div>
                <div>{{ $t("TradingCompetitionRule.t49") }}</div>
                <div>{{ $t("TradingCompetitionRule.t50") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetitionRule.t53") }}</h3>
                <h3 class="title">{{ $t("TradingCompetitionRule.t54") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t55") }}</div>
                <div>{{ $t("TradingCompetitionRule.t56") }}</div>
                <h3 class="title">{{ $t("TradingCompetitionRule.t57") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t58") }}</div>
                <div>{{ $t("TradingCompetitionRule.t59") }}</div>
                <h3 class="title">{{ $t("TradingCompetitionRule.t60") }}</h3>
                <div>{{ $t("TradingCompetitionRule.t61") }}</div>
                <div>{{ $t("TradingCompetitionRule.t62") }}</div>
              </div>
            </div>
            <!-- <div class="rule-content">
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetition.rule1Title") }}</h3>
                <div>
                  {{ $t("TradingCompetition.rule1Content") }}
                  {{ startTime }}
                  {{ $t("TradingCompetition.toText") }}
                  {{ endTime }}
                  (UTC)
                </div>
              </div>
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetition.rule2Title") }}</h3>
                <div>{{ $t("TradingCompetition.rule2Content1") }}</div>
                <div>{{ $t("TradingCompetition.rule2Content2") }}</div>
                <div>{{ $t("TradingCompetition.rule2Content3") }}</div>
                <div>{{ $t("TradingCompetition.rule2Content4") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetition.rule3Title") }}</h3>
                <div>{{ $t("TradingCompetition.rule3Content") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetition.rule4Title") }}</h3>
                <div>{{ $t("TradingCompetition.rule4Content") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetition.rule5Title") }}</h3>
                <div>{{ $t("TradingCompetition.rule5Content1") }}</div>
                <div>{{ $t("TradingCompetition.rule5Content2") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetition.rule6Title") }}</h3>
                <div>{{ $t("TradingCompetition.rule6Content") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetition.rule7Title") }}</h3>
                <div>{{ $t("pageContent.TradingCompetition.rule7Content") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetition.rule8Title") }}</h3>
                <div>{{ $t("TradingCompetition.rule8Content") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">{{ $t("TradingCompetition.rule9Title") }}</h3>
                <div>{{ $t("TradingCompetition.rule9Content") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">
                  {{ $t("TradingCompetition.rule10Title") }}
                </h3>
                <div>{{ $t("TradingCompetition.rule10Content1") }}</div>
                <div>{{ $t("TradingCompetition.rule10Content2") }}</div>
                <div>{{ $t("TradingCompetition.rule10Content3") }}</div>
                <div>{{ $t("TradingCompetition.rule10Content4") }}</div>
                <div>{{ $t("TradingCompetition.rule10Content5") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">
                  {{ $t("TradingCompetition.rule11Title") }}
                </h3>
                <div>{{ $t("TradingCompetition.rule11Content1") }}</div>
                <div>{{ $t("TradingCompetition.rule11Content2") }}</div>
                <div>{{ $t("TradingCompetition.rule11Content3") }}</div>
                <div>{{ $t("TradingCompetition.rule11Content4") }}</div>
                <div>{{ $t("TradingCompetition.rule11Content5") }}</div>
                <br />
                <div>{{ $t("TradingCompetition.rule11Content6") }}</div>
                <div>{{ $t("TradingCompetition.rule11Content7") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">
                  {{ $t("TradingCompetition.rule12Title") }}
                </h3>
                <div>{{ $t("TradingCompetition.rule12Content") }}</div>
              </div>
              <div class="rule-item">
                <h3 class="title">
                  {{ $t("TradingCompetition.rule13Title") }}
                </h3>
                <div>{{ $t("TradingCompetition.rule13Content1") }}</div>
                <div>{{ $t("TradingCompetition.rule13Content2") }}</div>
                <div>{{ $t("TradingCompetition.rule13Content3") }}</div>
                <div>{{ $t("TradingCompetition.rule13Content4") }}</div>
                <div>{{ $t("TradingCompetition.rule13Content5") }}</div>
                <div>{{ $t("TradingCompetition.rule13Content6") }}</div>
              </div>
            </div> -->
          </div>
        </div>
      </div>
      <el-dialog
        :title="$t('TradingCompetition.signUpTitle')"
        :visible.sync="dialogVisible"
        class="sign—up-pop"
        :before-close="handleClose"
      >
        <div class="pop-content">
          <div class="title">{{ $t("TradingCompetition.enterFund") }}</div>
          <div class="input-wrap">
            <div class="input-item">
              <input
                v-model="inputAmount.USDT"
                :placeholder="$t('TradingCompetition.enterUSDT')"
                @input="validateAmount('USDT')"
              />
              <div class="right">
                <span>USDT</span> ({{ $t("TradingCompetition.balanceText")
                }}{{ tradingRegistrationData.usdtAmount || 0 }})
              </div>
              <div v-if="amountErrors.USDT" class="error-tip">
                {{ amountErrors.USDT }}
              </div>
            </div>
            <div class="input-item">
              <input
                v-model="inputAmount.BTC"
                :placeholder="$t('TradingCompetition.enterBTC')"
                @input="validateAmount('BTC')"
              />
              <div class="right">
                <span>BTC</span> ({{ $t("TradingCompetition.balanceText")
                }}{{ tradingRegistrationData.btcAmount || 0 }})
              </div>
              <div v-if="amountErrors.BTC" class="error-tip">
                {{ amountErrors.BTC }}
              </div>
            </div>
            <div class="input-item">
              <input
                v-model="inputAmount.ETH"
                :placeholder="$t('TradingCompetition.enterETH')"
                @input="validateAmount('ETH')"
              />
              <div class="right">
                <span>ETH</span> ({{ $t("TradingCompetition.balanceText")
                }}{{ tradingRegistrationData.ethAmount || 0 }})
              </div>
              <div v-if="amountErrors.ETH" class="error-tip">
                {{ amountErrors.ETH }}
              </div>
            </div>
            <div class="input-tips">
              {{ $t("TradingCompetition.fundRequirement") }}
            </div>
          </div>
          <div class="total-funding">
            <div>{{ $t("TradingCompetition.totalFundingAmount") }}</div>
            <div>
              <span>{{ totalFundingAmount }}</span> USDT
            </div>
          </div>
        </div>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogVisible = false" class="can-hide">{{
            $t("TradingCompetition.cancel")
          }}</el-button>
          <!-- <el-button type="primary" @click="confirmRegistration">{{
            $t("TradingCompetition.confirm")
          }}</el-button> -->
        </div>
      </el-dialog>
      <trading-contest
        @confirm="initReady"
        v-model="tradingContestVisible"
        type="trading"
      />
    </div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import myUtils from "@/lib/utils/myutils.js";
import TradingContest from "@/components/dialog/tradingContest"; //交易大赛报名弹窗
import { formatLang } from "@/lib/utils/lang.js";
export default {
  name: "TradingCompetition",
  components: {
    TradingContest
  },
  data() {
    return {
      appCurrentLanguage: "",
      myAmount: 0,
      loading: true,
      rankLoading: true,
      url: {
        netIncomeRankApi: "/ucenter/web/tradingContest/netIncomeRank", //GET 净收益排行榜信息
        ownIncomeDataApi: "/ucenter/web/tradingContest/ownIncomeData", //GET 我的净收益信息
        // tradingCompetitionApi: "/ucenter/web/tradingContest/tradingCompetition", //POST 确认报名
        // tradingRegistrationDataApi:
        //   "/ucenter/web/tradingContest/tradingRegistrationData", //GET 报名页面信息
        spotCompetitionConfigApi:
          "/ucenter/web/tradingContest/spotCompetitionConfig", //GET 交易大赛配置
        participateSpotTradingCompetitionApi:
          "/ucenter/web/tradingContest/participateSpotTradingCompetitionV2" //GET 是否可以报名
      },
      dialogVisible: false,
      rankingSwitch: false,
      progressList: [
        {
          id: 1,
          isActive: true,
          indexIcon: require("@/assets/tradingCompetition/rank1.png"),
          rankIcon: require("@/assets/tradingCompetition/rankIcon1.png"),
          priceName: this.$t("TradingCompetition.rank1Name"),
          priceTotal: this.$t("TradingCompetition.priceName"),
          valueTotal: this.$t("TradingCompetition.priceValue"),
          design: this.$t("TradingCompetition.rank1Trophy")
        },
        {
          id: 2,
          isActive: false,
          indexIcon: require("@/assets/tradingCompetition/rank2.png"),
          rankIcon: require("@/assets/tradingCompetition/rankIcon2.png"),
          priceName: this.$t("TradingCompetition.rank2Name"),
          priceTotal: this.$t("TradingCompetition.rank2Price"),
          valueTotal: this.$t("TradingCompetition.rank2Value"),
          design: ""
        },
        {
          id: 3,
          isActive: false,
          indexIcon: require("@/assets/tradingCompetition/rank3.png"),
          rankIcon: require("@/assets/tradingCompetition/rankIcon3.png"),
          priceName: this.$t("TradingCompetition.rank3Name"),
          priceTotal: this.$t("TradingCompetition.rank3Price"),
          valueTotal: this.$t("TradingCompetition.rank3Value"),
          design: ""
        },
        {
          id: 4,
          isActive: false,
          indexIcon: require("@/assets/tradingCompetition/rank4.png"),
          rankIcon: require("@/assets/tradingCompetition/rankIcon.png"),
          priceName: this.$t("TradingCompetition.rank4to10Name"),
          priceTotal: this.$t("TradingCompetition.rank4to10Price"),
          valueTotal: this.$t("TradingCompetition.rank4to10Value"),
          design: ""
        },
        {
          id: 5,
          isActive: false,
          indexIcon: require("@/assets/tradingCompetition/rank5.png"),
          rankIcon: require("@/assets/tradingCompetition/rankIcon.png"),
          priceName: this.$t("TradingCompetition.rank11to100Name"),
          priceTotal: this.$t("TradingCompetition.rank11to100Price"),
          valueTotal: this.$t("TradingCompetition.rank11to100Value"),
          design: ""
        },
        {
          id: 6,
          isActive: false,
          indexIcon: require("@/assets/tradingCompetition/rank6.png"),
          rankIcon: require("@/assets/tradingCompetition/rankIcon.png"),
          priceName: this.$t("TradingCompetition.rank101to1000Name"),
          priceTotal: this.$t("TradingCompetition.rank101to1000Price"),
          valueTotal: this.$t("TradingCompetition.rank101to1000Value"),
          design: ""
        },
        {
          id: 7,
          isActive: false,
          indexIcon: require("@/assets/tradingCompetition/rank7.png"),
          rankIcon: require("@/assets/tradingCompetition/rankIcon.png"),
          priceName: this.$t("TradingCompetition.rank1001to9999Name"),
          priceTotal: this.$t("TradingCompetition.rank1001to9999Price"),
          valueTotal: this.$t("TradingCompetition.rank1001to9999Value"),
          design: ""
        }
      ],
      incomeList: [],
      ownIncom: null,
      page: {
        pageNum: 1,
        pageSize: 8,
        total: 60,
        totalPage: 10
      },
      currentBalance: {
        USDT: 0,
        BTC: 0,
        ETH: 0
      },
      inputAmount: {
        USDT: "",
        BTC: "",
        ETH: ""
      },
      amountErrors: {
        USDT: "",
        BTC: "",
        ETH: ""
      },
      tradingRegistrationData: {
        btcAmount: 0,
        btcExchangeUsdt: 0,
        compete: false,
        ethAmount: 0,
        ethExchangeUsdt: 0,
        totalAmountFunds: 0,
        usdtAmount: 0
      },
      spotCompetitionConfig: {},
      startTime: "2025/7/10/08:00",
      endTime: "2025/8/10/08:00",
      tradingContestVisible: false,
      Registered: false
    };
  },
  computed: {
    visibleProgressList() {
      return this.rankingSwitch
        ? this.progressList
        : this.progressList.slice(0, 4);
    },
    totalFundingAmount() {
      // 计算总参赛资金（USDT + BTC折合USDT + ETH折合USDT）
      const usdtAmount = parseFloat(this.inputAmount.USDT) || 0;
      const btcAmount = parseFloat(this.inputAmount.BTC) || 0;
      const ethAmount = parseFloat(this.inputAmount.ETH) || 0;

      // BTC和ETH折合成USDT的汇率
      const btcRate =
        this.tradingRegistrationData.btcAmount > 0
          ? this.tradingRegistrationData.btcExchangeUsdt /
            this.tradingRegistrationData.btcAmount
          : 0;
      const ethRate =
        this.tradingRegistrationData.ethAmount > 0
          ? this.tradingRegistrationData.ethExchangeUsdt /
            this.tradingRegistrationData.ethAmount
          : 0;

      return (
        usdtAmount +
        btcAmount * btcRate +
        ethAmount * ethRate +
        Number(this.myAmount)
      );
    },
    isCompetitionEnded() {
      // 如果没有获取到比赛结束时间，返回false
      if (!this.spotCompetitionConfig.spotTradingEndDate) {
        return false;
      }

      // 获取当前时间戳
      const currentTimestamp = Date.now();

      // 比较当前时间戳和比赛结束时间戳
      const isEnded =
        currentTimestamp >= this.spotCompetitionConfig.spotTradingEndDate;

      console.log("当前时间戳:", currentTimestamp);
      console.log(
        "比赛结束时间戳:",
        this.spotCompetitionConfig.spotTradingEndDate
      );
      console.log("比赛是否结束:", isEnded);

      return isEnded;
    },
    hasAmountErrors() {
      return (
        this.amountErrors.USDT || this.amountErrors.BTC || this.amountErrors.ETH
      );
    },
    // isAmountValid() {
    //   // 判断参赛资金是否有效（总额至少10,000 USDT且没有错误）
    //   return this.totalFundingAmount >= 10000 && !this.hasAmountErrors;
    // },
    ...mapGetters(["hasLogin"])
  },
  created() {
    window.getToken = this.getToken;
    window.getLanguage = this.getLanguage;
    window.functionJs = this.functionJs;
  },
  mounted() {
    // 获取钱包账户余额
    const u = navigator.userAgent;
    if (u.includes("Android") || u.includes("Linux")) {
      android.getToken();
    } else if (u.includes("iPhone") || u.includes("iOS")) {
      window.webkit.messageHandlers.callIOS.postMessage("getToken");
      window.webkit.messageHandlers.callIOS.postMessage("getLanguage");
    } else {
      this.initFn();
      this.initReady();
    }
  },
  methods: {
    getToken(msg) {
      const userInfo = { ...this.$store.state.user.userInfo, token: msg };
      this.$store.commit("user/setUserInfo", userInfo);
      let _that = this;
      setTimeout(() => {
        _that.initFn();
        _that.initReady();
      }, 500);
    },
    getLanguage(msg) {
      // 处理从APP获取的语言信息
      if (msg) {
        this.appCurrentLanguage = msg;
        msg = msg.replace("_", "-");
        this.$store.commit("user/setLang", msg);
        // 检查URL是否需要重定向
        this.checkAndRedirectUrl(msg);
      }
    },
    checkAndRedirectUrl(lang) {
      // 获取当前URL
      const currentUrl = window.location.href;

      // 如果没有传入lang参数，尝试从store获取
      // let userLang = lang || this.$store.state.user.lang || "zh-cn";
      let userLang = lang || this.$store.state.user.lang || "zh-tw";

      // 使用formatLang方法标准化语言代码
      userLang = formatLang(userLang);

      // 检查URL中是否包含语言路径 - 修改为适应任何域名
      const urlPattern = /\/([^\/]+)\/trading-competition-h5/;
      const match = currentUrl.match(urlPattern);

      if (match) {
        const currentLang = match[1];
        // 如果URL中的语言与用户语言不同，需要重定向
        if (currentLang !== userLang) {
          const newUrl = currentUrl.replace(
            `/${currentLang}/`,
            `/${userLang}/`
          );
          // window.location.href = newUrl;
          window.location.replace(newUrl);
        }
      }
    },
    functionJs(res) {
      const userInfo = { ...this.$store.state.user.userInfo, token: res.token };
      this.$store.commit("user/setUserInfo", userInfo);
      // 处理语言信息
      if (res.lang) {
        this.appCurrentLanguage = res.lang;
        res.lang = res.lang.replace("_", "-");
        this.$store.commit("user/setLang", res.lang);
        // 检查URL是否需要重定向
        this.checkAndRedirectUrl(res.lang);
      }

      let _that = this;
      setTimeout(() => {
        _that.initFn();
        _that.initReady();
      }, 500);
    },
    initFn() {
      this.initSpotCompetitionConfig();
      this.getNetIncomeRank();
      if (this.hasLogin) {
        this.getOwnIncomeData();
        // this.initTradingRegistrationData();
      }
    },
    async initTradingRegistrationData() {
      let { data } = await this.$Server.get(
        this.url.tradingRegistrationDataApi
      );
      console.log(data, "this.tradingRegistrationData-------获取报名页面信息");
      if (data.code === 0) {
        this.tradingRegistrationData = data.data;

        // 如果已经参赛，则显示参赛资金总额
        if (this.tradingRegistrationData.compete) {
          this.myAmount = this.tradingRegistrationData.totalAmountFunds;
        }
      } else {
        this.$message.error(data.message);
      }
    },
    async initSpotCompetitionConfig() {
      let { data } = await this.$Server.get(this.url.spotCompetitionConfigApi);
      console.log(data, "this.spotCompetitionConfigApi-------获取交易大赛配置");
      if (data.code === 0) {
        this.spotCompetitionConfig = data.data;
      } else {
        this.$message.error(data.message);
      }
    },
    handleSizeChange(val) {
      this.page.pageSize = val;
      this.getNetIncomeRank();
    },
    handleCurrentChange(val) {
      this.page.pageNum = val;
      this.getNetIncomeRank();
    },
    scrollLeft() {
      const container = this.$refs.scrollContainer;
      container.scrollLeft -= 280; // 可根据需要修改滚动距离
    },
    scrollRight() {
      const container = this.$refs.scrollContainer;
      container.scrollLeft += 280;
    },
    async getNetIncomeRank() {
      try {
        this.rankLoading = true;
        let { data } = await this.$Server.get(this.url.netIncomeRankApi, {
          pageNo: this.page.pageNum,
          pageSize: this.page.pageSize
        });
        this.rankLoading = false;
        if (data.code === 0) {
          // 更新排行榜数据
          this.incomeList = data.data.records || [];
          // 更新分页信息
          this.page.total = data.data.total;
          this.page.totalPage = data.data.pages;
          this.page.pageNum = data.data.current;
          this.page.pageSize = data.data.size;
        } else {
          this.$message.error(data.message);
        }
      } catch (error) {
        this.rankLoading = false;
      }
    },
    async getOwnIncomeData() {
      try {
        this.loading = true;
        let data = await this.$Server.get(this.url.ownIncomeDataApi);
        console.log(data, "this.ownIncom-------获取我的净收益数据");
        let resData = data.data;
        this.loading = false;
        if (resData.code === 0 && resData.data) {
          this.ownIncom = resData.data;
        } else {
          this.$message.error(data.message);
        }
      } catch (error) {
        this.loading = false;
      }
    },
    validateAmount(coinType) {
      // 清除之前的错误
      this.amountErrors[coinType] = "";

      // 获取输入值和钱包余额
      const inputValue = parseFloat(this.inputAmount[coinType]);
      let walletBalance = 0;

      switch (coinType) {
        case "USDT":
          walletBalance = this.tradingRegistrationData.usdtAmount || 0;
          break;
        case "BTC":
          walletBalance = this.tradingRegistrationData.btcAmount || 0;
          break;
        case "ETH":
          walletBalance = this.tradingRegistrationData.ethAmount || 0;
          break;
      }

      // 如果输入为空或非数字，不做校验
      if (!inputValue && inputValue !== 0) {
        return;
      }

      // 检查输入是否为正数
      if (inputValue < 0) {
        this.amountErrors[coinType] = this.$t(
          "TradingCompetition.inputErrorNegative"
        );
        return;
      }

      // 检查余额是否足够
      if (inputValue > walletBalance) {
        this.amountErrors[coinType] = this.$t(
          "TradingCompetition.inputErrorInsufficient"
        );
        return;
      }
    },
    // confirmRegistration: myUtils.debounce(function() {
    //   // 确认报名逻辑
    //   // if (!this.isAmountValid) {
    //   //   if (this.totalFundingAmount < 10000) {
    //   //     this.$message.error(this.$t("TradingCompetition.signUpFailedTips"));
    //   //   } else if (this.hasAmountErrors) {
    //   //     this.$message.error(this.$t("TradingCompetition.signUpFailedTips2"));
    //   //   }
    //   //   return;
    //   // }
    //   if (this.hasAmountErrors) {
    //     this.$message.error(this.$t("TradingCompetition.signUpFailedTips2"));
    //     return;
    //   }
    //   const params = {
    //     btcTtradAmount: parseFloat(this.inputAmount.BTC) || 0,
    //     ethTtradAmount: parseFloat(this.inputAmount.ETH) || 0,
    //     usdTtradAmount: parseFloat(this.inputAmount.USDT) || 0
    //   };

    //   // 注意：index.vue中使用了一个固定参数，这可能是测试代码
    //   // 这里我们使用实际参数而不是固定参数
    //   this.$Server
    //     .post(this.url.tradingCompetitionApi, params)
    //     .then(res => {
    //       let resData = res.data;
    //       if (resData.code === 0) {
    //         this.$message.success(this.$t("TradingCompetition.signUpSuccess"));
    //         this.dialogVisible = false;
    //         // 刷新参赛信息
    //         this.initTradingRegistrationData();
    //       } else {
    //         this.$message.error(resData.message);
    //       }
    //     })
    //     .catch(err => {
    //       console.error(err);
    //     });
    // }, 2000),
    handleClose() {
      this.dialogVisible = false;
    },
    openDialog() {
      if (!this.hasLogin) {
        this.$router.push({
          path: "/login",
          query: {
            redirect: "trading-competition"
          }
        });
      }
      // 清空弹窗中的字段值
      this.inputAmount = {
        USDT: "",
        BTC: "",
        ETH: ""
      };
      // 清空错误信息
      this.amountErrors = {
        USDT: "",
        BTC: "",
        ETH: ""
      };
      // 打开弹窗
      this.dialogVisible = true;
    },
    openTradingDialog() {
      if (!this.hasLogin) {
        this.$router.push({
          path: "/login",
          query: {
            redirect: "trading-competition"
          }
        });
      }
      this.$Server
        .get("/ucenter/web/tradingContest/competitionQualification?flag=0")
        .then(res => {
          let resData = res.data;
          if (resData.code === 0 && resData.data && resData.data.spotCompete) {
            this.tradingContestVisible = true;
          } else if (resData.code === 500) {
            this.$message({
              message: resData.message,
              type: "warning",
              center: true,
              duration: 3000,
              showClose: true
            });
          }
        });
    },
    async initReady() {
      let { data } = await this.$Server.get(
        this.url.participateSpotTradingCompetitionApi
      );
      if (data.code === 0) {
        this.Registered = data.data.spotCompete;
      }
    }
  }
};
</script>
<style scoped lang="less">
@white-color: #ffffff;
@shadow-color: rgba(0, 0, 0, 0.8);
@blue-gradient: linear-gradient(135deg, #4285f4, #1976d2);
@cyan-color: #00bcd4;

.sign—up-pop {
  height: 100vh;
  overflow: hidden;

  /deep/ .el-dialog {
    width: 540px;
    max-width: 100%;
    height: 405px;

    @media screen and (max-width: 540px) {
      border-radius: 6px 6px 0 0;
      position: absolute;
      left: 0;
      bottom: 0;
      margin: 0;
    }

    .el-dialog__header {
      padding: 20px 24px 8px;

      .el-dialog__title {
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        font-size: 20px;
        color: #04091a;
        text-align: left;
        font-style: normal;
        text-transform: none;
      }
    }

    .el-dialog__body {
      padding: 20px 24px 16px;
    }

    .el-dialog__footer {
      padding: 10px 24px 20px;

      .dialog-footer {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .can-hide {
        background: #eef1f8;
        border: 0;
        color: #04091a;

        &:hover {
          color: #04091a;
        }
      }

      .el-button {
        width: 48%;
        height: 40px;
      }
    }

    .pop-content {
      .title {
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        font-size: 16px;
        color: #04091a;
        line-height: 22px;
        text-align: left;
        font-style: normal;
        text-transform: none;
      }

      .input-wrap {
        margin-top: 16px;

        & > div {
          margin-top: 10px;

          &:first-child {
            margin-top: 0;
          }
        }

        .input-item {
          width: 100%;
          height: 40px;
          background: #ffffff;
          border-radius: 4px 4px 4px 4px;
          border: 1px solid #e7e9f2;
          padding: 10px 8px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: space-between;

          input {
            border: 0;
            font-family: PingFang SC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            flex: 1;
            min-width: 0;

            &::placeholder {
              color: #b8bdcc;
            }
          }

          .right {
            font-family: HarmonyOS Sans, HarmonyOS Sans;
            font-size: 14px;
            font-weight: 500;
            color: #8d93a6;
            text-align: right;
            font-style: normal;
            text-transform: none;
            flex-shrink: 0;
            margin-left: 8px;

            span {
              color: #060b10;
            }
          }
        }

        .input-tips {
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          font-size: 12px;
          color: #8d93a6;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }
      }

      .total-funding {
        margin-top: 16px;
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        font-size: 14px;
        color: #8d93a6;
        text-align: left;
        font-style: normal;
        text-transform: none;
        display: flex;
        justify-content: space-between;
        align-items: center;

        span {
          color: #04091a;
          margin-right: 2px;
        }
      }
    }
  }
}

.trading-header {
  .trading-header-content {
    width: 100%;
    height: 55px;
    padding: 0 15px;
    box-sizing: border-box;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: HarmonyOS Sans, HarmonyOS Sans;
    font-weight: 400;
    font-size: 18px;
    color: #ffffff;
    line-height: 22px;
    text-align: left;
    position: relative;

    .header-left {
      img {
        width: 20px;
        height: 20px;
      }
    }

    .header-title {
      width: 60%;
      text-align: center;
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      // overflow: hidden;
      // text-overflow: ellipsis;
      // white-space: nowrap;
    }
  }
}

.trading-competition {
  width: 100%;
  /* max-width: 540px; */
  margin: 0 auto;
  min-height: 100vh;
  background: #000000;
  padding-bottom: 52px;

  .competition-border {
    padding: 0 15px;
    box-sizing: border-box;
  }

  .trading-wrap {
    max-width: 540px;
    margin: 0 auto;
  }

  .trading-banner {
    position: relative;
    width: 100%;
    height: auto;
    overflow: hidden;
    display: flex;
    flex-direction: column;

    .banner-bg {
      width: 100%;
      height: auto;

      .bg-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .banner-content {
      position: relative;
      top: -16px;
      z-index: 2;
      text-align: center;
      color: @white-color;

      .trophy-icon {
        margin-bottom: 20px;
        display: flex;
        justify-content: center;

        .trophy-img {
          width: 120px;
          height: auto;
        }
      }

      .banner-text {
        text-align: center;

        .main-title {
          font-size: 28px;
          font-weight: bold;
          margin: 0 0 7px 0;
        }

        .sub-title {
          font-size: 24px;
          font-weight: bold;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          text-shadow: 2px 2px 4px @shadow-color;

          .slogan {
            color: @white-color;
          }

          .leverage {
            color: @white-color;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 18px;
            font-weight: bold;
          }
        }
      }
    }
  }

  // 参赛信息区域
  .competition-info {
    padding: 0 20px 0;
    margin: 0 auto;
    color: @white-color;

    .time-section {
      margin-bottom: 40px;
      text-align: center;

      .time-content {
        width: 370px;
        max-width: 100%;
        margin: 0 auto;
        height: auto;
        background: rgba(255, 255, 255, 0.12);
        border-radius: 49px 49px 49px 49px;
        display: flex;
        border-radius: 25px;
        display: flex;
        gap: 10px;

        .time-icon {
          width: 12px;
          height: 12px;
        }

        .time-text-content {
          display: flex;
          align-items: center;
        }

        .time-text {
          font-family: HarmonyOS Sans, HarmonyOS Sans;
          font-weight: 500;
          font-size: 12px;
          color: #ffffff;
          margin-left: 4px;
          opacity: 0.7;
          scale: 0.98;
          /* white-space: nowrap; */
        }
      }

      .time-label {
        background: @cyan-color;
        border-radius: 20px;
        font-size: 12px;
        font-weight: bold;
        display: block;
        height: 100%;
        width: 80px;
        height: 100%;
        background: #0053ff;
        line-height: 24px;
        color: #fff;
        font-weight: 500;
      }
    }

    .action-section {
      text-align: center;

      .join-btn {
        background: url("../../assets/tradingCompetition/sign-btn.png")
          no-repeat center center;
        background-size: 100% 100%;
        color: @white-color;
        border: none;
        border-radius: 10px;
        font-size: 16px;
        font-weight: bold;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(66, 133, 244, 0.4);
        transition: all 0.3s ease;
        text-align: center;
        line-height: 42px;
        width: 272px;
        // height: 42px;
        margin: 0 auto;
        margin-bottom: 20px;
      }

      .info-row {
        font-family: HarmonyOS Sans, HarmonyOS Sans;
        font-weight: 500;
        font-size: 13px;
        color: #ffffff;
        margin-bottom: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        opacity: 0.8;

        .add-asset {
          width: 14px;
          height: 14px;
          cursor: pointer;
        }
      }
    }
  }

  .total-prize {
    width: 100%;
    margin-top: 61px;

    .total-prize-bg {
      width: 100%;
      height: 90%;
      background: url("../../assets/tradingCompetition/h5/Jackpot-bg.png")
        no-repeat center center;
      background-size: 100% 100%;

      .total-prize-content {
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .prize-title {
        font-family: HarmonyOS Sans, HarmonyOS Sans;
        font-weight: bold;
        font-size: 22px;
        color: #ffffff;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-content: center;

        img {
          width: 191px;
          margin-top: 12px;
          margin-bottom: 38px;
        }
      }

      .prize-content {
        width: 100%;
        max-width: 1200px;
        height: 100%;

        /* background: url("../../assets/tradingCompetition/h5/rank-bg.png") no-repeat center center;
          background-size: 100% 100%; */
        &.noActive {
          background: url("../../assets/tradingCompetition/h5/rank-bg.png")
            no-repeat center center;
          background-size: 100% 100%;
        }

        &.active {
          background: url("../../assets/tradingCompetition/h5/rank-bg2.png")
            no-repeat center center;
          background-size: 100% 100%;
        }

        .all-prize {
          font-family: HarmonyOS Sans, HarmonyOS Sans;
          font-weight: bold;
          font-size: 35px;
          letter-spacing: 3px;
          background: linear-gradient(0deg, #0054ff 0%, #15d3ff 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          /* 文字颜色设置为透明，让背景渐变显示出来 */
          text-align: center;
          margin-top: 14px;
        }

        .prize-line {
          .ranking-rewards-wrap {
            max-width: 1200px;
            margin: 0 auto;
            padding: 24px 12px 17px;
            position: relative;

            .ranking-btn {
              img {
                width: 28px;
                height: 28px;
                cursor: pointer;
              }

              .left {
                position: absolute;
                left: -48px;
                top: 60%;
                transform: translateY(-50%);
              }

              .right {
                position: absolute;
                right: -48px;
                top: 60%;
                transform: translateY(-50%);
              }

              @media screen and (max-width: 1325px) {
                .left {
                  left: 15px;
                }

                .right {
                  right: 15px;
                }
              }
            }
          }

          .ranking-rewards {
            padding-top: 16px;
            overflow-y: hidden;
            overflow-x: scroll;
            scroll-behavior: smooth;

            .ranking-progress {
              margin-bottom: 8px;
              display: flex;

              .ranking-item {
                display: flex;
              }

              .progress-bar {
                display: flex;
                align-items: center;

                .progress-step {
                  img {
                    width: 20px;
                  }
                }

                .progress-line {
                  width: 70px;
                  height: 6px;
                  position: relative;
                  background: #181818;
                  border-radius: 0px 10px 10px 0px;

                  &:nth-child(1) {
                    border-radius: 10px 0px 0px 10px;
                  }

                  &.active {
                    background: linear-gradient(90deg, #0054ff, #15d3ff);
                  }
                }
              }
            }
          }

          .ranking-cards {
            .ranking-cards-item {
              margin-top: 12px;

              &:first-child {
                margin-top: 0;
              }
            }

            .ranking-cards-switch {
              width: 100%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-family: HONOR Sans CN, HONOR Sans CN;
              font-weight: 500;
              font-size: 14px;
              color: #ffffff;
              line-height: 17px;
              text-align: left;
              font-style: normal;
              text-transform: none;
              margin-top: 21px;

              i {
                color: #7b8091;
                margin-left: 7px;
                font-weight: 700;

                &.active {
                  transform: rotate(-90deg);
                }
              }
            }

            .ranking-card {
              background: url("../../assets/tradingCompetition/h5/item-bg.png")
                no-repeat center center;
              background-size: 100% 100%;
              padding: 18px;
              padding-right: 0;
              text-align: center;
              position: relative;
              overflow: hidden;
              backdrop-filter: blur(10px);
              transition: all 0.3s ease;
              width: 100%;
              height: 126.49px;
              box-sizing: border-box;
              display: flex;
              align-items: flex-start;
              position: relative;

              .trophy-icon {
                margin-bottom: 20px;

                img {
                  width: 60px;
                  height: 60px;
                  object-fit: contain;
                }
              }

              .rankIcon {
                width: 30px;
                flex-shrink: 0;
                margin-right: 12px;
              }

              .rank-info {
                width: 100%;
                text-align: left;
                padding-top: 12px;

                .rank-flex {
                  display: flex;
                  align-items: flex-end;
                }

                .rank-title {
                  font-size: 12px;
                  font-weight: bold;
                  color: #ffffff;
                  margin-bottom: 12px;
                }

                .rank-border {
                  width: 100%;
                  height: 1px;
                  margin-bottom: 12px;
                }

                .main-prize {
                  font-size: 14px;
                  font-weight: bold;
                  background: linear-gradient(135deg, #0054ff, #15d3ff);
                  -webkit-background-clip: text;
                  background-clip: text;
                  color: transparent;
                  margin-bottom: 5px;
                }

                .prize-label {
                  font-size: 12px;
                  color: #999;
                  margin-bottom: 4px;
                  margin-left: 8px;
                }

                .bonus-prize {
                  font-size: 12px;
                  font-weight: bold;
                  color: #15d3ff;
                }

                .bonus-label {
                  font-size: 12px;
                  color: #666;
                  margin-left: 8px;
                }
              }

              .special-reward {
                position: absolute;
                top: 2px;
                right: 2px;
                width: 182px;
                // height: 32px;
                background: #0053ff;
                display: flex;
                justify-content: center;
                align-items: center;
                border-radius: 0 8px 0 12px;

                .reward-text {
                  font-size: 9px;
                  color: #ffffff;
                  line-height: 13px;
                }
              }
            }
          }

          .competition-note {
            text-align: center;
            border-radius: 15px;
            padding-top: 21px;

            p {
              font-family: HarmonyOS Sans, HarmonyOS Sans;
              font-weight: 400;
              font-size: 10px;
              color: #ffffff;
              text-align: center;
              font-style: normal;
              text-transform: none;
            }
          }
        }
      }
    }
  }

  .income-ranking {
    width: 100%;
    margin-top: 66px;

    .income-ranking-bg {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .income-title {
      font-family: HarmonyOS Sans, HarmonyOS Sans;
      font-weight: bold;
      font-size: 22px;
      color: #ffffff;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-content: center;

      img {
        width: 191px;
        height: 3px;
        margin: 0 auto;
        margin-top: 12px;
        margin-bottom: 37px;
      }
    }

    .income-content {
      width: 100%;
      max-width: 1200px;
      height: 100%;
      background: url("../../assets/tradingCompetition/h5/income-bg.png")
        no-repeat center center;
      background-size: 100% 100%;
      padding: 5px;
      box-sizing: border-box;
      padding-bottom: 15px;
      position: relative;

      .income-list-wrap {
        height: 550px;
      }

      .income-top-title {
        height: 31px;
        font-family: HarmonyOS Sans, HarmonyOS Sans;
        font-weight: bold;
        font-size: 12px;
        color: #ffffff;
        font-style: normal;
        text-transform: none;
      }

      .income-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        text-align: center;
        word-break: break-all;

        & > div {
          padding: 0 10px;
          box-sizing: border-box;
        }

        & > div:nth-child(1) {
          width: 20%;

          img {
            width: 22px;
            margin: 0 auto;
          }
        }

        & > div:nth-child(2) {
          width: 30%;
        }

        & > div:nth-child(3) {
          width: 25%;
        }

        & > div:nth-child(4) {
          width: 25%;
        }
      }

      .income-list-item {
        height: 54px;
        font-family: HarmonyOS Sans, HarmonyOS Sans;
        font-weight: 400;
        font-size: 12px;
        color: #ffffff;
        text-align: center;
        font-style: normal;
        text-transform: none;
      }

      .income-bottom-border {
        width: 100%;
        height: 1px;
        background: url("../../assets/tradingCompetition/income-border.png")
          no-repeat center center;
        background-size: 100% 100%;
      }

      .income-pagination {
        padding-top: 25px;
        width: 100%;
        position: absolute;
        bottom: 50px;
        right: 0;

        /deep/ .el-pagination {
          li {
            width: 28px !important;
            height: 28px !important;
            background: transparent;
            color: #fff;

            &.active {
              background: #0053ff;
            }
          }

          .btn-prev,
          .btn-next,
          .btn-quicknext {
            &:hover {
              background: transparent;
            }

            background: transparent;
            color: #fff;
            width: 28px !important;
            height: 28px !important;
          }
        }
      }

      .income-bottom {
        margin-top: 14px;
        padding: 0 14px;
        font-family: HarmonyOS Sans, HarmonyOS Sans;
        font-weight: 400;
        font-size: 12px;
        color: #ffffff;
        text-align: right;
        font-style: normal;
        text-transform: none;

        span {
          color: #0053ff;
        }
      }
    }
  }

  .rule-ranking {
    width: 100%;
    margin-top: 66px;

    .rule-ranking-bg {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      background: url("../../assets/tradingCompetition/h5/rule-bg.png")
        no-repeat bottom center;
      background-size: auto 90%;
    }

    .rule-title {
      font-family: HarmonyOS Sans, HarmonyOS Sans;
      font-weight: bold;
      font-size: 22px;
      color: #ffffff;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-content: center;

      img {
        width: 191px;
        height: 3px;
        margin: 0 auto;
        margin-top: 12px;
        margin-bottom: 37px;
      }
    }

    .rule-content {
      width: 100%;
      /* max-width: 1200px; */
      height: 100%;
      max-height: 600px;
      overflow-y: scroll;
      background: url("../../assets/tradingCompetition/h5/rule-border.png")
        no-repeat center center;
      background-size: 100% 100%;
      padding: 20px;
      box-sizing: border-box;
      font-family: HarmonyOS Sans, HarmonyOS Sans;
      font-weight: 400;
      font-size: 12px;
      color: #ffffff;
      line-height: 18px;
      text-align: left;
      font-style: normal;
      text-transform: none;

      .rule-item + .rule-item {
        margin-top: 10px;
      }

      .title {
        color: #0053ff;
        margin-bottom: 10px;
        font-family: HarmonyOS Sans, HarmonyOS Sans;
        font-weight: 500;
      }
    }
  }
}
</style>
