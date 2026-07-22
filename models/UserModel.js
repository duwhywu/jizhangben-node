const mongoose = require('mongoose');

const UserModelSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true, // 必须填写
    },
    password: {
        type: String,
        required: true, // 必须填写
    },
});

// 创建文档模型对象 可以设置文档的集合名称 类似实例部分
const UserModel = mongoose.model('user', UserModelSchema);

module.exports = UserModel;