/**
 * 将阿拉伯数字转换成大写
 *
 */
export const numToZh = (num) => {
  if (!/^\d*(\.\d*)?$/.test(num))
    return 'Number is wrong!';

  // 大写
  var AA = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  var BB = ['', '拾', '佰', '仟', '萬', '億', '点', ''];
  // eslint-disable-next-line one-var
  var a = ('' + num).replace(/(^0*)/g, '').split('.'), k = 0, re = '';
  for (var i = a[0].length - 1; i >= 0; i--) {
    switch (k) {
      case 0: re = BB[7] + re; break;
      case 4: if (!new RegExp('0{4}\\d{' + (a[0].length - i - 1) + '}$').test(a[0])) re = BB[4] + re; ;break;
      case 8: re = BB[5] + re; BB[7] = BB[5]; k = 0; break;
    }
    if (k % 4 === 2 && a[0].charAt(i + 2) !== 0 && a[0].charAt(i + 1) === 0) re = AA[0] + re;
    if (a[0].charAt(i) !== 0) re = AA[a[0].charAt(i)] + BB[k % 4] + re; k++;
  }

  if (a.length > 1) {
    re += BB[6];
    for (var j = 0; j < a[1].length; j++) re += AA[a[1].charAt(j)];
  }
  return re;
};

export const fillNum = (num) => {
  return (num < 10 ? '0' + num : num);
};
