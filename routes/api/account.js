var express = require('express');
var router = express.Router();
const moment = require('moment');
// 导入 AccountModel
const AccountModel = require('../../models/AccountModel');

// 中间件
let checkTokenMiddleware = require('../../middleware/checkTokenMiddleware');

// 记账本列表
router.get('/accounts', checkTokenMiddleware, async function (req, res, next) {
    try {
        console.log(req.user, 'req.user xxxxxxxxx')
        // 读取集合信息
        const data = await AccountModel.find().sort({ time: -1 })
        res.json({
            code: '200',
            msg: '查询成功',
            data: data,
        });
    } catch (err) {
        console.log(err);
        // res.status(500).send('查询失败');
        res.json({
            code: '500',
            msg: '查询失败',
            data: null,
        });
    }
});

// 添加记录
router.get('/accounts/create', checkTokenMiddleware, function (req, res, next) {
    res.render('list', { title: 'Express' });

});

// 新增记录
router.post('/accounts', checkTokenMiddleware, async function (req, res, next) {
    try {
        console.log('req.body:', req.body); // 调试用，查看接收到的数据
        // 保存到数据库
        const data = await AccountModel.create({
            ...req.body,
            time: moment(req.body.time).toDate(),
            type: Number(req.body.type),
            amount: Number(req.body.amount),
        });
        console.log(data, '新增成功');
        res.json({
            code: '200',
            msg: '新增成功',
            data: data,
        });
        // res.render('success', { msg: '操作成功', url: '/accounts', url2: '/accounts/create' });
    } catch (err) {
        console.log(err, req.body, '新增失败');
        res.json({
            code: '500',
            msg: '新增失败',
            data: null,
        });
    }
});

// 删除功能
router.delete('/accounts/:id', checkTokenMiddleware, async function (req, res, next) {
    // // 从 db.json 中获取记录
    // db.get('accounts').remove({ id: req.params.id }).write();
    try {
        // 从数据库中删除记录
        const deleteData = await AccountModel.findByIdAndDelete(req.params.id);
        // console.log(deleteData, '删除成功');
        res.json({
            code: '200',
            msg: '删除成功',
            data: null,
        });
    } catch (err) {
        console.log(err);
        res.json({
            code: '500',
            msg: '删除失败',
            data: null,
        });
    }
});

// 获取单个账单信息
router.get('/accounts/:id', checkTokenMiddleware, async function (req, res, next) {
    try {
        const data = await AccountModel.findById(req.params.id);
        res.json({
            code: '200',
            msg: '查询成功',
            data: data,
        });
    } catch (err) {
        console.log(err);
        res.json({
            code: '500',
            msg: '查询失败',
            data: null,
        });
    }
});

// 更新功能 （部分更新）
router.patch('/accounts/:id', checkTokenMiddleware, async function (req, res, next) {
    try {
        const updateData = await AccountModel.findOneAndUpdate({ _id: req.params.id }, req.body, { new: true });//  { new: true } 返回更新后的文档
        res.json({
            code: '200',
            msg: '更新成功',
            data: updateData,
        });
    } catch (err) {
        console.log(err);
        res.json({
            code: '500',
            msg: '更新失败',
            data: null,
        });
    }
});


module.exports = router;
