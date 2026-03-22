const { createProxyMiddleware } = require('http-proxy-middleware');
const config = require('../config');

const authProxy = createProxyMiddleware({
  target: config.AUTH_SERVICE,
  changeOrigin: true,

  pathRewrite: (path) => '/api/auth' + path,

  onError: (err, req, res) => {
    res.status(500).json({
      message: "Gateway Error",
      error: err.message
    });
  }
});

module.exports = authProxy;