import { sendPhoneCode, sendMailCode } from '@/service/modules/code';
import { isType } from '@/lib/utils';

export default {
  data() {
    return {
      remainTimer: -1,
      remainSec: 0,
      sendingCode: false,
    };
  },
  beforeDestroy() {
    this.stopRemainSec();
  },
  methods: {
    stopRemainSec() {
      clearInterval(this.remainTimer);
      this.remainSec = 0;
    },
    excuteRemainSec() {
      this.stopRemainSec();
      this.remainSec = 60;
      this.remainTimer = setInterval(() => {
        this.remainSec -= 1;
        if (this.remainSec <= 0) this.stopRemainSec();
      }, 1000);
    },
    startRemainSec(params = {}) {
      if (this.sendingCode || this.remainSec) return;
      this.sendingCode = true;
      let isPhone = false;
      if (params instanceof FormData)isPhone = params.get('phone');
      else if (isType(params, 'object'))isPhone = params.phone;

      const callBack = isPhone ? sendPhoneCode : sendMailCode;
      callBack(params).then(res => {
        this.excuteRemainSec();
        this.sendingCode = false;
        this.$success('发送验证码成功!');
      }, _ => {
        this.sendingCode = false;
      });
    },
  },
};

