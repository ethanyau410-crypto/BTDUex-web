export * from './date';
export * from './dom';
export * from './number';
export * from './storage';
export * from './validator';
export * from './orderPolling';

export function isType(value, type) {
  return new RegExp(`\\[object ${type}\\]`, 'ig').test(Object.prototype.toString.call(value));
}

export const delPhonePlusChar = phone => String(phone).replace(/\+/g, '');
