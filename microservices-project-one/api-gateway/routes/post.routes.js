const express = require('express');
const router = express.Router();

const { postProxy } = require('../proxy/proxy');
const authMiddleware = require('../middleware/auth.middleware');

router.use('/', authMiddleware, postProxy);

module.exports = router;