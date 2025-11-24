//获取浏览器唯一标识
import FingerprintJS from '@fingerprintjs/fingerprintjs'

const appStore = {
  namespaced: true,
  state: {
    // 下载地址
    downloadUrl: {
      BTDUex: "", //apk
      google: "", //googleplay
      jcw: "", //tf
      usstore: "", //app store
      qy: "", //企业签
    },
    uaData: null,
    language: 'en-gb',
    source: 1,
    deviceWidth: 1400,
    theme: localStorage.getItem('theme') || 'dark', // 'dark' 或 'default'
    // 全局弹窗状态
    globalDialog: {
      show: false,
      competitionData: {
        rank: null,
        profit: null,
        reward: null,
        whatsapp: null
      }
    },

    // 更新图表
    updateChart: 1,

    // 理财账户显示控制
    financeAccountControl: {
      isVisible: JSON.parse(localStorage.getItem('financeAccountVisible') || 'false'), // 是否显示理财账户，默认显示
      isLoading: false, // 接口请求状态
      lastUpdated: null // 最后更新时间
    },

  },

  mutations: {
    setDownloadUrl(state, { type, url }) {
      state.downloadUrl[type] = url;
    },
    setUadata(state, data) {
      state.uaData = data
    },
    SET_LANGUAGE(state, language) {
      console.log('触发更改语言', language)
      state.language = language;
    },
    SET_GT_SOURCE(state, source) {
      console.log('触发更改source', source)
      state.source = source;
    },
    SET_DEVICE_WIDTH(state, deviceWidth) {
      state.deviceWidth = deviceWidth
    },
    // 全局弹窗相关mutations
    setGlobalDialogShow(state, show) {
      console.log(show, 'show');
      state.globalDialog.show = show
    },
    // 设置比赛数据
    setGlobalDialogData(state, data) {
      state.globalDialog.competitionData = data
    },
    SET_UPDATE_CHART(state, updateChart) {
      state.updateChart = updateChart;
    },
    SET_THEME(state, theme) {
      state.theme = theme;
    },

    // 理财账户控制相关mutations
    SET_FINANCE_ACCOUNT_VISIBLE(state, isVisible) {
      state.financeAccountControl.isVisible = isVisible;
      state.financeAccountControl.lastUpdated = new Date().toISOString();
      // 保存到localStorage以便下次访问时记住状态
      localStorage.setItem('financeAccountVisible', JSON.stringify(isVisible));
    },

    SET_FINANCE_ACCOUNT_LOADING(state, isLoading) {
      state.financeAccountControl.isLoading = isLoading;
    },

    SET_FINANCE_ACCOUNT_CONTROL(state, controlData) {
      state.financeAccountControl = {
        ...state.financeAccountControl,
        ...controlData,
        lastUpdated: new Date().toISOString()
      };
      // 保存显示状态到localStorage
      if (controlData.isVisible !== undefined) {
        localStorage.setItem('financeAccountVisible', JSON.stringify(controlData.isVisible));
      }
    }
  },
  actions: {
    async getUadata({ commit }) {
      const fpPromise = await FingerprintJS.load();
      const result = await fpPromise.get();
      commit("setUadata", result.visitorId);
      return Promise.resolve(result.visitorId)
    },
    setLanguage({ commit }, language) {
      commit('SET_LANGUAGE', language);
    },
    setWidth({ commit }, deviceWidth) {
      commit('SET_DEVICE_WIDTH', deviceWidth)
    },
    setSource({ commit }, source) {
      commit('SET_GT_SOURCE', source);
    },
    // 触发全局弹窗（由HTTP拦截器调用）
    triggerGlobalDialog({ commit }, data = null) {
      if (data) {
        commit('setGlobalDialogData', data)
      }
      commit('setGlobalDialogShow', true)
    },
    getDownloadUrl(context, type) {
      return new Promise((resolve, reject) => {
        $Server
          .get(`/ucenter/web/version/last`)
          .then(res => {
            context.commit("setDownloadUrl", {
              type,
              url: res.data.data[type].downloadUrl
            });
          })
          .catch(err => {
            reject(err);
          });
      });
    },
    setUpdateChart({ commit }, digits) {
      commit('SET_UPDATE_CHART', digits)
    },
    setTheme({ commit }, theme) {
      commit('SET_THEME', theme);
      // 保存到localStorage
      localStorage.setItem('theme', theme);
      // 同时更新body的class
      document.getElementsByTagName("body")[0].className = `theme-${theme}`;
      // 更新favicon
      if (typeof window.updateFavicon === 'function') {
        window.updateFavicon();
      }
    },

    // 理财账户控制相关actions
    // 设置理财账户显示状态
    setFinanceAccountVisible({ commit }, isVisible) {
      commit('SET_FINANCE_ACCOUNT_VISIBLE', isVisible);
    },

    // 获取理财账户显示控制配置
    async getFinanceAccountControl({ commit }) {
      commit('SET_FINANCE_ACCOUNT_LOADING', true);

      try {
        const response = await $Server.post('/ucenter/v3/index');
        // 接口直接在data字段返回boolean值

        const isVisible = response.data.data.aic === 0;

        // 将接口返回的数据映射到store结构
        const mappedData = {
          isVisible: isVisible || false,
        };

        commit('SET_FINANCE_ACCOUNT_CONTROL', mappedData);
        return Promise.resolve(mappedData);

      } catch (error) {
        console.error('获取理财账户控制配置失败:', error);
        // 发生错误时保持当前状态不变
        return Promise.reject(error);
      } finally {
        commit('SET_FINANCE_ACCOUNT_LOADING', false);
      }
    },

    // 更新理财账户显示控制配置（预留接口调用）
    async updateFinanceAccountControl({ commit }, controlData) {
      commit('SET_FINANCE_ACCOUNT_LOADING', true);

      try {
        // TODO: 替换为实际的接口调用
        // const response = await $Server.post('/api/finance/account/control', controlData);
        // const updatedData = response.data.data;

        // 临时模拟接口响应
        const updatedData = {
          ...controlData,
          // 服务端可能返回的额外信息
          // updateTime: new Date().toISOString(),
          // operatorId: 'current_user_id'
        };

        commit('SET_FINANCE_ACCOUNT_CONTROL', updatedData);
        return Promise.resolve(updatedData);

      } catch (error) {
        console.error('更新理财账户控制配置失败:', error);
        return Promise.reject(error);
      } finally {
        commit('SET_FINANCE_ACCOUNT_LOADING', false);
      }
    },
  }
};

export default appStore;
