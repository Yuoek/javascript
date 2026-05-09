
'use strict'; // 严格模式

// ===================== 1. 变量声明 & 常量 & 作用域 =====================
var a = 1;         // 函数级变量
let b = 2;         // 块级变量
const PI = 3.1415; // 常量

// 多变量声明
let x = 10, y = 20, z;

// ===================== 2. 基础数据类型 =====================
let num = 123;                // 数字
let str = "字符串";           // 字符串
let bool = true;              // 布尔
let n = null;                 // 空
let und = undefined;          // 未定义
let sym = Symbol("foo");      // 符号
let bigInt = 123n;            // 大整数

// ===================== 3. 运算符大全 =====================
// 算术
console.log(10 + 3, 10 - 3, 10 * 3, 10 / 3, 10 % 3, 10 ** 2);
// 自增自减
let i = 5; i++; ++i;
// 赋值
let m = 1; m += 2;
// 比较
console.log(10 == "10", 10 === "10", 10 != 5, 10 > 5);
// 逻辑
console.log(true && false, true || false, !true);
// 短路运算
let s1 = null || "默认值";
let s2 = "值" && "通过";
// 空值合并 ??
let nv = undefined ?? "兜底";
// 可选链 ?.
let obj = { name: "JS" };
console.log(obj?.name?.length);
// 位运算
console.log(3 & 1, 3 | 1, 3 ^ 1, ~3, 3 << 1, 3 >> 1);
// 三元运算符
let res = a > b ? "a大" : "b大";

// ===================== 4. 字符串语法 & 模板字符串 =====================
let sSingle = '单引号';
let sDouble = "双引号";
let sTemp = `模板字符串：a=${a}，b=${b}`;
console.log(sTemp);

// ===================== 5. 数组 & 数组高阶方法 =====================
let arr = [1, 2, 3, 4];
arr.push(5);
arr.pop();
arr.shift();
arr.unshift(0);

// 数组解构
let [n1, n2, ...restArr] = arr;
// 数组高阶
arr.map(item => item * 2);
arr.filter(item => item > 2);
arr.reduce((sum, val) => sum + val, 0);
arr.forEach(item => {});

// ===================== 6. 对象 & 对象解构 =====================
let person = {
  name: "张三",
  age: 18,
  say: function() { console.log("对象方法"); }
};
let { name, age } = person;

// 对象字面量简写
let uname = "李四";
let user = { uname, age: 20 };

// ===================== 7. 流程控制 if / else / switch =====================
let score = 75;
if (score >= 90) {
  console.log("优秀");
} else if (score >= 60) {
  console.log("及格");
} else {
  console.log("不及格");
}

let color = 2;
switch(color) {
  case 1: console.log("红"); break;
  case 2: console.log("绿"); break;
  default: console.log("其他");
}

// ===================== 8. 循环 for / while / do-while / for...in / for...of =====================
// for
for(let k = 0; k < 3; k++) {
  if(k === 1) continue;
  if(k === 2) break;
  console.log("for循环", k);
}

// while
let cnt = 0;
while(cnt < 2) { cnt++; }

// do while
let d = 0;
do { d++; } while(d < 2);

// 遍历对象属性
for(let key in person) {
  console.log("属性：", key);
}
// 遍历可迭代对象
for(let item of arr) {
  console.log("forof：", item);
}

// ===================== 9. 函数全部语法 =====================
// 普通函数
function add(a, b = 0) { // 默认参数
  return a + b;
}

// 剩余参数
function sum(...nums) {
  return nums.reduce((p, c) => p + c, 0);
}

// 匿名函数
const fn = function() {};

// 箭头函数
const arrowFn = (x, y) => x + y;
const arrowObj = () => ({ id: 1 });

// 立即执行函数 IIFE
(function(){
  console.log("IIFE 立即执行");
})();

// 递归函数
function fib(n) {
  return n <= 2 ? 1 : fib(n-1) + fib(n-2);
}

// ===================== 10. 作用域 & 闭包 =====================
function outer() {
  let num = 0;
  return function inner() {
    num++;
    return num;
  }
}
let count = outer();

// ===================== 11. 原型 & 原型链 =====================
function Animal(type) {
  this.type = type;
}
Animal.prototype.eat = function() {
  console.log(this.type + "吃东西");
};
let dog = new Animal("犬类");
dog.eat();

// ===================== 12. ES6 类 & 继承 & 静态 & 私有属性 =====================
class People {
  // 私有属性
  #height = 175;
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  // 普通方法
  show() {
    console.log(this.name, this.age);
  }
  // 静态方法
  static hello() {
    console.log("静态方法");
  }
}

// 类继承
class Student extends People {
  constructor(name, age, sid) {
    super(name, age);
    this.sid = sid;
  }
  study() {
    console.log("学习");
  }
}
let stu = new Student("小明", 18, "2026001");
stu.show();
People.hello();

// ===================== 13. Set / Map 集合 =====================
let set = new Set([1,2,2,3]);
let map = new Map();
map.set("name", "JS");
map.get("name");

// ===================== 14. 迭代器 & 生成器 =====================
function* gen() {
  yield 1;
  yield 2;
  yield 3;
}
let g = gen();
for(let v of g) console.log("生成器", v);

// ===================== 15. 异常处理 try-catch-finally-throw =====================
try {
  throw new Error("手动抛出异常");
} catch (err) {
  console.log("捕获异常：", err.message);
} finally {
  console.log("finally 执行");
}

// ===================== 16. Promise & async / await 异步 =====================
function asyncTask() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Promise 完成"), 100);
  });
}

(async function(){
  let res = await asyncTask();
  console.log("async await：", res);
})();

// ===================== 17. 正则表达式 =====================
let reg = /^\d+$/;
console.log(reg.test("123"));

// ===================== 18. 定时器 =====================
// setTimeout(()=>{}, 1000);
// setInterval(()=>{}, 1000);

// ===================== 19. 展开语法 =====================
let a1 = [1,2], a2 = [...a1,3,4];
let o1 = {a:1}, o2 = {...o1, b:2};

// ===================== 20. 模块语法（浏览器/Node 通用写法示意）=====================
// export const msg = "导出";
// import { msg } from './xxx.js';

console.log("========== JavaScript 全语法示例运行完毕 ==========");
