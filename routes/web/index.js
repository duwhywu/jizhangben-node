var express = require('express');
var router = express.Router();
const moment = require('moment');
// 导入 AccountModel
const AccountModel = require('../../models/AccountModel');
// 导入 checkLoginStatus 中间件
const checkLoginStatus = require('../../middleware/checkLoginStatus');

// 首页路由规则
router.get('/', function (req, res, next) {
  res.redirect('/accounts');
});



// 记账本列表
router.get('/accounts', checkLoginStatus, async function (req, res, next) {
  try {
    // 读取集合信息
    const data = await AccountModel.find().sort({ time: -1 })
    res.render('accounts', { title: 'Express', accounts: data, moment: moment });
  } catch (err) {
    console.log(err);
    res.status(500).send('查询失败');
  }
});


// 添加记录
router.get('/accounts/create', checkLoginStatus, function (req, res, next) {
  res.render('list', { title: 'Express' });

});

// 新增记录
router.post('/accounts', checkLoginStatus, async function (req, res, next) {
  try {
    // 保存到数据库
    const data = await AccountModel.create({
      ...req.body,
      time: moment(req.body.time).toDate(),
      type: Number(req.body.type),
      amount: Number(req.body.amount),
    });
    console.log(data, '新增成功');
    res.render('success', { msg: '操作成功', url: '/accounts', url2: '/accounts/create' });
  } catch (err) {
    console.log(err);
    res.status(500).send('新增失败');
  }
});

// 删除功能
router.get('/accounts/:id', checkLoginStatus, async function (req, res, next) {
  // // 从 db.json 中获取记录
  // db.get('accounts').remove({ id: req.params.id }).write();
  try {
    // 从数据库中删除记录
    const deleteData = await AccountModel.findByIdAndDelete(req.params.id);
    // console.log(deleteData, '删除成功');
    res.render('success', { msg: '删除成功', url: '/accounts' });
  } catch (err) {
    console.log(err);
    res.status(500).send('删除失败');
  }
});

module.exports = router;
