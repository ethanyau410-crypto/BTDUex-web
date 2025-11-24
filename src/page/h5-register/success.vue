<template>
  <div class="success-page">
    <!-- 头部区域 -->
    <header class="header">
      <img
        :src="require('@/assets/imgs/register/btdu-logo.png')"
        class="logo"
      />
      <div class="brand-info">
        <img
          :src="require('@/assets/imgs/register/btdu-text.png')"
          class="brand-name"
        />
        <p class="slogan">{{ $t('register.t39') }}</p>
      </div>
    </header>

    <!-- 主内容区域 -->
    <div class="main-content">
      <!-- 成功提示区域 -->
      <section class="success-section">
      <img
        :src="require('@/assets/imgs/register/register-money.png')"
        class="success-icon"
        alt="注册成功"
      />
      <h1 class="success-title">{{ $t('register.t55') }}</h1>
      <p class="success-subtitle">{{ $t('register.t37') }}</p>
      
      <button class="download-button" @click="handleDownload">
				<img src="@/assets/imgs/register/coin.svg" alt="" class="coin-icon">
        <span>{{ $t('register.t56') }}</span>
      </button>
    </section>

    <!-- 优势介绍区域 -->
    <section class="advantages-section">
      <h2 class="section-title">{{ $t('register.t57') }}</h2>
      
      <div class="advantage-card">
        <img
          :src="require('@/assets/imgs/register/btdu-advantages.png')"
          class="advantage-image"
        />
        <div class="advantage-content">
          <ul class="advantage-list">
            <li class="advantage-item">
              <span class="dot"></span>
              <span class="text">{{ $t('register.t58') }}</span>
            </li>
            <li class="advantage-item">
              <span class="dot"></span>
              <span class="text">{{ $t('register.t59') }}</span>
            </li>
            <li class="advantage-item">
              <span class="dot"></span>
              <span class="text">{{ $t('register.t60') }}</span>
            </li>
            <li class="advantage-item">
              <span class="dot"></span>
              <span class="text">{{ $t('register.t61') }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

      <!-- 底部操作按钮 -->
      <footer class="footer-actions">
        <button class="action-button primary" @click="handleJoinCommunity">
          {{ $t('register.t62') }}
        </button>
        <button class="action-button primary" @click="handleDownloadApp">
          {{ $t('register.t63') }}
        </button>
      </footer>
    </div>
  </div>
</template>

<script>
import { Toast } from 'vant'
import { router } from '@/router'

export default {
	name: 'H5RegisterSuccess',

	setup() {
		// 下载应用
		const handleDownload = () => {
			router.push({
				name: 'download'
			})
		}

		// 加入官方社群
		const handleJoinCommunity = () => {
			// TODO: 跳转到官方社群链接
			window.open('https://t.me/BTDUexOfficial', '_blank')
		}

		// 下载APP（底部按钮）
		const handleDownloadApp = () => {
			handleDownload()
		}

		return {
			handleDownload,
			handleJoinCommunity,
			handleDownloadApp
		}
	},
}
</script>

<style lang="less" scoped>
// 颜色变量
@primary-color: #006EFE;
@primary-hover: #0056D6;
@primary-active: #004BB8;
@text-primary: #04091A;
@text-secondary: #8D93A6;
@text-placeholder: #B8BDCC;
@border-color: #E7E9F2;
@bg-gray: #F7F8FA;
@bg-card: #F8F9FD;
@white: #FFFFFF;
@success-color: #52C41A;

// 字体
@font-family: 'PingFang SC';

.success-page {
	position: relative;
	min-height: 100vh;
	background: @white;
}

// 头部区域
.header {
	position: sticky;
	top: 0;
	z-index: 100;
	background: @white;
	display: flex;
	align-items: center;
	padding: 24px 15px 12px;
	gap: 8px;

	.logo {
		width: 44px;
		height: 44px;
		flex-shrink: 0;
	}

	.brand-info {
		display: flex;
		flex-direction: column;
		gap: 4px;
		align-items: flex-start;

		.brand-name {
			height: 14px;
			width: auto;
			object-fit: contain;
		}

		.slogan {
			font-family: @font-family;
			font-size: 12px;
			color: @text-secondary;
			line-height: 17px;
			font-weight: 400;
		}
	}
}

// 主内容区域
.main-content {
	padding: 0 15px;
	padding-bottom: calc(20px + env(safe-area-inset-bottom));
}

// 成功提示区域
.success-section {
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-top: 40px;

	.success-icon {
		width: 100px;
		height: 100px;
		margin-bottom: 20px;
	}

	.success-title {
		font-family: @font-family;
		font-size: 20px;
		color: @text-primary;
		line-height: 28px;
		font-weight: 600;
		margin: 0 0 8px 0;
	}

	.success-subtitle {
		font-family: @font-family;
		font-size: 16px;
		color: @text-primary;
		line-height: 22px;
		font-weight: 500;
		margin: 0 0 24px 0;
	}

	.download-button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		width: 100%;
		max-width: 345px;
		height: 44px;
		background: @primary-color;
		border: none;
		border-radius: 4px;
		font-family: @font-family;
		font-size: 14px;
		color: @white;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.3s;

		&:active {
			background: @primary-active;
			transform: scale(0.98);
		}

		img {
			width: 20px;
			height: 20px;
		}
	}
}

// 优势介绍区域
.advantages-section {
	margin-top: 60px;

	.section-title {
		font-family: @font-family;
		font-size: 18px;
		color: @text-primary;
		line-height: 25px;
		font-weight: 500;
		margin: 0 0 18px 0;
	}

	.advantage-card {
		display: flex;
		background: @bg-card;
		border-radius: 8px;
		padding: 20px;
		gap: 16px;

		.advantage-image {
			width: 90px;
			height: 94px;
			flex-shrink: 0;
		}

		.advantage-content {
			flex: 1;

			.advantage-list {
				list-style: none;
				padding: 0;
				margin: 0;

				.advantage-item {
					display: flex;
					align-items: flex-start;
					gap: 8px;
					margin-bottom: 16px;

					&:last-child {
						margin-bottom: 0;
					}

					.dot {
						width: 4px;
						height: 4px;
						background: @primary-color;
						border-radius: 50%;
						flex-shrink: 0;
						margin-top: 8px;
					}

					.text {
						font-family: @font-family;
						font-size: 14px;
						color: @text-primary;
						line-height: 20px;
						font-weight: 400;
					}

				}
			}
		}
	}
}

// 底部操作按钮
.footer-actions {
	display: flex;
	gap: 20px;
	margin-top: 40px;

	.action-button {
		flex: 1;
		height: 44px;
		border: none;
		border-radius: 4px;
		font-family: @font-family;
		font-size: 14px;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.3s;
		-webkit-tap-highlight-color: transparent;

		&.primary {
			background: @primary-color;
			color: @white;

			&:active {
				background: @primary-active;
				transform: scale(0.98);
			}
		}
	}
}
</style>