import Vue from "vue";
import VueI18n from "vue-i18n";
// import Cookies from "js-cookie";

import cn from "./zh"; //引入本地语言包，自己新建
import en from "./en";
import hk from "./hk";
import fa from "./fa";
import ja from "./ja"; // 日语
import pt from "./pt"; // 葡萄牙语-巴西
import es from "./es"; // 西班牙语-墨西哥
import it from "./it"; // 意大利语
import de from "./de"; // 德语
import fr from "./fr"; // 法语
import es_es from "./es_es"; // 西班牙语-西班牙
import pt_pt from "./pt_pt"; // 葡萄牙语-葡萄牙
import en_au from "./en_au"; // 英语-澳大利亚
import uae from "./uae"; // 阿拉伯语-阿联酋
import tr from "./tr"; // 阿拉伯语-阿联酋

import enLocale from 'element-ui/lib/locale/lang/en';
import zhLocale from 'element-ui/lib/locale/lang/zh-CN';
import hkLocale from 'element-ui/lib/locale/lang/zh-TW';
import faLocale from 'element-ui/lib/locale/lang/fa';
import jaLocale from 'element-ui/lib/locale/lang/ja';
import ptLocale from 'element-ui/lib/locale/lang/pt';
import esLocale from 'element-ui/lib/locale/lang/es';
import itLocale from 'element-ui/lib/locale/lang/it';
import deLocale from 'element-ui/lib/locale/lang/de';
import frLocale from 'element-ui/lib/locale/lang/fr';
import esEsLocale from 'element-ui/lib/locale/lang/es';
import ptPtLocale from 'element-ui/lib/locale/lang/pt';
import enAuLocale from 'element-ui/lib/locale/lang/en';
import uaeLocale from 'element-ui/lib/locale/lang/ar';
import trLocale from 'element-ui/lib/locale/lang/tr-TR';
Vue.use(VueI18n);

const cur_lang = localStorage.getItem('language')

const messages = {
  'en': Object.assign(en, enLocale),
  'en-gb': Object.assign(en, enLocale),
  'zh-cn': Object.assign(cn, zhLocale),
  'zh-tw': Object.assign(hk, hkLocale),
  'fa': Object.assign(fa, faLocale),
  'ja-jp': Object.assign(ja, jaLocale),
  'pt-br': Object.assign(pt, ptLocale),
  'es-mx': Object.assign(es, esLocale),
  'it-it': Object.assign(it, itLocale),
  'de-de': Object.assign(de, deLocale),
  'fr-fr': Object.assign(fr, frLocale),
  'es-es': Object.assign(es_es, esEsLocale),
  'pt-pt': Object.assign(pt_pt, ptPtLocale),
  'en-au': Object.assign(en_au, enAuLocale),
  "ar-ae": Object.assign(uae, uaeLocale),
  "tr-tr": Object.assign(tr, trLocale),
};

const i18n = new VueI18n({
  locale: cur_lang || "en-gb",
  messages
});

export default i18n;
