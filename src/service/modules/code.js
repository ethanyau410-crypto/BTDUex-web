import service from '../base';

export const sendMailCode = (params = {}) => {
  return service.request({
    url: '/code/send/email',
    method: 'post',
    data: params,
  });
};

export const sendPhoneCode = (params = {}) => {
  return service.request({
    url: '/code/send/phone',
    method: 'post',
    data: params,
  });
};
