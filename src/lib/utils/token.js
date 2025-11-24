import { cookieExpires } from '@/config';
import { getCookie, setCookie } from './storage';

const TOKEN_KEY = '__user__token__key__';

export const setToken = (token) => {
  setCookie(TOKEN_KEY, token, { expires: cookieExpires || 1 });
};

export const getToken = () => {
  const token = getCookie(TOKEN_KEY);
  if (token) return token;
  else return false;
};
