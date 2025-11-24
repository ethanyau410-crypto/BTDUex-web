import {
  Notification
} from 'element-ui';
let messageInstance = null;
const resetMessage = (options) => {
  if (options.duration !== 0 && !options.duration) {
    options.duration = 20000
  }
  if (messageInstance) {
    messageInstance.close()
  }
  messageInstance = Notification(options)
};
['error', 'success', 'info', 'warning'].forEach(type => {
  resetMessage[type] = options => {
    if (typeof options === 'string') {
      options = {
        message: options
      }
    }
    options.type = type
    return resetMessage(options)
  }
})
export const notify = resetMessage