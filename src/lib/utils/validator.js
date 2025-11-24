export const emailValidate = addr => /^[A-Za-z0-9-._]+@[A-Za-z0-9-]+(.[A-Za-z0-9]+)*(.[A-Za-z]{2,6})$/.test(addr);
export const phoneValidate = phone => /^\d+$/.test(phone)
;
