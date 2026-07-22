const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true, // 必须填写
        // unique: true, //a 唯一值
    },
    author: {
        type: String,
        default: '未知作者',
    },
    style: {
        type: String,
        enum: ['历史', '政治'], // 限制只能是历史或政治,枚举值
    },
    price: Number,
});

// 创建文档模型对象 可以设置文档的集合名称 类似实例部分
const BookModel = mongoose.model('Book', BookSchema);

module.exports = BookModel;