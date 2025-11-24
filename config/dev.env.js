"use strict";
const merge = require("webpack-merge");
const prodEnv = require("./prod.env");
module.exports = merge(prodEnv, {
  NODE_ENV: '"development"',
  env_config: '"dev"',
  VUE_APP_WEBSOCKET_API:'"wss://h5.uiglsf.store/market/ws/info"',
  SPOT_WEBSOCKET_API: '"wss://h5.uiglsf.store/spot-gateway/websocket/api"',
  API: '"/"', //开发环境使用mock


})
