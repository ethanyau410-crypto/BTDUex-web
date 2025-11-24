<!-- 单文件上传组件 -->
<template>
  <div>
    <input type="file" id="file" hidden @change="fileChange" :accept="accept" />
    <img
      @click.stop="btnChange()"
      class="right-upload"
      src="@/assets/imgs/chart-up.png"
      alt=""
    />
  </div>
</template>

<script>
export default {
  model: {
    prop: "path",
    event: "onsuccess"
  },
  props: {
    uploadParams: {
      type: Object,
      default: () => {
        return {};
      }
    },
    orderData: {
      type: Object,
      default: () => {
        return {};
      }
    },
    label: { type: String, default: "上传" }, //按钮文字
    accept: { String, default: "image/jpeg,image/png,image/x-icon" }, //预选文件类型
    autoUpload: { type: Boolean, default: true }, //是否自动上传
    loadButton: { type: Boolean, default: true }, //手动上传时是否生成上传按钮
    path: String, //回显地址
    action: { type: String, default: "/ucenter/web/upload/img" }, //传入action可以调用不同接口适应不同文件类型上传
    upMode: { type: String, default: "url" } //上传控件模式url,head,variable
  },

  methods: {
    // 点击上传图片
    btnChange() {
      // 超过48不能聊天
      if (this.orderData && !this.orderData.canChat) {
        this.$message.error(this.$t("imchart.t23"));
        return;
      }

      var file = document.getElementById("file");
      file.click();
    },
    fileChange(e) {
      console.log("fileChange", e);
      try {
        const fu = this.getFile();
        if (fu == null) return;
        if (!this.beforeUpload(fu)) return;
        if (this.autoUpload) {
          this.submit(fu);
        } else {
          if (this.upMode == "url") return;
          //本地预览
          var reader = new FileReader();
          reader.readAsDataURL(fu);
          reader.onload = function(e) {
            var src = this.result;
            var str = '<img src="' + src + '">';
            var target =
              this.upMode == "head"
                ? ".el-upload--picture-card"
                : ".el-upload-dragger";
            var nim = document.querySelector(target);
            if (nim) {
              nim.innerHTML = "";
              nim.insertAdjacentHTML("beforeEnd", str);
            }
          };
        }
      } catch (error) {
        console.debug("choice file err:", error);
      }
    },
    beforeUpload(f) {
      console.log("beforeUpload", f);
      // const maxSzie = glob.Config.UploadSize;
      const maxSzie = 4; //单位 M
      if (f.size / 1024 / 1024 > maxSzie) {
        this.$message.error("上传文件大小不能超过" + maxSzie + "M.");
        return false;
      }
      // var types = glob.Config.UploadType;
      var types = ["image/png", "image/jpg", "image/jpeg"];
      for (let i = 0; i < types.length; i++) {
        if (types[i] === f.type) return true;
      }
      this.$message.error("上传文件格式不允许!");
      return false;
    },
    uploadClick(e) {
      console.log("uploadClick", e);
      this.submit();
    },
    submit(file) {
      console.log("submit", file);
      try {
        if (!file) file = this.getFile();
        if (file == null) return;
        var isUpload = true;
        this.$emit("onbefore", file);
        if (!isUpload) return;
        // const url = process.env.Store_API + this.action;
        let url = this.uploadParams.url;
        console.log("上传的url", url);

        var fd = new window.FormData();

        // 配置post请求的参数。参数名fileType，值为category（看后端的具体要求）
        // fd.append("fileType", "category");

        // fd.append("action", this.uploadParams.action);
        // fd.append("user_uid", this.uploadParams.user_uid);
        url =
          url +
          "?action=" +
          this.uploadParams.action +
          "&user_uid=" +
          this.uploadParams.user_uid;

        fd.append("file", file);
        var xhr = new XMLHttpRequest();

        console.log("222222222222222222222222url", url);
        xhr.open("POST", url, true);
        xhr.send(fd);
        xhr.onload = () => {
          if (xhr.status === 200) {
            var res = JSON.parse(xhr.responseText);
            console.log("res", res);
            if (res.fileNameMD5) {
              //   var imgurl = glob.StaticStoreHost+res.data;
              var imgurl = res.fileNameMD5;

              this.$emit("onsuccess", imgurl);
            } else {
              this.$message(res.message);
            }
          } else {
            console.log("上传失败");
          }
        };
      } catch (error) {
        console.debug("upload file err:", error);
      }
    },
    getFile() {
      var file = document.getElementById("file");
      if (file.files.length == 0) {
        this.$message("没有选择文件");
        return null;
      }
      return file.files[0];
    }
  }
};
</script>
<style scoped>
.right-upload {
  margin-left: 6px;
  margin-bottom: 4px;
  width: 48px;
  height: 48px;
  cursor: pointer;
}
</style>
