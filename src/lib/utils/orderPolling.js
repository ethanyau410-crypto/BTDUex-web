/**
 * 订单状态轮询工具
 * @param {Object} options 配置选项
 * @param {string} options.orderNo 订单号
 * @param {Function} options.server 服务器请求方法（$Server）
 * @param {Function} options.onSuccess 成功回调函数
 * @param {Function} options.onFailure 失败回调函数
 * @param {Function} options.onTimeout 超时回调函数
 * @param {number} options.interval 轮询间隔（毫秒），默认1000
 * @param {number} options.maxCount 最大轮询次数，默认30
 * @param {string} options.apiPath 接口路径，默认 '/uswap/api/contractOrderMsg'
 * @returns {Object} 返回轮询控制器对象，包含 stop 方法
 */
export function createOrderPolling(options) {
  const {
    orderNo,
    server,
    onSuccess,
    onFailure,
    onTimeout,
    interval = 1000,
    maxCount = 30,
    apiPath = '/uswap/api/contractOrderMsg'
  } = options;

  if (!orderNo) {
    return null;
  }

  if (!server) {
    return null;
  }

  let pollingTimer = null;
  let pollingCount = 0;
  let isStopped = false;

  // 停止轮询
  const stop = () => {
    if (pollingTimer) {
      clearInterval(pollingTimer);
      pollingTimer = null;
    }
    isStopped = true;
    pollingCount = 0;
  };

  // 检查订单状态
  const checkOrderStatus = async () => {
    // 如果已停止，直接返回
    if (isStopped) {
      return;
    }

    // 检查是否超过最大轮询次数
    pollingCount++;
    if (pollingCount > maxCount) {
      stop();
      if (onTimeout) {
        onTimeout();
      }
      return;
    }

    try {
      const res = await server.get(apiPath, {
        orderNo: orderNo
      });

      // 如果已停止，直接返回
      if (isStopped) {
        return;
      }

      if (res.data.code == 200) {
        const status = res.data.data;

        // 成功：返回 true
        if (status === true) {
          stop();
          if (onSuccess) {
            onSuccess();
          }
        }
        // 失败：返回 false
        else if (status === false) {
          stop();
          if (onFailure) {
          }
        }
        // 中间态：返回 null，继续轮询
        // else if (status === null) {
        //   // 继续轮询，不做任何处理
        // }
      } else {
        // 接口返回错误，停止轮询
        stop();
        if (onFailure) {
          onFailure(res.data.message);
        }
      }
    } catch (err) {
      // 接口抛错，订单失败
      if (isStopped) {
        return;
      }
      stop();
      if (onFailure) {
      }
    }
  };

  // 开始轮询
  pollingTimer = setInterval(() => {
    checkOrderStatus();
  }, interval);

  // 返回控制器对象
  return {
    stop,
    // 获取当前轮询次数
    getCount: () => pollingCount,
    // 检查是否已停止
    isStopped: () => isStopped
  };
}

