// 导入 lowdb
const low = require('lowdb');
// 导入 JSON 文件
const FileSync = require('lowdb/adapters/FileSync');
const adapter = new FileSync(__dirname + '/db.json');
// 创建数据库 db对象
const db = low(adapter);

// 初始化数据
db.defaults({
    posts: [],
    users: []
}).write();

// // 写入数据
// db.get('posts').push({
//     title: 'Lowdb',
//     body: 'Lowdb 是一个基于 JSON 文件的数据库'
// }).write();
// db.get('posts').unshift({
//     title: 'Lowdb111',
//     body: 'Lowdb 是一个基于 JSON 1111'
// }).write();

// // 读取数据
// const posts = db.get('posts').value();
// console.log(posts);
// const post = db.get('posts').find({ title: 'Lowdb' }).value(); // 获取单条数据
// console.log(post);

// // 移除数据
// let res = db.get('posts').remove({ title: 'Lowdb111' }).write();
// console.log(res);

// // 更新元素
// let res = db.get('posts').update({ title: 'Lowdb' }, { body: 'Lowdb 是一个基于 JSON 文件的数据库' }).write();
// console.log(res);
