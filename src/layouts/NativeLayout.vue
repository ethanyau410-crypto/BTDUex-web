<template>
  <div class="NativeLayout" :class="{ 'dark-theme': isDarkTheme }">
    <div class="pageMain">
      <router-view />
    </div>
  </div>
</template>

<script>
  /**
   * NativeLayout 组件 - 支持路由主题切换
   * 
   * 使用方法：
   * 1. 通过路由参数切换主题：
   *    - 浅色主题：/zh-cn/page?theme=light 或 /zh-cn/page
   *    - 深色主题：/zh-cn/page?theme=dark
   * 
   * 2. 通过路由路径参数切换主题：
   *    - 浅色主题：/zh-cn/light/page
   *    - 深色主题：/zh-cn/dark/page
   * 
   * 3. 编程式导航切换主题：
   *    this.$router.push({ path: '/zh-cn/page', query: { theme: 'dark' } })
   *    this.$router.push({ path: '/zh-cn/page', params: { theme: 'dark' } })

  * 获取当前主题
  * @param {Object} route - 当前路由对象
  * @returns {string} 当前主题 ('light' | 'dark')
    export function getCurrentTheme(route) {
      const themeFromRoute = route.params.theme || route.query.theme;
      return themeFromRoute === 'dark' ? 'dark' : 'light';
    }
   */
  export default {
    name: "NativeLayout",
    provide() {
      return {
        isDark: this.isDarkTheme,
      };
    },
    computed: {
      isDarkTheme() {
        // 从路由参数或查询参数中获取主题
        // 优先级：params.theme > query.theme
        const themeFromRoute = this.$route.params.theme || this.$route.query.theme;
        return themeFromRoute === 'dark';
      }
    },
  };
</script>

<style lang="less">
  /* 浅色主题（默认） */
  :root {
    --ai-bg: #fff;
    --ai-bg2: #F4F7FF;
    --ai-color: #04091A;
    --ai-color2: #04091A;
    --ai-primary: #0053FF;
    --disabled-bg: #DDDDE2;
    --disabled-color: #999;
  }

  /* 深色主题 */
  .dark-theme {
    --ai-bg: #0B0B14;
    --ai-bg2: #1C1F2D;
    --ai-color: #fff;
    --ai-color2: #E0DBFE;
    --ai-color3: #8D93A6;
    --ai-primary: #0053FF;
    --disabled-bg: rgba(255, 255, 255, 0.10);
    --disabled-color: rgba(255, 255, 255, 0.30);
  }

  /* 根元素主题类 */
  .light-theme {
    --ai-bg: #fff;
    --ai-bg2: #F4F7FF;
    --ai-color: #04091A;
    --ai-color2: #04091A;
    --ai-color3: #8D93A6;
    --ai-primary: #0053FF;
    --disabled-bg: #DDDDE2;
    --disabled-color: #999;
  }

  .NativeLayout {
    width: 100%;
    height: 100%;
    background-color: var(--ai-bg);
    color: var(--ai-color);
    padding-top: env(safe-area-inset-top);
    padding-bottom: env(safe-area-inset-bottom);
  }

  .pageMain {
    width: 100%;
    position: fixed;
    top: 0;
    left: 0;
    overflow: hidden;
    height: 100vh;
    background-color: var(--ai-bg);
    color: var(--ai-color);
    &>div{
      overflow-y: auto;
      height: 100vh;
    }

    div {
      box-sizing: border-box;
    }
  }
</style>

<!-- <style scoped>
  .BasicLayout {
    background-color: #eef7fe;
  }
</style> -->