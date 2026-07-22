var express = require('express');
var router = express.Router();
// 导入md5模块
const md5 = require('md5');
// 导入用户的模型
const UserModel = require('../../models/UserModel');
const jwt = require('jsonwebtoken');
const { SECRET } = require('../../config/config');

// 登录操作
router.post('/login', async function (req, res, next) {
    // 查询数据库并验证用户是否存在
    try {
        let { username, password } = req.body;

        let user = await UserModel.findOne({ username: username, password: md5(password) });
        // let user = await UserModel.find();
        // console.log(user, '123212321');
        if (user) {
            // 登录成功，将用户信息存储到 session 中
            let token = jwt.sign({ _id: user._id, username: user.username }, SECRET, { expiresIn: 60 * 60 * 24 });
            // res.cookie('token', token);
            res.send({
                code: 200,
                msg: '登录成功',
                data: token,
            });
            // res.render('success', { msg: '登录成功', url: '/accounts' });
        } else {
            res.send({
                code: 400,
                msg: '用户名或密码错误',
            });
        }
    } catch (error) {
        // console.log(error);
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
