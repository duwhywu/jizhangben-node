var express = require('express');
var router = express.Router();
// 导入md5模块
const md5 = require('md5');
// 导入用户的模型
const UserModel = require('../../models/UserModel');

// 注册规则
router.get('/reg', function (req, res, next) {
    res.render('reg');
});

// 登录规则
router.post('/reg', async function (req, res, next) {
    // 表单验证 略
    // 获取请求体的数据
    try {
        const user = await UserModel.create({
            ...req.body,
            password: md5(req.body.password),
        })
        console.log(user, 'adad');
        res.send({
            code: 200,
            msg: '注册成功',
        });
    } catch (error) {
        console.log(error);
        res.send({
            code: 500,
            msg: '注册失败',
        });
    }
});

// 登录页面
router.get('/login', function (req, res, next) {
    res.render('login');
});

// 登录操作
router.post('/login', async function (req, res, next) {
    // 查询数据库并验证用户是否存在
    try {
        let { username, password } = req.body;

        let user = await UserModel.findOne({ username: username, password: md5(password) });
        if (user) {
            // 登录成功，将用户信息存储到 session 中
            console.log('登录成功，存入session:', user);
            req.session.user = user;
            await req.session.save();  // 等待保存完成，这个不加的话会导致保存不上
            res.render('success', { msg: '登录成功', url: '/accounts' });
        } else {
            res.send({
                code: 400,
                msg: '登录失败',
            });
        }
    } catch (error) {
        console.log(error);
        res.send({
            code: 500,
            msg: '登录失败',
        });
    }
});

// 退出登录,这里尽量不要用 get，容易被CSRF攻击 
router.post('/logout', async function (req, res, next) {
    // req.session.user = null;
    try {
        req.session.user = null;
        await req.session.destroy();
        res.render('success', { msg: '退出登录成功', url: '/auth/login' });
    } catch (err) {
        console.log(err);
        res.status(500).send('退出登录失败');
    }
});

module.exports = router;
