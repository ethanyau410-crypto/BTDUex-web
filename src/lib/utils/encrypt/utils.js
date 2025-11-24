//import Vue from 'vue'
import CryptoJS from 'crypto-js'
// import JSEncrypt from "./jsencrypt.min.js";
import { JSEncrypt } from 'jsencrypt'
export default {
	//AES-加密
	// ECB模式--------------
	// encrypt(word, keyStr) {
	// 	keyStr = keyStr ? keyStr : 'abcdefgabcdefg12';
	// 	var key = CryptoJS.enc.Utf8.parse(keyStr); //Latin1 w8m31+Yy/Nw6thPsMpO5fg==
	// 	var srcs = CryptoJS.enc.Utf8.parse(word);


	// 	var encrypted = CryptoJS.AES.encrypt(srcs, key, {
	// 		mode: CryptoJS.mode.ECB,
	// 		padding: CryptoJS.pad.Pkcs7,

	// 	});
	// 	return encrypted.toString();
	// },
	// //解密
	// decrypt(word, keyStr) {
	// 	keyStr = keyStr ? keyStr : 'abcdefgabcdefg12';
	// 	var key = CryptoJS.enc.Utf8.parse(keyStr); //Latin1 w8m31+Yy/Nw6thPsMpO5fg==
	// 	var decrypt = CryptoJS.AES.decrypt(word, key, {
	// 		mode: CryptoJS.mode.ECB,
	// 		padding: CryptoJS.pad.Pkcs7
	// 	});
	// 	return CryptoJS.enc.Utf8.stringify(decrypt).toString();
	// },
	// ECB模式----END----------

	// ECB模式----START----------
	// 加密
	encrypt(word, keyStr, ivStr) {
		keyStr = keyStr ? keyStr : "absoietlj32fai12";
		ivStr = ivStr ? ivStr : keyStr.slice(16);
		let key = CryptoJS.enc.Utf8.parse(keyStr);
		let iv = CryptoJS.enc.Utf8.parse(ivStr);
		let srcs = CryptoJS.enc.Utf8.parse(word);

		let encrypted = CryptoJS.AES.encrypt(srcs, key, {
			iv,
			mode: CryptoJS.mode.CBC,
			// padding: CryptoJS.pad.ZeroPadding
			// padding: CryptoJS.pad.PKCS7Padding
			padding: CryptoJS.pad.Pkcs7
		});
		return encrypted.toString();
	},
	// 解密
	decrypt(word, keyStr, ivStr) {
		keyStr = keyStr ? keyStr : "absoietlj32fai12";
		ivStr = ivStr ? ivStr : keyStr.slice(16);
		var key = CryptoJS.enc.Utf8.parse(keyStr);
		let iv = CryptoJS.enc.Utf8.parse(ivStr);


		var decrypt = CryptoJS.AES.decrypt(word, key, {
			iv,
			mode: CryptoJS.mode.CBC,
			// padding: CryptoJS.pad.ZeroPadding
			padding: CryptoJS.pad.Pkcs7
		});


		// var parseBase =CryptoJS.enc.Base64.parse(decrypt)
		return decrypt.toString(CryptoJS.enc.Utf8);
	},
	// ECB模式----END----------






	//rsa加密
	JSEncryptCommon(publicKey, data) {

		//new一个对象
		let encrypt = new JSEncrypt();
		//设置公钥publicKey

		var defaultPublicKey = publicKey;
		encrypt.setPublicKey(defaultPublicKey);
		//password是要加密的数据,此处不用注意+号,因为rsa自己本身已经base64转码了,不存在+,全部是二进制数据

		let result = encrypt.encrypt(data.toString());


		return result;
	},
	//rsa解密
	JSDecryptCommon(publicKey) {
		let decrypt = new JSEncrypt() //创建解密对象实例
		//后台私钥加密,前端公钥解密
	

		//公钥
		var priKey =
			`-----BEGIN PRIVATE KEY----- MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAsw1bsvnEhwnY8ld8jjxIWVqo15CVFJslpkLXeQj07IaRUY6Fl9kK1QOH1Lof25hrUl24wIVUCyWP94huuREjpHs/mSSK/zOSvqd72NTewrcijwPofN57h2eg+ahkvWocN1WpkhTjwlOQNDrzoPDqTCpWaSKxDiQ/go/qfQ7BjzlSYvQgb5OREBDt5p1BJN4PwshAp+kovKHWATzJvPnq/WTPu2osxSO0F5NKyuQW0W5tr+vnfEmcsMdjWYUzn9VbZnUA2pEcrOHFzLkj8bt/CN2JTIBTnf/pTOAGQmjpamOthML5MZrXGrxXoH1uBCekywbdeXp0YR/zTxisJa6TmQIDAQAB -----END PRIVATE KEY-----`




		decrypt.setPrivateKey(priKey)
		var uncrypted = decrypt.decrypt(publicKey) //解密之前拿公钥加密的内容
		return uncrypted
	}
}
