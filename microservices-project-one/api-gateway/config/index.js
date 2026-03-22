require('dotenv').config();

module.exports = {
  PORT: process.env.PORT,
  AUTH_SERVICE: process.env.AUTH_SERVICE,
  POST_SERVICE: process.env.POST_SERVICE,
  COMMENT_SERVICE: process.env.COMMENT_SERVICE,
  JWT_SECRET: process.env.JWT_SECRET
};