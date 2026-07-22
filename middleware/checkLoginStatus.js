// 配置检查登录状态的中间件
module.exports = function (req, res, next) {
    if (req.session.user) {
        next()
    } else {
        return res.redirect('/auth/login')
    }
}