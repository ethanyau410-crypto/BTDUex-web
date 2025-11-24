<template>
  <base-box class="outbox-wrap">
    <div class="innerbox-wrap">
      <img
        src="~@/assets/imgs/userinfo/sucess@2x.png"
        alt=""
        class="icon-succ"
      />
      <p class="succ-tip">{{$t('resetsucc.t1')}}</p>
      <button class="m-btn" @click="$router.push({name:'login'})">{{$t('resetsucc.t2')}}</button>
    </div>
  </base-box>
</template>
<script>
import baseMixin from "../account/baseMixin";
export default {
  mixins: [baseMixin]
};
</script>
<style lang="less" scoped>
.innerbox-wrap {
  padding: 38px 0 126px 0;
  text-align: center;
  .icon-succ {
    width: 90px;
    height: 90px;
  }
  .succ-tip {
    font-size: 20px;
    color: #242633;
    margin: 20px 0 46px 0;
  }
  .m-btn {
    width: 100%;
  }
}
</style>
