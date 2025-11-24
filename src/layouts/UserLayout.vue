<template>
  <div class="BasicLayout">
    <GlobalHeader />
    <quickTradeBar />
    <router-view />
    <GlobalFooter />
  </div>
</template>

<script>
import { GlobalHeader, GlobalFooter } from "@/components";

export default {
  name: "BasicLayout",
  components: {
    GlobalHeader,
    GlobalFooter,
    quickTradeBar: () => {
      return import("@/components/currency/quickTradeBar.vue");
    }
  }
};
</script>

<style scoped>
.BasicLayout {
  background-color: var(--background-section);
}
</style>
