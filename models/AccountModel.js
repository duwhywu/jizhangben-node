const mongoose = require('mongoose');

const AccountSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true, // 必须填写
    },
    time: {
        type: Date,
        default: Date.now,
    },
    type: {
        type: Number,
        default: -1,
        enum: [-1, 1], // -1 表示支出 1 表示收入
    },
    amount: {
        type: Number,
        default: 0,
    },
    remark: {
        type: String,
        default: '',
    }
});

// 创建文档模型对象 可以设置文档的集合名称 类似实例部分
const AccountModel = mongoose.model('account', AccountSchema);

module.exports = AccountModel;