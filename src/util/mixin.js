import {
  mapState,
  state
} from 'vuex'
const mixin = {
  computed: {
    ...mapState({
      DataCode: state => state.app.DataCode,
    })
  },
  methods: {
    getPrice(DataCodes, check) {
      let returnObj;
      if (DataCodes != "" && DataCodes != undefined) {
        Object.keys(DataCodes).map(item => {
          if (check) {
            if (item.indexOf(check) != -1) { //如果检索的字符串值没有出现，则该方法返回 -1，反之，不等于-1,检索的字符串值出现
              returnObj = DataCodes[item]
            }
          } else {
            if (item.indexOf(this.DataCode.Code) != -1) {
              returnObj = DataCodes[item]
            }
          }

        })
        return returnObj;
      }
    },




    // getBase64Image(file) {
    //   return new Promise((resolve, reject) => {
    //     var reader = new FileReader();
    //     reader.readAsDataURL(file);
    //     reader.onload = function (ev) {
    //       let dataURL = ev.target.result;
    //       resolve(dataURL);
    //     }
    //   })
    // }

    getBase64Image(file) {
      return new Promise((resolve, reject) => {
        var reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
          console.log('file 转 base64结果：' + reader.result)
          this.iconBase64 = reader.result
          resolve(this.iconBase64);
        }

      })
    }
  }
}

export {
  mixin
}
