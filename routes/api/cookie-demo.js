var express = require('express');
var router = express.Router();
const { SECRET } = require('../../config/config');

// 演示页面
router.get('/demo', function (req, res) {
    res.sendFile('cookie-demo.html', { root: 'views' });
});

// 登录接口 - 设置 HttpOnly Cookie
router.post('/login', function (req, res) {
    const { username } = req.body;
    
    // 设置 HttpOnly Cookie（前端 JS 读不到）
    res.cookie('token', 'abc123-secret', {
        httpOnly: true,    // JS 无法读取
        maxAge: 3600000,   // 1小时过期
        path: '/'          // 所有路径都携带
    });
    
    // 普通 Cookie（前端 JS 能读到）
    res.cookie('user_pref', 'dark_mode', {
        httpOnly: false,   // JS 可以读取
        maxAge: 3600000
    });
    
    res.json({
        code: '200',
        msg: '登录成功，已设置 Cookie',
        data: { username }
    });
});

// 获取用户信息 - 浏览器自动携带 Cookie
router.get('/userinfo', function (req, res) {
    // 服务器能读到所有 Cookie
    console.log('服务器收到的 Cookie:', req.cookies);
    
    // req.cookies.token 只有服务器能读到
    // 前端 JS 读不到 token，但请求时浏览器会自动带上
    
    const hasToken = !!req.cookies.token;
    
    res.json({
        code: '200',
        msg: '获取用户信息成功',
        data: {
            username: SECRET,
            token存在: hasToken,
            cookie全部内容: req.cookies
        }
    });
});

// 退出登录 - 清除 Cookie
router.post('/logout', function (req, res) {
    res.clearCookie('token');
    res.clearCookie('user_pref');
    
    res.json({
        code: '200',
        msg: '已退出登录，Cookie 已清除'
    });
});

module.exports = router;
