<template>
    <div class="theme-switch">
        <i class="iconfont-new icon-Moon" @click="setTheme('dark')" v-if="theme === 'default'"></i>
        <i class="iconfont-new icon-SunDim" @click="setTheme('default')" v-else></i>
    </div>
</template>
<script>
import { mapGetters, mapActions } from 'vuex'
export default {
  name: "ThemeSwitch",
  data() {
    return {};
  },
  computed: {
    ...mapGetters(['theme'])
  },
  mounted() {},
  methods: {
    ...mapActions('app', ['setTheme']),
  },
};
</script>
<style lang="less" scoped>
.theme-switch {
    > i {
        font-size: 24px;
        color: var(--font-light-white);
        cursor: pointer;
    }
}
</style>