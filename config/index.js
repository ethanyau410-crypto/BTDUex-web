"use strict";
// Template version: 1.3.1
// see http://vuejs-templates.github.io/webpack for documentation.

const path = require("path");
// 测试环境 
// const TARGET_API_DOMAIN = "https://tttdjfksa.online";
// uat环境
const TARGET_API_DOMAIN = "https://uiglsf.store";

module.exports = {
  dev: {
    assetsSubDirectory: "static",
    assetsPublicPath: "/",
    proxyTable: {
      "/ucenter": {
        target: TARGET_API_DOMAIN, // 接口域名,
        // target: "https://tttdjfksa.online",
        changeOrigin: true, //是否跨域
        secure: false,
        pathRewrite: {
          "^/ucenter": "/ucenter" //需要rewrite重写的,
        }
      },
      "/uswap": {
        target: TARGET_API_DOMAIN,
        changeOrigin: true,
        pathRewrite: {
          "^/uswap": "/uswap" //需要rewrite重写的,
        }
      },
      "/spot/": {
        target: `${TARGET_API_DOMAIN}/`,
        changeOrigin: true,
        pathRewrite: {
          "/spot/": "/spot/" //需要rewrite重写的,
        }
      },
      "/otc": {
        target: `${TARGET_API_DOMAIN}/`,
        changeOrigin: true,
        pathRewrite: {
          "^/otc": "/otc" //需要rewrite重写的,
        }
      },
      "/web": {
        target: `${TARGET_API_DOMAIN}/`,
        changeOrigin: true,
        pathRewrite: {
          "^/web": "/web" //需要rewrite重写的,
        }
      },
      "/uc": {
        target: `${TARGET_API_DOMAIN}/`,
        changeOrigin: true,
        pathRewrite: {
          "^/uc": "/uc" //需要rewrite重写的,
        }
      },
      // 正版式
      "/im_addr": {
        target: TARGET_API_DOMAIN, // 接口域名,
        changeOrigin: true //是否跨域
      }
    },

    // Various Dev Server settings
    host: "localhost", // can be overwritten by process.env.HOST
    // host: "0.0.0.0", // can be overwritten by process.env.HOST
    port: 8080, // can be overwritten by process.env.PORT, if port is in use, a free one will be determined
    autoOpenBrowser: false,
    errorOverlay: true,
    notifyOnErrors: true,
    poll: false, // https://webpack.js.org/configuration/dev-server/#devserver-watchoptions-
    /**
     * Source Maps
     */

    // https://webpack.js.org/configuration/devtool/#development
    devtool: "cheap-module-eval-source-map",

    // If you have problems debugging vue-files in devtools,
    // set this to false - it *may* help
    // https://vue-loader.vuejs.org/en/options.html#cachebusting
    cacheBusting: true,

    cssSourceMap: true
  },

  build: {
    // Template for index.html
    testEnv: require("./test.env"),
    uatEnv: require("./uat.env"),
    prodEnv: require("./prod.env"),
    index: path.resolve(__dirname, "../dist/index.html"),

    // Paths
    assetsRoot: path.resolve(__dirname, "../dist"),
    assetsSubDirectory: "static",
    // assetsPublicPath: "./",
    assetsPublicPath: "/",
    /**
     * Source Maps
     */

    productionSourceMap: false, //部署到服务器不显示webpack：//文件夹及vue文件源码
    // https://webpack.js.org/configuration/devtool/#production
    devtool: "#source-map",

    // Gzip off by default as many popular static hosts such as
    // Surge or Netlify already gzip all static assets for you.
    // Before setting to `true`, make sure to:
    // npm install --save-dev compression-webpack-plugin
    productionGzip: false,
    productionGzipExtensions: ["js", "css"],

    // Run the build command with an extra argument to
    // View the bundle analyzer report after build finishes:
    // `npm run build --report`
    // Set to `true` or `false` to always turn it on or off
    bundleAnalyzerReport: process.env.npm_config_report
  }
};
