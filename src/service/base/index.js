import { Message } from 'element-ui';
import axios from 'axios';
import { isType } from '@/lib/utils';
import store from '@/store';
axios.defaults.timeout = 30000;


class HttpClient {
  constructor(baseUrl = process.env.VUE_APP_BASE_API) {
    this.baseUrl = baseUrl + '/uc/';
  }

  interceptors(instance) {
    // 请求拦截
    instance.interceptors.request.use(
      (config) => config,
      (error) => Promise.reject(error.response)
    );

    // response拦截器
    instance.interceptors.response.use(
      (response) => {
        const { data } = response;
        const { code } = data;
        if (code === 4000) {
          // 登录状态过期
          // store.commit('user/setUserInfo', {});
        } else if (code === 2001) {
          // 触发全局弹窗显示，并传递数据
          store.dispatch('app/triggerGlobalDialog', data.data);
        }
        if (data && (code === 0 || code === 4000)) return data;


        if (!('ignoreError' in response.config.headers)) Message.warning(data.message || '响应失败!');
        return Promise.reject(response);
      },
      (error) => {
        const { response } = error;
        if (response && response.status && !('ignoreError' in response.config.headers)) Message.error(response.status);
        return Promise.reject(error);
      }
    );
  }

  getDefaultOptions() {
    const config = {
      baseURL: this.baseUrl,
      timeout: 10 * 1000, // 请求超时时间
      withCredentials: false,
      headers: {},
    };
    return config;
  }

  request(options) {
    const instance = axios.create();
    options = Object.assign(this.getDefaultOptions(), options);
    this.interceptors(instance, options.url);
    return instance(options);
  }
}

export const toFormatData = (params = {}) => {
  if (params instanceof FormData) return params;
  const formData = new FormData();
  if (isType(params, 'object'))
    for (const key in params) formData.append(key, params[key]);

  return formData;
};
export default new HttpClient();
