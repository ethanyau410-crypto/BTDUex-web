<template>
  <div class="invite-page">
    <userDetail />
    
    <div class="invite-container">
      <!-- 邀请链接和邀请码 -->
      <div class="invite-info">
        <div class="inner-wrapper">
          <div class="invite-content">
            <div class="invite-left">
              <div class="invite-title">
                <h1>{{ $t('invite.inviteFriend') }}</h1>
                <p>{{ $t('invite.subtitle') }}</p>
              </div>
              
              <div class="invite-form">
                <div class="form-item">
                  <label>{{ $t('invite.inviteLink') }}</label>
                  <div class="input-group">
                    <input type="text" v-model="inviteLink" readonly />
                    <div class="copy-btn" @click="copyLink">
                      <img :src="require('@/assets/imgs/copy.svg')" alt="复制" />
                    </div>
                  </div>
                </div>
                
                <div class="form-item">
                  <label>{{ $t('invite.inviteCode') }}</label>
                  <div class="input-group">
                    <input type="text" v-model="inviteCode" readonly />
                    <div class="copy-btn" @click="copyCode">
                      <img :src="require('@/assets/imgs/copy.svg')" alt="复制" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="invite-right">
              <img :src="require('@/assets/Refactor/userinfo/invite-bg.svg')" alt="邀请好友" />
            </div>
          </div>
        </div>
      </div>

      <!-- 邀请返佣总计 -->
      <div class="invite-summary">
        <div class="inner-wrapper">
          <div class="summary-title">{{ $t('invite.myInvitation') }}</div>
          <div class="summary-box">
            <div class="summary-row">
              <span class="summary-label">{{ $t('invite.totalPeople') }}</span>
              <span class="summary-value">{{ totalData.totalInviteMember || 0 }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-label">{{ $t('invite.totalCommission') }}</span>
              <span class="summary-value">{{ totalData.totalFeeAmount || 0 }} USDT</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Tab切换 -->
      <div class="record-tabs">
        <div class="inner-wrapper">
          <div 
            class="tab-item" 
            :class="{ active: activeTab === 'invite' }"
            @click="activeTab = 'invite'"
          >
            {{ $t('invite.inviteRecord') }}
          </div>
          <div 
            class="tab-item" 
            :class="{ active: activeTab === 'spot' }"
            @click="activeTab = 'spot'"
          >
            {{ $t('invite.spotCommissionRecord') }}
          </div>
          <div 
            class="tab-item" 
            :class="{ active: activeTab === 'ai' }"
            @click="activeTab = 'ai'"
          >
            {{ $t('invite.aiCommissionRecord') }}
          </div>
          <div 
            class="tab-item" 
            :class="{ active: activeTab === 'inviteReward' }"
            @click="activeTab = 'inviteReward'"
          >
            {{ $t('invite.inviteLanding') }}
          </div>
        </div>
      </div>

      <!-- 记录列表 -->
      <div class="record-list">
        <div class="inner-wrapper">
          <!-- 邀请记录 -->
          <div v-if="activeTab === 'invite'" class="list-content" v-loading="inviteLoading">
            <!-- 表头 -->
            <el-row class="record-header">
              <el-col :span="8">{{ $t('invite.inviteUID') }}</el-col>
              <el-col :span="8">{{ $t('invite.username') }}</el-col>
              <el-col :span="8">{{ $t('invite.inviteTime') }}</el-col>
            </el-row>
            
            <!-- 数据行 -->
            <el-row 
              v-for="(item, index) in inviteRecords" 
              :key="index"
              class="record-row"
            >
              <el-col :span="8">{{ item.uid || '--' }}</el-col>
              <el-col :span="8">{{ maskEmail(item.username) || '--' }}</el-col>
              <el-col :span="8">{{ formatTime(item.inviteTime) }}</el-col>
            </el-row>
            
            <div v-if="!inviteLoading && (!inviteRecords || inviteRecords.length === 0)" class="empty-data">
              <listnone :text="$t('invite.noData')" />
            </div>
            
            <!-- 查看更多按钮 -->
            <div v-if="invitePage.hasMore && inviteRecords.length > 0" class="table-more" @click="loadMore()" v-loading="loadMoreLoading">
              <div class="table-more-text" v-if="!loadMoreLoading">{{ $t('invite.viewMore') }}</div>
              <div class="table-more-text" v-else>...</div>
              <img v-if="!loadMoreLoading" class="table-more-icon" :src="require('@/assets/imgs/finance/2.png')" alt="" />
            </div>
          </div>

          <!-- 现货合约返佣记录 -->
          <div v-if="activeTab === 'spot'" class="list-content" v-loading="spotLoading">
            <!-- 表头 -->
            <el-row class="record-header">
              <el-col :span="6">{{ $t('invite.inviteUID') }}</el-col>
              <el-col :span="6">{{ $t('invite.commissionReward') }}</el-col>
              <el-col :span="6">{{ $t('invite.commissionRate') }}</el-col>
              <el-col :span="6">{{ $t('invite.commissionTime') }}</el-col>
            </el-row>
            
            <!-- 数据行 -->
            <el-row 
              v-for="(item, index) in spotRecords" 
              :key="index"
              class="record-row"
            >
              <el-col :span="6">{{ item.uid || '--' }}</el-col>
              <el-col :span="6">{{ item.feeAmount || '0' }}</el-col>
              <el-col :span="6">{{ preciseMultiply(item.rate || '0', 100) }}%</el-col>
              <el-col :span="6">{{ formatTime(item.commissionTime) }}</el-col>
            </el-row>
            
            <div v-if="!spotLoading && (!spotRecords || spotRecords.length === 0)" class="empty-data">
              <listnone :text="$t('invite.noData')" />
             
            </div>
            
            <!-- 查看更多按钮 -->
            <div v-if="spotPage.hasMore && spotRecords.length > 0" class="table-more" @click="loadMore()" v-loading="loadMoreLoading">
              <div class="table-more-text" v-if="!loadMoreLoading">{{ $t('invite.viewMore') }}</div>
              <div class="table-more-text" v-else>...</div>
              <img v-if="!loadMoreLoading" class="table-more-icon" :src="require('@/assets/imgs/finance/2.png')" alt="" />
            </div>
          </div>

          <!-- AI跟单返佣记录 -->
          <div v-if="activeTab === 'ai'" class="list-content" v-loading="aiLoading">
            <!-- 表头 -->
            <el-row class="record-header">
              <el-col :span="6">{{ $t('invite.inviteUID') }}</el-col>
              <el-col :span="6">{{ $t('invite.commissionReward') }}</el-col>
              <el-col :span="6">{{ $t('invite.commissionRate') }}</el-col>
              <el-col :span="6">{{ $t('invite.commissionTime') }}</el-col>
            </el-row>
            
            <!-- 数据行 -->
            <el-row 
              v-for="(item, index) in aiRecords" 
              :key="index"
              class="record-row"
            >
              <el-col :span="6">{{ item.uid || '--' }}</el-col>
              <el-col :span="6">{{ item.feeAmount || '0' }}</el-col>
              <el-col :span="6">{{ preciseMultiply(item.rate || '0', 100) }}%</el-col>
              <el-col :span="6">{{ formatTime(item.commissionTime) }}</el-col>
            </el-row>
            
            <div v-if="!aiLoading && (!aiRecords || aiRecords.length === 0)" class="empty-data">
              <listnone :text="$t('invite.noData')" />
            </div>
            
            <!-- 查看更多按钮 -->
            <div v-if="aiPage.hasMore && aiRecords.length > 0" class="table-more" @click="loadMore()" v-loading="loadMoreLoading">
              <div class="table-more-text" v-if="!loadMoreLoading">{{ $t('invite.viewMore') }}</div>
              <div class="table-more-text" v-else>...</div>
              <img v-if="!loadMoreLoading" class="table-more-icon" :src="require('@/assets/imgs/finance/2.png')" alt="" />
            </div>
          </div>

          <!-- 邀请奖励记录 -->
          <div v-if="activeTab === 'inviteReward'" class="list-content" v-loading="inviteRewardLoading">
            <!-- 表头 -->
            <el-row class="record-header">
              <el-col :span="8">{{ $t('invite.inviteLanding') }}(USDT)</el-col>
              <el-col :span="8">{{ $t('invite.inviteUID') }}</el-col>
              <el-col :span="8">{{ $t('invite.commissionTime') }}</el-col>
            </el-row>
            
            <!-- 数据行 -->
            <el-row 
              v-for="(item, index) in inviteRewardRecords" 
              :key="index"
              class="record-row"
            >
              <el-col :span="8">{{ item.rewardAmount || '0' }}</el-col>
              <el-col :span="8">{{ item.uid || '--' }}</el-col>
              <el-col :span="8">{{ formatTime(item.commissionTime) }}</el-col>
            </el-row>
            
            <div v-if="!inviteRewardLoading && (!inviteRewardRecords || inviteRewardRecords.length === 0)" class="empty-data">
              <listnone :text="$t('invite.noData')" />
            </div>
            
            <!-- 查看更多按钮 -->
            <div v-if="inviteRewardPage.hasMore && inviteRewardRecords.length > 0" class="table-more" @click="loadMore()" v-loading="loadMoreLoading">
              <div class="table-more-text" v-if="!loadMoreLoading">{{ $t('invite.viewMore') }}</div>
              <div class="table-more-text" v-else>...</div>
              <img v-if="!loadMoreLoading" class="table-more-icon" :src="require('@/assets/imgs/finance/2.png')" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import userDetail from './components/userDetail.vue'
import listnone from '@/components/base/listnone.vue'
import { mapGetters } from 'vuex'
import { preciseMultiply } from '@/util/common'

export default {
  name: 'AccountInvite',
  components: {
    userDetail,
    listnone
  },
  data() {
    return {
      activeTab: 'invite',
      inviteLink: '',
      inviteCode: '',
      totalData: {
        totalInviteMember: 0,
        totalFeeAmount: 0
      },
      inviteRecords: [],
      spotRecords: [],
      aiRecords: [],
      inviteRewardRecords: [],
      // 加载状态
      inviteLoading: false,
      spotLoading: false,
      aiLoading: false,
      inviteRewardLoading: false,
      loadMoreLoading: false,
      // 分页相关
      invitePage: {
        pageNum: 1,
        pageSize: 10,
        hasMore: true
      },
      spotPage: {
        current: 1,
        pageSize: 10,
        hasMore: true
      },
      aiPage: {
        current: 1,
        pageSize: 10,
        hasMore: true
      },
      inviteRewardPage: {
        current: 1,
        pageSize: 10,
        hasMore: true
      }
    }
  },
  computed: {
    ...mapGetters(['userInfo'])
  },
  created() {
    this.initData()
  },
  methods: {
    preciseMultiply,
    async initData() {
      // 获取用户详情，包含邀请码和邀请链接
      await this.getUserDetail()
      
      // 获取数据
      await this.getTotalData()
      await this.getInviteRecords()
    },
    
    // 获取用户详情
    async getUserDetail() {
      try {
        const res = await this.$Server.post('/ucenter/web/member/detail')
        if (res.data.code === 0 && res.data.data) {
          const userData = res.data.data
          this.inviteCode = userData.promotionCode || ''
          // this.inviteLink = userData.invitationLink || ''
          // 拼接邀请链接：当前域名 + 当前语言 + 固定路径 + 邀请码
          const currentDomain = window.location.origin
          const currentLang = this.$store.getters.language
          const fixedPath = '/invite-register'
          this.inviteLink = `${currentDomain}/${currentLang}${fixedPath}?inviteCode=${this.inviteCode}`
        }
      } catch (error) {
        console.error(this.$t('invite.getUserDetailFailed'), error)
      }
    },


    // 获取邀请总计数据
    async getTotalData() {
      try {
        const res = await this.$Server.get('/ucenter/web/rebateCommission/rebateCommissionTotal')
        if (res.data.code === 0) {
          this.totalData = res.data.data || {}
        }
      } catch (error) {
        console.error(this.$t('invite.getTotalDataFailed'), error)
      }
    },

    // 获取邀请记录
    async getInviteRecords(loadMore = false) {
      try {
        // 设置加载状态
        if (loadMore) {
          this.loadMoreLoading = true
        } else {
          this.inviteLoading = true
        }
        
        if (loadMore) {
          this.invitePage.pageNum++
        } else {
          this.invitePage.pageNum = 1
          this.inviteRecords = []
        }
        
        const res = await this.$Server.get('/ucenter/web/rebateCommission/inviteRecord', {
          pageNum: this.invitePage.pageNum,
          pageSize: this.invitePage.pageSize
        })
        
        if (res.data.code === 0) {
          const data = res.data.data || {}
          const records = data.records || []
          
          if (loadMore) {
            this.inviteRecords = [...this.inviteRecords, ...records]
          } else {
            this.inviteRecords = records
          }
          
          // 判断是否还有更多数据
          const total = data.total || 0
          this.invitePage.hasMore = this.inviteRecords.length < total
        }
      } catch (error) {
        console.error(this.$t('invite.getInviteRecordsFailed'), error)
        if (loadMore) {
          this.invitePage.pageNum--
        }
      } finally {
        // 关闭加载状态
        this.inviteLoading = false
        this.loadMoreLoading = false
      }
    },

    // 获取现货合约返佣记录
    async getSpotRecords(loadMore = false) {
      try {
        // 设置加载状态
        if (loadMore) {
          this.loadMoreLoading = true
        } else {
          this.spotLoading = true
        }
        
        if (loadMore) {
          this.spotPage.current++
        } else {
          this.spotPage.current = 1
          this.spotRecords = []
        }
        
        const res = await this.$Server.get('/ucenter/web/rebateCommission/rebateCommissionSwapSpot', {
          current: this.spotPage.current,
          pageSize: this.spotPage.pageSize
        })
        
        if (res.data.code === 0) {
          const data = res.data.data || {}
          const records = data.records || []
          
          if (loadMore) {
            this.spotRecords = [...this.spotRecords, ...records]
          } else {
            this.spotRecords = records
          }
          
          // 判断是否还有更多数据
          const total = data.total || 0
          this.spotPage.hasMore = this.spotRecords.length < total
        }
      } catch (error) {
        console.error(this.$t('invite.getSpotRecordsFailed'), error)
        if (loadMore) {
          this.spotPage.current--
        }
      } finally {
        // 关闭加载状态
        this.spotLoading = false
        this.loadMoreLoading = false
      }
    },

    // 获取AI跟单返佣记录
    async getAiRecords(loadMore = false) {
      try {
        // 设置加载状态
        if (loadMore) {
          this.loadMoreLoading = true
        } else {
          this.aiLoading = true
        }
        
        if (loadMore) {
          this.aiPage.current++
        } else {
          this.aiPage.current = 1
          this.aiRecords = []
        }
        
        const res = await this.$Server.get('/ucenter/web/rebateCommission/rebateCommissionAi', {
          current: this.aiPage.current,
          pageSize: this.aiPage.pageSize
        })
        
        if (res.data.code === 0) {
          const data = res.data.data || {}
          const records = data.records || []
          
          if (loadMore) {
            this.aiRecords = [...this.aiRecords, ...records]
          } else {
            this.aiRecords = records
          }
          // 判断是否还有更多数据
          const total = data.total || 0
          this.aiPage.hasMore = this.aiRecords.length < total
        }
      } catch (error) {
        console.error(this.$t('invite.getAiRecordsFailed'), error)
        if (loadMore) {
          this.aiPage.current--
        }
      } finally {
        // 关闭加载状态
        this.aiLoading = false
        this.loadMoreLoading = false
      }
    },

    // 获取邀请奖励记录
    async getInviteRewardRecords(loadMore = false) {
      try {
        // 设置加载状态
        if (loadMore) {
          this.loadMoreLoading = true
        } else {
          this.inviteRewardLoading = true
        }
        
        if (loadMore) {
          this.inviteRewardPage.current++
        } else {
          this.inviteRewardPage.current = 1
          this.inviteRewardRecords = []
        }
        
        const res = await this.$Server.get('/ucenter/web/rebateCommission/rebateCommissionInvite', {
          current: this.inviteRewardPage.current,
          pageSize: this.inviteRewardPage.pageSize
        })
        
        if (res.data.code === 0) {
          const data = res.data.data || {}
          const records = data.records || []
          
          if (loadMore) {
            this.inviteRewardRecords = [...this.inviteRewardRecords, ...records]
          } else {
            this.inviteRewardRecords = records
          }
          
          // 判断是否还有更多数据
          const total = data.total || 0
          this.inviteRewardPage.hasMore = this.inviteRewardRecords.length < total
        }
      } catch (error) {
        console.error('获取邀请奖励记录失败', error)
        if (loadMore) {
          this.inviteRewardPage.current--
        }
      } finally {
        // 关闭加载状态
        this.inviteRewardLoading = false
        this.loadMoreLoading = false
      }
    },
    
    // 加载更多数据
    loadMore() {
      // 如果正在加载中，则不执行
      if (this.loadMoreLoading) {
        return
      }
      
      if (this.activeTab === 'invite') {
        this.getInviteRecords(true)
      } else if (this.activeTab === 'spot') {
        this.getSpotRecords(true)
      } else if (this.activeTab === 'ai') {
        this.getAiRecords(true)
      } else if (this.activeTab === 'inviteReward') {
        this.getInviteRewardRecords(true)
      }
    },

    // 复制邀请链接
    copyLink() {
      this.copyToClipboard(this.inviteLink)
      this.$message.success(this.$t('invite.inviteLinkCopied'))
    },

    // 复制邀请码
    copyCode() {
      this.copyToClipboard(this.inviteCode)
      this.$message.success(this.$t('invite.inviteCodeCopied'))
    },

    // 复制到剪贴板
    copyToClipboard(text) {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    },

    // 格式化时间
    formatTime(time) {
      if (!time) return '--'
      const date = new Date(time)
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hours = String(date.getHours()).padStart(2, '0')
      const minutes = String(date.getMinutes()).padStart(2, '0')
      const seconds = String(date.getSeconds()).padStart(2, '0')
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
    },

    // 邮箱和手机号脱敏处理
    maskEmail(username) {
      if (!username) return username
      
      // 检查是否为邮箱格式
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (emailRegex.test(username)) {
        const [localPart, domain] = username.split('@')
        
        // 获取本地部分的前两个字符
        const prefix = localPart.substring(0, 2)
        
        // 生成脱敏后的邮箱
        return `${prefix}***@${domain}`
      }
      
      // 检查是否为手机号格式（支持国际号码，如 +86、+1 等）
      const phoneRegex = /^(\+?\d{1,4})?[\s-]?(\d{10,15})$/
      const cleanedUsername = username.replace(/[\s-]/g, '')
      
      if (phoneRegex.test(cleanedUsername)) {
        // 提取国家码和手机号主体
        const match = cleanedUsername.match(/^(\+?\d{1,4})?(\d+)$/)
        if (match) {
          const countryCode = match[1] || ''
          const phoneNumber = match[2]
          
          if (phoneNumber.length >= 7) {
            // 保留前3位和后2位，中间用星号替换
            const prefix = phoneNumber.substring(0, 3)
            const suffix = phoneNumber.substring(phoneNumber.length - 2)
            const masked = `${countryCode}${prefix}****${suffix}`
            return masked
          }
        }
      }
      
      // 如果既不是邮箱也不是手机号，返回原值
      return username
    }
  },
  watch: {
    activeTab(newVal) {
      if (newVal === 'spot' && this.spotRecords.length === 0) {
        this.getSpotRecords()
      } else if (newVal === 'ai' && this.aiRecords.length === 0) {
        this.getAiRecords()
      } else if (newVal === 'inviteReward' && this.inviteRewardRecords.length === 0) {
        this.getInviteRewardRecords()
      } else if (newVal === 'invite') {
        // invite tab 切换时保持原有逻辑
      }
    }
  }
}
</script>

<style lang="less" scoped>
.invite-page {
  min-height: 100vh;
  padding-bottom: 50px;
  background-color: var(--background-pure-white);
}

.invite-container {
  .inner-wrapper {
    max-width: 1240px;
    margin: 0 auto;
    padding: 0 16px;
  }

  .invite-info {
    background-color: var(--background-pure-white);
    padding: 38px 0;
    position: relative;
    overflow: hidden;

    @media (max-width: 768px) {
      padding: 60px 0;
    }

    .invite-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 60px;

      // 平板及以下尺寸响应式
      @media (max-width: 768px) {
        flex-direction: column;
        gap: 40px;
        text-align: center;

        .invite-left {
          order: 2;
          width: 100%;
        }

        .invite-right {
          order: 1;
        }
      }
    }

    .invite-left {
      flex: 1;

      .invite-title {
        margin-bottom: 40px;

        h1 {
          color: var(--text-primary-color);
          font-size: 48px;
          font-style: normal;
          font-weight: 600;
          margin: 0 0 4px 0;
          line-height: normal;

          @media (max-width: 768px) {
            font-size: 36px;
          }
        }

        p {
          color: var(--font-title);
          font-size: 20px;
          font-style: normal;
          font-weight: 500;
          line-height: normal;

          @media (max-width: 768px) {
            font-size: 18px;
          }
        }
      }

      .invite-form {
        max-width: 600px;

        @media (max-width: 768px) {
          max-width: 100%;
        }

        .form-item {
          margin-bottom: 30px;

          label {
            color: var(--font-title);
            font-size: 18px;
            font-style: normal;
            font-weight: 400;
            line-height: normal;
            margin-bottom: 8px !important;
            display: block;
            text-align: left;
          }

          .input-group {
            display: flex;
            align-items: center;
            border-radius: 4px;
            background-color: var(--background-input-gray);
            padding: 0 20px;
            height: 58px;
            border: 1px solid var(--border-tag-gray);
            border-radius: 30px;

            input {
              flex: 1;
              background: transparent;
              border: none;
              outline: none;
              font-size: 16px;
              color: var(--font-content);
              color: var(--font-content);
              font-family: Inter;
              font-size: 20px;
              font-style: normal;
              font-weight: 400;
              line-height: normal;
            }

            .copy-btn {
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 0 10px;
              transition: all 0.3s ease;

              img {
                width: 24px;
                height: 24px;
                display: block;
              }

              &:hover {
                opacity: 0.7;
                transform: scale(1.1);
              }

              &:active {
                opacity: 0.5;
                transform: scale(0.95);
              }
            }
          }
        }
      }
    }

    .invite-right {
      flex-shrink: 0;

      img {
        width: 362px;
        height: 374px;
        object-fit: contain;
        display: block;

        @media (max-width: 1024px) {
          width: 300px;
          height: 310px;
        }

        @media (max-width: 768px) {
          width: 240px;
          height: 248px;
        }
      }
    }
  }

  .invite-summary {
    padding: 60px 0;
    background-color: var(--background-pure-white);

    @media (max-width: 768px) {
      padding: 30px 0;
    }

    .summary-title {
      font-size: 20px;
      font-weight: 600;
      color: var(--font-title);
      margin-bottom: 40px;
    }

    .summary-box {
      border-radius: 8px;

      .summary-row {
        display: flex;
        padding: 26px 20px;
        justify-content: space-between;
        align-items: center;
        border-radius: 6px;

        &:nth-child(1) {
          background: var(--border-card-gray);
          border-radius: 40px;
        }

        .summary-label {
          font-size: 16px;
          font-weight: 500;
          color: var(--font-subtitle);
          line-height: normal;
        }

        .summary-value {
          font-size: 16px;
          font-weight: 500;
          color: var(--font-title);
          line-height: normal;
          text-align: right;
        }
      }
    }
  }

  .record-tabs {
    background: var(--background-pure-white);
    position: relative;
    border-bottom: 1px solid var(--border-tag-gray);

    .inner-wrapper {
      display: flex;
      align-items: center;
      height: 100%;
      position: relative;
      padding-top: 19px;
    }

    .tab-item {
      font-family: 'HarmonyOS Sans SC', sans-serif;
      font-size: 20px;
      font-weight: 400;
      color: var(--font-neutral);
      cursor: pointer;
      position: relative;
      margin-right: 48px;
      padding-bottom: 17px;
      line-height: 17px;
      transition: color 0.3s ease;

      &:hover {
        color: var(--text-primary-color);
      }

      &.active {
        font-weight: 500;
        color: var(--text-primary-color);

        &::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          height: 2px;
          background: var(--primary-text-color);
        }
      }

      // 特殊处理第二个tab的下划线位置
      &:nth-child(2).active::after {
        width: 128px;
      }

      // 特殊处理第三个tab的下划线位置  
      &:nth-child(3).active::after {
        width: 160px;
      }

      // 特殊处理第四个tab的下划线位置
      &:nth-child(4).active::after {
        width: 100px;
      }
    }
  }

  .record-list {
    background: var(--background-pure-white);
    min-height: 300px;

    .list-content {
      padding: 40px 0;
      min-height: 200px;
      position: relative;

      .record-header {
        padding-bottom: 40px;
        
        .el-col {
          font-family: 'PingFang SC', sans-serif;
          font-size: 20px;
          font-weight: 400;
          color: #777E90;
          line-height: normal;
          text-align: left;
        }
      }

      .record-row {
        padding-bottom: 40px;
        
        &:last-child {
          padding-bottom: 0;
        }

        .el-col {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          font-weight: 400;
          color: var(--font-content);
          line-height: normal;
          text-align: left;
        }
      }

      .empty-data {
        text-align: center;
        padding: 100px 0;
        color: var(--font-neutral);
        font-size: 16px;
      }

      .table-more {
        margin: 30px auto 0;
        display: flex;
        cursor: pointer;
        align-items: center;
        position: relative;
        min-height: 25px;
        justify-content: center;

        .table-more-text {
          height: 25px;
          line-height: 25px;
          text-align: center;
          font-size: 18px;
          color: var(--font-subtitle);
        }

        .table-more-icon {
          width: 22px;
          height: 15px;
          margin-left: 10px;
        }

        &:hover {
          .table-more-text {
            color: var(--font-primary-color);
          }
        }
        
        &[disabled] {
          cursor: not-allowed;
          opacity: 0.6;
        }
      }
    }
  }
}
/deep/ .el-loading-mask{
  background: rgba(0, 0, 0, 0.40) !important; 
}
</style>