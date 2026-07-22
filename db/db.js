const mongoose = require('mongoose');

// success 连接成功后的回调
// error 连接失败后的回调
// close 连接断开后的回调
module.exports = function (success, error) {
    if (typeof error !== 'function') {
        error = () => {
            console.log('数据库连接失败');
        };
    }
    mongoose.set('strictQuery', true);
    mongoose.connect('mongodb://127.0.0.1:27017/bilibili');

    mongoose.connection.once('open', () => {
        success();
    });
    mongoose.connection.on('error', (err) => {
        error(err);
    });
    mongoose.connection.on('close', () => {
        console.log('数据库连接断开');
    });
};
