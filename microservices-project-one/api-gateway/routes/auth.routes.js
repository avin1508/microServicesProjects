const express = require('express');
const router = express.Router();

const { authProxy } = require('../proxy/proxy');

router.use('/', authProxy);

module.exports = router;