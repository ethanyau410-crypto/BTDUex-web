import base64 from 'js-base64';
import md5 from 'js-md5';
import { reject } from 'lodash';
import { set } from 'store';
import { resolve } from 'tinymce';

//通过 JSON.stringify() 把 JavaScript 对象转换为字符串。
let obj= {name:"lll",age:"15"};
let strFy = JSON.stringify(obj);
console.log(strFy); //{"name":"lll","age":"15"}



//判断是否为数组
var a = [1,2,3,4,5];
var b = {
    c:'li',
    d:'zhi'
}
console.log(toString.call(a))  //[object Array]
console.log(toString.call(b)) //[object Object]
console.log(a instanceof Array) //true
console.log(b instanceof Object) //true



//通过 call()，您能够使用属于另一个对象的方法。
var person = {
    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
}
var person1 = {
    firstName:"Bill",
    lastName: "Gates",
}
var person2 = {
    firstName:"Steve",
    lastName: "Jobs",
}
console.log(person.fullName.call(person1)) //Bill Gates



//闭包
function bb(){
   var b=20
   function cc(){
       b=3*b
       return b
   }
   return cc
}
var dd=bb()  //注意：不能直接调用bb()，  函数在外面调用，能访问的a变量,   函数运行在定义他们的作用域中  bar定义在foo中，就能访问foo定义的所有变量
console.log('2222:',dd())
console.log('2222:',dd())
console.log('2222:',dd())


//Array of 
let arr = (1,2,31)
console.log(arr instanceof Array)  //判断是否为数组 结果为 false
console.log(arr)
console.log(Array.of(1,2,31))

let arrs=[1, 5, 10, 15].findIndex(function(value, index, arr) {
    return value > 9;
})
console.log()


//数组转对象
const points = [
    [4,5],
    [10,1],
    [0,40]
];
let ab = points.map(([x,y])=>{
    return {x,y}
})
console.log(ab);


//箭头函数
const db2=(num)=>{
      return num *2;
  }
const db3 =num=> num * 2;
console.log(db2(2));
console.log(db3(4));


//base64加密
var base=new Base64();
var str=base.encode('admin:admin');
console.log(str);


//解密用：
str=b.decode(str);
console.log(str);



var a = 0.1;
var b = 0.2;
if(a+b == 0.3){
  console.log("true")   // 精确度问题是true
}else{
  console.log("false")
  console.log('cuowu');
  
}


console.log([...'helloKetty',...'word'] ) 


let p=new Promise(function(resolve,project){
    setTimeout(function(){
      console.log('A');
      resolve()
    },600)
});
p.then(function(){
    setTimeout(() => {
        console.log('B');
    }, 500);
});
p.then(()=>{
    setTimeout(() => {
        console.log('C');
    }, 300);
});

setTimeout(()=>{
    console.log('1');
},600)


/**
 * Promise类实现原理
 * 构造函数传入一个function，有两个参数，resolve：成功回调; reject：失败回调
 * state: 状态存储 [PENDING-进行中 RESOLVED-成功 REJECTED-失败]
 * doneList: 成功处理函数列表
 * failList: 失败处理函数列表
 * done: 注册成功处理函数
 * fail: 注册失败处理函数
 * then: 同时注册成功和失败处理函数
 * always: 一个处理函数注册到成功和失败
 * resolve: 更新state为：RESOLVED，并且执行成功处理队列
 * reject: 更新state为：REJECTED，并且执行失败处理队列
**/

class PromiseNew {
    constructor(fn) {
      this.state = 'PENDING'
      this.doneList = [];
      this.failList = [];
      fn(this.resolve.bind(this), this.reject.bind(this));
    }
  
    // 注册成功处理函数
    done(handle) {
      if (typeof handle === 'function') {
        this.doneList.push(handle);
      } else {·
        throw new Error('缺少回调函数');
      }
      return this;
    }
  
    // 注册失败处理函数
    fail(handle) {
      if (typeof handle === 'function') {
        this.failList.push(handle);
      } else {
        throw new Error('缺少回调函数');
      }
      return this;
    }
  
    // 同时注册成功和失败处理函数
    then(success, fail) {
      this.done(success || function () { }).fail(fail || function () { });
      return this;
    }
  
    // 一个处理函数注册到成功和失败
    always(handle) {
      this.done(handle || function () { }).fail(handle || function () { });
      return this;
    }
  
    // 更新state为：RESOLVED，并且执行成功处理队列
    resolve() {
      this.state = 'RESOLVED';
      let args = Array.prototype.slice.call(arguments);
      setTimeout(function () {
        this.doneList.forEach((item, key, arr) => {
          item.apply(null, args);
          arr.shift();
        });
      }.bind(this), 200);
    }
  
    // 更新state为：REJECTED，并且执行失败处理队列
    reject() {
      this.state = 'REJECTED';
      let args = Array.prototype.slice.call(arguments);
      setTimeout(function () {
        this.failList.forEach((item, key, arr) => {
          item.apply(null, args);
          arr.shift();
        });
      }.bind(this), 200);
    }
  }

  // 下面一波骚操作
  new PromiseNew((resolve, reject) => {
    resolve('hello world');
    // reject('you are err');
  }).done((res) => {
    console.log(res);
  }).fail((res) => {
    console.log(res);
  })


  new Promise(resolve => {
    setTimeout(() => {
      resolve('hello')
    }, 200)
  }).then(val => {
    console.log(val) //  参数val = 'hello'
    return new Promise(resolve => {
      setTimeout(() => {
        resolve('world')
      }, 200)
    })
  }).then(val => {
    console.log(val) // 参数val = 'world'
  })

  

//在数组中查找出符合条件的第一个元素，未匹配出符合条件的元素时，返回-1
//匹配出符合条件的情况并返回查找出的元素在数组中的索引位置，
let arr1 = [-20, -80,-50,-105,28,-26,-10];
let item=arr1.findIndex(function (e) {
  if (e > 20) {    
    return true
  }
})
console.log(item);


//剪头函数写法 
let arr2 = [-20, -50,-105,-28,-26,10];
let items = arr2.findIndex(item=>item>20)
console.log(items);


//splice方法从数组中添加/删除项目，然后返回被删除的项目也可删除从 index 处开始的零个或多个元素，并且用参数列表中声明的一个或多个值来替换那些被删除的元素。
//如果从数组 中删除了元素，则返回的是含有被删除的元素的数组
//我们将创建一个新数组，并向其添加一个元素：
var arr3 = [-20, -80,-50,-105,28,-26,-10];
arr3.splice(2,0,"William")
console.log(arr3);  //打印出：[ -20, -80, 'William', -50, -105, 28, -26, -10 ]


//删除位于index 2 的元素，并添加一个新元素来替代被删除的元素： 
var arr3 = [-20, -80,-50,-105,28,-26,-10];
arr3.splice(2,1,"HelloWord")
console.log(arr3); ////打印出：[ -20, -80, 'HelloWord', -105, 28, -26, -10 ]


//删除从index 2 开始的三个元素，并添加一个新元素 ("William") 来替代被删除的元素：
var arr3 = [-20, -80,-50,-105,28];
arr3.splice(2,3,"William")
console.log(arr3); ///打印出：[ -20, -80, 'William' ]


//Set去重
let arr = [-20, -20,-50,-50,-28,-105,-28,-26,10];
const arr4 = new Set(arr);2

console.log(arr4);
console.log(...arr4);


//Set封装成一个方法去重
let arrs = [-20, -20,-50,-50,-28,-105,-28,-26,10];
function setQc(arr){
    return Array.from(new Set(arr))
}
console.log(...setQc(arrs));



//object.assign数组对象源合并
const source1 = {
    a: 123,
    b: 123,
}
const target1 = {
    a: 456,
    b: 456
}
const result = Object.assign(target1, source1);
console.log(result);//如果key相同，则返回后面的数组对象  a:123  b:123  
