import Server from '@/tool/server'
import i18n from '@/locales/index'

const financeStore = {
  namespaced: true,
  state: {
    // 币种列表数据
    coinList: [],
    // 类型列表数据 
    typeList: [],
    // 分类列表数据
    categoryList: [],
    // 数据加载状态
    coinListLoading: false,
    typeListLoading: false,
    categoryListLoading: false
  },

  mutations: {
    // 设置币种列表
    SET_COIN_LIST(state, coinList) {
      state.coinList = coinList;
    },
    // 设置类型列表
    SET_TYPE_LIST(state, typeList) {
      state.typeList = typeList;
    },
    // 设置分类列表
    SET_CATEGORY_LIST(state, categoryList) {
      state.categoryList = categoryList;
    },
    // 设置币种列表加载状态
    SET_COIN_LIST_LOADING(state, loading) {
      state.coinListLoading = loading;
    },
    // 设置类型列表加载状态
    SET_TYPE_LIST_LOADING(state, loading) {
      state.typeListLoading = loading;
    },
    // 设置分类列表加载状态
    SET_CATEGORY_LIST_LOADING(state, loading) {
      state.categoryListLoading = loading;
    }
  },

  actions: {
    // 获取币种列表
    async fetchCoinList({ commit }, type = 1) {
      // console.log('🚀 [Store Finance] 开始获取币种列表, type:', type);
      commit('SET_COIN_LIST_LOADING', true);
      try {
        const response = await Server.post('/ucenter/web/coin/allowed', { type });
        // console.log('📡 [Store Finance] 币种列表响应:', response);
        
        if (response.data.code === 0) {
          const coinList = response.data.data || [];
          // console.log('📋 [Store Finance] 原始币种数据:', coinList);
          
          // 与 finance.vue 保持一致：在数组开头添加"全部"选项
          const finalCoinList = [...coinList];
          finalCoinList.unshift({
            unit: i18n.t('finance.t28'),
            coinId: ""
          });
          
          commit('SET_COIN_LIST', finalCoinList);
          // console.log('✅ [Store Finance] 处理后的币种列表:', finalCoinList);
          
          return { success: true, data: finalCoinList };
        } else {
          // console.error('❌ [Store Finance] 获取币种列表失败:', response.data.message);
          return { success: false, error: response.data.message };
        }
      } catch (error) {
        // console.error('❌ [Store Finance] 获取币种列表异常:', error);
        return { success: false, error: error.message };
      } finally {
        commit('SET_COIN_LIST_LOADING', false);
      }
    },

    // 获取流水记录类型列表
    async fetchTypeList({ commit }, type = 1) {
      // console.log('🚀 [Store Finance] 开始获取类型列表, type:', type);
      commit('SET_TYPE_LIST_LOADING', true);
      try {
        // type: 1-钱包，2-法币，3-合约（与 finance.vue 保持一致）
        const sendParams = { type };
        // console.log('📤 [Store Finance] 类型列表请求参数:', sendParams);
        const response = await Server.get('/ucenter/web/bill/type', sendParams);
        if (response.data.code === 0) {
          const typeList = response.data.data || [];
          // 与 finance.vue 保持一致：在数组开头添加"全部"选项
          const finalTypeList = [...typeList];
          finalTypeList.unshift({
            key: "all",
            name: i18n.t('userasset.t26'),
            type: "-1"
          });
          
          commit('SET_TYPE_LIST', finalTypeList);
          // console.log('✅ [Store Finance] 处理后的类型列表:', finalTypeList);
          return { success: true, data: finalTypeList };
        } else {
          // console.error('获取类型列表失败:', response.data.message);
          return { success: false, error: response.data.message };
        }
      } catch (error) {
        // console.error('获取类型列表异常:', error);
        return { success: false, error: error.message };
      } finally {
        commit('SET_TYPE_LIST_LOADING', false);
      }
    },

    // 获取分类列表（如果需要的话）
    async fetchCategoryList({ commit }, params = {}) {
      commit('SET_CATEGORY_LIST_LOADING', true);
      try {
        // 这里可以根据实际需要调用相应的接口
        // const response = await axios.get('/api/category/list', params);
        // 暂时返回空数组
        const categoryList = [];
        commit('SET_CATEGORY_LIST', categoryList);
        return { success: true, data: categoryList };
      } catch (error) {
        // console.error('获取分类列表异常:', error);
        return { success: false, error: error.message };
      } finally {
        commit('SET_CATEGORY_LIST_LOADING', false);
      }
    },

    // 获取钱包账户财务记录列表（与 finance.vue 的 getDepositRecord 一致）
    async fetchWalletRecords({ commit }, params = {}) {
      try {
        // 构建请求参数（与 finance.vue 保持一致）
        const sendParams = {
          type: params.accountType === 4 ? 3 : params.accountType, // 合约账户时用3，其他用原值
          symbol: params.coinId || "", // 币种名称
          notesType: params.notesType === "-1" ? "" : params.notesType, // 记录类型
          pageSize: params.pageSize || 20,
          pageNo: params.pageNo || 1
        };
        
        const response = await Server.post('/ucenter/web/bill/record', sendParams);
        
        if (response.data.code === 0) {
          const resData = response.data.data || {};
          const records = {
            list: resData.content || [],
            totalPages: resData.totalPages || 0,
            totalElements: resData.totalElements || 0,
            isLast: resData.last || false
          };
          
          return { success: true, data: records };
        } else {
          return { success: false, error: response.data.message };
        }
      } catch (error) {
        return { success: false, error: error.message };
      }
    }
  },

  getters: {
    // 获取币种列表
    getCoinList: state => state.coinList,
    // 获取类型列表
    getTypeList: state => state.typeList,
    // 获取分类列表
    getCategoryList: state => state.categoryList,
    // 获取加载状态
    isCoinListLoading: state => state.coinListLoading,
    isTypeListLoading: state => state.typeListLoading,
    isCategoryListLoading: state => state.categoryListLoading
  }
};

export default financeStore;
