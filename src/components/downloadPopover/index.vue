<template>
    <div class="download-popover">
        <el-popover
            placement="bottom"
            width="180"
            trigger="hover">
            <div class="download-qrcode">
                <div class="download-title">
                    <i class="iconfont-new icon-shoujiyanzheng"></i>
                    <span>{{ $t('head.t10') }}</span>
                </div>
                <vue-qr
                    :text="qrText"
                    :size="155"
                    :margin="5"
                    :dot-scale="0.8"
                    :color-dark="'#000000'"
                    :color-light="'#ffffff'"
                    :logo-scale="0.2"
                />
            </div>
            <i class="iconfont-new icon-download" slot="reference"></i>
        </el-popover>
    </div>
</template>
<script>
import VueQr from 'vue-qr'
import { mapGetters } from 'vuex'
export default {
  name: 'DownloadPopover',
  components: { VueQr },
  data() {
    return {
    }
  },
  computed: {
    ...mapGetters(["language", "theme"]),
    qrText() {
      // 根据环境拼接基础域名
      const baseUrlMap = {
        development: 'https://h5.uiglsf.store',
        testing: 'https://h5.uiglsf.store',
        usertest: 'https://h5.uiglsf.store',
        production: 'https://h5.btduex.com'
      }
      const base = baseUrlMap[process.env.NODE_ENV] || baseUrlMap.production
      return `${base}/${this.language}/download?theme=${this.theme}`
    }
  }
}
</script>
<style lang="less">
.download-popover {
    i {
        font-size: 24px;
        cursor: pointer;
        color: var(--font-light-white);
    }
}
.download-qrcode {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 20px;
    margin: 16px 0;
    .download-title {
        display: flex;
        gap: 5px;
        font-size: 16px;
        font-weight: 500;
        color: var(--text-primary-color);
        align-items: flex-start;
        max-width: 155px;
        line-height: 1;
        > i {
            font-size: 16px;
            color: var(--primary-color);
        }
    }
}
</style>