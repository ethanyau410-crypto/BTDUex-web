<!-- 比赛页面 -->
<template>
  <div class="trading-competition" v-loading="loading">
    <div class="trading-banner">
      <div class="banner-bg">
        <img
          src="@/assets/tradingCompetition/top-bg.png"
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
    <div class="competition-info">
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
      <div class="total-prize-bg competition-border">
        <div class="prize-title">
          <span>{{ $t("TradingCompetition.totalPrizePool") }}</span>
          <img src="@/assets/tradingCompetition/rank-line.png" alt="" />
        </div>
        <div class="prize-content">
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

                  <div class="ranking-cards">
                    <div
                      class="ranking-cards-item"
                      v-for="item in progressList"
                      :key="item.id"
                    >
                      <!-- 第1名 -->
                      <div class="ranking-card">
                        <!-- <div class="trophy-icon"></div> -->
                        <div class="rank-info">
                          <img :src="item.rankIcon" alt="" />
                          <div class="rank-title">{{ item.priceName }}</div>
                          <div class="main-prize">{{ item.priceTotal }}</div>
                          <div class="prize-label">
                            {{ $t("TradingCompetition.cashReward") }}
                          </div>
                          <div class="bonus-prize">{{ item.valueTotal }}</div>
                          <div class="bonus-label">
                            {{
                              item.id < 4
                                ? $t("TradingCompetition.platformTokenReward")
                                : $t(
                                    "TradingCompetition.eachPersonPlatformTokenReward"
                                  )
                            }}
                          </div>
                        </div>
                        <div class="special-reward">
                          <div class="reward-text">
                            {{ item.design }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="ranking-btn">
                  <img
                    @click="scrollLeft"
                    class="left"
                    src="@/assets/tradingCompetition/left.png"
                  />
                  <img
                    @click="scrollRight"
                    class="right"
                    src="@/assets/tradingCompetition/right.png"
                  />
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

    <div class="income-ranking">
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
          <div v-for="(item, index) in incomeList" :key="index">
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
          <div class="bm bm-pc income-pagination" v-if="incomeList.length > 0">
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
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
      <div class="rule-ranking-bg competition-border">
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
            <div>
              {{ $t("TradingCompetition.rule2Content1") }}
            </div>
            <div>{{ $t("TradingCompetition.rule2Content2") }}</div>
            <div>{{ $t("TradingCompetition.rule2Content3") }}</div>
            <div>
              {{ $t("TradingCompetition.rule2Content4") }}
            </div>
          </div>
          <div class="rule-item">
            <h3 class="title">{{ $t("TradingCompetition.rule3Title") }}</h3>
            <div>
              {{ $t("TradingCompetition.rule3Content") }}
            </div>
          </div>
          <div class="rule-item">
            <h3 class="title">{{ $t("TradingCompetition.rule4Title") }}</h3>
            <div>
              {{ $t("TradingCompetition.rule4Content") }}
            </div>
          </div>
          <div class="rule-item">
            <h3 class="title">{{ $t("TradingCompetition.rule5Title") }}</h3>
            <div>{{ $t("TradingCompetition.rule5Content1") }}</div>
            <div>
              {{ $t("TradingCompetition.rule5Content2") }}
            </div>
          </div>
          <div class="rule-item">
            <h3 class="title">{{ $t("TradingCompetition.rule6Title") }}</h3>
            <div>
              {{ $t("TradingCompetition.rule6Content") }}
            </div>
          </div>
          <div class="rule-item">
            <h3 class="title">{{ $t("TradingCompetition.rule7Title") }}</h3>
            <div>
              {{ $t("pageContent.TradingCompetition.rule7Content") }}
            </div>
          </div>
          <div class="rule-item">
            <h3 class="title">{{ $t("TradingCompetition.rule8Title") }}</h3>
            <div>{{ $t("TradingCompetition.rule8Content") }}</div>
          </div>
          <div class="rule-item">
            <h3 class="title">{{ $t("TradingCompetition.rule9Title") }}</h3>
            <div>
              {{ $t("TradingCompetition.rule9Content") }}
            </div>
          </div>
          <div class="rule-item">
            <h3 class="title">{{ $t("TradingCompetition.rule10Title") }}</h3>
            <div>
              {{ $t("TradingCompetition.rule10Content1") }}
            </div>
            <div>{{ $t("TradingCompetition.rule10Content2") }}</div>
            <div>{{ $t("TradingCompetition.rule10Content3") }}</div>
            <div>{{ $t("TradingCompetition.rule10Content4") }}</div>
            <div>{{ $t("TradingCompetition.rule10Content5") }}</div>
          </div>
          <div class="rule-item">
            <h3 class="title">{{ $t("TradingCompetition.rule11Title") }}</h3>
            <div>
              {{ $t("TradingCompetition.rule11Content1") }}
            </div>
            <div>{{ $t("TradingCompetition.rule11Content2") }}</div>
            <div>{{ $t("TradingCompetition.rule11Content3") }}</div>
            <div>{{ $t("TradingCompetition.rule11Content4") }}</div>
            <div>{{ $t("TradingCompetition.rule11Content5") }}</div>
            <br />
            <div>{{ $t("TradingCompetition.rule11Content6") }}</div>
            <div>
              {{ $t("TradingCompetition.rule11Content7") }}
            </div>
          </div>
          <div class="rule-item">
            <h3 class="title">{{ $t("TradingCompetition.rule12Title") }}</h3>
            <div>
              {{ $t("TradingCompetition.rule12Content") }}
            </div>
          </div>
          <div class="rule-item">
            <h3 class="title">{{ $t("TradingCompetition.rule13Title") }}</h3>
            <div>{{ $t("TradingCompetition.rule13Content1") }}</div>
            <div>
              {{ $t("TradingCompetition.rule13Content2") }}
            </div>
            <div>{{ $t("TradingCompetition.rule13Content3") }}</div>
            <div>
              {{ $t("TradingCompetition.rule13Content4") }}
            </div>
            <div>{{ $t("TradingCompetition.rule13Content5") }}</div>
            <div>
              {{ $t("TradingCompetition.rule13Content6") }}
            </div>
          </div>
        </div> -->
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
</template>
<script>
import { mapGetters } from "vuex";
import myUtils from "@/lib/utils/myutils.js";
import TradingContest from "@/components/dialog/tradingContest"; //交易大赛报名弹窗
export default {
  name: "TradingCompetition",
  components: {
    TradingContest
  },
  data() {
    return {
      myAmount: 0,
      loading: false,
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
      startTime: "10/7/2025/08:00",
      endTime: "10/8/2025/08:00",
      spotCompetitionConfig: {},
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
        pageSize: 10,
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
      tradingContestVisible: false,
      Registered: false
    };
  },
  computed: {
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

      // return usdtAmount + (btcAmount * btcRate) + (ethAmount * ethRate);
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
    this.initSpotCompetitionConfig();
    this.initReady();
    this.getNetIncomeRank();
    if (this.hasLogin) {
      this.getOwnIncomeData();
      // this.initTradingRegistrationData();
    }
  },
  methods: {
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
    async initReady() {
      let { data } = await this.$Server.get(
        this.url.participateSpotTradingCompetitionApi
      );
      if (data.code === 0) {
        this.Registered = data.data.spotCompete;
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
        this.loading = true;
        let { data } = await this.$Server.get(this.url.netIncomeRankApi, {
          pageNo: this.page.pageNum,
          pageSize: this.page.pageSize
        });
        this.loading = false;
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
        this.loading = false;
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
          this.loading = false;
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
    // 防抖处理的确认报名方法
    // confirmRegistration: myUtils.debounce(function() {
    //   // 确认报名逻辑
    //   // if (!this.isAmountValid) {
    //   //   if (this.totalFundingAmount < 10000) {
    //   //     this.$message.error(this.$t("TradingCompetition.fundRequirement"));
    //   //   } else if (this.hasAmountErrors) {
    //   //     this.$message.error(
    //   //       this.$t("TradingCompetition.inputErrorInsufficient")
    //   //     );
    //   //   }
    //   //   return;
    //   // }
    //   if (this.hasAmountErrors) {
    //     this.$message.error(
    //       this.$t("TradingCompetition.inputErrorInsufficient")
    //     );
    //     return;
    //   }
    //   const params = {
    //     btcTtradAmount: parseFloat(this.inputAmount.BTC) || 0,
    //     ethTtradAmount: parseFloat(this.inputAmount.ETH) || 0,
    //     usdTtradAmount: parseFloat(this.inputAmount.USDT) || 0
    //   };
    //   console.log(params, "params");
    //   this.$Server.post(this.url.tradingCompetitionApi, params).then(res => {
    //     console.log(res, "resparams");
    //     let resData = res.data;
    //     if (resData.code === 0) {
    //       this.$message.success(this.$t("TradingCompetition.signUpSuccess"));
    //       this.dialogVisible = false;
    //       // 刷新参赛信息
    //       // this.initTradingRegistrationData();
    //     } else {
    //       this.$message.error(resData.message);
    //     }
    //   });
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
            this.$alert(resData.message, {
              type: "warning",
              center: true
            });
          }
        });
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
  /deep/ .el-dialog {
    width: 384px;
    height: 405px;
    border-radius: 6px;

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
          min-height: 40px;
          background: #ffffff;
          border-radius: 4px 4px 4px 4px;
          border: 1px solid #e7e9f2;
          padding: 10px 8px;
          box-sizing: border-box;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;

          input {
            border: 0;
            // font-family: PingFang SC, PingFang SC;
            font-weight: 400;
            font-size: 14px;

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

            span {
              color: #060b10;
            }
          }

          .error-tip {
            width: 100%;
            color: #ff4d4f;
            font-size: 12px;
            margin-top: 4px;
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

.trading-competition {
  width: 100%;
  min-height: 100vh;
  background: #000000;
  padding-bottom: 300px;

  .competition-border {
    padding: 0 15px;
    box-sizing: border-box;
  }

  .trading-banner {
    position: relative;
    width: 100%;
    // height: 650px;
    height: 700px;
    overflow: hidden;
    display: flex;
    align-items: end;
    justify-content: center;

    .banner-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 1;

      .bg-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .banner-content {
      position: relative;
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
          font-size: 48px;
          font-weight: bold;
          margin: 0 0 20px 0;
        }

        .sub-title {
          font-size: 32px;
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
    padding: 40px 20px;
    margin: 0 auto;
    color: @white-color;

    .time-section {
      margin-bottom: 30px;
      text-align: center;

      .time-content {
        height: 30px;
        background: #0053ff;
        border-radius: 49px 49px 49px 49px;
        display: inline-flex;
        border-radius: 25px;
        gap: 10px;

        .time-icon {
          width: 12px;
          height: 12px;
        }

        .time-text-content {
          display: flex;
          align-items: center;
          flex: 1;
          padding-right: 10px;
        }

        .time-text {
          font-family: HarmonyOS Sans, HarmonyOS Sans;
          font-weight: 500;
          font-size: 14px;
          color: #ffffff;
          margin-left: 10px;
        }
      }

      .time-label {
        background: @cyan-color;
        border-radius: 20px;
        font-size: 16px;
        font-weight: bold;
        display: block;
        height: 100%;
        // width: 80px;
        padding: 0 10px;
        height: 30px;
        background: #15d3ff;
        line-height: 30px;
        color: #0053ff;
        font-weight: 500;
        font-size: 14px;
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
        font-size: 20px;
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
        font-size: 18px;
        color: #ffffff;
        margin-bottom: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;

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
    height: 965x;
    margin-top: 100px;

    .total-prize-bg {
      width: 100%;
      height: 90%;
      background: url("../../assets/tradingCompetition/Jackpot-bg.png")
        no-repeat center center;
      background-size: 100% 100%;
      display: flex;
      flex-direction: column;
      align-items: center;

      .prize-title {
        font-family: HarmonyOS Sans, HarmonyOS Sans;
        font-weight: bold;
        font-size: 45px;
        color: #ffffff;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-content: center;

        img {
          margin-top: 14px;
          margin-bottom: 66px;
        }
      }

      .prize-content {
        width: 100%;
        max-width: 1200px;
        height: 100%;
        background: url("../../assets/tradingCompetition/rank-bg.png") no-repeat
          center center;
        background-size: 100% 100%;

        .all-prize {
          font-family: HarmonyOS Sans, HarmonyOS Sans;
          font-weight: bold;
          font-size: 80px;
          letter-spacing: 12px;
          background: linear-gradient(0deg, #0054ff 0%, #15d3ff 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          /* 文字颜色设置为透明，让背景渐变显示出来 */
          text-align: center;
          margin-top: 60px;
        }

        .prize-line {
          .ranking-rewards-wrap {
            max-width: 1200px;
            margin: 0 auto;
            padding: 40px 20px 20px;
            padding-top: 140px;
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
              margin-bottom: 24px;
              display: flex;

              .ranking-item {
                display: flex;
              }

              .progress-bar {
                display: flex;
                align-items: center;

                .progress-step {
                  img {
                    width: 32px;
                  }
                }

                .progress-line {
                  width: 130px;
                  height: 10px;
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

              & > :first-child .progress-bar .progress-line:first-child {
                width: 124px;
              }
            }

            .ranking-cards {
              //   display: grid;
              //   grid-template-columns: repeat(4, 1fr);
              //   gap: 30px;
              //   margin-bottom: 40px;
              display: flex;
              flex-wrap: nowrap;
              gap: 12px;

              @media (max-width: 1024px) {
                grid-template-columns: repeat(2, 1fr);
                gap: 20px;
              }

              @media (max-width: 640px) {
                grid-template-columns: 1fr;
                gap: 15px;
              }

              .ranking-card {
                background: url("../../assets/tradingCompetition/item-bg.png")
                  no-repeat center center;
                background-size: 100% 100%;
                border-radius: 20px;
                padding: 27px 20px;
                text-align: center;
                border: 2px solid transparent;
                position: relative;
                overflow: hidden;
                backdrop-filter: blur(10px);
                transition: all 0.3s ease;
                width: 280px;
                height: 347px;
                box-sizing: border-box;

                .trophy-icon {
                  margin-bottom: 20px;

                  img {
                    width: 60px;
                    height: 60px;
                    object-fit: contain;
                  }
                }

                .rank-info {
                  margin-bottom: 20px;

                  img {
                    height: 72px;
                    width: auto;
                    margin-bottom: 22px;
                  }

                  .rank-title {
                    font-size: 18px;
                    font-weight: bold;
                    color: #ffffff;
                    margin-bottom: 15px;
                  }

                  .main-prize {
                    font-size: 24px;
                    font-weight: bold;
                    background: linear-gradient(135deg, #0054ff, #15d3ff);
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                    margin-bottom: 5px;
                  }

                  .prize-label {
                    font-size: 14px;
                    color: #999;
                    margin-bottom: 10px;
                  }

                  .bonus-prize {
                    font-size: 16px;
                    font-weight: bold;
                    color: #15d3ff;
                    margin-bottom: 5px;
                  }

                  .bonus-label {
                    font-size: 12px;
                    color: #666;
                  }
                }

                .special-reward {
                  .reward-text {
                    font-size: 12px;
                    color: #888;
                    margin-bottom: 5px;
                    line-height: 1.4;
                  }
                }
              }
            }
          }

          .competition-note {
            text-align: center;
            border-radius: 15px;
            padding: 30px 20px 24px;

            p {
              font-family: HarmonyOS Sans, HarmonyOS Sans;
              font-weight: 400;
              font-size: 16px;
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
    height: 1095px;
    margin-top: 100px;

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
      font-size: 45px;
      color: #ffffff;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-content: center;

      img {
        width: 191px;
        height: 3px;
        margin: 0 auto;
        margin-top: 14px;
        margin-bottom: 66px;
      }
    }

    .income-content {
      width: 100%;
      max-width: 1200px;
      height: 100%;
      background: url("../../assets/tradingCompetition/income-bg.png") no-repeat
        center center;
      background-size: 100% 100%;
      padding: 7px;
      box-sizing: border-box;
      position: relative;

      .income-top-title {
        height: 56px;
        font-family: HarmonyOS Sans, HarmonyOS Sans;
        font-weight: bold;
        font-size: 20px;
        color: #ffffff;
        font-style: normal;
        text-transform: none;
      }

      .income-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        text-align: center;

        & > div:nth-child(1) {
          width: 20%;

          img {
            width: 40px;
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
        height: 73px;
        font-family: HarmonyOS Sans, HarmonyOS Sans;
        font-weight: 400;
        font-size: 18px;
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
        padding-top: 38px;
        width: 100%;
        position: absolute;
        bottom: 50px;
        right: 0;

        /deep/ .el-pagination {
          li {
            background: transparent;
            color: #fff;

            &.active {
              background: #0053ff;
            }
          }

          .btn-prev,
          .btn-next,
          .el-icon-more,
          .btn-quicknext {
            &:hover {
              background: transparent;
            }

            background: transparent;
            color: #fff;
          }
        }
      }

      .income-bottom {
        margin-top: 24px;
        padding: 0 63px;
        font-family: HarmonyOS Sans, HarmonyOS Sans;
        font-weight: 400;
        font-size: 16px;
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
    margin-top: 100px;

    .rule-ranking-bg {
      width: 100%;
      height: 100%;
      max-height: 900px;
      display: flex;
      flex-direction: column;
      align-items: center;
      background: url("../../assets/tradingCompetition/rule-bg.png") no-repeat
        center center;
      background-size: 100% auto;
    }

    .rule-title {
      font-family: HarmonyOS Sans, HarmonyOS Sans;
      font-weight: bold;
      font-size: 45px;
      color: #ffffff;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-content: center;

      img {
        width: 191px;
        height: 3px;
        margin: 0 auto;
        margin-top: 14px;
        margin-bottom: 66px;
      }
    }

    .rule-content {
      width: 100%;
      max-width: 1200px;
      // height: 100%;
      max-height: 900px;
      overflow-y: scroll;
      background: url("../../assets/tradingCompetition/rule-border.png")
        no-repeat center center;
      background-size: 100% 100%;
      padding: 28px;
      box-sizing: border-box;
      font-family: HarmonyOS Sans, HarmonyOS Sans;
      font-weight: 400;
      font-size: 18px;
      color: #ffffff;
      line-height: 27px;
      text-align: left;
      font-style: normal;
      text-transform: none;

      .rule-item + .rule-item {
        margin-top: 45px;
      }

      .title {
        color: #0053ff;
        margin-bottom: 14px;
        font-family: HarmonyOS Sans, HarmonyOS Sans;
        font-weight: 500;
      }
    }
  }
}
</style>
