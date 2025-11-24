<<<<<<< HEAD
# BTDUex

> A Vue.js project

## Build Setup

```bash
# install dependencies
npm install

# 修改加解密源文件

# 1. 进入jsencrypt/lib/lib/jsbn/rsa.js。
# 2. 修改207行附近 RSAKey.prototype.decrypt 中 this.doPrivate(c) 为 this.doPublic(c)。

# RSAKey.prototype.decrypt = function (ctext) {
#     var c = parseBigInt(ctext, 16);
#     // 这里doPrivate修改为doPublic
#     // var m = this.doPrivate(c);
#     var m = this.doPublic(c);
#     if (m == null) {
#         return null;
#     }
#     return pkcs1unpad2(m, (this.n.bitLength() + 7) >> 3);
# };

# 3. 修改310行附近 pkcs1unpad2方法的三行代码注释。
# function pkcs1unpad2(d, n) {
#     var b = d.toByteArray();
#     var i = 0;
#     while (i < b.length && b[i] == 0) {
#         ++i;
#     }
#     // 这里将如下三行代码注释
#     // if (b.length - i != n - 1 || b[i] != 2) {
#     //     return null;
#     // }
#     ++i;
#     while (b[i] != 0) {
#         if (++i >= b.length) {
#             return null;
#         }
#     }




# serve with hot reload at localhost:8080
npm run dev

# build for production with minification
npm run build

# 生产环境/其他环境打包
# 3.修改static/js/others/rbchat-config-dev.js切换
# static/js/others/rbchat-config-prod.js



# build for production and view the bundle analyzer report
npm run build --report
```

For a detailed explanation on how things work, check out the [guide](http://vuejs-templates.github.io/webpack/) and [docs for vue-loader](http://vuejs.github.io/vue-loader).

 //测试
//    public final static String BASE_URL = "http://172.247.24.34:8899/";
    //预发布'
//     public final static String BASE_URL  = "http://api-uat.BTDUex.com/";
    //正式
    public final static String BASE_URL  = "https://api.BTDUex.com/";
=======
# BTDUex

> A Vue.js project

## Build Setup

```bash
# install dependencies
npm install

# 修改加解密源文件

# 1. 进入jsencrypt/lib/lib/jsbn/rsa.js。
# 2. 修改207行附近 RSAKey.prototype.decrypt 中 this.doPrivate(c) 为 this.doPublic(c)。

# RSAKey.prototype.decrypt = function (ctext) {
#     var c = parseBigInt(ctext, 16);
#     // 这里doPrivate修改为doPublic
#     // var m = this.doPrivate(c);
#     var m = this.doPublic(c);
#     if (m == null) {
#         return null;
#     }
#     return pkcs1unpad2(m, (this.n.bitLength() + 7) >> 3);
# };

# 3. 修改310行附近 pkcs1unpad2方法的三行代码注释。
# function pkcs1unpad2(d, n) {
#     var b = d.toByteArray();
#     var i = 0;
#     while (i < b.length && b[i] == 0) {
#         ++i;
#     }
#     // 这里将如下三行代码注释
#     // if (b.length - i != n - 1 || b[i] != 2) {
#     //     return null;
#     // }
#     ++i;
#     while (b[i] != 0) {
#         if (++i >= b.length) {
#             return null;
#         }
#     }




# serve with hot reload at localhost:8080
npm run dev

# build for production with minification
npm run build

# 生产环境/其他环境打包
# 3.修改static/js/others/rbchat-config-dev.js切换
# static/js/others/rbchat-config-prod.js



# build for production and view the bundle analyzer report
npm run build --report
```

For a detailed explanation on how things work, check out the [guide](http://vuejs-templates.github.io/webpack/) and [docs for vue-loader](http://vuejs.github.io/vue-loader).

 //测试
//    public final static String BASE_URL = "http://172.247.24.34:8899/";
    //预发布'
//     public final static String BASE_URL  = "http://api-uat.BTDUex.com/";
    //正式
    public final static String BASE_URL  = "https://api.BTDUex.com/";
>>>>>>> 53f5034 (first-commit)
