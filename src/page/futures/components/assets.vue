<template>
  <div>
    <div class="trade-title">
      {{$t("future.资产")}}
    </div>
    <div class="trade-assets-list" >
      <div class="assets-item">
        <span>{{$t("future.当前资产")}}</span><span>{{ assetsInfoAll.totalAsset>0&&hasLogin?assetsInfoAll.totalAsset:'--' }}</span>
      </div>
      <div class="assets-item">
        <span>{{$t("future.Available")}}</span><span>{{ assetsInfoAll.wallets&&hasLogin?assetsInfoAll.wallets[0].balance:'--' }}</span>
      </div>
      <div class="assets-item">
        <span>{{$t("future.Occupied")}}</span><span>{{ assetsInfoAll.wallets&&hasLogin?assetsInfoAll.wallets[0].occupy:'--' }}</span>
      </div>
      <div class="assets-item">
        <span>{{$t("future.Frozen")}}</span><span>{{ assetsInfoAll.wallets&&hasLogin?assetsInfoAll.wallets[0].freeze:'--' }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
// 资产
export default {
  name:"assets",
  props: {

  },
  computed: {
    ...mapGetters(["userInfo","assetsInfo","assetsInfoAll","hasLogin"])
  },
  components: {
    // DialogF
  },
  data() {
    return {
    }
  },
  created () {

  },
  methods: {

  }
}
</script>

<style lang="less" scoped>
.trade-assets-list{
  padding:0 16px;
  .assets-item{
    display: flex;
    justify-content: space-between;
    line-height: 16px;
    margin-bottom:8px;
    span{
      &:first-child{
        color: var(--font-default-color);
      }
      &:last-child{
        color: var(--font-white);
      }
    }
  }
}
</style>
