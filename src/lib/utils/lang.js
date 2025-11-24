export const langWhiteList = [
  "zh-tw",
  "en-gb",
  "fa",
  "ja-jp",
  "bt-br",
  "es-mx",
  "it-it",
  "pt-pt",
  "de-de",
  "fr-fr",
  "es-es",
  "en-au",
  "pt-br",
  "ar-ae",
  "tr-tr"
];

export function formatLang(language) {
  if (language == "en" || language == "en-GB" || language == "en-US") {
    return "en-gb";
  } else if (language == "hk" || language == "zh-TW" || language == "zh-tw") {
    return "zh-tw";
  } else if (language == "zh-cn" || language == "zh-CN" || language == "zh") {
    return "zh-tw";
  } else if (language == "fa" || language == "fa-ir" || language == "fa_IR") {
    return "fa";
  } else if (language == "ja" || language == "ja-jp" || language == "ja_JP") {
    return "ja-jp"; // 日语
  } else if (language == "pt" || language == "pt-br" || language == "pt_BR") {
    return "pt-br"; // 葡萄牙语-巴西
  } else if (language == "es" || language == "es-mx" || language == "es_MX") {
    return "es-mx"; // 西班牙语-墨西哥
  } else if (language == "it" || language == "it-it" || language == "it_IT") {
    return "it-it"; // 意大利
  } else if (
    language == "pt_pt" ||
    language == "pt-pt" ||
    language == "pt_PT"
  ) {
    return "pt-pt"; // 葡萄牙语-葡萄牙
  } else if (language == "de" || language == "de-de" || language == "de_DE") {
    return "de-de"; // 德语
  } else if (language == "fr" || language == "fr-fr" || language == "fr_FR") {
    return "fr-fr"; // 法语
  } else if (
    language == "es_es" ||
    language == "es-es" ||
    language == "es_ES"
  ) {
    return "es-es"; // 西班牙语-西班牙
  } else if (
    language == "en_au" ||
    language == "en-au" ||
    language == "en_AU"
  ) {
    return "en-au"; // 澳大利亚
  } else if (language == "ar" || language == "ar-ae" || language == "ar_AE" || language == "ar_ae") {
    return "ar-ae"; // 阿拉伯语-阿联酋
  } else if (language == "tr-tr" || language == "tr" || language == "tr_TR") {
    return "ar-ae"; // 土耳其语
  } else {
    return "en-gb";
  }
}
export function getZendeskLocale(url) {
  let locale = localStorage.getItem('language') || 'en-gb'
  if (locale == "zh-cn" || locale == "zh" || locale == "zh-tw") {
    locale = "zh-tw"
  } else if (locale == "es-es" || locale == "es-mx") {
    locale = "es"
  } else if (locale == "fr-fr") {
    locale = "fr"
  } else if (locale == "pt-br" || locale == "pt-pt") {
    locale = "pt"
  } else if (locale == "tr-tr") {
    locale = "tr-tr"
  } else if (locale == "de-de") {
    locale = "de-de"
  } else {
    locale = "en-gb"
  }
  url = url.replace('{locale}', locale)
  return url
}