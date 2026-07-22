const jwt = require('jsonwebtoken');
const { SECRET } = require('../config/config');

module.exports = async (req, res, next) => {
    try {
        let token = req.get('token');
        console.log('收到的token:', token);
        // 判断是否存在token
        if (!token) {
            res.json({
                code: '400',
                msg: 'token不能为空',
                data: null,
            });
            return;
        }
        // 验证token
        const user_data = await jwt.verify(token, SECRET);
        // 验证通过，保存用户信息
        req.user = user_data
        next();
    } catch (err) {
        console.log(err);
        res.json({
            code: '500',
            msg: '查询失败',
            data: null,
        });
        return;
    }

}
