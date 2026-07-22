var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const session = require('express-session')
const { MongoStore } = require('connect-mongo')
const config = require('./config/config')

var indexRouter = require('./routes/web/index');
var accountRouter = require('./routes/api/account');
var cookieDemoRouter = require('./routes/api/cookie-demo');
var authRouter = require('./routes/web/auth');
var authApiRouter = require('./routes/api/auth');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// 调试中间件：查看请求是否到达路由
app.use(function (req, res, next) {
  console.log(`[${req.method}] ${req.url} | Content-Type: ${req.headers['content-type']} | body:`, req.body);
  next();
});

app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// 配置会话中间件
const sessionMiddleware = session({
  name: "sid", // 设置Cookie的name，默认是connect.sid
  secret: config.SECRET, // 用于对Session ID进行签名的密钥，防止伪造
  saveUninitialized: false, // 不保存未初始化的session（未登录用户不创建session）
  resave: true, // 每次请求都重新保存session，即使没有修改
  store: MongoStore.create({
    mongoUrl: `mongodb://${config.DBHOST}:${config.DBPORT}/${config.DBNAME}`, // MongoDB连接地址
    // autoRemove: 'native', // 自动删除过期的session（默认跟随MongoDB TTL）
    // ttl: 60 * 60 * 24, // Session过期时间（秒），默认14天
  }),
  cookie: {
    httpOnly: true, // 禁止JavaScript访问Cookie，防止XSS攻击
    maxAge: 1000 * 60 * 60 * 24, // Cookie过期时间（毫秒），1天
    // secure: true, // 仅HTTPS传输
    // sameSite: 'strict', // 防止CSRF攻击
  }
})


// express-session相关配置
app.use(sessionMiddleware)



app.use('/', indexRouter);
app.use('/api', accountRouter);
app.use('/api/cookie', cookieDemoRouter);
app.use('/auth', authRouter);
app.use('/api', authApiRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  // 响应404
  res.render('404');
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
