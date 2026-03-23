const { createProxyMiddleware } = require('http-proxy-middleware');
const config = require('../config');



const authProxy = createProxyMiddleware({
  target: config.AUTH_SERVICE,
  changeOrigin: true,
  pathRewrite: (path) => '/api/auth' + path,
  onError: (err, req, res) => {
    console.error("Auth Proxy Error:", err);
    res.status(500).json({
      message: "Auth Service Error",
      error: err.message
    });
  }
});

const postProxy = createProxyMiddleware({
  target: config.POST_SERVICE,
  changeOrigin: true,

  pathRewrite: {
    '^/api/posts': ''
  },

  on: {
    proxyReq: (proxyReq, req, res) => { 
      if (req.user) {
        proxyReq.setHeader('x-user-id', req.user.userId);
        proxyReq.setHeader('x-user-email', req.user.email);
      } else {
        console.log("❌ NO USER FOUND IN PROXY");
      }
    },
    
    error: (err, req, res) => {
      console.error("❌ Post Proxy Error:", err);
      res.status(500).json({
        message: "Post Service Error",
        error: err.message
      });
    }
  }
});

module.exports = {
  authProxy,
  postProxy
};